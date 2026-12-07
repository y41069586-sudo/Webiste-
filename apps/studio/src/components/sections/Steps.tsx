'use client';

import { useEffect, useRef, useState } from 'react';
import { steps } from '@/lib/content';
import { motion, clamp01 } from '@/lib/store';
import { Split } from '../ui/Split';

/**
 * Ablauf: angeheftet, immer nur ein Schritt im Fokus. Das 3D-Handy rechts dreht sich bei jedem
 * Schritt einmal und zeigt danach den passenden Bildschirm.
 */
export function Steps() {
  const section = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    let last = -1;
    const tick = () => {
      const el = section.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const span = Math.max(1, r.height - window.innerHeight);
        const p = clamp01(-r.top / span);
        const idx = Math.min(steps.length - 1, Math.floor(p * steps.length));
        if (idx !== last) {
          last = idx;
          motion.step = idx;
          setActive(idx);
        }
        if (bar.current) bar.current.style.transform = `scaleY(${p})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="ablauf" ref={section} className="steps">
      <div className="steps-sticky">
        <div className="shell steps-grid">
          <div className="steps-copy">
            <p className="eyebrow">So funktioniert’s</p>
            <Split className="h2" text="In drei Schritten zur eigenen Website." />
            <div className="steps-list">
              <span className="steps-rail" aria-hidden="true">
                <span ref={bar} className="steps-fill" />
              </span>
              <ol>
                {steps.map((s, i) => (
                  <li
                    key={s.title}
                    className={i === active ? 'is-active' : i < active ? 'is-done' : ''}
                    aria-current={i === active ? 'step' : undefined}
                  >
                    <span className="step-num">{i + 1}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <div className="step-body">
                        <div>
                          <p>{s.text}</p>
                          <span className="tag">{s.note}</span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="steps-visual">
            <div className="steps-halo" aria-hidden="true" />
            <div className="phone-slot steps-slot" data-phone-slot="steps" aria-hidden="true">
              <img className="phone-fallback" src="/img/maler-phone.webp" alt="" width={390} height={844} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
