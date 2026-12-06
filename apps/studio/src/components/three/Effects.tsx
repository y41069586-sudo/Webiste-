'use client';

import { useEffect, useRef } from 'react';
import { EffectComposer, Bloom, DepthOfField, Vignette, Noise, ToneMapping, SMAA } from '@react-three/postprocessing';
import { ToneMappingMode, BlendFunction, type DepthOfFieldEffect } from 'postprocessing';
import type * as THREE from 'three';
import type { Tier } from '@/lib/store';

/**
 * Nachbearbeitung: Bloom für leuchtende Kanten, Tiefenschärfe auf das Objekt,
 * feines Filmkorn gegen den „sterilen“ Render-Look, Vignette, AgX-Tonemapping.
 * Stufe „medium“ verzichtet auf die Tiefenschärfe (teuerster Pass).
 */
export function Effects({ tier, focus }: { tier: Tier; focus: THREE.Vector3 }) {
  const dof = useRef<DepthOfFieldEffect>(null);

  useEffect(() => {
    if (dof.current) dof.current.target = focus;
  }, [focus, tier]);

  if (tier === 'low') return null;

  if (tier === 'high')
    return (
      <EffectComposer multisampling={0} enableNormalPass={false}>
        <SMAA />
        <DepthOfField ref={dof} worldFocusRange={3.2} bokehScale={3.2} resolutionScale={0.5} />
        <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.92} luminanceSmoothing={0.15} radius={0.72} />
        <Vignette offset={0.28} darkness={0.62} />
        <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.32} />
        <ToneMapping mode={ToneMappingMode.AGX} />
      </EffectComposer>
    );

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <SMAA />
      <Bloom mipmapBlur intensity={0.8} luminanceThreshold={0.92} luminanceSmoothing={0.15} radius={0.7} />
      <Vignette offset={0.28} darkness={0.6} />
      <ToneMapping mode={ToneMappingMode.AGX} />
    </EffectComposer>
  );
}
