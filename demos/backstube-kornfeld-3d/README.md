# Backstube Kornfeld · 3D-Demo (fiktiver Beispielbetrieb)

3D-Version der Kornfeld-Demo im Stil des Webild „3D Mode“, aber ohne Drittanbieter-Requests.

- `index.html`: Markup, Inline-CSS, Kernskript (Öffnungszeiten, JSON-LD, Overlay, Formulare). Funktioniert auch ohne JS.
- `src/app.js`: 3D-Szene und Bewegung. Das Brot wird prozedural erzeugt (keine Modelle, Fotos oder KI-Bilder)
  und beim Scrollen vom Teig über die Gare zur Kruste gebacken. Dazu kommen GSAP ScrollTrigger und SplitText,
  Lenis für weiches Scrollen, ein Sortiment mit Querlauf, ein Laufband mit Pause-Knopf (WCAG 2.2.2) und ein Zeiger-Cursor.
- `assets/js/app.js`: gebündelte Fassung (three 0.187.0, gsap 3.15.1, lenis 1.3.30), etwa 690 KB bzw. 195 KB gzip.
  Die Lizenzhinweise stehen am Dateiende. GSAP läuft unter der „Standard No Charge License“, three und Lenis unter MIT.
- `assets/img/brot-poster.webp`: Standbild aus der Szene für `prefers-reduced-motion`, ohne WebGL und ohne JS.

## Neu bauen

```sh
mkdir -p /tmp/k3d && cd /tmp/k3d && npm init -y && npm i three@0.187.0 gsap@3.15.1 lenis@1.3.30 esbuild
cp <repo>/demos/backstube-kornfeld-3d/src/app.js . 
npx esbuild app.js --bundle --minify --format=esm --target=es2020 --legal-comments=eof \
  --outfile=<repo>/demos/backstube-kornfeld-3d/assets/js/app.js
```

## Rückfallstufen

1. Bei WebGL2 und Bewegung erlaubt: `html.dreid`, also Lader, 3D-Bühne mit 640vh Scroll-Geschichte und alle Effekte.
2. Bei `prefers-reduced-motion`, ohne WebGL oder wenn das Modul nach 5 s nicht läuft: statisches Poster, gestapelte
   Kapitel, kein Lenis.
3. Ohne JS: wie Stufe 2. Öffnungszeiten stehen dann im Text, Bestellen geht per Telefon.
