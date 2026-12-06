# Webild.io – technische Forensik der generierten Websites (Stand 06.12.2026)

Methode: direkte HTTP-Abrufe mit `curl -sL -A "Mozilla/5.0"`, vollständiges Herunterladen der JS/CSS-Chunks, Grep nach Bibliothekssignaturen und Versionsstrings, flaches `git clone` öffentlicher Repos generierter Seiten sowie ein Headless-Chrome-Lauf (Playwright, Viewport 1440×900, `networkidle`, einmal komplett durchgescrollt), der Requests, Bytes, Cookies und Fonts mitschreibt. Kein Login, keine Formulare abgeschickt. Rohdaten lagen nur temporär im Scratchpad.

Untersuchte URLs:
- https://www.webild.io/ (plus /templates, /compare, /sitemap.xml, /robots.txt, /cookies, /docs/publish/publishing, /docs/publish/share-link)
- https://webild-mcp-components.vercel.app/templates/{coffee-shop, roofing-company, plumbing-services, dental-practice, med-spa, luxury-real-estate}. Diese URLs sind in Webilds eigenem Bundle als Vorschau-Ziel der Template-Galerie fest eingetragen. Insgesamt 3.552 JS/CSS-Chunks heruntergeladen.
- Vier live veröffentlichte Nutzerseiten und ihre öffentlichen Quell-Repos auf GitHub (Konto `dmytro-webild`, gefunden über die Websuche):
  - https://22a8bd89-85c9-4de9-9448-ac7c7539f97.vercel.app/: „The Red Fork“, Restaurant, Greenbush MI. Repo: https://github.com/dmytro-webild/22a8bd89-85c9-4de9-9448-ac7c7539f973
  - https://5994661b-2d66-4c16-861a-7876effad6c.vercel.app/: „Al-Madina Food & Meat Market“, Philadelphia. Repo: https://github.com/dmytro-webild/5994661b-2d66-4c16-861a-7876effad6c2
  - https://96e1eaf4-8a77-417f-9167-7de9e1b7b5b.vercel.app/: Facharztpraxis Orthopädie/Handchirurgie, Südafrika. Repo: https://github.com/dmytro-webild/96e1eaf4-8a77-417f-9167-7de9e1b7b5bc
  - https://1a0f3d1f-edce-4ecf-8a97-8a97226ca91.vercel.app/: „Inline Roofing LLC“, ältere Next.js-Generation. Repo: https://github.com/dmytro-webild/1a0f3d1f-edce-4ecf-8a97-8a97226ca914
- Kundenseiten aus den Fallstudien auf der Webild-Startseite: https://rorygibbs.com/ und https://upsunday.co/

---

## 1. Beispielseiten: Wo findet man Seiten, die mit Webild gebaut wurden?

### Takeaway
Webild hat keine öffentliche Showcase-Galerie (/showcase, /examples und /gallery liefern 404). Es gibt aber zwei sehr ergiebige Quellen. Erstens den Vorschau-Host der Template-Galerie, `webild-mcp-components.vercel.app`, mit einer kompletten Komponentenbibliothek. Zweitens öffentliche GitHub-Repos unter `dmytro-webild`, deren Commits vom „Webild Agent“ stammen und die je auf eine `*.vercel.app`-Seite zeigen. Darunter sind echte lokale Betriebe (Restaurant, Metzgerei/Markt, Arztpraxis, Dachdecker). Das ist fast genau unser Geschäftsmodell.

