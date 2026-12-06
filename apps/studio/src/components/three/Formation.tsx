'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { motion, band, range } from '@/lib/store';
import { examples, fragments } from '@/lib/content';
import {
  SLAB_COUNT,
  DESKTOP_SIZE,
  PHONE_SIZE,
  formationAt,
  slabAt,
  newPose,
  newFormation,
  galleryProgress,
  processStep,
} from './poses';

const DEPTH = 0.06;
const heroDim = [1, 0.9, 0.8, 0.75, 0.62, 1];

/* Flächen der „Website“ auf den Platten im Layout-Zustand: [x links, y Mitte, Breite, Höhe, Akzent?] */
type Bar = [number, number, number, number, boolean?];
const decorSpec: Bar[][] = [
  // Kopfzeile 3.2 × 0.3
  [
    [-1.5, 0, 0.11, 0.11, true],
    [-1.33, 0, 0.42, 0.055],
    [0.35, 0, 0.22, 0.035],
    [0.66, 0, 0.22, 0.035],
    [0.97, 0, 0.18, 0.035],
    [1.24, 0, 0.32, 0.13, true],
  ],
  // Bühne 3.2 × 1.0
  [
    [-1.42, 0.24, 1.32, 0.13],
    [-1.42, 0.06, 1.0, 0.13],
    [-1.42, -0.12, 1.15, 0.04],
    [-1.42, -0.2, 0.9, 0.04],
    [-1.42, -0.34, 0.46, 0.12, true],
    [0.22, 0, 1.24, 0.78],
  ],
  // Karten 1.02 × 0.66
  [
    [-0.4, 0.16, 0.12, 0.12, true],
    [-0.4, -0.04, 0.6, 0.06],
    [-0.4, -0.15, 0.72, 0.035],
    [-0.4, -0.22, 0.5, 0.035],
  ],
  [
    [-0.4, 0.16, 0.12, 0.12, true],
    [-0.4, -0.04, 0.52, 0.06],
    [-0.4, -0.15, 0.72, 0.035],
    [-0.4, -0.22, 0.62, 0.035],
  ],
  [
    [-0.4, 0.16, 0.12, 0.12, true],
    [-0.4, -0.04, 0.66, 0.06],
    [-0.4, -0.15, 0.72, 0.035],
    [-0.4, -0.22, 0.44, 0.035],
  ],
  // Fußzeile 3.2 × 0.2
  [
    [-1.5, 0, 0.5, 0.035],
    [0.9, 0, 0.28, 0.035],
    [1.25, 0, 0.25, 0.035],
  ],
];

/* Angaben-Chips: verstreute Position → Zielplatz im Layout */
const chipFrom: [number, number, number][] = [
  [-0.95, 1.45, 0.7],
  [1.35, 0.35, 1.0],
  [-2.15, -0.25, 0.35],
  [0.85, -1.3, 0.9],
];
const chipTo: [number, number, number][] = [
  [-1.08, -0.58, 0.08],
  [0, -0.58, 0.08],
  [1.08, -0.58, 0.08],
  [1.38, 1.02, 0.08],
];

