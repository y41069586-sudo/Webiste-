/**
 * Bildschirminhalte des 3D-Handys als Canvas-Texturen (scharf, ohne Nachladen von Schriften im WebGL):
 * - search: Suchergebnis „Maler in der Nähe“ – Ihr Betrieb ohne Website (Schritt 1)
 * - draft:  blaue Muster-Website „Malerei Muster“ mit echtem Foto (Schritt 2, Hero)
 * - live:   dieselbe Seite mit Adresszeile und „online“ (Schritt 3)
 * - cta:    zweite blaue Muster-Website „Tischlerei Muster“ (Abschluss)
 */
import * as THREE from 'three';

export type ScreenKey = 'search' | 'draft' | 'live' | 'cta';

const W = 780;
const H = 1688;
const FONT = '"Hanken Grotesk", "Segoe UI", Arial, sans-serif';

function load(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function canvas() {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  return { c, g: c.getContext('2d')! };
}

function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

function statusBar(g: CanvasRenderingContext2D, dark = true) {
  g.fillStyle = dark ? '#0b1633' : '#ffffff';
  g.font = `600 30px ${FONT}`;
  g.textBaseline = 'middle';
  g.fillText('9:41', 70, 62);
  // Akku/Netz schematisch
  rr(g, W - 130, 50, 56, 26, 7);
  g.lineWidth = 3;
  g.strokeStyle = dark ? '#0b1633' : '#fff';
  g.stroke();
  rr(g, W - 126, 54, 40, 18, 4);
  g.fill();
  for (let i = 0; i < 4; i++) {
    rr(g, W - 205 + i * 12, 70 - i * 6, 8, 10 + i * 6, 2);
    g.fill();
  }
}

function island(g: CanvasRenderingContext2D) {
  g.fillStyle = '#000';
  rr(g, W / 2 - 115, 26, 230, 66, 33);
  g.fill();
}

function toTexture(c: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

function drawSearch() {
  const { c, g } = canvas();
  g.fillStyle = '#f4f6fb';
  g.fillRect(0, 0, W, H);
  statusBar(g);
  // Suchfeld
  g.fillStyle = '#fff';
  g.shadowColor = 'rgba(11,22,51,0.08)';
  g.shadowBlur = 24;
  g.shadowOffsetY = 6;
  rr(g, 40, 140, W - 80, 104, 52);
  g.fill();
  g.shadowColor = 'transparent';
  g.fillStyle = '#5b6680';
  g.font = `500 34px ${FONT}`;
  g.fillText('Maler in der Nähe', 110, 193);
  g.strokeStyle = '#5b6680';
  g.lineWidth = 4;
  g.beginPath();
  g.arc(78, 188, 14, 0, Math.PI * 2);
  g.stroke();
  // Kartenstreifen
  const grd = g.createLinearGradient(0, 280, 0, 640);
  grd.addColorStop(0, '#dfe7f7');
  grd.addColorStop(1, '#eef2fa');
  g.fillStyle = grd;
  g.fillRect(0, 280, W, 360);
  g.strokeStyle = '#ffffff';
  g.lineWidth = 18;
  g.beginPath();
  g.moveTo(-20, 420);
  g.bezierCurveTo(200, 380, 380, 560, 820, 470);
  g.moveTo(300, 260);
  g.bezierCurveTo(320, 420, 260, 520, 330, 680);
  g.stroke();
  const pin = (x: number, y: number, col: string) => {
    g.fillStyle = col;
    g.beginPath();
    g.arc(x, y, 22, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(x, y, 8, 0, Math.PI * 2);
    g.fill();
  };
  pin(180, 360, '#9aa6bf');
  pin(560, 420, '#9aa6bf');
  pin(400, 520, '#1f4fd8');
  // Ergebnisliste
  g.fillStyle = '#0b1633';
  g.font = `700 30px ${FONT}`;
  g.fillText('ERGEBNISSE IN DER NÄHE', 48, 700);
  const rows: [string, string, boolean][] = [
    ['Farbwerk Nord', '1,2 km · geöffnet', true],
    ['Anstrich & Co.', '2,0 km · geöffnet', true],
    ['Ihr Betrieb', '0,3 km · geöffnet', false],
  ];
  rows.forEach(([name, meta, site], i) => {
    const y = 750 + i * 230;
    const mine = !site;
    g.fillStyle = '#fff';
    g.shadowColor = 'rgba(11,22,51,0.07)';
    g.shadowBlur = 20;
    g.shadowOffsetY = 6;
    rr(g, 40, y, W - 80, 200, 30);
    g.fill();
    g.shadowColor = 'transparent';
    if (mine) {
      g.strokeStyle = '#1f4fd8';
      g.lineWidth = 5;
      rr(g, 40, y, W - 80, 200, 30);
      g.stroke();
    }
    g.fillStyle = mine ? '#eaf0ff' : '#eef1f6';
    rr(g, 76, y + 40, 120, 120, 24);
    g.fill();
    g.fillStyle = '#0b1633';
    g.font = `700 40px ${FONT}`;
    g.fillText(name, 226, y + 78);
    g.fillStyle = '#5b6680';
    g.font = `500 30px ${FONT}`;
    g.fillText(meta, 226, y + 128);
    // Website-Kennzeichen
    g.font = `700 24px ${FONT}`;
    const label = site ? 'WEBSITE' : 'KEINE WEBSITE';
    const lw = g.measureText(label).width + 36;
    g.fillStyle = site ? '#e6f7ee' : '#fdecec';
    rr(g, W - 80 - lw - 24, y + 30, lw, 46, 23);
    g.fill();
    g.fillStyle = site ? '#167a46' : '#c0392b';
    g.fillText(label, W - 80 - lw - 6, y + 54);
  });
  g.fillStyle = '#5b6680';
  g.font = `500 28px ${FONT}`;
  g.fillText('Illustration · fiktive Betriebe', 48, H - 90);
  island(g);
  return c;
}

/** Bild wie object-fit: cover in ein abgerundetes Rechteck zeichnen. */
function cover(
  g: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  focusY = 0.5,
) {
  const s = Math.max(w / img.width, h / img.height);
  const sw = w / s;
  const sh = h / s;
  g.save();
  rr(g, x, y, w, h, r);
  g.clip();
  g.drawImage(img, (img.width - sw) / 2, (img.height - sh) * focusY, sw, sh, x, y, w, h);
  g.restore();
}

function wrapText(g: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (g.measureText(test).width > maxW && line) {
      g.fillText(line, x, yy);
      line = w;
      yy += lh;
    } else line = test;
  }
  if (line) g.fillText(line, x, yy);
  return yy;
}

type Site = {
  name: string;
  trade: string;
  domain: string;
  title: string;
  text: string;
  services: [string, string][];
  photo: HTMLImageElement;
  focusY: number;
  accent: string;
  tint: string;
};

/** Fiktive Muster-Website in Blau, für das Handy gezeichnet (Inhalte sind Beispiele, kein Kunde). */
function drawSite(site: Site, live: boolean) {
  const { c, g } = canvas();
  const { accent, tint } = site;
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, W, H);
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  statusBar(g);

  let y = 120;
  if (live) {
    // Adresszeile mit Schloss
    g.fillStyle = '#f1f4fa';
    rr(g, 36, y, W - 72, 76, 38);
    g.fill();
    g.fillStyle = '#167a46';
    rr(g, 68, y + 34, 28, 22, 5);
    g.fill();
    g.strokeStyle = '#167a46';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(82, y + 34, 9, Math.PI, 0);
    g.stroke();
    g.fillStyle = '#0b1633';
    g.font = `600 30px ${FONT}`;
    g.fillText(site.domain, 120, y + 40);
    y += 96;
  }

  // Kopfzeile
  g.fillStyle = accent;
  rr(g, 40, y + 14, 56, 56, 16);
  g.fill();
  g.fillStyle = '#fff';
  g.font = `700 30px ${FONT}`;
  g.fillText(site.name[0]!, 58, y + 43);
  g.fillStyle = '#0b1633';
  g.font = `700 34px ${FONT}`;
  g.fillText(site.name, 112, y + 43);
  g.font = `600 26px ${FONT}`;
  const cta = 'Anfrage';
  const cw = g.measureText(cta).width + 48;
  g.fillStyle = accent;
  rr(g, W - 40 - cw, y + 16, cw, 54, 27);
  g.fill();
  g.fillStyle = '#fff';
  g.fillText(cta, W - 40 - cw + 24, y + 44);
  y += 104;

  // Titelbild (echtes Foto)
  const ph = live ? 430 : 500;
  cover(g, site.photo, 32, y, W - 64, ph, 34, site.focusY);
  // Branchen-Chip auf dem Bild
  g.font = `700 22px ${FONT}`;
  const chip = site.trade.toUpperCase();
  const chw = g.measureText(chip).width + 40;
  g.fillStyle = 'rgba(255,255,255,0.92)';
  rr(g, 56, y + 24, chw, 46, 23);
  g.fill();
  g.fillStyle = accent;
  g.fillText(chip, 76, y + 48);
  y += ph + 54;

  // Überschrift und Text
  g.fillStyle = '#0b1633';
  g.font = `700 58px ${FONT}`;
  y = wrapText(g, site.title, 40, y + 10, W - 80, 66);
  g.fillStyle = '#5b6680';
  g.font = `500 28px ${FONT}`;
  y = wrapText(g, site.text, 40, y + 66, W - 100, 40);
  y += 54;

  // Knöpfe
  g.font = `600 28px ${FONT}`;
  const b1 = 'Jetzt anfragen';
  const b1w = g.measureText(b1).width + 64;
  g.fillStyle = accent;
  rr(g, 40, y, b1w, 76, 38);
  g.fill();
  g.fillStyle = '#fff';
  g.fillText(b1, 72, y + 39);
  const b2 = 'Leistungen';
  const b2w = g.measureText(b2).width + 64;
  g.strokeStyle = '#d5dcea';
  g.lineWidth = 3;
  rr(g, 56 + b1w, y + 1.5, b2w, 73, 36.5);
  g.stroke();
  g.fillStyle = '#0b1633';
  g.fillText(b2, 88 + b1w, y + 39);
  y += 120;

  // Leistungen auf hellblauem Grund
  g.fillStyle = tint;
  g.fillRect(0, y, W, H - y);
  g.fillStyle = accent;
  g.font = `700 22px ${FONT}`;
  g.fillText('LEISTUNGEN', 40, y + 52);
  let ry = y + 92;
  for (const [t, d] of live ? site.services.slice(0, 2) : site.services) {
    if (ry > H - 140) break;
    g.fillStyle = '#fff';
    rr(g, 32, ry, W - 64, 118, 26);
    g.fill();
    g.fillStyle = tint;
    g.beginPath();
    g.arc(96, ry + 59, 32, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = accent;
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(82, ry + 60);
    g.lineTo(93, ry + 71);
    g.lineTo(112, ry + 48);
    g.stroke();
    g.fillStyle = '#0b1633';
    g.font = `700 30px ${FONT}`;
    g.fillText(t, 150, ry + 44);
    g.fillStyle = '#5b6680';
    g.font = `500 24px ${FONT}`;
    g.fillText(d, 150, ry + 82);
    ry += 134;
  }

  if (live) {
    // „Online“-Hinweis – Breite aus dem gemessenen Text
    g.font = `600 32px ${FONT}`;
    const label = 'Ihre Seite ist online';
    const pw = g.measureText(label).width + 112;
    const px = (W - pw) / 2;
    g.fillStyle = 'rgba(11,22,51,0.92)';
    rr(g, px, H - 150, pw, 84, 42);
    g.fill();
    g.fillStyle = '#3ccf8e';
    g.beginPath();
    g.arc(px + 46, H - 108, 12, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff';
    g.fillText(label, px + 76, H - 106);
  } else {
    // Anrufleiste unten
    g.fillStyle = accent;
    rr(g, 32, H - 150, W - 64, 92, 46);
    g.fill();
    g.fillStyle = '#fff';
    g.font = `600 32px ${FONT}`;
    const call = 'Anrufen';
    g.fillText(call, (W - g.measureText(call).width) / 2, H - 103);
  }
  island(g);
  return c;
}

export type ScreenSet = Partial<Record<ScreenKey, THREE.Texture>>;

/** Lädt nur die Bildschirme, die ein Handy wirklich braucht. */
export async function buildScreens(keys: ScreenKey[]): Promise<ScreenSet> {
  // Schriftschnitte gezielt laden – Canvas wartet sonst nicht auf noch ungenutzte Schnitte
  await Promise.all(
    ['500 28px', '600 30px', '700 58px'].map((f) => document.fonts?.load(`${f} "Hanken Grotesk"`).catch(() => undefined)),
  );
  const needMaler = keys.some((k) => k === 'draft' || k === 'live');
  const needCta = keys.includes('cta');
  const [roller, workshop] = await Promise.all([
    needMaler ? load('/photos/maler-rolle.webp') : null,
    needCta ? load('/photos/handwerk.webp') : null,
  ]);
  const maler = (img: HTMLImageElement): Site => ({
    name: 'Malerei Muster',
    trade: 'Malerbetrieb · Musterstadt',
    domain: 'malerei-muster.de',
    title: 'Frische Farbe für Ihre Räume.',
    text: 'Innen, außen und alles dazwischen – sauber gearbeitet und pünktlich fertig.',
    services: [
      ['Innenanstrich', 'Wände und Decken'],
      ['Fassade', 'Anstrich und Ausbesserung'],
      ['Tapezieren', 'Vlies, Raufaser, Muster'],
    ],
    photo: img,
    focusY: 0.35,
    accent: '#1f4fd8',
    tint: '#eaf0ff',
  });
  const out: ScreenSet = {};
  if (keys.includes('search')) out.search = toTexture(drawSearch());
  if (roller && keys.includes('draft')) out.draft = toTexture(drawSite(maler(roller), false));
  if (roller && keys.includes('live')) out.live = toTexture(drawSite(maler(roller), true));
  if (workshop && needCta)
    out.cta = toTexture(
      drawSite(
        {
          name: 'Tischlerei Muster',
          trade: 'Tischlerei · Musterstadt',
          domain: 'tischlerei-muster.de',
          title: 'Möbel, die zu Ihnen passen.',
          text: 'Nach Maß gebaut, aus gutem Holz, mit Beratung vor Ort.',
          services: [
            ['Möbel nach Maß', 'Schränke, Regale, Tische'],
            ['Innenausbau', 'Türen, Treppen, Böden'],
            ['Reparaturen', 'Schnell und sauber'],
          ],
          photo: workshop,
          focusY: 0.5,
          accent: '#1a3fb8',
          tint: '#e9effc',
        },
        false,
      ),
    );
  return out;
}
