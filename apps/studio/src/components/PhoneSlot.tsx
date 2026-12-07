'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { PhoneKind } from './three/PhoneCanvas';

// Three.js erst im Browser nachladen – Text und Bilder sind sofort da.
const PhoneCanvas = dynamic(() => import('./three/PhoneCanvas'), { ssr: false });

let webgl: boolean | null = null;
const hasWebGL = () => {
  if (webgl !== null) return webgl;
  try {
    const c = document.createElement('canvas');
    webgl = !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    webgl = false;
  }
  return webgl;
};

/**
 * Platz für ein 3D-Handy im Layout. Das WebGL-Bild wird erst angelegt, wenn der Platz in die Nähe
 * des sichtbaren Bereichs kommt. Ohne WebGL (oder ohne JS) steht ein Screenshot an seiner Stelle.
 */
export function PhoneSlot({ kind, className, fallback }: { kind: PhoneKind; className: string; fallback: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [noGl, setNoGl] = useState(false);
  const onReady = useCallback(() => ref.current?.classList.add('is-3d'), []);

  useEffect(() => {
    if (!hasWebGL()) {
      setNoGl(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setMount(true);
          io.disconnect();
        }
      },
      { rootMargin: '80% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`phone-slot ${className} ${noGl ? 'no-gl' : ''}`} data-phone-slot={kind} aria-hidden="true">
      <img className="phone-fallback" src={fallback} alt="" width={390} height={844} loading="lazy" />
      {mount ? (
        <div className="phone-stage">
          <PhoneCanvas kind={kind} onReady={onReady} />
        </div>
      ) : null}
    </div>
  );
}
