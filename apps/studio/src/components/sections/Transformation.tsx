'use client';

import { useEffect, useRef } from 'react';
import { transformation } from '@/lib/content';
import { onChapter } from '@/lib/chapters';
import { band, clamp01 } from '@/lib/store';

/**
 * Kapitel 1: Während die 3D-Platten von verstreuten Angaben zum Layout zusammenfinden,
 * wechseln links drei Textstufen. Angeheftet über ~2/3 des Abschnitts (Sticky, 300 vh).
 */
const windows: [number, number, number, number][] = [
  [0.85, 0.92, 1.18, 1.24],
  [1.18, 1.24, 1.4, 1.46],
  [1.4, 1.46, 1.75, 1.95],
];

export function Transformation() {
  const blocks = useRef<(HTMLDivElement | null)[]>([]);
  const meter = useRef<HTMLSpanElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(
    () =>
      onChapter((ch) => {
        let current = 0;
        windows.forEach((w, i) => {
          const el = blocks.current[i];
          if (!el) return;
          const v = i === 0 ? (ch < w[1] ? 1 : band(ch, -1, 0, w[2], w[3])) : band(ch, ...w);
          el.style.opacity = String(v);
          el.style.transform = `translate3d(0, ${(1 - v) * (ch < w[1] ? 28 : -28)}px, 0)`;
          el.style.filter = v < 0.999 ? `blur(${(1 - v) * 6}px)` : '';
          el.setAttribute('aria-hidden', v < 0.5 ? 'true' : 'false');
          if (v > 0.5) current = i;
        });
        if (meter.current) meter.current.style.transform = `scaleX(${clamp01((ch - 1) / 0.62)})`;
        if (count.current) count.current.textContent = `0${current + 1}`;
      }),
    [],
  );

  return (
    <section id="verwandlung" data-chapter="1" className="tall tall-3" aria-labelledby="verwandlung-title">
      <div className="sticky-frame">
        <div className="shell trans-grid">
          <div className="trans-copy">
            <p className="kicker">
              <span className="mono">Kapitel 01</span> Die Idee
            </p>
            <h2 id="verwandlung-title" className="sr-only">
              Aus Ihrem Eintrag wird eine Website
            </h2>
            <div className="trans-stack">
              {transformation.map((t, i) => (
                <div key={t.title} ref={(el) => void (blocks.current[i] = el)} className="trans-block">
                  <p className="trans-kicker">{t.kicker}</p>
                  <p className="display trans-title">{t.title}</p>
                  <p className="trans-text">{t.text}</p>
                </div>
              ))}
            </div>
            <div className="trans-meter" aria-hidden="true">
              <span ref={count} className="mono">
                01
              </span>
              <span className="meter">
                <span ref={meter} className="meter-fill" />
              </span>
              <span className="mono">03</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
