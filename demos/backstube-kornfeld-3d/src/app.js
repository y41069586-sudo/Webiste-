/*
 * Backstube Kornfeld · 3D-Demo
 * Ein prozedural erzeugtes Brot (Three.js), das beim Scrollen vom Teig zur Kruste gebacken wird,
 * dazu Scroll-Storytelling mit GSAP (ScrollTrigger, SplitText) und Lenis.
 * Alles wird mit esbuild zu assets/js/app.js gebündelt und selbst gehostet: keine Drittanbieter-Requests.
 * Bei prefers-reduced-motion oder ohne WebGL bleibt die Seite statisch (Poster + gestapelte Kapitel).
 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, IcosahedronGeometry, MeshStandardMaterial, Mesh, Group,
  DirectionalLight, HemisphereLight, PointLight, BufferGeometry, BufferAttribute, Points, ShaderMaterial,
  CanvasTexture, PlaneGeometry, MeshBasicMaterial, ACESFilmicToneMapping, SRGBColorSpace, Color, AdditiveBlending
} from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fein = matchMedia('(pointer: fine)').matches;
const breit = () => innerWidth >= 900;
const html = document.documentElement;
const EASE = 'cubic-bezier(.25,.46,.45,.94)';
gsap.config({ nullTargetWarn: false });

/* ---------------------------------------------------------------- Rauschen */
const perm = new Uint8Array(512);
{
  const p = Array.from({ length: 256 }, (_, i) => i);
  let s = 1962; // fester Seed: jedes Brot sieht gleich aus
  for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
}
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;
function grad(h, x, y, z) {
  const u = (h & 15) < 8 ? x : y, v = (h & 15) < 4 ? y : ((h & 15) === 12 || (h & 15) === 14) ? x : z;
  return ((h & 1) ? -u : u) + ((h & 2) ? -v : v);
}
function noise(x, y, z) {
  const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
  x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
  const u = fade(x), v = fade(y), w = fade(z);
  const A = perm[X] + Y, AA = perm[A] + Z, AB = perm[A + 1] + Z, B = perm[X + 1] + Y, BA = perm[B] + Z, BB = perm[B + 1] + Z;
  return lerp(lerp(lerp(grad(perm[AA], x, y, z), grad(perm[BA], x - 1, y, z), u),
    lerp(grad(perm[AB], x, y - 1, z), grad(perm[BB], x - 1, y - 1, z), u), v),
    lerp(lerp(grad(perm[AA + 1], x, y, z - 1), grad(perm[BA + 1], x - 1, y, z - 1), u),
      lerp(grad(perm[AB + 1], x, y - 1, z - 1), grad(perm[BB + 1], x - 1, y - 1, z - 1), u), v), w);
}
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lin = (c) => Math.pow(c, 2.2); // sRGB -> linear für Vertex-Farben
const rgb = (h) => { const c = new Color(h); return [c.r, c.g, c.b]; }; // Color() liefert bereits linear

/* ---------------------------------------------------------------- Brot */
const FARBE = {
  teig: rgb('#E9DCC4'), teigSchatten: rgb('#D9C6A4'),
  krusteOben: rgb('#5A3115'), krusteSeite: rgb('#93582C'), boden: rgb('#6B421F'),
  krume: rgb('#EBC88E'), mehl: rgb('#F1ECE2')
};
// drei diagonale Einschnitte über die Länge
const SCHNITTE = [-0.78, 0, 0.78].map((x) => ({ x, dx: 0.42, dz: 1 }));
SCHNITTE.forEach((s) => { const l = Math.hypot(s.dx, s.dz); s.dx /= l; s.dz /= l; });

