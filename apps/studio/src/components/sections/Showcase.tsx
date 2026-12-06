'use client';

import { useEffect, useRef, useState } from 'react';
import { examples } from '@/lib/content';
import { onChapter } from '@/lib/chapters';
import { motion } from '@/lib/store';
import { galleryProgress } from '../three/poses';
import { Split } from '../ui/Split';

/**
 * Kapitel 3: Die Glasplatten werden zu Rahmen dreier Beispiel-Entwürfe auf einem Ring.
 * Links die Beschriftung, synchron zum aktiven Paar. Ohne WebGL: normale Bildergalerie.
 */
export function Showcase() {
  const [active, setActive] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let last = -1;
    return onChapter((ch) => {
      const g = galleryProgress(ch);
      const idx = Math.max(0, Math.min(2, Math.round(g)));
      if (idx !== last) {
        last = idx;
        setActive(idx);
      }
      if (bar.current) bar.current.style.transform = `scaleX(${g / 2})`;
      // Tiefen-Übergang: Inhalt weicht zurück, während das helle Blatt aufsteigt
      const f = frame.current;
      if (f && !motion.reduced) {
        const k = Math.max(0, Math.min(1, (ch - 3.72) / 0.26));
        f.style.transform = `scale(${1 - k * 0.06})`;
        f.style.opacity = String(1 - k * 0.7);
      }
    });
  }, []);

  return (
    <section id="beispiele" data-chapter="3" className="tall tall-35" aria-labelledby="beispiele-title">
      <div ref={frame} className="sticky-frame">
        <div className="shell show-grid">
          <div className="show-copy">
            <p className="kicker" data-reveal="fade">
              <span className="mono">Kapitel 03</span> Beispiele
            </p>
            <Split id="beispiele-title" className="display h2" text="Jede Seite,|_passend gemacht._" />
            <p className="section-lede" data-reveal="fade">
              Keine zwei Entwürfe sehen gleich aus. Aufbau, Schrift und Farben richten sich nach Ihrem Handwerk.
            </p>
            <ol className="show-list" aria-label="Beispiel-Entwürfe">
              {examples.map((e, i) => (
                <li key={e.name} className={i === active ? 'is-active' : ''} aria-current={i === active ? 'true' : undefined}>
                  <span className="show-n mono">0{i + 1}</span>
                  <span className="show-name">{e.name}</span>
                  <span className="show-trade">{e.trade}</span>
                  <span className="show-note">
                    {e.note} <span className="mono">{e.domain}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="show-meter" aria-hidden="true">
              <span ref={bar} className="meter-fill" />
            </div>
            <p className="fineprint">
              Drei erfundene Musterbetriebe, drei echte Entwürfe aus unserem System. Fotos darin sind gekennzeichnete
              Beispielbilder; in Ihrer Website stehen später nur Ihre eigenen.
            </p>
          </div>
          {/* HTML-Variante für Geräte ohne WebGL oder mit reduzierter Bewegung */}
          <div className="show-fallback">
            {examples.map((e) => (
              <figure key={e.name}>
                <img
                  src={e.desktop}
                  alt={`Entwurf für den fiktiven Betrieb „${e.name}“ (${e.trade})`}
                  width={1200}
                  height={750}
                  loading="lazy"
                />
                <figcaption>{e.name} · fiktives Beispiel</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
