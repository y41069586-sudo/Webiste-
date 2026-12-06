'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import type { Tier } from '@/lib/store';

// Three.js-Bündel erst im Browser laden: HTML ist sofort lesbar, die Szene kommt nach.
const Scene = dynamic(() => import('./three/Scene'), { ssr: false });

function detect(): { webgl: boolean; tier: Tier } {
  let webgl = false;
  try {
    const c = document.createElement('canvas');
    webgl = !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    webgl = false;
  }
  const nav = navigator as Navigator & { deviceMemory?: number };
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = window.innerWidth < 820;
  const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) < 4;
  const tier: Tier = coarse || small || weak ? 'medium' : 'high';
  return { webgl, tier };
}

/** Feste Leinwand hinter dem Inhalt. Ohne WebGL greift die HTML-Variante (Klasse no-webgl). */
export function Experience() {
  const [state, setState] = useState<{ webgl: boolean; tier: Tier } | null>(null);

  useEffect(() => {
    const d = detect();
    document.documentElement.classList.toggle('no-webgl', !d.webgl);
    setState(d);
  }, []);

  return (
    <div className="stage-canvas" aria-hidden="true">
      {state?.webgl ? <Scene initialTier={state.tier} /> : null}
    </div>
  );
}
