/**
 * Choreografie der sechs Glasplatten („Seiten“) über die Kapitel der Seite.
 *
 * Erzählung: ein Stapel Seiten (Hero) → verstreute Angaben im Netz (Kapitel 1)
 * → geordnet zu einem Website-Layout → Explosionszeichnung der Ebenen (Ablauf)
 * → Glasrahmen der Beispiel-Entwürfe (Galerie) → fertige Website (Finale).
 *
 * Kapitelwerte: Abschnitt i läuft von i (Oberkante oben) bis i+1 (Unterkante oben).
 * Hohe Abschnitte mit Sticky-Inhalt sind „angeheftet“ bis i + (H − vh)/H.
 */
import { smooth, clamp01 } from '@/lib/store';

export type V3 = [number, number, number];
export interface SlabPose {
  p: V3;
  r: V3;
  /** Breite, Höhe der Platte */
  s: [number, number];
}
export interface Formation {
  p: V3;
  r: V3;
}
interface Keyframe {
  at: number;
  formation: Formation;
  slabs: (i: number, chapter: number) => SlabPose;
}

export const SLAB_COUNT = 6;
export const DESKTOP_SIZE: [number, number] = [2.4, 1.5];
export const PHONE_SIZE: [number, number] = [0.62, 1.34];

/* ---------- Einzelposen ---------- */

/** Hero: Stapel echter Entwürfe – drei Desktop-Ebenen, dazwischen Handys, vorne rechts ein Handy */
const heroTable: SlabPose[] = [
  { p: [0.1, 0.05, 0.75], r: [0, 0, -0.01], s: [2.64, 1.65] },
  { p: [-1.25, -0.2, 0.25], r: [0, 0, 0.03], s: PHONE_SIZE },
  { p: [-0.12, 0.2, -0.1], r: [0, 0, 0.015], s: [2.64, 1.65] },
  { p: [1.35, 0.35, -0.5], r: [0, 0, -0.02], s: PHONE_SIZE },
  { p: [-0.34, 0.36, -0.95], r: [0, 0, 0.03], s: [2.64, 1.65] },
  { p: [1.18, -0.42, 1.45], r: [0, 0, 0.02], s: [0.7, 1.51] },
];
const hero = (i: number): SlabPose => heroTable[i]!;

const scatterTable: SlabPose[] = [
  { p: [-2.1, 1.05, -0.6], r: [0.35, 0.5, -0.25], s: [1.05, 0.66] },
  { p: [1.9, 1.25, -1.2], r: [-0.4, -0.6, 0.2], s: [1.2, 0.74] },
  { p: [-1.5, -1.1, 0.5], r: [0.5, 0.3, 0.35], s: [0.9, 0.56] },
  { p: [0.4, 0.2, -2.1], r: [-0.2, 0.8, -0.1], s: [1.0, 0.62] },
  { p: [2.2, -0.9, 0.3], r: [0.3, -0.45, -0.3], s: [0.95, 0.6] },
  { p: [-0.2, -1.55, -0.9], r: [-0.55, 0.2, 0.15], s: [0.56, 1.1] },
];
const scatter = (i: number, ch: number): SlabPose => {
  const b = scatterTable[i]!;
  // Langsames Treiben, solange die Angaben „verstreut“ sind
  const d = ch * 0.6 + i;
  return {
    p: [b.p[0] + Math.sin(d) * 0.12, b.p[1] + Math.cos(d * 0.8) * 0.1, b.p[2]],
    r: [b.r[0] + Math.sin(d) * 0.08, b.r[1] + ch * 0.25, b.r[2]],
    s: b.s,
  };
};

/** Website-Layout: Kopfzeile, Bühne, drei Karten, Fußzeile */
export const layoutTable: SlabPose[] = [
  { p: [0, 1.02, 0], r: [0, 0, 0], s: [3.2, 0.3] },
  { p: [0, 0.3, 0], r: [0, 0, 0], s: [3.2, 1.0] },
  { p: [-1.08, -0.58, 0], r: [0, 0, 0], s: [1.02, 0.66] },
  { p: [0, -0.58, 0], r: [0, 0, 0], s: [1.02, 0.66] },
  { p: [1.08, -0.58, 0], r: [0, 0, 0], s: [1.02, 0.66] },
  { p: [0, -1.1, 0], r: [0, 0, 0], s: [3.2, 0.2] },
];
const layout = (i: number): SlabPose => layoutTable[i]!;

const explodedZ = [1.15, 0.45, -0.25, -0.45, -0.65, -1.3];
const exploded = (i: number): SlabPose => {
  const b = layoutTable[i]!;
  return { p: [b.p[0], b.p[1], explodedZ[i]!], r: [0, 0, 0], s: b.s };
};

/**
 * Galerie: drei Paare (Desktop + Handy) als Stapel, der nach hinten rechts zurückweicht.
 * Das aktive Paar steht vorn; erledigte Paare fliegen links an der Kamera vorbei hinaus.
 */
