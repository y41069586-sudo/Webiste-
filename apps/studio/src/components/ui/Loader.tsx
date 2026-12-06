'use client';

import { useEffect, useRef, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { gsap } from 'gsap';
import { onSceneReady, motion } from '@/lib/store';

/**
 * Kurzer Auftakt: Wortmarke und Ladebalken, bis die Szene das erste Bild gerendert hat.
 * Spätestens nach 3,5 s geht es weiter – Inhalte sind ohnehin schon als HTML da.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const progress = useProgress((s) => s.progress);

  useEffect(() => {
    if (bar.current) gsap.to(bar.current, { scaleX: Math.max(0.08, progress / 100), duration: 0.4, ease: 'power2.out' });
  }, [progress]);

  useEffect(() => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      document.documentElement.classList.add('is-ready');
      window.dispatchEvent(new Event('studio:ready'));
      if (motion.reduced || !root.current) {
        setDone(true);
        return;
      }
      const tl = gsap.timeline({ onComplete: () => setDone(true) });
      tl.to(bar.current, { scaleX: 1, duration: 0.35, ease: 'power2.out' })
        .to('.loader-word span', { yPercent: -110, duration: 0.7, ease: 'power3.in', stagger: 0.025 }, '+=0.05')
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, '-=0.3');
    };
    const off = onSceneReady(finish);
    const noGl = document.documentElement.classList.contains('no-webgl');
    const timer = window.setTimeout(finish, noGl ? 200 : 3500);
    return () => {
      off();
      window.clearTimeout(timer);
    };
  }, []);

  if (done) return null;
  return (
    <div ref={root} className="loader" role="status" aria-live="polite">
      <span className="sr-only">Seite wird geladen</span>
      <div className="loader-word" aria-hidden="true">
        {'SeitenWerk'.split('').map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
      <div className="loader-track" aria-hidden="true">
        <div ref={bar} className="loader-bar" />
      </div>
    </div>
  );
}
