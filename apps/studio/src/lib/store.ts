/**
 * Gemeinsamer Bewegungszustand zwischen HTML (GSAP/Lenis) und WebGL-Szene.
 * Bewusst ein veränderliches Objekt statt React-State: Scroll- und Mauswerte ändern sich
 * mit 60–120 Hz und dürfen keine React-Renders auslösen. Die Szene liest sie in useFrame.
 */
export type Tier = 'high' | 'medium' | 'low';

export const motion = {
  /** Kontinuierlicher Kapitelwert: 0 = Hero, 1 = Verwandlung, 2 = Ablauf, 3 = Beispiele, 4 = Versprechen, 5 = Finale */
  chapter: 0,
  /** Normalisierte Mausposition −1 … 1 */
  pointer: { x: 0, y: 0 },
  /** Scrollgeschwindigkeit (Lenis), für leichte Verzerrung/Neigung */
  velocity: 0,
  reduced: false,
  /** Canvas ist vollständig verdeckt → nicht rendern */
  covered: false,
  tier: 'high' as Tier,
  /** Aktives Beispiel in der Galerie (0–2), vom HTML gesetzt */
  showcase: 0,
};

type Listener = () => void;
const listeners = new Set<Listener>();
let sceneReady = false;

export function markSceneReady() {
  if (sceneReady) return;
  sceneReady = true;
  listeners.forEach((l) => l());
}

export function onSceneReady(fn: Listener): () => void {
  if (sceneReady) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Weiche Kurve 0…1 */
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
/** Fenster: 0 vor a, 1 nach b, weich dazwischen */
export const range = (v: number, a: number, b: number) => smooth(clamp01((v - a) / (b - a)));
/** Glocke: steigt a→b auf 1, hält bis c, fällt bis d auf 0 */
export const band = (v: number, a: number, b: number, c: number, d: number) => range(v, a, b) * (1 - range(v, c, d));
