# High-End-Interaktion und Animation in einer statischen HTML-Seite (ohne Drittanbieter-Requests, DSGVO-konform, performant, barrierearm) – Stand Dezember 2026

Kontext: Demo „Backstube Kornfeld“ = eine index.html mit Inline-CSS + Vanilla-JS, selbst gehostete WOFF2 (Young Serif, Familjen Grotesk), kein CDN, kein Consent-Banner. Hausregeln: eine orchestrierte Hero-Sequenz ≤ 900 ms, sonst Bewegung nur als Feedback (Hover, Fokus, Overlay), kein Fade-in pro Sektion, kein Parallax, kein WebGL/3D, `prefers-reduced-motion` respektieren, LCP < 2,5 s auf Mittelklasse-Handys.

Legende: [belegt] = in dieser Recherche mit Quelle geprüft; [Vermutung] = Erfahrungswissen/Schluss, nicht in dieser Sitzung belegt.

## Frage 1: Native CSS/JS-Techniken und Browser-Support (Baseline-Status, Ende 2026)

### Takeaway
Fast alles, was „Premium-Feel“ ausmacht, ist Ende 2026 nativ und Baseline: Scroll-driven Animations (seit Firefox 159, Okt. 2026 Baseline Newly available), Same-Document View Transitions (Baseline seit Okt. 2025), `@starting-style` und Popover (Baseline 2024), Anchor Positioning (Baseline seit Firefox 147, Jan. 2026) und `::details-content` (alle drei Engines). **Nicht** Baseline: `interpolate-size`/`calc-size()` (nur Chromium; Firefox und Safari bis heute ohne Support) und Cross-Document View Transitions (Firefox nur teilweise) – beide also nur als Progressive Enhancement mit sauberem Sofort-Sprung als Fallback.

