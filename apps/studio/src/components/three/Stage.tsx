'use client';

import { useRef, type ReactNode } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, smooth, clamp01 } from '@/lib/store';

/**
 * Bühne und Kamera: verschiebt das Objekt je Kapitel neben den Text (Desktop) bzw.
 * darüber (Handy), fährt die Kamera und gibt der Maus eine Parallaxe.
 */
type Shot = { at: number; x: number; y: number; s: number; cam: [number, number, number] };

// Desktop-Komposition (Objekt rechts vom Text)
const wideShots: Shot[] = [
  { at: 0, x: 1.75, y: -0.05, s: 1, cam: [0, 0, 7.4] },
  { at: 0.7, x: 1.2, y: 0, s: 0.95, cam: [0, 0.2, 7.8] },
  { at: 1.05, x: 1.55, y: 0, s: 0.95, cam: [0, 0.1, 7.8] },
  { at: 2.0, x: 1.6, y: 0.05, s: 0.95, cam: [0, 0, 7.8] },
  { at: 2.2, x: 1.15, y: 0.55, s: 0.88, cam: [0, 0.4, 8.2] },
  { at: 2.7, x: 1.35, y: 0.35, s: 0.9, cam: [0, 0.2, 8] },
  { at: 3.05, x: 1.3, y: -0.1, s: 1.08, cam: [0, 0.3, 8.2] },
  { at: 3.8, x: 1.3, y: -0.1, s: 1.08, cam: [0, 0.3, 8.2] },
  { at: 4.7, x: 1.75, y: 0.35, s: 0.82, cam: [0, 0, 7.6] },
  { at: 5.08, x: 1.75, y: 0.35, s: 0.82, cam: [0, 0, 7.6] },
  { at: 5.6, x: 1.75, y: 2.6, s: 0.82, cam: [0, 0, 7.6] },
  { at: 6, x: 1.75, y: 2.6, s: 0.82, cam: [0, 0, 7.6] },
];
// Handy/Hochformat (Objekt oben, Text unten)
const tallShots: Shot[] = [
  { at: 0, x: 0.1, y: 1.42, s: 0.52, cam: [0, 0, 8.6] },
  { at: 0.7, x: 0, y: 1.1, s: 0.55, cam: [0, 0, 9] },
  { at: 2.0, x: 0, y: 1.15, s: 0.55, cam: [0, 0, 9] },
  { at: 2.2, x: 0, y: 1.75, s: 0.42, cam: [0, 0.2, 9.2] },
  { at: 2.7, x: 0, y: 1.7, s: 0.45, cam: [0, 0, 9] },
  { at: 3.05, x: -0.35, y: 1.25, s: 0.62, cam: [0, 0, 9.4] },
  { at: 3.8, x: -0.35, y: 1.25, s: 0.62, cam: [0, 0, 9.4] },
  { at: 4.7, x: 0, y: 1.05, s: 0.52, cam: [0, 0, 9] },
  { at: 5.08, x: 0, y: 1.05, s: 0.52, cam: [0, 0, 9] },
  { at: 5.6, x: 0, y: 3.2, s: 0.52, cam: [0, 0, 9] },
  { at: 6, x: 0, y: 3.2, s: 0.52, cam: [0, 0, 9] },
];

function sample(shots: Shot[], ch: number, out: Shot) {
  let a = shots[0]!;
  let b = a;
  let t = 0;
  if (ch > a.at) {
    for (let k = 0; k < shots.length - 1; k++) {
      const s0 = shots[k]!;
      const s1 = shots[k + 1]!;
      if (ch <= s1.at) {
        a = s0;
        b = s1;
        t = smooth((ch - s0.at) / (s1.at - s0.at));
        break;
      }
      a = b = s1;
    }
  }
  out.x = THREE.MathUtils.lerp(a.x, b.x, t);
  out.y = THREE.MathUtils.lerp(a.y, b.y, t);
  out.s = THREE.MathUtils.lerp(a.s, b.s, t);
  for (let i = 0; i < 3; i++) out.cam[i] = THREE.MathUtils.lerp(a.cam[i]!, b.cam[i]!, t);
  return out;
}

const tmpW: Shot = { at: 0, x: 0, y: 0, s: 1, cam: [0, 0, 0] };
const tmpT: Shot = { at: 0, x: 0, y: 0, s: 1, cam: [0, 0, 0] };
const look = new THREE.Vector3();

export function Stage({ children, focus }: { children: ReactNode; focus?: THREE.Vector3 }) {
  const group = useRef<THREE.Group>(null);
  const ch = useRef(0);
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    ch.current = motion.reduced ? motion.chapter : THREE.MathUtils.damp(ch.current, motion.chapter, 5.5, dt);
    const aspect = size.width / Math.max(1, size.height);
    // 0 = Hochformat, 1 = Breitformat; dazwischen weich mischen (Tablet)
    const w = clamp01((aspect - 0.75) / 0.6);
    const a = sample(wideShots, ch.current, tmpW);
    const b = sample(tallShots, ch.current, tmpT);
    const x = THREE.MathUtils.lerp(b.x, a.x, w);
    const y = THREE.MathUtils.lerp(b.y, a.y, w);
    const s = THREE.MathUtils.lerp(b.s, a.s, w);
    // Sehr breite Fenster: Objekt etwas weiter nach rechts, damit es nicht in den Text ragt
    const xFit = x * (1 + clamp01((aspect - 1.6) / 0.8) * 0.25);
    const k = motion.reduced ? 1 : 1 - Math.exp(-4 * dt);
    g.position.x += (xFit - g.position.x) * k;
    g.position.y += (y - g.position.y) * k;
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * k);

    const px = motion.reduced ? 0 : motion.pointer.x * 0.35;
    const py = motion.reduced ? 0 : motion.pointer.y * 0.22;
    const cx = THREE.MathUtils.lerp(b.cam[0], a.cam[0], w) + px;
    const cy = THREE.MathUtils.lerp(b.cam[1], a.cam[1], w) + py;
    const cz = THREE.MathUtils.lerp(b.cam[2], a.cam[2], w);
    const kc = motion.reduced ? 1 : 1 - Math.exp(-2.5 * dt);
    camera.position.x += (cx - camera.position.x) * kc;
    camera.position.y += (cy - camera.position.y) * kc;
    camera.position.z += (cz - camera.position.z) * kc;
    look.set(g.position.x * 0.12, g.position.y * 0.12, 0);
    camera.lookAt(look);
    if (focus) focus.set(g.position.x, g.position.y, 0);
  });

  return <group ref={group}>{children}</group>;
}
