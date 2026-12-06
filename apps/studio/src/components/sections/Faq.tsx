'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { motion } from '@/lib/store';

/** Akkordeon aus <details>: funktioniert ohne JS, mit JS weich animiert. */
export function Faq({ items }: { items: [string, string][] }) {
  const list = useRef<HTMLDivElement>(null);

  const onToggle = (e: React.MouseEvent<HTMLElement>) => {
    if (motion.reduced) return;
    const details = (e.currentTarget as HTMLElement).parentElement as HTMLDetailsElement;
    const body = details.querySelector<HTMLElement>('.faq-body');
    if (!body) return;
    e.preventDefault();
    if (details.open) {
      gsap.to(body, {
        height: 0,
        opacity: 0,
        duration: 0.45,
        ease: 'power3.inOut',
        onComplete: () => {
          details.open = false;
          gsap.set(body, { clearProps: 'height,opacity' });
        },
      });
    } else {
      details.open = true;
      gsap.fromTo(body, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.55, ease: 'power3.out' });
    }
  };

  return (
    <div ref={list} className="faq">
      {items.map(([q, a], i) => (
        <details key={q} className="faq-item" data-reveal="fade">
          <summary onClick={onToggle}>
            <span className="faq-n mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="faq-q">{q}</span>
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <div className="faq-body">
            <p>{a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
