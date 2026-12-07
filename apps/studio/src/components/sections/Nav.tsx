'use client';

import { useEffect, useRef, useState } from 'react';
import { nav, PHONE_HREF } from '@/lib/content';
import { Logo } from '../ui/Logo';

export function Nav() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => bar.current?.classList.toggle('is-scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header ref={bar} className="nav">
      <div className="shell nav-inner">
        <a href="#start" className="brand" aria-label="SeitenWerk – zum Anfang">
          <Logo />
          <span>SeitenWerk</span>
        </a>
        <nav aria-label="Hauptnavigation" className="nav-links">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-end">
          <a className="btn btn-primary btn-sm" href={PHONE_HREF}>
            Anrufen
          </a>
          <button
            ref={toggle}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? 'Menü schließen' : 'Menü öffnen'}</span>
            <span className="burger" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <ul className="shell">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
