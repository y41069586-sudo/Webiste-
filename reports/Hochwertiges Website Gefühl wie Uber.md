# Strenge Regeln erzeugen das Uber-Gefühl

Eine Website wirkt hochwertig, wenn sie **wenige, harte Entscheidungen trifft und diese überall gleich durchhält**. Effekte machen das nicht. Uber ist dafür das beste Beispiel. Das offene Design-System von Uber nutzt eine einzige Schriftfamilie, Schwarz, Weiß und elf Grautöne, genau ein Blau für Aktionen, ein Raster aus 4-Pixel-Schritten, 8 px runde Knöpfe, eckige Karten und haarfeine Linien statt Schatten ([Base Web](https://github.com/uber/baseweb/blob/main/src/themes/shared/borders.ts)). Stripe, Vercel, Linear, Airbnb und Apple folgen demselben Muster. Das ist wichtig, weil Menschen eine Seite in **17 bis 50 Millisekunden** bewerten. Am schönsten finden sie Seiten, die **einfach aufgebaut** sind und **so aussehen, wie man es erwartet** ([Tuch et al. 2012](https://research.google.com/pubs/archive/38315.pdf)). Der KI-Look entsteht dagegen aus gehäuften Standardmustern. Die aktuelle Seite seitenwerk.world trägt viele davon: Serif-Überschrift mit blauem Akzentwort, Punktraster, Mono-Etiketten in Großbuchstaben, Punkt am Ende jeder Überschrift, Pillen-Knöpfe, weiche Schatten und 42 Elemente, die beim Scrollen einblenden. Fast alles davon sollte weg. Was bleibt, ist eine ruhige Seite in Schwarz und Weiß mit großer Schrift, einem schwarzen Anruf-Knopf, echten Bildern fertiger Entwürfe und kurzen Bewegungen unter 300 ms. Eine Lücke bleibt offen: Keine Studie misst, ob der KI-Look Anrufe kostet. Die Regeln am Ende beruhen auf Design-Systemen, Wahrnehmungsforschung und Expertenkonsens. Einen A/B-Test gibt es dazu nicht.

Stand der Recherche: 06.12.2026. Die Zahlen zu Uber, Stripe und Vercel stammen aus offenem Quellcode und aus dem echten CSS der Seiten, nicht aus Nachbauten Dritter.

## Der erste Eindruck fällt in 50 Millisekunden

Menschen entscheiden sehr schnell, ob eine Seite gut aussieht. In einer bekannten Studie gaben Testpersonen nach **50 ms** fast dasselbe Urteil ab wie nach 500 ms. Das Urteil nach 500 ms und das ohne Zeitlimit hingen mit **r = 0,98** zusammen ([Lindgaard et al. 2006](https://tandfonline.com/doi/abs/10.1080/01449290500330448)). Eine Studie der Uni Basel mit Google fand Effekte sogar schon nach **17 ms**. Zwei Dinge zählten: wie unruhig eine Seite ist und wie sehr sie dem typischen Bild ihrer Art entspricht. Das Ergebnis ist eindeutig: **Seiten mit wenig Unruhe und vertrautem Aufbau wurden als sehr ansprechend bewertet** ([Tuch et al. 2012](https://research.google.com/pubs/archive/38315.pdf)).

Das Aussehen entscheidet auch über Vertrauen. In der Stanford-Studie mit **2.684 Personen** ging es in **46,1 % der Kommentare** um das Design. Kein anderer Punkt kam so oft vor ([Consumer Reports WebWatch / Stanford](https://advocacy.consumerreports.org/research/how-do-people-evaluate-a-web-sites-credibility)). Fachleute achteten viel weniger auf das Design. Laien dagegen sehr. Handwerker sind beim Thema Website Laien. Für sie zählt der Look also besonders. Dazu kommt der Effekt „schön wirkt bedienbar“: Schöne Oberflächen werden auch für leichter bedienbar gehalten. Nutzer verzeihen dann kleine Fehler, aber keine großen ([NN/g](https://www.nngroup.com/articles/aesthetic-usability-effect/)).

Daraus folgt etwas Überraschendes. Hochwertig heißt **nicht ungewöhnlich**. Eine Seite mit Logo oben links, klarer Überschrift, einem Knopf und viel Weißraum wirkt besser als ein kreatives Experiment. Uber, Stripe und Apple sehen nicht deshalb teuer aus, weil sie etwas Neues erfinden. Sie sehen teuer aus, weil jedes Detail stimmt. Eine harte Zahl zum Umsatz gibt es dazu nicht. Keine der Studien misst, wie viele Käufe mehr durch besseres Design entstehen. Zahlen wie „X % verlassen eine Seite wegen schlechtem Design“ sind nicht belegt. Sie gehören deshalb auch nicht auf die eigene Seite (§ 5 UWG).

## Uber und Co. arbeiten mit wenigen, strengen Zahlen

Die großen Marken nutzen fast dieselben Regeln. Der Unterschied zu einer Vorlage liegt in der Strenge. Es gibt keine Werte „irgendwo dazwischen“.

### Eine Schrift, zwei Rollen

Uber hat eine eigene Schrift: **Uber Move** für Überschriften und **Uber Move Text** für kleine Texte ([MCKL](https://mckltype.com/custom/uber)). Überschriften stehen in Gewicht **700**, Fließtext in 400. Die Größen im Code sind klar gestuft: Fließtext **16/24** und **18/28** (Größe/Zeilenhöhe in px), Überschriften von 20/28 bis 40/52, große Anzeigen bis **96/112** ([Base Web Typografie](https://github.com/uber/baseweb/blob/main/src/themes/shared/typography.ts)). Airbnb hat mit **Cereal** ebenfalls eine eigene Schrift bauen lassen, damit „vom Plakat bis zum Knopf“ alles gleich klingt ([Airbnb Design](https://airbnb.design/working-type)). Apple rät, möglichst wenige Schriften zu mischen, weil zu viele eine Oberfläche „schlecht gestaltet“ wirken lassen. Sehr dünne Schnitte soll man meiden ([Apple HIG](https://developer.apple.com/design/human-interface-guidelines/typography)).

Große Überschriften stehen bei allen eng. Vercel setzt 72 px mit Zeilenhöhe 72 px und **−0,06 em** Laufweite. Bei 32 px sind es nur noch −0,04 em ([Vercel](https://vercel.com/geist/typography)). Stripe nutzt bei großen Titeln Zeilenhöhe 1,1 bis 1,2 und −0,01 bis −0,02 em ([stripe.com](https://stripe.com/)). Je größer die Schrift, desto enger. Linear nutzt `text-wrap: balance`, damit Überschriften gleichmäßig umbrechen ([Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)). Das geht inzwischen in allen großen Browsern ([MDN-Daten](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/text-wrap-style.json)).

### Fast keine Farbe

Bei Uber trägt Schwarz-Weiß die Marke. Grautöne machen die Ordnung. Farbe kommt nur, wenn sie etwas bedeutet: Blau **#276EF1** für Aktionen, Grün und Rot für Status ([Base Web Farben](https://github.com/uber/baseweb/blob/main/src/tokens/color-primitive-tokens.ts)). Bei einer Umfrage zum Rebranding 2018 verbanden laut Uber **88 %** die Marke mit Schwarz. Ein Leitsatz hieß „Embrace black“ ([Uber Design](https://www.uber.com/careers/design/work/2018-redesign), nur als Suchauszug geprüft). Vercel und Stripe meiden reines Schwarz für Text. Vercel nutzt etwa **#171717** auf Weiß und **#FAFAFA** als zweite Fläche ([vercel.com](https://vercel.com/)). Stripe nutzt ein sehr dunkles Blau **#061B31** und genau eine Markenfarbe ([stripe.com](https://stripe.com/)). Stripe baut seine Farbstufen so, dass jede Kombination den Kontrast nach WCAG sicher schafft ([Stripe Blog](https://stripe.com/blog/accessible-color-systems)). Linear hat beim Umbau bewusst **weniger Akzentfarbe** eingemischt, „für einen neutraleren, zeitlosen Look“. Zuerst klärte Linear die Ordnung nur mit Schwarz und Weiß ([Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)).

### Abstände im 4-Pixel-Raster

Alle Systeme bauen auf **4 px** auf. Uber nutzt kleine Schritte bis 24 px und dann große Sprünge: **48, 64, 96, 128, 192 px** ([Base Web Abstände](https://github.com/uber/baseweb/blob/main/src/themes/shared/sizing.ts)). Stripe setzt zwischen Abschnitten **48 bis 96 px**, je nach Bildschirm ([stripe.com](https://stripe.com/)). Ubers Raster ist höchstens **1280 px** breit, mit Rändern von **16 px** am Handy und **64 px** am Desktop ([Base Web Raster](https://github.com/uber/baseweb/blob/main/src/themes/shared/grid.ts)). Linear beschreibt die Wirkung genauer Ausrichtung so: Man spürt sie nach ein paar Minuten, man sieht sie nicht sofort ([Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)). Genau das ist das „teure Gefühl“.

### Kleine Ecken, Linien statt Schatten

Uber rundet Knöpfe und Eingabefelder mit **8 px**. Karten, Dialoge und Hinweise haben **0 px**, also gar keine Rundung. Nur kleine Schlagwort-Etiketten sind pillenförmig. Trennlinien sind **1 px Schwarz mit 4 bis 24 % Deckkraft**, nie farbig ([Base Web Ränder](https://github.com/uber/baseweb/blob/main/src/themes/shared/borders.ts)). Vercel nutzt Schatten fast nur als scharfe Fokus-Ringe von 2,5 bis 4 px ([vercel.com](https://vercel.com/)). Linear zeigt Ebenen über Helligkeitsstufen, nicht über Schatten ([Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)).

| Bereich | Uber Base | Vercel | Stripe | Gemeinsame Regel |
|---|---|---|---|---|
| Schrift | Uber Move, 700 / 400 | Geist, 600 / 400 | Söhne, 300 | eine Familie, zwei Gewichte |
| Fließtext | 16/24, 18/28 | 16/24, 18/28 | – | 16–18 px, Zeilenhöhe 1,5 |
| Große Titel | bis 96/112 | 72/72, −0,06 em | ca. 1,1, −0,02 em | eng gesetzt, negative Laufweite |
| Textfarbe | #000 | #171717 | #061B31 | fast schwarz |
| Akzente | ein Blau | ein Blau | ein Violett | genau einer |
| Knopf-Radius | 8 px | – | – | klein und überall gleich |
| Trennung | 1 px, 4–24 % Schwarz | Ringe statt Weichzeichner | – | Linien statt weicher Schatten |

## Bewegung fühlt sich nur unter 300 Millisekunden nach App an

Das „App-Gefühl“ von Uber kommt vor allem von **sofortiger Reaktion**. Unter **0,1 Sekunden** fühlt sich eine Reaktion direkt an. Bis 1 Sekunde bleibt man im Fluss ([NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/)). Die meisten Animationen sollen **100 bis 500 ms** dauern. Kleine Rückmeldungen wie ein Schalter brauchen etwa **100 ms**, große Wechsel **200 bis 300 ms**. NN/g warnt: Animationen sind viel öfter zu lang als zu kurz. Ab **500 ms** fühlen sie sich zäh an. Je öfter man eine Animation sieht, desto kürzer muss sie sein. Parallax und Scroll-Tricks nennt NN/g „frustrierend“ und „schwindelig“ ([NN/g](https://www.nngroup.com/articles/animation-duration/)).

Die Design-Systeme sagen dasselbe in Zahlen. IBM Carbon gibt Knöpfen **70 ms**, Überblendungen **110 ms**, kleinen Ausklappern **150 ms** und großen **240 ms** ([Carbon](https://carbondesignsystem.com/elements/motion/overview/)). Googles Material nutzt Stufen von 50 bis 400 ms für normale Bedienung ([Material](https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md)). Uber hat eine Kurve namens `easeDecelerate`: **cubic-bezier(0.22, 1, 0.36, 1)**. Sie startet schnell und landet weich ([Base Web Animation](https://raw.githubusercontent.com/uber/baseweb/main/src/themes/shared/animation.ts)). Genau diese Kurve steht schon in der aktuellen Datei `apps/launch/src/styles.css` als `--ease`. Sie kann bleiben. Material verbietet außerdem, dass Farbe oder Deckkraft „überschwingen“ ([Material](https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md)). Hüpfeffekte bei Farben wirken also billig.

Animiert werden nur `transform` und `opacity`. Dann verschiebt sich das Layout nicht ([web.dev CLS](https://web.dev/articles/cls)). Wer Bewegung im System ausgeschaltet hat, bekommt sie über `prefers-reduced-motion` nicht. MDN empfiehlt, Zoom und Schwenks durch ein sanftes Überblenden zu ersetzen ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)).

### Tempo ist Teil der Qualität

Eine schnelle Seite fühlt sich hochwertig an. Google misst das mit drei Werten am Handy: **LCP höchstens 2,5 s** (größtes Element sichtbar), **INP höchstens 200 ms** (Reaktion auf Tippen), **CLS höchstens 0,1** (nichts springt) ([web.dev](https://web.dev/articles/vitals)). Das Hauptbild oben darf **nie** verzögert geladen werden. Es bekommt `fetchpriority="high"` und ein modernes Format wie AVIF oder WebP ([web.dev LCP](https://web.dev/articles/optimize-lcp)). Schriften sind ein großes Risiko. Weniger Schriften, WOFF2-Dateien und nur die nötigen Zeichen helfen. `size-adjust` an der Ersatzschrift verhindert Sprünge ([web.dev Fonts](https://web.dev/articles/font-best-practices)). Eine Studie von Deloitte im Auftrag von Google fand **8,4 % mehr Käufe** im Handel bei 0,1 s schnellerer Handyseite ([web.dev](https://web.dev/case-studies/milliseconds-make-millions)). Die Zahl stammt aus großen Online-Shops, ist von Google bezahlt und sechs Jahre alt. Sie zeigt eine Richtung, keine Prognose für SeitenWerk.

### Das Handy entscheidet

Das Gefühl einer App entsteht auch durch Daumen-Ergonomie. Apple verlangt Tippflächen von mindestens **44 × 44 pt** ([Apple](https://developer.apple.com/design/tips)). Google verlangt **48 × 48 dp** mit **8 dp** Abstand ([Android](https://support.google.com/accessibility/android/answer/7101858)). Die gesetzliche Untergrenze nach WCAG 2.2 AA liegt bei 24 px ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). Eine Beobachtung von Steven Hoober zeigt: **49 %** halten das Handy mit einer Hand ([UXmatters](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php)). Hoober warnt aber selbst, die klassische Daumenzonen-Grafik nicht als einzige Regel zu nehmen. Eine feste Leiste unten mit „Anrufen“ ist das App-typischste Muster überhaupt. Eine Studie, die ihren Nutzen misst, gibt es nicht. `100vh` ist am Handy zu hoch. `100svh` passt besser ([web.dev](https://web.dev/blog/viewport-units)). Eingabefelder brauchen mindestens **16 px** Schrift, sonst zoomt das iPhone hinein ([Rick Strahl](https://weblog.west-wind.com/posts/2023/Apr/17/Preventing-iOS-Textbox-Auto-Zooming-and-ViewPort-Sizing)).

## Die aktuelle Seite trägt den zweiten KI-Kanon

KI-Seiten sehen gleich aus, weil Modelle die „sicheren“ Entscheidungen aus ihren Trainingsdaten wählen. Anthropic nennt das selbst „distributional convergence“ ([Anthropic](https://claude.com/blog/improving-frontend-design-through-skills)). Adrian Krebs hat 1.590 neue Websites maschinell geprüft. **22 %** zeigten vier oder mehr typische Muster, **32 %** zwei bis drei ([Krebs](https://adriankrebs.ch/blog/design-slop/)). Ein einzelnes Muster beweist nichts. Die **Häufung** verrät die Vorlage.

Es gibt zwei Wellen. Die **erste Welle** ist der Startup-Look: lila Verlauf, Schrift Inter, zentrierter Kopfbereich mit kleinem Pillen-Etikett, drei gleiche Icon-Karten, Zahlenleiste und Glas-Effekt ([925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)). Die **zweite Welle** entsteht, wenn man der KI die erste verbietet. Dazu gehören Creme-Grund mit Serif und Terrakotta, fast Schwarz mit einem Neon-Akzent und Zeitungs-Layouts mit Haarlinien ([DEV über Anthropics Skill](https://dev.to/kenimo49/anthropic-rewrote-frontend-design-skill-3-ai-design-cliches-named-with-hex-codes-22m4)). Dazu kommt das „Vorlagen-Zubehör“: **gesperrte Versal-Etiketten über jeder Überschrift, kleine Mono-Labels, ein farbig hervorgehobenes Wort in der Überschrift, Nummern 01/02/03 ohne echten Ablauf, alles mit `rounded-2xl` und einem weichen Schatten, und dieselbe Einblendung auf jedem Abschnitt** ([Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/)). Krebs prüft auch auf ein kursives Serifen-Akzentwort, Versal-Labels, große Leucht-Schatten und Glas-Effekte ([Krebs](https://adriankrebs.ch/blog/design-slop/)).

Die aktuelle Seite in `apps/launch/src/` trifft viele dieser Punkte. Das zeigt ein Blick in `index.html` und `styles.css`. Die Tabelle sagt, was weg muss und was bleiben darf.

| Merkmal heute | Beleg im Code | Urteil | Warum |
|---|---|---|---|
| Fraunces-Serif in Überschriften | `--serif: 'Fraunces'` | **weg** | Serif-Display als Standard gehört zur zweiten Welle. Fraunces gilt als Ersatz-Modeschrift ([Spot the Slop](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c)) |
| Blaue Akzentwörter in Überschriften | `<em>` in fast jeder H2 | **weg** | farbiges Akzentwort ist ein klar benanntes Muster |
| Punktraster im Hintergrund | `radial-gradient(...) 0 0 / 22px 22px` | **weg** | Deko ohne Bedeutung, macht die Fläche unruhig. Als KI-Muster nur schwach belegt |
| Mono-Etiketten in Großbuchstaben | `--mono: 'JetBrains Mono'` | **weg** | „Template chrome“ laut Capital and Compute |
| Punkt am Ende jeder Überschrift | `<span class="dot">.</span>` | **weg** | Rhythmus statt Inhalt. Die Quellen nennen ihn nicht ausdrücklich, er wirkt aber wie dasselbe Deko-Muster |
| Runde Karten mit weichen Schatten | Radius 14–18 px, `box-shadow` | **weg** | „Card kit“. Uber nutzt 0 px und 1-px-Linien |
| Blaue Pillen-Knöpfe | `border-radius: 999px` | **weg** | Uber nutzt 8 px. Pillen nur für kleine Etiketten |
| Leucht-Verläufe im Kopfbereich | zwei `radial-gradient`-Glows | **weg** | Glow ist erste Welle |
| Milchglas-Effekt | `backdrop-filter: blur()` zweimal | **weg** | Glassmorphism ist erste Welle und kostet Rechenzeit |
| Einblenden beim Scrollen | `data-reveal` an 42 Stellen | **weg** | „Motion on everything“, NN/g-Regel zur Häufigkeit |
| Gedankenstriche im Fließtext | z. B. im Satz unter der H1 | **ersetzen** | gehäuft ein bekanntes Textsignal |
| Hanken Grotesk | `--sans` | **behalten** | nicht auf den Muster-Listen, schon eingebunden |
| Kurve `cubic-bezier(0.22, 1, 0.36, 1)` | `--ease` | **behalten** | ist genau Ubers `easeDecelerate` |
| Telefon als `tel:`-Link, Block für reduzierte Bewegung, WebP-Bilder | vorhanden | **behalten** | richtig und schnell |

Auch der Text verrät Vorlagen. Typisch sind „Nicht nur X, sondern auch Y“, Dreierketten, Werbefloskeln und vage Zahlen ([Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing); [t3n](https://t3n.de/news/ki-texte-erkennen-floskeln-buzzwords-gedankenstriche-chatgpt-1745388/)). Knöpfe sollen sagen, was sie tun. „Jetzt starten“ sagt nichts. Jede Zahl ohne Quelle wird gelöscht ([Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/)). Das passt genau zu § 5 UWG.

Wichtig ist eine Falle. Wer nur Muster verbietet, landet beim nächsten Standard ([Anthropic](https://claude.com/blog/improving-frontend-design-through-skills)). Auch der Uber-Look kann zur Vorlage werden: „Fast Schwarz plus ein greller Akzent“ steht schon auf der Liste der zweiten Welle. Deshalb kein Neon-Grün, kein Signal-Orange und kein dunkler Grund für die ganze Seite. Echt wird die Seite erst durch **echte Inhalte**. Anthropic rät: „Spend your boldness in one place“, also nur **ein** mutiges Element ([DEV über Anthropics Skill](https://dev.to/kenimo49/anthropic-rewrote-frontend-design-skill-3-ai-design-cliches-named-with-hex-codes-22m4)). Für SeitenWerk ist das die große, schwarze Telefonnummer.

## Echte Entwürfe zeigen statt Fotos von Handwerkern

Stripe, Linear und Vercel zeigen auf ihren Seiten **das Produkt selbst** ([Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)). Uber und Airbnb zeigen echte Fotos von Menschen und Orten. Die genauen Bildregeln von Uber und Airbnb ließen sich nicht abrufen. Das Produkt von SeitenWerk ist eine fertige Website. Die beste Bildsprache sind also **echte Bildschirmfotos echter Entwürfe**, am Handy (390 × 844) und am Desktop (1440 × 900). Solche Dateien liegen schon im Projekt (`img/maler-phone.webp`, `img/fliesen-desktop.webp` und weitere) und unter `muster/`. Weil es Musterbetriebe sind, müssen sie als **„Beispiel“** markiert sein. Sonst entsteht ein falscher Eindruck.

Stockfotos von lächelnden Handwerkern helfen nicht. Im Blickverlauf-Test von NN/g wurden dekorative Stock-Menschen übersehen. Fotos echter Mitarbeiter wurden dagegen **10 % länger** angeschaut als die Texte daneben, obwohl die Texte **316 % mehr Fläche** hatten ([NN/g](https://www.nngroup.com/articles/photos-as-web-content/)). Ein echtes Foto des Betreibers wäre also stark. Ob es eins geben soll, ist eine Entscheidung des Betreibers. Bisher gilt: kein persönliches Foto. KI-Bilder von „fertigen Arbeiten“ sind tabu.

Vertrauen entsteht außerdem durch Fehlerfreiheit, offene Angaben und Belege von außen. Tippfehler und kaputte Links schaden sofort. Bewertungen von fremden Seiten wirken stärker als Lob auf der eigenen Seite ([NN/g](https://www.nngroup.com/articles/trustworthy-design/)). SeitenWerk hat noch keine Bewertungen. Also gibt es keinen Abschnitt mit Kundenstimmen, keine Sterne und keine Zahlenleiste. Eine Handwerker-Agentur aus Dresden sagt es so: „Eine klar strukturierte Seite mit sichtbarer Telefonnummer schlägt jede aufwendige Animation.“ ([Kopf und Stift](https://kopfundstift.de/webdesign-fuer-handwerker/)). Das ist eine Meinung ohne Messung. Sie passt aber zu allem oben. Die prämierte Schreinerei Siegesmund nutzt nur zwei Farben, **#1C1C1C** und **#F8F8F8** ([Awwwards](https://www.awwwards.com/sites/siegesmund)). Auch hochwertige Handwerkerseiten setzen also auf wenig Farbe und echte Arbeit.

Eine Gegenstimme gehört dazu. Manche Entwickler sagen, gängige Muster senken die Denklast, und nicht jede Landingpage müsse besonders sein ([Hacker-News-Diskussion](https://astro-hackernews-9po.pages.dev/stories/48496483)). Das stimmt mit der Basler Studie überein: Vertraute Aufbauten wirken gut. Der Unterschied ist fein. Ein **vertrauter Aufbau** ist gut. **Vertraute Deko** wie Glow, Pillen und Akzentwörter ist das Problem.

## Fazit

Das Uber-Gefühl ist vor allem eine Frage von **Weglassen und Disziplin**. Die neue Erkenntnis für SeitenWerk: Die aktuelle Seite hat zu viele Ideen, nicht zu wenige. Jede einzelne ist hübsch. Zusammen ergeben sie genau den Vorlagen-Look, den ein Handwerker in 50 ms als „Werbung“ abheftet. Der Umbau ist deshalb vor allem ein Rückbau. Zwei Schriften fliegen raus, alle Deko-Flächen fliegen raus, 42 Einblendungen fliegen raus. Danach steht eine ruhige Seite, die schneller lädt, weil sie weniger Dateien braucht. So hängen Qualität und Tempo direkt zusammen.

Für das Geschäft hat das eine zweite Bedeutung. SeitenWerk verkauft Websites an Handwerker. Die eigene Seite ist damit das erste Arbeitsmuster, das ein Kunde sieht. Wenn sie streng, schnell und ehrlich ist, belegt sie das Können besser als jedes Versprechen. Und sie braucht dafür keine einzige unbelegte Aussage. Ob das mehr Anrufe bringt, zeigt erst der Vergleich vorher und nachher. Dafür reicht es, die Anrufe und Klicks auf den `tel:`-Link vor und nach dem Umbau zu zählen.

## Regeln für seitenwerk.world

Alle Zahlen sind für eine statische Seite aus HTML und CSS gedacht. Werte mit Quelle stehen oben im Bericht. Werte mit „(eigene Ableitung)“ sind aus den Quellen abgeleitet, aber nicht direkt belegt.

### 1. Das fliegt raus

- [ ] Fraunces und alle Serif-Überschriften
- [ ] Blaue oder kursive Akzentwörter in Überschriften (`<em>` in H1/H2 entfernen)
- [ ] Punkt am Ende von Überschriften (`.dot`)
- [ ] Punktraster-Hintergrund (`radial-gradient … 22px 22px`)
- [ ] Mono-Etiketten in Großbuchstaben über Überschriften, JetBrains Mono ganz entfernen
- [ ] Pillen-Knöpfe (`border-radius: 999px`)
- [ ] Runde Karten mit weichen Schatten (`box-shadow` mit Unschärfe)
- [ ] Leucht-Verläufe und Glows im Kopfbereich
- [ ] `backdrop-filter` (Milchglas)
- [ ] `data-reveal` und gestaffeltes Einblenden auf allen Abschnitten
- [ ] Nummern 01/02/03, wenn es keinen echten Ablauf gibt
- [ ] Zahlenleisten, Kundenstimmen, Sterne, Logo-Leisten
- [ ] Jeder Preis außer „Ansehen: 0 €“

### 2. Schrift

- [ ] Nur **eine** Familie: Hanken Grotesk (schon eingebunden). Ersatz: `system-ui, "Segoe UI", Arial, sans-serif`
- [ ] Nur **zwei** Gewichte: 400 für Text, 700 für Überschriften und Knöpfe
- [ ] Fließtext: **16/24 px** am Handy, **18/28 px** ab 768 px
- [ ] Kleiner Text (Fußzeile, Hinweise): **14/20 px**, nie kleiner
- [ ] H3: **20/28 px**, 700
- [ ] H2: **28/36 px** am Handy, **40/48 px** am Desktop, Laufweite **−0,02 em**
- [ ] H1: `font-size: clamp(2.25rem, 1.2rem + 4.5vw, 4.5rem)` (ca. 36 px am Handy, 72 px am Desktop), Zeilenhöhe **1,05**, Laufweite **−0,03 em**
- [ ] Alle Zeilenhöhen sind Vielfache von 4 px
- [ ] `h1, h2, h3 { text-wrap: balance }` und `p { text-wrap: pretty }`
- [ ] `<html lang="de">` und `hyphens: auto` für lange Wörter wie „Handwerksbetriebe“
- [ ] Textspalte höchstens **680 px** breit, das sind ca. 65 Zeichen bei 18 px (eigene Ableitung, gängige Faustregel 45 bis 75 Zeichen)
- [ ] Keine kursiven Wörter als Deko, keine Großbuchstaben-Zeilen

### 3. Farbe

- [ ] Text: **#111111** (Kontrast 18,9:1 auf Weiß)
- [ ] Hintergrund: **#FFFFFF**
- [ ] Zweite Fläche für einzelne Abschnitte: **#F5F5F5** (neutral, kein Creme-Ton)
- [ ] Zweiter Text (Hinweise, Daten): **#5E5E5E** (6,5:1 auf Weiß, 6,0:1 auf #F5F5F5)
- [ ] Linien: `rgba(0,0,0,0.10)`, Trennlinien `rgba(0,0,0,0.08)`
- [ ] Hauptknopf: **#111111** mit weißer Schrift, wie bei Uber
- [ ] Genau **ein** Akzent: Blau **#1F4FD8** (6,6:1 auf Weiß), nur für Textlinks und den Fokus-Ring
- [ ] Kein Blau in Überschriften, keine Verläufe, kein Lila, kein Neon, kein dunkler Grund für die ganze Seite
- [ ] Erst die Seite komplett in Graustufen bauen, dann den Akzent setzen (wie Linear)

### 4. Abstände und Raster

- [ ] Nur diese Werte: **4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px**
- [ ] Inhalt höchstens **1200 px** breit
- [ ] Seitenränder: **16 px** am Handy, **32 px** am Tablet, **64 px** ab 1280 px
- [ ] Abstand zwischen Abschnitten: **64 px** am Handy, **96 px** am Desktop
- [ ] Überschrift zu Text: **16 px**, Text zu Knopf: **24–32 px**
- [ ] Innenabstand von Kästen: **24 px** am Handy, **32 px** am Desktop
- [ ] Kopfbereich links ausgerichtet, nicht zentriert

### 5. Formen

- [ ] Knöpfe und Eingabefelder: **8 px** Radius
- [ ] Bildrahmen und Kästen: **0 bis 12 px**, auf der ganzen Seite gleich
- [ ] Abschnitte: **0 px**
- [ ] Trennung durch **1 px** Linie, nicht durch Schatten
- [ ] Höchstens ein Schatten auf der Seite, z. B. unter dem Handy-Bild: `0 1px 2px rgba(0,0,0,0.06)` (eigene Ableitung)
- [ ] Fokus: `:focus-visible { outline: 2px solid #1F4FD8; outline-offset: 2px }`. Nie `outline: none` ohne Ersatz
- [ ] Icons: ein einziger Satz, Strichstärke passend zur Textstärke, keine Emoji

### 6. Bewegung

- [ ] Drücken: `:active { transform: scale(0.97) }`, **100 ms**
- [ ] Loslassen und Hover: **150 ms**
- [ ] Kleine Ausklapper (Fragen, Menü): **200 ms**
- [ ] Größere Flächen: **300 ms**. Obergrenze für alles: **400 ms**
- [ ] Hereinkommen: `cubic-bezier(0.22, 1, 0.36, 1)` (Ubers Kurve, schon vorhanden)
- [ ] Verschwinden: `cubic-bezier(0.64, 0, 0.78, 0)`, etwa **70 %** der Dauer beim Hereinkommen
- [ ] Nie `linear` oder `ease` für Bewegung, nie Überschwingen bei Farbe
- [ ] Nur `transform` und `opacity` animieren
- [ ] Hover nur in `@media (hover: hover) and (pointer: fine)`
- [ ] Höchstens **ein** Bewegungsmoment auf der ganzen Seite, nur einmal beim Laden, unter **600 ms** insgesamt (eigene Ableitung)
- [ ] Keine Parallax, kein Scroll-Kapern, keine hochzählenden Zahlen
- [ ] Alle Animationen nur in `@media (prefers-reduced-motion: no-preference)`. Unter `reduce`: nur Farbwechsel bis 100 ms
- [ ] `scroll-behavior: smooth` nur ohne reduzierte Bewegung, dazu `scroll-margin-top` = Höhe der Kopfzeile

### 7. Ladezeit

- [ ] Ziel am Handy: **LCP ≤ 2,5 s**, **INP ≤ 200 ms**, **CLS ≤ 0,1**
- [ ] Hauptbild oben: kein `loading="lazy"`, dafür `fetchpriority="high"`, AVIF oder WebP, mit `width` und `height`
- [ ] Alle Bilder weiter unten: `loading="lazy" decoding="async"`, mit `width` und `height`
- [ ] `<picture>` mit AVIF, dann WebP, dazu `srcset` und `sizes`
- [ ] Schriften: nur WOFF2, nur lateinische Zeichen, nur 2 Dateien (400 und 700), nur die Überschrift-Datei vorladen
- [ ] Ersatzschrift mit `size-adjust` angleichen, damit nichts springt
- [ ] Skripte mit `defer`, keine Fremd-Skripte, keine eingebettete Karte beim Laden
- [ ] Mit Lighthouse am Handy prüfen, Ziel **≥ 90** in allen Bereichen

### 8. Handy

- [ ] Alle Tippflächen mindestens **48 × 48 px**, mindestens **8 px** Abstand
- [ ] Hauptknopf am Handy fast volle Breite, **56 px** hoch
- [ ] Feste Leiste unten mit „Anrufen“: **56 px** hoch plus `padding-bottom: calc(12px + env(safe-area-inset-bottom))`, `viewport-fit=cover` im Viewport-Tag
- [ ] `body` bekommt unten genauso viel Abstand, damit die Leiste nichts verdeckt
- [ ] Leiste ausblenden, solange der Anruf-Knopf oben sichtbar ist (IntersectionObserver)
- [ ] Kopfzeile kompakt, **56–64 px**, Höhe ändert sich beim Scrollen nicht
- [ ] Keine Kopfbereiche mit `100vh`. Wenn nötig `100svh`
- [ ] Eingabefelder mindestens **16 px** Schrift, `type="tel"` und `autocomplete`
- [ ] Kein Zoom-Verbot (`user-scalable=no` nie setzen)
- [ ] Bei **320 px** und **390 px** Breite testen: kein seitliches Scrollen, `overflow-x: clip` statt `hidden` am `body`

### 9. Bilder

- [ ] Echte Bildschirmfotos echter Entwürfe am Handy und am Desktop
- [ ] Jedes Musterbild sichtbar als „Beispiel“ markiert
- [ ] Keine Stockfotos von Menschen, keine KI-Bilder von Arbeiten
- [ ] Ein Bildstil für alle Bilder: gleicher Rahmen, gleicher Hintergrund, gleicher Radius
- [ ] Höchstens ein großes Bild pro Bildschirmhöhe

### 10. Text

- [ ] H1 sagt konkret, was SeitenWerk macht und für wen, z. B. „Website-Entwürfe für Handwerksbetriebe“
- [ ] Knöpfe sagen, was passiert: „Anrufen: 01521 968 2134“ statt „Jetzt starten“
- [ ] Die Telefonnummer ist das größte klickbare Element der Seite
- [ ] Als einziger Preis: „Entwurf ansehen: 0 €“
- [ ] Keine Zahlen ohne Beleg, keine Superlative, keine Wirkungsversprechen (§ 5 UWG)
- [ ] Keine Gedankenstriche als Satzverbinder, kein „nicht nur … sondern auch“, keine Dreierketten
- [ ] Keine Floskeln: „nahtlos“, „maßgeschneidert“, „innovativ“, „Ihr Partner für …“, „mit Leidenschaft“, „aufs nächste Level“
- [ ] Kurze Sätze in Sie-Form, so wie der Betreiber am Telefon spricht
- [ ] Impressum und Datenschutz in der Fußzeile, ohne Tippfehler, alle Links funktionieren

### 11. Prüfen vor dem Livegang

- [ ] Muster-Test: Höchstens **ein** Merkmal aus Abschnitt 1 ist noch da, und es gibt einen Grund dafür
- [ ] Graustufen-Test: Ein Screenshot in Schwarz-Weiß zeigt trotzdem klar, was wichtig ist
- [ ] 50-ms-Test: Jemand sieht die Seite eine Sekunde lang und sagt, was SeitenWerk macht
- [ ] Kontrast mit axe oder Lighthouse: Text mindestens **4,5:1**
- [ ] Anrufe und Klicks auf `tel:` vier Wochen vor und nach dem Umbau zählen

### Startwerte als CSS

```css
:root {
  --ink: #111111;
  --ink-2: #5E5E5E;
  --bg: #FFFFFF;
  --surface: #F5F5F5;
  --line: rgba(0, 0, 0, 0.10);
  --accent: #1F4FD8;
  --font: "Hanken Grotesk", system-ui, "Segoe UI", Arial, sans-serif;
  --r-control: 8px;
  --r-frame: 12px;
  --s-1: 4px; --s-2: 8px; --s-3: 12px; --s-4: 16px; --s-5: 24px;
  --s-6: 32px; --s-7: 48px; --s-8: 64px; --s-9: 96px; --s-10: 128px;
  --dur-press: 100ms;
  --dur-hover: 150ms;
  --dur-small: 200ms;
  --dur-panel: 300ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.64, 0, 0.78, 0);
}
```
