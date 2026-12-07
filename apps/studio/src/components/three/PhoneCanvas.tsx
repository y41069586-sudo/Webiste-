'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { motion, clamp01, smooth } from '@/lib/store';
import { Phone, PHONE_H } from './Phone';
import { buildScreens, type ScreenKey, type ScreenSet } from './screens';

/**
 * Ein kleines WebGL-Bild direkt im Layout, je Handy-Platz eines. Es scrollt nativ mit der Seite,
 * muss also nicht per Skript hinterhergeschoben werden – kein Nachziehen oder Ruckeln beim
 * Scrollen, auch nicht auf dem Smartphone, und keine Neuberechnung, wenn sich die Adressleiste
 * ein- oder ausblendet. Gerendert wird nur, solange das Handy im Bild ist.
 */
export type PhoneKind = 'hero' | 'steps' | 'cta';

const FOV = 30;
const CAM_Z = 10;
const VIS_H = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * CAM_Z;
/** Die Zeichenfläche ragt oben und unten je 10 % über den Platzhalter hinaus (siehe .phone-stage). */
const PAD_Y = 0.1;
const SCALE = VIS_H / (1 + 2 * PAD_Y) / PHONE_H;

const screensFor: Record<PhoneKind, ScreenKey[]> = {
  hero: ['draft'],
  steps: ['search', 'draft', 'live'],
  cta: ['cta'],
};
const baseYFor: Record<PhoneKind, number> = { hero: -0.42, steps: -0.3, cta: 0.32 };

const shadowTexture = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(11,22,51,0.55)');
  grd.addColorStop(0.55, 'rgba(11,22,51,0.18)');
  grd.addColorStop(1, 'rgba(11,22,51,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
};

function Rig({ kind, screens }: { kind: PhoneKind; screens: ScreenSet | null }) {
  const phone = useRef<THREE.Group>(null);
  const shadow = useRef<THREE.Mesh>(null);
  const gl = useThree((s) => s.gl);
  const screenMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#0b1633', toneMapped: false }), []);
  const shadowMat = useMemo(
    () => new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0 }),
    [],
  );
  const st = useRef({ ry: Number.NaN, rx: 0, intro: 0, shown: '' as string, tilt: { x: 0, y: 0 } });

  useFrame((frame, dtRaw) => {
    const g = phone.current;
    if (!g || !screens) return;
    const s = st.current;
    const dt = Math.min(dtRaw, 1 / 30);
    const reduced = motion.reduced;
    const vh = window.innerHeight;
    const base = baseYFor[kind];

    // Lage zum Bildschirm: −0,5 = Mitte oben, 0 = Mitte, +0,5 = Mitte unten (nur für Drehungen)
    const r = gl.domElement.getBoundingClientRect();
    const off = (r.top + r.height / 2 - vh / 2) / vh;

    let ryTarget: number;
    let rxTarget = 0.06;
    let want: ScreenKey;
    if (kind === 'steps') {
      // Beim Hereinscrollen eine Drehung, danach eine pro Schritt
      const section = document.getElementById('ablauf')?.getBoundingClientRect();
      const travel = section ? smooth(clamp01(1 - section.top / vh)) : 1;
      ryTarget = base + (reduced ? 0 : (travel + motion.step) * Math.PI * 2);
      want = (['search', 'draft', 'live'] as const)[motion.step] ?? 'search';
    } else {
      // Hero und Abschluss: ruhige, ans Scrollen gekoppelte Neigung
      ryTarget = base + (reduced ? 0 : -off * 0.7);
      rxTarget += reduced ? 0 : off * 0.18;
      want = kind === 'hero' ? 'draft' : 'cta';
    }

    if (Number.isNaN(s.ry)) s.ry = ryTarget;
    s.ry = reduced ? ryTarget : THREE.MathUtils.damp(s.ry, ryTarget, 3.2, dt);
    s.rx = reduced ? rxTarget : THREE.MathUtils.damp(s.rx, rxTarget, 4, dt);
    s.tilt.x = THREE.MathUtils.damp(s.tilt.x, reduced ? 0 : motion.pointer.y * 0.12, 3, dt);
    s.tilt.y = THREE.MathUtils.damp(s.tilt.y, reduced ? 0 : motion.pointer.x * 0.2, 3, dt);
    s.intro = reduced ? 1 : Math.min(1, s.intro + dt / 1.1);
    const intro = 1 - Math.pow(1 - s.intro, 3);

    const t = frame.clock.elapsedTime;
    const float = reduced ? 0 : Math.sin(t * 1.1) * 0.03;
    g.position.set(0, float * SCALE, 0);
    g.scale.setScalar(SCALE * (0.86 + 0.14 * intro));
    g.rotation.set(s.rx + s.tilt.x, s.ry + s.tilt.y, 0.035 * Math.cos(s.ry));

    // Bildschirm nur wechseln, solange die Rückseite zur Kamera zeigt
    const backFacing = Math.cos(s.ry - base) < -0.1;
    if (want !== s.shown && (backFacing || reduced || s.shown === '') && screens[want]) {
      screenMat.map = screens[want]!;
      screenMat.color.set('#ffffff');
      screenMat.needsUpdate = true;
      s.shown = want;
    }

    const sh = shadow.current;
    if (sh) {
      const facing = Math.abs(Math.cos(s.ry));
      sh.position.set(0.12 * SCALE, -0.16 * SCALE, -0.8);
      sh.scale.set((0.55 + 0.75 * facing) * SCALE, 2.0 * SCALE, 1);
      shadowMat.opacity = 0.42 * intro;
    }
  });

  return (
    <>
      <mesh ref={shadow} material={shadowMat}>
        <planeGeometry />
      </mesh>
      <group visible={!!screens}>
        <Phone ref={phone} screen={screenMat} />
      </group>
    </>
  );
}

