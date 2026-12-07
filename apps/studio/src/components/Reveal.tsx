'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from '@/lib/store';

gsap.registerPlugin(ScrollTrigger);

/**
 * Ruhige Einblendungen, jeweils einmal beim Hereinscrollen:
 * - [data-reveal]: sanft von unten
 * - .w > .wi (Überschriften): Wortmasken
 * - [data-photo]: Bild wird von unten aufgedeckt, darin leichte Parallaxe beim Scrollen
 * Ausgangszustand steht im CSS (html.js), damit nichts aufblitzt. Ohne Bewegung: alles sofort sichtbar.
 */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    // Klasse kommt aus dem Boot-Skript im <head> – steht schon fest, bevor irgendein Effekt läuft
    if (motion.reduced || root.classList.contains('reduced')) {
      root.classList.add('revealed');
      return;
    }
    const ctx = gsap.context(() => {
      // Hero sofort, Rest beim Hereinscrollen
      const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 });
      heroTl
        .to('.hero .wi', { y: 0, yPercent: 0, duration: 1.2, stagger: 0.05 })
        .to('.hero [data-reveal]:not([data-reveal="words"])', { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, '-=0.9')
        .to('.hero [data-photo]', { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.4, ease: 'expo.inOut' }, 0)
        .to('.hero [data-photo] img', { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.2);

      gsap.utils.toArray<HTMLElement>('main section:not(.hero) h2').forEach((h) => {
        gsap.to(h.querySelectorAll('.wi'), {
          y: 0,
          yPercent: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.04,
          scrollTrigger: { trigger: h, start: 'top 88%', once: true },
        });
      });
      ScrollTrigger.batch('main section:not(.hero) [data-reveal]:not([data-reveal="words"])', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08 }),
      });
      gsap.utils.toArray<HTMLElement>('main section:not(.hero) [data-photo]').forEach((el) => {
        const img = el.querySelector('img');
        gsap.to(el, {
          clipPath: 'inset(0% 0% 0% 0% round 24px)',
          duration: 1.3,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -6 },
            { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
          );
        }
      });
    });
    root.classList.add('revealed-js');
    return () => ctx.revert();
  }, []);
  return null;
}
