# KI-Look vermeiden: Merkmale generischer KI-/Template-Landingpages (2025–2026), was Designer stattdessen tun, und wie „premium“ für Handwerk und Handwerker-Agenturen in Deutschland aussieht

Recherche am 06.12.2026, Quellen von 2024 bis 2026 (dazu eine ältere Grundlagenquelle von NN/g). Die meisten „AI-Slop“-Quellen sind Meinungs- oder Praxisbeiträge von Designern und Entwicklern. Gemessene Daten gibt es nur in einer Quelle (Adrian Krebs, Show-HN-Analyse).

## 1. Welche visuellen Muster gelten 2025–2026 als „AI slop“ bzw. v0/Lovable/Bolt/Tailwind-Standardlook?

### Takeaway
Es gibt inzwischen einen gemeinsamen, gut belegten Katalog: Inter (oder Space Grotesk, Geist, Instrument Serif), ein Verlauf von Indigo/Lila zu Blau, ein zentrierter Hero mit Pill-Badge über der H1, zwei Buttons, eine Logo-Leiste, drei identische Icon-Karten, eine Zahlenleiste, Glassmorphism oder Glow, ein Akzentwort in kursiver Serif, Eyebrows in Versalien oder Mono, nummerierte Schritte 01/02/03, `rounded-2xl` mit einheitlichem weichem Schatten und shadcn/ui-Komponenten ohne Anpassung. Wichtig: Wer die „erste Welle“ verbietet, landet oft bei einer „zweiten Welle“ von Klischees. Dazu zählen Creme-Hintergrund mit Serif und Terrakotta, Fast-Schwarz mit einem Neon-Akzent und Zeitungs-Layout mit Haarlinien. Auch diese Looks gelten inzwischen als KI-typisch.