/** Rendert nur, solange die Zeichenfläche im Bild ist. */
function Visibility({ onReady }: { onReady: () => void }) {
  const gl = useThree((s) => s.gl);
  const setFrameloop = useThree((s) => s.setFrameloop);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const el = gl.domElement;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setFrameloop(motion.reduced ? 'demand' : 'always');
          invalidate();
        } else setFrameloop('never');
      },
      { rootMargin: '10% 0px' },
    );
    io.observe(el);
    // Ohne Bewegung: nur bei Bedarf neu zeichnen (Schrittwechsel)
    let raf = 0;
    let lastStep = -1;
    const tick = () => {
      if (motion.reduced && motion.step !== lastStep) {
        lastStep = motion.step;
        invalidate();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    onReady();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [gl, setFrameloop, invalidate, onReady]);
  return null;
}

export default function PhoneCanvas({ kind, onReady }: { kind: PhoneKind; onReady: () => void }) {
  const [screens, setScreens] = useState<ScreenSet | null>(null);
  useEffect(() => {
    let alive = true;
    buildScreens(screensFor[kind])
      .then((s) => alive && setScreens(s))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [kind]);

  return (
    <Canvas
      className="phone-canvas"
      aria-hidden="true"
      dpr={[1, 2]}
      frameloop="never"
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', premultipliedAlpha: true }}
      camera={{ position: [0, 0, CAM_Z], fov: FOV, near: 0.1, far: 40 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
    >
      <Visibility onReady={onReady} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[10, 3, 1]} />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#dbe6ff"
          position={[-5, 1, 3]}
          rotation-y={Math.PI / 2}
          scale={[6, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#ffffff"
          position={[5, 0, 3]}
          rotation-y={-Math.PI / 2}
          scale={[4, 6, 1]}
        />
        <Lightformer form="ring" intensity={1.5} color="#8fb0ff" position={[0, 0, -6]} scale={4} />
      </Environment>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 6]} intensity={1.4} />
      <Rig kind={kind} screens={screens} />
    </Canvas>
  );
}