### Cited Findings
- `/showcase`, `/examples` und `/gallery` antworten mit 404. Die Sitemap enthält 41 URLs, aber keine Beispielsammlung, nur Vergleichsseiten (webild-vs-wix, -lovable …), Branchen-Landingpages (/website-builder/home-services, restaurants-and-cafes, construction …) und Doku — [webild.io/sitemap.xml](https://www.webild.io/sitemap.xml)
- Das Bundle von webild.io enthält 28 fest verdrahtete Template-Vorschauen der Form `https://webild-mcp-components.vercel.app/templates/<slug>`, z. B. coffee-shop, roofing-company, plumbing-services, dental-practice, hvac-management, landscaping-services, med-spa, auto-detailing. Dazu gehören Vorschaubilder und -videos unter `storage.googleapis.com/webild/default/templates/<slug>-16-10.webp` bzw. `.mp4` — [webild.io](https://www.webild.io/) (JS-Chunks unter /_next/static/chunks/)
- Veröffentlichte Seiten bekommen laut Doku eine kostenlose Adresse auf `vercel.app`: „After publishing, your site gets a free web address ending in vercel.app“. Veröffentlichen setzt einen bezahlten Plan voraus — [Webild Docs: Publishing](https://www.webild.io/docs/publish/publishing)
- Laut AGB müssen Seiten im Free-Tarif ein „Built with Webild“-Badge tragen. Bezahlte Pläne dürfen es entfernen, und die Preisliste nennt „Remove ‚Built with Webild‘ badge“ als Starter-Feature — [webild.io/terms](https://www.webild.io/terms), [webild.io](https://www.webild.io/)
- Unter dem GitHub-Konto `dmytro-webild` liegen öffentliche Repos mit UUID-Namen. Ihr „About“-Link zeigt auf `<uuid gekürzt auf 63 Zeichen>.vercel.app` — [GitHub Repo 22a8bd89…](https://github.com/dmytro-webild/22a8bd89-85c9-4de9-9448-ac7c7539f973)
- Die Commit-Historie zeigt den Ablauf: „Initial commit“ des Kontoinhabers, danach abwechselnd `Webild Agent <agent@webild.io>` mit Nutzer-Prompts als Commit-Nachricht und `bender <admin@webild.io>` mit „Merge version_N_<timestamp> into main“ bzw. „Publish with the site lockfile and vite build“. Beispiele für Nutzer-Prompts: „Put what's on the menu and the prices [User attached 4 image(s)…]“, „connect the contact form to the store owner's email address“, „<TARGET_ELEMENT> The user selected the whole section …“ (git log) — [Repo 22a8bd89…](https://github.com/dmytro-webild/22a8bd89-85c9-4de9-9448-ac7c7539f973), [Repo 5994661b…](https://github.com/dmytro-webild/5994661b-2d66-4c16-861a-7876effad6c2)
- Fallstudien auf der Startseite unter „Built with Webild“: Rory Gibbs (Olympiasieger, Rudern) und Jake Young (UpSunday). Beide Domains laufen als Next.js auf Vercel und enthalten keinen einzigen „webild“-String — [webild.io](https://www.webild.io/), [rorygibbs.com](https://rorygibbs.com/), [upsunday.co](https://upsunday.co/)
- Der Gründer stellt sich auf TikTok als „Idan, founder of Dialed Web, a 7-figure web agency“ vor. Ein Contra-Projekt nennt Dmytro Kudin als Entwickler von „Webild – End-to-End AI Website Builder & Custom Sandboxes“ — [TikTok @buildonwebild](https://www.tiktok.com/@buildonwebild/video/7568949494180629782), [Contra](https://contra.com/p/cFegcOkb-webild-end-to-end-ai-website-builder-and-custom-sandboxes)

### Inferences
- [Vermutung] Die `dmytro-webild`-Repos sind sehr wahrscheinlich Testprojekte oder interne Projekte eines Webild-Mitarbeiters, die mit dem Produktions-Agent erzeugt wurden, und keine zufälligen Kundenprojekte. Sie gehen aber durch genau denselben Ablauf (Agent-Commits, Merge-Bot, Vercel-Deploy) und taugen deshalb als repräsentative Stichprobe.
- [Vermutung] rorygibbs.com und upsunday.co sind Fallstudien, aber wahrscheinlich nicht 1:1 aus dem Generator. Sie haben einen anderen Build-Stil (Next.js/Webpack bzw. eigene Assets) und keine Webild-Assets. Möglich ist, dass sie exportiert und von Hand nachbearbeitet wurden oder aus der Agentur Dialed Web stammen.

### Gaps
- Kundenseiten mit eigener Domain und „Built with Webild“-Badge waren per Websuche nicht auffindbar. Die GitHub-Benutzer-API war in dieser Umgebung gesperrt, daher konnte ich nicht alle Repos von `dmytro-webild` auflisten, sondern nur die vier, die die Suche lieferte.
- Wie viele echte Kunden ihre Seiten auf eigene Domains legen, ist unbekannt.

---

## 2. Framework, Build und Hosting

### Takeaway
Es gibt drei Schichten. Die Marketing-Seite webild.io ist Next.js 16 (Turbopack, App Router, React 19) auf Vercel mit Clerk-Login. Die aktuelle Generation der Kundenseiten (ab etwa Nov. 2026) sind Vite-SPAs mit React 19, Tailwind v4 und React Router 7, ebenfalls auf Vercel. Die ältere Generation (April/Mai 2026) waren Next.js-16-Projekte. Alle Seiten laufen über GitHub-Repos und Vercel-Deploys.

### Cited Findings
- webild.io: `server: Vercel` und `x-vercel-cache: HIT`. Dazu `x-nextjs-prerender: 1`, Chunks `/_next/static/chunks/turbopack-…js`, Versionsstring `version:"16.2.5"` (Next.js), `19.3.0-canary-3f0b9e61-20260317` (React) sowie `@clerk/nextjs` 6.39.3 und `@clerk/clerk-react` 5.61.6. Header `x-clerk-auth-status: signed-out` — [webild.io](https://www.webild.io/)
- Das Backend ist über `https://api.webild.io` erreichbar (Endpunkte `/users/me`, `/telemetry/events`) — [webild.io](https://www.webild.io/) (Bundle)
- Template- bzw. Komponentenhost `webild-mcp-components.vercel.app`: Vite-SPA, `<title>Webild Components</title>`, `<div id="root">`, `/assets/index-op_auyqV.js` sowie modulepreloads `lenis`, `lenis-react`, `react`, `react-dom`, `kitPalettes`, `libraryData`, `LibraryGrid`. Die HTML-Shell ist 1.856 Bytes groß, Server Vercel — [webild-mcp-components.vercel.app/templates/coffee-shop](https://webild-mcp-components.vercel.app/templates/coffee-shop)
- Aktuelle Kundenseiten (`package.json`, Name `"webild-mcp-site"`): `vite`, `react@^19.2.4`, `react-router-dom@^7.14.0`, `tailwindcss@^4.2.2` + `@tailwindcss/vite`, `motion@^12.38.0`, `gsap@^3.15.0` + `@gsap/react`, `lenis@^1.3.23`, `three@^0.186.1`, `@react-three/fiber@^9.8.2`, `@react-three/drei@^10.7.9`, `@rive-app/react-canvas@^4.28.1`, `embla-carousel(-react)@^8.6.0`, `lucide-react@0.575.0`, `clsx`, `tailwind-merge`. Teilweise kommen `maplibre-gl@6.19.0` und `matter-js@0.20.0` dazu. pnpm 10.33.0 — [Repo 22a8bd89…](https://github.com/dmytro-webild/22a8bd89-85c9-4de9-9448-ac7c7539f973), [Repo 96e1eaf4…](https://github.com/dmytro-webild/96e1eaf4-8a77-417f-9167-7de9e1b7b5bc)
- In `vercel.json` der Vite-Seiten: `"outputDirectory": "dist"`, SPA-Rewrite `"/(.*)" → "/index.html"`, `"buildCommand": "vite build"` — dieselben Repos
- Ältere Generation (Repo 1a0f3d1f…, erster Commit 29.04.2026): `next@16.0.7`, `react@19.2.1`, `gsap@^3.13.0`, `lenis@^1.3.15`, `three@^0.181.2`, `@tsparticles/*`, `cobe` (Globus), `react-fast-marquee`, `recharts`, `motion-number`, `embla-carousel-auto-scroll`. Die README ist der Standardtext von create-next-app, `vercel.json` hat `"outputDirectory": ".next"` — [Repo 1a0f3d1f…](https://github.com/dmytro-webild/1a0f3d1f-edce-4ecf-8a97-8a97226ca914)
- Die Live-HTML einer Vite-Kundenseite ist nur 1,7–1,8 KB groß: leeres `<div id="root">`, Titel und Meta-Description sind gesetzt, der Inhalt wird komplett clientseitig gerendert. Header: `server: Vercel` — [Red Fork](https://22a8bd89-85c9-4de9-9448-ac7c7539f97.vercel.app/), [Al-Madina](https://5994661b-2d66-4c16-861a-7876effad6c.vercel.app/)
- Die Next.js-Altseite liefert dagegen vorgerendertes HTML (149.644 Bytes, `x-vercel-cache: PRERENDER`) — [Inline Roofing](https://1a0f3d1f-edce-4ecf-8a97-8a97226ca91.vercel.app/)
- Alle Kundenseiten enthalten ein Skript, das prüft, ob die Seite im Editor-Iframe läuft (`if (url.includes('.sandbox.webild.io'))`). Die Datei heißt `src/utils/visual-edit-script.ts` — [Red Fork Bundle](https://22a8bd89-85c9-4de9-9448-ac7c7539f97.vercel.app/), Repo 22a8bd89…

### Inferences
- [Vermutung] Der Wechsel von Next.js (SSR/Prerender) zu einer Vite-SPA wurde wahrscheinlich für schnellere Sandbox-Vorschauen und Agent-Iterationen gemacht. Er kostet SEO-Robustheit, denn ohne JS gibt es keinen Inhalt.
- [Vermutung] „MCP“ im Paket- und Hostnamen (`webild-mcp-site`, `webild-mcp-components`) deutet darauf hin, dass der Agent die Komponentenbibliothek über einen MCP-Server abfragt.

### Gaps
- Welches LLM der Agent nutzt, lässt sich aus dem Frontend nicht belegen.

---

## 3. Komponentenmuster und Sektionsstruktur: Gibt es eine Bibliothek?

### Takeaway
Ja, und zwar sehr deutlich. Jede Seite wird aus benannten Sektionskomponenten zusammengesetzt (`Hero…`, `About…`, `Features…`, `Testimonial…`, `Pricing…`, `Faq…`, `Contact…`, `Footer…`, `Navbar…`, `Loader…`). Die Bibliothek umfasst über 1.000 Sektionsvarianten. Dazu kommen 61 „Kits“ (Stilvorlagen als JSON mit Anweisungen an die KI) und Agent-Dokumentation im Repo. Inhalte werden ausschließlich als Props übergeben.

### Cited Findings
- Die Chunk-Namen auf dem Komponentenhost zeigen die Varianten je Kategorie: Features 194, Hero 178, About 126, Testimonial 102, Contact 95, Footer 88, Metric 86, Pricing 85, Faq 85, Team 84, Navbar 81, Statement 58, Gallery 57, Product 48, Blog 47, Cta 43, Process 42, Services 26, SocialProof 20, Menu 9. Beispiele: `HeroBillboardGable`, `HeroSplitKpi`, `HeroImageTunnel`, `HeroParticleTruck`, `FeaturesBentoGrid`, `FeaturesStickyBenefits`, `TestimonialMarqueeCards`, `FooterCurtainWordmark` — [webild-mcp-components.vercel.app](https://webild-mcp-components.vercel.app/templates/coffee-shop) (Assets)
- Der Router des Komponentenhosts hat 545 Routen, davon 151 unter `/templates/…` und 45 unter `/animation/…`. Dazu kommen `/components/backgrounds/…` (aurora, noise-gradient, light-rays …) und `/components/buttons/…` (button-arrow, -bounce, -elastic …) — gleiche Quelle, `index-op_auyqV.js`
- Komposition einzelner Templates (Imports der Seitenchunks):
  - roofing-company: `NavbarCentered`, `HeroBillboardGable`, `AboutFeaturesSplit`, `FeaturesDetailedCards`, `FeaturesRevealCards`, `MetricsMediaCards`, `TestimonialOverlayCards`, `FaqTwoColumn`, `ContactSplitForm`, `FooterSimple`
  - plumbing-services: `NavbarInline`, `HeroCenteredLogos`, `FeaturesBorderGlow`, `FeaturesMediaCards`, `TestimonialRatingCards`, `FaqSimple`, `ContactSplitForm`, `FooterSimpleCard`, `FloatingGradientBackground`
  - dental-practice: `NavbarInline`, `HeroSplitKpi`, `AboutText`, `FeaturesMediaCards`, `ProductRatingCards`, `TestimonialMarqueeCards`, `ContactSplitEmail`, `FooterSimple`, `AuroraBackground`, `HorizonGlowBackground`
  - coffee-shop: `NavbarFullscreen`, `HeroBillboardBrandFloatingCards`, `AboutCursorTrail`, `FeaturesFilterGrid`, `FeaturesGridSplitLarge`, `ContactBar`, `FooterBrand`, `LoaderSwirl`, `AuroraBackground`
  - Quelle: [webild-mcp-components.vercel.app](https://webild-mcp-components.vercel.app/templates/roofing-company)
- Template-Seiten sind reine Prop-Aufrufe, z. B. für den Dachdecker: `<HeroBillboardGable textAnimation="slide-up" title="Your Roof. Our Reputation." kpis=[{value:"25+",label:"Years in business"},{value:"4.9",label:"Google rating"}] avatarsLabel="500+ Happy Customers" …/>`. Jede Sektion steckt in `<div id="…" data-section="…">`, alles in `ReactLenis root` — Chunk `page-CaXnfJfB.js` auf dem Komponentenhost
- 61 Kits unter `/src/templates/<name>/kit.json` (alethia, brew, joes, haven, forge, noho, snellenberg, bendingspoons, designjoy …). Ein Kit enthält `sections` (Reihenfolge der Komponenten), `fitFor`, `photoAppetite`, `colourRoles` (OKLCH-Bereiche für L und C je Token), `pairs` (Kontrastpaare), `palettes`, `presets` (Schriftpaare), `styleOptions` (`card: glass|filled`), `models` (3D-Modelle). Beispiel Kit „Joe's Coffee“: `fitFor: "Coffee shops, cafes, bakeries, roasteries, tea rooms and brunch spots"`, Preset `{heading:"Messy Handwritten", body:"Inter"}`, Ablauf `LoaderSwirl → NavbarFullscreen → HeroBillboardBrandFloatingCards → AboutCursorTrail → FeaturesFilterGrid → HeroImageTunnel → … → FooterBrand`. In der Beschreibung steht wörtlich „in the style of the original Joe's Coffee template“, beim Kit „Brew“ „in the style of hydroflow“ — Chunks `kitPalettes-hDoGYflW.js` und `kit-*.js` auf dem Komponentenhost
- Generierte Repos enthalten nur die tatsächlich genutzten Komponenten (Red Fork: 108 Dateien) plus eine `registry.json` im shadcn-Registry-Schema: `"$schema":"https://ui.shadcn.com/schema/registry.json"`, `"name":"webild-ui"`, `"homepage":"https://github.com/rainerahi/webild-mcp-components"`. Darin stehen 112 Einträge (animation 41, loaders 15, backgrounds 11, display 11, buttons 10, navbars 10, styles 7, guide 6) — [Repo 22a8bd89…](https://github.com/dmytro-webild/22a8bd89-85c9-4de9-9448-ac7c7539f973)
- Sektionen echter Kundenseiten:
  - Red Fork: `HeroBadgeCentered`, `AboutCompareLists`, `FeaturesStackedGlass`, `MenuSection`, `TestimonialLogoCarousel`, `SocialProofWordmarkGrid`, `FaqCardGrid`, `ContactFormGlassPhoto`, `LoaderStrandRing`, Kit-Hintergrund `StrandField`
  - Al-Madina: `HeroWordmarkWindow`, `ProductBestsellerTrack`, `GalleryCornerMasks`, `PricingWorkshopTickets`, `TestimonialVideoCoverflow`, `FaqSlashList`, `ContactReserveForm`, `LoaderPanelFlick`
  - Praxis: `HeroParticleTruck`, `AboutCentredStatementLogos`, `FeaturesExpandCards`, `GalleryParticleYard`, `TestimonialParticleRoad`, `FaqLimeAccordion`, `PracticeLocationsMap`, `ContactDarkFormCardTerminal`
  - Quelle: jeweils `src/pages/HomePage.tsx` in den drei Repos
- Agent-Doku im Repo (`docs/patterns/01–08`, `docs/styles/…`, zusammen etwa 4.300 Zeilen). Kernregeln: „A section is one flat file: local types, one component, default export“. Content-Container ist `w-full max-w-6xl mx-auto px-6`. Flächen nutzen nur shadcn-Tokens (`bg-card`, `bg-primary`, `text-muted-foreground`), „Never `bg-white`, `bg-gray-100`“. Typo „mobile size first: `text-3xl md:text-5xl`“, Padding-Leitern `py-16 md:py-24` — [Repo 22a8bd89… docs/patterns/README.md](https://github.com/dmytro-webild/22a8bd89-85c9-4de9-9448-ac7c7539f973)
- Die ältere Next.js-Generation hatte schon eine `registry.json` mit `componentRegistry` und `propsSchema` je Komponente (z. B. `CardStack` mit `gridVariant: 'uniform-all-items-equal' | 'bento…'`) sowie `colorThemes.json` und `fontThemes.json` — [Repo 1a0f3d1f…](https://github.com/dmytro-webild/1a0f3d1f-edce-4ecf-8a97-8a97226ca914)

### Inferences
- Die „Qualität“ von Webild kommt nicht aus freier Code-Generierung. Sie entsteht, weil ein LLM (a) ein passendes Kit wählt (`fitFor`), (b) Sektionen aus einer handgebauten, bereits animierten Bibliothek kombiniert und (c) nur Props, Texte, Bilder und Farb-/Font-Tokens befüllt. Das entspricht unserem Ansatz mit Templates und Paletten, nur mit erheblich größerer Bibliothek und deutlich mehr Motion.
- [Vermutung] Kit-Namen wie „bendingspoons“, „designjoy“, „resend“, „snellenberg“ und die Formulierung „in the style of …“ legen nahe, dass Kits bekannten Vorbild-Websites oder Framer-Templates nachempfunden sind.

### Gaps
- Das Repo `rainerahi/webild-mcp-components` habe ich nicht geprüft (Zugriff in dieser Sitzung nicht verifiziert).

---

## 4. Animationsbibliotheken und Interaktionsmuster

### Takeaway
Der Kern ist Motion (`motion/react`, früher framer-motion) für Text- und Scroll-Reveals sowie Lenis für Smooth Scroll auf jeder Seite. Die Bibliothek nutzt außerdem GSAP 3.15 (ScrollTrigger, SplitText, Flip, Draggable, Observer, CustomEase), Three.js r186 mit React Three Fiber 9.8.2 für Partikel- und 3D-Heros, Embla für Karussells, Rive für animierte Tags und Lucide-Icons. Auf den Kundenseiten landen nur die Bibliotheken der gewählten Sektionen, in der Stichprobe immer Motion und Lenis, oft Three.js.

### Cited Findings
- Versionsstrings im Komponentenhost: `gsap-Ddm5rcqc.js` mit `version=\`3.15.0\``, ebenso `ScrollTrigger`, `SplitText`, `Observer`, `Draggable`, `Flip`, `CustomEase` (alle 3.15.0). `three.module` meldet `REVISION:()=>\`186\``, `react-three-fiber.esm` `version:\`9.8.2\``, `lenis` `1.3.23`, `matter` `0.20.0`, React `19.2.4`. Embla liegt als `embla-carousel-react.esm` bei, dazu Motion-Hooks als eigene Chunks (`use-scroll`, `use-transform`, `use-spring`, `use-in-view`, `use-reduced-motion`, `use-velocity`) — [webild-mcp-components.vercel.app](https://webild-mcp-components.vercel.app/templates/coffee-shop)
- Zahl der Komponenten-Chunks, die eine Bibliothek importieren: clsx 1.797, `use-transform` 626, `use-scroll` 600, `use-in-view` 396, lenis 344, gsap 238, `use-spring` 159, lucide 147, ScrollTrigger 113, three 109, embla 95, react-three-fiber 34, SplitText 20, Draggable 16, Observer 14, Flip 7, matter 3 — gleiche Quelle
- Imports in den Kundenseiten: `from "three"` 25–26×, `from "motion/react"` 11–19×, `@react-three/fiber` und `drei` je 2×, `@rive-app/react-canvas` 2×, `lenis/react` 1×. Kein `gsap`-Import im `src/` der drei Vite-Repos, obwohl `gsap` in `package.json` steht — [Repos 22a8bd89…, 5994661b…, 96e1eaf4…](https://github.com/dmytro-webild/22a8bd89-85c9-4de9-9448-ac7c7539f973)
- Im Live-Browser setzen alle Vite-Kundenseiten `<html class="lenis">` (Smooth Scroll aktiv). Red Fork und die Praxisseite haben je ein `<canvas>` (WebGL), die Next-Altseite zwei — Headless-Chrome-Messung an den vier Live-URLs
- Agent-Regeln zur Animation in vier Ebenen:
  - Ebene 1 `WordByWordReveal` für alle Überschriften: Wörter in `<motion.span>`, `staggerChildren: 0.04`, `duration: 0.6`, Variante `slide-up` mit `y: "50%" → 0` und Ease `[0.25, 0.46, 0.45, 0.94]`, Varianten `fade-blur` (`blur(10px)`) und `fade`, `viewport={{ once: true, margin: "-20%" }}`.
  - Ebene 2 `AppearOnScroll` für Inhaltsblöcke: `{opacity: 0, y: 20}`, `duration 0.6`, `easeOut`, Delays 0.1/0.2.
  - Ebene 3 Inline-Motion (Akkordeon-Höhe, Crossfades).
  - Ebene 4 Spezialeffekte.
  - Quelle: `docs/patterns/05-animation.md` — [Repo 22a8bd89…](https://github.com/dmytro-webild/22a8bd89-85c9-4de9-9448-ac7c7539f973)
- Interaktionsmuster laut Routen `/animation/…`: appear-on-scroll, arched-scrolling-text, card-shuffle-loop, card-wheel-slider, confetti-burst, cursor-label, cursor-photo-trail, curved-edge-image, dissolving-dot-image, endless-image-wall, expanding-panel-slider, horizontal-scroll-section, image-scroll-parallax, lanyard-badge, letter-color-wave, morphing-particle-words, photo-tunnel-on-scroll, pixel-reveal, scroll-paced-video, shape-mask-zoom, slide-over-sections, smooth-cursor-line, spinning-photo-ring, sticky-media-steps, swipe-card-deck, text-color-fill-on-scroll, throwable-photo-stack, velocity-text-rows, warping-video-player, weight-shifting-heading, window-zoom-reveal, word-by-word-reveal, word-swap-headline. Außerdem gibt es Loader (`LoaderSwirl`, `LoaderStrandRing`, `LoaderPanelFlick`, `LoaderNotchSplit`; 15 Loader in der Registry) — [webild-mcp-components.vercel.app](https://webild-mcp-components.vercel.app/templates/coffee-shop) (`index-op_auyqV.js`)
- 3D-Infrastruktur: Draco-, Meshopt- und Basis-Decoder als Chunks, 3D-Modelle unter `storage.googleapis.com/webild/default/models/…` (106 Referenzen), Credits zu sketchfab.com und polyhaven.com. Das Kit „Brew“ dreht ein 3D-Produktmodell „1:1 with scroll“ — gleiche Quelle
- webild.io selbst nutzt Motion (`createMotionProxy`), Embla, Rive (`@rive-app/canvas` 2.37.5) und Sonner-Toasts. GSAP, Lenis und Three habe ich im Marketing-Bundle nicht gefunden (Grep auf 43 Chunks) — [webild.io](https://www.webild.io/)

### Inferences
- Das typische Webild-Gefühl entsteht so: Lenis-Smooth-Scroll, wortweise einblendende Überschriften (Motion, 40 ms Stagger), Body-Blöcke mit 20 px Slide-up, Glas-Karten, Aurora- oder Rausch-Hintergründe, ein Intro-Loader und oft ein WebGL-Hero (Partikel oder 3D-Modell). Die konkreten Werte (Ease-Kurven, Stagger, Viewport-Margin) stehen oben und sind direkt nachbaubar.

### Gaps
- Die Live-Seiten sind minifiziert, deshalb habe ich die Motion-Version dort nicht direkt ausgelesen. Laut `package.json` ist es `motion@^12.38.0`.

---

## 5. CSS-Ansatz, Design-Tokens und Fonts

### Takeaway
Tailwind CSS v4 mit shadcn-Token-Namen als CSS-Variablen, Farbräume in OKLCH. Kundenseiten laden Fonts aus dem **Google-Fonts-CDN** (fonts.googleapis.com/fonts.gstatic.com): fest Inter und Inter Tight im HTML, Kit- oder Theme-Fonts wie Fraunces, Lora, Cormorant Garamond, Manrope, DM Mono, Source Serif 4, Geist Mono werden zur Laufzeit nachgeladen. Nur die alte Next.js-Generation und webild.io hosten Fonts selbst über `next/font`.

### Cited Findings
- Die CSS des Komponentenhosts beginnt mit `/*! tailwindcss v4.2.2 | MIT License */`. Tokens: `--primary`, `--primary-foreground`, `--foreground`, `--background`, `--card`, `--accent`, `--radius`, `--border`. Font-Variablen: `--font-heading`, `--font-body`, `--font-serif`, `--font-display`, `--font-mono`, `--font-label`, `--font-script`, `--font-signature` — [webild-mcp-components.vercel.app](https://webild-mcp-components.vercel.app/templates/coffee-shop) (`index-BP1Yk__i.css`)
- Kit-`colourRoles` legen OKLCH-Bereiche fest, z. B. `"--background":{"l":[0.16,0.96],"c":[0,0.05]}`, dazu Kontrastpaare (`{"text":"--muted-foreground","on":"--card"}` …) — Kit-Chunks auf dem Komponentenhost
- Fonts-Link im Head der Kundenseiten: `fonts.googleapis.com/css2?family=Inter+Tight…&family=Inter…&display=swap`. Im Browser tatsächlich geladen: Red Fork „Fraunces“ und „Lora“, Al-Madina „Cormorant Garamond“, „Manrope“, „DM Mono“, Praxis „Cormorant Garamond“, „Source Serif 4“, „Geist Mono“. Requests gingen an `fonts.googleapis.com` (2–5) und `fonts.gstatic.com` (2–6) — Headless-Chrome-Messung an [Red Fork](https://22a8bd89-85c9-4de9-9448-ac7c7539f97.vercel.app/), [Al-Madina](https://5994661b-2d66-4c16-861a-7876effad6c.vercel.app/), [Praxis](https://96e1eaf4-8a77-417f-9167-7de9e1b7b5b.vercel.app/)
- Der Komponentenhost lädt per Google Fonts Geist, Inter Tight, Inter und Playfair Display; Kits bringen Handschrift-Fonts mit (z. B. „Messy Handwritten“) — [webild-mcp-components.vercel.app](https://webild-mcp-components.vercel.app/templates/coffee-shop)
- Die Next.js-Altseite hostet Montserrat selbst (`/_next/static/media/e8f2fbee2754df70-s.p.9b7a96b4.woff2`), es gibt keinen Request an Google Fonts — [Inline Roofing](https://1a0f3d1f-edce-4ecf-8a97-8a97226ca91.vercel.app/)
- webild.io hostet seine Fonts selbst (drei `woff2`-Preloads unter `/_next/static/media/`, geladen wird „Inter Tight“), Tailwind-v4-Variablen `--tw-*` — [webild.io](https://www.webild.io/)

### Inferences
- Für Deutschland ist das relevant: Die Kundenseiten der aktuellen Generation binden Google Fonts dynamisch ein, also wird die IP-Adresse ohne Einwilligung an Google übertragen (vgl. LG München I, 20.01.2022). Für unsere Demos gilt deshalb weiter: Fonts selbst hosten.

### Gaps
- Keine.

---

## 6. Bilder: KI-generiert, Stock oder eigenes CDN?

### Takeaway
Überwiegend direkt verlinkte Stockfotos von **Freepik (CDN `img.b2bpic.net`)** und **Pexels**, dazu Webild-eigene Template-Bilder auf Google Cloud Storage (`storage.googleapis.com/webild/…`) und Nutzer-Uploads unter `storage.googleapis.com/webild/users/user_<Clerk-ID>/…`. Platzhalter-Porträts kommen von randomuser.me. Bilder werden nicht optimiert: Es gehen Full-Size-JPGs über die Leitung.

### Cited Findings
- URL-Häufigkeit in den Bundles des Komponentenhosts: storage.googleapis.com 2.446, images.pexels.com 1.887 (738 eindeutige Pexels-URLs), img.b2bpic.net 299, `webuild-dev.s3.eu-north-1.amazonaws.com` 43, randomuser.me 28. Webild-Pfade: `/webild/default/templates/` 1.732, `/default/platform/` 301, `/default/placeholders/` 282, `/default/models/` 106 — [webild-mcp-components.vercel.app](https://webild-mcp-components.vercel.app/templates/coffee-shop)
- Beispiele: `https://img.b2bpic.net/free-photo/woman-applying-cream-face-while-looking-mirror_23-2148875049.jpg`, `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200`, `https://randomuser.me/api/portraits/men/32.jpg` — gleiche Quelle
- Red Fork: Hero-Bilder sind Freepik-Stock (`img.b2bpic.net/free-photo/cheerful-couple-talking-while-eating-lunch-restaurant_637285-9017.jpg` …), dazu ein Nutzer-Upload `storage.googleapis.com/webild/users/user_3MP2…` und Agentur-Shots von `webuild-dev…s3…/web-agency-2/shot-*.webp`. Al-Madina: 9 Nutzer-Uploads, Freepik-Fleischfotos und Pexels. Praxis: 11 Nutzer-Uploads, 1 Freepik-Bild — Bundles der [Live-Seiten](https://22a8bd89-85c9-4de9-9448-ac7c7539f97.vercel.app/) sowie `HomePage.tsx` in den Repos
- Bild-Bytes beim Laden mit Scroll: Red Fork 6,2 MB (9 Requests an img.b2bpic.net), Al-Madina 12,0 MB (12× img.b2bpic.net, 2× images.pexels.com), Praxis 2,2 MB, Inline Roofing (Next) 5,1 MB — Headless-Chrome-Messung
- Die Pricing-Seite von webild.io nennt „AI image generation“ als Feature des Starter-Plans — [webild.io](https://www.webild.io/)
- Templates enthalten erfundene Kennzahlen und Social Proof, z. B. Dachdecker-Template „500+ Happy Customers“, „4.9 Google rating“, „25+ Years in business“, Telefon „(555) 123-4567“ — `page-CaXnfJfB.js` auf dem [Komponentenhost](https://webild-mcp-components.vercel.app/templates/roofing-company)

### Inferences
- In der Stichprobe gab es keine eindeutig KI-generierten Bilder, alle identifizierten Bilder waren Stock oder Uploads. Webild nutzt also Hotlinking statt eigener Bildpipeline: Fremd-CDNs werden direkt eingebunden, ohne `srcset`-Optimierung. Das ist der größte Performance-Fehler.
- Für uns ist das ein Warnsignal in zwei Richtungen. Erstens UWG § 5: Template-Zahlen wie „4.9 Google rating“ sind Platzhalter, die die KI bei echten Betrieben übernehmen könnte. Zweitens DSGVO und Urheberrecht: Hotlinking von Freepik und Pexels überträgt IPs an Dritte, Pexels setzte im Test Cloudflare-Cookies (siehe Abschnitt 8).

### Gaps
- Ob die Freepik-Bilder lizenzkonform genutzt werden (Freepik verlangt im Free-Plan Attribution), habe ich nicht geprüft.

---

## 7. Performance (grob)

### Takeaway
Die Kundenseiten liefern nur eine 1,7–1,8-KB-HTML-Shell. Die initiale JS-Last liegt bei etwa 490–500 KB unkomprimiert (rund 150 KB gzip), dazu 62–76 KB CSS. Erster Contentful Paint war im Test nach 1,1–1,8 s. Die Gesamtlast wird aber von unoptimierten Stockfotos dominiert (2–12 MB). webild.io selbst ist mit 129 Requests und 26 MB (davon 23,7 MB Video) sehr schwer.

### Cited Findings

| Seite | HTML | Initial-JS (unkomprimiert / gzip-9) | CSS | Requests | übertragen | FCP (Headless) |
|---|---|---|---|---|---|---|
| Red Fork (Vite) | 1.813 B | 490.876 B / 149.201 B | 62.321 B | 20 | 6,6 MB (6,2 MB Bilder) | 1.808 ms |
| Al-Madina (Vite) | 1.682 B | 501.091 B / 153.217 B | 62.502 B | 30 | 12,3 MB (12,0 MB Bilder) | 1.120 ms |
| Praxis (Vite) | 1.790 B | 498.202 B / 152.053 B | 75.808 B | 60 (davon 34 Google Maps) | 3,2 MB | 1.088 ms |
| Inline Roofing (Next 16) | 149.644 B | (Script-Body 555 KB) | 20 KB | 32 | 5,7 MB | 768 ms |
| webild.io (Next 16) | 179.520 B | (Script-Body 1,95 MB) | 32 KB | 129 | 26,2 MB (23,7 MB Media) | 1.172 ms |

Quelle: curl- und Headless-Chrome-Messung (1440×900, eine Messung, kein Throttling, Rechenzentrumsverbindung) an den Live-URLs aus der Liste oben.

- Lazy-Chunks: Die `HomePage-*.js` der Red-Fork-Seite ist allein 644.298 Bytes groß, die der Praxis 720.596 Bytes, weil Three.js mitgebündelt wird. Insgesamt Red Fork 1,14 MB JS, Praxis 1,22 MB, Al-Madina (ohne Three) 0,56 MB — Bundles der Live-Seiten

### Inferences
- [Vermutung] Auf Mobilgeräten mit 4G wäre ein Lighthouse-Score ≥ 90 mit diesem Setup (Client-Side-Rendering, Intro-Loader, WebGL, MB-große Fotos) eher nicht zu erreichen. Gemessen habe ich das nicht.

### Gaps
- Kein Lighthouse- oder Core-Web-Vitals-Lauf mit Mobil-Throttling. Die Zahlen oben sind Einzelmessungen unter Desktop-Bedingungen.

---

## 8. Drittanbieter-Requests, Cookies und Consent (DSGVO)

### Takeaway
Die generierten Kundenseiten setzen keine eigenen Tracking-Cookies und binden keine Analytics ein. Sie laden aber ohne Banner Google Fonts, Freepik und Pexels (Pexels setzt Cloudflare-Cookies `__cf_bm` und `_cfuvid`) sowie gegebenenfalls Google Maps. Kontaktformulare senden an `api.webild.io/forms/<projektId>`, also an Webild als Auftragsverarbeiter. webild.io selbst setzte im Test beim ersten Laden ohne Interaktion `_ga`, `_ga_T19NR936EL` und `_fbp` und lud Hotjar und Google One Tap.

### Cited Findings
- Hosts der Red-Fork-Seite: eigene vercel.app-Domain (6), fonts.googleapis.com (2), fonts.gstatic.com (2), img.b2bpic.net (9), storage.googleapis.com (1). Keine Cookies, leerer localStorage, kein Badge-Link zu webild.io — Headless-Chrome-Messung [Red Fork](https://22a8bd89-85c9-4de9-9448-ac7c7539f97.vercel.app/)
- Al-Madina: zusätzlich images.pexels.com (2). Gesetzte Cookies: `.pexels.com:__cf_bm`, `.pexels.com:_cfuvid` — Headless-Chrome-Messung [Al-Madina](https://5994661b-2d66-4c16-861a-7876effad6c.vercel.app/)
- Praxis: maps.googleapis.com (17), www.google.com (14), maps.gstatic.com (2), places.googleapis.com (1), dazu Fonts. Eingebettete Google Maps ohne Zwei-Klick-Lösung — Headless-Chrome-Messung [Praxis](https://96e1eaf4-8a77-417f-9167-7de9e1b7b5b.vercel.app/)
- Formular-Endpunkt im Bundle: `var ke="https://api.webild.io"…,Ae="96e1eaf4-8a77-417f-9167-7de9e1b7b5bc",…Me=()=>…\`${ke}/forms/${Ae}\`` — Bundle der [Praxisseite](https://96e1eaf4-8a77-417f-9167-7de9e1b7b5b.vercel.app/)
- webild.io bindet ein: GTM `GTM-T84J6BXQ`, GA4 `G-T19NR936EL`, Meta Pixel `fbq('init','1966130980697295')`, Microsoft Clarity (`clarityEvent("plan_selected")`), Clerk (`clerk.webild.io`), Hotjar (`static.hotjar.com`), Google One Tap (`accounts.google.com`, Cookie `g_state`). Nach dem ersten Laden ohne Klick waren gesetzt: `_ga`, `_ga_T19NR936EL`, `_fbp`, `__client_uat`, Clerk-`__client`, Cloudflare `__cf_bm`/`_cfuvid` — [webild.io](https://www.webild.io/), Headless-Chrome-Messung
- Laut eigener Cookie-Seite gibt es einen `webild-cookie-consent`-Store, und „Analytics scripts are loaded only after user consent where required by law“. Genannte Analytics-Dienste: Microsoft Clarity, Klaviyo — [webild.io/cookies](https://www.webild.io/cookies)
- CSP der Startseite: nur `frame-ancestors 'self'`, plus `x-frame-options: SAMEORIGIN` — [webild.io](https://www.webild.io/)

### Inferences
- [Vermutung] Dass Tracking-Cookies sofort gesetzt wurden, kann am Geo-Kontext liegen (der Egress-Standort des Test-Proxys ist unbekannt, vermutlich nicht EU). Für Besucher aus der EU ließ sich das hier nicht prüfen.
- Für den deutschen Markt bräuchten Webild-Kundenseiten mindestens: selbst gehostete Fonts, selbst gehostete Bilder, Google Maps per Zwei-Klick, AV-Vertrag mit Webild wegen der Formular-Weiterleitung sowie Impressum und Datenschutzerklärung. Diese Seiten fehlen in der Stichprobe; der Footer verlinkt nur „Privacy Policy“ und „Terms of Service“ ohne Ziel (Dachdecker-Template). Unser System macht das bereits richtig und kann sich darüber abgrenzen.

### Gaps
- Nicht geprüft: Consent-Verhalten mit EU-IP, Inhalt der Formular-Weiterleitung, Serverstandort von api.webild.io.

---

## 9. Hosting im Überblick

### Takeaway
Alles läuft auf Vercel (Marketing-Seite, Komponentenhost, Kundenseiten). Assets liegen auf Google Cloud Storage (Bucket `webild`) und teilweise auf AWS S3 eu-north-1 (`webuild-dev`). Login über Clerk, das Backend auf `api.webild.io`.

### Cited Findings
- `server: Vercel` und `x-vercel-id: cle1::…` auf webild.io, webild-mcp-components.vercel.app und allen vier Kundenseiten. Kein `x-powered-by` — curl-Header an [webild.io](https://www.webild.io/), [Red Fork](https://22a8bd89-85c9-4de9-9448-ac7c7539f97.vercel.app/)
- Kostenlose Adresse `*.vercel.app` nach dem Veröffentlichen; eigene Domains lassen sich im Produkt kaufen oder verbinden — [Webild Docs: Publishing](https://www.webild.io/docs/publish/publishing)
- `robots.txt` von webild.io: `Disallow: /api/`, `Disallow: /projects/` — [webild.io/robots.txt](https://www.webild.io/robots.txt)
- Assets: `storage.googleapis.com/webild/default/{platform,templates,placeholders,models,kit,textures}/…` und `storage.googleapis.com/webild/users/user_<id>/…` sowie `webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/…` — Bundles des Komponentenhosts und der Kundenseiten

### Inferences
- [Vermutung] Jede Kundenseite ist ein eigenes GitHub-Repo plus Vercel-Projekt, verwaltet über eine Organisation oder ein Bot-Konto („bender“). Die Repo-UUID entspricht der Projekt-ID, die auch im Formular-Endpunkt steckt.

### Gaps
- Ob alle Kundenrepos öffentlich sind oder nur die des Kontos `dmytro-webild`, ist unklar.
