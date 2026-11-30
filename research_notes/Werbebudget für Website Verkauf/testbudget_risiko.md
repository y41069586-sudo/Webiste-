# Erster bezahlter Werbetest (Google Ads, Meta Ads): realistisches Testbudget, Verlustrisiko, Abbruchregeln und günstigere bezahlte Alternativen für Webdesign-Kunden in Deutschland (Stand 30.11.2026)

Vorbemerkung: Diese Notiz ergänzt `research_notes/Verkäufe mit 100 Euro Budget/bezahlte_anzeigen.md`,
`.../recht_und_briefe.md` (Dialogpost-Preise), `Kostenlose Kanäle für erste Verkäufe/marktplaetze.md`
(Kleinanzeigen, Fiverr, Upwork, Malt, freelancermap, MyHammer) und `Zweiter Verkaufstermin und Abschluss/vertrag_und_recht.md`
(§ 112 BGB, Stripe ab 13 mit Vertreter). Was dort schon belegt ist, steht hier nur als Querverweis. **Neu** sind vor allem:
Googles offizielle Lernphasen-Seite (Stand Okt. 2026), Googles 20×-Ziel-CPA-Budgetregel (Demand Gen), Meta-Überschreitung bis 25 % des
Tagesbudgets (offizielle Entwicklerdoku), WordStream-Studie 2026 (29 % der Konten ohne Conversion in 90 Tagen), Abbruchregeln 2–3× Ziel-CPA,
BNI-AGB 2026 und Beitragshöhe, Gelbe-Seiten-/Telefonbuch-Preise, ein Beispiel für Print-Anzeigenpreise.
Alles unter „Inferences“ ist Schätzung bzw. eigene Rechnung, keine belegte Zahl.

## 1. Offizielle Vorgaben: Google Smart Bidding, Meta-Lernphase, Mindestbudgets und was das für ein Testbudget heißt

### Takeaway
Google nennt auf der aktuellen englischen Hilfeseite **keine feste Conversion-Mindestzahl** mehr: Der Status „Lernt“ dauert höchstens 7 Tage, ausgewertet werden soll über 2 Conversion-Zyklen oder 2 Wochen; für Demand-Gen-Kampagnen mit Ziel-CPA empfiehlt Google ein Budget von **mindestens dem 20-Fachen des Ziel-CPA**. Bei Meta gilt laut allen Sekundärquellen weiter die Faustregel **ca. 50 Optimierungsereignisse pro Anzeigengruppe in 7 Tagen** (Meta-Originalseite war nicht lesbar). Bei einem Lead für ca. 77 € (deutscher Meta-Median) wären das rund 3.850 € pro Woche und Anzeigengruppe, also für einen Kleinsttest unerreichbar.

