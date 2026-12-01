# Datenquellen für Handwerks-Leads (z. B. Dachdecker) zur Briefwerbung in Deutschland – Stand 01.12.2026

Keine Rechtsberatung. Ergänzt `docs/compliance-google.md` (Stand 22.10.2026); dort bereits Gesagtes (Google EEA Terms
3.3.2 „No Scraping“, nur `place_id` speicherbar, Rating im Brief unzulässig, OSM ODbL-Grundsätze, Overpass Fair Use,
DSGVO/§ 7 UWG-Grundlage) wird hier nicht wiederholt, sondern nur ergänzt oder präzisiert.
Recherchezeitpunkt aller Abrufe: 01.12.2026.

## Gesamtübersicht: Welche Quelle liefert was, und darf man sie für Briefwerbung nutzen?

### Takeaway
Keine einzelne Quelle liefert legal zugleich Anschrift **und** Bewertungen zum Speichern und Drucken. Rechtlich saubere
Anschriften kommen aus OSM (ODbL) oder aus gemieteten/gekauften B2B-Adressen (Listbroking); Bewertungen gibt es nur bei
Google/Yelp, deren Bedingungen Speichern und Export ausschließen. Verzeichnisse (Gelbe Seiten, Das Örtliche) verbieten
gewerbliche Adressverwertung ausdrücklich in ihren Nutzungsbedingungen.

### Cited Findings

