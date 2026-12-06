'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, range, band } from '@/lib/store';

/**
 * Hintergrund: großflächiger, langsam atmender Farbverlauf (Shader) und schwebender Staub
 * für Tiefe. Farbdramaturgie: Nachtblau → kobaltblaues Leuchten → am Ende ein warmer
 * Morgenhorizont („gefunden werden“).
 */
const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uDawn;
  uniform float uGlow;
  uniform vec2 uFocus;
  uniform vec3 uNight;
  uniform vec3 uCobalt;
  uniform vec3 uWarm;

  // kompaktes Wertrauschen
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(1.8, 1.0);
    float n = fbm(p * 2.2 + vec2(uTime * 0.025, -uTime * 0.018));
    float d = length(p - uFocus + (n - 0.5) * 0.25);
    vec3 col = uNight;
    col = mix(col, uCobalt, pow(smoothstep(0.95, 0.0, d), 1.6) * uGlow * (0.7 + 0.6 * n));
    // Morgenhorizont von unten
    float horizon = smoothstep(0.55, -0.15, uv.y + (n - 0.5) * 0.12);
    col = mix(col, uWarm, horizon * uDawn * 0.9);
    col += (n - 0.5) * 0.025;
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

export function Backdrop() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDawn: { value: 0 },
      uGlow: { value: 1 },
      uFocus: { value: new THREE.Vector2(0.25, 0.05) },
      uNight: { value: new THREE.Color('#040a1d') },
      uCobalt: { value: new THREE.Color('#163a9e') },
      uWarm: { value: new THREE.Color('#d9895a') },
    }),
    [],
  );
  const viewport = useThree((s) => s.viewport);
  const wide = viewport.aspect > 1.1;

  useFrame((state, dt) => {
    const m = mat.current;
    if (!m) return;
    const ch = motion.chapter;
    const u = m.uniforms as typeof uniforms;
    if (!motion.reduced) u.uTime.value += dt;
    u.uDawn.value = THREE.MathUtils.damp(u.uDawn.value, range(ch, 4.4, 4.9), 3, dt);
    u.uGlow.value = THREE.MathUtils.damp(
      u.uGlow.value,
      0.62 + band(ch, -1, 0, 0.4, 1.2) * 0.25 + range(ch, 4.5, 4.9) * 0.2,
      3,
      dt,
    );
    const fx = wide ? (ch < 0.8 ? 0.28 : ch > 4.4 ? 0.3 : 0.22) : 0;
    const fy = ch > 4.4 ? 0.1 : wide ? 0.04 : 0.18;
    u.uFocus.value.x = THREE.MathUtils.damp(u.uFocus.value.x, fx, 2, dt);
    u.uFocus.value.y = THREE.MathUtils.damp(u.uFocus.value.y, fy, 2, dt);
    void state;
  });

  return (
    <mesh position={[0, 0, -14]} scale={[60, 34, 1]} renderOrder={-1}>
      <planeGeometry />
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} depthWrite={false} />
    </mesh>
  );
}

/** Weicher runder Punkt als Textur – prozedural, keine Bilddatei */
function dotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function Dust({ count = 520 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const { geometry, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    // deterministisch (kein Math.random beim Rendern → stabil zwischen Renderdurchläufen)
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rnd() - 0.5) * 18;
      pos[i * 3 + 1] = (rnd() - 0.5) * 11;
      pos[i * 3 + 2] = -10 + rnd() * 13;
      spd[i] = 0.04 + rnd() * 0.12;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return { geometry: geo, speeds: spd };
  }, [count]);
  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.05,
        map: dotTexture(),
        color: new THREE.Color(0.55, 0.7, 1.4),
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
        toneMapped: false,
      }),
    [],
  );

  useFrame((state, dt) => {
    if (motion.reduced || !points.current) return;
    const attr = geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const lift = 1 + Math.min(Math.abs(motion.velocity) * 0.02, 3);
    for (let i = 0; i < count; i++) {
      let y = arr[i * 3 + 1]! + speeds[i]! * dt * lift;
      if (y > 5.5) y = -5.5;
      arr[i * 3 + 1] = y;
    }
    attr.needsUpdate = true;
    points.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.08;
  });

  return <points ref={points} geometry={geometry} material={material} />;
}