export function Formation() {
  const formation = useRef<THREE.Group>(null);
  const groups = useRef<(THREE.Group | null)[]>([]);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const edgeMats = useRef<(THREE.LineBasicMaterial | null)[]>([]);
  const shotMats = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const shots = useRef<(THREE.Mesh | null)[]>([]);
  const chips = useRef<(THREE.Group | null)[]>([]);
  const core = useRef<THREE.PointLight>(null);
  const pose = useMemo(newPose, []);
  const form = useMemo(newFormation, []);
  const tilt = useRef({ x: 0, y: 0 });
  const smoothCh = useRef(0);

  const slabGeo = useMemo(() => new RoundedBoxGeometry(1, 1, DEPTH, 4, 0.022), []);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, DEPTH)), []);
  const glass = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#ffffff'),
        metalness: 0,
        roughness: 0.07,
        transmission: 1,
        thickness: 0.4,
        ior: 1.5,
        attenuationColor: new THREE.Color('#b9ccff'),
        attenuationDistance: 2.5,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        iridescence: 0.5,
        iridescenceIOR: 1.3,
        envMapIntensity: 2.2,
        specularIntensity: 1,
      }),
    [],
  );
  const decorLight = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#e6eeff'),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  const decorAccent = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(0.45, 0.66, 1.9),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  const plane = useMemo(() => new THREE.PlaneGeometry(1, 1), []);
  const circle = useMemo(() => new THREE.CircleGeometry(0.5, 24), []);

  const textures = useTexture(examples.flatMap((e) => [e.desktop, e.phone]));
  useMemo(() => {
    textures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
    });
  }, [textures]);

  const chipGeos = useMemo(
    () => fragments.map((label) => new RoundedBoxGeometry(0.34 + label.length * 0.066, 0.26, 0.08, 4, 0.12)),
    [],
  );
  const chipMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#13265a'),
        roughness: 0.32,
        metalness: 0.15,
        clearcoat: 1,
        clearcoatRoughness: 0.15,
        envMapIntensity: 1.2,
      }),
    [],
  );

  const accentBase = useMemo(() => new THREE.Color(1.0, 1.25, 2.6), []);

  useFrame((state, dt) => {
    const reduced = motion.reduced;
    // Kapitel weich nachführen – Trägheit statt starrem Scroll-Gekoppel
    const target = motion.chapter;
    smoothCh.current = reduced ? target : THREE.MathUtils.damp(smoothCh.current, target, 5.5, dt);
    const ch = smoothCh.current;
    const t = state.clock.elapsedTime;

    // Formation + Mausneigung
    formationAt(ch, form);
    const tx = reduced ? 0 : motion.pointer.y * 0.12 + THREE.MathUtils.clamp(motion.velocity * 0.004, -0.12, 0.12);
    const ty = reduced ? 0 : motion.pointer.x * 0.2;
    tilt.current.x = THREE.MathUtils.damp(tilt.current.x, tx, 3, dt);
    tilt.current.y = THREE.MathUtils.damp(tilt.current.y, ty, 3, dt);
    const idle = reduced ? 0 : 1;
    const heroIdle = (1 - range(ch, 0, 0.6)) * idle;
    const f = formation.current;
    if (f) {
      f.position.set(form.p[0], form.p[1] + Math.sin(t * 0.6) * 0.06 * idle, form.p[2]);
      f.rotation.set(form.r[0] + tilt.current.x, form.r[1] + tilt.current.y + Math.sin(t * 0.25) * 0.08 * heroIdle, form.r[2]);
    }

    const layoutness = band(ch, 1.32, 1.5, 2.86, 3.0) + range(ch, 4.45, 4.7);
    const galleryness = band(ch, 2.9, 3.06, 3.82, 4.05);
    const g = galleryProgress(ch);
    // Hero: Entwürfe sichtbar in den Glasebenen, lösen sich beim Verstreuen auf
    const heroShots = 1 - range(ch, 0.12, 0.42);

    // Schrittbetonung im Ablauf: 1 → Kopfzeile, 2 → Inhalte, 3 → alles
    const step = band(ch, 2.0, 2.05, 2.72, 2.8);
    const stepIdx = processStep(ch);

    for (let i = 0; i < SLAB_COUNT; i++) {
      slabAt(i, ch, pose);
      const grp = groups.current[i];
      const mesh = meshes.current[i];
      if (!grp || !mesh) continue;
      const w = Math.sin(t * 0.8 + i * 1.7) * 0.035 * idle;
      grp.position.set(pose.p[0], pose.p[1] + w, pose.p[2]);
      grp.rotation.set(pose.r[0] + w * 0.6, pose.r[1], pose.r[2]);
      mesh.scale.set(pose.s[0], pose.s[1], 1);

      const em = edgeMats.current[i];
      if (em) {
        let k = 0.5 + 0.3 * heroIdle;
        const inStep = stepIdx === 0 ? i === 0 : stepIdx === 1 ? i >= 1 && i <= 4 : true;
        k += step * (inStep ? 0.9 : -0.25);
        k += range(ch, 4.5, 4.8) * 0.5;
        em.color.copy(accentBase).multiplyScalar(k);
        em.opacity = 0.3 + 0.7 * Math.min(1, k);
      }

      const sm = shotMats.current[i];
      const shot = shots.current[i];
      if (sm && shot) {
        const pair = Math.floor(i / 2);
        const focus = 1 - Math.min(1, Math.abs(pair - g));
        const gal = galleryness * (0.45 + 0.55 * focus);
        const vis = Math.max(gal, heroShots);
        // Voll sichtbar = opak, damit vordere Glasplatten den Entwurf dahinter brechen
        const opaque = vis > 0.995;
        if (sm.transparent === opaque) {
          sm.transparent = !opaque;
          sm.depthWrite = opaque;
          sm.needsUpdate = true;
        }
        sm.opacity = vis;
        const dim = heroShots > gal ? heroDim[i]! : 0.5 + 0.5 * focus;
        sm.color.setScalar(dim);
        shot.visible = vis > 0.01;
        shot.scale.set(pose.s[0] * 0.955, pose.s[1] * 0.955, 1);
      }
    }

    decorLight.opacity = layoutness * 0.82;
    decorAccent.opacity = layoutness;
    decorLight.visible = decorAccent.visible = layoutness > 0.01;

    // Angaben-Chips
    const chipVis = band(ch, 0.3, 0.62, 1.3, 1.46);
    const fly = range(ch, 1.08, 1.42);
    for (let c = 0; c < chips.current.length; c++) {
      const chip = chips.current[c];
      if (!chip) continue;
      const a = chipFrom[c]!;
      const b = chipTo[c]!;
      const d = t * 0.7 + c * 2.1;
      chip.position.set(
        THREE.MathUtils.lerp(a[0] + Math.sin(d) * 0.08 * idle, b[0], fly),
        THREE.MathUtils.lerp(a[1] + Math.cos(d) * 0.08 * idle, b[1], fly),
        THREE.MathUtils.lerp(a[2], b[2], fly),
      );
      chip.rotation.set(Math.sin(d * 0.7) * 0.15 * (1 - fly) * idle, Math.cos(d * 0.5) * 0.25 * (1 - fly) * idle, 0);
      const s = Math.max(0.0001, chipVis * (1 - fly * 0.55));
      chip.scale.setScalar(s);
      chip.visible = chipVis > 0.01;
    }

    if (core.current) core.current.intensity = 14 * (0.25 + heroIdle * 0.75 + range(ch, 4.5, 4.8) * 0.5);
  });

  return (
    <group ref={formation}>
      <pointLight ref={core} position={[0, 0, 0.2]} color="#4f7dff" distance={7} decay={2} />
      {Array.from({ length: SLAB_COUNT }, (_, i) => {
        const pair = Math.floor(i / 2);
        const isPhone = i % 2 === 1;
        const size = isPhone ? PHONE_SIZE : DESKTOP_SIZE;
        return (
          <group key={i} ref={(el) => void (groups.current[i] = el)}>
            <mesh ref={(el) => void (meshes.current[i] = el)} geometry={slabGeo} material={glass} castShadow>
              <lineSegments geometry={edgeGeo}>
                <lineBasicMaterial
                  ref={(el) => void (edgeMats.current[i] = el)}
                  transparent
                  toneMapped={false}
                  depthWrite={false}
                />
              </lineSegments>
            </mesh>
            {/* Entwurfs-Screenshot im Glasrahmen (Galerie) */}
            <mesh
              ref={(el) => void (shots.current[i] = el)}
              geometry={plane}
              position={[0, 0, DEPTH / 2 + 0.004]}
              scale={[size[0] * 0.955, size[1] * 0.955, 1]}
            >
              <meshBasicMaterial
                ref={(el) => void (shotMats.current[i] = el)}
                map={textures[pair * 2 + (isPhone ? 1 : 0)]}
                transparent
                opacity={0}
                toneMapped={false}
                depthWrite={false}
              />
            </mesh>
            {/* Website-Flächen (Layout) */}
            <group position={[0, 0, DEPTH / 2 + 0.006]}>
              {decorSpec[i]!.map(([x, y, w, h, accent], k) => (
                <mesh
                  key={k}
                  geometry={w === h ? circle : plane}
                  material={accent ? decorAccent : decorLight}
                  position={[x + w / 2, y, 0]}
                  scale={[w, h, 1]}
                />
              ))}
            </group>
          </group>
        );
      })}

      {fragments.map((label, c) => (
        <group key={label} ref={(el) => void (chips.current[c] = el)} visible={false}>
          <mesh geometry={chipGeos[c]} material={chipMat} />
          <mesh position={[-(0.34 + label.length * 0.066) / 2 + 0.15, 0, 0.045]} geometry={circle} scale={0.07}>
            <meshBasicMaterial color={new THREE.Color(0.3, 1.6, 0.9)} toneMapped={false} />
          </mesh>
          <Text
            font="/fonts/hanken-600.woff"
            fontSize={0.115}
            letterSpacing={-0.01}
            color="#eef3ff"
            anchorX="center"
            anchorY="middle"
            position={[0.06, -0.004, 0.045]}
          >
            {label}
          </Text>
        </group>
      ))}
    </group>
  );
}
