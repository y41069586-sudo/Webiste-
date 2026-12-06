'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { nav, PHONE_HREF } from '@/lib/content';
import { onChapter, overLight } from '@/lib/chapters';
import { Logo } from '../ui/Logo';

export function Nav() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  // Über dem hellen Blatt dunkle Schrift
  useEffect(() => onChapter(() => bar.current?.classList.toggle('on-light', overLight(44))), []);

  useEffect(() => {
    const p = panel.current;
    if (!p) return;
    document.documentElement.classList.toggle('menu-open', open);
    if (open) {
      p.hidden = false;
      gsap.fromTo(
        p,
        { clipPath: 'circle(0% at 100% 0%)' },
        { clipPath: 'circle(150% at 100% 0%)', duration: 0.8, ease: 'expo.out' },
      );
      gsap.fromTo(
        p.querySelectorAll('li'),
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.05, delay: 0.15, duration: 0.6, ease: 'power3.out' },
      );
      p.querySelector('a')?.focus();
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }
    if (!p.hidden) {
      gsap.to(p, {
        clipPath: 'circle(0% at 100% 0%)',
        duration: 0.5,
        ease: 'expo.in',
        onComplete: () => {
          p.hidden = true;
        },
      });
      toggle.current?.focus();
    }
    return undefined;
  }, [open]);

  return (
    <>
      <header ref={bar} className="nav">
        <a href="#start" className="nav-logo" aria-label="SeitenWerk – zum Anfang" data-cursor="Start">
          <Logo />
          <span>SeitenWerk</span>
        </a>
        <nav aria-label="Hauptnavigation" className="nav-links">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="link-roll">
                  <span data-text={n.label}>{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-end">
          <a className="nav-call" href={PHONE_HREF} data-cursor="Anrufen">
            <span className="nav-dot" aria-hidden="true" />
            Anrufen
          </a>
          <button
            ref={toggle}
            type="button"
            className="nav-menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? 'Menü schließen' : 'Menü öffnen'}</span>
            <span className="nav-burger" aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="menu" ref={panel} className="menu" hidden>
        <nav aria-label="Menü">
          <ul>
            {nav.map((n, i) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)}>
                  <small>{String(i + 1).padStart(2, '0')}</small>
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href={PHONE_HREF} onClick={() => setOpen(false)}>
                <small>☎</small>Anrufen
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
