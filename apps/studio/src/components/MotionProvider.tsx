'use client';

import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from '@/lib/store';
import { measureChapters, updateChapter } from '@/lib/chapters';

gsap.registerPlugin(ScrollTrigger);

/** Lenis-Glättung + GSAP-Takt + Kapitelmessung + Mauszustand. Respektiert prefers-reduced-motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    motion.reduced = mq.matches;
    document.documentElement.classList.toggle('reduced', mq.matches);

    let lenis: Lenis | null = null;
    const raf = (time: number) => lenis?.raf(time * 1000);

    const onScroll = () => {
      updateChapter(window.scrollY);
      const sheet = document.getElementById('leistungen-wrap');
      if (sheet) {
        const r = sheet.getBoundingClientRect();
        motion.covered = r.top <= 0 && r.bottom >= window.innerHeight;
      }
    };

    if (!motion.reduced) {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
      lenis.on('scroll', (l: Lenis) => {
        motion.velocity = l.velocity;
        ScrollTrigger.update();
        onScroll();
      });
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      // Anker-Links weich ansteuern
      document.addEventListener('click', anchor);
    }
    function anchor(e: MouseEvent) {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a || !lenis) return;
      const id = a.getAttribute('href')!;
      const target = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0, duration: 1.6 });
      history.replaceState(null, '', id);
    }

    const remeasure = () => {
      measureChapters();
      onScroll();
    };
    remeasure();
    window.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(() => {
      remeasure();
      ScrollTrigger.refresh();
    });
    ro.observe(document.body);
    window.addEventListener('load', remeasure);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      motion.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      motion.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const onMq = () => window.location.reload();
    mq.addEventListener('change', onMq);

    return () => {
      lenis?.destroy();
      gsap.ticker.remove(raf);
      document.removeEventListener('click', anchor);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('load', remeasure);
      window.removeEventListener('pointermove', onMove);
      mq.removeEventListener('change', onMq);
      ro.disconnect();
    };
  }, []);

  return <>{children}</>;
}
