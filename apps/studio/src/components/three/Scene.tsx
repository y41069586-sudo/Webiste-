'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, PerformanceMonitor, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import { motion, markSceneReady, band, range, type Tier } from '@/lib/store';
import { Formation } from './Formation';
import { Backdrop, Dust } from './Backdrop';
import { Stage } from './Stage';
import { Effects } from './Effects';

/** Rendert nur, wenn die Szene sichtbar ist (verdeckt vom hellen Abschnitt → Pause). */
function FrameGate() {
  const setFrameloop = useThree((s) => s.setFrameloop);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let last = '';
    let raf = 0;
    const tick = () => {
      const mode = motion.covered ? 'never' : motion.reduced ? 'demand' : 'always';
      if (mode !== last) {
        last = mode;
        setFrameloop(mode);
      }
      if (mode === 'demand') invalidate();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [setFrameloop, invalidate]);
  return null;
}

function ReadySignal() {
  let frames = 0;
  useFrame(() => {
    frames++;
    if (frames === 3) markSceneReady();
  });
  return null;
}

/** Schatten unter dem Objekt; blendet aus, wenn die Formation hoch schwebt (Galerie) */
function Shadows() {
  const ref = useMemo(() => ({ current: null as THREE.Group | null }), []);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const ch = motion.chapter;
    const o = 1 - band(ch, 2.85, 3.05, 3.85, 4.2) * 0.85;
    // Steigt das Objekt am Ende nach oben, läge die Schattenebene über der Kamera → ausblenden
    const value = (0.55 * o + range(ch, 4.5, 4.8) * 0.15) * (1 - range(ch, 5.02, 5.12));
    g.visible = value > 0.005;
    g.traverse((c) => {
      const m = (c as THREE.Mesh).material as THREE.Material | undefined;
      if (m && (c as THREE.Mesh).isMesh && m.transparent) m.opacity = value;
    });
  });
  return (
    <group ref={(el) => void (ref.current = el)}>
      <ContactShadows position={[0, -1.75, 0]} scale={9} blur={2.6} far={4} resolution={384} color="#000614" opacity={0.55} />
    </group>
  );
}

export default function Scene({ initialTier }: { initialTier: Tier }) {
  const [tier, setTier] = useState<Tier>(initialTier);
  const focus = useMemo(() => new THREE.Vector3(), []);
  const mobile = initialTier !== 'high';

  useEffect(() => {
    motion.tier = tier;
  }, [tier]);

  return (
    <Canvas
      aria-hidden="true"
      role="presentation"
      dpr={mobile ? [1, 1.5] : [1, 1.75]}
      gl={{ antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false }}
      camera={{ position: [0, 0, 7.4], fov: 34, near: 0.1, far: 60 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.AgXToneMapping;
        gl.setClearColor('#040a1d');
      }}
    >
      <FrameGate />
      <PerformanceMonitor
        flipflops={2}
        onDecline={() => setTier((t) => (t === 'high' ? 'medium' : 'low'))}
        onIncline={() => setTier((t) => (t === 'low' ? 'medium' : t))}
      />
      <AdaptiveDpr pixelated={false} />
      <fog attach="fog" args={['#040a1d', 9, 24]} />

      {/* Prozedurales Studio-Licht für Spiegelungen – keine externe HDR-Datei */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#02050f']} />
        <Lightformer form="rect" intensity={3} position={[0, 4, -2]} rotation-x={Math.PI / 2} scale={[12, 2, 1]} />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#9bb8ff"
          position={[-6, 1, 1]}
          rotation-y={Math.PI / 2}
          scale={[8, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#ffd2b0"
          position={[6, -1, 2]}
          rotation-y={-Math.PI / 2}
          scale={[6, 2, 1]}
        />
        <Lightformer form="ring" intensity={4} color="#5b8cff" position={[2, 2, 6]} scale={3} />
        <Lightformer
          form="rect"
          intensity={1}
          position={[0, -5, 0]}
          rotation-x={-Math.PI / 2}
          scale={[10, 10, 1]}
          color="#1a3fa8"
        />
      </Environment>

      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color="#f2f5ff" />
      <spotLight position={[-5, 3, 6]} angle={0.5} penumbra={1} intensity={30} color="#7aa0ff" />

      <Backdrop />
      <Dust count={mobile ? 260 : 520} />

      <Suspense fallback={null}>
        <Stage focus={focus}>
          <Formation />
          {tier !== 'low' && <Shadows />}
        </Stage>
        <ReadySignal />
      </Suspense>

      <Effects tier={tier} focus={focus} />
    </Canvas>
  );
}
