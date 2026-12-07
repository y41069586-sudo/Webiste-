'use client';

import { forwardRef, useMemo } from 'react';
import * as THREE from 'three';

/** Maße des Handys in Welt-Einheiten (Seitenverhältnis wie ein aktuelles Smartphone) */
export const PHONE_W = 0.78;
export const PHONE_H = 1.6;
const DEPTH = 0.085;
const RADIUS = 0.12;
const BEZEL = 0.026;

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Flache Form mit UVs 0…1 über die Bounding-Box (für die Bildschirmtextur) */
function screenGeometry(w: number, h: number, r: number) {
  const geo = new THREE.ShapeGeometry(roundedRect(w, h, r), 24);
  const pos = geo.getAttribute('position') as THREE.BufferAttribute;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = pos.getX(i) / w + 0.5;
    uv[i * 2 + 1] = pos.getY(i) / h + 0.5;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

/**
 * Prozedurales Smartphone: abgerundeter Aluminiumrahmen mit Fase, Glasfront mit Spiegelung,
 * Kamerainsel und Seitentasten. Der Bildschirm bekommt seine Textur über `screen`.
 */
export const Phone = forwardRef<THREE.Group, { screen: THREE.Material }>(function Phone({ screen }, ref) {
  const parts = useMemo(() => {
    const bevel = 0.014;
    const body = new THREE.ExtrudeGeometry(roundedRect(PHONE_W - bevel * 2, PHONE_H - bevel * 2, RADIUS - bevel), {
      depth: DEPTH - bevel * 2,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 5,
      curveSegments: 18,
    });
    body.translate(0, 0, -(DEPTH - bevel * 2) / 2);
    body.computeVertexNormals();
    const glass = screenGeometry(PHONE_W - 0.012, PHONE_H - 0.012, RADIUS - 0.006);
    const display = screenGeometry(PHONE_W - BEZEL * 2, PHONE_H - BEZEL * 2, RADIUS - BEZEL);
    const module = new THREE.ExtrudeGeometry(roundedRect(0.3, 0.3, 0.07), {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.006,
      bevelSegments: 3,
    });
    const lens = new THREE.CylinderGeometry(0.052, 0.056, 0.03, 32);
    lens.rotateX(Math.PI / 2);
    const button = new THREE.BoxGeometry(0.012, 0.16, 0.03);
    return { body, glass, display, module, lens, button };
  }, []);

  const mats = useMemo(
    () => ({
      frame: new THREE.MeshPhysicalMaterial({
        color: '#c9d2e3',
        metalness: 1,
        roughness: 0.28,
        clearcoat: 0.4,
        envMapIntensity: 1.1,
      }),
      black: new THREE.MeshPhysicalMaterial({
        color: '#0d0f14',
        metalness: 0.2,
        roughness: 0.35,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: '#ffffff',
        metalness: 0,
        roughness: 0.04,
        transparent: true,
        opacity: 0.1,
        clearcoat: 1,
        envMapIntensity: 1.6,
        depthWrite: false,
      }),
      lens: new THREE.MeshPhysicalMaterial({
        color: '#101522',
        metalness: 0.6,
        roughness: 0.12,
        clearcoat: 1,
        envMapIntensity: 2,
      }),
      back: new THREE.MeshPhysicalMaterial({ color: '#dfe5f0', metalness: 0.15, roughness: 0.45, clearcoat: 0.6 }),
    }),
    [],
  );

  const zFront = DEPTH / 2;
  return (
    <group ref={ref}>
      <mesh geometry={parts.body} material={mats.frame} />
      {/* Schwarze Glasfläche (Rand um das Display) */}
      <mesh geometry={parts.glass} material={mats.black} position={[0, 0, zFront + 0.0005]} />
      <mesh geometry={parts.display} material={screen} position={[0, 0, zFront + 0.001]} />
      <mesh geometry={parts.glass} material={mats.glass} position={[0, 0, zFront + 0.002]} />
      {/* Rückseite */}
      <mesh geometry={parts.glass} material={mats.back} position={[0, 0, -zFront - 0.0005]} rotation={[0, Math.PI, 0]} />
      <mesh geometry={parts.module} material={mats.back} position={[0.18, 0.56, -zFront - 0.018]} rotation={[0, Math.PI, 0]} />
      <mesh geometry={parts.lens} material={mats.lens} position={[0.1, 0.64, -zFront - 0.03]} />
      <mesh geometry={parts.lens} material={mats.lens} position={[0.1, 0.48, -zFront - 0.03]} />
      <mesh geometry={parts.lens} material={mats.lens} position={[0.25, 0.56, -zFront - 0.03]} scale={0.7} />
      {/* Tasten */}
      <mesh geometry={parts.button} material={mats.frame} position={[PHONE_W / 2 + 0.004, 0.32, 0]} />
      <mesh geometry={parts.button} material={mats.frame} position={[-PHONE_W / 2 - 0.004, 0.42, 0]} scale={[1, 0.55, 1]} />
      <mesh geometry={parts.button} material={mats.frame} position={[-PHONE_W / 2 - 0.004, 0.24, 0]} />
    </group>
  );
});
