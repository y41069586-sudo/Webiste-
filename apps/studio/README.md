# SeitenWerk Studio – 3D-Markenwebsite

Eigenständige, immersive Website für SeitenWerk (Next.js App Router, React Three Fiber, Drei,
GSAP/ScrollTrigger, Lenis, Tailwind CSS 4). Statischer Export (`out/`), unabhängig von
`apps/web` (Firmen-App) und `apps/launch` (Live-Landingpage). **Nicht live geschaltet**, `noindex`.

```bash
pnpm install --filter @wbm/studio
pnpm --filter @wbm/studio dev      # http://localhost:3100
pnpm --filter @wbm/studio build    # statischer Export nach apps/studio/out
```

## Erzählung (eine Szene, sechs Kapitel)

Sechs Glasplatten („Seiten“) verwandeln sich mit dem Scrollen:

| Kapitel | Abschnitt | 3D |
| --- | --- | --- |
| 0 | Hero | Stapel echter Entwürfe (Desktop + Handy) in Glas, Mausneigung |
| 1 | Die Idee (300 vh, sticky) | Platten zerfallen in verstreute Angaben mit Chips → ordnen sich zum Website-Layout |
| 2 | Ablauf (400 vh, sticky) | Explosionszeichnung der Layout-Ebenen, gekoppelt an die horizontale Schrittspur |
| 3 | Beispiele (350 vh, sticky) | Platten werden Glasrahmen der drei Musterentwürfe, Stapel-Galerie |
| 4 | Versprechen/Leistungen/Fragen | helles Blatt steigt über die Szene (Rendern pausiert) |
| 5 | Kontakt | fertige Website, warmer Morgenhorizont |

## Aufbau

- `src/lib/store.ts` – veränderlicher Bewegungszustand (Kapitel, Maus, Geschwindigkeit), kein React-State
- `src/lib/chapters.ts` – Kapitelmessung aus `[data-chapter]`-Abschnitten
- `src/components/three/poses.ts` – Choreografie (Keyframes je Kapitel, gestaffelte Übergänge)
- `src/components/three/*` – Szene, Formation, Bühne/Kamera, Shader-Hintergrund, Staub, Nachbearbeitung
- `src/components/sections/*` – HTML-Abschnitte (alle Texte, Links, Buttons sind echtes HTML)
- `src/lib/content.ts` – sämtliche Texte, deckungsgleich mit der Launch-Seite (keine Preise, keine erfundenen Zahlen)

## Leistung und Zugänglichkeit

- Three.js wird erst im Browser nachgeladen; HTML ist sofort lesbar. Keine externen HDRs, Licht prozedural.
- Qualitätsstufen: `high` (Tiefenschärfe, Bloom, Korn), `medium` (Touch/kleine/schwache Geräte: ohne Tiefenschärfe),
  `low` (ohne Nachbearbeitung); `PerformanceMonitor` stuft zur Laufzeit herunter. DPR begrenzt.
- Rendern pausiert, solange das helle Blatt die Szene vollständig verdeckt.
- `prefers-reduced-motion`: kein Smooth-Scroll, keine Einblendungen/Parallaxe, Abschnitte normal gestapelt,
  Szene nur bei Bedarf gerendert. Ohne WebGL: HTML-Bildergalerie statt 3D.
- Tastatur: Skip-Link, sichtbare Fokusrahmen, Menü mit Escape, FAQ als `<details>`.
