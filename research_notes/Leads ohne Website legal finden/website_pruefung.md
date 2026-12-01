# Website-Prüfung: Hat ein deutscher Kleinbetrieb (z. B. Dachdecker) wirklich keine eigene Website? (Stand 01.12.2026)

Scope: automatisierbare Prüfmethoden, ihre Genauigkeit, Kosten und Rechtslage, dazu eine empfohlene Prüfkette für
die Brief-Pipeline. Grundlage sind die Vorarbeiten im Repo (`research_notes/Leadauswahl drastisch verbessern/automatische_pruefung.md`
vom 17.11.2026 und `research_notes/Betriebe ohne Website Dortmund/*.md` vom 25.11.2026), der Code in
`packages/core/src` (nur gelesen) und neue Webrecherche vom 01.12.2026. Keine Rechtsberatung.

## Frage 1: Welche Signale gibt es und wie zuverlässig sind sie? (Google `websiteUri`, OSM-`website`, Verzeichnisse, Domain-Raten, Impressum-Abgleich, Parking/Baukasten, Social-only)

### Takeaway
Kein einzelnes Datenfeld beweist „keine Website“. Ein leeres Feld bei Google, OSM oder in einem Verzeichnis ist
nur ein schwacher Hinweis. Ein Feld mit Link ist ebenfalls unsicher: In einer UK-Erhebung führten rund 9 % der
Google-Website-Links ins Leere oder auf geparkte Domains. Belastbar ist nur der eigene Gegencheck: Domain-Kandidaten
per DNS vorfiltern, die Seite per HTTP abrufen und Telefon oder Anschrift auf Startseite bzw. Impressum abgleichen.
Wichtig ist auch die Grundrate: Laut Bitkom 2025 haben 94 % der Handwerksbetriebe (ab 1 Beschäftigtem) eine
eigene Website. Ein Kandidat aus „Feld leer“ hat damit eine spürbare Vorab-Wahrscheinlichkeit, doch eine
Website zu haben.

