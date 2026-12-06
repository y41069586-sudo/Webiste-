# Webild (webild.io) – Produkt, Firma und wie die KI Websites baut

Stand der Recherche: 06.12.2026. Kennzeichnung: **[belegt]** = mit Quelle, **[Vermutung]** = eigene Schlussfolgerung mit Begründung.
Eigene technische Auswertung (06.12.2026): HTTP-Header und JS-Bundles von `www.webild.io` sowie die öffentlich erreichbare Komponenten-/Template-Seite `webild-mcp-components.vercel.app`, auf die das Webild-Frontend selbst verlinkt. Die Bundles wurden nur gelesen. Es gab keinen Login und keine Generierung.

---

## 1. Was ist Webild (Produkt, Zielgruppe, Preise, Ausgabe), wer steckt dahinter?

### Takeaway
Webild ist ein KI-Website-Builder der **Webild Inc. (Delaware, USA; LinkedIn-Sitz San Diego)**. Er wurde 2025 gegründet und war ab März 2026 öffentlich in der Beta. Gründer ist Idan (LinkedIn: Idan Zeidman), Inhaber der Agentur „Dialed Web“. Das Produkt richtet sich an Nicht-Techniker mit Geschäfts-/Marketing-Websites. Gehostet wird alles auf der eigenen Plattform (Vercel), und Code-Export gibt es nur im teuersten Plan. Zu einer Finanzierung habe ich nichts gefunden.

