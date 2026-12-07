'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { motion, clamp01, smooth } from '@/lib/store';
import { Phone, PHONE_H } from './Phone';
import { buildScreens, type ScreenKey } from './screens';

/**
 * Eine transparente, feste WebGL-Ebene über der Seite. Das Handy richtet sich nach Platzhaltern
 * im Layout ([data-phone-slot]) und steht deshalb nie über Text. Kein Post-Processing, feste
 * Auflösung, keine Qualitätsumschaltung zur Laufzeit → kein Flackern. Ist kein Platzhalter
 * sichtbar, wird nicht gerendert.
 */
const FOV = 30;
const CAM_Z = 10;
const VIS_H = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * CAM_Z;
const stepScreens: ScreenKey[] = ['search', 'draft', 'live'];

type Box = { cx: number; cy: number; h: number };
const boxOf = (el: Element | null): Box | null => {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, h: r.height };
};

/** Wo soll das Handy gerade stehen? Gemeinsame Logik für Render- und Sichtbarkeitsprüfung. */
function resolveTarget() {
  const vh = window.innerHeight;
  const hero = boxOf(document.querySelector('[data-phone-slot="hero"]'));
  const steps = boxOf(document.querySelector('[data-phone-slot="steps"]'));
  const cta = boxOf(document.querySelector('[data-phone-slot="cta"]'));
  const section = document.getElementById('ablauf')?.getBoundingClientRect();
  if (!hero || !steps || !section) return null;
  // 0 → Ablauf-Abschnitt beginnt unten im Bild, 1 → er hat oben angedockt.
  // Kein Flug quer über andere Abschnitte: Das Handy scrollt mit dem Hero weg und kommt mit dem
  // Ablauf wieder herein (dabei eine Drehung). Danach dasselbe für den Abschluss.
  const travel = smooth(clamp01(1 - section.top / vh));
  let box: Box;
  let mode: 'hero' | 'steps' | 'cta';
  if (section.bottom <= 0 && cta) {
    box = cta;
    mode = 'cta';
  } else if (section.top < vh) {
    box = steps;
    mode = 'steps';
  } else {
    box = hero;
    mode = 'hero';
  }
  const visible = box.cy + box.h * 0.7 > 0 && box.cy - box.h * 0.7 < vh;
  return { box, mode, travel, visible };
}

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

