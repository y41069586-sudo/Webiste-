'use client';

import { useEffect, useRef } from 'react';
import { onChapter, overLight } from '@/lib/chapters';

const labels = ['Start', 'Idee', 'Ablauf', 'Beispiele', 'Leistungen', 'Kontakt'];
const targets = ['#start', '#verwandlung', '#ablauf', '#beispiele', '#leistungen', '#kontakt'];

/** Seitliche Kapitelanzeige mit Fortschritt – zugleich Sprungnavigation. */
export function ChapterRail() {
  const root = useRef<HTMLElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  useEffect(
    () =>
      onChapter((ch) => {
        const idx = Math.min(labels.length - 1, Math.floor(ch + 0.15));
        root.current?.querySelectorAll('a').forEach((a, i) => {
          if (i === idx) a.setAttribute('aria-current', 'step');
          else a.removeAttribute('aria-current');
        });
        if (fill.current) fill.current.style.transform = `scaleY(${Math.min(1, ch / (labels.length - 1))})`;
        root.current?.classList.toggle('on-light', overLight(window.innerHeight / 2));
      }),
    [],
  );
  return (
    <nav ref={root} className="rail" aria-label="Kapitel">
      <span className="rail-line" aria-hidden="true">
        <span ref={fill} className="rail-fill" />
      </span>
      <ol>
        {labels.map((l, i) => (
          <li key={l}>
            <a href={targets[i]}>
              <span className="rail-n">{String(i).padStart(2, '0')}</span>
              <span className="rail-l">{l}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