### Cited Findings
- **Selbstbeschreibung:** „AI website builder“ für nicht-technische Nutzer, professionelle Websites mit eingebautem Editing, Domains und Hosting. Zusätzlich Analytics, Formulare, Blogs und „ongoing improvements“ [belegt] — [Webild FAQ](https://www.webild.io/faq) (abgerufen 06.12.2026)
- **Abgrenzung zu Lovable:** Webild baue „polished, launch-ready business websites“ statt Apps/Prototypen und nutze „premium website components“ statt generisch wirkender KI-Seiten. Zu Wix/Squarespace/Webflow: diese lieferten Templates, Webild einen KI-geführten Start plus Änderungen per Konversation [belegt] — [Webild FAQ](https://www.webild.io/faq)
- **Zielgruppen laut FAQ:** Gründer, Agenturen, Creator, lokale und Service-Betriebe, KI-Firmen, Marketing-Teams [belegt] — [Webild FAQ](https://www.webild.io/faq). Branchenseiten: Handwerk, Professional Services, Salons/Spas, Immobilien, Bauunternehmer, Autowerkstätten, Gyms/Kliniken, Restaurants/Cafés [belegt] — [Webild Compare](https://www.webild.io/compare)
- **Preise (06.12.2026, Monatsansicht, Label „80% OFF“, Monats-/Jahres-Umschalter):**
  - Starter: 24,99 $/Monat, 150 Credits (+100 Bonus im ersten Monat)
  - Pro: 49,99 $/Monat, 350 Credits (+300 Bonus). Dazu Premium-Templates, „3D Mode“, Analytics, „Faster, more powerful AI“, „Advanced animations & interactions“
  - Business: 99,99 $/Monat, 800 Credits (+500 Bonus). Dazu unbegrenzte Websites, „Transfer websites and export code“, schnellste Warteschlange, persönlicher Support
  - 14 Tage Geld-zurück-Garantie [belegt] — [webild.io Startseite](https://www.webild.io) sowie Pricing-Strings im JS-Bundle (eigene Auswertung)
- **Gratis-Einstieg ohne Kreditkarte, Jahresabo ca. 20 % günstiger** [belegt, Drittquelle 10.08.2026] — [Just Being Resourceful](https://justbeingresourceful.com/2026/08/10/webild-the-ai-website-builder-beating-lovable-and-cursor-on-design/)
- **Credits:** verfallen pro Abrechnungszyklus. Wer mehr als 10 % der Credits verbraucht **oder Code exportiert**, verliert die Geld-zurück-Garantie [belegt] — [Webild Terms](https://www.webild.io/terms) (Effective 17.11.2026)
- **Rechtsträger:** „Webild Inc.“, Delaware, USA. Keine Straßenadresse [belegt] — [Webild Privacy Policy](https://www.webild.io/privacy) (Effective 28.02.2026); [Webild Terms](https://www.webild.io/terms)
- **LinkedIn:** gegründet 2025, Sitz San Diego (4545 La Jolla Village Dr), 11–50 Mitarbeitende (7 verknüpft), ca. 494 Follower. Sichtbare Mitarbeitende: Matvey Vasilyev, Lorenzo Noya, Idan Zeidman, Heena Khan. Post „Meet Bob, your website copilot“ vor ca. 12 Monaten [belegt] — [LinkedIn Webild](https://www.linkedin.com/company/webildio)
- **Gründer:** In einem TikTok-Video stellt sich „Idan“ vor als „founder of Dialed Web a 7-figure web agency … Now I'm building Webild.io … agency-quality websites with just a single prompt“ [belegt] — [TikTok @buildonwebild](https://www.tiktok.com/@buildonwebild/video/7568949494180629782). Ein Blog schreibt, der Gründer führe eine Agentur mit Fortune-500-Kunden, deren Workflow „used to train the model“ sei [belegt als Aussage der Drittquelle, nicht verifiziert] — [Just Being Resourceful](https://justbeingresourceful.com/2026/08/10/webild-the-ai-website-builder-beating-lovable-and-cursor-on-design/)
- **CTO:** Dmytro Kudin nennt sich auf Contra „CTO“ und schreibt, er habe Webild „completely from scratch“ gebaut (Projektseite vom 24.11.2026) [belegt] — [Contra: Dmytro Kudin](https://contra.com/p/cFegcOkb-webild-end-to-end-ai-website-builder-and-custom-sandboxes)
- **Launch:** auf early.tools am 08.03.2026 kuratiert, „In beta, open to join“ [belegt] — [early.tools](https://www.early.tools/webild)
- **Nutzerzahlen:** „Trusted by 250k+ users“ auf Startseite, FAQ und Compare (Dezember 2026). Ältere Fassungen/Drittseiten nennen „über 150.000“. Das sind Eigenangaben ohne unabhängige Prüfung [belegt] — [webild.io](https://www.webild.io); [early.tools](https://www.early.tools/webild)
- **Traffic-Schätzung:** ca. 212K Besuche/Monat, Top-Region USA ca. 20,75 % (Verzeichnis-Schätzwert) — [moge.ai](https://moge.ai/product/webild)
- **Social Media:** X `@webild_io`, LinkedIn `webildio`, Instagram `webild`, Discord, TikTok `@buildonwebild` [belegt] — [webild.io](https://www.webild.io)

### Inferences
- [Vermutung] Das Unternehmen ist jung (LinkedIn-Gründung 2025, Beta März 2026) und klein. Wegen der Vercel-Header (`cle1` = Cleveland-Edge, also Zugriff aus den USA) und des Delaware-Inc. ist es US-orientiert. Mitarbeitende und CTO wirken international (Freelancer-Profile auf Contra).
- [Vermutung] Das Label „80% OFF“ und die Monatsbonus-Credits sprechen für aggressives Wachstumsmarketing (TikTok/Shorts). Die Nutzerzahlen sind vermutlich Registrierungen, keine zahlenden Kunden.

### Gaps
- Finanzierung, Investoren und Crunchbase-Eintrag: keine Quelle gefunden.
- Genaues Gründungsdatum und Teamgröße jenseits von LinkedIn: nicht gefunden.
- Product-Hunt-Launch: keinen Webild-Eintrag gefunden (die Suche brachte nur fremde Produkte).

---

## 2. Was sagt Webild öffentlich über LLMs und die Generierungs-Pipeline?

### Takeaway
Webild **nennt öffentlich kein LLM**, weder Claude noch GPT noch Gemini. Die Datenschutzerklärung listet keine KI-Anbieter als Unterauftragsverarbeiter. Öffentlich belegt ist aber viel zur **Architektur**: Laut CTO arbeitet ein KI-Agent mit einer **RAG-Pipeline**, die Layouts aus einer kuratierten Komponentenbibliothek **auswählt, zusammensetzt und anpasst**, und zwar in isolierten Code-Sandboxes. Die öffentlich erreichbare Bibliotheksseite `webild-mcp-components.vercel.app` zeigt den Aufbau konkret: rund 800 katalogisierte Effekte, Komponenten und Szenen mit maschinenlesbaren Metadaten sowie 61 Template-„Kits“. Jedes Kit enthält Abschnittsfolge, Branchen-Eignung, Textlängen-Slots und Farbregeln. Der Name „mcp“ deutet auf einen MCP-Server (Model Context Protocol) hin, über den der Agent die Bibliothek abfragt.

### Cited Findings
- **Keine Modellnennung:** Startseite, FAQ und Compare nennen kein Modell [belegt] — [webild.io](https://www.webild.io), [FAQ](https://www.webild.io/faq), [Compare](https://www.webild.io/compare)
- **Terms:** KI erzeuge „text, layouts, visuals, and SEO structures“. Nutzerdaten würden nicht zum Training von Drittanbieter-KI-Modellen verwendet. Webild besitze Plattform-Code, „design systems, AI systems“ [belegt] — [Webild Terms](https://www.webild.io/terms)
- **Benannte Unterauftragsverarbeiter:** Stripe (inkl. Stripe Connect), Clerk (Auth), DNSimple (Domains), Vercel (Hosting), Google, Microsoft, „other infrastructure providers“. Keine Nennung von Anthropic, OpenAI oder Supabase [belegt] — [Webild Privacy](https://www.webild.io/privacy). Die Terms nennen zusätzlich Gmail/Outlook-OAuth (Posteingangs-Integration) [belegt] — [Webild Terms](https://www.webild.io/terms)
- **CTO-Beschreibung der Architektur:** „isolated, from-scratch sandbox environments“ zum „building, rendering, and previewing AI-generated codebases in real time“, dazu Backend-Microservices und ein „AI core“, außerdem eine „Retrieval-Augmented Generation pipeline“, mit der der Agent „select, compose, and customize complex layouts“. Kudin habe ca. 40 % der animierten UI-Komponenten und Starter-Templates gebaut, plus eine skalierbare Design-Architektur, damit weitere Frontend-Entwickler die Bibliothek erweitern können. Tags: Framer, Next.js, TypeScript [belegt] — [Contra, 24.11.2026](https://contra.com/p/cFegcOkb-webild-end-to-end-ai-website-builder-and-custom-sandboxes)
- **Pro-Plan „Faster, more powerful AI“:** Je nach Plan kommen unterschiedlich starke Modelle oder Warteschlangen zum Einsatz [belegt: Pricing-Text auf webild.io; Interpretation siehe Inferences] — [webild.io](https://www.webild.io)
- **KI-Copilot „Bob“** gibt Design-, Conversion- und SEO-Vorschläge [belegt] — [LinkedIn](https://www.linkedin.com/company/webildio); [Just Being Resourceful](https://justbeingresourceful.com/2026/08/10/webild-the-ai-website-builder-beating-lovable-and-cursor-on-design/)
- **Eingaben im Builder:** Text-Prompt, Datei-Anhänge (PNG/JPG/WebP/PDF), Spracheingabe, „Improve your prompt“, ein eigenes **3D-Modell pro Nachricht (max. 25 MB)**. Dazu Optionen „Scroll video“, „A 3D object“, „Your own 3D model – Send us your file and we'll help you add it“ [belegt: UI-Texte im öffentlichen JS-Bundle von www.webild.io, eigene Auswertung 06.12.2026]
- **Komponentenbibliothek (eigene Auswertung von `webild-mcp-components.vercel.app`, Titel „Webild Components“, Vite + React, Stand 05.12.2026 laut `last-modified`).** Das Webild-Frontend verlinkt jede Template-Vorschau dorthin, z. B. `/templates/coffee-shop`. Die Datei `libraryData` enthält **800 Einträge** mit den Feldern `id, name, kind (effect 461 / scene 194 / component 145), category, roles (hero, gallery, features, about, cta, nav, pricing …), tags, description, usage (Import-Snippet), props, deps, perf (low/medium/high), mobileOk, source, licence, verdict (keep/maybe/drop), verdictReason, use (adapt/as-is), file, renderStatus, excluded/excludedReason`.
  - Herkunft (`source`): `effects` 220, `osmo` 211, `react-bits` 203, `webild` 95, `kit` 71
  - Lizenz: „partnership“ 414 (alle Osmo- und React-Bits-Einträge), „Webild original“ 383
  - Nur **178 Einträge sind aktiv** (`excluded=false`), die übrigen 619 wurden aussortiert. Gründe in den Daten: „Pruned: generic, niche or near-duplicate“, „Duplicate of …“, „Plain functional UI, no visual effect“ und Entfernungen durch einen namentlich genannten internen Kurator
  - Dateipfade beginnen mit `mcp:src/components/library/{reactbits|osmo|effects|scenes}/…` bzw. `mcp:src/components/{animation|sections|kit|navbars|loaders}/…`. Einige `origin`-Felder lauten „webild repo: src/components/animation/AppearOnScroll.tsx“ [belegt durch eigene Auswertung; Quelle: https://webild-mcp-components.vercel.app/ (Asset `libraryData-*.js`)]
- **Template-Kits (61 Stück, je eine `/src/templates/<name>/kit.json`).** Jedes Kit enthält:
  - `description` als Stil-Brief, oft „in the style of <echte Referenz-Website>“. Beispiele: forgeautomotive.co.uk, designjoy.co, floema.com, graza.co, dennissnellenberg.com, bendingspoons.com, elementis.co, jeskojets.com, oharchitecture.com.au, milknetwork.com, terminal-industries.com, more-nutrition.webflow.io sowie „the Launchfolio Framer template“
  - geordnete `sections` (z. B. Forge: LoaderGateWords → NavbarDropLogo → HeroGrowWordsTrack → AboutApertureMarquee → FeaturesSquareCardSteps → … → FooterCentredBackTop) plus „Companions“ (optionale Zusatzsektionen wie Pricing, Team, FAQ, Contact)
  - `fitFor`: wofür das Kit passt und wofür nicht. Forge zum Beispiel: „suits dark, photo-led craft businesses … custom car builders … tattoo studios, barbers … not light or cheerful family services, clinics and dentists“
  - `photoAppetite`, `fixedFonts`, `styleOptions` (button/card/pattern)
  - `colourRoles` mit **OKLCH-Bereichen (l/c) je CSS-Variable** im shadcn-Schema `--background, --foreground, --card, --primary, --secondary, --muted, --accent, --border, --ring` plus `--deep`
  - `pairs` (Kontrastpaare Text-auf-Fläche), mehrere benannte `palettes` sowie `presets`/`editorPalettes`
  - pro Sektion `role` (inhaltlicher Auftrag in Prosa), `words`, `chars`, `maxWord`, `images`, `arrays`, `repeatable`, `signature`, `companion`, `portable`, `scroll`, `note`. Beispiel-`note`: „title is exactly two short lines (one or two words each, max 11 letters per word)“. 3D-Kits erwarten ein GLB-Modell („model: modelSrc, any GLB, fitted by its bounding box“) [belegt durch eigene Auswertung; Quelle: https://webild-mcp-components.vercel.app/ (Assets `kitPalettes-*.js`, `kit-*.js`)]
- **Template-Katalog im Webild-Frontend:** 28 öffentlich gelistete Templates mit Sektionsbeschreibung, z. B.:
  - Coffee Shop: „billboard hero, cursor trail about, filterable menu grid, event features, contact bar, and footer“
  - Plumbing Services: „centered hero, media cards, testimonials, glow features, FAQ, and contact“
  - Weitere Branchen: HVAC, Landscaping, Roofing, Dental, Med Spa, Auto Detailing, Restaurant („Vita Lenta“), Hotel, Real Estate, SaaS
  - Vorschaubilder/Videos liegen unter `storage.googleapis.com/webild/default/templates/…` [belegt: JS-Bundle von www.webild.io, eigene Auswertung]

### Inferences
- [Vermutung, gut gestützt] **Pipeline:** Prompt/Briefing → Agent wählt per Retrieval ein Kit nach `fitFor` und Branche → übernimmt die Sektionsfolge plus Companions → befüllt jede Sektion mit Text innerhalb der Slot-Grenzen (`words/chars/maxWord`) → leitet eine Palette aus den OKLCH-Bereichen ab und prüft sie gegen die `pairs` → setzt Bilder ein → ergänzt optional Effekte aus der Effektbibliothek (`roles`, `perf`, `mobileOk`) → erzeugt React/Next.js-Code in einer Sandbox mit Live-Vorschau. Begründung: Das CTO-Zitat („select, compose, and customize“ + RAG + Sandboxes) passt genau zu den maschinenlesbaren Metadaten (Import-Snippet `usage`, `props`, `deps`, Rollen, Textlimits). Diese Daten sind erkennbar für ein LLM geschrieben, nicht für Menschen.
- [Vermutung] „mcp“ im Hostnamen und in den Pfaden (`mcp:src/…`) bedeutet wahrscheinlich, dass die Bibliothek dem Agenten als **MCP-Server/Tool** bereitgestellt wird (Suchen, Abrufen von Komponentencode). Die Vercel-App ist die Vorschau- und Kuratierungsoberfläche dazu.
- [Vermutung] Das **LLM** bleibt unbekannt. Die Datenschutzerklärung nennt „Google“ und „Microsoft“ als Empfänger, ohne Zweck. Das könnte Gemini/Vertex bzw. Azure OpenAI bedeuten, aber ebenso Google Analytics/Tag Manager (im HTML vorhanden) und Microsoft-OAuth. Für eine Festlegung reicht das nicht. Dass die Datenschutzerklärung Anthropic/OpenAI nicht nennt, ist kein Beleg dafür, dass sie nicht genutzt werden („other infrastructure providers“).
- [Vermutung] „Faster, more powerful AI“ im Pro-Plan deutet auf ein Modell-Routing hin: günstigeres Modell bzw. langsamere Queue im Starter, stärkeres Modell in Pro/Business.
- [Vermutung] Die Aussage „Agentur-Workflow trainiert das Modell“ (Blog) meint eher die kuratierte Bibliothek und Kits mit Stil-Briefs als echtes Fine-Tuning. Belege für ein eigenes Modell fehlen.

### Gaps
- Welches LLM genutzt wird: keine öffentliche Quelle (Website, Terms, Privacy, Contra, LinkedIn, Suche nach „webild Claude/Anthropic/GPT“ ohne Treffer).
- Bildgenerierung: Die Startseite nennt „AI image generation“, moge.ai auch „AI image and logo creation“. Modell und Stock-Quelle sind nicht genannt.
- Keine öffentlichen Docs, kein Blog, kein Changelog, kein GitHub-Repo gefunden. Das `origin`-Feld verweist auf ein internes „webild repo“.

---

## 3. Welche Animations- und Interaktionsbibliotheken?

### Takeaway
Öffentlich wirbt Webild nur mit „3D Mode … award-level sites with 3D, motion and scroll storytelling“. Die Bibliotheksdaten zeigen den Stack aber konkret: **Motion (Framer Motion) und GSAP (+ @gsap/react, ScrollTrigger, SplitText)** dominieren. Dazu kommen Three.js/React Three Fiber/Drei und OGL für WebGL/Shader, Lenis für Smooth Scroll, Rive sowie Tailwind mit clsx/tailwind-merge. Ein großer Teil der Effekte stammt laut den Daten aus **React Bits** und **Osmo**, mit dem Lizenzvermerk „partnership“.

### Cited Findings
- **Marketing:** „3D Mode – Award-level sites with 3D, motion and scroll storytelling“, „Advanced animations & interactions“ (Pro) [belegt] — [webild.io](https://www.webild.io); [Compare](https://www.webild.io/compare)
- **Abhängigkeiten über alle 800 Bibliothekseinträge:** motion 340, gsap 192, @gsap/react 154, clsx 136, tailwind-merge 136, @hugeicons 28, three 26, lucide-react 26, @react-three/fiber 19, @react-three/drei 11, ogl 9, matter-js 3, embla-carousel-react 3, lenis 3, @use-gesture/react 1 [belegt durch eigene Auswertung von `libraryData` auf webild-mcp-components.vercel.app]
- **Nur die 178 aktiven Einträge:** motion 89, gsap 36, @gsap/react 33, three 3, ogl 2, matter-js 1, embla 1. Die aktive Auswahl ist also stark auf **Motion** und wenig WebGL ausgelegt [belegt, eigene Auswertung]
- **Kit-Sektionen** (z. B. Forge-Hero „HeroGrowWordsTrack“) hängen von `motion`, `clsx`, `tailwind-merge` ab [belegt, eigene Auswertung]
- **Komponenten-Site lädt `lenis` und `lenis-react`** als Preload-Module. Im Bundle stehen außerdem GSAP/ScrollTrigger/SplitText, three/@react-three, Rive, Embla, Lucide und Tailwind [belegt, eigene Auswertung von `index.html` und Assets auf webild-mcp-components.vercel.app]
- **Das Webild-App-Frontend selbst** bündelt `@rive-app/canvas` 2.37.5 (Rive-Animationen) und Next.js 16.2.5 und enthält Shader-/WebGL-Code [belegt, eigene Auswertung www.webild.io]
- **Effekt-Kategorien:** text 74, backgrounds 63, scroll 61, scenes 60, 3d-css 42, hover 41, loader 32, gallery 24, cursor 21, page-transitions 15, mask 16 u. a. Häufigste Tags: scroll, 3d, pinned, webgl, sticky, hover, cursor, parallax, marquee, clip-path [belegt, eigene Auswertung]
- **Spline:** nicht als Abhängigkeit gefunden. Der Treffer „Spline“ im Bundle war nur das SVG-Attribut `keySplines` [belegt, eigene Auswertung]
- **Drittquelle:** beschreibt „3D elements, motion and clean typography“, nennt aber keine Bibliotheken [belegt] — [Just Being Resourceful](https://justbeingresourceful.com/2026/08/10/webild-the-ai-website-builder-beating-lovable-and-cursor-on-design/)

### Inferences
- [Vermutung] Mit „react-bits“ ist sehr wahrscheinlich die bekannte Open-Source-Sammlung React Bits gemeint (Pfade `reactbits/backgrounds|text|animations|components`). Mit „osmo“ ist wahrscheinlich die kommerzielle GSAP-Ressourcensammlung Osmo gemeint (eigenes Feld `osmoSlug` in 211 Einträgen). Dazu passen die Kits „dennis“ und „snellenberg“ im Stil von dennissnellenberg.com. Der Vermerk „partnership“ spricht für eine Lizenzvereinbarung, belegt ist das nicht.
- [Vermutung] Die Felder `perf` und `mobileOk` sowie das konsequente Aussortieren deuten darauf hin, dass Webild Performance und Mobil-Tauglichkeit bewusst über Kuratierung steuert, nicht erst nachträglich.

### Gaps
- Öffentliche Webild-Aussagen (Blog/Docs) zu GSAP/Motion/Lenis/Three: keine gefunden. Die Angaben stammen ausschließlich aus öffentlich ausgelieferten Bundles.
- Ob generierte Kundenseiten dieselben Bibliotheken nutzen wie die Vorschau-Site: sehr wahrscheinlich, aber ohne generierte Live-Kundenseite nicht geprüft.

---

## 4. Bearbeiten (visuell/Chat), Code-Export, Hosting

### Takeaway
Bearbeitet wird **per Chat und visuell** (Elemente anklicken, Text und Bilder direkt ändern). Gehostet wird **auf Vercel**, Domains laufen über **DNSimple**. **Code-Export gibt es nur im Business-Plan (99,99 $/Monat)**, und er kostet die Geld-zurück-Garantie. Die App ist eine Next.js-16-App auf Vercel mit Clerk-Login.

### Cited Findings
- **Editieren:** Änderungen per KI-Beschreibung oder Klick auf Text/Bilder „like a Google Doc“. Sektionen umordnen, Stil ändern, Bilder tauschen, vor und nach dem Publizieren [belegt] — [webild.io](https://www.webild.io); [FAQ](https://www.webild.io/faq). UI-Tooltip: „Select elements on your site to edit them directly“ [belegt, JS-Bundle]
- **Fehlerhafte KI-Edits:** Webild kann Credits zurückerstatten, damit Nutzer es erneut versuchen [belegt] — [FAQ](https://www.webild.io/faq)
- **Hosting/Domains:** kostenloses Hosting und SEO-Setup, Gratis-Subdomain, Domainkauf in Webild mit automatischer Verbindung oder eigene Domain verbinden [belegt] — [webild.io](https://www.webild.io); [FAQ](https://www.webild.io/faq). Hosting über Vercel, Domains über DNSimple [belegt] — [Terms](https://www.webild.io/terms); [Privacy](https://www.webild.io/privacy)
- **Code-Export:** „Transfer websites and export code“ nur im Business-Plan [belegt] — [webild.io](https://www.webild.io). Der Export schließt die Geld-zurück-Garantie aus [belegt] — [Terms](https://www.webild.io/terms)
- **Technik der App:** Header `server: Vercel`, `x-nextjs-prerender`, `x-clerk-auth-status`. Bundle enthält `next` Version 16.2.5 und Turbopack-Chunks. Backend-API `api.webild.io` (u. a. `/users/me`, eigene Telemetrie `/telemetry/events`). Google Tag Manager eingebunden. Medien auf Google Cloud Storage (`storage.googleapis.com/webild`) [belegt, eigene Auswertung 06.12.2026]
- **Kündigungsdialog (UI-Texte):** Abfrage fehlender Bedürfnisse mit Antwortoptionen wie „Realistic 3D“, „Cinematic video“, „Booking or payments“ und „Online shop“ (beide intern `need: team`), „Export code or hand over to a client“, „Another language or right-to-left“. Dazu Pausieren statt Kündigen („You're on the Free plan while paused“, „Your sites stay live“) [belegt, JS-Bundle]

### Inferences
- [Vermutung] Exportiert wird wahrscheinlich ein **React/Next.js- bzw. Vite-React-Projekt mit Tailwind**. Begründung: Die Bibliothek besteht aus `.tsx`-Komponenten mit `@/components/…`-Imports, `clsx`/`tailwind-merge` und shadcn-artigen CSS-Variablen. Die CTO-Tags nennen Next.js/TypeScript. Ein HTML-Export ist nirgends erwähnt.
- [Vermutung] Buchungs-/Zahlungsfunktionen und Shops sind (noch) nicht self-service, sondern laufen über das Team (`need: team`). Webild bleibt damit auf Marketing-Sites fokussiert.
- [Vermutung] Lock-in: Export nur im teuersten Plan plus Garantieverlust beim Export. Faktisch bleiben Seiten auf der Webild-/Vercel-Infrastruktur.

### Gaps
- Exportformat (ZIP, GitHub-Push, Framework-Version): nicht öffentlich dokumentiert.
- Gratis-Subdomain-Schema (z. B. `*.webild.site`): im Bundle nicht gefunden.

---

## 5. Was sagen Nutzer und Reviewer zur Qualität (inkl. Kritik)?

### Takeaway
Es gibt kaum unabhängige Bewertungen. Gefunden habe ich keine Trustpilot-, Reddit- oder Product-Hunt-Diskussionen zu Webild. Die einzige ausführlichere Rezension ist ein Blogartikel, der das Design lobt, aber nicht vergleichend testet.

### Cited Findings
- **Blog vom 10.08.2026:** starke Designqualität, „agency-quality“, vermeidet generischen KI-Template-Look. Geeignet für Gründer ohne Designer und Agenturen als Erstentwurf, nicht für Full-Stack-Apps. Einschränkungen: neues Tool, Preise in Bewegung, nur Marketing-Seiten. Der Titel „beating Lovable and Cursor on design“ ist nicht durch Tests belegt [belegt] — [Just Being Resourceful](https://justbeingresourceful.com/2026/08/10/webild-the-ai-website-builder-beating-lovable-and-cursor-on-design/)
- **Webild-eigene Testimonials:** u. a. Rory Gibbs („Olympic Champion, Team GB Rowing“), Jake Young (Founder, UpSunday) [belegt, Eigenwerbung] — [webild.io](https://www.webild.io)
- **YouTube-Shorts mit Werbecharakter:** z. B. „Webild is the first AI Website builder that can design premium …“ und „I Was Shocked How Good This AI Generated Website Looked“ [belegt als Existenz] — [YouTube Short 1](https://www.youtube.com/shorts/e9LbJNM3Uvs); [YouTube Short 2](https://www.youtube.com/shorts/5X6yyVdKeU4)
- **Webild räumt Fehler ein:** „Can Webild make mistakes? Yes“, deshalb Review vor dem Publizieren [belegt] — [FAQ](https://www.webild.io/faq)
- **Suche nach Trustpilot/Reddit-Reviews:** keine Webild-Treffer, nur andere Builder (10Web, Readdy, Buildy) [belegt als Negativbefund, Suche 06.12.2026]

### Inferences
- [Vermutung] **Gleichförmigkeit (Sameness):** Weil alle Seiten aus 61 Kits mit fester Sektionsfolge und einem kuratierten Pool von rund 178 aktiven Effekten entstehen, dürften Seiten derselben Branche sich stark ähneln. Bei `fixedFonts` sind auch Schriften fix, variabel sind vor allem Palette und Texte.
- [Vermutung] **Performance:** Schwere Effekte (WebGL, gepinnte Scroll-Szenen, Loader-„Gates“ von ca. 2,9 s, Videos) können Ladezeit und Core Web Vitals belasten. Die Felder `perf`/`mobileOk` zeigen, dass Webild das intern bewertet. Unabhängige Messungen habe ich nicht gefunden.
- [Vermutung] **Rechtliches/Originalität:** Kits „in the style of“ realer Marken- und Agentur-Websites (designjoy.co, graza.co, floema.com, bendingspoons.com, dennissnellenberg.com) sind nachgebaute Stile bekannter Award-Seiten. Daraus kann Kritik wegen Imitation entstehen. Öffentlich habe ich solche Kritik nicht gefunden.

### Gaps
- Keine unabhängigen Nutzer-Reviews (Reddit, Trustpilot, Product Hunt, G2) gefunden. Keine Lighthouse- oder Performance-Messungen veröffentlichter Webild-Seiten.
- X/Twitter-Inhalte von `@webild_io` nicht ausgewertet (kein Zugriff ohne Login).

---

## 6. Baut Webild auf einer anderen Plattform auf (White-Label von v0, Lovable, Framer, Webflow, Relume, Aura)?

### Takeaway
Es gibt **keine Anzeichen für ein White-Label**. Der CTO gibt an, Webild „from scratch“ gebaut zu haben, und die Infrastruktur ist eigen: Next.js auf Vercel, Clerk, eigene API, eigene Sandboxes. Fremde Bausteine stecken in der **Komponentenebene** (React Bits, Osmo) und in den **Stilvorlagen**, die ausdrücklich Framer-/Webflow-Templates und reale Award-Seiten nachbilden.

### Cited Findings
- „architected and built Webild completely from scratch“, eigene Sandboxes, Microservices, AI core, RAG [belegt] — [Contra](https://contra.com/p/cFegcOkb-webild-end-to-end-ai-website-builder-and-custom-sandboxes)
- Eigene Domains und Dienste: `api.webild.io`, `clerk.webild.io`, eigene Telemetrie [belegt, eigene Auswertung]
- Webild positioniert sich auf der Vergleichsseite **gegen** Durable, Wix, Squarespace, GoDaddy, Hostinger, Framer, Webflow, WordPress.com, Lovable, Base44 und Bolt.new [belegt] — [Compare](https://www.webild.io/compare)
- Bibliotheksquellen „react-bits“ (203) und „osmo“ (211) mit Lizenz „partnership“. Kits „in the style of the Launchfolio Framer template“, „makro.framer.we[bsite]“, „more-nutrition.webflow.io“ u. a. [belegt, eigene Auswertung webild-mcp-components.vercel.app]
- Der CTO-Tag „Framer“ auf Contra wird nicht erläutert [belegt] — [Contra](https://contra.com/p/cFegcOkb-webild-end-to-end-ai-website-builder-and-custom-sandboxes)

### Inferences
- [Vermutung] Der Tag „Framer“ bezieht sich eher auf Framer Motion (= `motion`, die häufigste Abhängigkeit) oder auf Framer-Templates als Stilvorlage als auf die Framer-Plattform. Für Framer-Hosting gibt es keinen Hinweis.
- [Vermutung] Den Wettbewerbsvorteil gegenüber Lovable/v0 schafft nicht ein besseres LLM, sondern die **kuratierte, maschinenlesbare Design-Bibliothek**: Kits mit Stil-Brief, Branchen-Fit, Textlängen-Slots und OKLCH-Farbregeln. Das LLM wählt aus und befüllt, statt Layouts frei zu erfinden.

### Gaps
- Kein Beleg zur Herkunft des LLM oder der Sandbox-Technik (eigene Container, E2B, Daytona o. ä.). Im Frontend-Bundle gab es keine Treffer zu bekannten Sandbox-Anbietern.
