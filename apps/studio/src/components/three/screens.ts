/**
 * Bildschirminhalte des 3D-Handys als Canvas-Texturen (scharf, ohne Nachladen von Schriften im WebGL):
 * - search: Suchergebnis „Maler in der Nähe“ – Ihr Betrieb ohne Website (Schritt 1)
 * - draft:  echter Entwurfs-Screenshot (Schritt 2, Hero)
 * - live:   derselbe Entwurf mit Adresszeile und „online“ (Schritt 3)
 * - cta:    weiterer Entwurf (Abschluss)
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

function drawShot(img: HTMLImageElement, live: boolean) {
  const { c, g } = canvas();
  g.fillStyle = '#fff';
  g.fillRect(0, 0, W, H);
  const top = live ? 220 : 0;
  // Screenshot 390×844 → volle Breite
  g.drawImage(img, 0, top, W, (img.height / img.width) * W);
  if (live) {
    g.fillStyle = '#f4f6fb';
    g.fillRect(0, 0, W, top);
    statusBar(g);
    g.fillStyle = '#fff';
    rr(g, 36, 122, W - 72, 76, 38);
    g.fill();
    // Schloss
    g.fillStyle = '#167a46';
    rr(g, 68, 156, 28, 22, 5);
    g.fill();
    g.strokeStyle = '#167a46';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(82, 156, 9, Math.PI, 0);
    g.stroke();
    g.fillStyle = '#0b1633';
    g.font = `600 30px ${FONT}`;
    g.fillText('malerei-muster.de', 120, 162);
    // „Online“-Hinweis unten – Breite aus dem gemessenen Text, damit nichts abgeschnitten wird
    g.font = `600 32px ${FONT}`;
    const label = 'Ihre Seite ist online';
    const tw = g.measureText(label).width;
    const pw = tw + 112;
    const px = (W - pw) / 2;
    g.fillStyle = 'rgba(11,22,51,0.9)';
    rr(g, px, H - 190, pw, 84, 42);
    g.fill();
    g.fillStyle = '#3ccf8e';
    g.beginPath();
    g.arc(px + 46, H - 148, 12, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff';
    g.textAlign = 'left';
    g.fillText(label, px + 76, H - 146);
  }
  island(g);
  return c;
}

export async function buildScreens(): Promise<Record<ScreenKey, THREE.Texture>> {
  await document.fonts?.ready;
  const [maler, fliesen] = await Promise.all([load('/img/maler-phone.webp'), load('/img/fliesen-phone.webp')]);
  return {
    search: toTexture(drawSearch()),
    draft: toTexture(drawShot(maler, false)),
    live: toTexture(drawShot(maler, true)),
    cta: toTexture(drawShot(fliesen, false)),
  };
}