export function galleryProgress(ch: number) {
  // 0 … 2 über den angehefteten Teil des Beispiel-Abschnitts
  return clamp01((ch - 3.06) / 0.58) * 2;
}
const gallery = (i: number, ch: number): SlabPose => {
  const pair = Math.floor(i / 2);
  const isPhone = i % 2 === 1;
  const d = pair - galleryProgress(ch);
  let cx: number, cy: number, cz: number, ry: number;
  if (d >= 0) {
    cx = d * 1.45;
    cy = d * 0.5;
    cz = -d * 2.8;
    ry = -0.22 - d * 0.12;
  } else {
    cx = d * 5.5;
    cy = d * 0.4;
    cz = -d * 2.2;
    ry = -0.22 + d * 0.7;
  }
  if (!isPhone) return { p: [cx, cy, cz], r: [0, ry, 0], s: DESKTOP_SIZE };
  // Handy vorne rechts am Desktop, im lokalen Rahmen des Paares gedreht
  const ox = 1.12;
  const oz = 0.45;
  return {
    p: [cx + Math.cos(ry) * ox + Math.sin(ry) * oz, cy - 0.32, cz - Math.sin(ry) * ox + Math.cos(ry) * oz],
    r: [0, ry - 0.12, 0],
    s: PHONE_SIZE,
  };
};

/** Fortschritt der Ablauf-Spur 0…1 und daraus der aktive Schritt (0–2) – HTML und 3D teilen ihn */
export function processProgress(ch: number) {
  return smooth(clamp01((ch - 2.04) / 0.66));
}
export function processStep(ch: number) {
  return Math.min(2, Math.round(processProgress(ch) * 3));
}

/* ---------- Zeitleiste ---------- */

const F = (p: V3, r: V3): Formation => ({ p, r });

const keyframes: Keyframe[] = [
  { at: 0, formation: F([0, 0, 0], [-0.16, -0.62, 0.02]), slabs: hero },
  { at: 0.55, formation: F([0, 0, 0], [-0.1, -0.2, 0]), slabs: scatter },
  { at: 1.08, formation: F([0, 0, 0], [0, 0.05, 0]), slabs: scatter },
  { at: 1.5, formation: F([0, 0, 0], [-0.06, -0.3, 0]), slabs: layout },
  { at: 2.02, formation: F([0, 0, 0], [-0.04, -0.22, 0]), slabs: layout },
  { at: 2.24, formation: F([0, 0, 0], [-0.92, 0, -0.55]), slabs: exploded },
  { at: 2.5, formation: F([0, 0, 0], [-0.86, 0, -0.8]), slabs: exploded },
  { at: 2.7, formation: F([0, 0, 0], [-0.05, -0.3, 0]), slabs: layout },
  { at: 3.04, formation: F([0, 0, 0], [0, 0, 0]), slabs: gallery },
  { at: 3.8, formation: F([0, 0, 0], [0, 0, 0]), slabs: gallery },
  { at: 4.7, formation: F([0, 0, 0], [-0.05, 0.28, 0]), slabs: layout },
  { at: 6, formation: F([0, 0, 0], [-0.05, 0.28, 0]), slabs: layout },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: V3, b: V3, t: number, out: V3) => {
  out[0] = lerp(a[0], b[0], t);
  out[1] = lerp(a[1], b[1], t);
  out[2] = lerp(a[2], b[2], t);
  return out;
};

function segment(ch: number): [Keyframe, Keyframe, number] {
  const first = keyframes[0]!;
  if (ch <= first.at) return [first, first, 0];
  for (let k = 0; k < keyframes.length - 1; k++) {
    const a = keyframes[k]!;
    const b = keyframes[k + 1]!;
    if (ch <= b.at) return [a, b, smooth((ch - a.at) / (b.at - a.at))];
  }
  const last = keyframes[keyframes.length - 1]!;
  return [last, last, 0];
}

export function formationAt(ch: number, out: Formation): Formation {
  const [a, b, t] = segment(ch);
  lerp3(a.formation.p, b.formation.p, t, out.p);
  lerp3(a.formation.r, b.formation.r, t, out.r);
  return out;
}

export function slabAt(i: number, ch: number, out: SlabPose): SlabPose {
  const [a, b, t] = segment(ch);
  const pa = a.slabs(i, ch);
  const pb = b.slabs(i, ch);
  // Leichter Versatz je Platte: Teile kommen nacheinander an, nicht im Gleichschritt
  const stagger = clamp01(t * 1.25 - (i / SLAB_COUNT) * 0.25);
  const ts = t === 0 || t === 1 ? t : smooth(stagger);
  lerp3(pa.p, pb.p, ts, out.p);
  lerp3(pa.r, pb.r, ts, out.r);
  out.s[0] = lerp(pa.s[0], pb.s[0], ts);
  out.s[1] = lerp(pa.s[1], pb.s[1], ts);
  return out;
}

export const newPose = (): SlabPose => ({ p: [0, 0, 0], r: [0, 0, 0], s: [1, 1] });
export const newFormation = (): Formation => ({ p: [0, 0, 0], r: [0, 0, 0] });
