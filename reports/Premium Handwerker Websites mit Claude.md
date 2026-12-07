# Klare Regie macht Claude-Seiten wirklich krass

**Kurzfassung.** Claude baut beeindruckende Handwerker-Seiten nicht, wenn man „mach es hochwertig“ sagt. Es baut sie, wenn man ihm eine **feste Regie** gibt: eine geschlossene Farbpalette, zwei benannte Schriften, eine Bildidee aus dem Material des Gewerks und **einen großen, mutigen Moment** pro Seite. Anthropic schreibt selbst, dass allgemeine Verbote („kein Creme“, „mach es schlicht“) Claude nur zur nächsten Standardpalette schieben. Zuverlässig wirken nur zwei Wege: eine konkrete Gestaltungsvorgabe oder „schlage 4 Richtungen vor, dann baue eine“ ([Anthropic: Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)). Ausgezeichnete Handwerks- und Bauseiten von 2025 und 2026 zeigen, wie „krass, aber geschmackvoll“ aussieht. Sie haben wenige Farben, aber große Bilder, Parallax, Video, Lade-Animationen und gewerk-typische Elemente wie eine Holzbibliothek ([Awwwards: CarmoWood](https://www.awwwards.com/sites/carmowood); [Awwwards: Woodwrights](https://www.awwwards.com/sites/woodwrights)). Reiner Minimalismus ist also nicht das Ziel. Das Ziel ist Strenge im System und Mut an genau einer Stelle. Technisch kostet das heute fast nichts mehr: Scroll-Animationen laufen seit Oktober 2026 in allen großen Browsern mit reinem CSS ([InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations)). Bei Bildern ist die Grenze klar: Material und Werkzeug ja, angebliche eigene Arbeiten nie. Fotorealistische KI-Bilder müssen seit 02.08.2026 direkt am Bild gekennzeichnet werden ([Reed Smith](https://www.reedsmith.com/our-insights/blogs/viewpoints/102nbz0/transparency-obligations-for-ai-generated-content-the-code-of-practice-adequacy/)). Für SeitenWerk heißt das: einmal von Hand 6 bis 8 starke Gewerk-Richtungen mit Claude Code bauen, dann pro Betrieb nur Text und Auswahl per API, und jede Seite automatisch mit Screenshots, axe und Lighthouse prüfen. Eine Lücke bleibt: Keine Studie misst, ob eine „krasse“ Demo mehr Käufe bringt als eine schlichte. Das zeigt erst die eigene Messkette.

Stand der Recherche: 07.12.2026. Die Rechtsangaben sind keine Rechtsberatung.

## Ausgezeichnete Handwerkerseiten sind streng, aber nie langweilig

Preise für reine Handwerksbetriebe sind selten. Auf Awwwards gibt es 2025 und 2026 einige Ehrennennungen (Honorable Mentions) für Holzbetriebe und Baufirmen. Eine „Site of the Day“ für einen klassischen Handwerksbetrieb gibt es nicht. Für einen deutschen, österreichischen oder Schweizer Handwerksbetrieb ließ sich für 2022 bis 2026 gar kein Website-Preis belegen. Trotzdem zeigen die ausgezeichneten Seiten ein klares Muster. Es ist genau das Muster, das wir brauchen.

| Seite | Auszeichnung | Farben | Was sie „krass“ macht |
|---|---|---|---|
| Hays Woodworking (Schreinerei, Kanada) | Awwwards HM, 26.06.2025 | #FEFEFE / #1A1617 | Vollbild-Fotos, Showroom, festes Logo beim Scrollen ([Awwwards](https://www.awwwards.com/sites/hays-woodworking-group-inc)) |
| Haven Constructions (Hausbau, Australien) | Awwwards HM, 10.06.2026 | #0C388D / #FFFFFF | Lade-Animation, Seitenübergänge, Footer, der sich aufdeckt, Parallax ([Awwwards](https://www.awwwards.com/sites/haven-constructions)) |
| CarmoWood (Holz, Portugal) | Awwwards HM, 24.04.2026 | #31261d / #ecebe3 | Video auf der Startseite, Parallax, Vollbild-Menü ([Awwwards](https://www.awwwards.com/sites/carmowood)) |
| Woodwrights (Tischlerei, Neuseeland) | Awwwards HM, 03.10.2026 | #fbfbf9 / #262525 | große Bilder, eine „Material Library“ als Signatur ([Awwwards](https://www.awwwards.com/sites/woodwrights)) |

Die Farben sagen viel. Alle Seiten nutzen ein helles Off-White plus fast Schwarz oder dunkles Holzbraun. Höchstens eine kräftige Farbe kommt dazu, wie das tiefe Blau bei Haven. **Hochwertig wirkt hier nicht die Farbmenge, sondern die Größe.** Große Bilder, große Schrift, viel Raum und dann ein oder zwei echte Effekte. Die prämierte Schreinerei Siegesmund nutzt sogar nur zwei Farben, **#1C1C1C** und **#F8F8F8** ([Awwwards](https://www.awwwards.com/sites/siegesmund)).

Das erklärt, warum der schlichte Umbau deiner eigenen Landingpage nicht gezündet hat. Der Rückbau auf Schwarz, Weiß und eine Schrift nahm die Deko weg. Er nahm aber auch den Moment weg, der hängen bleibt. Die Award-Seiten machen beides. Sie sind im System streng und an einer Stelle laut. Anthropic sagt es in seinem eigenen Design-Skill so: „Spend your boldness in one place“ ([SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)). Der Satz heißt nicht „sei vorsichtig“. Er heißt „sei an einer Stelle richtig mutig“.

Deutsche Agentur-Muster zeigen, wie so ein Moment im Handwerk aussieht. Bei Anfragenmanufaktur hat jedes Gewerk ein eigenes Konzept. Der Maler bekommt ein Farbmuster-Element. Der Dachdecker bekommt ein strenges Raster mit kräftigen Linien. Beim Gartenbauer zeichnet sich beim Scrollen eine Planzeichnung, die in ein Projektfoto übergeht ([Anfragenmanufaktur](https://www.anfragenmanufaktur.de/beispiele)). Das ist der Unterschied zwischen Agentur und Vorlage. Eine Vorlage tauscht Farben. Eine Agentur nimmt etwas aus der Welt des Gewerks und macht es zum Blickfang.

Die Award-Seiten haben aber eine Schwäche. Hays zeigt das Telefon nur oben und unten. Es gibt keinen Ablauf und keine Zertifikate ([hayswoodworking.com](https://www.hayswoodworking.com/)). Für einen deutschen Betrieb reicht das nicht. Eine Erhebung von Fabian Studio an 41 Handwerkerseiten in Esslingen fand nur **9 von 41** mit antippbarer Nummer im ersten Handy-Bildschirm. Nur **8 von 41** beantworteten sofort drei Fragen: Bin ich hier richtig? Kann ich vertrauen? Was mache ich jetzt? ([Fabian Studio](https://fabianstudio.de/ratgeber/handwerker-website/)). Die Stichprobe ist klein und stammt von einem Anbieter. Die Richtung ist trotzdem klar. Wir nehmen die Ästhetik der Award-Seiten und setzen die deutsche Pflicht darauf: Gewerk und Stadtteil in der Überschrift, Telefon im ersten Bildschirm und eine feste Anruf-Leiste unten.

## Claude braucht eine feste Regie statt Verboten

Warum sehen KI-Seiten gleich aus? Anthropic nennt den Grund „distributional convergence“. Ohne Vorgabe wählt das Modell die häufigsten, sichersten Entscheidungen aus seinen Trainingsdaten ([Claude Blog](https://www.claude.com/blog/improving-frontend-design-through-skills)). Eine Auswertung von 4.725 Startseiten aus „Show HN“ zeigt die Folgen. 2026 trugen **47 %** der Seiten typische KI-Merkmale, 2016 waren es fast keine. Inter war auf **23 %** der Seiten von 2026 die Textschrift ([Monstric](https://monstric.com/blog/why-claude-code-websites-look-the-same)). Die Zahlen stammen aus einem Blog, der eine Studie zitiert. Sie zeigen die Richtung, keine exakte Größe.

### Verbote schieben Claude nur zum nächsten Standard

Hier liegt der wichtigste Befund für deine Prompts. Anthropic beschreibt den Hausstil von Claude Opus 4.8 genau: cremeweißer Grund (etwa **#F4F1EA**), Serifen-Überschriften wie Fraunces oder Playfair, kursive Akzentwörter, Terrakotta als Akzent. Dann kommt der Satz: Allgemeine Anweisungen wie „kein Creme“ oder „mach es sauber und minimal“ verschieben das Modell **zu einer anderen festen Palette**, statt Vielfalt zu erzeugen. Zwei Wege funktionieren zuverlässig: eine konkrete Alternative vorgeben oder das Modell erst Optionen vorschlagen lassen ([Anthropic: Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)). Für Sonnet 5 gibt Anthropic sogar den Wortlaut vor: Claude soll vor dem Bauen **4 verschiedene Richtungen** vorschlagen, jede mit Hintergrund-Hex, Akzent-Hex und Schrift plus einem Satz Begründung. Danach wählt der Mensch, und Claude baut nur diese eine. Das ersetzt den alten Zufallsregler `temperature`, den Sonnet 5 nicht mehr annimmt ([Anthropic: Sonnet 5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5)).

Wie konkret „konkret“ ist, zeigt Anthropics eigenes Beispiel. Es nennt die Stimmung, einen festen Eckenradius von 4 px, den Charakter der Schrift, die Reihenfolge der Abschnitte, eine Bewegungsangabe („160ms ease out“) und genau fünf Hex-Farben (gleiche Quelle). Sätze wie „mach es award-winning“ haben dagegen keine offizielle Stütze. Der einzige Zusatz, den Anthropic für Claude Code empfiehlt, ist „be ambitious“. Er bezieht sich aber auf den Umfang, also Fehlerzustände, Fokus und Sonderfälle, nicht auf den Stil ([Claude Code Best Practices](https://code.claude.com/docs/en/best-practices)).

### Der frontend-design Skill gibt den Ablauf vor

Anthropics Skill `frontend-design` ist reines Markdown und als Vorlage für deine Arbeit sehr brauchbar. Er setzt Claude in die Rolle eines Design-Leads, dessen Kunde schon Vorlagen-Entwürfe abgelehnt hat. Er sagt, dass gute Gestaltung aus dem **Material, den Gegenständen und der Sprache des Fachs** kommt. Der Hero soll mit dem „charakteristischsten Ding“ aus dieser Welt öffnen. Und er schreibt einen festen Ablauf vor: erst ein kurzer Token-Plan mit 4 bis 6 benannten Farben, Schriften und einer ASCII-Skizze, dann eine Prüfung dieses Plans gegen typische KI-Muster, erst dann Code. Am Ende soll Claude Screenshots machen und seine Arbeit selbst kritisieren, denn „a picture is worth 1000 tokens“ ([SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)).

Derselbe Skill nennt fünf Musterfamilien, die heute nach KI aussehen. Die erste ist Creme mit Serif und Terrakotta. Die zweite ist fast Schwarz mit einem einzigen Neon-Akzent. Die dritte ist der Zeitungslook mit Haarlinien und null Rundung. Die vierte ist das „SaaS-Karten-Set“ mit gleichen runden Karten und weichen Schatten. Die fünfte ist „Vorlagen-Zubehör“: gesperrte Versal-Etiketten über Überschriften, Mono-Labels und Pfeile auf Knöpfen. Auch „fade-and-slide-up“ auf jedem Abschnitt gilt dort ausdrücklich als KI-typisch (gleiche Quelle). Das ist wichtig für dein Ziel. **„Krass“ darf nicht heißen: überall Einblendungen.** Es heißt: ein geplanter Auftritt beim Laden und ein echter Signatur-Moment.

Community-Skills wie ui-ux-pro-max, taste-skill oder Impeccable sind sehr beliebt. Gemessene Qualitätsvorteile gibt es aber nicht. In einem Vergleichstest erfand ui-ux-pro-max sogar eine Logoleiste mit „6,000+ designers“ ([Paralect](https://www.paralect.com/skills/top-design-skills)). Impeccable verbesserte im selben Test mit `/audit` und `/polish` echte Fehler wie Überlauf am Handy und Kontrast. Es war in einem anderen Vergleich aber etwa **7,6-mal so teuer** wie ein Lauf ohne Skill ([SkillGild](https://skillgild.dev/learn/claude-code-frontend-design-skills)). Nutze diese Pakete als Lesestoff oder Prüfer, nicht als Grundlage.

### Die Screenshot-Schleife prüft, was Claude nur glaubt

Claude hört auf, wenn die Arbeit „fertig aussieht“. Anthropic schreibt deshalb: Gib Claude eine Prüfung, die es ausführen kann, zum Beispiel einen Browser-Screenshot neben dem Entwurf, und verlange **Belege** ([Claude Code Best Practices](https://code.claude.com/docs/en/best-practices)). Bei Sonnet 5.5, eurem `MODEL_CREATIVE`, kommt ein Detail dazu. Auf niedriger Effort-Stufe meldet das Modell Änderungen manchmal als erledigt, ohne sie zu prüfen. Anthropic rät, mit `high` zu starten und für klar beschriebene Aufgaben auf `medium` zu gehen. Wer die Effort-Stufe zwischen Anfragen wechselt, verliert den Prompt-Cache ([Anthropic: Sonnet 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5)). Bei Bildern hilft es, Claude Ausschnitte vergrößern zu lassen. Anthropic misst damit einen gleichbleibenden Gewinn bei der Bildbewertung ([Anthropic: Best Practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-4-best-practices)).

Praktiker bauen die Schleife so: Seite rendern, Screenshot am Handy und am Desktop, Hierarchie, Kontrast und Abstände bewerten, korrigieren. Meist reichen **zwei Durchgänge** ([claude-codex.fr](https://claude-codex.fr/en/mcp/workflow-design-playwright/)). Das ist eine Erfahrung, keine Messung. Das Urteil eines Bildmodells bleibt außerdem nur beratend. In der UICrit-Studie waren ohne Beispiele nur **13,1 %** der Kommentare eines Bildmodells brauchbar ([UICrit](https://arxiv.org/html/2407.08850v3)). Die Freigabe trifft also ein Mensch oder eine feste Regel.

### Was das für den heutigen Code bedeutet

Der Generator nutzt für Handwerk inzwischen die Praxis-Vorlagen in `packages/templates/src/praxis/`. Dort gibt es vier Richtungen nach Besuchsanlass: Service und Reparatur, Sanierung und Projekt, Räume und Materialien, Garten und Außenraum. Claude schreibt nur noch Texte. Das ist die richtige Arbeitsteilung. Die Richtungen selbst sind aber sehr vorsichtig. Die Service-Richtung nutzt zum Beispiel Weiß, Hellgrau und ein Standard-Blau **#0b57d0**. Das ist sauber, aber genau der „schlichte“ Look, der dir nicht gefallen hat. Es fehlt ein Signatur-Element pro Gewerk. Dazu kommen zwei Altlasten im älteren Pfad: `design-fonts.ts` bettet noch **Inter und Inter Tight** ein, also die Schrift, die Anthropic ausdrücklich meiden will ([Claude Blog](https://www.claude.com/blog/improving-frontend-design-through-skills)). Und die Richtung `warm` in `art-direction.ts` mit **#fcf8f1**, Braun und Karamell liegt nah an der ersten KI-Musterfamilie. Der Hebel liegt also nicht im Prompt pro Betrieb. Er liegt in besseren, mutigeren Richtungen, die du einmal von Hand baust.

## Bilder zeigen Material und nie fremde Arbeit

Demos dürfen keine Fotos des Betriebs, keine erfundenen Projekte und keine erfundenen Bewertungen zeigen. Das ist nicht nur Projektregel, sondern Recht. Ein Urteil speziell zu Stockfotos auf Handwerkerseiten gibt es nicht. Die nächsten Fälle sind aber eindeutig. Das LG Augsburg wertete es 2009 als Täuschung, dass ein Abschleppdienst Fotos von Einsätzen eines Konkurrenten auf seiner Seite zeigte ([rechtambild.de](https://www.rechtambild.de/2015/11/werbung-mit-fremden-fotos/)). Das LG Rostock stellte 2020 fest, dass Verbraucher erwarten, dass ein Handwerksbetrieb seine Leistung selbst erbringt ([Lintl Renger](https://www.lr-ip.de/en/aktuelles/irrefuehrende-werbung-handwerker-verschweigt-beauftragung-von-subunternehmern/)). Ein Hinweis „KI-generiert“ heilt eine irreführende Darstellung nicht ([IT-Recht Kanzlei](https://www.it-recht-kanzlei.de/ki-weihnachtswerbung-kennzeichnen-online-shop.html)). Entscheidend ist also der **Zusammenhang**. Ein Bild eines fertigen Bads unter „Unsere Arbeiten“ ist riskant. Eine Nahaufnahme von Pinsel und Putz mit dem Vermerk „Symbolbild“ ist vertretbar.

### Der AI Act verlangt eine Kennzeichnung direkt am Bild

Seit **02.08.2026** gilt Art. 50 Abs. 4 der KI-Verordnung. Wer ein KI-System nutzt, das „Deepfakes“ erzeugt, muss das offenlegen. Ein Deepfake ist ein KI-Bild, das echten Personen, Orten oder Gegenständen ähnelt und fälschlich echt wirken würde ([artificialintelligenceact.eu](https://artificialintelligenceact.eu/article/50/)). Die Leitlinien der Kommission vom 20.07.2026 legen „existierend“ weit aus. Auch etwas, das „plausibel existieren könnte“, zählt. Fotorealismus macht einen Deepfake wahrscheinlicher. Die Ausnahme für kreative Werke ist eng, und alle Werbebeispiele der Leitlinien verlangen die normale Kennzeichnung ([Reed Smith](https://www.reedsmith.com/our-insights/blogs/viewpoints/102nbz0/transparency-obligations-for-ai-generated-content-the-code-of-practice-adequacy/)). Der Digital Omnibus hat diese Pflicht **nicht** verschoben ([Usercentrics](https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/)). Der Hinweis gehört direkt ans Bild. Ein Sammelhinweis im Impressum oder nur in den Metadaten reicht nicht. Klar stilisierte Grafiken sind dagegen keine Deepfakes ([IT-Recht Kanzlei](https://www.it-recht-kanzlei.de/ki-weihnachtswerbung-kennzeichnen-online-shop.html)).

Für Demos bist du als SeitenWerk der Betreiber im Sinn des Gesetzes. Ein fotorealistisches KI-Bild einer Werkstatt oder Wand ist nach dem weiten Maßstab sehr wahrscheinlich kennzeichnungspflichtig. Ein Bildtext wie „KI-generiertes Beispielbild, keine Arbeit von {Firma}“ erfüllt AI Act und UWG zugleich. Das ist eine Ableitung aus den Quellen. Den Volltext der Leitlinien hat die Recherche nicht gelesen.

### Gratis-Stock hat eigene Fallen

Unsplash erlaubt kommerzielle Nutzung ohne Namensnennung ([Unsplash](https://unsplash.com/license)). Pexels verbietet, dass abgebildete Personen oder Marken wie eine Empfehlung wirken ([Pexels](https://www.pexels.com/license/)). Pixabay verbietet ausdrücklich jede „misleading or deceptive“ Nutzung ([Pixabay](https://pixabay.com/service/license-summary/)). Ein Pixabay-Bad als „unsere Arbeit“ wäre also doppelt riskant. Menschen auf Bildern sind die größte Falle. Ein lächelnder Stock-Maler wirkt wie das Team des Betriebs. Er wird außerdem übersehen: Im Blickverlauf-Test von NN/g wurden dekorative Stock-Personen ignoriert. Fotos echter Mitarbeiter wurden **10 % länger** betrachtet als die Texte daneben, obwohl die Texte **316 % mehr Fläche** hatten ([NN/g](https://www.nngroup.com/articles/photos-as-web-content/)). Darum: keine Gesichter, sondern Hände, Werkzeug und Material.

### KI-Bilder sind günstig, wenn man sie einmal kuratiert

KI-Bilder sind in Deutschland meist nicht urheberrechtlich geschützt, weil ein Mensch die Gestaltung prägen muss ([CMS](https://cms.law/de/deu/legal-updates/urheberrechtsschutz-oder-frei-verfuegbar-zwei-gerichte-entscheiden-ueber-ki-inhalte)). Du kannst Kunden also keine Exklusivität versprechen. OpenAI überträgt die Rechte am Output an den Nutzer ([OpenAI](https://openai.com/policies/row-terms-of-use/)). Black Forest Labs (FLUX) tut das über die API ebenfalls. Die selbst gehosteten „dev“-Gewichte stehen aber unter einer nicht-kommerziellen Lizenz ([BFL](https://bfl.ai/legal/developer-terms-of-service)). Bei der Qualität liegen in Praxisvergleichen Nano Banana Pro und FLUX.2 vorn. Die Preise liegen grob bei **0,03 bis 0,12 USD pro Bild** ([tooljunction](https://www.tooljunction.io/best/best-ai-image-generators); [autokeyworder](https://autokeyworder.com/blog/best-ai-image-generators-compared/)). Diese Vergleiche stammen aus Blogs, nicht aus Blindtests. Echter wirken Bilder mit dokumentarischem Licht, Filmkorn und kleinen Fehlern. Wörter wie „perfect“ oder „ultra-realistic“ schaden eher ([Cloudinary](https://cloudinary.com/guides/image-generation/how-to-make-ai-images-look-real)). Ein NN/g-Test von 2026 mit 77 Personen fand übrigens keinen Beleg, dass KI-Bilder an sich Vertrauen senken. Wer aber KI vermutete, bewertete die Seite schlechter ([NN/g](https://nngroup.com/articles/ai-generated-images)). Schlechte Hände und verzerrte Schrift sind also das Problem, nicht die Technik.

| Rang | Bildart | Recht | Wirkung |
|---|---|---|---|
| 1 | Typografie, Farbe, gewerk-typische SVG-Grafik (Farbfächer, Fugenraster, Schaltplanlinie) | keine Kennzeichnung nach AI Act, keine Täuschung | am sichersten, wirkt maßgeschneidert |
| 2 | Material-Nahaufnahmen ohne Menschen (Stock oder KI), einheitlich bearbeitet | „Symbolbild“ am Bild, bei fotorealistischer KI „KI-generiertes Beispielbild“ | stark, wenn alle Bilder wie ein Shooting wirken |
| 3 | Fertige Räume oder Arbeitsszenen | nur als klar gekennzeichneter Platzhalter, nie unter „Projekte“ | riskant, besser ein gestalteter leerer Rahmen „Hier kommen Ihre Projektfotos hin“ |
| tabu | Fotos, Logo oder Bewertungen aus dem Google-Profil; Menschen als „Team“ | Urheber-, Marken- und Persönlichkeitsrecht, UWG | nie |

Die beste Lösung für Kosten und Qualität ist eine **kuratierte Bildbibliothek** pro Gewerk. Du erzeugst oder lizenzierst sie einmal, prüfst jedes Bild, notierst die Quelle und gibst es frei. Zehn KI-Bilder kosten unter einem Dollar. Das ist neben den Briefkosten winzig, gehört aber ins Budget-Ledger.

## Eindrucksvolle Bewegung kostet mit CSS fast nichts

Bewegung ist der Teil, der eine Seite „krass“ wirken lässt. Sie war bisher auch der Teil, der Ladezeit kostet. Das hat sich 2026 geändert. Mit Firefox 159 vom **27.10.2026** laufen CSS Scroll-Driven Animations in allen großen Browsern. MDN stuft `animation-timeline`, `scroll()` und `view()` seitdem als „Baseline newly available“ ein. Chrome kann das seit Version 115, Safari seit Version 26 ([InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations)). Diese Angabe stammt nur aus einer Quelle. Vor dem Einsatz lohnt ein Blick auf MDN. Der Vorteil ist riesig: Effekte, die früher eine JavaScript-Bibliothek brauchten, kosten jetzt **0 kB JavaScript**. Das passt auch zur Sandbox im freien Demo-Pfad, die keine Skripte erlaubt.

| Stufe | Technik | Kosten | Einsatz |
|---|---|---|---|
| 0, immer | CSS-Transitions, `@keyframes`, `animation-timeline: view()` | 0 kB JS | Auftritt beim Laden, Signatur-Moment beim Scrollen, leichte Bildbewegung |
| 1, selten | Motion mini oder ein kleiner IntersectionObserver | ca. 2,5 bis 3,3 kB ([Motion](https://motion.dev/dom/animate)) | Klassenwechsel, Vorher-Nachher-Regler |
| 2, nur Premium-Vorlage | GSAP + ScrollTrigger, inzwischen komplett kostenlos inkl. SplitText ([Webflow](https://webflow.com/blog/gsap-becomes-free)) | Kern **26,8 kB** gzip ([Bundlephobia](https://bundlephobia.com/package/gsap)) | ein gepinnter Erzähl-Abschnitt |
| weglassen | Lenis (Smooth Scroll) | klein, aber in Safari max. 60 fps und Probleme mit iframes ([Lenis](https://github.com/darkroomengineering/lenis)) | bringt bei Handwerkerseiten nichts |
| Zusatz | Cross-Document View Transitions | eine CSS-Zeile | weicher Seitenwechsel bei mehrseitigen Live-Seiten; Firefox nur teilweise ([caniuse](https://caniuse.com/cross-document-view-transitions)) |

Drei Regeln halten die Seite schnell. Erstens wird nur `transform` und `opacity` animiert. Dann verschiebt sich nichts, und die Werte für Layout-Sprünge bleiben gut. Zweitens startet das größte Element oben, meist die Überschrift oder das Hero-Bild, **nie** unsichtbar. Sonst verschlechtert sich der LCP-Wert. Drittens steckt alles in `@media (prefers-reduced-motion: no-preference)` und in `@supports (animation-timeline: view())`. Ältere Browser zeigen dann einfach die fertige Seite. Bei GSAP gibt es dafür `gsap.matchMedia()` ([GSAP](https://gsap.com/docs/v3/GSAP/gsap.matchMedia/)). Googles Grenzwerte für „gut“ sind LCP höchstens 2,5 s, INP höchstens 200 ms und CLS höchstens 0,1 ([web.dev](https://web.dev/articles/vitals)). Tempo ist dabei kein Nebenthema. In einer von Google beauftragten Studie brachte eine 0,1 s schnellere Handyseite **21,6 % mehr** abgeschickte Formulare ([web.dev](https://web.dev/case-studies/milliseconds-make-millions)). Die Zahl stammt aus großen Firmen, nicht aus dem Handwerk.

Es gibt eine Gegenstimme, und sie ist berechtigt. NN/g nennt Parallax und Scroll-Tricks oft „frustrierend“. Animationen sind viel öfter zu lang als zu kurz, und ab etwa 500 ms wirken sie zäh ([NN/g](https://www.nngroup.com/articles/animation-duration/)). Die Lösung ist kein Verzicht, sondern Dosierung. Reaktionen auf Tippen bleiben bei 100 bis 250 ms. Der Auftritt beim Laden bleibt unter 600 ms. Der Scroll-Moment hängt am Scrollen selbst, also bestimmt der Nutzer das Tempo. Bildbewegung bleibt bei höchstens 10 bis 15 %.

Den größten Eindruck macht ein Moment, der aus dem Gewerk kommt. Die folgende Tabelle ist eine eigene Ableitung aus den Award- und Agentur-Beispielen, nicht getestet.

| Gewerk | Signatur-Moment (genau einer) | Technik |
|---|---|---|
| Maler | Farbfächer fächert beim Laden auf; eine „Farbrolle“ legt beim Scrollen eine Wandfarbe frei; Besucher tippen Farbtöne an und die Wand einer Raumskizze wechselt die Farbe | CSS-Keyframes, `view()`-Timeline, `:has()` mit Radio-Knöpfen |
| Fliesenleger | Fugenraster zeichnet sich beim Scrollen, Fliesen legen sich Reihe für Reihe | SVG-Linien mit `stroke-dashoffset`, `view()` |
| Tischler | große Holzmaserung bewegt sich leicht; kleine „Holzbibliothek“ mit Eiche, Nuss, Esche wie bei Woodwrights | `view()`-Parallax, Detailbilder |
| Elektriker | Schaltplanlinie läuft durch die Seite und „schließt“ den Kontaktknopf an | SVG-Pfad, Scroll-Timeline |
| Dachdecker | Ziegelraster deckt sich beim Scrollen ein | gestaffelte `transform` |
| Garten- und Landschaftsbau | Planzeichnung geht in ein Material-Bild über, wie bei Anfragenmanufaktur | Überblendung per `view()` |
| Renovierung allgemein | Vorher-Nachher-Regler, in der Demo nur mit gekennzeichneten Beispielbildern | `<input type="range">` plus `clip-path`, unter 1 kB JS |

Zähler wie „20 Jahre Erfahrung“ gehören nicht in Demos. Ohne Beleg verstoßen sie gegen § 5 UWG. Für das Budget schlägt die Recherche Erfahrungswerte vor: HTML bis 30 kB, CSS bis 40 kB, JavaScript bis 50 kB, zwei Schriftdateien zusammen bis 100 kB, Hero-Bild als AVIF bis 150 kB, Seite gesamt bis 500 kB. Bilder liefert die Netlify Image CDN über `/.netlify/images` automatisch als AVIF oder WebP aus und speichert jede Größe am Edge ([Netlify](https://docs.netlify.com/build/image-cdn/overview/)). Schriften werden selbst gehostet, nicht über Google Fonts.

## Automatische Prüfungen blockieren, das Auge entscheidet

Jede generierte Seite läuft durch eine feste Prüfkette, bevor ein Mensch sie sieht. Lighthouse CI prüft einen statischen Ordner direkt mit `staticDistDir`. Es sollte 3 bis 5 Läufe machen, denn die Werte schwanken. Eine Grenze wie „Performance mindestens 0,9“ lässt sich als Regel eintragen, dazu Budgets für Dateigrößen ([Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md)). Eine Falle gibt es: Demos sind absichtlich `noindex`. Lighthouse wertet das als SEO-Fehler. Die Prüfung `is-crawlable` muss für Demos also aus sein. axe-core prüft die Barrierefreiheit über Playwright. Die Stufen `wcag2a`, `wcag2aa`, `wcag21aa` und `wcag22aa` müssen alle einzeln angegeben werden, weil sie sich nicht gegenseitig einschließen ([axe-core](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md)). Vor Screenshots und axe werden Animationen abgeschaltet. Sonst misst axe Elemente mitten im Einblenden und meldet falsche Kontrastfehler.

Dazu kommen zwei Prüfungen, die nur auf KI-Seiten passen. Ein Muster-Scanner sucht im gerenderten DOM nach typischen KI-Merkmalen wie Inter, Verlaufstext, Glas-Effekt oder drei gleichen Karten. Adrian Krebs fand mit dieser Methode bei **22 %** von 1.590 neuen Seiten vier oder mehr Muster ([Krebs](https://www.adriankrebs.ch/blog/design-slop/)). Ein fertiger Scanner ohne Abhängigkeiten liegt offen auf GitHub ([avoid-ai-design](https://github.com/funboy322/avoid-ai-design)). Danach prüft der vorhandene Wahrheits-Check, dass keine Zahl, kein Projekt und keine Bewertung erfunden ist.

Beim Thema Barrierefreiheit hilft eine gute Nachricht. Das BFSG gilt für die meisten Kunden nicht. Kleinstbetriebe mit weniger als 10 Beschäftigten und höchstens 2 Mio. € Umsatz oder Bilanzsumme sind ausgenommen. Reine Präsentationsseiten mit Kontaktformular sind laut ZDH ohnehin nicht erfasst. Anders wird es erst bei Online-Buchung für Verbraucher in größeren Betrieben ([ZDH](https://www.zdh.de/ueber-uns/fachbereich-organisation-und-recht/praxis-recht-/-leitfaeden/praxis-recht-barrierefreiheit-von-webseiten/)). Baue trotzdem nach WCAG 2.2 AA, weil das zur Qualität gehört. Versprich aber nie „BFSG-konform“, denn automatische Tests finden nicht alles. Barrierefreiheits-Overlays rät der ZDH ausdrücklich ab (gleiche Quelle).

## Fazit

Die Recherche löst den scheinbaren Widerspruch zwischen den früheren Berichten und deinem Geschmack auf. Die früheren Berichte hatten recht, dass Deko-Kram wie Glow, Pillen und Akzentwörter billig wirkt. Sie haben aber zu wenig gesagt, was an seine Stelle tritt. Die Award-Seiten zeigen es: ein gewerk-eigener Blickfang in großer Form, getragen von einem strengen System. Weglassen allein ergibt eine saubere, aber vergessliche Seite. Erst der eine mutige Moment macht daraus etwas, das ein Malermeister einem Kollegen zeigt.

Für Claude heißt das: Die Qualität entsteht nicht im Prompt pro Betrieb, sondern in der Regie davor. Wer Claude 4 Richtungen vorschlagen lässt, eine wählt, sie mit Hex-Werten festnagelt und Claude dann gegen Screenshots arbeiten lässt, bekommt verlässlich bessere Ergebnisse als mit jedem Adjektiv. Und weil CSS-Scroll-Animationen jetzt überall laufen, kostet der „Wow“-Moment keine Ladezeit mehr. Die Frage ist nicht mehr, ob sich Effekte leisten lassen. Die Frage ist nur noch, ob jeder Effekt aus dem Handwerk kommt. Ob „krass“ besser verkauft als „schlicht“, beantwortet am Ende nur der eigene Test über Scans und Klicks auf „Seite übernehmen“.

## Schritt für Schritt für SeitenWerk

Die Schritte bauen aufeinander auf. Schritt 1 bis 5 machst du einmal mit Claude Code. Schritt 6 bis 10 laufen dann für jede Demo.

1. **Skill sauber einrichten.** Kopiere den Ordner `skills/frontend-design` aus `anthropics/skills` nach `.claude/skills/frontend-design/`. Lies die Datei einmal ganz. Es ist reines Markdown, also kaum Sicherheitsrisiko. Schreibe einen Zusatz dazu: „Bei Widerspruch gelten CLAUDE.md und AGENTS.md. Keine erfundenen Texte, Zahlen, Projekte oder Bewertungen.“ Installiere keine Drittanbieter-Skills, solange die Live-Keys in der `.env` erreichbar sind.

2. **Schriften tauschen.** Entferne Inter und Inter Tight aus `packages/templates/src/design-fonts.ts`. Lege pro Gewerk ein geprüftes Schriftpaar fest, nur OFL-Schriften, selbst gehostet als WOFF2 mit lateinischer Untermenge. Meide Inter, Roboto, Space Grotesk, Fraunces und Instrument Serif. Höchstens zwei Dateien pro Seite.

3. **6 bis 8 Gewerk-Richtungen bauen.** Für jedes wichtige Gewerk (Maler, Fliesen, Tischler, Elektro, Dach, Sanitär und Heizung, Garten) baust du mit dem Beispiel-Prompt unten eine eigene Richtung. Jede bekommt: 4 bis 6 Hex-Farben mit Rollen, ein Schriftpaar, einen Radius, einen Hero-Typ, **ein Signatur-Element** aus der Tabelle oben und eine Bewegungsangabe. Plane etwa einen halben Tag pro Gewerk. Prüfe jede Richtung gegen die fünf KI-Musterfamilien. Trage sie in `packages/templates/src/praxis/directions.ts` ein, nicht als Farbvariante, sondern als eigenes Konzept. Setze `warm` nur dort ein, wo das Gewerk es begründet.

4. **Signatur-Bausteine als feste Klassen schreiben.** Die Animationen schreibt nicht Claude pro Seite, sondern du einmal: zum Beispiel `.sw-fan` (Farbfächer), `.sw-roll` (Farbrolle), `.sw-grout` (Fugenraster). Alles mit CSS, gekapselt in `@supports` und `prefers-reduced-motion`. Pro Seite gibt es genau einen Auftritt beim Laden und einen Signatur-Moment.

5. **Bildbibliothek anlegen.** Pro Gewerk 15 bis 20 Material-Nahaufnahmen ohne Menschen, ohne Logos, ohne Schrift. Entweder lizenzierter Stock oder einmal per FLUX.2 oder Nano Banana Pro erzeugt. Jedes Bild bekommt einen Eintrag mit Quelle, Lizenz, Datum und Kennzeichnungstext. Alle Bilder einer Richtung bekommen dieselbe Farbbearbeitung. Auslieferung als AVIF über die Netlify Image CDN.

6. **Pro Betrieb nur Text und Auswahl per API.** Sonnet 5.5 wählt per Tool-Use aus einer festen Liste erlaubter Richtungen und schreibt Text in feste Felder. Es erfindet kein Design. Starte mit Effort `high`, wechsle bei stabilen Ergebnissen dauerhaft auf `medium` und nutze den Prompt-Cache. Leads derselben Branche in derselben Stadt bekommen verschiedene Richtungen.

7. **Prüfkette nach jeder Erzeugung.** HTML prüfen, Links prüfen, Lighthouse CI mobil und Desktop (Performance mindestens 0,9, Barrierefreiheit mindestens 0,95, `is-crawlable` aus), axe ohne schwere Fehler, Screenshots bei 390 × 844 und 1440 × 900 mit abgeschalteter Bewegung, kein seitliches Scrollen, KI-Muster-Scanner, Wahrheits-Check. Was durchfällt, bekommt höchstens zwei Korrekturrunden. Danach ist die Demo gesperrt.

8. **Menschliche Freigabe.** Die ersten 30 Demos prüfst du selbst anhand der Screenshots in der Review-Queue. Notiere bei jeder Ablehnung einen Satz, warum. Diese Notizen werden später Beispiele für die beratende Bildmodell-Prüfung.

9. **Messen.** Speichere pro Demo Gewerk, Richtung und Signatur-Element. Werte über L4/L5 Scan-Rate, Klick auf „Seite übernehmen“ und Kauf aus. So erfährst du, ob „krass“ besser verkauft als „schlicht“.

10. **Auffrischen.** Alle zwei bis drei Monate eine Richtung ersetzen, die zu oft vorkommt. Auch gute Muster werden zur Vorlage, wenn sie überall auftauchen.

### Beispiel-Prompt für Claude Code: Malerbetrieb

Die Werte in geschweiften Klammern kommen aus dem Lead-Datensatz. Für einen Test nimmst du klar erfundene Testdaten wie „Musterbetrieb“ und veröffentlichst die Seite nie. Der Prompt ist für den einmaligen Bau einer Richtung mit Claude Code gedacht, nicht für den automatischen Lauf pro Lead. Die Hex-Werte sind ein Vorschlag mit geprüftem Kontrast: Petrol auf Weiß etwa 7,7:1, Grau auf Kalkweiß etwa 5,7:1.

```text
Du bist Design-Lead in einem Studio, das jedem Kunden eine eigene visuelle
Identität gibt. Dieser Kunde hat Entwürfe, die nach Vorlage aussahen, schon
abgelehnt. Er will eine Seite, die beim ersten Blick beeindruckt und trotzdem
seriös wirkt wie ein Meisterbetrieb. Nicht wie ein Startup, nicht wie ein Café,
nicht schlicht-minimalistisch. Nutze den Skill frontend-design. Wo dieser Brief
etwas festlegt, gilt der Brief. Sei ehrgeizig beim Umfang: Fokus-Zustände,
Hover, reduzierte Bewegung und Handys mit 320 px gehören dazu.

AUFGABE
Baue eine einseitige Demo-Website für einen Malerbetrieb als statisches HTML
und CSS im Ordner demos/maler-{slug}/ (index.html, styles.css, fonts/, img/).
Kein JavaScript.

WER DIE SEITE SIEHT
1. Der Inhaber scannt einen QR-Code aus einem Brief, am Handy, mit etwa
   30 Sekunden Zeit. Er muss seinen Betrieb sofort erkennen und denken:
   "So eine Seite will ich haben."
2. Später seine Kunden. Sie wollen wissen, ob der Betrieb in ihrem Stadtteil
   arbeitet, und dann anrufen.

FAKTEN (nur diese verwenden, nichts ergänzen)
Firma: {firma}
Adresse: {strasse}, {plz} {stadt}, Stadtteil {stadtteil}
Telefon: {telefon}
Öffnungszeiten: {oeffnungszeiten}
Belegte Leistungen: {leistungen}
Bewertung: {note} aus {anzahl} Google-Bewertungen, Stand {datum}.
  Nur zeigen, wenn hier ein Wert steht. Sonst ganz weglassen.
Unbekannt: Gründungsjahr, Meistertitel, Innung, Projekte, Team, Preise.
Unbekanntes nie erfinden. Zeige stattdessen gestaltete Platzhalter wie
"Hier kommen Ihre Projektfotos hin" oder "Ihr Foto, damit Kunden wissen,
wer kommt".

VERBOTEN (Recht, § 5 UWG)
- Keine Kundenstimmen, keine Sterne-Grafik, keine Zahlenleisten
  ("500+ Kunden", "20 Jahre Erfahrung"), keine Wirkungsversprechen.
- Keine Fotos, Logos oder Texte aus dem Google-Profil des Betriebs.
- Keine Menschen und Gesichter auf Bildern.
- Keine Bilder unter "Referenzen", "Projekte" oder "Unsere Arbeiten".
- Leistungen, die nicht in den Fakten stehen, bekommen sichtbar "Beispiel".

GESTALTUNG (Startrichtung)
Idee: "Die Wand ist die Leinwand." Farbe als Material: große ruhige
Wandflächen, ein Farbfächer, die scharfe Kante von Abklebeband.
Farben, geschlossene Palette, keine weiteren:
  Kalkweiß  #F3F4F1  Grund
  Anthrazit #23262A  Text und ein dunkler Kontaktabschnitt
  Grau      #5B6067  Zweittext
  Petrol    #0F5C63  einziger Akzent: Anruf-Knopf, Links, Fokus-Ring
  Fächertöne nur als Fläche, nie mit Text darauf:
  Ocker #C8962E, Salbei #8FA58C, Taubenblau #6F8FAF
Nicht verwenden: Creme, Terrakotta, Verläufe, Lila, Neon, Glas-Effekte.
Schrift: eine kräftige Grotesk für Überschriften (Vorschlag: Familjen Grotesk
oder Schibsted Grotesk) und eine gut lesbare Textschrift (Vorschlag: Work Sans).
Nur OFL-Schriften, selbst gehostet als WOFF2, nur lateinische Zeichen,
höchstens 2 Dateien. Nicht: Inter, Roboto, Space Grotesk, Fraunces,
Instrument Serif. Kein Link zu Google Fonts.
Typografie: H1 sehr groß (clamp, etwa 44 px am Handy bis 96 px am Desktop),
Zeilenhöhe 1,0 bis 1,05, leicht enge Laufweite. Fließtext 17 bis 18 px.
<html lang="de"> und hyphens: auto für lange Wörter.
Keine Versal-Etiketten über Überschriften, kein farbiges oder kursives
Einzelwort in Überschriften, keine Pfeile auf Knöpfen.
Formen: Knöpfe 6 px Radius, Bilder und Flächen 0 px, Trennung durch 1-px-Linien
statt Schatten. Abstände nur aus 8, 16, 24, 32, 48, 64, 96, 128 px.

AUFBAU (in dieser Reihenfolge)
1. Hero, links ausgerichtet: H1 mit Gewerk und Stadtteil, zum Beispiel
   "Malerbetrieb in {stadtteil}". Darunter Straße und Öffnungszeiten.
   Großer Knopf "{telefon} anrufen" (tel:-Link), ruhiger zweiter Knopf
   "Anfrage stellen" (Sprung zum Kontakt). Daneben oder darunter der
   Farbfächer als großes grafisches Objekt aus CSS oder SVG, kein Foto.
2. Signatur-Abschnitt "Farbwirkung": eine stilisierte Raumskizze als SVG
   (Linien, nicht fotorealistisch). Darunter 4 bis 5 Farbknöpfe als
   Radio-Buttons mit Beschriftung. Ein Tippen färbt die Wand um, nur mit CSS
   (:has() und einer CSS-Variable). Hinweis darunter: "Beispieltöne, keine
   Farbberatung". Tastatur muss funktionieren.
3. Leistungen als Liste mit Linien, nicht als drei gleiche Karten.
4. Ablauf in 4 echten Schritten: Anruf, Besichtigung vor Ort, schriftliches
   Angebot, Ausführung. Nur hier Nummern verwenden.
5. Platzhalter "Ihre Projekte": 3 gestaltete Rahmen mit Abklebeband-Kante,
   klar als Platz für echte Fotos erkennbar. Dazu ein Platzhalter für das
   Foto des Inhabers.
6. Einsatzgebiet: Stadtteile nur aus den Fakten. Keine eingebettete Karte.
7. 8 häufige Fragen zum Malern als details/summary. Bei Preisfragen ein
   gestalteter Platz für einen echten Preisrahmen, keine Zahl.
8. Kontaktabschnitt in Anthrazit: sehr große Telefonnummer, Öffnungszeiten,
   Adresse.
Am Handy: feste Leiste unten "Anrufen", 56 px hoch, mit
env(safe-area-inset-bottom). Der body bekommt unten passenden Abstand.

BILDER
Höchstens 2 Bilder aus img/, nur Material-Nahaufnahmen ohne Menschen
(Pinselspur auf Putz, Abklebeband an einer Fensterkante). Jedes Bild bekommt
sichtbar am Bild den Text "Symbolbild, keine Arbeit von {firma}". Bei
KI-Bildern: "KI-generiertes Beispielbild, keine Arbeit von {firma}".
AVIF oder WebP, mit width und height. Das oberste Bild nie mit loading="lazy",
alle anderen mit loading="lazy" decoding="async".

BEWEGUNG (eindrucksvoll, aber ohne Ladezeit)
- Ein Auftritt beim Laden, unter 600 ms gesamt: die Blätter des Farbfächers
  fächern nacheinander auf. Die H1 ist sofort sichtbar und startet nie mit
  opacity 0.
- Ein Scroll-Moment im Signatur-Abschnitt: eine Abdeckfläche gleitet wie eine
  Farbrolle zur Seite und legt die Wandfarbe frei. Mit transform und
  animation-timeline: view(), gekapselt in
  @supports (animation-timeline: view()).
- Sonst nur Reaktion auf Hover und Tippen, 150 bis 250 ms,
  cubic-bezier(0.22, 1, 0.36, 1). Hover nur in @media (hover: hover).
- Nur transform und opacity animieren. Alles in
  @media (prefers-reduced-motion: no-preference).
- Keine Einblendung auf jedem Abschnitt, kein Parallax überall, kein
  Smooth-Scroll.

TECHNIK
Seite gesamt höchstens 500 kB, CSS höchstens 40 kB, Schriften höchstens
100 kB. Keine externen Ressourcen.
<meta name="robots" content="noindex, nofollow">.
Textkontrast mindestens 4,5:1. Tippflächen mindestens 48 × 48 px.
Kein seitliches Scrollen bei 320 px.

ARBEITSWEISE
1. Schlage zuerst 4 Richtungen vor, jede als: Grund-Hex / Akzent-Hex /
   Schrift plus ein Satz Begründung aus der Welt des Malers. Richtung 1 ist
   die Startrichtung oben. Warte auf meine Wahl.
2. Schreibe einen kurzen Token-Plan: Farben mit Rollen, Schriften mit
   Größen, ASCII-Skizze für Handy und Desktop. Prüfe ihn gegen die
   KI-Musterfamilien aus dem Skill (Creme mit Serif und Terrakotta,
   Schwarz mit Neon, Zeitungslook, gleiche Karten, Vorlagen-Zubehör).
   Sag, was du geändert hast und warum.
3. Baue die Seite.
4. Prüfe mit Playwright: Screenshots bei 390 × 844 und 1440 × 900, jeweils
   einmal normal und einmal mit reducedMotion: 'reduce'. Sieh sie dir an
   und vergrößere kritische Stellen. Kritisiere hart: Ist die Hierarchie
   klar? Brechen lange Wörter sauber um? Wirkt etwas wie eine Vorlage?
   Gibt es den einen Moment, den man jemandem zeigen will? Korrigiere.
   Höchstens 2 Runden.
5. Lass axe-core mit den Tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa
   und Lighthouse mobil laufen. Ziel: keine schweren axe-Fehler,
   Performance mindestens 90, Barrierefreiheit mindestens 95.
6. Zeig mir als Beleg: die Screenshots, die Messwerte und eine Liste aller
   Stellen, die als "Beispiel", "Symbolbild" oder Platzhalter markiert sind.
```

Für den automatischen Lauf pro Lead brauchst du nur einen kleinen Teil davon. Der Gestaltungsteil steckt dann fest in der Richtung `maler` im Code. Sonnet 5.5 bekommt nur die Fakten, die Verbote, die Liste der Textfelder mit Längengrenzen und die Anweisung, Unbekanntes als Platzhalter zu lassen.