function baueBrot(detail) {
  let geo = new IcosahedronGeometry(1, detail);
  geo.deleteAttribute('normal'); geo.deleteAttribute('uv');
  geo = mergeVertices(geo);
  const pos = geo.attributes.position, n = pos.count;
  const basis = new Float32Array(pos.array), info = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) {
    const x = basis[i * 3], y = basis[i * 3 + 1], z = basis[i * 3 + 2];
    const px = x * 1.62, pz = z;
    // Einschnitt: vorzeichenbehafteter Abstand zur nächsten Schnittlinie (xz-Ebene)
    let best = 9, sign = 1;
    for (const s of SCHNITTE) {
      const rx = px - s.x, rz = pz;
      const t = rx * s.dx + rz * s.dz;
      if (Math.abs(t) > 0.82) continue;
      const d = rx * s.dz - rz * s.dx;
      const ende = smooth(0.82, 0.55, Math.abs(t));
      if (Math.abs(d) / Math.max(ende, 0.05) < Math.abs(best)) { best = d / Math.max(ende, 0.05); sign = Math.sign(d) || 1; }
    }
    info[i * 6] = best;
    info[i * 6 + 1] = noise(x * 5.2, y * 5.2, z * 5.2);           // grobe Krustenstruktur
    info[i * 6 + 2] = noise(x * 17 + 3, y * 17, z * 17);           // feine Poren
    info[i * 6 + 3] = noise(x * 6.5 + 7, y * 6.5, z * 6.5 + 1) + noise(x * 19, y * 19 + 3, z * 19) * 0.35; // Mehlstaub
    info[i * 6 + 4] = noise(x * 1.3 + 11, y * 1.3, z * 1.3);       // Unregelmäßigkeit der Form
    info[i * 6 + 5] = sign;
  }
  geo.setAttribute('color', new BufferAttribute(new Float32Array(n * 3), 3));
  return { geo, basis, info, n };
}

function formeBrot(b, gare, back) {
  const pos = b.geo.attributes.position.array, col = b.geo.attributes.color.array;
  const hoehe = lerp(0.5, 0.74, gare), breite = lerp(1.48, 1.62, gare), tiefe = lerp(0.92, 1.0, gare);
  const offen = smooth(0.25, 1, back);
  const w = 0.05 + 0.075 * offen, tief = 0.035 + 0.15 * offen;
  for (let i = 0; i < b.n; i++) {
    const i3 = i * 3, i6 = i * 6;
    const x = b.basis[i3], y = b.basis[i3 + 1], z = b.basis[i3 + 2];
    const d = b.info[i6], grob = b.info[i6 + 1], fein_ = b.info[i6 + 2], mehlN = b.info[i6 + 3], form = b.info[i6 + 4];
    let px = x * breite * (1 + form * 0.05), py = y * hoehe, pz = z * tiefe * (1 + form * 0.04);
    // flacher Boden, leicht ausgestellter Fuß
    if (py < -0.18) { const u = -0.18 - py; py = -0.18 - u * 0.22; px *= 1 + u * 0.18; pz *= 1 + u * 0.18; }
    const oben = smooth(0.05, 0.6, y);
    // Einschnitt mit „Ohr“: Rille plus aufgestellte Kante auf einer Seite
    const rille = Math.exp(-(d * d) / (w * w)) * oben;
    const ohr = Math.exp(-((d - w * 1.5) ** 2) / (w * w * 0.6)) * oben * offen;
    const nx = x / breite, ny = y / hoehe, nz = z / tiefe, nl = Math.hypot(nx, ny, nz) || 1;
    const disp = -rille * tief + ohr * 0.055 + (grob * 0.022 + fein_ * 0.006) * (0.35 + back) + gare * 0.02 * oben;
    px += nx / nl * disp; py += ny / nl * disp; pz += nz / nl * disp;
    pos[i3] = px; pos[i3 + 1] = py; pos[i3 + 2] = pz;
    // Farbe
    const seite = 1 - oben, unten = smooth(-0.05, -0.5, y);
    const k = [0, 1, 2].map((c) => {
      let kr = lerp(FARBE.krusteSeite[c], FARBE.krusteOben[c], oben);
      kr = lerp(kr, FARBE.boden[c], unten);
      kr *= 1 + grob * 0.35 + fein_ * 0.25;
      let tg = lerp(FARBE.teig[c], FARBE.teigSchatten[c], seite * 0.5 + grob * 0.4);
      let f = lerp(tg, kr, smooth(0.15, 1, back));
      f = lerp(f, FARBE.krume[c], rille * offen * 0.9);
      const mehl = smooth(0.12, 0.5, mehlN) * smooth(0.25, 0.85, y) * (1 - rille) * 0.7;
      return lerp(f, FARBE.mehl[c], mehl);
    });
    col[i3] = k[0]; col[i3 + 1] = k[1]; col[i3 + 2] = k[2];
  }
  b.geo.attributes.position.needsUpdate = true;
  b.geo.attributes.color.needsUpdate = true;
  b.geo.computeVertexNormals();
}

