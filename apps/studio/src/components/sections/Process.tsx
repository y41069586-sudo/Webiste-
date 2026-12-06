'use client';

import { useEffect, useRef } from 'react';
import { steps, PHONE_HREF } from '@/lib/content';
import { onChapter } from '@/lib/chapters';
import { motion } from '@/lib/store';
import { processProgress, processStep } from '../three/poses';
import { Split } from '../ui/Split';

/**
 * Kapitel 2: Horizontale Spur mit drei Schritten, gekoppelt an die Explosionszeichnung
 * der Website-Ebenen in 3D. Abschnitt 400 vh, angeheftet bis Kapitel ≈ 2,75.
 */
export function Process() {
  const track = useRef<HTMLOListElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(
    () =>
      onChapter((ch) => {
        const t = track.current;
        const v = viewport.current;
        if (!t || !v || motion.reduced) return;
        // Spur so verschieben, dass bei p = 0 … 1 nacheinander jede Karte links anliegt
        const items = Array.from(t.children) as HTMLElement[];
        const f = processProgress(ch) * (items.length - 1);
        const a = items[Math.floor(f)];
        const b = items[Math.min(items.length - 1, Math.ceil(f))];
        const max = Math.max(0, t.scrollWidth - v.clientWidth + parseFloat(getComputedStyle(v).paddingLeft));
        const x = a && b ? a.offsetLeft + (b.offsetLeft - a.offsetLeft) * (f - Math.floor(f)) : 0;
        t.style.transform = `translate3d(${-Math.min(x, max)}px, 0, 0)`;
        const active = processStep(ch);
        cards.current.forEach((c, i) => c?.classList.toggle('is-active', i === active && ch >= 1.9 && ch < 2.85));
      }),
    [],
  );

  return (
    <section id="ablauf" data-chapter="2" className="tall tall-4" aria-labelledby="ablauf-title">
      <div className="sticky-frame process-frame">
        <div className="shell process-head">
          <p className="kicker" data-reveal="fade">
            <span className="mono">Kapitel 02</span> So arbeitet SeitenWerk
          </p>
          <Split id="ablauf-title" className="display h2" text="Drei Schritte.|_Kein Verkaufsgespräch._" />
          <p className="section-lede" data-reveal="fade">
            Kein Fragebogen, keine Hausaufgaben. Sie nennen uns Ihren Betrieb, den Rest erledigen wir.
          </p>
        </div>
        <div ref={viewport} className="process-viewport">
          <ol ref={track} className="process-track">
            {steps.map((s, i) => (
              <li key={s.n} ref={(el) => void (cards.current[i] = el)} className="step glass">
                <div className="step-top">
                  <span className="step-n">{s.n}</span>
                  <span className="step-meta mono">{s.meta}</span>
                </div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-text">{s.text}</p>
                <span className="step-progress" aria-hidden="true" />
              </li>
            ))}
            <li className="step step-end">
              <p className="display step-end-title">
                Bereit, wenn <em className="accent">Sie es sind.</em>
              </p>
              <a href={PHONE_HREF} className="btn btn-light" data-cursor="Anrufen">
                <span>Betrieb nennen</span>
                <span className="btn-icon" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
