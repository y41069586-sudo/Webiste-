'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from '@/lib/store';

gsap.registerPlugin(ScrollTrigger);

/**
 * Zentrale Einblendungen: Wortmasken, Fades, Karten, Hero-Auftakt nach dem Loader,
 * Blatt-Übergang des hellen Abschnitts. Bei reduzierter Bewegung bleibt alles sofort sichtbar.
 */
export function RevealController() {
  useEffect(() => {
    if (motion.reduced) return;
    const ctx = gsap.context(() => {
      // Abschnittsüberschriften (nicht Hero)
      gsap.utils.toArray<HTMLElement>('[data-reveal="words"]').forEach((el) => {
        if (el.closest('.hero')) return;
        gsap.from(el.querySelectorAll('.wi'), {
          yPercent: 115,
          rotate: 4,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.from(el, {
          y: 34,
          autoAlpha: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });
      ScrollTrigger.batch('[data-reveal="card"]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) =>
          gsap.from(els, {
            y: 60,
            autoAlpha: 0,
            rotateX: -18,
            transformOrigin: '50% 0%',
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.08,
          }),
      });

      // Helles Blatt: steigt mit runden Ecken auf, geht am Ende wieder in die Nacht über
      const sheet = document.getElementById('leistungen-wrap');
      if (sheet) {
        gsap.fromTo(
          sheet,
          { clipPath: 'inset(0% 4% 0% 4% round 48px 48px 0px 0px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
            ease: 'none',
            scrollTrigger: { trigger: sheet, start: 'top bottom', end: 'top 15%', scrub: true },
          },
        );
        gsap.fromTo(
          sheet,
          { '--sheet-bottom': '0px' },
          {
            '--sheet-bottom': '56px',
            ease: 'none',
            scrollTrigger: { trigger: sheet, start: 'bottom bottom', end: 'bottom 40%', scrub: true },
          },
        );
      }

      // Riesige Wortmarke im Footer
      gsap.from('.footer-mark', {
        yPercent: 40,
        ease: 'none',
        scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true },
      });
    });

    // Hero-Auftakt erst, wenn der Loader weg ist
    const intro = () => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.hero-title .wi', { yPercent: 120, rotate: 6, duration: 1.4, stagger: 0.06 })
        .from('[data-hero]', { y: 26, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, '-=1.0')
        .from('.nav, .rail', { autoAlpha: 0, y: -12, duration: 1 }, '-=1.1');
    };
    const ready = document.documentElement.classList.contains('is-ready');
    if (ready) intro();
    else window.addEventListener('studio:ready', intro, { once: true });

    return () => {
      ctx.revert();
      window.removeEventListener('studio:ready', intro);
    };
  }, []);
  return null;
}
