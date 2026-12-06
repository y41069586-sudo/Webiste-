/**
 * Kapitelmessung: Abschnitte mit data-chapter="i" liegen lückenlos untereinander.
 * Kapitel = i + (scrollY − Oberkante_i) / Höhe_i. Einfache, robuste Messung ohne Pinning
 * (Sticky-Inhalte erledigen das per CSS).
 */
import { motion } from './store';

type Listener = (chapter: number) => void;
const listeners = new Set<Listener>();
let tops: { top: number; height: number }[] = [];

export function measureChapters() {
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
  els.sort((a, b) => Number(a.dataset.chapter) - Number(b.dataset.chapter));
  const y = window.scrollY;
  tops = els.map((el) => {
    const r = el.getBoundingClientRect();
    return { top: r.top + y, height: Math.max(1, r.height) };
  });
}

export function updateChapter(scrollY: number) {
  if (!tops.length) return;
  let ch = 0;
  for (let i = 0; i < tops.length; i++) {
    const s = tops[i]!;
    if (scrollY >= s.top) ch = i + Math.min(1, (scrollY - s.top) / s.height);
  }
  motion.chapter = ch;
  listeners.forEach((l) => l(ch));
}

export function onChapter(fn: Listener): () => void {
  listeners.add(fn);
  fn(motion.chapter);
  return () => listeners.delete(fn);
}

/** Liegt die Bildschirmzeile y (px) über dem hellen Blatt? */
export function overLight(y: number): boolean {
  const sheet = document.getElementById('leistungen-wrap');
  if (!sheet) return false;
  const r = sheet.getBoundingClientRect();
  return r.top <= y && r.bottom >= y;
}