### Cited Findings
**Anthropic (Primärquelle, 12.11.2025), „Improving frontend design through Skills“**
- Erklärt die Ursache als „distributional convergence“. Zitat: „During sampling, models predict tokens based on statistical patterns in training data. Safe design choices–those that work universally and offend no one–dominate web training data. Without direction, Claude samples from this high-probability center.“ — [Anthropic/Claude Blog](https://claude.com/blog/improving-frontend-design-through-skills)
- Liste der zu meidenden Dinge: „Overused font families (Inter, Roboto, Arial, system fonts)“, „Clichéd color schemes (particularly purple gradients on white backgrounds)“, „Predictable layouts and component patterns“, „Cookie-cutter design that lacks context-specific character“. — [Anthropic/Claude Blog](https://claude.com/blog/improving-frontend-design-through-skills)
- Typografie-Regel im Prompt: „Never use: Inter, Roboto, Open Sans, Lato, default system fonts.“ Dazu „Use extremes: 100/200 weight vs 800/900, not 400 vs 600“ und Größensprünge „3x+, not 1.5x“. Außerdem: „Pick one distinctive font, use it decisively.“ — [Anthropic/Claude Blog](https://claude.com/blog/improving-frontend-design-through-skills)
- Farbe: „Dominant colors with sharp accents outperform timid, evenly-distributed palettes.“ Bewegung: lieber „one well-orchestrated page load with staggered reveals“ als verstreute Mikroanimationen. Der Beitrag warnt auch, dass die Ausgaben trotzdem auf Ersatz-Defaults zusammenlaufen: „You still tend to converge on common choices (Space Grotesk, for example) across generations.“ — [Anthropic/Claude Blog](https://claude.com/blog/improving-frontend-design-through-skills)

**Anthropics überarbeiteter frontend-design-Skill (2026, Sekundärbericht, nicht selbst am Original geprüft)**
- Nennt drei neue KI-Klischees: (1) „a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta accent“, (2) „a near-black background with a single bright acid-green or vermilion accent“, (3) „a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns“. Leitlinien: „Spend your boldness in one place“, „take one real aesthetic risk you can justify“ und Chanels Rat, vor dem Gehen ein Accessoire abzulegen. — [DEV Community (kenimo49)](https://dev.to/kenimo49/anthropic-rewrote-frontend-design-skill-3-ai-design-cliches-named-with-hex-codes-22m4)
- Die Terrakotta-Farbe (#D97757) wird als Claudes eigener Markenakzent beschrieben. Der Look „Warm editorial“ zählt deshalb inzwischen selbst als KI-Tell. — [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/)

**Gemessene Daten: Adrian Krebs, „Scoring Show HN submissions for AI design patterns“ (20.04.2026)**
- Geprüfte Muster (deterministische DOM-/CSS-Checks per Playwright, ohne LLM-Urteil, ca. 5–10 % Fehlalarme): Inter als Standard (besonders bei zentrierten Hero-Headlines), die Fonts Space Grotesk, Instrument Serif und Geist, ein kursives Serif-Akzentwort in einem Inter-Hero, eine lila Palette, dauerhafter Dark Mode mit grauem Fließtext und Versal-Labels, schwacher Kontrast, flächige Verläufe, große farbige Glows oder Schatten, ein zentrierter Hero, ein Badge direkt über der H1, farbige Ränder oben oder links an Karten, identische Feature-Karten mit Icon oben, nummerierte Schritte 1-2-3, Zahlenleisten, Emoji-Icons in der Navigation, Überschriften in Versalien, shadcn/ui und Glassmorphism. — [adriankrebs.ch](https://adriankrebs.ch/blog/design-slop/)
- Ergebnis bei 1.590 Show-HN-Seiten: 22 % (347) zeigen 4 oder mehr Muster, 32 % zeigen 2–3, 46 % zeigen 0–1. Die Angaben zur Stichprobe sind im Beitrag selbst uneinheitlich (Methodik „~1400“, Ergebnis 1.590). — [adriankrebs.ch](https://adriankrebs.ch/blog/design-slop/)
- Sekundärberichte nennen 23,5 % mit unverändertem shadcn/ui und 28 % mit Verläufen. Diese Zahlen habe ich im Originalbeitrag nicht bestätigt gesehen. — [Websuche-Zusammenfassung, u. a. Gigazine](https://www.gigazine.net/gsc_news/en/20260423-design-slop)

**Designer- und Praxisbeiträge**
- Die „Stock-Seitenfolge“ gilt als Tell: „centred hero, pill badge, two buttons, logo row, three feature cards, pricing, CTA“. Weitere Tells: das „Card kit“ (alles `rounded-2xl` mit einem weichen Schatten, Karten in Karten), „Reflexive glass“ (`backdrop-blur` und Glow ohne Grund), „Motion on everything“ (gleiches Fade-up, Bounce, hochzählende Statistiken), erfundene Kennzahlen und die „Template chrome“: „tracked all-caps eyebrow over every heading, ‚A · B · C‘ meta strings, monospace small labels, and → on every link“. Ebenso ein farbig hervorgehobenes Akzentwort in der Headline, unnötige Labels über Inhalten und 01/02/03-Marker ohne echte Abfolge. — [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/)
- Weitere Tells: Inter in enger, moderner Gewichtung, ein Verlauf von Indigo zu Lila (zurückgeführt auf Tailwinds `indigo-500`-Default), die Reihe aus drei Karten, abgerundete Ecken mit weichem Schatten, ein dunkler Hero mit Verlauf, dünne austauschbare Linien-Icons, Headlines wie „Build faster. Ship smarter.“ und ein Verlaufs-Button „Get Started“. — [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- Ebenfalls genannt: Uniformität (gleiche Abstände, Radien und Kartenhöhen), Tokens wie „gradient-start“ als Zeichen, dass kein Farbsystem existiert, und eine farbige Linie am linken Rand von Panels. — [Kosta Canatselis (HEY World)](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c)
- Ursache laut Kommentatoren: Tailwinds offizielle Beispiele, shadcn/ui-Beispiele und Vercel-Templates bilden einen dichten Cluster in den Trainingsdaten. Ein Bericht vom Juli 2026 sieht dasselbe Muster auch bei Claude Design, weil es auf shadcn/Radix aufsetzt. — [Websuche-Zusammenfassung, u. a. Northeast Times](https://northeasttimes.com/2026/07/31/ai-design-tools-are-making-every-website-look-the-same/); [lavx news](https://news.lavx.hu/article/how-tailwind-became-the-tell-for-llm-generated-slop-apps)
- Gegenstimme auf HN: Die meisten Landingpages müssten keine kreativen Statements sein, gängige Muster senkten die kognitive Last, und Kritiker zeigten selten gute Gegenbeispiele. — [Websuche-Zusammenfassung HN-Diskussion](https://astro-hackernews-9po.pages.dev/stories/48496483)
- Wer nur Muster verbietet, bekommt laut einem Beitrag keine Originalität, sondern „the next most probable look for a page that is trying not to look generated“. — [Websuche-Zusammenfassung, prg.sh / 925 Studios](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)

### Inferences
- Für unser Produkt (Demo-Websites für Handwerk, Beauty und Gastro, per Claude generiert) liegt das Risiko auf beiden Ebenen. Erstens die SaaS-Erstwelle: Pill-Badge, drei Karten, Zahlenleiste, „Vertraut von“. Zweitens die Zweitwelle, die Claude selbst bevorzugt: Creme mit Serif und Terrakotta, Eyebrows in Versalien oder Mono, 01/02/03. Wer nur die Erstwelle bannt, landet sehr wahrscheinlich im Terrakotta-Editorial-Look.
- Einzelne Merkmale sind kein Problem (Krebs zählt Seiten mit 0–1 Mustern als „low“). Den KI-Eindruck erzeugt die Häufung. Eine sinnvolle QA-Regel wäre: höchstens ein Muster aus der Liste und nur, wenn es begründet ist.

### Gaps
- Den Originaltext des 2026 überarbeiteten Anthropic-Skills (GitHub) konnte ich nicht abrufen (404 am vermuteten Pfad). Die Zweitwelle-Klischees stammen aus zwei Sekundärquellen, die sich decken.
- Reddit-Threads (r/web_design) habe ich nicht direkt ausgewertet. Für die Muster Punktraster-Hintergrund und „Trusted by“-Logo-Leiste gibt es Belege nur über die „logo row“ in Capital and Compute, keine eigene Messung.
- Bei Krebs fehlen Prozentwerte für einzelne Muster. Ich habe nur die Gesamt-Tiers gefunden.

## 2. Copy-Tells: Gedankenstriche, „Nicht X, sondern Y“, Dreierketten, Buzzwords, Punkte hinter Überschriften, vage Behauptungen

### Takeaway
Gut belegt sind negative Parallelismen („nicht nur … sondern auch“, „Es ist nicht X, es ist Y“), die Dreierregel, aufgeblähte Bedeutung („Meilenstein“, „entscheidend“), Werbesprache, vage Zuschreibungen, gleichförmige Satzlängen und Floskeln wie „Build faster. Ship smarter.“. Der Gedankenstrich gilt als nachlassendes Signal, weil neuere Modelle ihn reduziert haben. Für „maßgeschneidert“ und „nahtlos“ habe ich keine Quelle gefunden, die sie ausdrücklich als KI-Marker nennt. Ihre Ablehnung ist trotzdem sinnvoll, weil sie zur belegten Kategorie der Werbefloskel gehören.

### Cited Findings
- Wikipedia-Leitfaden „Signs of AI writing“: negative Parallelismen („not only X but also Y“, „It's not …, it's …“), die Dreierregel, „undue significance“ („stands as“, „pivotal“, „marking a pivotal moment“), Werbesprache, vage Zuschreibungen („Experts argue“), formelhafte Abschnitte wie „Despite these challenges…“ und „copula avoidance“ („serves as“ statt „ist“). Dazu typische Wörter: „delve“, „tapestry“, „vibrant“, „testament“, „pivotal“, „underscore“. Der Leitfaden betont, dass ein einzelnes Wort wenig beweist, eine Häufung dagegen viel. Im Inhaltsverzeichnis steht „Overuse of em dashes (2022–September 2026)“ als historisches Merkmal. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Pangram, über eine Websuche: Menschen nutzen etwa 5 Gedankenstriche pro 10.000 Wörter, die meisten KI-Modellfamilien 7- bis 9-mal so viele (bezogen auf ältere Modelle). Neuere Modelle haben den Gedankenstrich laut einer Graphite-Growth-Analyse stark reduziert. — [Pangram (DE)](https://www.pangram.com/de/signs-of-ai-writing); [t3n](https://t3n.de/news/das-ende-des-gedankenstrichs-warum-sich-ki-modelle-in-texten-immer-noch-verraten-1766310/)
- Deutsche Tells laut Websuche: „Nicht nur …, sondern auch“-Konstruktionen, Buzzwords wie „revolutionieren“, „optimiert“ und „umfassend“, kaum schwankende Satzlängen und Floskeln ohne Inhalt. Beide Quellen warnen, dass einzelne Wörter keinen Beweis liefern. — [t3n](https://t3n.de/news/ki-texte-erkennen-floskeln-buzzwords-gedankenstriche-chatgpt-1745388/); [Mind-Verse](https://www.mind-verse.de/news/ki-texte-modelltypische-phrasen-erkennung-1f0d040c4728)
- Design-seitige Copy-Tells: „Elevate your workflow“ und „Get Started“. Die Lösung: „Name what the button does.“ Erfundene Kennzahlen („10,000% ROI“) sollen raus: „Delete any number you cannot source.“ — [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/)
- „Weightless headline copy“ wie „Build faster. Ship smarter.“: stattdessen sagen, für wen das Produkt ist und was es tut. — [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- „Rewrite every line in a real person's voice“ mit dem Test, ob die Gründerin das laut sagen würde. — [Kosta Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c)
- Speziell Handwerk: „Dynamisches Team“ überzeugt niemanden. Besser sind Konkretes wie ein Foto vom Aufmaß, ein Zitat vom langjährigen Gesellen oder eine klare Aussage zu den Arbeitszeiten. — [Kopf und Stift](https://kopfundstift.de/webdesign-fuer-handwerker/)

### Inferences
- Punkte hinter Überschriften, Zweiwort-Stakkato („Schnell. Sauber. Zuverlässig.“) und Dreierketten sind dasselbe Muster wie „Build faster. Ship smarter.“: Rhythmus statt Information. Für unsere Briefe und Demos passt das direkt zu CLAUDE.md-Regel 8 (§ 5 UWG, nur belegte Aussagen). Vage Werbefloskeln und erfundene Zahlen sind nicht nur KI-Tells, sondern auch rechtlich riskant.
- Eine mögliche Sperrliste für den Wahrheits- und Stil-Check: „nahtlos“, „maßgeschneidert“, „revolutionär“, „ganzheitlich“, „innovativ“, „Ihr Partner für …“, „Qualität, die überzeugt“, „mit Leidenschaft“, „Wir bringen … auf das nächste Level“, „nicht nur …, sondern auch“, „Es geht nicht um X, sondern um Y“. Dazu Dreierketten in Headlines, Punkt am Ende einer Überschrift und Gedankenstrich als Satzverbinder. Diese Liste ist **meine Ableitung** aus den belegten Kategorien, keine Quelle nennt sie wörtlich.

### Gaps
- Ich habe keine Quelle gefunden, die „nahtlos“ oder „maßgeschneidert“ ausdrücklich als deutsche KI-Marker nennt.
- „Punkt hinter Überschriften“ als KI-Tell ist in den abgerufenen Quellen nicht belegt.

## 3. Was machen eigenständige, von Menschen gestaltete Seiten stattdessen?

### Takeaway
Den Konsens der Quellen fasst eine Regel zusammen: Die Richtung muss aus dem Gegenstand kommen und nicht aus dem Werkzeug. Dazu gehören eine bewusst gewählte Schrift (oder Inter mit einer markanten Display-Schrift), eine kleine Palette mit benannten Rollen, eine echte Hierarchie statt Uniformität, ein einziges mutiges Element („spend your boldness in one place“), nur eine orchestrierte Animation, echte Fotos und konkrete, belegbare Sätze.

### Cited Findings
**Ersatz-Tabelle (zusammengestellt aus den Quellen)**

| KI-Look-Merkmal | Was ein guter Designer stattdessen tut | Quelle |
|---|---|---|
| Inter/Roboto/System-Font überall | Ein bis zwei Familien bewusst wählen und eine Typo-Skala festlegen, oder eine markante Display-Schrift mit ruhiger Body-Schrift kombinieren. „Change the font before you change anything else.“ | [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/); [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells) |
| Lila-blauer Verlauf, Verlaufstext | Eine Palette aus 4–6 benannten Farben mit klaren Rollen, ohne Verlaufstext. Farbe semantisch einsetzen statt dekorativ. Die Palette aus etwas Wahrem über das Produkt ableiten. | [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/); [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells) |
| Stock-Reihenfolge (zentrierter Hero, Badge, 2 Buttons, Logos, 3 Karten) | Mit „the most characteristic thing in the subject's world“ beginnen | [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/) |
| Drei identische Karten | Asymmetrie, ein anderer Rhythmus, Inhalte, die nicht ins Dreierraster passen | [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells) |
| `rounded-2xl` und ein Schatten für alles | Radius und Höhe nach Hierarchie variieren, Tabellarisches als Zeilen oder Tabelle. Das Hauptelement größer, näher und schwerer machen. | [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/); [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c) |
| Glassmorphism/Glow | Entfernen oder einmal einsetzen, wo Tiefe eine Bedeutung trägt | [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/) |
| Animation überall | Ein orchestrierter Moment, sonst nur Reaktion auf Nutzeraktionen | [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/); [Anthropic](https://claude.com/blog/improving-frontend-design-through-skills) |
| Erfundene Zahlenleiste | Jede Zahl ohne Quelle löschen | [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/) |
| „Get Started“ | Den Button nach dem benennen, was er tut | [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/) |
| Zögerliche, gleich verteilte Palette | „Dominant colors with sharp accents“ | [Anthropic](https://claude.com/blog/improving-frontend-design-through-skills) |
| Zu viele Effekte | „Spend your boldness in one place“ und ein Accessoire ablegen (Chanel) | [DEV/kenimo49 über Anthropic-Skill](https://dev.to/kenimo49/anthropic-rewrote-frontend-design-skill-3-ai-design-cliches-named-with-hex-codes-22m4) |

- Prozess-Empfehlung: Die Design-Richtung einmal in einer Datei festhalten, die Menschen und Agenten lesen, damit alle Seiten dieselben Tokens nutzen. Den Plan vor dem Coden gegen die Default-Liste prüfen. — [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/); [Websuche-Zusammenfassung](https://www.925studios.co/blog/ai-slop-design-tells)
- Audit-Fragen: Ist die Schrift gewählt oder Standard? Hat der Verlauf eine Bedeutung? Bricht das Layout das Drei-Karten-Muster? Sagt die Headline etwas, das nur dieses Produkt sagen kann? — [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- Uniformität bewusst brechen, leere, Lade- und Fehlerzustände gestalten, Fehlermeldungen in normaler Sprache schreiben. — [Kosta Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c)
- Glaubwürdigkeit entsteht laut NN/g durch Gestaltungsqualität („Typos, broken links, and other mistakes quickly degrade credibility“), offene Angaben (Preise nicht verstecken), vollständige, korrekte und aktuelle Inhalte (Fotos der echten Arbeit, nicht nur polierte Endergebnisse) und Verbindung zum restlichen Web: „people trust testimonials from external sites more than those listed on the website itself“. Grundlage ist eine Studie von 2016, die Faktoren gelten laut NN/g seit 1999 als stabil. — [NN/g, Trustworthiness in Web Design](https://www.nngroup.com/articles/trustworthy-design/)

### Inferences
- Für eine Handwerker-Demo heißt „the most characteristic thing in the subject's world“ konkret: das Werkstück, die Baustelle, der Meisterbrief, das Einsatzgebiet, die Telefonnummer. Typische Startup-Elemente wie Feature-Raster, Integrationen oder Kennzahlen gehören nicht dazu.
- Das „eine mutige Element“ kann für Handwerk eine große, echte Typo-Setzung des Firmennamens sein, eine Material-Textur (Holz, Fliese) als einzige Fläche oder ein vollflächiges Arbeitsfoto. Mehrere Effekte gleichzeitig sind es nicht.
- Unsere Inhaltsregeln (keine Fotos des Betriebs in Demos, keine Testimonials) stehen in Spannung zur Empfehlung „echte Fotos“. Die Demo muss Echtheit deshalb über konkrete Fakten aus der Lead-Recherche herstellen: Ort, Gewerk, Öffnungszeiten, Google-Bewertung als externer Beleg (NN/g: Externes schlägt Selbstlob), sofern zulässig.

### Gaps
- Für die Begriffe „editorial layout“ und „asymmetry“ als positive Gegenstrategie habe ich nur Meinungsquellen, keine Messungen.

## 4. Beispiele hochwertiger Websites für Handwerk und für kleine Agenturen, die Handwerker bedienen

### Takeaway
Echte Award-Belege gibt es nur wenige. Die Schreinerei Siegesmund hat 2024 eine Awwwards Honorable Mention bekommen (monochrom #1C1C1C/#F8F8F8, Prozess-Scroll, Galerie). Die Tischlerei Cambium ist im Webflow-Showcase gelistet. Bei MyHammers „Handwerkerseite des Jahres 2017“ gab es 19 Kategoriesieger, die heute aber veraltet sein dürften. Gemeinsame Merkmale der guten Beispiele: Zurückhaltung, große echte Werkfotos, Prozess sichtbar machen, wenig Farbe.

### Cited Findings
- **Schreinerei Siegesmund**, https://www.schreinerei-siegesmund.de/, Design Julian Fella: Awwwards Honorable Mention am 15.07.2024. Farben #1C1C1C und #F8F8F8, Tags Clean, Flat Design, Typography, Gallery. Elemente: Preloader, Seitenübergänge, Prozess-Scroll, Bildergalerie, Produktlisten- und Detailseiten, Kontakt-Modal. Positionierung „no machines, only by hand and with passion“. — [Awwwards](https://www.awwwards.com/sites/siegesmund)
- **Tischlerei Cambium**, https://tischlerei-cambium.webflow.io, Design Christoph Schmitt (chameleon-media): modern-minimalistisch, große authentische Werkfotos, Bereiche „Spaces“, „Projects“ und „About Us“, einladende Texte zu Präzision und persönlicher Beratung. — [Made in Webflow](https://webflow.com/made-in-webflow/website/tischlerei-cambium)
- **MyHammer „Handwerkerseite des Jahres 2017“**: Gesamtsieger war Malermeister Markus Knöpper (www.maler-knoepper.de). Die Jury lobte das stilvolle Design, die hochwertige Bildsprache, die gute Benutzerführung und die ausgewogene Seitenstruktur, mit Fokus auf „Vertrauen und Qualität“. Kategoriesieger u. a.: www.schreinermeisterei.de (Holz), www.stoeffges.de (Dach), www.waechter-sanitaer.de (SHK), www.elektrobau-coburg.de (Elektro), www.heideglas.de (Glas), www.ungerboeden.de (Boden), www.gartenbau-leufgen.de (Garten). — [Deutsche Handwerks Zeitung, 21.11.2017](https://www.deutsche-handwerks-zeitung.de/diese-19-handwerker-haben-die-besten-homepages-der-branche/150/3101/361630)
- **Kopf und Stift (Dresden)**, eine Agentur mit Handwerker-Fokus: WordPress zum Festpreis, Lieferzeit 1–4 Wochen, Karriereseiten. Ihre Grundsätze: Einsatzgebiet nennen, eine Seite pro Leistung, echte Projektfotos, sichtbare Bewertungen, Preisspanne statt „auf Anfrage“, Telefonnummer oben und antippbar, kurzes Formular, optional WhatsApp. Zitate: „Eine klar strukturierte Seite mit sichtbarer Telefonnummer schlägt jede aufwendige Animation.“ und „Vorher-Nachher-Bilder Ihrer Baustellen sind das stärkste Argument, das Sie haben.“ Die Design-Konzepte (Weber Haustechnik, Holzwerk Brandt dunkel, Dachbau Köhler, Elektro Stein) sind Entwürfe, keine Live-Seiten. — [Kopf und Stift, Webdesign für Handwerker](https://kopfundstift.de/webdesign-fuer-handwerker/); Referenzen: https://kopfundstift.de/referenzen/
- Laut einem Whitepaper des SHK-Handwerks haben 95 % der Handwerksbetriebe eine eigene Website. Die Frage ist also eher, ob sie Anfragen bringt. Agenturpreise für Handwerker-Websites liegen laut Ratgebern bei 1.500–15.000 €. Die Anbieterangaben habe ich nicht unabhängig geprüft. — [Websuche-Zusammenfassung, ZVSHK-Whitepaper](https://zvshk.de/fileadmin/zvshk.de/user_upload/Redaktion/PDF_Dokumente/OM_BW2_SF_Dok_Whitepaper_Online_Agentur_System_Suche.pdf); [alloq.digital](https://alloq.digital/de/blog/handwerker-website-erstellen/)
- Internationale Joinery-Beispiele aus Listen: David Barbour Joinery (Cotswolds, Made in Webflow) und Austin Joinery („clean, minimalist design“). Kunden wollen sehen, wie Möbel entstehen (Holzauswahl, Verbindungen, Oberflächen). — [Webflow Showcase](https://webflow.com/made-in-webflow/website/david-barbour-joinery); [Comrade Web](https://comradeweb.com/blog/carpentry-websites)

### Inferences
- Die „Premium“-Beispiele im Handwerk folgen einem Muster: monochrome oder sehr zurückhaltende Palette, Werkfoto als Hauptdarsteller, Prozess als Erzählung („so entsteht es“). SaaS-Elemente fehlen ganz. Das ist das Gegenteil der KI-Erstwelle, aber nah an der Zweitwelle „Editorial“. Den Unterschied macht das echte Material, also Fotos und konkrete Fakten.
- Siegesmund setzt auf Preloader und Seitenübergänge. Für eine Handwerker-Zielgruppe auf dem Handy (Kopf und Stift: Suche oft abends am Handy) sind solche Effekte eher Award-Ästhetik als Konversionshilfe.

### Gaps
- Siteinspire- und Land-book-Kategorien habe ich nicht direkt abgerufen. Die Suche lieferte dort keine Treffer.
- Ich habe keine Awwwards-SOTD-prämierte deutsche Handwerkerseite gefunden. Aktuelle (2024–2026) deutsche Wettbewerbe für Handwerker-Websites habe ich nicht gefunden. Der MyHammer-Wettbewerb ist von 2017, ob die Seiten heute noch so aussehen, habe ich nicht geprüft.
- Gezielt nach Websites deutscher Agenturen gesucht, die selbst „premium“ an Handwerker verkaufen, habe ich nur mit begrenztem Ergebnis (nur Kopf und Stift ausgewertet).

## 5. Wie verbindet eine Seite für Handwerker „premium wie Uber“ mit Vertrauen, einfacher Sprache und Telefon zuerst?

### Takeaway
Belegt ist: Vertrauen entsteht durch Fehlerfreiheit, offene Preise, vollständige und aktuelle Inhalte mit echten Arbeitsfotos sowie externe Belege wie Bewertungen. Für Handwerk kommen eine sichtbare, antippbare Telefonnummer und eine klare Struktur dazu, die laut Kopf und Stift „jede aufwendige Animation“ schlägt. „Premium“ heißt hier Zurückhaltung und Präzision, nicht Tech-Effekte.

### Cited Findings
- Versteckte Preise vertreiben Nutzer. Ein Proband brach nach 35 Sekunden ab: „I would definitely not use HomeCleanz because they don't state the rate here.“ — [NN/g](https://www.nngroup.com/articles/trustworthy-design/)
- Alle Probanden wollten vor einer Beauftragung Bewertungen lesen. Externen Testimonials wird mehr vertraut als solchen auf der eigenen Seite. — [NN/g](https://www.nngroup.com/articles/trustworthy-design/)
- Nutzer suchen oft abends am Handy. Telefonnummer oben und antippbar, Formular kurz, optional WhatsApp, Preisspanne statt „auf Anfrage“. — [Kopf und Stift](https://kopfundstift.de/webdesign-fuer-handwerker/)
- Konkrete, ehrliche Sätze statt Floskeln („Dynamisches Team“ überzeugt niemanden). — [Kopf und Stift](https://kopfundstift.de/webdesign-fuer-handwerker/)
- Die MyHammer-Jury lobte beim Gesamtsieger, dass die Seite Besucher sofort anspricht und den Fokus auf „Vertrauen und Qualität“ lenkt. — [Deutsche Handwerks Zeitung](https://www.deutsche-handwerks-zeitung.de/diese-19-handwerker-haben-die-besten-homepages-der-branche/150/3101/361630)
- Gegenargument aus HN: Gängige Muster senken die kognitive Last. Nicht jede Landingpage muss ein kreatives Statement sein. — [Websuche-Zusammenfassung HN](https://astro-hackernews-9po.pages.dev/stories/48496483)

### Inferences (Ableitung für unser Produkt, nicht direkt belegt)
- Das Uber-Gefühl ergibt sich aus wenigen, harten Entscheidungen: eine starke, ruhige Schrift in großen Größen und extremen Gewichten (vgl. Anthropic: „100/200 vs 800/900“, „3x+“), Schwarz-Weiß mit genau einem Akzent, viel Weißraum, eine klare Handlung pro Bildschirm. Das lässt sich ohne Startup-Codes umsetzen, also ohne Pill-Badges, Glow und Verlauf.
- Die Bodenhaftung für Handwerker: Telefonnummer als größtes interaktives Element auf dem Handy, Einsatzgebiet und Öffnungszeiten über der Falz, Preise offen (bei uns 597 € plus 19 bzw. 99 €/Monat laut CLAUDE.md-Stand), die externe Bewertung (Google-Sternezahl) als Beleg statt eigener Zahlenleiste, Sie-Ansprache, kurze Hauptsätze ohne Gedankenstrich-Konstruktionen.
- Für die Agentur-Seite (unser Angebot an Handwerker) gilt dieselbe Logik. Das stärkste „premium und ehrlich“-Signal ist die Demo der eigenen Seite des Betriebs, nicht eine Agentur-Selbstdarstellung mit Logo-Leiste und erfundenen Kennzahlen. Das deckt sich mit NN/g (echte Arbeit zeigen) und mit § 5 UWG (keine unbelegten Zahlen).

### Gaps
- Ich habe keine belastbare Quelle zu Ubers Designsystem (Base) oder zu dessen Übertragung auf lokale Dienstleister gefunden oder abgerufen.
- Es fehlen Studien speziell zur deutschen Handwerker-Zielgruppe (etwa A/B-Tests Telefon-Button gegen Formular). Kopf und Stift ist eine Agentur-Selbstaussage ohne Daten.
