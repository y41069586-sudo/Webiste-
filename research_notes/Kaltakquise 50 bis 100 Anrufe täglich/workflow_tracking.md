# Weniger Aufwand pro Anruf bei 50–100 manuellen Wählversuchen am Tag: Workflow, Werkzeuge, Messung (Ein-Personen-Betrieb, Handy/Tablet + Excel-Liste)

> Stand der Recherche: 04.12.2026. **Nicht wiederholt** wird, was schon in `research_notes/100 Anrufe täglich bis 10 Verkäufe/machbarkeit_tagesplan.md` steht (15–25 manuelle Wählversuche/h, Belkins 9,9 % Verbindung, Bridge Group 56 Wählversuche/Tag, Wiederholungsregeln, Tagesplan mit Blöcken, sipgate/Placetel/HubSpot-Grundpreise, Predictive-Dialer-Problematik der BNetzA) und in `research_notes/Kaltakquise Durchhalten und Anrufangst/rechtlich_alternativen.md` (§ 7 Abs. 2 Nr. 1 UWG, mutmaßliche Einwilligung, BVerwG 6 C 3.23, Bußgeldrahmen, Rückruf-Modell). Diese Zahlen werden hier nur als Grundlage für Rechnungen genutzt und mit „(Vorbericht)“ markiert.
>
> **Kennzeichnung:** **Anbieterdaten** = Zahlen von Firmen, die Wähl-, Daten- oder Vertriebssoftware bzw. Leadgenerierung verkaufen (Eigeninteresse, Methode meist nicht offen, US-B2B). **Erfahrungswert** = Praxis-/Forenangabe ohne Erhebung. **Ableitung** = eigene Rechnung oder Schlussfolgerung.
>
> **Rahmen:** Das Projekt schließt Kaltanrufe aus (`CLAUDE.md`, § 7 UWG); die Vorberichte kommen zu dem Schluss, dass ein Anruf bei fremden Handwerksbetrieben ohne vom Betrieb gesetzten Anlass rechtlich nicht tragfähig ist. Diese Notizen beschreiben, wie man ein Telefonvolumen *technisch und organisatorisch* leichter macht. Sie gelten genauso für eine Liste aus Rückrufbitten/Anfragen.

## Wie viele manuelle Wählversuche pro Stunde sind realistisch, welche Verbindungsquoten gelten für kleine Betriebe, und wo entsteht die Reibung pro Anruf?

### Takeaway
Die Stundenleistung (15–25 manuell, Vorbericht) wird nicht vom Gespräch, sondern von den **Handgriffen um den Anruf** begrenzt: Nummer finden/tippen, Mailbox abwarten, Ergebnis notieren, nächste Zeile suchen. Wer diese Schritte auf je einen Fingertipp reduziert, die Liste am Vorabend fertig sortiert und Mailbox-Fälle mit einer festen, kurzen Regel abhandelt, kommt näher an das obere Ende. Für kleine Betriebe/Inhaber gibt es **keine** belastbare eigene Verbindungsquote; nur US-Anbieterdaten (ca. 5–13 % pro Wählversuch, Vorbericht).