| Quelle | Name | Anschrift | Website-Feld | Rating / Anzahl | Öffnungsstatus | Speichern + Brief erlaubt? | API | Kosten | Abdeckung Handwerk DE |
|---|---|---|---|---|---|---|---|---|---|
| OpenStreetMap (Overpass) | ja | ja (oft lückenhaft) | ja (`website`, `contact:website`) | nein | indirekt (`opening_hours`, Lifecycle-Tags) | ja, ODbL mit Namensnennung (siehe compliance-google.md) | Overpass (kostenlos, Fair Use) | 0 € | lückenhaft, Zahl für `craft=roofer` nicht ermittelt (siehe Gaps) |
| Google Places API (New) | ja (Pro-SKU) | ja (Pro bei Text Search) | `websiteUri` (Enterprise) | `rating`, `userRatingCount` (Enterprise) | `businessStatus` (Pro) | nein, nur `place_id` speicherbar (EEA Terms 3.3.2) | ja | Text Search Enterprise 35 USD/1000 nach 1000 freien/Monat [Google Pricing](https://developers.google.com/maps/billing-and-pricing/pricing) | sehr hoch (Annahme, nicht belegt) |
| Yelp Places API (ex Fusion) | ja | ja | – | ja | – | nein (Caching-Grenze, für Anzeige in Consumer-Produkten gedacht) | ja | ab 229 USD/Monat laut Yelp-Seite [Yelp Places API](https://scriptagc.wasmer.app/https_business_yelp_com/data/products/fusion) | gering in DE (Annahme) |
| Handwerksrolle (HWK) | ja (Firma) | ja | nein | nein | eingetragen = Betrieb angemeldet | nur zweckgebunden nach § 6 Abs. 2 HwO, Werbezweck unklar | nein | z. B. 10 € je Einzelauskunft (HWK Berlin) [Suchergebnis service.berlin.de](https://service.berlin.de/dienstleistung/329442/) | vollständig für zulassungspflichtige Gewerke (Dachdecker = zulassungspflichtig, Annahme) |
| Handelsregister / Unternehmensregister | ja | ja | nein | nein | nein | Abruf kostenlos, aber systematischer Aufbau paralleler Register untersagt | keine offizielle API | 0 € (seit 01.08.2022) | nur e. K./GmbH/KG etc.; die meisten Handwerker-Einzelunternehmer fehlen |
| OffeneRegister.de (Bulk) | ja | ja | nein | nein | nein | offene Daten, aber Stand Ende 2018 | Download/API | 0 € | wie Handelsregister, veraltet |
| North Data | ja | ja | teils | nein | Registerstatus | lizenziert per Vertrag | Data API | 500 €/Monat netto, 1000 Abrufe (Startup-Paket) | registerbasiert, Einzelunternehmer kaum |
| Deutsche Post Direkt / B2B-Adressanbieter | ja | ja (postalisch geprüft) | auf Produktseite nicht erwähnt | nein | nein | ja, als Miete (einmalig/Jahr/dauerhaft) für Mailings | Online-Shop | ~0,20–0,48 €/Adresse (Paketpreise, s. u.) | „rund drei Millionen“ Business-Adressen, Selektion nach WZ 2008 |
| Gelbe Seiten / Das Örtliche | ja | ja | teils | teils | teils | **nein** – „gewerbliche Adressenverwertung“ und „Auslesen der Daten“ ausdrücklich untersagt | nein | – | hoch |
| Apify-Scraper (Google Maps, Gelbe Seiten) | ja | ja | ja | ja | ja | Vertragsverstoß gegen Quell-AGB; Rechtslage s. u. | ja | nutzungsabhängig | hoch |

Belege zu den einzelnen Zeilen stehen in den folgenden Abschnitten.

### Inferences
- Für ein Verfahren „Anschrift drucken“ sind nur OSM und gemietete/gekaufte Listbroking-Adressen ohne Vertragsverstoß
  nutzbar. Bewertungen bleiben höchstens ein flüchtiges Auswahlsignal (Graubereich, siehe compliance-google.md 2.4).
- Für die Frage „hat keine Website“ ist OSM die einzige frei nutzbare Quelle mit Website-Feld; ein fehlendes Tag beweist
  aber nicht, dass es keine Website gibt (OSM ist unvollständig).

### Gaps
- Keine Quelle gefunden, die für deutsche Handwerksbetriebe legal speicherbare Bewertungsdaten liefert.
- Weitere Verzeichnisse (11880, werkenntdenbesten, MyHammer, Cylex) nicht geprüft – Nutzungsbedingungen nicht abgerufen
  (Begrenzung der Recherche-Aufrufe).

## OpenStreetMap: ODbL-Folgen für eine Lead-Datenbank und Abdeckung von craft=roofer

### Takeaway
Nichts Neues gegenüber compliance-google.md zur Lizenz; Zählung der Dachdecker in OSM ist am 01.12.2026 technisch
gescheitert (Overpass überlastet, Taginfo ohne Statistik).

### Cited Findings
- Geofabrik-Taginfo Deutschland hat für `craft=roofer` auf der Tag-Seite keine Statistik/Kombinationen angezeigt;
  Datenstand der Instanz 30.11.2026 21:26 UTC — [taginfo.geofabrik.de](https://taginfo.geofabrik.de/europe:germany/tags/craft=roofer)
- Overpass-Abfrage am 01.12.2026: `overpass-api.de` Verbindung zurückgesetzt; `overpass.private.coffee` meldete
  „Dispatcher_Client::request_read_and_idx::timeout. The server is probably too busy“ (eigener Abruf, keine URL-Quelle).

### Inferences
- Share-Alike greift nach ODbL erst, wenn die abgeleitete Datenbank öffentlich genutzt wird (bereits in
  compliance-google.md 4). Ein gedruckter Brief mit einer Anschrift ist eher ein „Produced Work“ als eine Datenbank;
  die Namensnennung im Datenschutzhinweis ist bereits umgesetzt.
- Für eine belastbare Zahl lokal mit einem Geofabrik-Extrakt `germany-latest.osm.pbf` und `osmium tags-filter nwr/craft=roofer`
  zählen statt über die öffentliche Overpass-Instanz.

### Gaps
- Anzahl `craft=roofer` in Deutschland und Anteil mit `website`/`addr:street`: nicht ermittelt.
- Vergleichswert (wie viele Dachdeckerbetriebe es in DE gibt) nicht recherchiert.

## Google Places API (New): Felder, Speicherrechte, Preise 2026

### Takeaway
Neu gegenüber compliance-google.md: konkrete SKU-Zuordnung und Preise. Schon die Felder `rating`, `userRatingCount` und
`websiteUri` machen jede Text-Search-Anfrage zur teuersten Enterprise-SKU (35 USD/1000, 1000 frei pro Monat). An den
Speicherregeln hat sich nach unserem Stand nichts geändert (EEA Terms 3.3.2: Name, Adresse, Bewertungen nicht speichern).

### Cited Findings
- SKU je Feld (Text Search New / Place Details New): `displayName` Pro / Pro; `formattedAddress` Pro / Essentials;
  `businessStatus` Pro / Pro; `types` Pro / Essentials; `websiteUri`, `rating`, `userRatingCount`,
  `nationalPhoneNumber`, `regularOpeningHours` jeweils Enterprise; `id` „Essentials (IDs Only)“ —
  [Places Data Fields](https://developers.google.com/maps/documentation/places/web-service/data-fields)
- Preise (USD je 1000, Staffel bis 100 000 / 100 001–500 000 / –1 Mio / –5 Mio / > 5 Mio) und Freikontingent pro Monat:
  Text Search Pro 5000 frei, 32,00 / 25,60 / 19,20 / 9,60 / 2,40; Text Search Enterprise 1000 frei, 35,00 / 28,00 /
  21,00 / 10,50 / 2,63; Place Details Essentials 10 000 frei, 5,00 …; Place Details Pro 5000 frei, 17,00 …;
  Place Details Enterprise 1000 frei, 20,00 / 16,00 / 12,00 / 6,00 / 1,51; Nearby Search Pro/Enterprise wie Text Search.
  „Text Search Essentials (IDs Only)“ und „Place Details Essentials (IDs Only)“: unbegrenzt kostenlos. Seite ohne
  Änderungsdatum, nennt keine eigene EEA-Preisliste — [Google Maps Platform Pricing](https://developers.google.com/maps/billing-and-pricing/pricing)
- Die EEA Service Specific Terms konnten am 01.12.2026 nicht vollständig abgerufen werden (Seite abgeschnitten) —
  [EEA Service Specific Terms](https://cloud.google.com/terms/maps-platform/eea/maps-service-terms)

### Inferences
- Kostenschätzung (Annahme: eine Text-Search-Seite liefert bis zu 20 Treffer und wird als eine Anfrage abgerechnet –
  nicht in dieser Recherche belegt): 1000 Anfragen/Monat mit Enterprise-Feldmaske kostenlos, danach 3,5 Cent je Anfrage.
- Günstigster Weg ohne Speicherverstoß: Text Search „IDs Only“ (kostenlos) → `place_id` speichern → Details nur bei Bedarf.
  Rating bleibt dabei Enterprise-Kosten (20 USD/1000 Place Details nach 1000 frei).
- Anschriften aus Google auf Briefe zu drucken bleibt nach 3.3.2 (a) (iii) unzulässig; daran ändern die Preise nichts.
- „Rating nur zum Filtern, ohne zu speichern“: weiterhin weder ausdrücklich erlaubt noch verboten (siehe
  compliance-google.md 2.4); keine neue Quelle dazu gefunden.

### Gaps
- Aktueller Wortlaut der EEA Service Specific Terms (Abruf gescheitert); ob seit 22.10.2026 Änderungen erfolgt sind, ist offen.
- Ob es für EEA-Konten abweichende Preise gibt: Preisseite sagt nichts dazu.

## Handwerkskammer-Daten (Handwerksrolle, Betriebssuche)

### Takeaway
Die Handwerksrolle ist kein frei für Werbung nutzbares Register: Auskünfte gibt es nach § 6 Abs. 2 HwO nur auf schriftlichen
Antrag mit glaubhaft gemachtem berechtigtem Interesse und mit Zweckbindung; Adresslisten nur mit genauer Zweckangabe.
Ob eine HWK Werbezwecke als berechtigt anerkennt, ist kammerabhängig und nicht belegt.

### Cited Findings
- Einzelauskunft: Antrag formlos in Textform, mit Angaben zum Betrieb, berechtigtes Interesse glaubhaft machen,
  mündliche Anträge unzulässig; Gebühr bei der HWK Berlin 10,00 € je Auskunft, auch bei Negativauskunft —
  [service.berlin.de](https://service.berlin.de/dienstleistung/329442/)
- Zweckbindung: Der Empfänger darf die Daten nur zu dem bei Antragstellung angegebenen Zweck verwenden; Adresslisten
  mehrerer Betriebe nur schriftlich per Formular mit genauer Zweckangabe; Gebühren je Kammer unterschiedlich —
  [Stadt Karlsruhe](https://web1.karlsruhe.de/service/Buergerdienste/leistung.php?id=503)
- Inhalt der Einzelauskunft: Firma, Art des eingetragenen Handwerks, Anschrift der Niederlassung (§ 6 Abs. 2–5 HwO) —
  [Hamburg Service](https://www.hamburg.de/service/info/111092694/)
- HWK Dortmund: Eintragungsformular weist darauf hin, dass Daten teilweise in der Betriebsdatenbank der Kammer gespeichert
  und im Internet veröffentlicht werden können; es gibt eine „Betriebsbörse“ (hwk-do.de/betriebsboerse, Nachfolgebörse,
  keine Handwerkersuche) — [HWK Dortmund Antrag auf Eintragung](https://hwk-do.de/wp-content/uploads/2023/06/Antrag-auf-Eintragung_01082021.pdf),
  [HWK Dortmund Mitteilungen 9/2021](https://www.hwk-do.de/wp-content/uploads/2023/01/HWK-Dortmund-9_2021.pdf)
- Gesetzestext § 6 HwO war am 01.12.2026 nicht abrufbar (HTTP 503) — [gesetze-im-internet.de](https://www.gesetze-im-internet.de/hwo/__6.html)

### Inferences
- Eine Massenabfrage der Handwerksrolle für Werbebriefe ist praktisch nicht verlässlich zu bekommen; selbst bei Erhalt
  wäre die Nutzung auf den angegebenen Zweck beschränkt. Die Handwerksrolle enthält ohnehin weder Website noch Bewertungen.
- Online-Handwerkersuchen der Kammern sind Verzeichnisse mit eigenen Nutzungsbedingungen; vor jeder automatisierten
  Nutzung einzeln prüfen.

### Gaps
- Wortlaut § 6 Abs. 2 HwO zum Werbezweck (Abruf gescheitert).
- Ob die HWK Dortmund eine öffentliche Online-Betriebssuche mit Nutzungsbedingungen betreibt: nicht gefunden.

## Handelsregister, Unternehmensregister, OffeneRegister, North Data

### Takeaway
Der Abruf ist seit 01.08.2022 kostenlos, aber das Portal begrenzt auf 60 Abrufe pro Stunde und untersagt systematische
Abrufe zum Aufbau paralleler Register. OffeneRegister-Bulk ist auf Stand Ende 2018. North Data ist lizenziert, aber teuer
und registerbasiert. Für Handwerker (meist nicht eingetragene Einzelunternehmer) taugen alle wenig.

### Cited Findings
- Seit 1. August 2022 ist der Abruf von Registerauszügen und eingereichten Dokumenten kostenlos (DiRUG) —
  [Bundestag Drucksache 20/4502](https://dserver.bundestag.de/btd/20/045/2004502.pdf)
- Portal begrenzt auf 60 Abrufe pro Stunde — [IHK Köln](https://www.ihk.de/koeln/hauptnavigation/recht-steuern/recht/gefahr-missbrauch-registerdaten-5644100);
  Nutzungsordnung untersagt laut Sekundärzitat mehr als 60 Abrufe/Stunde und systematische Abrufe zum Aufbau paralleler
  Register — [Implisense (Anbieter, Sekundärquelle)](https://implisense.com/de/ueber-uns/blog/handelsregister-api)
- Eingetragen sind Kapitalgesellschaften, Personenhandelsgesellschaften und Einzelkaufleute (e. K.); Kleingewerbetreibende
  nur freiwillig — [Service Bremen](https://www.service.bremen.de/einsicht-nehmen-in-das-handelsregister-174833)
- OffeneRegister.de (2019, OKF + OpenCorporates) als Download/API — [netzpolitik.org](https://netzpolitik.org/2019/das-handelsregister-endlich-offene-daten/);
  Datenstand „recent until end of 2018“, keine automatische Aktualisierung — [OpenSanctions](https://www.opensanctions.org/datasets/de_offeneregister)
- North Data: Startup-Paket Data API + Widget API 500 € netto/Monat, 1000 Abrufe/Monat; AGB: Mindestlaufzeit 6 Monate;
  eine andere offizielle Seite nennt Monatsgebühr plus Gebühr pro Abruf mit 5000 freien Abrufen – widersprüchlich, undatiert —
  [North Data Daten](https://northdata.de/_data), [North Data AGB](https://northdata.de/_agb)

### Inferences
- Registerdaten enthalten weder Website noch Bewertungen; sie helfen allenfalls, die Rechtsform/Existenz zu prüfen.
- Ein automatisierter Massenabruf aus handelsregister.de für eine Lead-Datenbank wäre ein Verstoß gegen die Nutzungsordnung.

### Gaps
- Lizenz der OffeneRegister-Daten nicht nachgelesen; Anteil der im Register eingetragenen Handwerksbetriebe nicht gefunden.
- Aktuelle North-Data-Preise nur per Anfrage zu klären.

## Kommerzielle Adressanbieter (Listbroking)

### Takeaway
Gemietete B2B-Adressen sind für Mailings vorgesehen und lizenziert; Preise reichen je nach Menge von wenigen Cent bis
knapp 0,50 € je Adresse. Ein Merkmal „hat keine Website“ wurde bei keinem Anbieter belegt.

### Cited Findings
- Deutsche Post Direkt: „Online Adressen mieten“, Nutzung „Einmal-, Jahres- oder dauerhafte Adressnutzung buchbar“,
  Selektion nach WZ 2008, Region, Beschäftigten, Gründungsdatum, Umsatz; „rund drei Millionen geprüfte Business-Adressen“;
  kein Mindestauftragswert im Online-Shop; Website-Feld nicht erwähnt; keine Preise auf der Seite —
  [Deutsche Post Direkt Firmenadressen](https://www.deutschepost.de/de/d/deutsche-post-direkt/firmenadressen.html)
- Deutsche Post B2B-Adresspakete (Preisliste, undatiert, nur über Suchsnippet gesehen): 1000 Adressen 479 €,
  5000 Adressen 1249 €, 10 000 Adressen 1989 € (≈ 0,48 / 0,25 / 0,20 € je Adresse) —
  [Deutsche Post PDF](https://deutschepost.de/dam/jcr:961ec30c-29bb-4266-be8b-f4b0e091a26f/dp-ddp-si-b2b-adresspakete.pdf)
- Marktplatz-Inserate: 5000 Handwerker-Adressen in einer PLZ-Region inkl. E-Mail/Telefon für 3 Cent bzw. ab 2,9 Cent je
  Adresse (ungeprüft, Herkunft und Lizenz unklar) — [auftragsbank.de](https://www.auftragsbank.de/gesuche/b2b-adressen-ab-nur-09-cent-ideal-fuer-email-marketing/93693)
- Anbieterpreisspannen in Ratgebern: 2–25 Cent je Adresse bzw. 0,05–0,15 € (Anbieter-Blogs, interessengeleitet) —
  [companydata.com](https://companydata.com/de/preise/), [scrap.io](https://scrap.io/de/firmenadressen-kaufen)

### Inferences
- Für die Dachdecker-Zielgruppe ist Listbroking (Selektion WZ 43.91 „Dachdeckerei und Zimmerei“, Annahme) die rechtlich
  klarste Quelle für druckbare Anschriften; „ohne Website“ müsste danach eigenständig geprüft werden (z. B. Domain-/Websuche),
  Bewertungen fehlen.
- Billig-Inserate mit E-Mail-Adressen deuten auf gescrapte Daten hin; für Briefe ungeeignet wegen unklarer Lizenz.

### Gaps
- Schober, AZ Direct, Beckmann, Echobot, Dun & Bradstreet: Preise und „Website vorhanden“-Merkmal nicht recherchiert
  (Begrenzung der Aufrufe).
- Datum der Deutsche-Post-Preisliste nicht verifiziert.

## Verzeichnisse (Gelbe Seiten, Das Örtliche, Yelp u. a.)

### Takeaway
Gelbe Seiten und Das Örtliche verbieten ausdrücklich die Nutzung „für gewerbliche Adressenverwertung“ und „das Auslesen
der Daten im Internet“ zu diesem Zweck. Yelp ist für Anzeige in Consumer-Produkten gedacht und kostet ab 229 USD/Monat.

### Cited Findings
- Gelbe Seiten Nutzungsbedingungen (undatiert): „Die Nutzung der ermittelten Daten ist nur zu diesem Zweck zulässig.“;
  „Jede zweckfremde Nutzung oder Verwertung ist unzulässig.“; untersagt die Verwendung „für gewerbliche
  Adressenverwertung, kommerzielle Auskunftserteilung oder als Unterlage bzw. Hilfsmittel“, „das Auslesen der Daten im
  Internet zu den vorgenannten Zwecken“ und die Nutzung „zur Zusammenstellung oder Ergänzung von Teilnehmer-, Adress- oder
  anderen Verzeichnissen“; Verfolgung „unter Ausschöpfung des Rechtsweges“ angekündigt —
  [gelbeseiten.de Nutzungsbedingungen](https://www.gelbeseiten.de/gsservice/nutzungsbedingungen)
- Das Örtliche (undatiert, „© 2026“): gleichlautende Klauseln (gewerbliche Adressenverwertung, Auslesen der Daten,
  Zusammenstellung von Verzeichnissen untersagt) — [dasoertliche.de Nutzungsbedingungen](https://www.dasoertliche.de/nutzungsbedingungen)
- Apify bietet „Gelbe Seiten Scraper“ an, ausdrücklich „not affiliated with … DTM Deutsche Tele Medien GmbH, Gelbe Seiten“ —
  [Apify](https://apify.com/automation-lab/gelbeseiten-scraper)
- Yelp Places API: 229 USD/Monat mit 30 Tagen Testphase, über 150 000 Aufrufe/Monat Vertrieb kontaktieren; gedacht für
  „consumer-facing products, displaying Yelp search and business data“ — [Yelp Places API](https://scriptagc.wasmer.app/https_business_yelp_com/data/products/fusion);
  Caching über 24 Stunden laut Drittquellen untersagt (Originalklausel nicht gesehen) —
  [openplacesapi.com](https://openplacesapi.com/blog/can-you-store-places-api-results)

### Inferences
- Selbst wenn Scraping gesetzlich nicht verboten wäre, verstößt die Lead-Nutzung gegen diese Nutzungsbedingungen; nach
  EuGH Ryanair (s. u.) können solche vertraglichen Beschränkungen wirksam sein.

### Gaps
- 11880, werkenntdenbesten, MyHammer, Cylex: Nutzungsbedingungen nicht geprüft.
- Yelp-Originalwortlaut zum Caching nicht verifiziert.

## Scraping (z. B. Apify Google-Maps-Scraper): Rechtslage in Deutschland

### Takeaway
Scraping ist in Deutschland nicht pauschal verboten (BGH Ryanair 2014: kein UWG-Verstoß, solange keine technischen
Schutzmaßnahmen umgangen werden), aber AGB-Verbote können vertraglich wirksam sein (EuGH C-30/14), und für Google bleibt
es ein klarer Verstoß gegen die Maps-Bedingungen. Dazu kommen Datenbankherstellerrecht und DSGVO bei Einzelunternehmern.

### Cited Findings
- BGH, Urt. v. 30.04.2014 – I ZR 224/12 (Ryanair): automatisiertes Auslesen von Flugdaten nicht unlauter (§ 4 Nr. 10 UWG a. F.),
  sofern keine technischen Schutzmaßnahmen überwunden werden; bloßes AGB-Verbot genügt dafür nicht —
  [LTO](https://www.lto.de/recht/hintergruende/h/bgh-urteil-izr22412-screen-scraping-flugdaten-automatisiert-auslesen-ryanair-reiseportal)
- BGH, Urt. v. 22.06.2011 – I ZR 159/10 (Automobil-Onlinebörse): Ansprüche aus § 87b Abs. 1 S. 2 UrhG verneint; Kommentar:
  bei frei zugänglichen Datenbanken bietet § 87b kaum wirksamen Schutz gegen Scraping einzelner Daten —
  [Otto Schmidt IT-Rechtsblog](https://www.otto-schmidt.de/blog/it-recht-blog/sind-datenbanken-gegen-screen-scraping-geschutzt-ITBLOG0001400.html)
- EuGH, Urt. v. 15.01.2015 – C-30/14 (Ryanair/PR Aviation): Für Datenbanken ohne Schutz nach der Datenbank-Richtlinie
  darf der Betreiber die Nutzung vertraglich beschränken (nach nationalem Recht) —
  [Osborne Clarke](https://www.osborneclarke.com/de/insights/besser-keinen-gesetzlichen-datenbankschutz-eugh-lasst-vertragliche-beschrankungen-von-datenbanknutzung-zu-wenn-die-datenbank-nicht-gesetzlich-geschutzt-ist)
- BGH-Leitentscheidungsverfahren VI ZR 10/24 (Nov. 2024) zum Scraping personenbezogener Daten —
  [MTR Legal](https://www.mtrlegal.com/bgh-legt-leitentscheidung-im-scraping-rechtsstreit-fest/index.md)

### Inferences
- VI ZR 10/24 betrifft nach unserem Kenntnisstand Schadensersatz (Art. 82 DSGVO) von Facebook-Nutzern nach einem
  Scraping-Vorfall, nicht die Zulässigkeit, Branchenverzeichnisse zu scrapen (nicht in dieser Recherche verifiziert).
- Bei großen Verzeichnissen (Gelbe Seiten, Google) ist ein Datenbankherstellerrecht (§ 87a UrhG) wahrscheinlich; die
  systematische Entnahme vieler Einträge für eine eigene Lead-Datenbank kann dann eine Entnahme eines wesentlichen Teils
  bzw. wiederholte Entnahme unwesentlicher Teile nach § 87b Abs. 1 S. 2 UrhG sein. Das unterscheidet sich vom
  Ryanair-Fall (einzelne Flugdaten auf Kundenanfrage).
- Apify-Daten von Google Maps: zusätzlich zum Datenbankrecht Verstoß gegen Google-Nutzungsbedingungen (Kontosperre,
  Vertragsansprüche), und die DSGVO-Pflichten (Art. 14) bleiben voll bestehen. Für ein Geschäft, das auf Vertrauen und
  § 5 UWG-Sauberkeit setzt, nicht empfehlenswert.

### Gaps
- Volltext von I ZR 224/12 und C-30/14 nicht selbst gelesen (nur Sekundärquellen).
- Keine neuere deutsche Rechtsprechung (2025/2026) speziell zu Google-Maps- oder Verzeichnis-Scraping für Werbung gefunden.