/* ---------------------------------------------------------------- Mehlstaub */
function baueStaub(anzahl) {
  const g = new BufferGeometry();
  const p = new Float32Array(anzahl * 3), s = new Float32Array(anzahl), v = new Float32Array(anzahl);
  for (let i = 0; i < anzahl; i++) {
    p[i * 3] = (Math.random() - 0.5) * 9; p[i * 3 + 1] = (Math.random() - 0.5) * 5; p[i * 3 + 2] = (Math.random() - 0.5) * 5;
    s[i] = 0.4 + Math.random() * 1.4; v[i] = 0.04 + Math.random() * 0.12;
  }
  g.setAttribute('position', new BufferAttribute(p, 3));
  g.setAttribute('groesse', new BufferAttribute(s, 1));
  const mat = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { uZeit: { value: 0 }, uPx: { value: 1 }, uStaerke: { value: 0.55 } },
    vertexShader: `attribute float groesse; uniform float uZeit; uniform float uPx; varying float vA;
      void main(){ vec3 p = position;
        p.y = mod(p.y + uZeit * (0.06 + groesse * 0.05) + 2.5, 5.0) - 2.5;
        p.x += sin(uZeit * 0.4 + position.z * 2.0) * 0.12;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = groesse * 0.028 * uPx / -mv.z;
        vA = smoothstep(2.5, 1.6, abs(p.y));
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uStaerke; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(1.0, 0.86, 0.66, a * a * vA * uStaerke); }`
  });
  return new Points(g, mat);
}

function schattenTextur() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}

function webglMoeglich() {
  try { const c = document.createElement('canvas'); return !!(window.WebGL2RenderingContext && c.getContext('webgl2')); } catch { return false; }
}