### Cited Findings
**Grundrate (wie selten ist „keine Website“ überhaupt?)**
- Bitkom Research, telefonische Befragung von 504 Handwerksunternehmen mit mindestens einem Beschäftigten, KW 23–29/2025, als repräsentativ bezeichnet: „Fast jedes Unternehmen besitzt eine eigene Webseite (94 Prozent).“ 88 % sind in Verzeichnissen wie GelbeSeiten.de oder DasOertliche.de eingetragen. 56 % haben eine eigene Social-Media-Präsenz oder werben dort (2022: 40 %). Pressemitteilung vom 23.10.2025. — [Bitkom-Presseinformation](https://www.bitkom.org/Presse/Presseinformation/Haelfte-des-Handwerks-nutzt-Social-Media)
- Ältere Zahl zum Vergleich: Eine IFH-Göttingen-Studie (2020) nennt laut Suchtreffer „rund die Hälfte“ der Handwerksunternehmen mit eigener Homepage. Methodik und Stichprobe wurden nicht geprüft, der Wert widerspricht Bitkom deutlich. — [ifh Göttingen gbh 36 2020](https://publications.goettingen-research-online.de/bitstream/2/92422/3/ifh_gbh%2036%202020.pdf)

**Google Business Profile / Places `websiteUri`**
- Beste gefundene Messung zur Qualität des Google-Website-Felds stammt aus Großbritannien (Digital Royalty, November 2026, berichtet von TechRadar Pro). Untersucht wurden 8.426 offene Google-Business-Profile in 12 Städten und 12 Branchen. 2.095 von 6.266 beanspruchten Profilen (33 %) hatten keine funktionierende Website, mit unbeanspruchten Profilen waren es 44 %. Von 5.533 Profilen mit Website-Link führten 495 (8,9 %) auf tote oder geparkte Seiten, 353 (6,4 %) nur auf Social-Media- oder Drittplattformen. Handwerk: 35 % ohne funktionierende Website (Klempner 41 %, Elektriker 38 %). Laut Artikel ist die Erhebung nicht national hochrechenbar. — [TechRadar Pro](https://www.techradar.com/pro/a-third-of-businesses-on-google-maps-have-no-working-website-and-many-of-those-that-do-are-struggling-to-keep-them-up-to-date)
- Scraper-Angebote für „Google Maps ohne Website“ (z. B. Apify-Actors) filtern allein darauf, ob im Maps-Profil eine Website eingetragen ist. — [Apify: Google Maps No-Website Leads Scraper](https://apify.com/blackfalcondata/google-maps-no-website-leads-scraper); [Apify: Missing Website Finder](https://apify.com/coregent/google-maps-missing-website-finder.md)
- Laut DreamHost-Auswertung weichen bei 53 % der Betriebe die Angaben im Google-Profil von denen auf der eigenen Website ab. Das ist ein Anbieter-Blog, die Methodik wurde nicht geprüft. — [DreamHost](https://www.dreamhost.com/blog/google-business-profile/)
- Googles kostenlose Profil-Websites (`*.business.site`, `*.negocio.site`) sind seit 05.03.2024 abgeschaltet. Bis 10.06.2024 gab es eine 302-Weiterleitung, danach „page not found“. Alte Links auf `business.site` bedeuten heute also keine Website. — [Google-Support](https://support.google.com/business/answer/7178589?hl=en-IE); [Search Engine Land](https://searchengineland.com/google-business-profile-websites-are-now-redirected-to-google-maps-438154); [SE Roundtable](https://www.seroundtable.com/google-business-profiles-websites-now-shut-down-36999.html)
- `websiteUri` gehört in Places API (New) zur Enterprise-Stufe von Place Details bzw. Text Search. Der Freibetrag liegt bei 1.000 Abrufen pro Monat. — [Google Places data fields](https://developers.google.com/maps/documentation/places/web-service/data-fields); [Google pricing categories](https://developers.google.com/maps/billing-and-pricing/pricing-categories) (zitiert nach `automatische_pruefung.md`)
- Die globale Preisliste nennt für Place Details Enterprise 20,00 $ pro 1.000 Abrufe in der ersten Stufe, danach Staffeln von 16 $ bis 1,51 $. Die Seite ist undatiert, das Suchwerkzeug fasste sie nur zusammen. — [Google Maps Platform pricing](https://developers.google.com/maps/billing/pricing)
- Rechtslage laut Projektprüfung: Die EEA-Bedingungen verbieten, Firmennamen und Adressen außerhalb der Dienste zu speichern. Gespeichert werden darf nur die `place_id`. Den Website-Flag nur flüchtig als Entscheidungssignal zu nutzen, ist ein Graubereich und erst nach Anwaltsprüfung freizugeben. — Projektdatei `/home/user/Webiste-/docs/compliance-google.md` (zitiert [Google Maps Platform EEA Terms](https://cloud.google.com/terms/maps-platform/eea))

**OpenStreetMap-Tags `website` / `contact:website`**
- Für den Anteil der OSM-Geschäfte mit Website-Tag wurde keine Studie gefunden. Zur Abdeckung von Einzelhandels-POI in zwei deutschen Bundesländern gibt es eine Studie (AGILE 2021): Die mittlere Vollständigkeit war hoch, schwankte aber je Landkreis zwischen 42 % und 100 %. — [AGILE GIScience Series 2021](https://agile-giss.copernicus.org/articles/2/20/2021/)
- Laut OSM-Wiki bleibt die Messung von Vollständigkeit eine offene Herausforderung. Tag-Anteile lassen sich über Taginfo bestimmen. — [OSM Wiki: Completeness](https://wiki.openstreetmap.org/wiki/Completeness)
- Die Projektnotiz zu Datenquellen hält fest: Ein fehlender `website`-Tag beweist nichts, und kleine Gewerke sind in OSM schwach abgedeckt. — `/home/user/Webiste-/research_notes/Leadauswahl drastisch verbessern/datenquellen.md`

**Offene Datensätze mit Website-Feld (Gegencheck zu OSM)**
- Overture Places führt `websites[]`, `socials[]`, `phones[]`, `confidence`, `operating_status` und `sources[].update_time`. Foursquare OS Places führt `website`, `tel`, `facebook_id`, `instagram`, `date_closed` und `date_refreshed`. Für Deutschland fehlen Qualitätszahlen. — [Overture Place schema](https://docs.overturemaps.org/schema/reference/places/place); [FSQ OS Places Schema](https://docs.foursquare.com/data-products/docs/places-os-data-schema) (zitiert nach `datenquellen.md`)

**Domain-Raten, DNS/HTTP, Impressum**
- Die Impressumspflicht nach § 5 DDG verlangt Anschrift und Kontaktangaben. Eine echte Betriebs-Website lässt sich deshalb fast immer über Telefon oder PLZ+Straße im Impressum belegen. — `automatische_pruefung.md` (Inferenz dort, Gesetzestext hier nicht neu abgerufen)
- Praxisbeispiel aus dem Projekt (Dortmund, Dachdecker, 25.11.2026): Für „Torsten Sonn Bedachungen“ hatten 15 geratene Domains keinen DNS-Eintrag. Verzeichnisfelder (Gelbe Seiten, 11880, werkenntdenbesten, Google-Spiegel getyourtip), E-Mail-Domain und zwei Websuchen ergaben ebenfalls nichts. Von den untersuchten Betrieben war nur bei diesem einen alle fünf Prüfungen negativ. Ein anderer Betrieb hatte eine registrierte Domain mit Platzhalterseite und wurde als „unsicher“ eingestuft. — `/home/user/Webiste-/research_notes/Betriebe ohne Website Dortmund/dach_zimmerei.md`
- Die genutzte Suchmaschine lieferte vor allem US-Ergebnisse, die Abdeckung deutscher Seiten kann lückenhaft sein. — ebenda

### Inferences
- **Grundrate:** Laut Bitkom haben 94 % der Handwerksbetriebe mit Beschäftigten eine Website. Wer also aus einer Quelle „Feld leer“ zieht, sammelt einen großen Anteil von Betrieben ein, die doch eine Website haben. Ein-Personen-Betriebe sind in der Bitkom-Stichprobe nicht enthalten, bei ihnen dürfte der Anteil ohne Website höher sein (Schätzung, nicht belegt). Folge: Jedes Signal braucht einen aktiven Gegencheck, nicht nur ein leeres Feld.
- **Fehler in beide Richtungen bei Google:** Auf ein Profil mit Website-Link kommen in der UK-Erhebung 8,9 % tote oder geparkte und 6,4 % Social-only-Links. Ein Link im Profil ist also kein sicheres Ausschlusskriterium. Betriebe mit totem Link sind sogar besonders passende Leads, wenn der Abruf den Link als tot bestätigt. Wie oft eine Website existiert, aber im Profil fehlt, misst niemand (siehe Gaps).
- **Baukasten-Seiten** (Jimdo, Wix, IONOS MyWebsite, `*.jimdosite.com`, `*.wixsite.com`) sind eigene Websites und schließen den Lead aus. So setzt es der Code bereits um. Geparkte Domains, „Coming soon“ und Provider-Platzhalter zählen nicht als Website, sind aber ein Warnsignal: Der Betrieb hat schon eine Domain und eventuell einen Anbieter.
- **Social-only** (Facebook, Instagram, Linktree ohne eigene Domain) zählt als „keine Website“ und passt zum Segment `social_only`. Instagram- und Facebook-Profile sollten wegen Login-Wall und Meta-AGB nicht automatisiert abgerufen werden. Linktree-Seiten sind öffentlich und per einfachem GET prüfbar (siehe `automatische_pruefung.md`).

### Gaps
- Keine Studie zur Vollständigkeit von `websiteUri` in Deutschland, also zum Anteil der Betriebe mit Website, bei denen das Google-Feld leer ist. Die UK-Zahl misst nur die Gegenrichtung (Link vorhanden, aber tot).
- Keine Zahl zum Anteil der OSM-Handwerks-POI in Deutschland mit `website`-Tag. Selbst messbar mit Taginfo oder einer Overpass-Abfrage auf den Dortmund-Extrakt (nicht durchgeführt).
- Keine Quelle zur Trefferquote des Domain-Ratens (`name.de`, `name-ort.de`, Umlautvarianten) bei deutschen Kleinbetrieben.
- Die Bitkom-Zahl gilt nur für Betriebe mit mindestens einem Beschäftigten. Für Solo-Betriebe wurde keine Zahl gefunden.

## Frage 2: Welche Websuche-APIs sind 2026 nutzbar, was kosten sie, und dürfen sie automatisiert genutzt werden?

### Takeaway
Von den „offiziellen“ Such-APIs der großen Suchmaschinen ist 2026 nur Brave sinnvoll: 5 $ pro 1.000 Anfragen, mit
5 $ Gratisguthaben im Monat. Die Ergebnisse dürfen dort nur im Custom-Plan gespeichert werden. Bing Search API ist
seit 11.08.2025 eingestellt. Google Custom Search JSON API ist für Neukunden geschlossen und endet am 01.01.2027.
SERP-Scraper wie SerpApi oder DataForSEO sind billig (DataForSEO ab 0,60 $ pro 1.000), lesen aber Google gegen
dessen AGB aus. Google verklagt SerpApi seit Dezember 2025. Für einen Betrieb, der rechtlich sauber arbeiten will,
ist das das schwächere Fundament. Tavily (etwa 8 $ pro 1.000) und Exa (7 $ pro 1.000) sind eigene KI-Suchindizes,
für lokale deutsche Kleinbetriebe ist ihre Abdeckung aber unbelegt.

### Cited Findings
**Brave Search API**
- Plan „Search“: „$5 per 1,000 requests“, enthält „$5 in free credits every month“ (automatisch verrechnet), 50 Anfragen pro Sekunde. Plan „Answers“: 4 $ pro 1.000 plus 5 $ pro Million Tokens, 2 Anfragen pro Sekunde. Prepaid, „No minimums, no surprise bills“. Speichern oder Training: „Yes, with a custom plan.“ Der Seitenkopf nennt widersprüchlich „Up to $20 in free calls every month“. Abgerufen am 01.12.2026. — [Brave Search API](https://brave.com/search/api/)
- Das frühere Gratiskontingent von 2.000 Anfragen pro Monat wurde laut Sekundärquellen im Februar 2026 abgeschafft. — [agentdeals.dev](https://agentdeals.dev/vendor/brave-search-api) (zitiert nach `automatische_pruefung.md`)
- Brave betreibt einen eigenen Index, die API ist für den automatisierten Abruf gedacht. Die Nutzungsbedingungen (Terms of Use) wurden nicht im Volltext geprüft (siehe Gaps).

**Google Custom Search JSON API**
- Offizielle Seite: „closed to new customers“. Bestandskunden haben „until January 1, 2027 to transition to an alternative solution“. Kosten: 100 Anfragen pro Tag gratis, danach „$5 per 1000 queries, up to 10k queries per day“. — [Google Custom Search JSON API Overview](https://developers.google.com/custom-search/v1/overview)

**Bing Web Search API**
- Bing Search API und Bing Custom Search API wurden am 11.08.2025 eingestellt (Azure-Mitteilung AZ492574). Als Ersatz nennt Microsoft „Grounding with Bing Search“ in Azure AI Agents. Rohe Suchergebnisse bekommt man dort nicht, die Anfrage verlässt die Azure-Compliance-Grenze. — [Microsoft Lifecycle: Bing Search API retirement](https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement); [The Register](https://www.theregister.com/2025/05/15/bing_search_apis_retired/); [SE Roundtable](https://www.seroundtable.com/bing-search-apis-retiring-august-11-2025-39406.html)

**SERP-Scraping-Dienste (lesen Google-Ergebnisseiten aus)**
- SerpApi, offizielle Preisseite: Free 250 Suchen pro Monat, Starter 25 $ für 1.000, Developer 75 $ für 5.000, Searcher 725 $ für 100.000. — [SerpApi Pricing](https://serpapi.com/pricing)
- DataForSEO Google Organic SERP: Standard-Queue 0,0006 $ pro SERP (0,60 $ pro 1.000, Ergebnis in etwa 5 Minuten), Priority 1,20 $ pro 1.000. Der Rechner nennt abweichend 0,0012 $, wahrscheinlich die Priority-Queue. — [DataForSEO SERP API Pricing](https://dataforseo.com/apis/serp-api/pricing); [DataForSEO Docs](https://docs.dataforseo.com/v3/serp/google/organic/overview/)
- Google verklagte SerpApi im Dezember 2025 in Nordkalifornien nach DMCA § 1201 wegen Umgehung von „SearchGuard“. Im Juli 2026 wies das Gericht laut Search Engine Land die DMCA-Ansprüche ab: Das Blockieren von Scrapern bei Ergebnissen ohne urheberrechtlich geschützte Inhalte sei keine Umgehung im Sinne des Urheberrechts. Google durfte teilweise nachbessern, das Verfahren läuft weiter. Im Oktober 2025 hatte zudem Reddit SerpApi und andere verklagt. — [Google Blog](https://blog.google/technology/safety-security/serpapi-lawsuit/); [Search Engine Land: DMCA claims dismissed](https://searchengineland.com/google-loses-key-dmca-claims-against-serpapi-in-scraping-lawsuit-483185); [The Register](https://www.theregister.com/2026/02/21/serpapi_google_scraping_lawsuit/); [IPWatchdog](https://ipwatchdog.com/2025/12/26/google-sues-serpapi-parasitic-scraping-circumvention-protection-measures/)
- Deutsche Rechtslage, aus Vorarbeit: Nach BGH I ZR 224/12 ist Screen Scraping nicht schon wegen eines AGB-Verbots unlauter. Unlauter kann es werden, wenn technische Schutzmaßnahmen umgangen werden. — [LTO](https://www.lto.de/recht/hintergruende/h/bgh-urteil-izr22412-screen-scraping-flugdaten-automatisiert-auslesen-ryanair-reiseportal) (zitiert nach `automatische_pruefung.md`)

**KI-Such-APIs mit eigenem Index**
- Tavily: 0,008 $ pro Credit (Pay-as-you-go), Basic Search 1 Credit, Advanced 2 Credits, 1.000 Gratis-Credits pro Monat ohne Kreditkarte. — [Tavily Docs: API credits](https://docs.tavily.com/documentation/api-credits.md)
- Exa: 7 $ pro 1.000 Anfragen „search with contents“ (10 Ergebnisse), Exa Deep 12 $ pro 1.000. Kein Abo, kein Mindestumsatz. — [Exa Changelog: pricing update](https://exa.ai/docs/changelog/pricing-update.md); [Exa Pricing](https://exa.ai/docs/reference/pricing)
- Claude-Websuche (Anthropic-API): 10 $ pro 1.000 Suchen plus Tokens, `user_location` DE einstellbar, `blocked_domains` möglich. — [Claude Docs: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) (zitiert nach `automatische_pruefung.md`)

### Inferences
- **Kosten pro geprüftem Lead mit einer Anfrage** (eigene Rechnung aus den Listenpreisen): Brave 0,5 ct (die ersten rund 1.000 pro Monat durch das Guthaben gratis), DataForSEO 0,06 ct, Tavily 0,8 ct, Exa 0,7 ct, Claude-Websuche etwa 1 ct plus Tokens (mit 3–4 Suchen pro Lead 3–4 ct plus Tokens). Alles weit unter den rund 1 € pro Brief. Ein verhinderter Fehlversand bezahlt also Hunderte Abfragen.
- **Rechtssicherheit:** Brave ist ein offizieller API-Vertrag mit eigenem Index. SerpApi und DataForSEO beziehen ihre Daten gegen Googles AGB, mit laufendem Rechtsstreit in den USA. Das ist kein deutsches Urteil gegen die Nutzer, aber ein vermeidbares Risiko. Für das Projekt (CLAUDE.md Regel 3: „nichts raten“, Compliance-Ansatz) bleibt Brave die Primärwahl. Die Claude-Websuche ist bereits eingebaut (`ai-research.ts`) und sinnvoll als zweite Stufe.
- **Speicherregel bei Brave:** Gespeichert wird nur das Ergebnis-Flag plus gefundene eigene URL, nicht die Trefferliste. Ob das schon „storing results“ im Sinne der FAQ ist, ist unklar. Konservativ: nur das eigene Prüfergebnis speichern, das aus dem eigenen HTTP-Abruf der Kandidatenseite stammt.

### Gaps
- Die Brave-Nutzungsbedingungen wurden nicht im Volltext gelesen. Ob sie automatisierte Massenprüfung und das Speichern abgeleiteter Flags erlauben, ist nicht verifiziert. Vor Produktivnutzung prüfen.
- Mojeek-API (eigener Index, Großbritannien): Preise und Bedingungen nicht abgerufen.
- Wie gut Brave, Tavily oder Exa deutsche Kleinbetriebs-Websites (z. B. `dachdecker-xyz.de` mit wenigen Backlinks) abdecken, ist nicht gemessen. Keine Quelle gefunden.
- Den Status von Googles nachgebesserter Klage gegen SerpApi (nach Juli 2026) konnte ich nicht bestätigen.

## Frage 3: Common Crawl und Domain-Zonenlisten (.de): machbar?

### Takeaway
Die .de-Zonendatei ist nicht zu bekommen. DENIC gibt sie grundsätzlich nicht an Dritte heraus, und NSEC3 verhindert
das Durchlaufen der Zone. Damit bleibt nur das Raten einzelner Domains plus DNS-Abfrage. Common Crawl hilft nur als
Domain-Lookup: Wurde eine geratene Domain je gecrawlt, und was stand dort? Eine Suche nach Firmennamen ist nicht
möglich. Seit April 2025 gibt es zusätzlich einen Host-Index mit einer Zeile pro Host und Crawl.

### Cited Findings
- DENIC gibt die Zonendateien „(or parts of it)“ nicht an Dritte heraus. Begründung: Die Inhalte sind über die Whois-Daten personenbeziehbar, und das Urheberrecht an der Zone wäre kein wirksamer Schutz gegen Spam und Missbrauch. — [DENIC FAQ](https://www.denic.de/en/faq/all-faqs/)
- Die .de-Zone ist mit NSEC3 (Opt-out, RFC 5155) signiert. Das soll das Auflisten des Zoneninhalts verhindern. — [DENIC DNSSEC FAQ](https://denic.de/en/faqs/faqs-about-dnssec)
- Eine Liste aller .de-Domains (DOMAINS.txt.gz) gibt es nur als Abrechnungsdatei für DENIC-Mitglieder (Registrare), nicht öffentlich. — [DENIC Doku für Mitglieder](https://docs.denic.de/en/Content/Howtos/Internationale_Mitglieder.htm)
- Common Crawl CDX-Index: „heavily rate limited“, bei Überlast droht eine vorübergehende IP-Sperre. Für Massenabfragen empfiehlt Common Crawl den Columnar- bzw. Parquet-Index (URL Index). — [Common Crawl Status](https://status.commoncrawl.org/); [Common Crawl URL Index](https://blog.commoncrawl.org/url-index) (zitiert nach `automatische_pruefung.md`)
- „Introducing the Host Index“ (23.04.2025): ein neuer Datensatz mit einer Zeile pro Web-Host und Crawl, mit Crawl-Statistiken, Statuscodes, Sprache und Bot-Abwehr-Daten. Abfragbar über AWS-Werkzeuge oder als Download. — [Common Crawl Blog: Host Index](https://blog.commoncrawl.org/blog/introducing-the-host-index)

### Inferences
- **Zone:** Ein „alle .de-Domains gegen Firmennamen matchen“-Ansatz ist legal nicht machbar. Das bestehende DNS-Vorfilter-Verfahren (NXDOMAIN gleich nicht registriert) ist der richtige Ersatz und kostet praktisch nichts.
- **Common Crawl Host Index:** Er könnte offline als Parquet-Datei für `*.de` gefiltert werden. Dann ließe sich ohne Rate-Limit nachschlagen, ob eine geratene Domain eine echte, gecrawlte Website mit HTTP 200 hat. Das ist billiger und schneller als CDX. Allerdings crawlt Common Crawl nur einen Bruchteil der Kleinbetriebs-Seiten, ein Fehlen beweist also nichts. Der Nutzen liegt vor allem in der Bestätigung „war mal echte Seite“ bei Domains, die gerade nicht erreichbar sind.
- **Namenssuche:** Common Crawl ersetzt keine Websuche.

### Gaps
- Wie viele deutsche Kleinbetriebs-Domains Common Crawl tatsächlich erfasst, ist unbekannt.
- Größe und Schema des Host-Index-Teils für `.de` wurden nicht geprüft.
- Die DENIC-Whois-Abfragelimits wurden nicht geprüft. Für die Frage „registriert ja/nein“ ist Whois wegen des DNS-Vorfilters ohnehin unnötig.

## Frage 4: Wie genau sind die Methoden? Gibt es Zahlen zu Fehlalarmen (Betrieb hat Website, Daten sagen „keine“)?

### Takeaway
Belastbare Fehlalarmquoten für Google oder OSM in Deutschland habe ich nicht gefunden. Indirekt deutet viel auf eine
hohe Rate hin: Bitkom zählt 94 % Handwerksbetriebe mit Website, OSM ist bei kleinen Gewerken lückenhaft, und in der
Dortmund-Stichprobe des Projekts blieb nach fünf Prüfungen nur ein Dachdecker ohne jeden Website-Hinweis übrig.
Die Fehlerquote der eigenen Kette muss das Projekt daher selbst messen.

### Cited Findings
- Die UK-Erhebung (8.426 Google-Profile) misst Fehler im vorhandenen Link: 8,9 % tot oder geparkt, 6,4 % nur Social- oder Drittplattform. Die Gegenrichtung (Website vorhanden, Feld leer) wird nicht gemessen. — [TechRadar Pro](https://www.techradar.com/pro/a-third-of-businesses-on-google-maps-have-no-working-website-and-many-of-those-that-do-are-struggling-to-keep-them-up-to-date)
- Dortmund-Projektstichprobe (Dach/Zimmerei, 25.11.2026): Fünf unabhängige Prüfungen pro Betrieb (Verzeichnisfeld, Google-Spiegel, E-Mail-Domain, DNS/HTTP geratener Domains, Websuche). Nur bei einem Betrieb waren alle fünf negativ, mehrere andere wurden als „geprüft und ausgeschlossen (eigene Website vorhanden)“ geführt. — `/home/user/Webiste-/research_notes/Betriebe ohne Website Dortmund/dach_zimmerei.md`
- Im Code steht selbst: Ein `none` aus der Domain-Probe „beweist NICHTS“. — `/home/user/Webiste-/packages/core/src/leads/website-probe.ts`

### Inferences
- Schätzung, nicht belegt: Leads, deren einziges Signal ein leeres OSM-Feld ist, haben eine deutlich zweistellige Fehlalarmquote. Das folgt aus 94 % Website-Quote laut Bitkom und der Dortmund-Erfahrung. Nach der vollen Kette (offene Daten, Domain-Probe, Websuche, KI-Prüfung) dürfte die Quote viel niedriger liegen, eine Zahl gibt es aber nicht.
- **Messvorschlag:** Für 50–100 Leads, die die Kette als „keine Website“ einstuft, eine manuelle Gegenprüfung machen (Google-Suche von Hand, Verzeichnisse). Dazu protokollieren, welche Stufe welchen Treffer fand. Das ergibt die echte Fehlalarmquote pro Stufe und zeigt, welche Stufen sich lohnen.
- Zusätzlicher Rückkanal nach dem Versand: Antworten wie „wir haben schon eine Website“ (Support-Kategorie) als Fehlalarm zählen.

### Gaps
- Keine Studie oder Praktikerzahl zur Fehlalarmquote von „no website“-Listen aus Google Maps oder OSM gefunden, weder für Deutschland noch international.

## Frage 5: Was macht das Projekt heute schon? (Code gelesen, nicht geändert)

### Takeaway
Das Projekt hat bereits eine mehrstufige Kette. Erstens: Website- und Social-Tags aus OSM klassifizieren. Zweitens:
Overture/FSQ-Abgleich nach Koordinate, Name und Telefon (`open-data-match.ts`). Drittens: eigene Domain-Probe mit
bis zu 60 Kandidaten, DNS-Vorfilter, HTTP-Abruf, Impressum-Abgleich und Parking-Erkennung (`website-probe.ts`).
Viertens: optionale KI-Recherche mit Claude-Websuche (`ai-research.ts`), die vier Suchwege nachweisen muss. Es fehlt
eine klassische Such-API-Stufe (z. B. Brave), und die Fehlalarmquote wird nicht gemessen.

### Cited Findings (Code, read-only)
- `/home/user/Webiste-/packages/core/src/leads/qualify.ts` → `classifyWebsite()`: Social-, Linktree- und Buchungsportal-Links gelten nicht als Website (`socialOnly`). Baukasten-Subdomains gelten ausdrücklich als eigene Website. Hat der Betrieb eine Website, wird er mit `has_website` ausgeschlossen.
- `/home/user/Webiste-/packages/core/src/providers/lead-source/overpass.ts`: übernimmt `website`/Social-Tags (`contact:instagram`, `contact:facebook`, `contact:tiktok` …) und die E-Mail-Domain (Freemail wird als `freemail` markiert).
- `/home/user/Webiste-/packages/core/src/leads/open-data-match.ts` → `ownWebsite()`: Eine Sperrliste mit rund 70 Verzeichnis-, Portal- und Social-Domains (Gelbe Seiten, 11880, werkenntdenbesten, MyHammer, Treatwell, Linktree, HWK …) zählt nicht als Website. `*.business.site` zählt ebenfalls nicht. Findet sich eine eigene Website im Overture-Datensatz, wird sie als `websiteUri` gesetzt und schließt den Lead aus.
- `/home/user/Webiste-/packages/core/src/leads/website-probe.ts` → `probeOwnWebsite()`:
  - Zuerst wird die E-Mail-Domain geprüft, dann bis zu 60 Namens-Domains. Diese entstehen aus Branchensynonymen (z. B. Dachdecker → `dach`, `bedachungen`, `dachdeckerei`), mit Stadtsuffix, Umlauten als ae/a/IDN, und die drei besten zusätzlich als `.com`/`.eu`.
  - DNS-Vorfilter `dns.lookup`, höchstens 6 Seitenabrufe, Timeout 5 s, maximal 250 KB.
  - `found` gilt nur bei Telefon- oder PLZ+Straßen-Treffer auf Startseite oder `/impressum`. `possible` gilt bei E-Mail-Domain mit echter Seite oder bei Namens-Domain mit Firmenname und Stadt.
  - Die Parking-Regex erkennt Sedo, ParkingCrew, Bodis, dan.com, „coming soon“, „hier entsteht“, „Webspace eingerichtet“ und „index of /“.
  - Aufgerufen aus `services/lead-finder.ts` (Zeile ~472).
- `/home/user/Webiste-/packages/core/src/leads/prescreen.ts`: `possible` gibt −40 Punkte („vor allem anderen prüfen“), eine eigene E-Mail-Domain −10, Social/Portal-Aktivität +15.
- `/home/user/Webiste-/packages/core/src/services/ai-research.ts`:
  - Claude sucht nacheinander nach Name+Ort, Telefonnummer, Verzeichnissen und Social-Profilen (`WEBSITE_METHODS`).
  - Strukturierte Ausgabe `ownWebsite.found/url` plus `searched.*`. Nur URLs, die die Websuche wirklich geliefert hat, gelten als Beleg.
  - Gesperrte Quellen: Google Maps, Handelsregister, northdata u. a.
  - Läuft nur mit dem Schalter `research.autoAi`, aufgerufen über `apps/worker/src/jobs/leads.ts`.
- `/home/user/Webiste-/packages/core/src/leads/acquisition.ts`: Das Recherche-Schema speichert `website.result` (`not_found|found|unknown`), `methods` und `source`. Die Freigabelogik verlangt, dass alle vier `WEBSITE_METHODS` durchlaufen wurden.
- Kein Code für Brave, SerpApi, DataForSEO oder Common Crawl gefunden (grep über `packages/core/src`).

### Inferences
- **Lücken der bestehenden Kette:**
  1. Keine günstige deterministische Suchstufe zwischen Domain-Probe und KI-Recherche. Die KI kostet pro Lead etwa 3–4 ct plus Tokens.
  2. Keine Messung der Fehlalarmquote.
  3. Ein `possible` mit toter oder geparkter Domain wird nicht als eigenes Signal „hatte Website / tote Seite“ geführt.
  4. Linktree- und Link-in-Bio-Seiten werden nicht aufgelöst, um eine dahinterliegende eigene Domain zu finden.
  5. `matchBusiness` prüft nur Telefon und PLZ+Straße. JSON-LD `LocalBusiness` und `mailto:` mit Betriebsdomain fehlen als zusätzliche Belege.
- Kleiner Hinweis zur Parking-Regex: Muster wie „wartungsmodus“ oder „website in arbeit“ können auch echte, vorübergehend gewartete Betriebsseiten treffen. Laut Code führt das dann zu `none` statt `found`. Das ist eine Inferenz aus dem Code, nicht getestet.

### Gaps
- Nicht geprüft, wie oft `research.autoAi` in Produktion läuft und welche Ergebnisse es bisher lieferte (keine DB-Abfrage, read-only Auftrag).

## Frage 6: Empfohlene Prüfkette für die Brief-Pipeline

### Takeaway
Die Kette sollte von billig zu teuer laufen, jede Stufe darf einen Lead nur ausschließen. „Keine Website“ gilt erst,
wenn alle Stufen negativ sind und der Kandidat ohnehin per Brief (rund 1 €) angeschrieben werden soll. Die Stufen 1–3
existieren bereits. Neu wären Stufe 4 (Brave) und die Messung der Fehlalarmquote.

### Cited Findings
- Kosten- und Rechtsgrundlagen siehe Fragen 1–3: Brave 5 $ pro 1.000 mit 5 $ Monatsguthaben ([Brave](https://brave.com/search/api/)), Claude-Websuche 10 $ pro 1.000 ([Claude Docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)), Google CSE endet am 01.01.2027 ([Google](https://developers.google.com/custom-search/v1/overview)), Bing ist eingestellt ([Microsoft](https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement)), Google Places nur im Graubereich (`docs/compliance-google.md`).

### Inferences (empfohlene Kette, Kosten pro Lead geschätzt)
1. **Quellfelder (0 €):**
   - Website im OSM-Tag, in der Overture-`websites` oder in FSQ `website`: erreichbar und eigene Domain → ausschließen.
   - Toter oder geparkter Link → als „tote Website“ markieren und behalten, nicht ausschließen.
   - Social-only → Segment `social_only`. Linktree- und Link-in-Bio-Seiten per GET auflösen. Eine dort verlinkte eigene Domain geht weiter in Stufe 2.
   - Bereits umgesetzt, bis auf die Behandlung toter Links und die Linktree-Auflösung.
2. **E-Mail-Domain (0 €):** Geschäftliche E-Mail-Domain abrufen. Eine echte Seite mit Telefon- oder Adress-Treffer → ausschließen. Bereits umgesetzt.
3. **Domain-Probe (0 €, rund 60 DNS-Abfragen und bis zu 6 HTTP-Abrufe):**
   - Wie bisher, mit Impressum-Abgleich.
   - Ergänzen: JSON-LD `telephone`/`address` auswerten, `www.`-Variante abrufen, und HTTP-Fehler bei existierender Domain als „unklar“ statt „none“ führen.
4. **Brave Search, eine Abfrage pro Lead (rund 0,5 ct, die ersten etwa 1.000 pro Monat durch das Guthaben gratis):**
   - Abfrage `"Firmenname" Ort`, alternativ die Telefonnummer in Anführungszeichen.
   - Top-10-URLs gegen die vorhandene Verzeichnis-Sperrliste (`NOT_OWN_SITE`) filtern. Jede verbleibende Fremd-Domain per eigenem Abruf mit `matchBusiness` prüfen.
   - Nur das eigene Prüfergebnis speichern.
   - Neu zu bauen, hinter einem `SearchProvider`-Interface (CLAUDE.md Regel 5) und mit Eintrag im Budget-Ledger.
5. **KI-Recherche (rund 3–5 ct, nur für Leads, die für Demo und Brief vorgesehen sind):**
   - Bestehendes `ai-research.ts` mit vier Suchwegen.
   - Lohnt sich laut Vorarbeit, sobald es bei mehr als etwa 5 % der Leads einen Fehlversand verhindert (`automatische_pruefung.md`).
6. **Freigabe durch den Betreiber vor dem Druck** (bereits Pflicht, CLAUDE.md §5.6): ein kurzer Blick auf die Website-Belege in der Review-Queue.
7. **Messung:**
   - Die ersten 50–100 „keine Website“-Leads manuell gegenprüfen und je Stufe die Trefferquote protokollieren.
   - Die Support-Kategorie „hat schon eine Website“ als Fehlalarm-Rückmeldung zählen.

**Bewusst nicht empfohlen:**
- SERP-Scraper wie SerpApi oder DataForSEO: AGB-Konflikt mit Google, laufender Rechtsstreit.
- Selbst gehostetes SearXNG: Es umgeht Schutzmaßnahmen der Suchmaschinen.
- Automatisierte Massenabrufe von Gelben Seiten, Das Örtliche oder 11880: § 87b UrhG und AGB.
- Instagram- und Facebook-Scraping: Login-Wall und Meta-AGB.
- Google Places `websiteUri` ohne anwaltliche Freigabe (EEA-Bedingungen).

### Gaps
- Ohne eigene Messung lässt sich nicht sagen, wie viele Fehlalarme Stufe 4 zusätzlich zu Stufe 3 findet, und ob Stufe 5 danach noch nennenswert etwas findet.
- Die Brave-AGB zu automatisierter Nutzung und abgeleiteter Speicherung sind vor dem Bau zu prüfen (siehe Frage 2).
