# Animation, Performance und automatische Qualitätsprüfung für SeitenWerk-Demoseiten (statisches HTML/CSS/Vanilla-JS auf Netlify)

Stand der Recherche: 07.12.2026. Alle Fakten mit Quelle; nicht in dieser Sitzung geprüfte Angaben sind ausdrücklich markiert.

## 1. Animations-Technik 2025–2026: GSAP, Motion, Lenis, CSS Scroll-Driven Animations, View Transitions

### Takeaway
Für statische Handwerker-Seiten sollte die Grundlage **reines CSS** sein: Scroll-Driven Animations sind seit Firefox 159 (27.10.2026) in allen Kern-Browsern vorhanden (Baseline „newly available“), dazu `@supports` als Fallback. **GSAP (jetzt komplett kostenlos inkl. SplitText, ca. 27 kB gzip Kern)** nur für einzelne Effekte, die CSS nicht kann (Sticky-Storytelling mit Pin, Text-Split-Reveals). **Motion mini (ca. 2,5–3,3 kB)** ist die schlanke Alternative für einfache JS-Animationen. **Lenis** (Smooth Scroll) eher weglassen. **Cross-Document View Transitions** nur als Zusatz, weil Firefox sie bisher nur teilweise unterstützt.

### Cited Findings
**GSAP – Lizenz und Größe**
- Webflow hat GSAP „100 % kostenlos“ gemacht. Das gilt für alle, auch für Nicht-Webflow-Kunden, und schließt die früher kostenpflichtigen Club-Plugins ein (SplitText, MorphSVG usw.) — [Webflow Blog: GSAP becomes free](https://webflow.com/blog/gsap-becomes-free); [Webflow Updates](https://webflow.com/updates/gsap-becomes-free)
- Die „Standard No Charge“-Lizenz deckt ganz GSAP inklusive früherer Members-Only-Plugins ab und erlaubt die kommerzielle Nutzung ohne Gebühr. Gültig ist sie seit 30.04.2025. Es ist eine Webflow-Lizenz, Webflow kann die Bedingungen also ändern — [GSAP Standard License](https://gsap.com/community/standard-license/); [Lizenzkopie Wind River](https://open.windriver.com/info/uni-license-list/licenses/gsap-standard-no-charge-2025.html)
- Einschränkung laut Forenbeitrag (Lesart eines Nutzers, keine offizielle Aussage): Für No-Code-Werkzeuge, mit denen Nutzer visuelle Animationen bauen und die mit Webflow konkurrieren könnten, ist eine schriftliche Erlaubnis von Webflow nötig — [Webflow Discourse](https://discourse.webflow.com/t/webflow-makes-gsap-100-free/319967). Für SeitenWerk, das fertige Kundenseiten ausliefert, scheint das nicht zu greifen. Den Lizenztext sollte man trotzdem einmal selbst lesen.
- Alles kommt aus dem öffentlichen npm-Paket `gsap` (`npm install gsap`) — [GSAP README](https://raw.githubusercontent.com/greensock/GSAP/master/README.md); [GSAP 3.13 Release](https://gsap.com/blog/3-13/)
- SplitText wurde neu geschrieben. Ziel war die halbe Dateigröße und Unterstützung für Screenreader, die freie Version hat Breaking Changes — [Webflow: SplitText rewrite](https://webflow.com/blog/gsap-splittext-rewrite)
- Größe des GSAP-Kerns v3.15.1: **26,8 kB minified+gzip** (69 kB minified) — [Bundlephobia gsap](https://bundlephobia.com/package/gsap). Für ScrollTrigger und SplitText einzeln habe ich keine verlässlichen kB-Angaben gefunden (siehe Gaps).
- `gsap.matchMedia()` (ab v3.11) kann nach `prefers-reduced-motion` verzweigen. Ändert der Nutzer die Einstellung, setzt GSAP alle Animationen und ScrollTriggers aus dieser Funktion automatisch zurück — [GSAP Docs matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia/); [GSAP Accessibility](https://www.gsap.com/resources/a11y/)
- Empfohlenes Muster für reduzierte Bewegung: kein `pin` und kein `scrub`, nur einblenden; Inhalte im CSS-Grundzustand sichtbar lassen, damit nichts dauerhaft auf `opacity: 0` bleibt — [OpenReplay: Accessible animations with GSAP](https://blog.openreplay.com/accessible-animations-gsap/)

**Motion (motion.dev)**
- `animate()` gibt es in zwei Größen. **mini** nutzt ausschließlich die Web Animations API (hardwarebeschleunigt). **hybrid** kann zusätzlich Sequenzen, Motion Values und unabhängige Transforms. Die offiziellen Seiten nennen leicht unterschiedliche Zahlen: mini 3,2 kB / hybrid 22 kB ([motion.dev animate](https://motion.dev/dom/animate)), mini 3,3 kB / hybrid 23 kB ([React reduce bundle size](https://motion.dev/docs/react-reduce-bundle-size)), mini 2,5 kB / hybrid 18 kB ([Upgrade guide](https://motion.dev/docs/upgrade-guide)).
- Laut Motion ist die eigene `scroll`-Funktion etwa 75 % so groß wie das GSAP-Gegenstück, und `splitText` setzt `aria-label` anders als GSAP. Das sind Herstelleraussagen — [Motion: Migrate from GSAP](https://motion.dev/docs/migrate-from-gsap-to-motion); [Feature comparison](https://motion.dev/docs/feature-comparison)

**Lenis (Smooth Scroll)**
- MIT-Lizenz, „ein paar KB“, keine Abhängigkeiten, läuft auf nativem Scroll. `position: sticky` und Anker sollen deshalb funktionieren. CDN-Einbindung über `lenis@1.3.30` von unpkg — [Lenis GitHub](https://github.com/darkroomengineering/lenis)
- Standardmäßig `respectReducedMotion: true`: Bei reduzierter Bewegung wird nicht geglättet (lerp = 1), Anker springen sofort — [Lenis GitHub](https://github.com/darkroomengineering/lenis)
- Bekannte Grenzen: kein CSS scroll-snap, in Safari höchstens 60 fps (30 fps im Stromsparmodus), funktioniert nicht über iframes (z. B. Karten-Embeds), `position: fixed` kann in Safari auf älteren Macs ohne M1 hinterherhängen, Anker blockiert ohne `anchors: true` — [Lenis GitHub](https://github.com/darkroomengineering/lenis)
- GSAP-Kopplung: `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t*1000))`, `gsap.ticker.lagSmoothing(0)` — [Lenis GitHub](https://github.com/darkroomengineering/lenis)

**CSS Scroll-Driven Animations**
- Firefox 159 (27.10.2026) hat CSS Scroll-Driven Animations standardmäßig eingeschaltet. Am selben Tag hat MDN `animation-timeline`, `scroll()` und `view()` auf „Baseline newly available“ gesetzt. Chrome/Edge unterstützen es seit 115 (Juli 2023), Safari seit 26 (September 2025) — [InfoQ, 04.12.2026](https://infoq.com/news/2026/12/firefox-159-scroll-animations). Einschränkung: nur diese eine Sekundärquelle, MDN und die Firefox-Release-Notes habe ich nicht direkt geprüft.
- Praxis-Hinweise aus derselben Quelle: mit `@supports (animation-timeline: scroll())` absichern. Firefox braucht eine `animation-duration` ungleich null. `animation-timeline` muss **nach** der `animation`-Kurzschreibweise stehen — [InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations)
- Vorher lag die Funktion in Firefox seit v111 hinter dem Flag `layout.css.scroll-driven-animations.enabled` — [Mozilla Connect](https://connect.mozilla.org/t5/ideas/implement-css-scroll-driven-animations-animation-timeline/idi-p/116931)

**View Transitions (zwischen Seiten, für mehrseitige Websites)**
- Beide Seiten müssen per `@view-transition { navigation: auto; }` einwilligen, und es gilt nur für Navigation auf derselben Origin. Chrome unterstützt es ab 126 — [Chrome for Developers: Cross-document view transitions](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document)
- Firefox laut caniuse: ab 144 nur teilweise (143 standardmäßig deaktiviert). Zu Safari widersprechen sich die Snapshots: 18.2 für das Kernfeature, 26.2 möglicherweise nur für die Events `pageswap`/`pagereveal` — [caniuse: cross-document view transitions](https://caniuse.com/cross-document-view-transitions)

### Inferences
- **Empfohlene Staffelung für SeitenWerk (Claude-generiert, statisch):**
  1. **Stufe 0 (immer):** CSS-Transitions, `@keyframes`, `animation-timeline: view()` für Einblendungen und leichte Parallaxe, alles in `@supports` und `@media (prefers-reduced-motion: no-preference)` gekapselt. 0 kB JS. Ältere Browser sehen statischen Inhalt, das ist ein brauchbarer Fallback.
  2. **Stufe 1 (optional, kleines JS):** Motion mini (~3 kB) oder ein eigener `IntersectionObserver` für Zähler oder Klassen-Toggles.
  3. **Stufe 2 (nur Premium-Template):** GSAP + ScrollTrigger (+ SplitText) für **ein** Sticky-Storytelling-Element, per `defer` geladen und mit `gsap.matchMedia()` für reduzierte Bewegung. Budget ca. 40–50 kB gzip für das Animations-JS (Kern 26,8 kB plus Plugins, Plugin-Größen nicht belegt).
- **Lenis** bringt bei Handwerker-Seiten wenig, birgt aber Risiken (iframes von Google Maps, Anker, Safari-fps, wirkt auf manche Nutzer „schwammig“). Empfehlung: nicht einsetzen.
- View Transitions sind reines Progressive Enhancement: kostet nichts, wo nicht unterstützt passiert nichts. Für mehrseitige Kundenseiten (Start/Leistungen/Kontakt) eine CSS-Zeile mit Crossfade.
- Weil Claude die Seiten generiert, sollten die Animationen als **feste, geprüfte Template-Bausteine** vorliegen (Klassen wie `.reveal`, `.parallax-soft`). Claude sollte keinen eigenen Animationscode schreiben. Das verringert QA-Fehler und Layout-Shifts.

### Gaps
- Aktuelle gzip-Größen von ScrollTrigger und SplitText (GSAP 3.13+) habe ich nicht gefunden. Vor der Festlegung des Budgets mit Bundlephobia oder `npm pack` + gzip selbst messen.
- Die Firefox-159-Angabe stammt nur aus InfoQ. Vor dem Produktivgebrauch MDN `animation-timeline` und https://caniuse.com/css-scroll-timeline prüfen.
- Was genau Firefox bei Cross-Document View Transitions fehlt, und die eindeutige Safari-Version: nicht geklärt.

## 2. Muster, die hochwertig wirken, ohne verspielt zu sein (Kosten und reduzierte Bewegung)

### Takeaway
Gut geeignet: dezente Hero-Einblendung (nur transform/opacity), leichte Bildparallaxe per CSS `view()`, **ein** Sticky-Storytelling-Abschnitt, Vorher/Nachher-Slider (für Handwerk besonders passend). Laufband und Zähler sparsam und für Barrierefreiheit abgesichert. Grundregel: Inhalt ist ohne JS und ohne Animation sichtbar, und `prefers-reduced-motion` schaltet Bewegung ab.

### Cited Findings
- Für reduzierte Bewegung `gsap.matchMedia()` mit den Zweigen `(prefers-reduced-motion: reduce)` und `(prefers-reduced-motion: no-preference)` nutzen. Im reduzierten Zweig kein pin und kein scrub, nur Einblendung — [GSAP a11y](https://www.gsap.com/resources/a11y/); [OpenReplay](https://blog.openreplay.com/accessible-animations-gsap/)
- Animierte Inhalte sollen im CSS-Grundzustand lesbar sein. Ohne Animation darf nichts unsichtbar bleiben — [OpenReplay](https://blog.openreplay.com/accessible-animations-gsap/)
- Motion mini läuft komplett über WAAPI und ist damit hardwarebeschleunigt (Compositor) — [motion.dev animate](https://motion.dev/dom/animate)
- Scroll-Driven-Effekte in `@media (prefers-reduced-motion: reduce)` absichern — [InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations)
- Lenis schaltet die Glättung bei reduzierter Bewegung von selbst ab — [Lenis](https://github.com/darkroomengineering/lenis)
- Der neue SplitText soll Screenreader unterstützen (Ziel des Rewrites) — [Webflow SplitText rewrite](https://webflow.com/blog/gsap-splittext-rewrite). Muster für Split-Text-Animationen: [web.dev animated words](https://web.dev/patterns/animation/animated-words)

### Inferences
- **Hero-Einblendung:** Das LCP-Element (Hero-Bild oder H1) **nicht** mit `opacity: 0` starten lassen, sonst verschiebt sich LCP. Nur Nebenelemente (Untertitel, CTA) staffeln, höchstens ca. 600 ms. Kosten bei CSS-only: keine.
- **Parallaxe leicht:** `animation-timeline: view()` mit `translateY` von höchstens ca. 10–15 % auf dem Bild. Nie `background-attachment: fixed` (Repaints, auf iOS kaputt). Kosten: keine, läuft auf dem Compositor.
- **Sticky-Storytelling:** CSS `position: sticky` plus `view()`-Timeline reicht meist. GSAP-Pin nur bei echten Sequenzen. Auf Mobilgeräten unter ca. 768 px vereinfachen (`gsap.matchMedia` mit Breakpoint).
- **Vorher/Nachher-Slider:** Für Handwerk (Bad, Maler, Dach, Garten) das stärkste Verkaufsmuster. Vanilla mit `<input type="range">` + `clip-path` ist tastaturbedienbar und hat ein Label, unter 1 kB JS. Wichtig für SeitenWerk: Laut CLAUDE.md dürfen Demos **keine Fotos des Betriebs** und keine erfundenen Fakten enthalten. Der Slider funktioniert in Demos also nur mit klar gekennzeichneten Beispielbildern oder erst nach dem Onboarding mit Kundenfotos.
- **Zähler („20 Jahre Erfahrung“):** Nach § 5 UWG und der Regel „nur belegte Aussagen“ in der Demo **meiden**, weil keine belegten Zahlen vorliegen. Nach dem Onboarding nur mit Kundenangaben. Endwert im HTML stehen lassen und nur visuell hochzählen, sonst lesen Screenreader „0“.
- **Laufband (Leistungen, Einsatzorte):** Nach WCAG 2.2.2 (Pause, Stop, Hide) braucht Bewegung, die länger als 5 s dauert, einen Pause-Mechanismus. Pause-Button anbieten oder bei `prefers-reduced-motion` statisch anzeigen. Als WCAG-Wissen zu verstehen, in dieser Sitzung nicht nachgeschlagen: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
- Nur `transform`/`opacity` animieren, keine Layout-Eigenschaften (top, height, width). So bleiben CLS und INP stabil.

### Gaps
- Keine Messdaten gefunden, wie sehr einzelne Muster die Conversion bei Handwerkerseiten beeinflussen. Ob etwas „hochwertig“ wirkt, ist hier eine Einschätzung, kein Befund.

## 3. Performance-Budgets, Bildformate, Schriften, Netlify-Funktionen

### Takeaway
Ziel: Core Web Vitals im grünen Bereich (LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 beim 75. Perzentil) und Lighthouse Performance ≥ 0,9 auf Mobil. Für die Kontrolle ein Gesamtbudget um 500 kB, davon JS unter 50 kB gzip. Bilder über die **Netlify Image CDN** (`/.netlify/images`), die AVIF/WebP automatisch nach `Accept` ausliefert.

### Cited Findings
- Grenzwerte für „gut“: **LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1**, gemessen am 75. Perzentil, getrennt nach Mobil und Desktop. Eine Seite besteht nur, wenn alle drei erfüllt sind — [web.dev Web Vitals](https://web.dev/articles/vitals)
- INP: gut ≤ 200 ms, verbesserungswürdig > 200 bis 500 ms, schlecht > 500 ms. INP hat FID abgelöst und misst alle Klicks, Taps und Tastatureingaben — [web.dev INP](https://web.dev/articles/inp)
- „Schlecht“-Grenzen für LCP (> 4 s) und CLS (> 0,25) stehen auf https://web.dev/articles/lcp und https://web.dev/articles/cls. Diese Seiten habe ich in dieser Sitzung nicht abgerufen, die Werte stammen aus Vorwissen.
- Netlify Image CDN: `/.netlify/images?url=/bild.jpg&w=800&h=600&fit=cover&fm=avif&q=75`. Parameter `w`, `h`, `fit` (contain/cover/fill), `position`, `fm` (avif, jpg, png, webp, gif, blurhash), `q` (1–100, Standard 75) — [Netlify Docs Image CDN](https://docs.netlify.com/build/image-cdn/overview/)
- Ohne `fm` entscheidet der `Accept`-Header (WebP, wenn akzeptiert, sonst AVIF, sonst Original). Jede Transformation wird am Edge gecacht, atomare Deploys werden berücksichtigt. Remote-Bilder müssen in `netlify.toml` unter `[images] remote_images = [...]` freigegeben werden. Kurze URLs gehen per Redirect (`/img/* /.netlify/images?url=/:splat&w=800 200`) — [Netlify Docs Image CDN](https://docs.netlify.com/build/image-cdn/overview/)
- Preise und Kontingente der Image CDN stehen nicht auf der Doku-Seite — [Netlify Docs Image CDN](https://docs.netlify.com/build/image-cdn/overview/)
- Lighthouse CI kann Ressourcen-Budgets erzwingen, z. B. `resource-summary:document:size` (Bytes) und `resource-summary:font:count` — [Lighthouse CI configuration](https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md)

### Inferences
- **Vorgeschlagenes Budget pro Seite (Mobil, komprimiert übertragen):** HTML ≤ 30 kB; CSS ≤ 40 kB (kompiliertes Tailwind ist meist 10–25 kB); JS ≤ 50 kB gesamt (CSS-only-Templates ≤ 10 kB); Schriften höchstens 2 Dateien, WOFF2, zusammen ≤ 100 kB; Hero-Bild ≤ 150 kB (AVIF); Bilder gesamt above-the-fold ≤ 250 kB; Seite gesamt ≤ 500 kB; höchstens ca. 25 Requests. Das sind Erfahrungswerte, keine Normwerte; im Lighthouse-CI-Assert umsetzen.
- **Hero-Bild:** `<img fetchpriority="high">` ohne `loading="lazy"`, mit `width`/`height` (gegen CLS) und `srcset` über Netlify-CDN-Breiten (z. B. 480/800/1200/1600 w). Alle weiteren Bilder mit `loading="lazy" decoding="async"`.
- **Schriften:** selbst hosten (nicht Google Fonts, auch wegen DSGVO-Urteilen in Deutschland), WOFF2 mit Untermenge Latin, `font-display: swap`, die eine Hero-Schrift per `<link rel="preload" as="font" crossorigin>` vorladen, Fallback über `size-adjust` angleichen.
- **Caching auf Netlify:** Assets mit Hash im Namen unter `[[headers]] for="/assets/*"` mit `Cache-Control: public, max-age=31536000, immutable` ausliefern, HTML auf Netlify-Standard lassen (revalidieren). Dazu habe ich die Netlify-Doku zu Headers in dieser Sitzung nicht abgerufen.
- Animations-JS immer `defer` oder `type="module"`, nie im `<head>` blockierend. GSAP-Init erst nach `DOMContentLoaded`, damit INP stabil bleibt.

### Gaps
- Netlify-Preise und Kontingente für die Image CDN (Credits-Modell) nicht ermittelt.
- Netlify-Doku zu `_headers`/Cache-Control und Asset-Optimierung in dieser Sitzung nicht geprüft.

## 4. Automatische QA-Pipeline nach jeder Claude-Generierung

### Takeaway
Ein Node-Skript im Worker kann nach dem Build der Demo-Seite der Reihe nach laufen lassen: (1) HTML-Validierung, (2) Link-Prüfung, (3) **Lighthouse CI** gegen `staticDistDir` (Mobil + Desktop, 3–5 Läufe, Asserts), (4) **axe-core** über Playwright mit den Tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`, optional pa11y-ci mit den Runnern axe + htmlcs, (5) **Playwright-Screenshots** in 390×844 und 1440×900, einmal mit `reducedMotion: 'reduce'`. Harte Grenzen: 0 axe-Verstöße der Stufe serious/critical, Performance ≥ 0,9, Accessibility ≥ 0,95–1,0, SEO ≥ 0,9.

### Cited Findings
- Lighthouse-CI-Konfiguration (`lighthouserc.json`): `collect.staticDistDir: "./dist"`, `numberOfRuns: 5`, `settings.preset: "desktop"` (Standard ist Mobil-Emulation), `assert.preset: "lighthouse:recommended"` oder `lighthouse:no-pwa`, eigene Asserts wie `"categories:performance": ["warn", {"minScore": 0.9}]`, Budgets `resource-summary:*` in **Bytes** (bei `budget.json` in kB), Upload `filesystem` mit `outputDir` oder `temporary-public-storage` (öffentlich, wird nach einigen Tagen gelöscht) — [Lighthouse CI configuration.md](https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md)
- `staticDistDir` nicht nutzen, wenn URLs auf einen anderen Server als localhost zeigen — [Lighthouse CI configuration.md](https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md)
- axe-core-Tags: `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`. Tags schließen sich nicht ein, es müssen alle Stufen einzeln angegeben werden. Welche Regeln WCAG 2.2 umfasst, zeigt `axe.getRules(['wcag22aa'])` — [axe-core API.md](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md)
- pa11y-ci: Konfiguration in `.pa11yci`/`.pa11yci.json`, `defaults.runners: ["axe","htmlcs"]`, `threshold` (Standard 0, bei Fehlern Exitcode 2), `concurrency` (Standard 1), `--sitemap` mit `--sitemap-find/--sitemap-replace/--sitemap-exclude`, lokale Dateipfade als URLs möglich. Zu WCAG 2.2 sagt das README nichts — [pa11y-ci GitHub](https://github.com/pa11y/pa11y-ci)
- Nach ZDH ist für die technische Umsetzung EN 301 549 maßgeblich, die auf WCAG verweist. Der kostenlose **BIK BITV-Test** wird empfohlen, Overlay-Tools werden ausdrücklich nicht empfohlen — [ZDH Praxis Recht: Barrierefreiheit von Webseiten](https://www.zdh.de/ueber-uns/fachbereich-organisation-und-recht/praxis-recht-/-leitfaeden/praxis-recht-barrierefreiheit-von-webseiten/)

### Inferences
- **Skizze für ein Skript** (`packages/core` oder Worker-Job `demo.qa`, Ergebnis als JSON in `demos.qa_report`):
  ```
  1. html-validate dist/**/*.html            (oder vnu.jar; Fehler = blockierend)
  2. linkinator dist --recurse --skip "^(?!file:)"   (kaputte interne Links/Anker = blockierend; extern nur Warnung)
  3. npx @lhci/cli autorun --config=lighthouserc.mobile.json  && ... desktop.json
     Asserts: performance ≥0.90 (error), accessibility ≥0.95 (error; Ziel 1.0), seo ≥0.90 (error*),
              best-practices ≥0.90 (warn), largest-contentful-paint ≤2500, cumulative-layout-shift ≤0.1,
              total-blocking-time ≤200, resource-summary:script:size ≤51200, resource-summary:total:size ≤512000
  4. Playwright + @axe-core/playwright: new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'])
     -> 0 violations impact serious/critical (error), moderate/minor (warn)
  5. Playwright Screenshots: Projekte 'mobile' (390x844, isMobile) und 'desktop' (1440x900);
     zusätzlich page.emulateMedia({reducedMotion:'reduce'}) -> prüfen, dass Hero/H1 sichtbar (opacity 1)
     und kein horizontaler Overflow (document.scrollingElement.scrollWidth <= innerWidth)
  6. Fakten-Check: keine Zahlen/Testimonials (bestehender Wahrheits-Check)
  ```
  *Sonderfall SEO: Demos sind absichtlich `noindex` (CLAUDE.md 5.2). Lighthouse wertet das als SEO-Fehler (`is-crawlable`). In der Demo-QA deshalb `is-crawlable` auf `off` setzen oder SEO erst für die Live-Version (ohne noindex) prüfen.
- Lighthouse-Werte schwanken. Deshalb 3–5 Läufe mit Median (LHCI nimmt bei mehreren Läufen standardmäßig den Median); für die automatische Freigabe bei Performance besser `warn` als `error` bei Grenzfällen zwischen 0,85 und 0,9.
- Visuelle Regression (`expect(page).toHaveScreenshot()`, siehe https://playwright.dev/docs/test-snapshots, in dieser Sitzung nicht abgerufen) ist für Templates sinnvoll (Referenzbilder pro Template × Palette). Bei jeder neu generierten Demo gibt es keinen Ausgangsstand. Dort reichen Screenshots für die Review-Queue (passt zu Modul 5.3) und eine Overflow-Prüfung.
- Animationen vor Screenshots/axe stilllegen: `reducedMotion: 'reduce'` und `animations: 'disabled'` in Playwright, sonst prüft axe Elemente mitten in der Einblendung (falsche Kontrastfehler bei opacity < 1).
- Automatische Tests ersetzen keine manuelle Prüfung (Tastaturbedienung, Fokusreihenfolge, Alt-Text-Qualität). Für Kundenseiten mit BFSG-Bezug zusätzlich eine Stichprobe mit dem BIK BITV-Test.
- Die PageSpeed Insights API (Felddaten aus CrUX) hilft bei neuen Demo-Seiten nicht, weil es keinen Traffic gibt. Für Live-Kundenseiten ist sie erst nach Wochen mit Traffic sinnvoll. Für die QA direkt nach der Generierung also nur Labordaten (LHCI).

### Gaps
- Wie viel Prozent der WCAG-Probleme axe-core automatisch findet: in der API-Doku nicht angegeben, nicht belegt.
- PageSpeed-Insights-API-Endpunkt, Kontingente und API-Key-Pflicht habe ich nicht abgerufen (Doku: https://developers.google.com/speed/docs/insights/v5/get-started).
- html-validate, vnu und linkinator: in dieser Sitzung nicht nachgeschlagen, CLI-Optionen vor der Nutzung prüfen.
- Ob axe-core die WCAG-2.2-Regel 2.5.8 (Target Size) abdeckt, ist nicht bestätigt (mit `axe.getRules(['wcag22aa'])` prüfen).

## 5. BFSG (seit 28.06.2025): Gilt es für Websites kleiner Handwerks- und Dienstleistungsbetriebe? Folgen für unser Angebot

### Takeaway
Für die typischen SeitenWerk-Kunden gilt das BFSG **meist nicht**, und zwar aus zwei voneinander unabhängigen Gründen: (a) **Kleinstunternehmen** (unter 10 Beschäftigte **und** Jahresumsatz oder Bilanzsumme höchstens 2 Mio. €), die Dienstleistungen anbieten, sind ausgenommen; (b) reine **Präsentationsseiten mit Kontaktformular** sind laut ZDH keine „Dienstleistung im elektronischen Geschäftsverkehr“. Anders ist es bei **Online-Terminbuchung oder Bestellung für Verbraucher**, wenn der Betrieb **kein** Kleinstunternehmen ist. Für unser Angebot heißt das: Barrierefreiheit (WCAG 2.2 AA) als Qualitätsstandard einbauen, aber **keine** Zusage „BFSG-konform“ oder „rechtssicher“ machen.

### Cited Findings
- Das BFSG erfasst „Dienstleistungen im elektronischen Geschäftsverkehr“, die auf einen Verbrauchervertrag zielen (B2C). Firmenwebsites von Handwerksbetrieben sind grundsätzlich betroffen, **wenn** sie solche Angebote enthalten (Online-Shop, Online-Buchung). Buchung mit Bezahlung ist erfasst; bei Buchung ohne Online-Zahlung „spricht einiges dafür“, dass das BFSG gilt. Reine B2B-Angebote sind nicht betroffen — [ZDH Praxis Recht](https://www.zdh.de/ueber-uns/fachbereich-organisation-und-recht/praxis-recht-/-leitfaeden/praxis-recht-barrierefreiheit-von-webseiten/)
- Kontaktformulare, Chatbots und allgemeine Kontaktdaten sind in der Regel **nicht** erfasst (sie dienen der ersten Kontaktaufnahme), außer sie sind erkennbar auf Vertragsverhandlung oder -abschluss ausgelegt. Reine Präsentationsseiten „sind nicht von den Barrierefreiheitsvorschriften erfasst“. Stellenanzeigen und Bewerbungsseiten sind ebenfalls nicht erfasst — [ZDH](https://www.zdh.de/ueber-uns/fachbereich-organisation-und-recht/praxis-recht-/-leitfaeden/praxis-recht-barrierefreiheit-von-webseiten/)
- „Kleinstunternehmen sind vom Anwendungsbereich der neuen Vorschriften ausgenommen“: unter 10 Beschäftigte und Jahresumsatz **oder** Bilanzsumme höchstens 2 Mio. €. Auszubildende und Beschäftigte in Mutterschutz oder Elternzeit zählen nicht, gezählt wird in Vollzeitäquivalenten — [ZDH](https://www.zdh.de/ueber-uns/fachbereich-organisation-und-recht/praxis-recht-/-leitfaeden/praxis-recht-barrierefreiheit-von-webseiten/)
- Beide Bedingungen müssen gleichzeitig erfüllt sein. Zur Berechnung verweist man auf Art. 2 und 5 der EU-Empfehlung zur KMU-Definition — [Händlerbund: Kleinstunternehmen-Ausnahme](https://ohn.haendlerbund.de/recht/rechtsfragen/kleinstunternehmen-bfsg-ausnahme); [Händlerbund: Mitarbeiterzahl](https://ohn.haendlerbund.de/recht/rechtsfragen/barrierefreiheit-wie-berechnet-man-die-mitarbeiterzahl)
- Die Ausnahme gilt nur für **Dienstleistungen**, nicht für Produkte — [IHK Hagen](https://www.ihk.de/hagen/recht/rechtsthemen/aktuelles/barrierefreiheit-von-dienstleistungen-und-produkten-6335916); [IHK Rheinhessen](https://www.ihk.de/rheinhessen/rechtundsteuern/gewerberecht/gesetzesaenderung/barrierefreiheit-6500112)
- Online-Terminbuchung, Bestellformular oder Buchungssystem gelten als Dienstleistung; eine reine Informationsseite meist nicht — [IHK Stuttgart](https://www.ihk.de/stuttgart/fuer-unternehmen/recht-und-steuern/it-recht/barrierefreie-webseiten); [IHK München](https://www.ihk-muenchen.de/magazin/solo-selbststaendige/digitalisierung/barrierefrei-im-netz.html)
- Ausnahme „unverhältnismäßige Belastung“ (für Betriebe über der Kleinstgrenze): Selbstbewertung nach Anlage 4 BFSG, 5 Jahre aufbewahren, Meldung an die Marktüberwachung — [ZDH](https://www.zdh.de/ueber-uns/fachbereich-organisation-und-recht/praxis-recht-/-leitfaeden/praxis-recht-barrierefreiheit-von-webseiten/)
- Geprüft werden können Checkout, Formulare und Fehlermeldungen, außerdem Startseite, Login, Sitemap, Kontakt, Hilfe und Rechtstexte. Pflichtinformationen (Beschreibung der Anforderungen, wie sie erfüllt werden, zuständige Marktüberwachungsbehörde) müssen barrierefrei bereitgestellt werden, in den AGB oder an gut sichtbarer Stelle. Vorlagen für Erklärungen öffentlicher Stellen sind dafür ungeeignet — [ZDH](https://www.zdh.de/ueber-uns/fachbereich-organisation-und-recht/praxis-recht-/-leitfaeden/praxis-recht-barrierefreiheit-von-webseiten/)
- Zuständig ist die Marktüberwachungsstelle der Länder (Sitz Sachsen-Anhalt). Bußgeld **bis 100.000 €**, dazu Abmahnungen durch Mitbewerber oder Verbände möglich — [ZDH](https://www.zdh.de/ueber-uns/fachbereich-organisation-und-recht/praxis-recht-/-leitfaeden/praxis-recht-barrierefreiheit-von-webseiten/)
- Technische Grundlage ist EN 301 549 (verweist auf WCAG). Die überarbeiteten Normen sollten laut ZDH im Oktober 2026 fertig sein. Der ZDH-Leitfaden beruht auf dem Stand Februar 2025 — [ZDH](https://www.zdh.de/ueber-uns/fachbereich-organisation-und-recht/praxis-recht-/-leitfaeden/praxis-recht-barrierefreiheit-von-webseiten/)
- Buchungssoftware von Drittanbietern auf Barrierefreiheit prüfen, keine Overlays — [ZDH](https://www.zdh.de/ueber-uns/fachbereich-organisation-und-recht/praxis-recht-/-leitfaeden/praxis-recht-barrierefreiheit-von-webseiten/)
- Die Handwerkskammer Dortmund (Start-Stadt) stellt das ZDH-FAQ als PDF bereit — [HWK Dortmund FAQ PDF](https://www.hwk-do.de/wp-content/uploads/2025/06/20250228_2_Anlage_Praxis_Recht_Barrierefreie_Webseiten_Betriebe_FAQ.pdf)
- Laut Suchergebnis-Zusammenfassung (nicht direkt bestätigt) bietet die Bundesfachstelle Barrierefreiheit Kleinstunternehmen kostenlose Beratung und Sprechstunden an — [IHK Gera: Unterstützungsangebote](https://www.ihk.de/gera/recht-und-steuern/aktuelles-rechtundsteuern/unterstuetzungsangebote-zum-bfsg-7129980)

### Inferences
- **Für SeitenWerk-Kunden** (Handwerk, Beauty, Gastronomie; meist unter 10 Beschäftigte): Mit Präsentationsseite und Kontaktformular fallen sie in der Regel doppelt nicht unter das BFSG. **Achtung bei Ausbaustufen:** Kommen Terminbuchung (Beauty/Friseur!), Online-Bestellung (Gastro) oder Gutscheinverkauf dazu **und** hat der Betrieb 10 oder mehr Beschäftigte oder mehr als 2 Mio. € Umsatz, ist er voll erfasst. Bei Beauty-Betrieben mit Buchungstool also die Betriebsgröße erfragen.
- **Für die Positionierung:** Barrierefreiheit (WCAG 2.2 AA, automatisch geprüft) als **Qualitätsmerkmal** nennen, z. B. „nach WCAG 2.2 AA gebaut und automatisch geprüft“. Nicht versprechen „BFSG-konform“ oder „rechtssicher barrierefrei“: Automatische Tests decken nur einen Teil ab, und mit § 5 UWG sowie der Regel „nur belegte Aussagen“ wäre das riskant. Formulierungen am besten juristisch prüfen lassen.
- Da SeitenWerk an Betriebe verkauft (B2B), ist **SeitenWerk selbst** für den eigenen Checkout eher nicht B2C-erfasst. Das ist eine Ableitung aus „reine B2B-Angebote nicht betroffen“ (ZDH) und kein geprüftes Ergebnis.
- Wer barrierefreie Templates nutzt, ist für den Fall eines späteren Ausbaus (Buchung) vorbereitet. Den Pflichttext zu Barrierefreiheitsinformationen als optionalen Baustein vorhalten, aktiviert nur bei Buchungs- oder Bestellfunktion und Betrieb über der Kleinstgrenze.
- Overlays (Barrierefreiheits-Widgets) **nicht** einbauen (ZDH rät ab), auch nicht als Verkaufsargument.

### Gaps
- Die offiziellen FAQ der Bundesfachstelle Barrierefreiheit (bundesfachstelle-barrierefreiheit.de) habe ich nicht direkt abgerufen. Ob sich deren Linie seit Februar 2025 geändert hat, z. B. zu Terminbuchung ohne Zahlung, ist offen.
- Status der überarbeiteten EN 301 549 (angekündigt für Oktober 2026) und ob sie WCAG 2.2 übernimmt: nicht geprüft.
- Bisherige Durchsetzungs- oder Abmahnpraxis seit Juni 2025 (Fallzahlen, Urteile): nicht recherchiert.
- Keine Rechtsberatung. Einordnung durch Fachanwalt oder HWK empfohlen, bevor das Thema in Brief- oder Demotexten auftaucht.
