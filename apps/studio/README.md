# SeitenWerk Studio (`@wbm/studio`)

Eigenständige Marketing-Seite als 3D-Variante der Launch-Seite. Statischer Export (Next.js App Router),
**nicht** Teil der Produktion (`apps/web`, `apps/launch` bleiben unberührt), `noindex`.

## Konzept

- Hell und strukturiert: Weiß als Fläche, Blau (`#1f4fd8`) nur als Akzent, ein Thema pro Abschnitt.
- Echte Fotos (Unsplash-Lizenz) als **Symbolbilder**, gekennzeichnet; keine Kunden, keine Referenzen.
- Ein prozedurales 3D-Handy (Three.js/R3F) an drei festen Plätzen im Layout (Hero, Ablauf, Kontakt).
  Jeder Platz hat eine eigene kleine Zeichenfläche, die nativ mitscrollt – kein Nachziehen beim
  Scrollen, auch nicht auf dem Smartphone. Angelegt wird sie erst kurz bevor sie ins Bild kommt,
  gerendert nur, solange sie sichtbar ist. Im angehefteten Ablauf dreht sich das Handy je Schritt und
  wechselt den Bildschirm nur, solange die Rückseite zeigt.
- Handy-Bildschirme sind gezeichnete, blaue Muster-Websites fiktiver Betriebe mit echtem Foto.
- Texte inhaltlich wie `apps/launch`: keine Preise außer „Ansehen 0 €“, keine erfundenen Zahlen (§ 5 UWG).

## Abschnitte

Hero → Für wen (4 Branchenfotos) → Was drin ist → So funktioniert’s (angeheftet, 3 Schritte) →
Beispiele (3 fiktive Musterbetriebe) → Leistungen (Entwurf/Basis/Care+) → Fragen → Kontakt.

## Gegen Flackern (bewusst so gebaut)

- Kein Post-Processing, keine Qualitäts- oder DPR-Umschaltung zur Laufzeit (`dpr={[1,2]}` fest).
- Schatten als weicher Verlauf statt Echtzeit-Schatten; Umgebungslicht einmalig berechnet (`frames={1}`).
- Zeichenflächen scrollen mit dem Layout; außerhalb des Bildes wird nicht gerendert.
- Einblendungen nur über `transform`/`opacity`/`clip-path`; Ausgangszustand im CSS (`html.js`), kein Aufblitzen.

## Barrierefreiheit

Echtes HTML für alle Texte, Skip-Link, Fokusrahmen, Menü mit `aria-expanded` und Escape,
FAQ als `<details>` (auch ohne JS). `prefers-reduced-motion`: keine Einblendungen, kein Lenis, keine
Drehungen. Ohne WebGL: Screenshot-Handys per CSS.

## Befehle

```bash
pnpm --filter @wbm/studio dev     # http://localhost:3100
pnpm --filter @wbm/studio build   # statischer Export nach apps/studio/out
```

Bereitstellung: Inhalt von `out/` als vorgebaute Seite (eigenes Netlify-Projekt), `X-Robots-Tag: noindex`.