/* ---------------------------------------------------------------- Bühne */
function starteBuehne() {
  const canvas = document.getElementById('brot');
  const buehne = document.querySelector('.buehne');
  const mobil = !breit();
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobil ? 1.6 : 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  const cam = new PerspectiveCamera(30, 1, 0.1, 50);
  const brot = baueBrot(mobil ? 56 : 80);
  const mat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
  const mesh = new Mesh(brot.geo, mat);
  const halter = new Group(); halter.add(mesh); scene.add(halter);
  const schatten = new Mesh(new PlaneGeometry(4.6, 2.6), new MeshBasicMaterial({ map: schattenTextur(), transparent: true, depthWrite: false }));
  schatten.rotation.x = -Math.PI / 2; schatten.position.y = -0.27; halter.add(schatten);
  const staub = baueStaub(mobil ? 260 : 520); scene.add(staub);

  scene.add(new HemisphereLight(0xffe6c4, 0x2a160b, 0.75));
  const key = new DirectionalLight(0xffd6a8, 2.1); key.position.set(3, 4.5, 3); scene.add(key);
  const rand = new DirectionalLight(0xffa25a, 1.7); rand.position.set(-3.5, 1.2, -3); scene.add(rand);
  const ofen = new PointLight(0xff6a1a, 0, 9, 1.6); ofen.position.set(0.4, -0.9, 2.2); scene.add(ofen);

  // Zustand, den der Scroll-Zeitstrahl steuert
  const Z = { gare: 1, back: 1, drehung: 0, kamZ: 7.6, kamY: 1.2, x: mobil ? 0 : 1.2, y: mobil ? 0.78 : 0.08, mass: mobil ? 0.52 : 1, ofen: 0, staub: 0.55, glut: 0 };
  let gesetzt = { gare: -1, back: -1 };
  const zeiger = { x: 0, y: 0, zx: 0, zy: 0 };

  function groesse() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    staub.material.uniforms.uPx.value = renderer.getPixelRatio() * h / 2;
  }
  // Abstand der Bühne zum Seitenanfang (Demo-Streifen + Markise), damit der Hero-Inhalt im ersten Bild bleibt
  const oben = () => buehne.style.setProperty('--oben', buehne.getBoundingClientRect().top + scrollY + 'px');
  groesse(); oben(); addEventListener('resize', () => { groesse(); oben(); });

  if (fein) addEventListener('pointermove', (e) => { zeiger.zx = e.clientX / innerWidth * 2 - 1; zeiger.zy = e.clientY / innerHeight * 2 - 1; });
  // auf dem Handy: Brot mit dem Finger drehen (horizontal), vertikal bleibt Scrollen
  let ziehX = null, extra = 0;
  canvas.addEventListener('pointerdown', (e) => { ziehX = e.clientX; });
  addEventListener('pointerup', () => { ziehX = null; });
  addEventListener('pointermove', (e) => { if (ziehX !== null) { extra += (e.clientX - ziehX) * 0.008; ziehX = e.clientX; } });

  let sichtbar = true, leerlauf = 0, uhr = performance.now();
  new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; }).observe(buehne);

  function bild(t) {
    const dt = Math.min(0.05, (t - uhr) / 1000); uhr = t;
    if (!sichtbar || document.hidden) return;
    if (Math.abs(Z.gare - gesetzt.gare) > 0.002 || Math.abs(Z.back - gesetzt.back) > 0.002) {
      formeBrot(brot, Z.gare, Z.back); gesetzt = { gare: Z.gare, back: Z.back };
    }
    leerlauf += dt * 0.12;
    zeiger.x += (zeiger.zx - zeiger.x) * 0.06; zeiger.y += (zeiger.zy - zeiger.y) * 0.06;
    halter.rotation.y = -0.55 + Z.drehung + leerlauf + extra + zeiger.x * 0.45;
    halter.rotation.x = 0.08 + zeiger.y * 0.12;
    halter.position.set(Z.x, Math.sin(t / 1400) * 0.025, 0);
    halter.scale.setScalar(Z.mass);
    // Z.y verschiebt den Bildausschnitt: Kamera und Blickziel sinken gemeinsam, der Blick bleibt von oben
    cam.position.set(0, Z.kamY - Z.y, Z.kamZ); cam.lookAt(0, -Z.y, 0);
    ofen.intensity = Z.ofen * 11;
    rand.intensity = 1.7 + Z.ofen * 1.6;
    staub.material.uniforms.uZeit.value = t / 1000;
    staub.material.uniforms.uStaerke.value = Z.staub;
    buehne.style.setProperty('--glut', Z.glut.toFixed(3));
    renderer.render(scene, cam);
  }
  formeBrot(brot, Z.gare, Z.back); gesetzt = { gare: Z.gare, back: Z.back };
  gsap.ticker.add((zeit) => bild(zeit * 1000));
  return { Z, renderer };
}