### Cited Findings
**Scroll-driven Animations (`animation-timeline: scroll()/view()`)**
- [belegt] „With support in Chrome, Safari, and now Firefox 159, scroll-driven animations are Baseline Newly available.“ Versionen: Chrome/Edge 115, Safari 26, Firefox 159. — [web.dev: New to the web platform in October 2026](https://web.dev/blog/web-platform-10-2026)
- [belegt] Firefox 159 schaltet die Funktion standardmäßig frei (Release laut InfoQ am 27.10.2026); vorher seit Firefox 111 hinter einem Pref. — [InfoQ: Firefox 159 scroll animations](https://infoq.com/news/2026/12/firefox-159-scroll-animations); [Mozilla Intent to Ship](https://groups.google.com/a/mozilla.org/g/dev-platform/c/uLZPrpA5Ic0)
- [belegt] Hinweis: Die caniuse-Tabelle zeigte zum Recherchezeitpunkt teils noch ältere Firefox-Versionen als „nicht unterstützt“ (veraltet gegenüber web.dev Okt. 2026). — [caniuse: Scroll-driven animations](https://caniuse.com/wf-scroll-driven-animations)
- [belegt] Es existiert zusätzlich ein neueres Feature „Scroll-triggered animations“ (Chrome), das separat geführt wird und nicht Baseline ist. — [Chrome for Developers: scroll-triggered animations](https://developer.chrome.com/blog/scroll-triggered-animations); [caniuse: Scroll-triggered animations](https://caniuse.com/wf-scroll-triggered-animations)

**View Transitions API**
- [belegt] Same-Document View Transitions (`document.startViewTransition()`) sind seit 16.10.2025 Baseline Newly available. — [web.dev: Same-document view transitions are now Baseline Newly available](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)
- [belegt] Cross-Document View Transitions (`@view-transition { navigation: auto; }`): caniuse führt Firefox 144–150 als „Partial support“, Firefox 143 „disabled by default“; der web-features-explorer führt Firefox weiterhin als nicht unterstützt (Bug 1860854). Also nicht Baseline. — [caniuse: View Transitions (cross-document)](https://caniuse.com/cross-document-view-transitions); [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/cross-document-view-transitions); [Chrome-Doku Cross-Document VT](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document)
- [belegt] Firefox 147 brachte u. a. „view transition types“. — [web.dev: New to the web platform in December 2025](https://web.dev/blog/web-platform-12-2025)

**`@starting-style` und Popover**
- [belegt] `@starting-style` ist laut MDN „Baseline 2024“ – „Since August 2024, this feature works across the latest devices and browser versions“; Firefox 129 machte es Baseline. `transition-behavior: allow-discrete` in Safari ab 17.4. — [MDN @starting-style](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style); [web.dev: Now in Baseline: animating entry effects](https://web.dev/blog/baseline-entry-animations)
- [belegt] Popover-API ist seit April 2024 Baseline Newly available (Firefox 125, Safari 17). — [web.dev: Now in Baseline: animating entry effects](https://web.dev/blog/baseline-entry-animations)

**Anchor Positioning**
- [belegt] Chrome ab 125, Safari 26 (Sept. 2025), Firefox 147 (Januar 2026) unflagged → Baseline Newly available. web.dev: Firefox 147 „includes CSS anchor positioning, view transition types, and the Navigation API“. — [web.dev Dezember 2025](https://web.dev/blog/web-platform-12-2025); [caniuse: CSS Anchor Positioning](https://caniuse.com/css-anchor-positioning); Releasedatum 13.01.2026 nur aus Drittquelle: [refontelearning](https://www.refontelearning.com/blog/css-anchor-positioning-reaches-baseline)

**Akkordeon/`<details>`: `interpolate-size`, `calc-size()`, `::details-content`**
- [belegt] `interpolate-size` / `calc-size()`: Chrome/Edge ab 129, Chrome Android ab 158, Samsung Internet 28; **Firefox (bis 164) und Safari (bis 27.3, inkl. TP, iOS bis 27.2) nicht unterstützt**; globale Nutzung ca. 74 %. — [caniuse: interpolate-size](https://caniuse.com/wf-interpolate-size); [MDN interpolate-size](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size)
- [belegt] Chrome-Doku: Kombination `interpolate-size: allow-keywords` + `::details-content` ergibt Animation in beide Richtungen; „Browsers that do not support them will perform an instant jump to the target size.“ — [Chrome for Developers: Animate to height: auto](https://developer.chrome.com/docs/css-ui/animate-to-height-auto)
- [belegt] `::details-content`: Chrome ab 131, Firefox ab 143, Safari/iOS ab 18.4; globale Nutzung ca. 90 %. — [caniuse: ::details-content](https://caniuse.com/wf-details-content)

**`text-wrap: balance / pretty`**
- [belegt] Safari 26.0 hat `text-wrap: pretty` (bzw. `text-wrap-style: pretty`) eingeführt. — [WebKit: Features in Safari 26.0](https://webkit.org/?p=17333); [Safari 26 Release Notes](https://developer.apple.com/documentation/safari-release-notes/safari-26-release-notes.md)
- [belegt] Firefox-Support für `pretty` in caniuse-Schnappschüssen bis ~Version 155/157 nicht vorhanden, Baseline-Status „von Firefox blockiert“ – Quellenlage widersprüchlich (eine web.dev-Notiz nennt Firefox 159, unbestätigt). — [caniuse: text-wrap: pretty](https://caniuse.com/wf-text-wrap-pretty); [web-features: one missing engine](https://web-platform-dx.github.io/web-features-explorer/one-missing-engine)

**Sonstiges**
- [belegt] Ebenfalls Baseline Newly available im Okt. 2026: CSS typed arithmetic (Firefox 158, Chrome 140, Safari 26). — [web.dev Oktober 2026](https://web.dev/blog/web-platform-10-2026)

### Inferences
- [Vermutung] Für die Bäckerei-Demo sinnvollster nativer Werkzeugkasten (alles ohne Library):
  1. **Hero-Sequenz** per CSS-Keyframes mit gestaffeltem `animation-delay` (Headline-Zeilen, Badge, CTA), Gesamtdauer ≤ 900 ms, nur `transform`/`opacity`/`clip-path`. Wichtig: das LCP-Element (Headline oder Hero-Bild) nicht mit `opacity:0` starten lassen, sondern z. B. per `clip-path`/`translate` einblenden, sonst verzögert sich die LCP-Messung.
  2. **Menü/Overlay** per Popover-API + `@starting-style` + `transition-behavior: allow-discrete` (Ein- und Ausblenden inkl. `display`/`overlay`), Fokusverwaltung und Esc-Schließen gratis.
  3. **Speisekarten-/FAQ-Akkordeon** mit `<details name="…">` (exklusives Akkordeon), `::details-content` + `interpolate-size: allow-keywords` als Enhancement; Firefox/Safari springen sofort auf – akzeptabler Fallback.
  4. **Tooltips/Allergen-Hinweise** per Anchor Positioning + Popover (`popover="hint"`-Status nicht geprüft).
  5. **Scroll-driven** nur für eine Feedback-Funktion, z. B. Lesefortschritt oder kompakter werdender Sticky-Header (`animation-timeline: scroll()`), **nicht** für Section-Fade-ins (Hausregel). Hinter `@supports (animation-timeline: scroll())` und `@media (prefers-reduced-motion: no-preference)`.
  6. **Same-Document View Transition** für Filter der Speisekarte (z. B. „Brot / Kuchen / Snacks“) – gerahmt in `if (document.startViewTransition && !reduce)`.
  7. `text-wrap: balance` für Headlines, `pretty` für Fließtext (Firefox ignoriert es folgenlos).
- [Vermutung] Cross-Document View Transitions sind für eine Ein-Seiten-Demo irrelevant (keine Navigation zwischen Dokumenten).
- [Vermutung, nicht in dieser Sitzung geprüft] `linear()`-Easing (für Feder/Bounce ohne JS), Container Queries (Size), `content-visibility: auto`, `scrollbar-gutter: stable` und die Web Animations API (`element.animate()`) gelten nach Erfahrungswissen seit 2023–2024 als Baseline Newly available bzw. Widely available; `content-visibility` wurde erst mit Safari 18 vollständig.

### Gaps
- Exakter Baseline-Status (mit Datum) für `linear()`, Container Queries, `content-visibility`, `scrollbar-gutter`, Web Animations API wurde in dieser Sitzung nicht gegen MDN/web-features geprüft (Tool-Budget). Vor Einsatz kurz unter https://web-platform-dx.github.io/web-features-explorer/ nachsehen.
- Offizieller Baseline-Status von `::details-content` (Support-Daten liegen vor, Label nicht abgerufen).
- Firefox-Support `text-wrap: pretty` widersprüchlich.
- Releasedatum Firefox 147 nur aus einer Drittquelle.

## Frage 2: Selbst hostbare Libraries (GSAP, Lenis, Motion) – Lizenz, Größe, DSGVO

### Takeaway
GSAP ist seit 30.04.2025 inklusive aller früheren Bonus-Plugins (SplitText, ScrollTrigger, MorphSVG …) unter der „Standard ‚No Charge‘ License“ kostenlos auch für kommerzielle Kundenseiten nutzbar; Ausnahme sind no-code-Animationsbaukästen, die mit Webflow konkurrieren. Motion (motion.dev) bietet ein Mini-`animate()` von ca. 2,3–3,2 kB. Lenis respektiert seit 1.3.26 `prefers-reduced-motion` standardmäßig, Smooth-Scroll bleibt aber ein Barrierefreiheits-Risiko. Für eine ≤ 900-ms-Hero-Sequenz plus Feedback-Animationen ist keine Library nötig.

### Cited Findings
- [belegt] GSAP-Lizenz: „Commercial usage is covered under the standard license.“ Erfasst sind alle Produkte: Core, ScrollTrigger, ScrollSmoother, ScrollToPlugin, DrawSVG, MorphSVG, MotionPath, Flip, Draggable, Inertia, Observer, SplitText, ScrambleText, TextPlugin, Physics2D, PhysicsProps, GSDevTools. Prohibited Uses: Werkzeuge, mit denen Nutzer ohne Code visuelle Animationen bauen und die ein Konkurrenzprodukt zu Webflows Animation-Builder fördern. Proprietäre Hinweise/Branding dürfen nicht entfernt werden; Webflow kann bei Verstoß kündigen. KI-generierter GSAP-Code ist keine verbotene Nutzung. Effective date 30.04.2025, zuletzt geändert 30.05.2025. Self-Hosting wird nicht ausdrücklich erwähnt, „Permitted Uses“ umfasst aber die Nutzung „on any website, web application, or digital interface“. — [GSAP Standard License](https://gsap.com/community/standard-license/)
- [belegt] Webflow-Ankündigung „GSAP becomes free“: Erweiterung der Standardlizenz auf kommerzielle Nutzung ohne Kosten; ausdrückliche Einschränkung für visuelle No-Code-Animationstools, die mit Webflow konkurrieren könnten. — [Webflow Blog](https://webflow.com/blog/gsap-becomes-free)
- [belegt, aber evtl. veraltet] Die alte GreenSock-Lizenzseite nannte für Seiten, die von mehreren Nutzern Gebühren verlangen, eine kostenpflichtige „Business“-Mitgliedschaft – dies stammt aus der Zeit vor der Webflow-Lizenz (2025) und steht im Widerspruch zur aktuellen FAQ. — [greensock.com/licensing](https://GreenSock.com/licensing); aktuell maßgeblich: [gsap.com/community/standard-license](https://gsap.com/community/standard-license/)
- [belegt] Größen (laut motion.dev-Vergleich): Motion Mini-`animate()` ca. 2,6 kB, Hybrid-`animate()` ca. 18 kB, GSAP-Core ca. 23,5 kB; auf der Seite „GSAP vs Motion“: Mindest-Bundle GSAP 27,29 kB vs. Motion 3,12 kB (Komprimierung nicht spezifiziert). Migrationsguide: Mini-animate „just 3.2kb“. Achtung: Herstellerangaben des Konkurrenten. — [motion.dev: GSAP vs Motion](https://motion.dev/docs/gsap-vs-motion); [motion.dev: Feature comparison](https://motion.dev/docs/feature-comparison); [motion.dev: Migrate from GSAP](https://motion.dev/docs/migrate-from-gsap-to-motion)
- [belegt] Drittquelle: GSAP 3.12.5 Core ohne Plugins ≈ 11,2 kB gzip im Bundle. — [dev.to (Erfahrungsbericht)](https://dev.to/johalputt/we-ditched-framer-motion-11-for-gsap-312-cut-animation-bundle-size-by-40-afb) – widerspricht den ~23–27 kB von motion.dev, vermutlich minified vs. gzip.
- [belegt] Lenis: Option `respectReducedMotion` (Standard `true`) seit 1.3.26 – bei reduzierter Bewegung wird Smoothing deaktiviert und `scrollTo()` springt direkt; ältere Doku empfahl, Lenis bei `prefers-reduced-motion` gar nicht zu instanziieren. — [Lenis README](https://raw.githubusercontent.com/darkroomengineering/lenis/main/README.md); [jsDelivr Lenis 1.3.27 README](https://cdn.jsdelivr.net/npm/lenis@1.3.27/README.md)
- [belegt] Smooth-Scrolling kann Reisekrankheits-ähnliche Beschwerden auslösen (Docsify-PR); Webflow: WCAG sage zu Smooth-Scrolling nichts direkt, Bewegungs-Unverträglichkeit sei dennoch zentral; Webflow lässt seine Smooth-Scroll-Einstellung die Nutzerpräferenz respektieren. — [Docsify PR #1921](https://www.Github.com/docsifyjs/docsify/pull/1921); [Webflow Help: Check system motion settings](https://help.webflow.com/hc/en-us/articles/33961403269907); [Webflow Update](https://webflow.com/updates/smooth-scroll-setting-will-soon-respect-user-preferences)
- [belegt] Firefox deaktiviert natives Smooth-Scrolling, wenn die Systemeinstellung „Bewegung reduzieren“ aktiv ist. — [Bugzilla 1753565](https://bugzilla.mozilla.org/show_bug.cgi?id=1753565)

### Inferences
- [Vermutung] DSGVO: Selbst gehostete Libraries erzeugen keine Übermittlung an Dritte (kein Request an CDN) – die Datenschutzproblematik entsteht nur durch Fremd-Requests (vgl. Google-Fonts-Urteil, Frage 4). Lizenzseitig ist bei GSAP der Copyright-Header in der Datei zu belassen.
- [Vermutung] Für die Kornfeld-Demo: **keine Library**. Begründung: Hero-Sequenz + Popover/Details/Hover lassen sich nativ lösen; GSAP (~25 kB min, ≈ 10+ kB gzip) bzw. SplitText bringt nur Vorteile bei komplexen Timelines. Falls doch JS-Timeline gewünscht: WAAPI (`element.animate()`) mit `Promise.all(anim.finished)` reicht; Motion-Mini wäre die schlankste Library-Option.
- [Vermutung] Lenis widerspricht der Hausregel (Scroll ist kein Feedback) und bringt Main-Thread-Scrolling; für eine Bäckerei ohne Editorial-Anspruch klar nicht empfehlenswert. Native `scroll-behavior: smooth` nur innerhalb `@media (prefers-reduced-motion: no-preference)` für Anker-Sprünge.
- [Vermutung] Split-Text-Headlines lassen sich ohne SplitText bauen: Headline serverseitig/statisch in `<span>` je Zeile/Wort zerlegen, mit `aria-label` am Container bzw. Original-Text für Screenreader und `aria-hidden` an den Fragmenten – sonst lesen Screenreader Wort-für-Wort-Fragmente.

### Gaps
- Exakte aktuelle gzip-Größen (GSAP 3.13+/3.15, SplitText, Lenis, Motion 12) nicht neutral (bundlephobia) verifiziert.
- Ob die GSAP-Lizenz bei Weitergabe des Codes an Endkunden (Kundenseite gehört dem Betrieb) Besonderheiten hat: nicht ausdrücklich geregelt; nach Wortlaut „any website“ abgedeckt.
- Keine unabhängige Accessibility-Prüfung von Lenis gefunden.

## Frage 3: Welche „Premium“-Mikrointeraktionen sind durch UX-Forschung gedeckt – was ist Gimmick?

### Takeaway
NN/g sieht Animation vor allem als dezentes Feedback bei Mikrointeraktionen, nicht als Unterhaltung; Dauer meist 100–500 ms, Feedback ca. 100 ms, Modals 200–300 ms, Exit schneller als Entry. Daraus folgt: Press-States, Menü-/Overlay-Übergänge, Akkordeon-Höhe, Hover-Vorschauen, Sticky-CTA, Live-Status („Jetzt geöffnet“) sind wertvoll; Magnetic Buttons, Endlos-Marquee, Number-Ticker und Wort-für-Wort-Reveals sind überwiegend dekorativ und rechtlich/barrierefrei heikel.

### Cited Findings
- [belegt] NN/g: Bewegung ist meist als subtiles Feedback für Mikrointeraktionen angemessen, nicht um „delight“ zu erzeugen oder zu unterhalten; kurze Animation hilft, Feedback zu bemerken. — [NN/g: The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-purpose-ux/)
- [belegt] NN/g Dauer: meist 100–500 ms je nach Komplexität und Weg; einfache Rückmeldung (Checkbox/Toggle) ca. 100 ms; Modal öffnen 200–300 ms; häufiger auftretende Animationen kürzer und subtiler; Animationen sind häufiger zu lang als zu kurz; Exit schneller als Entry (z. B. 300 ms rein, 200–250 ms raus). — [NN/g: Executing UX Animations: Duration and Motion Characteristics](https://nngroup.com/articles/animation-duration)
- [belegt] Sekundärquellen nennen bis ca. 800 ms für komplexe Animationen. — [Colorado DCS Motion & Interaction](https://dcs.colorado.gov/ids/digital-guidelines/design-tokens/motion-interaction); [Fronteers: Micro animations](https://www.fronteers.nl/en/blog/2024/12/microanimations)
- [belegt] WCAG 2.2.2 nennt Scrollen ohne essenziellen Zweck und ohne Pause-Mechanismus als Fehler (F16) – betrifft Marquee/Ticker direkt (Details Frage 5). — [W3C Understanding 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- [belegt] WCAG 2.3.3 nennt nicht-essenzielles Parallax als Beispiel für abschaltbare Bewegung. — [W3C Understanding 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

### Inferences
Bewertung je Technik (alles [Vermutung], abgeleitet aus NN/g-Prinzip „Feedback statt Unterhaltung“ + Hausregeln):

| Technik | Einordnung | Begründung / Umsetzung |
|---|---|---|
| Press-States (`:active` scale 0.97–0.98, 80–120 ms) | wertvoll | Direktes Feedback, NN/g ~100 ms |
| Fokus-Ring mit sanfter Einblendung (`:focus-visible`) | wertvoll | Feedback + Barrierefreiheit |
| Menü/Overlay-Übergang (Popover + `@starting-style`, 200–300 ms rein, ~200 ms raus) | wertvoll | NN/g Modal-Werte |
| Akkordeon-Höhe (`::details-content`) | wertvoll | Zustandswechsel nachvollziehbar |
| Sticky-CTA („Vorbestellen“/„Anrufen“) mobil | wertvoll | Konversion, muss Inhalt nicht verdecken (WCAG 2.4.11 Focus Not Obscured beachten) |
| Live-Status („Jetzt geöffnet – bis 18 Uhr“) mit dezentem Punkt | wertvoll, wenn wahr | Muss aus echten Öffnungszeiten clientseitig berechnet werden; Puls-Animation nur ≤ 5 s oder statisch (WCAG 2.2.2); bei Demo „Beispiel“ kennzeichnen (UWG-Regel des Projekts) |
| Hover-Bildvorschau in Speisekarten-Liste | bedingt | Nur Desktop/Hover-fähig (`@media (hover:hover)`), Bilder lazy, Inhalt auch ohne Hover erreichbar (WCAG 1.4.13) |
| Image-Mask-Reveal im Hero (`clip-path inset`) | bedingt | Nur als Teil der einen Hero-Sequenz; ersetzt Fade |
| Split-Text-Headline-Reveal | bedingt | Nur Hero, zeilenweise statt buchstabenweise, ≤ 600 ms, Screenreader-Text erhalten |
| Magnetic Buttons | Gimmick | Kein Informationsgewinn, Pointer-only, bewegt Ziel unter dem Cursor |
| Number-Ticker („1.250 Brote/Tag“) | Gimmick + Risiko | Zählt bis zu Zahl, die für Demo erfunden wäre → verstößt gegen Projektregel „nur belegte Zahlen“ (§ 5 UWG) |
| Endlos-Marquee | Gimmick + WCAG-Risiko | Braucht Pause-Button (2.2.2), lenkt ab |
| Fade-in jeder Sektion / Parallax | ausgeschlossen | Hausregel; Parallax ist WCAG-Beispiel |

### Gaps
- Material-Motion- und Apple-HIG-Dauerwerte nicht in dieser Sitzung abgerufen (bekannt sind u. a. Material-3-Token „short/medium/long“, nicht geprüft).
- Keine kontrollierte Studie gefunden, die Magnetic Buttons, Marquees oder Number-Ticker hinsichtlich Konversion bewertet; Einordnung als Gimmick ist Expertenschluss.

## Frage 4: Deutsche Rechtslage – damit die Seite keinen Consent-Banner braucht

### Takeaway
Das LG München I (Urt. v. 20.01.2022, Az. 3 O 17493/20) hat die dynamische Einbindung von Google Fonts ohne Einwilligung als rechtswidrig eingestuft (100 € Schadensersatz + Unterlassung); lokal gehostete Fonts gelten als unbedenklich. Nach § 25 TDDDG ist jeder Zugriff auf das Endgerät (Cookies, localStorage) einwilligungspflichtig, außer er ist für den vom Nutzer ausdrücklich gewünschten Dienst unbedingt erforderlich; Reichweitenmessung ist laut BayLDA grundsätzlich nie „technisch unbedingt erforderlich“. Eine Seite ohne Drittanbieter-Requests und ohne Endgerätezugriff braucht daher keinen Banner.

### Cited Findings
- [belegt] LG München I, 20.01.2022, 3 O 17493/20: dynamische Einbindung von Google Fonts ohne Einwilligung rechtswidrig; 100 € immaterieller Schadensersatz; Unterlassungsanspruch bejaht. — [IHK: LG München Google Fonts](https://www.ihk.de/bergische/recht-und-steuern/wettbewerbsrecht/google-fonts-5646176); [ra-plutte.de](https://www.ra-plutte.de/lg-muenchen-dynamische-einbindung-google-web-fonts-ist-dsgvo/); [dr-datenschutz.de](https://www.dr-datenschutz.de/schadensersatz-urteil-google-fonts-und-die-dsgvo/)
- [belegt] Bei lokaler Einbindung werden keine Daten an Google gesendet; das Urteil wird als Bestätigung gelesen, Fonts lokal zu laden. — [Uni Regensburg](https://www.uni-regensburg.de/wirtschaftswissenschaften/fakultaet/profil/aktuelles/news/04-04-2022_dynamische-einbindung-von-google-fonts-ohne-einwilligung-verstoesst-gegen-dsgvo); [IT-Recht Kanzlei](https://www.it-recht-kanzlei.de/lg-muenchen-I-webfonts-einwilligung-schadensersatz.html)
- [belegt] Folge: Abmahnwelle wegen Google Fonts. — [e-recht24: Google-Fonts-Scanner](https://e-recht24.de/google-fonts-scanner); Wissenschaftlicher Dienst Bundestag: [WD 10-038/22](https://www.bundestag.de/resource/blob/944580/WD-10-038-22-pdf.pdf)
- [belegt] § 25 TDDDG (vormals TTDSG): Speicherung/Zugriff auf Endgerät nur mit Einwilligung; Ausnahme Abs. 2, wenn unbedingt erforderlich, damit der Anbieter einen vom Nutzer ausdrücklich gewünschten Dienst bereitstellen kann. — [gesetze-im-internet.de § 25](https://www.gesetze-im-internet.de/ttdsg/__25.html); [buzer.de § 25 TDDDG](https://www.buzer.de/25_TDDDG.htm); [e-recht24: TDDDG](https://www.e-recht24.de/datenschutz/12834-tdddg.html)
- [belegt] BayLDA: Reichweitenmessung ist grundsätzlich nie technisch unbedingt erforderlich. — [BayLDA OH TTDSG Telemedien](https://www.datenschutz-Bayern.de/datenschutzreform2018/OH_TTDSG_Telemedien.pdf)
- [belegt] Beispiele für Ausnahmen (Warenkorb, Session, Sprachauswahl, Speicherung von Nutzereingaben) – Kanzleianalyse zur DSK-Auswertung. — [CMS: TTDSG – Aufsichtsbehörden konkretisieren Anforderungen](https://cms.law/de/deu/legal-updates/TTDSG-Aufsichtsbehoerden-konkretisieren-Anforderungen-an-Telemedienanbieter)
- [belegt] Aktuelle Aufsichtsposition: DSK „Orientierungshilfe Digitale Dienste“ (Nachfolger der OH Telemedien 2021). — [DSK OH Digitale Dienste (PDF)](https://datenschutzkonferenz-online.de/media/oh/OH_Digitale_Dienste.pdf); [DSK OH Telemedien 2021 v1.1](https://datenschutzkonferenz-online.de/media/oh/20221130_OH_Telemedien_2021_Version_1_1.pdf)

### Inferences
- [Vermutung] § 25 TDDDG ist technikneutral – localStorage/sessionStorage fallen genauso darunter wie Cookies. Praktische Konsequenz für die Demo: **gar nicht** ins Endgerät schreiben (auch kein „Banner geschlossen“-Flag, keine Theme-Wahl), oder nur, wenn der Nutzer die Funktion ausdrücklich auslöst (z. B. „Dunkelmodus merken“-Schalter) – das wäre vertretbar unter Abs. 2, aber unnötig.
- [Vermutung] Messung ohne Banner nur serverseitig ohne Endgerätezugriff (z. B. eigene `/q/[token]`-Scan-Events, wie im Projekt bereits gelöst; keine vollständige IP). Ein JS-Beacon ohne Speicherung liest u. U. Endgeräteinfos (Bildschirmgröße etc.) → bleibt laut Projekt-Doku „Rechtsprüfung § 25 TDDDG offen“ (CLAUDE.md, Phase 6a).
- [Vermutung] Karten: Google Maps/OSM-Tiles nur per Zwei-Klick-Lösung (statisches, selbst gehostetes Kartenbild + Button „Karte laden – dabei werden Daten an … übertragen“) oder einfach Adresse + Link „Route planen“ (Link-Klick = Navigation, kein Embed). Ohne Klick kein Drittanbieter-Request.
- [Vermutung] Auch keine Drittanbieter-Requests über Bilder (Unsplash-Hotlinks), Icons (Font Awesome CDN), `wa.me`-Vorschau o. Ä. – alles inline/selbst gehostet. `wa.me`-Links sind reine Links und lösen erst beim Klick einen Request aus.
- [Vermutung] Datenschutzerklärung trotzdem nötig (Server-Logs beim eigenen Hoster/Netlify = Auftragsverarbeiter).

### Gaps
- Keine Primärquelle/Behördenaussage gefunden, die localStorage ausdrücklich nennt; DSK-OH Digitale Dienste nicht im Volltext gelesen.
- Konkretes Urteil zu Zwei-Klick-Lösungen für Karten nicht recherchiert.

## Frage 5: Performance- und Barrierefreiheits-Grenzen (INP, CLS, WCAG 2.3.3, 2.2.2)

### Takeaway
WCAG 2.2.2 (Level A, Pflicht für BFSG/EN 301 549-Niveau) verlangt für automatisch startende, > 5 s laufende, parallel zu anderem Inhalt gezeigte Bewegung (Marquee, Auto-Slider, pulsierender Status) einen Pause/Stop/Hide-Mechanismus. WCAG 2.3.3 (AAA) verlangt, dass durch Interaktion ausgelöste Bewegungsanimationen abschaltbar sind – Standardtechnik C39 `prefers-reduced-motion`. Farb- und Opazitätswechsel zählen nicht als „motion animation“ (Blur seit Erratum schon). Für INP/CLS: nur `transform`/`opacity` animieren, kein Layout-Shift durch Animationen.

### Cited Findings
- [belegt] 2.2.2 Pause, Stop, Hide (Level A): Für Bewegung, die (1) automatisch startet, (2) länger als 5 s dauert und (3) parallel zu anderem Inhalt gezeigt wird, muss es einen Mechanismus zum Pausieren/Stoppen/Ausblenden geben. „Automatisch“ umfasst auch Start durch Hover, Fokus oder In-den-Viewport-Scrollen. Ausnahme: essenziell. Fehler F16: scrollender Inhalt ohne Pause, wenn Bewegung nicht essenziell. Ein Preloader, der allein auf der Seite steht, ist nicht „parallel“. — [W3C Understanding 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- [belegt] 2.3.3 Animation from Interactions (Level AAA): „Motion animation triggered by interaction can be disabled, unless the animation is essential“. Definition „motion animation“: „addition of steps between conditions to create the illusion of movement or to give a sense of a smooth transition“; ausgenommen Farbe und Opazität ohne Änderung von Größe/Form/Position; Blur laut Erratum nicht mehr ausgenommen. Technik C39 (`prefers-reduced-motion`). Beispiel: nicht-essenzielles Parallax mit seitenweitem Abschalter. — [W3C Understanding 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- [belegt] `prefers-reduced-motion` als Grundmechanik („Sometimes less movement is more“). — [web.dev: prefers-reduced-motion](https://web.dev/prefers-reduced-motion/)
- [belegt] Fallback-Verhalten nicht unterstützter Größen-Interpolation = sofortiger Sprung (also kein Layout-Bruch). — [Chrome for Developers: Animate to height: auto](https://developer.chrome.com/docs/css-ui/animate-to-height-auto)

### Inferences
- [Vermutung] Muster für die Demo:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important;
      transition-duration: .01ms !important; scroll-behavior: auto !important; }
    ::view-transition-group(*) { animation: none !important; }
  }
  ```
  Besser noch „motion-safe first“: Animationen nur innerhalb `@media (prefers-reduced-motion: no-preference)` definieren; bei `reduce` Opazitäts-Crossfades statt Bewegung erlaubt (2.3.3 nimmt Opazität aus).
- [Vermutung] CLS: Animationen über `transform`/`opacity`/`clip-path` verursachen keine Layout-Shifts; `height`-Animation (`interpolate-size`) verschiebt Folgeinhalt, ist aber nutzerausgelöst (CLS ignoriert Shifts innerhalb von 500 ms nach Eingabe). Hero-Elemente mit festen Abmessungen/`aspect-ratio`, Fonts mit `font-display: swap` + `size-adjust`/Fallback-Metriken oder `optional`, Preload der Hero-Schrift (WOFF2-Subset).
- [Vermutung] INP: Hover/Klick-Feedback rein in CSS halten; JS-Handler kurz, keine Layout-Reads in Schleifen; `startViewTransition` erst nach DOM-Update. View Transitions blockieren während des Snapshots Interaktion – kurz halten (≤ 300 ms).
- [Vermutung] LCP: Hero-Sequenz darf das LCP-Element nicht auf `opacity: 0` starten bzw. nicht verzögern; Bild als `<img fetchpriority="high">` mit festen Maßen, AVIF/WebP, inline Critical-CSS (bereits gegeben).
- [Vermutung] `content-visibility: auto` + `contain-intrinsic-size` für lange Speisekarten-Sektionen unterhalb des Folds reduziert Rendering-Kosten, kann aber Ankerlinks/Find-in-Page beeinflussen – testen.
- [Vermutung] Live-Status-Punkt: Puls max. 3 Iterationen (< 5 s) oder statisch, dann ist 2.2.2 erfüllt ohne Pause-Button.

### Gaps
- web.dev-Primärquellen zu INP-Schwellen (≤ 200 ms „gut“), CLS (≤ 0,1) und „non-composited animations“ in dieser Sitzung nicht abgerufen (Tool-Budget); Werte sind Erfahrungswissen.
- Keine Messwerte für die Kornfeld-Demo selbst erhoben (Lighthouse/WebPageTest nicht ausgeführt).
- WCAG 2.4.11 (Focus Not Obscured) bei Sticky-CTA und 1.4.13 (Content on Hover) nicht per Primärquelle nachgelesen.