### Cited Findings
- Google (englische Hilfeseite „About Smart Bidding learning“): Status „Learning“ „never lasts more than 7 days“; ausgelöst nur durch strukturelle Änderungen (neue/reaktivierte Gebotsstrategie, Kampagnen/Anzeigengruppen/Keywords hinzugefügt oder entfernt, Conversion-Ziele „significantly changed“). Änderungen an Budget, Ziel, Anzeigen und Ausrichtung lösen den Status „never“ aus. „It can take up to 1 to 2 conversion cycles for performance to stabilize“; Auswertung „over 2 conversion cycles or a 2 week window (whichever is longer)“. Keine konkrete Conversion-Schwelle genannt; „low daily budgets, or narrow targeting, can slow down campaign ramp-up“ — [Google Ads Hilfe 13020501](https://support.google.com/google-ads/answer/13020501?hl=en)
- Die deutsche Fassung der Lernphasen-Seite nannte am 21.10.2026 noch den alten Wortlaut „etwa 50 Conversion-Ereignisse oder drei Conversion-Zyklen“; früher war von bis zu drei Wochen Kalibrierung die Rede — [Dr. Web, 21.10.2026](https://www.drweb.de/google-ads-smart-bidding-lernphase-sieben-tage/). Widerspruch zwischen deutscher und englischer Hilfe; die englische ist neuer.
- Die oft zitierte Schwelle „30 Conversions in 30 Tagen“ ist laut Ostend nur eine Bewertungs-Empfehlung, kein Start-Minimum; andere Ratgeber nennen sie als Faustregel. Ab Juni 2026 heißt „Conversions maximieren mit Ziel-CPA“ in der Oberfläche „Ziel-CPA“ (Suchzusammenfassung) — [Ostend Gebotsstrategien](https://ostend.digital/google-ads-gebotsstrategien/), [OMT Smart Bidding](https://omt.de/google-ads/smart-bidding), [Google Hilfe Conversions maximieren](https://support.google.com/google-ads/answer/7381968?hl=de)
- Google (Demand Gen): Für Ziel-CPA und ähnliche Strategien wird ein Budget von mindestens dem 20-Fachen des durchschnittlichen Ziel-CPA empfohlen (aus Suchzusammenfassung, Seite nicht selbst geöffnet) — [Google Ads Hilfe 14715995](https://support.google.com/google-ads/answer/14715995)
- Meta-Lernphase: Mehrere Quellen zitieren Meta sinngemäß mit „after about 50 results in the week after the ad set's last significant edit“; sonst Status „Learning Limited“ (keine Strafe, Anzeigen laufen weiter). Als „significant edit“ gelten u. a. Targeting, Platzierungen, Optimierungsereignis, Gebotsstrategie, neue Anzeige, Pause über 7 Tage, große Budget-/Gebotsänderungen (eine Quelle: Budgeterhöhung > 20 %). Jon Loomer sah zeitweise „10 Ereignisse in 3 Tagen“ im eigenen Konto, hält aber 50/7 für den offiziellen Stand — [Jon Loomer](https://www.jonloomer.com/learning-phase/), [Lebesgue](https://lebesgue.io/blog/facebook-ads-learning-phase/), [Hightouch](https://hightouch.com/blog/the-learning-phase). Die Meta-Hilfeseite selbst ([Meta Business Help 112167992830700](https://www.facebook.com/business/help/112167992830700)) war per Abruf nicht lesbar.
- Meta-Tagesbudget: offizielle Entwicklerdoku: „On days with better opportunities, up to 25% more than your daily budget may be spent“; Beträge in kleinster Währungseinheit; keine Mindestbeträge auf dieser Seite — [Meta Marketing API Budgets](https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/overview/budgets.md)
- Meta-Mindestbudget: Drittquellen nennen ca. 1 $/Tag (Impressionen/Klicks) und ca. 5 $/Tag (Conversions), bei Kostenobergrenze/Ziel-Kosten pro Ergebnis mindestens das 5-Fache des Zielwerts als Tagesbudget; Werte je Währung verschieden, Ads Manager zeigt den Mindestwert bei Eingabe an. Kein offizieller EUR-Wert gefunden — [Cropink 02.03.2026](https://cropink.com/minimum-budget-for-facebook-ads), [Vizup](https://www.tryvizup.com/blog/meta-ads-minimum-budget-requirements-2026)
- Deutsche Meta-Mediane (bereits in Vornotiz): CPL Ø ca. 76,80 €, Spanne 21,84–128,55 € — [Superads CPL Deutschland](https://www.superads.ai/facebook-ads-costs/cost-per-lead/germany)

### Inferences
- **Meta, 50 Ereignisse/Woche:** bei CPL 22 € → ca. 1.100 €/Woche; bei 77 € → ca. 3.850 €/Woche; bei 129 € → ca. 6.450 €/Woche je Anzeigengruppe. Ein Testbudget von 300–1.500 € erreicht das nie; die Anzeigengruppe bleibt „Learning Limited“. Praktischer Ausweg (Schätzung): auf ein häufigeres, vorgelagertes Ereignis optimieren (Landingpage-Aufruf, Klick auf „Beispiel ansehen“) und Leads nur zählen, nicht als Optimierungsziel nutzen.
- **Google:** Mit 20× Ziel-CPA (Googles Demand-Gen-Regel) wären bei einem Ziel-CPA von 60–150 € je Lead 1.200–3.000 € nötig. Für einen kleinen Suchtest heißt das: nicht mit Ziel-CPA starten, sondern manuelle CPC/„Klicks maximieren“ mit CPC-Obergrenze oder „Conversions maximieren“ ohne Ziel, und über mindestens 2 Wochen auswerten.
- **Faustformel für das Testbudget, wenn ein Lead N € kostet:** Für eine erste Aussage braucht man ca. 10 Leads (= 10 × N). Für einen Verkauf bei 10–25 % Lead→Kauf (nicht belegt, Schätzung aus Vornotiz) sind 4–10 Leads nötig, also 4N–10N. Bei N = 50 € heißt das 200–500 € für den ersten erwarteten Verkauf, bei N = 100 € 400–1.000 €. Break-even beim aktuellen Angebot (597 € einmalig) ist ein CAC ≤ 597 € (ohne Monatsumsatz), d. h. N darf höchstens ca. 60–150 € betragen.

### Gaps
- Meta-Hilfeseite zur Lernphase und offizielle EUR-Mindestbudgets nicht im Original gelesen.
- Googles 20×-Regel nur für Demand Gen belegt; für Suchkampagnen keine offizielle Budget-Mindestformel gefunden.

## 2. Praktiker-Empfehlungen: Testbudget, Laufzeit, Abbruchkriterien, typische Anfängerfehler

### Takeaway
Praxisquellen empfehlen für Einsteiger 300–1.000 € im ersten Monat (Vornotiz) und Optimierung erst nach 100–200 Klicks. Als Abbruchregel ist **„Ausgaben 2–3× Ziel-CPA ohne Conversion → pausieren“** üblich (bei teureren Angeboten mit langem Entscheidungsweg 4–5×), Auswertungsfenster 14–30 Tage. Das ist Praktiker-Heuristik, Google selbst nennt keine Abbruchregel. Häufigste Verlustquellen laut WordStream 2026: fehlendes oder falsches Conversion-Tracking, keine auszuschließenden Keywords, Weitgehend passende Keywords (Broad Match), unscharfe Anzeigengruppen.

### Cited Findings
- Abbruchregel: Keyword, das 2–3× Ziel-CPA ohne Conversion ausgibt, markieren/pausieren; bei hochpreisigen Angeboten oder langem Kaufzyklus 4–5× — [Optmyzr](https://www.optmyzr.com/blog/google-ads-keywords-not-converting/); weitere Anleitung: Anzeige pausieren bei ≥ 2× über Ziel, Filter „Conversions = 0“ über 14–30 Tage mit ausreichend Impressionen — [Coinis](https://coinis.com/how-to/kill-losing-google-ads), [Demand Curve](https://gp.demandcurve.com/lessons/project-optimize-google-ads) (Suchzusammenfassung; eine Quelle nennt 2.000–5.000 $ Testbudget und Pausieren von Anzeigengruppen nach 200 $ ohne Conversion)
- Google empfiehlt Experimente nacheinander statt parallel und wertet sie nach Conversions und CPA aus; eine Abbruchregel für ganze Kampagnen nennt Google nicht — [Google Ads Experimente FAQ](https://support.google.com/google-ads/answer/13826584)
- Evaluierung erst nach 2 Conversion-Zyklen oder 2 Wochen (der längere Zeitraum gilt); Zielwert nicht mehrfach innerhalb eines Zyklus ändern — [Google Ads Hilfe 13020501](https://support.google.com/google-ads/answer/13020501?hl=en), [Dr. Web](https://www.drweb.de/google-ads-smart-bidding-lernphase-sieben-tage/)
- WordStream (Feb. 2026, 251.236 Grader-Prüfungen, 15.666 Konten, Daten 01.01.–17.11.2025): Verlustursachen fehlendes/fehlerhaftes Conversion-Tracking, **25 % der Konten ohne einen einzigen negativen Keyword**, Ausrichtung auf Suchende mit geringer Kaufabsicht, Broad Match und unscharfe Anzeigengruppen. Konten mit < 1.000 $/Monat hatten 18,8 % Conversion-Rate gegenüber 14,2 % bei > 10.000 $ — [PPC Land, 04.03.2026](https://ppc.land/most-google-ads-accounts-waste-1-127-a-month-study-of-15k-accounts-finds/), [WordStream](https://www.wordstream.com/blog/google-ads-account-study)
- Ältere WordStream-Studie (2013, 500 KMU-Konten): Ø 25 % des PPC-Budgets verschwendet; weniger als die Hälfte hatte Conversion-Tracking — [Search Engine Land](https://searchengineland.com/study-finds-small-businesses-waste-25-percent-of-their-ppc-budgets-173917)
- „Klicks maximieren“ gibt das Budget für möglichst viele Klicks aus, unabhängig davon, ob daraus Kunden werden — [Lilach Bullock](https://www.lilachbullock.com/small-business-google-ads-budget-waste/) (Praktikerblog)
- Bereits in Vornotiz: Startseite als Ziel senkt Qualitätsfaktor, zu breite Region/Keywords, Suchbegriffe nicht prüfen, zu früh optimieren — [Sellwerk](https://sellwerk.de/wissenswert/google-ads-kosten), [Semrush DE](https://de.semrush.com/blog/was-ist-cost-per-click/)

### Inferences
- Vorschlag für einen ersten Test (Schätzung, an das Projekt angepasst): 1 Google-Suchkampagne, nur Dortmund, nur Exakt/Wortgruppe, Suchnetzwerk-Partner und Displaynetzwerk aus, eigene Landingpage mit Beispiel-Demos, Conversion = Formular/Anruf. Budget 300–600 € über 3–4 Wochen (ca. 10–20 €/Tag). Abbruch: (a) nach 150 € ohne einen einzigen qualifizierten Lead komplett stoppen und Suchbegriffe/Seite prüfen; (b) Keyword pausieren, sobald es ca. 2× Ziel-CPL (z. B. 2 × 60 € = 120 €) ohne Lead ausgegeben hat; (c) Gesamtstopp bei Erreichen des Testbudgets, kein Nachschießen im selben Monat.
- Meta lohnt sich als erster Test für dieses Projekt weniger (keine Lernphase erreichbar, Zielgruppe „Betrieb ohne Website“ nicht targetbar). Falls doch: 1 Anzeigengruppe, Advantage+-Zielgruppe nicht unbegrenzt bundesweit, sondern Radius Dortmund; Ziel Landingpage-Aufrufe; 150–300 € als Obergrenze.
- Dass Suchnetzwerk-Partner und Displaynetzwerk in neuen Suchkampagnen standardmäßig eingeschaltet sind, stammt aus Allgemeinwissen und wurde hier nicht neu belegt.

### Gaps
- Keine deutsche Praxisquelle mit konkreten Abbruchregeln für Webdesign-Dienstleister gefunden.
- Offizielle Google-Seite zu den Standard-Netzwerkeinstellungen (Suchnetzwerk-Partner/Display) in diesem Durchgang nicht abgerufen.

## 3. Wie viele erste Werbetests verlieren Geld, und wie hoch ist der schlimmste Verlust?

### Takeaway
Eine Quote „x % der ersten Tests verlieren Geld“ wurde **nicht gefunden**. Der beste Näherungswert: **29 % der von WordStream geprüften Google-Ads-Konten hatten in 90 Tagen gar keine Conversion** (bei > 10.000 $/Monat nur 4 %). Der schlimmste Verlust ist technisch auf das eingestellte Budget begrenzt (Google bis 2× Tagesbudget an einzelnen Tagen, Monatsdeckel; Meta bis +25 % am Tag), praktisch also der gesamte Testbetrag ohne einen Kunden.

### Cited Findings
- 29 % der Konten ohne Conversion in 90 Tagen; Median-Verschwendung 1.127,54 $/Monat (ca. 3.383 $ in 90 Tagen); 4 % ohne Conversion bei Konten > 10.000 $/Monat. Stichprobe: selbst gewählte Nutzer des kostenlosen Graders, keine reinen Anfänger — [PPC Land](https://ppc.land/most-google-ads-accounts-waste-1-127-a-month-study-of-15k-accounts-finds/)
- Ältere KMU-Zahl: 25 % des Budgets verschwendet (2013) — [Search Engine Land](https://searchengineland.com/study-finds-small-businesses-waste-25-percent-of-their-ppc-budgets-173917); ein Praktikerblog nennt 30–60 % ohne Datensatz — [Lilach Bullock](https://www.lilachbullock.com/small-business-google-ads-budget-waste/) (unbelegt)
- Google: Tagesbudget kann an einzelnen Tagen bis 100 % überschritten werden, die Monatssumme nicht (Vornotiz) — [Sellwerk](https://sellwerk.de/wissenswert/google-ads-kosten); Meta: bis 25 % über Tagesbudget — [Meta Marketing API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/overview/budgets.md)

### Inferences
- Für einen Anfänger ohne Conversion-Tracking ist „0 Kunden aus dem gesamten Testbudget“ der wahrscheinliche Normalfall, nicht der Ausnahmefall (Schätzung, gestützt auf 29 % Null-Conversion-Konten bei überwiegend erfahreneren Werbetreibenden und die Vornotiz-Rechnung von ca. 0,05–0,75 erwarteten Verkäufen je 100 €).
- Worst Case beim Test = 100 % des Testbudgets plus eigene Zeit; zusätzliche Risiken: vergessene Kampagne läuft weiter (Monatsdeckel = ca. 30,4 × Tagesbudget bei Google, aus Allgemeinwissen), automatisch angewendete Empfehlungen in Google Ads, die Budget oder Keywords erweitern (nicht neu belegt). Schutz: Kampagnen-Enddatum setzen, Prepaid/manuelle Zahlung bzw. Konto-Ausgabelimit nutzen (Verfügbarkeit in DE nicht geprüft).

### Gaps
- Keine Studie, die speziell erste Kampagnen von Anfängern oder deutschen Kleinunternehmen auswertet.
- Meta-Ausgabelimit auf Kontoebene und Google-Prepaid-Optionen für Deutschland 2026 nicht belegt.

## 4. Bezahlte Alternativen in Deutschland für Webdesign-Kunden und ihre Kosten

### Takeaway
Die meisten Alternativen sind **Fixkosten mit Laufzeit** statt Kosten pro Lead: Gelbe Seiten Starteintrag 29,90 €/Monat im Jahresabo (3 Monate gratis), Das Telefonbuch 358,80 €/Jahr netto, BNI rund 1.080 €/Jahr + 250 € Aufnahme (Angabe von 2022) mit wöchentlicher Anwesenheitspflicht, Print-Anzeigen im Wochenblatt im Beispiel 3,56–4,27 € pro mm. Für keinen dieser Kanäle wurden **belegte Kosten pro Lead für Webdesign** gefunden. Marktplätze (Fiverr 20 %, Upwork 0–15 %, Malt 0 % für Freelancer, freelancermap 0–13,99 €/Monat, MyHammer ca. 50 €/Monat, Kleinanzeigen) und Dialogpost sind in den Vornotizen beschrieben.

### Cited Findings
- **Gelbe Seiten:** Grundeintrag kostenlos (Adresse, Telefon, Öffnungszeiten); Starteintrag erste 3 Monate gratis, danach automatisch Jahresabo 29,90 €/Monat, Kündigung 6 Wochen vor Laufzeitende; Premium-Eintrag nur als individuelles Angebot des Verlags — [Gelbe Seiten Starteintrag](https://www.gelbeseiten.de/starteintrag), [Gelbe Seiten FAQ](https://www.gelbeseiten.de/gsservice/faq) (Suchzusammenfassung)
- **Das Telefonbuch:** Jahresabo 358,80 € zzgl. USt bei jährlicher Zahlung — [Das Telefonbuch Firmeneintrag](https://www.dastelefonbuch.de/Firmeneintrag) (Suchzusammenfassung). HubSpot-Übersicht 2024: Das Telefonbuch ab 29,90 €/Monat, GoYellow ab 20 €/Monat — [HubSpot Branchenverzeichnisse](https://blog.hubspot.de/marketing/branchenverzeichnisse)
- Warnung: Nachahmer-Verzeichnisse mit z. B. 99 €/Monat und 2 Jahren Mindestlaufzeit (älterer Artikel) — [Mimikama](https://www.mimikama.org/?p=70381)
- **BNI Deutschland (AGB Stand 24.02.2026, selbst ausgewertet):** einmalige Aufnahmegebühr und jährlicher Betrag im Voraus („siehe Vorderseite ‚Ihre Investition‘“, Beträge nicht in den AGB), Laufzeit 12 oder 24 Monate, Verlängerungserklärung 3 Monate vor Ablauf, Verspätungszuschlag 20 € zzgl. MwSt., Widerspruch gegen Lastschrift „nicht möglich“, Bewirtungskosten nicht enthalten, Anwesenheitspflicht (Ausschlussfolgen ab der 4. Fehlzeit in 6 Monaten trotz Vertretung), Fachgebiet-Exklusivität (ein Mitglied je Fachgebiet pro Gruppe), Gruppenmindestgröße 20 — [BNI AGB Deutschland 24.02.2026 (PDF)](https://bni.de/img/site/699d7a11dac35c001957f8d2.pdf)
- **BNI-Beträge:** 1.080 € für 1 Jahr, 1.790 € für 2 Jahre, einmalig 250 € Aufnahmegebühr; wöchentliches verbindliches Frühstückstreffen. Artikel vom 01.01.2022, Beträge können veraltet sein — [Qonto](https://qonto.com/de/blog/selbststaendige/tipps/business-networking). US-Vergleich 800–1.400 $/Jahr — [DIY Marketers](https://www.diymarketers.com/bni-membership-cost/)
- **Print-Lokalanzeige (Beispiel, nicht Dortmund):** Singener Wochenblatt, Mediadaten 2026 Nr. 58, Auflage 94.830: mm-Preis 3,56 € (s/w) bzw. 4,27 € (farbig); eine zweite Tabelle nennt 5,03/4,19 € (Bedeutung unklar); zzgl. Agenturprovision — [Wochenblatt Mediadaten 2026 (PDF)](https://service2.wochenblatt.net/fileadmin/wb/mediadaten/Mediadaten2026.pdf) (Suchzusammenfassung)
- Bereits in Vornotizen belegt: Dialogpost 2026 Standard 0,38 € netto/Stück, aber Mindestmengen (EASY ab 500 Stück +0,18 €; Standard ab 5.000) — [Deutsche Post Dialogpost-FAQ](https://www.deutschepost.de/de/p/print-mailing/dialogpost-faq.html); Fiverr 20 %, Upwork 0–15 %, Malt 0 % für Freelancer, freelancermap Basis 0 € / Premium 13,99 €/Monat, MyHammer ca. 50 €/Monat (unbestätigt, keine Webdesign-Kategorie gefunden), Kleinanzeigen 2–3 Gratis-Anzeigen in Dienstleistungen — siehe `Kostenlose Kanäle für erste Verkäufe/marktplaetze.md`.

### Inferences
- **Grobe Kostenvergleiche (eigene Rechnung):** Gelbe Seiten Starteintrag ca. 270 € im ersten Jahr (9 bezahlte Monate × 29,90 €), danach 358,80 €/Jahr; BNI im ersten Jahr ca. 1.330 € + Frühstückskosten + ca. 50 Vormittage; eine 2-spaltige 50-mm-Anzeige im Beispiel-Wochenblatt (100 Spalten-mm × 3,56 €) ca. 356 € pro Erscheinen (Annahme, dass der mm-Preis je Spalte gilt).
- BNI ist wegen der Fachgebiet-Exklusivität und Empfehlungslogik der einzige Kanal hier, bei dem Webdesigner traditionell aktiv sind; gleichzeitig sind die Pflichten (wöchentliche Treffen früh morgens, Lastschrift ohne Widerspruch, 12-Monats-Bindung) für eine Schülerin/einen Schüler schwer erfüllbar (Schlussfolgerung).
- Branchenbücher sind für Nachfrager „Webdesign“ vermutlich wenig relevant; Betriebe suchen dort Handwerker, nicht Webdesigner (Annahme, keine Daten).
- Pro-Lead-Logik: Bei einem Ziel-CPL von höchstens 60–150 € (Abschnitt 1) wäre BNI nur sinnvoll, wenn es im Jahr mindestens ca. 9–22 qualifizierte Empfehlungen bringt; Daten dazu fehlen.

### Gaps
- **werkenntdenbesten.de:** keine Preisangaben gefunden.
- **Das Örtliche:** keine eigenen Preise gefunden (gehört zum selben Verlagsumfeld wie Das Telefonbuch; nicht belegt).
- **Handwerkskammer-Veranstaltungen, Sponsoring (Vereine, Lokalsport):** keine Kosten- oder Leaddaten gefunden.
- **Blauarbeit, twago:** Status und Preise 2026 weiterhin unbekannt.
- BNI-Beträge 2026 nicht offiziell belegt (Beträge stehen im Antrag, nicht in den AGB); je Region abweichend möglich.
- Keine Mediadaten einer Dortmunder Wochenzeitung gefunden.
- Für keinen Kanal belegte Kosten pro Lead für Webdesign in Deutschland.

## 5. Einschränkungen für Minderjährige (unter 18): Werbekonten, Zahlungsmittel, Gewerbe, § 112 BGB

### Takeaway
Google Ads verlangt **18 Jahre** (belegt, Vornotiz). Für Meta wurde wieder **keine offizielle Altersgrenze für Werbekonten** gefunden; Meta regelt Alter nur bei Zielgruppen (z. B. Finanz-, Glücksspiel-, Alkoholwerbung nur an Erwachsene). § 112 BGB (Eltern-Ermächtigung + Familiengericht) und Stripe nur mit gesetzlichem Vertreter sind in den Vornotizen belegt. Praktisch läuft ein Werbetest daher über ein Konto eines Erwachsenen (Eltern), der Zugriff erteilt.

### Cited Findings
- Google Ads: „you need to be at least 18 years old“ — [Google Ads Hilfe 1664276](https://support.google.com/google-ads/answer/1664276) (Vornotiz)
- Meta-Werberichtlinien: Ads für Kredite/Versicherungen, Glücksspiel, Abnehmprodukte u. a. dürfen nur an Personen ab 18 ausgespielt werden; eine Altersgrenze für den Werbetreibenden steht dort nicht — [Meta Werbestandards Finanzdienstleistungen](https://transparency.meta.com/policies/ad-standards/restricted-goods-services/financial-services/), [Meta Werbestandards Einführung](https://transparency.meta.com/de-de/policies/ad-standards)
- Meta Business Manager heißt seit 2024 „Business-Portfolio“; Werbekonto braucht ein privates, verknüpftes Facebook-Konto — [Ostend Meta Business Manager](https://ostend.digital/meta-business-manager/), [Herold](https://www.herold.at/ratgeber/?p=137915)
- BNI-AGB: Vertrag ist ein Dienstvertrag mit Vorauszahlung und Lastschrift; eine Altersregel steht in den ausgewerteten Textteilen nicht — [BNI AGB 24.02.2026](https://bni.de/img/site/699d7a11dac35c001957f8d2.pdf)
- § 112 BGB, IHK Dortmund zur Ermächtigung, Stripe ab 13 nur mit Vertreter als Kontoinhaber: siehe `Zweiter Verkaufstermin und Abschluss/vertrag_und_recht.md` — [gesetze-im-internet § 112 BGB](https://www.gesetze-im-internet.de/bgb/__112.html), [Stripe Support](https://support.stripe.com/questions/age-requirement-to-create-a-stripe-account)

### Inferences
- Gelbe-Seiten-Abo, BNI-Mitgliedschaft und Print-Anzeigen sind Dauerschuldverhältnisse mit Jahresbindung; für einen Minderjährigen ohne § 112-Ermächtigung wären sie schwebend unwirksam bzw. genehmigungsbedürftig (Allgemeinwissen §§ 107 ff. BGB, hier nicht neu belegt). Praktisch: Vertragspartner und Zahler ist ein Elternteil.
- Mit § 112-Ermächtigung sind Werbeverträge vermutlich „typische Geschäfte“ des Betriebs; das hilft aber nicht gegen die Google-AGB (18+), die eine Vertragsbedingung des Anbieters ist, kein Gesetz.
- Zahlungsmittel auf eigenen Namen (Kreditkarte, Geschäftskonto) für Minderjährige: weiterhin nicht belegt; Annahme: Karte/Konto eines Elternteils.

### Gaps
- Offizielle Meta-Altersgrenze für Werbekonten/Business-Portfolio nicht gefunden (vermutlich nur die allgemeine Kontoregel 13+, nicht belegt).
- Ob Google ein Konto eines Volljährigen akzeptiert, bei dem ein Minderjähriger nur Nutzerzugriff hat: Vornotiz nennt Einladung eines Volljährigen als Admin; der umgekehrte Fall (Minderjähriger als Nutzer) nicht geprüft.
- Anforderungen an Zahlungsmittel (Name auf Karte = Kontoinhaber?) bei Google/Meta in Deutschland nicht recherchiert.