/* ---------------------------------------------------------------- Scroll-Geschichte */
function geschichte(Z) {
  const kap = gsap.utils.toArray('.kap');
  const stunden = document.querySelector('[data-stunden]');
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.buehne', start: 'top top', end: 'bottom bottom', scrub: 1 }
  });
  const mobil = !breit();
  // 0 → 1: Hero raus, Brot „spult zurück“ zum Teig
  tl.to('.hero-inhalt', { autoAlpha: 0, y: -60, duration: 0.6 }, 0)
    .to('.scroll-hinweis', { autoAlpha: 0, duration: 0.3 }, 0)
    .to(Z, { back: 0, gare: 0, drehung: Math.PI * 2, x: mobil ? 0 : 1.15, y: mobil ? 0.45 : 0.02, kamZ: 6.9, staub: 1, duration: 1.2 }, 0.2)
    .fromTo(kap[0], { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 1.0)
    .to(kap[0], { autoAlpha: 0, y: -50, duration: 0.4 }, 1.9)
  // 2: Gare, 48 Stunden
    .fromTo(kap[1], { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 2.2)
    .to(Z, { gare: 1, drehung: Math.PI * 2.6, kamZ: 6.5, kamY: 0.95, staub: 0.5, duration: 1.4 }, 2.2)
    .to(kap[1], { autoAlpha: 0, y: -50, duration: 0.4 }, 3.4)
  // 3: Ofen
    .fromTo(kap[2], { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 3.7)
    .to(Z, { ofen: 1, glut: 1, duration: 0.6 }, 3.6)
    .to(Z, { back: 1, drehung: Math.PI * 3.35, kamZ: 6.2, kamY: 1.35, duration: 1.3 }, 3.8)
    .to(kap[2], { autoAlpha: 0, y: -50, duration: 0.4 }, 4.9)
    .to(Z, { ofen: 0, glut: 0.25, duration: 0.5 }, 4.9)
  // 4: seit 1962
    .fromTo(kap[3], { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 5.2)
    .to(Z, { drehung: Math.PI * 4, kamZ: 7.2, kamY: 1.2, x: mobil ? 0 : 1.2, staub: 0.4, duration: 1 }, 5.2)
    .to('.fortschritt i', { scaleY: 1, duration: 6.2, ease: 'none' }, 0)
    .to({}, { duration: 0.3 });
  // 48-Stunden-Uhr läuft mit der Gare
  if (stunden) {
    const o = { h: 0 };
    tl.fromTo(o, { h: 0 }, { h: 48, duration: 1.4, onUpdate: () => { stunden.textContent = Math.round(o.h); } }, 2.2);
  }
}

/* ---------------------------------------------------------------- Texte */
function texte() {
  // Hero: Zeichen steigen aus der Zeile (eine orchestrierte Sequenz)
  const h1 = document.querySelector('.hero-inhalt h1');
  if (h1) {
    const st = new SplitText(h1, { type: 'lines,words', mask: 'lines', linesClass: 'zl', aria: 'auto' });
    gsap.from(st.words, { yPercent: 110, duration: 0.9, stagger: 0.045, ease: EASE, delay: 0.15 });
    gsap.from('.hero-inhalt .rest > *', { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.07, ease: EASE, delay: 0.55 });
  }
  // Überschriften: Webild-Ebene 1 (Wort für Wort, 40 ms Versatz, 0,6 s)
  gsap.utils.toArray('[data-teilen]').forEach((el) => {
    const st = new SplitText(el, { type: 'lines,words', mask: 'lines', aria: 'auto' });
    gsap.from(st.words, { yPercent: 100, duration: 0.6, stagger: 0.04, ease: EASE, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
}

/* ---------------------------------------------------------------- Sortiment quer */
function sortiment() {
  const spur = document.querySelector('.spur');
  if (!spur) return;
  ScrollTrigger.matchMedia({
    '(min-width: 900px)': () => {
      const weg = () => spur.scrollWidth - innerWidth + parseFloat(getComputedStyle(spur).paddingLeft);
      const t = gsap.to(spur, {
        x: () => -weg(), ease: 'none',
        scrollTrigger: { trigger: '.sortiment', start: 'top top', end: () => '+=' + weg(), pin: true, scrub: 0.6, invalidateOnRefresh: true }
      });
      // Karten neigen sich mit der Geschwindigkeit
      const neig = gsap.quickTo(gsap.utils.toArray('.karte-p'), 'skewX', { duration: 0.5, ease: 'power3' });
      const zurueck = gsap.delayedCall(0.12, () => neig(0)).pause();
      ScrollTrigger.create({ trigger: '.sortiment', start: 'top top', end: () => '+=' + weg(), onUpdate: (s) => { neig(gsap.utils.clamp(-6, 6, s.getVelocity() / -300)); zurueck.restart(true); } });
      return () => t.kill();
    }
  });
  // 3D-Neigung unter dem Zeiger
  if (fein) gsap.utils.toArray('.karte-p').forEach((k) => {
    const rx = gsap.quickTo(k.querySelector('.karte-innen'), 'rotationX', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(k.querySelector('.karte-innen'), 'rotationY', { duration: 0.5, ease: 'power3' });
    k.addEventListener('pointermove', (e) => { const r = k.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 14); rx(-((e.clientY - r.top) / r.height - 0.5) * 14); });
    k.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

/* ---------------------------------------------------------------- Kleinteile */
function zaehler() {
  gsap.utils.toArray('[data-zaehler]').forEach((el) => {
    const ziel = parseFloat(el.dataset.zaehler.replace(',', '.')), komma = el.dataset.zaehler.includes(',');
    const o = { v: 0 };
    gsap.to(o, { v: ziel, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate: () => { el.textContent = komma ? o.v.toFixed(1).replace('.', ',') : Math.round(o.v); } });
  });
}
function bilder() {
  gsap.utils.toArray('.bild.enthuellen').forEach((b) => {
    gsap.fromTo(b, { clipPath: 'inset(18% 10% 18% 10%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: b, start: 'top 95%', end: 'top 35%', scrub: true } });
    const cap = b.querySelector('.cap');
    if (cap) gsap.from(cap, { y: 30, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: b, start: 'top 70%', end: 'top 40%', scrub: true } });
  });
  gsap.utils.toArray('[data-tempo]').forEach((el) => {
    gsap.to(el, { yPercent: () => parseFloat(el.dataset.tempo) * -1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
function magnet() {
  if (!fein) return;
  gsap.utils.toArray('.knopf, .tel-icon').forEach((b) => {
    const x = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3' });
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.22); y((e.clientY - r.top - r.height / 2) * 0.3); });
    b.addEventListener('pointerleave', () => { x(0); y(0); });
  });
}
function cursor() {
  const c = document.querySelector('.cursor');
  if (!fein || !c) return;
  c.hidden = false;
  const x = gsap.quickTo(c, 'x', { duration: 0.35, ease: 'power3' }), y = gsap.quickTo(c, 'y', { duration: 0.35, ease: 'power3' });
  addEventListener('pointermove', (e) => { x(e.clientX); y(e.clientY); });
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('a,button,summary,input,textarea,#brot,.karte-p');
    c.dataset.modus = !t ? '' : t.id === 'brot' ? 'drehen' : t.matches('.karte-p') ? 'karte' : 'link';
  });
}
function laufband() {
  const band = document.querySelector('.laufband');
  const knopf = document.querySelector('[data-laufband-pause]');
  if (!band || !knopf) return;
  const tw = gsap.to(band.querySelector('.laufband-spur'), { xPercent: -50, ease: 'none', duration: 28, repeat: -1 });
  let pause = false;
  knopf.addEventListener('click', () => { pause = !pause; pause ? tw.pause() : tw.play(); knopf.setAttribute('aria-pressed', pause); knopf.textContent = pause ? 'Abspielen' : 'Anhalten'; });
  // Scroll-Tempo schiebt das Band
  ScrollTrigger.create({ trigger: band, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { if (!pause) gsap.to(tw, { timeScale: 1 + Math.min(4, Math.abs(s.getVelocity() / 400)), duration: 0.2, overwrite: true, onComplete: () => gsap.to(tw, { timeScale: 1, duration: 0.8 }) }); } });
}

/* ---------------------------------------------------------------- Lader */
function lader(fertig) {
  const l = document.querySelector('.lader');
  if (!l) return fertig();
  const balken = l.querySelector('i'), zahl = l.querySelector('[data-lade]');
  const o = { p: 0 };
  const tl = gsap.timeline();
  tl.to(o, { p: 100, duration: 0.9, ease: 'power2.inOut', onUpdate: () => { balken.style.transform = `scaleX(${o.p / 100})`; zahl.textContent = Math.round(o.p); } })
    .add(fertig)
    .to(l, { clipPath: 'inset(0 0 100% 0)', duration: 0.6, ease: 'power3.inOut' }, '+=0.05')
    .set(l, { display: 'none' });
}

/* ---------------------------------------------------------------- Start */
function start() {
  window.__k3d = true;
  if (ruhig) { html.classList.add('ruhig'); return; }
  const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -90 }, autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('dialog:auf', () => lenis.stop());
  document.addEventListener('dialog:zu', () => lenis.start());

  let buehne = null;
  // html.dreid setzt ein Inline-Skript im <head> schon vor dem ersten Bild (kein Layoutsprung)
  if (html.classList.contains('dreid') && webglMoeglich()) {
    try { buehne = starteBuehne(); } catch (e) { console.warn('3D aus', e); }
  }
  if (!buehne) html.classList.remove('dreid');
  const los = () => {
    texte();
    if (buehne) geschichte(buehne.Z);
    sortiment(); zaehler(); bilder(); magnet(); cursor(); laufband();
    ScrollTrigger.refresh();
  };
  document.fonts.ready.then(() => lader(los));
}
start();