function Rig({ screens }: { screens: Record<ScreenKey, THREE.Texture> | null }) {
  const phone = useRef<THREE.Group>(null);
  const shadow = useRef<THREE.Mesh>(null);
  const size = useThree((s) => s.size);
  const setFrameloop = useThree((s) => s.setFrameloop);
  const screenMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#0b1633', toneMapped: false }), []);
  const shadowMat = useMemo(
    () => new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.5 }),
    [],
  );
  const state = useRef({
    x: 0,
    y: 0,
    s: 0,
    rx: 0,
    ry: 0,
    rz: 0,
    intro: 0,
    shown: '' as string,
    mode: '' as string,
    tilt: { x: 0, y: 0 },
  });

  useFrame((frame, dtRaw) => {
    const g = phone.current;
    if (!g) return;
    const dt = Math.min(dtRaw, 1 / 30);
    const st = state.current;
    const target = resolveTarget();
    const reduced = motion.reduced;
    if (!target || !target.visible || !screens) {
      g.visible = false;
      if (shadow.current) shadow.current.visible = false;
      // Diesen leeren Frame noch zeichnen, dann anhalten (keine veralteten Bilder)
      if (target && !target.visible) setFrameloop('never');
      // Beim nächsten Erscheinen direkt am Platzhalter beginnen (kein Flug über den Inhalt)
      st.s = 0;
      st.mode = '';
      return;
    }
    g.visible = true;
    const vw = size.width;
    const vh = size.height;
    const visW = VIS_H * (vw / vh);
    const tx = (target.box.cx / vw - 0.5) * visW;
    const ty = -(target.box.cy / vh - 0.5) * VIS_H;
    const ts = ((target.box.h / vh) * VIS_H) / PHONE_H;

    // Einblenden beim ersten Erscheinen
    st.intro = reduced ? 1 : Math.min(1, st.intro + dt / 1.1);
    const intro = 1 - Math.pow(1 - st.intro, 3);

    // Positionen folgen dem Layout direkt (Lenis glättet bereits), Drehung weich gedämpft
    const first = st.s === 0 || st.mode !== target.mode;
    if (first && st.intro >= 1) st.intro = 0.55; // leichtes Einblenden bei jedem Wiedereintritt
    st.mode = target.mode;
    st.x = first || reduced ? tx : THREE.MathUtils.damp(st.x, tx, 14, dt);
    st.y = first || reduced ? ty : THREE.MathUtils.damp(st.y, ty, 14, dt);
    st.s = first || reduced ? ts : THREE.MathUtils.damp(st.s, ts, 14, dt);

    // Grunddrehung je Ort, eine volle Drehung beim Flug in den Ablauf, eine je Schrittwechsel
    const step = target.mode === 'cta' ? 0 : motion.step;
    const baseY = target.mode === 'cta' ? 0.32 : THREE.MathUtils.lerp(-0.42, -0.3, target.travel);
    const spins = reduced ? 0 : target.travel + (target.mode === 'steps' ? step : 0);
    const ryTarget = baseY + spins * Math.PI * 2;
    st.ry = reduced || first ? ryTarget : THREE.MathUtils.damp(st.ry, ryTarget, 3.2, dt);
    st.tilt.x = THREE.MathUtils.damp(st.tilt.x, reduced ? 0 : motion.pointer.y * 0.14, 3, dt);
    st.tilt.y = THREE.MathUtils.damp(st.tilt.y, reduced ? 0 : motion.pointer.x * 0.22, 3, dt);

    const t = frame.clock.elapsedTime;
    const float = reduced ? 0 : Math.sin(t * 1.1) * 0.035;
    g.position.set(st.x, st.y + float * st.s, 0);
    g.scale.setScalar(st.s * (0.82 + 0.18 * intro));
    g.rotation.set(0.06 + st.tilt.x + (reduced ? 0 : Math.sin(t * 0.7) * 0.02), st.ry + st.tilt.y, 0.035 * Math.cos(st.ry));

    // Bildschirm nur wechseln, solange die Rückseite zur Kamera zeigt (oder sofort ohne Bewegung)
    const want: ScreenKey = target.mode === 'hero' ? 'draft' : target.mode === 'cta' ? 'cta' : stepScreens[step]!;
    const backFacing = Math.cos(st.ry - baseY) < -0.1;
    if (want !== st.shown && (backFacing || reduced || first || st.shown === '')) {
      screenMat.map = screens[want];
      screenMat.color.set('#ffffff');
      screenMat.needsUpdate = true;
      st.shown = want;
    }

    // Weicher Schlagschatten hinter dem Handy
    const sh = shadow.current;
    if (sh) {
      sh.visible = true;
      const facing = Math.abs(Math.cos(st.ry));
      sh.position.set(st.x + 0.12 * st.s, st.y - 0.16 * st.s, -0.8);
      sh.scale.set((0.55 + 0.75 * facing) * st.s * intro, 2.0 * st.s * intro, 1);
      shadowMat.opacity = 0.45 * intro;
    }
  });

  return (
    <>
      <mesh ref={shadow} material={shadowMat} visible={false}>
        <planeGeometry />
      </mesh>
      <Phone ref={phone} screen={screenMat} />
    </>
  );
}

/** Startet das Rendern wieder, sobald ein Platzhalter ins Bild kommt. */
function Wake() {
  const setFrameloop = useThree((s) => s.setFrameloop);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let raf = 0;
    let running = true;
    const tick = () => {
      const target = resolveTarget();
      const want = !!target?.visible;
      if (want !== running) {
        running = want;
        if (want) setFrameloop(motion.reduced ? 'demand' : 'always');
      }
      if (want && motion.reduced) invalidate();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [setFrameloop, invalidate]);
  return null;
}

export default function PhoneScene() {
  const [screens, setScreens] = useState<Record<ScreenKey, THREE.Texture> | null>(null);
  useEffect(() => {
    let alive = true;
    buildScreens()
      .then((s) => alive && setScreens(s))
      .catch(() => document.documentElement.classList.add('no-webgl'));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <Canvas
      className="phone-canvas"
      aria-hidden="true"
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', premultipliedAlpha: true }}
      camera={{ position: [0, 0, CAM_Z], fov: FOV, near: 0.1, far: 40 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        document.documentElement.classList.add('webgl');
      }}
    >
      <Wake />
      <Environment resolution={256} frames={1}>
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
      <Rig screens={screens} />
    </Canvas>
  );
}
