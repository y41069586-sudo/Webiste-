'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// Three.js erst im Browser nachladen – Text und Bilder sind sofort da.
const PhoneScene = dynamic(() => import('./three/PhoneScene'), { ssr: false });

export function PhoneLayer() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let gl = false;
    try {
      const c = document.createElement('canvas');
      gl = !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      gl = false;
    }
    document.documentElement.classList.toggle('no-webgl', !gl);
    setOk(gl);
  }, []);
  return <div className="phone-layer">{ok ? <PhoneScene /> : null}</div>;
}