### Cited Findings
**Reibung pro Wählversuch (Zeitbausteine)**
- Zeitmodell pro Anruf (Anbieterdaten, „Klenty's model“ via Prospeo): Vorrecherche 2 Min., Klingeln 30 s, Mailbox 30 s, CRM-Notiz 30 s; Notizen tippen kostet „30-60 seconds per dial“; ohne Einzelrecherche 20–25 Wählversuche/h statt 12/h — [Prospeo](https://prospeo.io/s/how-many-cold-calls-per-hour) (Vorbericht)
- Ein Excel-für-iPhone-Nutzer berichtet, dass seine `HYPERLINK("tel:"…)`-Formel **4 Taps** braucht, bis der Anruf startet; keine Lösung im Thread (**Erfahrungswert**) — [Microsoft Tech Community](https://techcommunity.microsoft.com/t5/excel/how-can-i-format-excel-customer-list-for-1-click-call-in-ios/m-p/239957)
- In einem anderen iPhone-Thread startete der Excel-`tel:`-Link standardmäßig **FaceTime** statt der Telefon-App; als Abhilfe wird eine abweichende Schreibweise des Links genannt (Nutzerbericht, nicht dokumentiert) — [Apple Community](https://discussions-jp-prz.apple.com/thread/255944034)
- Desktop-Microsoft-365 meldet bei `tel:`-Links teils „Datei kann nicht geöffnet werden“; eine Hochschul-IT empfiehlt `tel://` — [CWI Support KB 363](https://support.cwi.edu/TDClient/30/Portal/KB/Article/363/Everyone-Click-to-Call-Not-Working-in-Excel-or-Microsoft-365-Apps)

**Mailbox / kein Abheben**
- Gong Labs (Anbieterdaten, „300M+ cold calls“): Rückrufe auf Voicemails sind selten („You'll rarely get a callback“). Eine Voicemail hebt aber die **E-Mail-Antwortquote** von **2,73 % auf 5,87 %**; ab mehr als drei Voicemails fällt sie auf 2,2 % (unter den Ausgangswert). Empfehlung: höchstens 2 Voicemails, 1. ca. **15 s** (nur Kontext), 2. ca. **30 s**, nie länger als 30 s, nicht um Rückruf bitten, sondern auf die E-Mail verweisen — [Gong](https://www.gong.io/blog/should-you-leave-voicemails-when-cold-calling-heres-what-the-data-says)
- Rückrufquoten auf Voicemails laut verschiedenen Anbietern 4–8 % bzw. ca. 4–5 %; JustCall räumt ein, dass es keine öffentlich belastbare Rückrufquote mit einheitlicher Definition gibt (alle **Anbieterdaten**, nur Suchauszüge) — [Vida](https://vida.io/blog/cold-call-voicemail-script), [SalesHive](https://saleshive.com/?p=55961), [JustCall](https://justcall.io/blog/voicemail-statistics-2026.html)
- Belkins: Anrufe ohne Abheben sind über zwölfmal kürzer als Terminanrufe (3,7 Min.), also unter ca. 0,3 Min. — [Belkins](https://belkins.io/blog/cold-calling-benchmarks) (Vorbericht)

**Verbindungsquoten (nur Verweis)**
- 5,3 % (Orum), 9,9 % (Belkins), 13,3 % (Cognism-eigene SDRs) pro Wählversuch; 58 % der Verbindungen werden Gespräche (Belkins) — alle **Anbieterdaten**, US-B2B, im Vorbericht belegt. Keine Quote für deutsche Kleinbetriebe/Handwerk gefunden (Vorbericht, Gaps).

### Inferences
- **Ableitung Reibungsbudget eines „toten“ Wählversuchs:** Nummer antippen (1 Tap statt Abtippen: spart ca. 10–15 s) + Klingeln bis Mailbox ca. 30 s + Ergebnis per Auswahlliste (1–2 Taps statt Text: spart ca. 20–40 s laut „30-60 seconds per dial“) ≈ **45–60 s statt 90–120 s**. Bei 60–70 % Wählversuchen ohne Gespräch ist das der größte Hebel auf die Stundenleistung, größer als ein besseres Skript.
- **Ableitung Vorabend-Vorbereitung** (keine Quelle gefunden, Praxislogik aus dem Zeitmodell oben, wo Vorrecherche 2 Min./Anruf kostet): Am Vorabend (15–30 Min.) die Tagesliste filtern und **in Wählreihenfolge sortieren**: (1) fällige Wiederholungen (Versuch 2–4, andere Uhrzeit als zuletzt), (2) neue Nummern; Spalten vorausgefüllt: Firma, Ansprechpartner (falls bekannt), Gewerk, **Anlass/Quelle** (z. B. „Rückrufbitte 02.12. 14:03“), **ein** persönlicher Satz als Aufhänger. Gesperrte Nummern sind physisch nicht in der Tagesliste (Filter auf Sperrspalte). Während der Blöcke wird **nichts recherchiert**.
- **Ableitung Mailbox-Regel** (aus Gong, auf Projekt übertragen): Bei Versuch 1 und 3 auflegen ohne Nachricht; höchstens bei einem Versuch eine **15-Sekunden-Nachricht** mit Name, Rückrufnummer und Anlass. Da im Projekt keine Kalt-E-Mails erlaubt sind (`CLAUDE.md`), entfällt Gongs „verweise auf die E-Mail“; eine Voicemail hat dann nur den (seltenen) Rückruf als Nutzen und kostet ca. 30–45 s. Für Volumen: Voicemail sparsam, Ergebnis-Code „MB“ (Mailbox) reicht.
- **Ableitung Skript auf einer Seite:** Ein laminiertes/angeheftetes A4-Blatt neben dem Gerät mit (a) Eröffnung und Anlass in 2 Sätzen, (b) 3–4 häufigsten Einwänden mit je 1 Antwortsatz, (c) Satz für „kein Interesse“ („Verstanden, ich trage Sie aus und rufe nicht mehr an.“), (d) 15-s-Mailboxtext, (e) Ergebniscodes. Keine Quelle gefunden, die die Wirkung belegt; der Vorteil ist, dass auf dem Handy-/Tablet-Bildschirm die Liste bleibt und nicht zwischen Apps gewechselt werden muss.
- **Headset/Stehen:** siehe Gaps; es ist plausibel, dass ein Bluetooth-Headset auf dem Tablet den Bildschirm für Liste und Ergebnis-Taps freihält (sonst ist das Handy am Ohr und das Logging wartet bis nach dem Gespräch).

### Gaps
- Keine unabhängige Messung der Stundenleistung oder von Zeitersparnis durch Click-to-Call/One-Tap-Logging; alle Werte sind Anbieterblogs oder eigene Rechnung.
- Keine Verbindungs- oder Mailboxquote für deutsche Handwerks-/Kleinbetriebe (Handy des Inhabers vs. Büro) gefunden.
- Kein belastbarer Beleg zu „Skript auf einer Seite“ oder „Liste am Vorabend“ als Produktivitätsfaktor gefunden (nur Praxislogik).
- **Headset:** Die Belege für weniger Nackenschmerz stammen aus vom Hersteller Plantronics beauftragten Studien (Surrey 2004: −31 % Nackenschmerz; Suchauszug) — [hrreview](https://hrreview.co.uk/hr-news/wellbeing-news/research-reveals-simple-solution-to-help-ease-upper-body-musculoskeketal-pain-in-the-workplace/33893), [Safety Solutions](https://www.safetysolutions.net.au/content/unknown/news/office-workers-find-phones-a-pain-in-the-neck-1131797005); eine unabhängige Studie an Telearbeitern fand **keinen** Effekt eines Headsets auf Kopf-/Nackenschmerz — [PMC8179834](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8179834/); Ergonomie-Hinweis: Hörer zwischen Schulter und Kopf klemmen kann bei längerem Telefonieren Nackenschmerz verursachen — [GVSU Office Ergonomics](https://www.gvsu.edu/officeergonomics/telephone-10.htm). Für das Projekt-Volumen (10–50 Min. echte Sprechzeit pro 100 Wählversuche, Vorbericht) ist der Gesundheitsnutzen also unsicher; der Workflow-Nutzen (Hände frei) ist Ableitung.
- **Stehpult/Stehen beim Telefonieren:** nicht recherchiert/keine Quelle gefunden; Aussagen wie „im Stehen klingt man energischer“ sind Praxisfolklore ohne Beleg in dieser Recherche.

## Mit welchen kostenlosen oder günstigen Werkzeugen kann eine Person direkt aus der Liste wählen und das Ergebnis mit einem Tap erfassen? Welche rechtlichen Punkte prägen den Ablauf?

### Takeaway
Am billigsten und schnellsten ist **Google Sheets (0 €) auf Tablet/Handy** mit (1) einer anklickbaren Nummernspalte und (2) einer **Dropdown-Spalte für Ergebnis-Codes**; Achtung: ein reiner `tel:`-Link in Google Sheets funktioniert laut labnol nicht, Excel/iPhone braucht teils mehrere Taps oder öffnet FaceTime – **vor dem ersten Block am eigenen Gerät testen**. Wer Wiedervorlagen will: **HubSpot Free** erlaubt Anrufe über den eigenen Mobilfunkvertrag aus der App mit anschließendem Log-Dialog (inkl. „Call outcome“); HubSpots eigenes Telefonie-Tool ist kostenpflichtig. **Close Solo** (19 $/Monat bzw. 9 $ jährlich) hat eingebaute Telefonie, aber **keine** Ergebnis-Codes und keinen Power-Dialer; Ergebnis-Codes erst ab Growth (109 $). Rechtlich prägen den Ablauf: Rufnummer immer anzeigen, Widerspruch in jeder Form sofort in die Sperrliste, keine automatischen Anrufmaschinen.

### Cited Findings
**Click-to-Call aus der Tabelle**
- Google Sheets: `=HYPERLINK("tel:12345", "Call Me")` funktioniert laut labnol (Stand 04.04.2023) nicht, weil `tel:` „not supported inside Google Sheets“ ist. Workaround: Nummer mit `https://call.ctrlq.org/` voranstellen, z. B. `=HYPERLINK("https://call.ctrlq.org/"&B2; A2)`; der Dienst leitet auf `tel:` um und öffnet die Wähl-App — [labnol](https://labnol.org/internet/google-sheets-phone-numbers/29228). Eine andere Anleitung behauptet, `=HYPERLINK("tel:"&A2, A2)` öffne die Standard-Telefon-App — [TheBricks](https://www.thebricks.com/resources/guide-how-to-make-phone-numbers-callable-in-google-sheets) (**widersprüchlich**, Test nötig)
- Google-Workspace-Marketplace-Add-on „Click to call“: Nummer in der Tabelle markieren und anrufen, laut Listing auch über FaceTime/Skype (Desktop-Add-on; Datenschutz/Anbieter nicht geprüft) — [Google Workspace Marketplace](https://workspace.google.com/marketplace/app/click_to_call/394940116347?hl=de)
- Excel: übliche Formel `=HYPERLINK("tel:"&B2)`; auf iPhone teils 4 Taps bzw. FaceTime statt Telefon (Nutzerberichte) — [Microsoft Tech Community](https://techcommunity.microsoft.com/t5/excel/how-can-i-format-excel-customer-list-for-1-click-call-in-ios/m-p/239957), [Apple Community](https://discussions-jp-prz.apple.com/thread/255944034); Desktop-M365 besser `tel://` — [CWI Support](https://support.cwi.edu/TDClient/30/Portal/KB/Article/363/Everyone-Click-to-Call-Not-Working-in-Excel-or-Microsoft-365-Apps)
- **iPad als Wählgerät:** Ein iPad kann über das iPhone telefonieren („Anrufe auf anderen Geräten“ am iPhone, „Anrufe vom iPhone“ in den FaceTime-Einstellungen am iPad, gleiche Apple-ID); Nummern lassen sich u. a. in Safari, Kontakte, Nachrichten antippen; mit WLAN-Telefonie auch ohne iPhone in der Nähe (abhängig vom Netzbetreiber). iPads mit Mobilfunk können selbst **keine** Telefonate führen — [Apple Support HT209456](https://support.apple.com/en-us/HT209456), [Apple iPad-Handbuch](https://support.apple.com/guide/ipad/make-and-receive-phone-calls-ipadf97892b2/14.0/ipados)

**One-Tap-Ergebniserfassung**
- Google Sheets: Dropdown (Datenüberprüfung) bzw. Dropdown-Chips; Einträge außerhalb der Liste werden standardmäßig abgelehnt; **auf Mobilgeräten kann man derzeit keine Mehrfachauswahl treffen**, auch wenn sie aktiviert ist — [Google Hilfe: Drop-down-Liste](https://support.google.com/docs/answer/186103?hl=en); Chips-Einführung — [Workspace Updates 12/2022](https://workspaceupdates.googleblog.com/2022/12/drop-down-chips-google-sheets.html)
- HubSpot-App: Anrufe über den eigenen Mobilfunkanbieter sind laut Hilfeseite für „All products and plans“ verfügbar (also auch kostenlos), aber nicht aufzeichenbar; nach dem Auflegen öffnet sich ein **„Log Call“-Dialog** mit Notiz, Folgeaufgabe, Anruftyp und **„Call outcome“**; der Anruf erscheint auf der Timeline. Das HubSpot-Calling-Tool (Minutenkontingent) braucht Sales/Service Hub Starter oder höher. Android: Anrufe außerhalb der App können per Einstellung protokolliert werden — [HubSpot Knowledge Base](https://knowledge.hubspot.com/calling/make-calls-from-the-hubspot-mobile-app). Ältere Community-Beiträge bemängelten, dass auf dem iPhone kein Outcome wählbar war (nur „Done/Save“), evtl. veraltet — [HubSpot Community](https://community.hubspot.com/t5/HubSpot-Ideas/Call-outcomes-on-mobile-app/m-p/19980)
- HubSpot Free: bis 2 Nutzer, 1.000 Kontakte (Vorbericht) — [HubSpot Preise](https://hubspot.com/pricing/crm)
- Close (Anbieter-Preisseite, abgerufen 04.12.2026): **Solo** 19 $/Monat monatlich bzw. 9 $/Monat jährlich, nur 1 Nutzer, Built-in Calling ja, Power Dialer nein, „Call & Meeting Outcomes“ nein; **Essentials** 49/35 $; **Growth** 109/99 $ mit Power Dialer und Outcomes; **Scale** 149/139 $ mit Predictive Dialer. Gesprächskosten „Most outbound destinations around $0.02/minute. Rates vary by country“ (Deutschland nicht separat genannt) — [Close Pricing](https://close.com/pricing)
- Pipedrive: Telefonie (Caller) ist Kredit-/Add-on-basiert; Grundpreise je nach Quelle ab ca. 14–14,90 $/Nutzer/Monat; offizielle Preisseite nicht geprüft, mehrere Quellen sind Wettbewerber — [Pipedrive Support](https://support.pipedrive.com/en/article/how-does-pricing-work-in-pipedrive?category=billing), [zeeg](https://zeeg.me/post/pipedrive-pricing), [CloudTalk (Wettbewerber)](https://www.cloudtalk.io/blog/12-best-pipedrive-phone-integrations-dialers-calling-apps/)

**Rechtliche Punkte, die den Ablauf formen (kurz; Grundlagen im Vorbericht)**
- „Ein erklärter Widerspruch – ob mündlich, schriftlich, per E-Mail oder sonst wie geartet – muss immer beachtet werden.“ „Wichtig ist das Führen und das Beachten der unternehmenseigenen Sperrlisten.“ — [IHK Wiesbaden](https://www.ihk.de/wiesbaden/recht/rechtsberatung/internetrecht-und-werbung/telefonwerbung-1255586)
- „bei Werbeanrufen [darf] die Telefonnummer nicht unterdrückt werden“ — [IHK Wiesbaden](https://www.ihk.de/wiesbaden/recht/rechtsberatung/internetrecht-und-werbung/telefonwerbung-1255586); gilt laut BNetzA auch gegenüber Nicht-Verbrauchern — [Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Vportal/TK/Aerger/Faelle/UEW/artikel.html) (Vorbericht)
- Unerlaubte Werbeanrufe können auch dann geahndet werden, wenn sie „durch eine automatisierte Anrufmaschine erfolg[en]“ — [IHK Wiesbaden](https://www.ihk.de/wiesbaden/recht/rechtsberatung/internetrecht-und-werbung/telefonwerbung-1255586); Anrufmaschinen brauchen auch B2B ausdrückliche Einwilligung (Vorbericht, IHK Dresden). Predictive/Parallel-Dialer erzeugen „Lost calls“ (Vorbericht, BNetzA).
- „Ein bloßer allgemeiner Sachbezug zu einem Geschäftsbetrieb ist für ein vermutetes Einverständnis nicht ausreichend“; „In allen Fällen trägt der Anrufer das Risiko der subjektiven Fehleinschätzung.“ — [IHK Wiesbaden](https://www.ihk.de/wiesbaden/recht/rechtsberatung/internetrecht-und-werbung/telefonwerbung-1255586)
- § 7 Abs. 1 UWG: Werbung, „obwohl erkennbar ist, dass der angesprochene Marktteilnehmer diese Werbung nicht wünscht“, ist unzulässig — [dejure.org § 7 UWG](https://dejure.org/gesetze/UWG/7.html)

### Inferences
- **Ableitung Minimal-Setup (0 €), Tablet + Handy:**
  1. Liste in **Google Sheets** (oder Excel), auf dem Tablet geöffnet. Spalte „Wählen“ mit Link-Formel; **vorher** 3 Varianten am eigenen Gerät testen (`tel:`, `tel://`, ggf. Weiterleitungsdienst) und die Variante mit den wenigsten Taps nehmen. Nummern im internationalen Format (+49…) hinterlegen.
  2. Wählen über iPhone (iPad mit „Anrufe vom iPhone“) bzw. Android-Handy; Headset, damit das Tablet frei bleibt.
  3. Spalte „Ergebnis“ als **Dropdown mit 6–8 Codes**, z. B. `NA` (kein Abheben), `MB` (Mailbox), `BU` (Büro/Partner), `GK` (Gespräch kurz/abgewimmelt), `GS` (echtes Gespräch), `RR` (Rückruf vereinbart + Datum), `JA` (positiver nächster Schritt), `NEIN-SPERRE` (kein Interesse/nicht mehr anrufen). Zusätzlich Spalten Versuch-Nr., Datum/Uhrzeit (wie sich ein Zeitstempel mobil mit einem Tap setzen lässt, z. B. per Apps Script, wurde nicht geprüft).
  4. `NEIN-SPERRE` setzt per Formel/Filter die Zeile in die Sperrliste und schließt sie aus allen künftigen Tageslisten aus (IHK Wiesbaden: Widerspruch in jeder Form beachten). Im Projekt gibt es dafür schon `suppression_list` (nur Hash).
  5. Rufnummer am Handy **nicht** unterdrücken (Einstellung „Meine Nummer anzeigen“ prüfen).
- **Datenschutz-Hinweis (Ableitung):** Der `call.ctrlq.org`-Workaround schickt jede Nummer an einen fremden Server (Betreiber/Standort nicht geprüft); für Betriebsdaten mit Personenbezug (Einzelunternehmer) eher vermeiden oder nur nach Prüfung. Gleiches für das Marketplace-Add-on.
- **Ableitung Werkzeugwahl nach Volumen:** bis ca. 50/Tag reicht die Tabelle; Wiedervorlagen („Versuch 2 übermorgen nachmittags“) erledigt ein Filter auf „nächster Versuch ≤ heute“. HubSpot Free lohnt sich, wenn Erinnerungen/Timeline wichtig werden – Nachteil: Ergebnis-Logging je Anruf ist ein Dialog mit mehreren Feldern, nicht ein Tap (eigene Zählung nötig). Close Solo bringt Telefonie aus dem Browser, aber ohne Ergebnis-Codes; US-Dienst (Datenverarbeitung außerhalb EU nicht geprüft). Ein bezahltes CRM ist bei einem Ein-Personen-Start kein Engpass-Löser.
- **Kein Power-/Parallel-/Predictive-Dialer** (Projektvorgabe, BNetzA „Lost calls“, Anrufmaschinen-Regel): Die Tabelle mit 1-Tap-Wählen ist die rechtlich unproblematische Obergrenze der Automatisierung (ein Mensch, eine Leitung, jeder Anruf bewusst ausgelöst).

### Gaps
- Aktuelles Verhalten von `tel:`-Links in der **Google-Sheets-App** (Android/iOS) und in **Excel für iPad** nicht offiziell dokumentiert gefunden; Quellen widersprechen sich (labnol 2023 vs. TheBricks).
- Ob die **Checkbox/Dropdown-Bedienung** in der Sheets-Mobil-App wirklich 1 Tap ist, nicht belegt (Google-Hilfe nennt nur die fehlende Mehrfachauswahl).
- Close: Datenverarbeitung/EU-Hosting, deutsche Rufnummern und Minutenpreis Deutschland nicht geprüft. Pipedrive-Preise nur über Dritte/Wettbewerber.
- Kein Gerichtsurteil zur Frage, wie lange/wie strikt ein mündliches „kein Interesse“ im B2B als Werbewiderspruch gilt; die Sperrlisten-Pflicht stammt aus einem IHK-Merkblatt (ohne Datum), nicht aus einem Urteil.

## Welche Mess- und Zielsysteme halten die Motivation (Strichliste, Tagesanzeige, Quoten, Hochlaufplan, Serien)?

### Takeaway
Messen sollte man **Aktivität und Kette**: Wählversuche → Verbindungen → echte Gespräche → positive nächste Schritte (Rückruf/Termin/„zeig mal“) → Verkauf, täglich in einer Zeile. Weil positive Ergebnisse pro Wählversuch sehr selten sind (Größenordnung 0,3–3 pro 100, Vorbericht), sind **Null-Tage statistisch normal**; Motivation muss an den Schritten hängen, die man selbst kontrolliert (Wählversuche, Gespräche) und an sichtbarem Fortschritt (Amabile/Kramer). Für den Start sprechen Praxis-Hochlaufpläne (Anbieter) und Gewohnheitsforschung für **niedrig anfangen (ca. 20–30/Tag) und in 4–8 Wochen steigern**, nicht 100 ab Tag 1.

### Cited Findings
**Fortschritt sichtbar machen**
- Amabile & Kramer, „The Progress Principle“ (2011), Tagebuchstudie mit ca. 12.000 Einträgen: Fortschritt in sinnvoller Arbeit ist der stärkste positive Einfluss auf das „innere Arbeitsleben“, Rückschläge der stärkste negative; kleine Erfolge hatten überraschend starke positive, kleine Rückschläge überraschend starke negative Wirkung (Sekundärquellen) — [HBS Working Knowledge](https://www.library.hbs.edu/working-knowledge/how-small-wins-unleash-creativity), [Mind Tools](https://www.mindtools.com/arzm8fy/amabile-and-kramers-progress-theory/); Tagesrückblick auf kleine Erfolge als persönliche Anwendung — [Greater Good](https://greatergood.berkeley.edu/article/item/do_this_in_the_afternoon_for_a_better_workday)
- Locke & Latham (2002, American Psychologist): **spezifische, schwierige** Ziele führen durchgängig zu höherer Leistung als „gib dein Bestes“ — [Locke & Latham 2002 (PDF)](https://goal-lab.psych.umn.edu/orgpsych/2020/readings/5.%20Motivation/Locke%20&%20Latham%20(2002).pdf); dass Feedback v. a. über Zielsetzung/Zielbindung wirkt, nur sekundär (Wikipedia) belegt — [Wikipedia Goal setting](https://www.wikipedia.org/wiki/Goal_setting)

**Gewohnheit/Serien**
- Lally et al. 2010 (Eur. J. Soc. Psychol., 82 auswertbare Teilnehmende, tägliches Gesundheitsverhalten über 84 Tage): bis zur maximalen Automatisierung im Mittel **66 Tage**, Spanne **18 bis (extrapoliert) 254 Tage**; frühe Wiederholungen bringen den größten Zuwachs; **ein einzelner verpasster Tag beeinträchtigte die Gewohnheitsbildung nicht signifikant**, sehr unregelmäßige Teilnehmende bildeten keine Gewohnheit — [UCL News](https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit), [BPS Research Digest](https://bps.org.uk/research-digest/how-form-habit), [UCL Blog „21 days myth“](https://blogs.ucl.ac.uk/bsh/2012/06/29/busting-the-21-days-habit-formation-myth/)

**Hochlauf (Ramp-up)**
- Cleverly (Leadgen-Agentur, **Anbieterdaten/Erfahrungswert**): Woche 1 **0 Wählversuche** (Einarbeitung), Woche 2 Rollenspiele, Woche 3–4 **30–40/Tag**, bis Woche 6 **50–60/Tag**, Monat 3 **80–100/Tag**; „Setting a full quota from day one demoralizes reps and incentivizes shortcuts“; wichtiger als Wählversuche sei die Quote echter Gespräche (Beispiel: 45 Wählversuche mit 8 Gesprächen schlagen 60 mit 0) — [Cleverly](https://www.cleverly.co/blog/sdr-onboarding-30-60-90-day-outbound-plan)
- Weitere Anbieter-/Praxisangaben laut Suchauszug: Start 15–25/Tag; 60–80/Tag erst nach 2–3 Monaten, Warnung, dass Volumen vor sauberen Grundlagen „die Liste verbrennt“ — [Skipcall SDR-Onboarding](https://skipcall.io/en/blog/sdr-onboarding-plan.md), [Rework 30/60/90](https://resources.rework.com/guides/bdr-sdr-playbooks/first-30-60-90-days-bdr-sdr), [Orum Ramp-up](https://www.orum.com/blog/sales-ramp-up) (einzeln nicht geöffnet, Zuordnung der Zahlen zu einzelnen Seiten nicht sicher)
- Profi-Referenz: telefonlastige SDRs 56 Wählversuche/Tag (Bridge Group 2025, Vorbericht)

### Inferences
**Ableitung Tages-Scoreboard (eine Zeile pro Tag, automatisch per `COUNTIFS` aus der Ergebnisspalte):**

| Datum | Wählversuche | Verbindungen (alles außer NA/MB) | Inhaber erreicht | Echte Gespräche (GS+RR+JA+NEIN) | Positive Schritte (RR+JA) | Verkäufe | Verbindungsquote | Gesprächsquote | Serie (Tage ≥ Ziel) |
|---|---|---|---|---|---|---|---|---|---|

- Oben im Blatt ein großer **Zähler „heute: 37 / 40“** (Zelle mit `COUNTIFS(Datum=HEUTE())`), damit der Fortschritt bei jedem Tap sichtbar wächst (Progress Principle).
- **Ziel in Wählversuchen und Gesprächen, nicht in Verkäufen** (Vorbericht). Verkäufe/Termine als Wochen- oder Monatswert betrachten.
- **Serie** zählen als „Tage, an denen das Wählversuchsziel erreicht wurde“; nach Lally ist ein verpasster Tag kein Bruch → Regel „nie zwei Tage hintereinander verpassen“ statt „Serie bei 0 neu starten“ (Ableitung aus Lally, nicht direkt getestet).

**Ableitung „Gesetz der großen Zahlen“ (Binomialrechnung mit Vorbericht-Quoten, unabhängige Versuche angenommen):**
- Wahrscheinlichkeit für **0 Verbindungen** in einem Block: bei 10 % Verbindungsquote und 50 Wählversuchen ≈ **0,5 %**; bei 5 % und 50 Wählversuchen ≈ **7,7 %**; bei 5 % und 100 ≈ **0,6 %**. → Ein Tag ganz ohne Gespräch ist selten und eher ein Zeichen für schlechte Liste/Uhrzeit als für Pech.
- Wahrscheinlichkeit für **0 positive Ergebnisse**: bei 1 Termin pro 370 Wählversuche (Belkins, Vorbericht) und 100 Wählversuchen ≈ **76 %** pro Tag; bei 500 (eine Woche) ≈ **26 %**; bei 2.000 (ca. ein Monat) ≈ **0,5 %**. Bei 2,7 % Erfolgsquote pro Anruf (Cognism-Branchenwert, Vorbericht) und 100 Wählversuchen ≈ **6,5 %**.
- Folgerung für die Motivation: **Tagesergebnisse bei Verkäufen sind fast reines Rauschen**, Wochen- und Monatswerte nicht. Jeder Wählversuch „kostet“ im Mittel einen Bruchteil eines Termins (z. B. 1/370); der Satz „jedes Nein bringt mich dem Ja näher“ ist statistisch nur insofern richtig, als die *Zahl der Versuche* den Erwartungswert bestimmt (die Versuche sind unabhängig, ein Nein erhöht die Chance des nächsten Anrufs nicht).
- Erste eigene Quoten erst nach ca. **300–500 Wählversuchen** ernst nehmen (bei 10 % Verbindung ≈ 30–50 Verbindungen; darunter sind Prozentwerte stark schwankend). Ableitung, keine Quelle.

**Ableitung Hochlauf für einen Ein-Personen-Start (statt 100 ab Tag 1):**

| Woche | Ziel Wählversuche/Tag | Schwerpunkt |
|---|---|---|
| 1 | 20 | Werkzeug testen (Taps, Dropdown, Sperrfilter), Skript-Blatt, Mailbox-Regel |
| 2 | 30 | gleiche Abläufe, erste Uhrzeit-Vergleiche |
| 3–4 | 40–50 | Profi-Mittel erreicht (Bridge Group 56); Auswertung nach ca. 500 Versuchen |
| 5–8 | 60–80 | nur wenn Gesprächsquote stabil und genug Nummern mit sauberem Anlass vorhanden |
| ab 9 | bis 100 | nur an Volltagen (siehe Tagesplan im Vorbericht) |

- Begründung: Anbieter-Hochläufe (Cleverly 30–40 → 50–60 → 80–100 über 3 Monate), Lally (Automatisierung braucht Wochen, frühe Wiederholungen zählen am meisten), Locke & Latham (schwierig, aber spezifisch; ein unerreichbares 100er-Ziel ab Tag 1 erzeugt eher Rückschläge, die nach Amabile/Kramer besonders stark negativ wirken – Übertragung ist Ableitung).
- Steigern nur, wenn **zwei Wochen in Folge** das Ziel an ≥ 4 von 5 Tagen erreicht wurde; zurückgehen ist erlaubt und kein Versagen (Ableitung).
- Wöchentlicher 15-Min.-Rückblick: beste Uhrzeit (Verbindungsquote je Block), häufigster Einwand, Anteil `BU` (Büro/Partner) – das ersetzt nach und nach die US-Anbieterwerte durch eigene Zahlen.

### Gaps
- Keine Studie speziell zu Motivation/Durchhalten bei Einzel-Telefonakquise mit Scoreboards oder Serien; Übertragung von Amabile/Kramer (Wissensarbeiter-Teams), Lally (Gesundheitsverhalten) und Locke & Latham (allgemein) ist Ableitung.
- Hochlaufzahlen stammen ausschließlich von Agenturen/Software-Anbietern und beziehen sich auf angestellte SDRs mit Einarbeitung, nicht auf Gründer.
- „Streak“-Mechaniken (wie in Apps) wurden nicht gesondert recherchiert; kein Beleg für oder gegen Serienzähler im Vertrieb gefunden.
- Ob bei einer Liste aus Rückrufbitten/Anfragen (Projektmodell) überhaupt 50–100 Nummern pro Tag zusammenkommen, bleibt offen (siehe Vorbericht, größter Widerspruch zum Projekt).
