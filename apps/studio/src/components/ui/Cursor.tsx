'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * Eigener Cursor-Begleiter (zusätzlich zum Systemzeiger, der bleibt): kleiner Ring, der über
 * Links wächst und ein Wort zeigt (data-cursor="Anrufen"). Nur Maus, nicht bei reduzierter Bewegung.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.style.display = 'flex';
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
    let active: Element | null = null;
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const t = (e.target as Element | null)?.closest('a, button, summary, [data-cursor]') ?? null;
      if (t !== active) {
        active = t;
        const word = t?.getAttribute('data-cursor') ?? '';
        if (label.current) label.current.textContent = word;
        el.classList.toggle('is-link', !!t);
        el.classList.toggle('has-label', !!word);
      }
    };
    const down = () => el.classList.add('is-down');
    const up = () => el.classList.remove('is-down');
    const out = () => gsap.to(el, { opacity: 0, duration: 0.2 });
    const over = () => gsap.to(el, { opacity: 1, duration: 0.2 });
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.documentElement.addEventListener('pointerleave', out);
    document.documentElement.addEventListener('pointerenter', over);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('pointerleave', out);
      document.documentElement.removeEventListener('pointerenter', over);
    };
  }, []);

  return (
    <div ref={ring} className="cursor" aria-hidden="true">
      <span ref={label} className="cursor-label" />
    </div>
  );
}
