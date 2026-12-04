# Prognosemodell: Wann erreicht ein Solo-Kaltakquisiteur 4 bezahlte Verkäufe (979 € einmalig, Handwerker, Deutschland, manuelles Wählen)?

> Stand: 04.12.2026. Modell selbst gebaut und ausgeführt (Python 3.13, NumPy, Monte Carlo, 4.000 Läufe je Variante, fester Seed). Start der Simulation: **Montag, 07.12.2026**. Ziel: **4 Zahlungen à 979 € = 3.916 €** (3 Verkäufe = 2.937 € reichen nicht, um den Freund mit 3.200 € zu schlagen).
>
> **Kennzeichnung:** **[Vorbericht]** = Zahl aus den drei vorgegebenen Notizen (`100 Anrufe täglich bis 10 Verkäufe/trichter_abschluss.md`, `…/machbarkeit_tagesplan.md`, `Kaltakquise 50 bis 100 Anrufe täglich/workflow_tracking.md`), dort mit Primärquelle belegt; die URL hier ist die dort genannte Primärquelle. **[Web, neu]** = in dieser Recherche per Websuche ergänzt. **[Anbieter]** = Zahl einer Firma, die Vertriebs-/Wählsoftware oder Leads verkauft (US-B2B, Eigeninteresse). **[Annahme]** = keine Quelle gefunden, bewusst gesetzt und in der Sensitivität variiert. **[Modell]** = Ergebnis der Simulation.
>
> **Rechtlicher Rahmen (aus den Vorberichten, nicht modelliert):** Kaltanrufe bei Betrieben brauchen mindestens eine mutmaßliche Einwilligung (§ 7 Abs. 2 Nr. 1 UWG); veröffentlichte Rufnummern reichen laut BVerwG (29.01.2025, 6 C 3.23) nicht — [BVerwG](https://www.bverwg.de/pm/2025/5) [Vorbericht]. Die Projektregeln (`CLAUDE.md`) schließen Kaltanrufe aus. Das Modell rechnet nur die Zeitfrage; ein Abmahnungs- oder Abschaltrisiko (BNetzA, § 123 TKG) ist **nicht** enthalten und würde alle Zeiten verlängern bzw. die Kampagne beenden.

## 1. Median und Streuung der Zeit bis zum 4. Verkauf je Szenario

### Takeaway
Mit Basis-Trichterwerten (US-B2B-Mittelwerte) und realistischem Hochlauf (20→30→50→80 Wählversuche/Tag an 4 von 5 Tagen) liegt der **Median bei ca. 118 Arbeitstagen (≈ 25 Kalenderwochen, Ende Mai 2027)**, P25 ≈ 90 AT, P75 ≈ 171 AT, P90 > 52 Wochen; nur **5 % bis Ende Februar, 18 % bis Ende März**. Optimistisch (Demo-zuerst-Quoten) sind es **ca. 38 AT (≈ 8 Wochen, Ende Januar 2027)**, pessimistisch (schlechteste US-Werte) **praktisch nie** innerhalb eines Jahres (≈ 60.000 Wählversuche und ≈ 20.000 Nummern nötig). Beim heutigen Verhalten (≈ 11 Wählversuche/Tag) schafft er es selbst im Basisszenario nur mit **12 %** Wahrscheinlichkeit innerhalb von 52 Wochen. Die 466 vorhandenen Nummern reichen im Basisszenario rechnerisch für **unter 1 Verkauf** (0,89).

### Cited Findings
**Wählvolumen und Hochlauf**
- Manuell 15–25 Wählversuche/Stunde, 12/h mit Einzelrecherche → 100 Wählversuche ≈ 4–8 h reine Telefonzeit [Vorbericht, Anbieter] — [Prospeo](https://prospeo.io/s/how-many-cold-calls-per-hour)
- Telefonlastige Profi-SDRs: Median **56 Wählversuche/Tag** und 4,6 Quality Conversations/Tag [Vorbericht] — [Bridge Group 2025](https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group)
- Hochlauf bei Agenturen: Woche 3–4 **30–40/Tag**, bis Woche 6 **50–60/Tag**, Monat 3 **80–100/Tag**; „Setting a full quota from day one demoralizes reps“ [Vorbericht, Anbieter/Erfahrung] — [Cleverly](https://www.cleverly.co/blog/sdr-onboarding-30-60-90-day-outbound-plan)
- Gewohnheitsbildung im Mittel 66 Tage (18–254); ein einzelner verpasster Tag schadet nicht signifikant [Vorbericht] — [UCL News (Lally et al. 2010)](https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit)
- Ausgangslage „hört nach ≈ 11 Wählversuchen/Tag auf“ und „Ziel 80–100/Tag“: Angabe aus der Aufgabenstellung (keine externe Quelle).

**Trichterquoten**
- Verbindung pro Wählversuch: **5,3 %** (Orum) [Vorbericht, Anbieter] — [Orum](https://www.orum.com/blog/power-dialing-vs-parallel-dialing); **9,9 %** (Belkins, > 175.000 Wählversuche 2025), **58 %** der Verbindungen werden echte Gespräche, **4,6 %** der Gespräche → Termin, Ø **3 Versuche pro Kontakt**, **24,5 %** der Kontakte über mehrere Versuche erreicht [Vorbericht, Anbieter] — [Belkins](https://belkins.io/blog/cold-calling-benchmarks); **13,3 %** (Cognism-eigene SDRs) [Vorbericht, Anbieter] — [Cognism Report 2026](https://cognism.com/reports/cold-calling-report-2026)
- Belkins nennt Monatswerte nur für 6 Monate (Feb 8,9 %, Mai 8,5 %, Jul 2,7 %, Aug 3,0 %, Sep 3,2 %, Nov 6,5 % Termin pro Gespräch), **keine Dezember-/Januarwerte**, keine Verteilung auf 1./2./3. Versuch [Web, neu – Volltext geprüft] — [Belkins](https://belkins.io/blog/cold-calling-benchmarks)
- Gespräch → Termin: Pessimistisch 4,6 % (Belkins), Mittel 10 % (Annahme), Optimistisch 20 % (Annahme, „Demo zuerst, warm“) — Trichtertabelle [Vorbericht] in `trichter_abschluss.md`
- Gehaltener Termin → Angebot 50/60/70 %, Angebot → Abschluss 20/30/40 % (Win-Rate-Spannen kleiner Deals 18–50 %, Anbieterblogs) [Vorbericht] — [Salesmotion](https://salesmotion.io/blog/sales-win-rate-benchmarks-2026), [Prospeo SDR Conversion](https://prospeo.io/s/sdr-conversion-rate), [Uplift](https://upliftgtm.com/blog/win-rate-benchmarks)
- Demo-zuerst-Webdesign: „10 Demos → 3–4 Antworten → 1–2 Gespräche → ca. 1 Abschluss pro Woche“ (ohne Datenquelle) [Vorbericht, Anbieter] — [Skip The Pitch](https://skipthepitch.app/resources/demo-first-web-design-outreach); 11 vorgebaute Seiten → 5 Verkäufe in einer Woche (Einzelfall) [Vorbericht, Erfahrung] — [Substack „Amber“](https://vibecodewithamber.substack.com/p/how-i-made-5000-in-a-week-selling)
- **Show-Rate (neu, weil im Vorbericht als Lücke markiert):** No-Show bei **per Kaltanruf vom SDR gebuchten Terminen 39 %** (Show ≈ 61 %), Kalt-E-Mail 36 %, Inbound 15 %, Sofortbuchung 8 %; Same-Day-Termine ca. **7 %** No-Show; Termine ≥ 8 Tage im Voraus deutlich schlechter. Werte sind laut Autor teils „approximiert“ aus 11 Fremdquellen, nur 6.428 Meetings als eigene Stichprobe [Web, neu, Anbieter] — [Focus Digital, 14.09.2026](https://focus-digital.co/average-no-show-rate-for-booked-sales-meetings-by-booking-channel/). Andere Anbieter: 25–35 % No-Show für kalt gebuchte Outbound-Demos — [SalesHive](https://saleshive.com/blog/how-to-reduce-b2b-meeting-no-shows); Booked-to-held 80–95 % für SMB-Teams — [Umbrex](https://umbrex.com/resources/company-analysis/sales/meetings-held-per-rep/) (beides nur Suchauszug)

**Verzögerung bis Zahlung**
- Deals < 1.000 $ ca. **25 Tage**, 1.000–5.000 $ ca. 40 Tage bis Abschluss [Vorbericht, Anbieter] — [Focus Digital](https://focus-digital.co/average-sales-cycle-length-by-industry/); < 5.000 $: 14–28 Tage — [Winsavvy](https://www.winsavvy.com/?p=73260)
- Abschluss am Tag des 30-Min.-Termins kommt vor (Dachdecker zahlte sofort) [Vorbericht, Erfahrung] — [Goodreads/Website Profit Course](https://www.goodreads.com/author_blog_posts/21141626-what-i-learned-making-100-hour-on-my-first-project)
- Vorbericht-Ableitung: vom ersten Gespräch bis Zahlung realistisch 2–6 Wochen — `trichter_abschluss.md`, Abschnitt 5

**Wiederholungen und Leadverbrauch**
- Cognism: „three attempts is the sweet spot“, 93 % der Gespräche bis zum 3. Anruf [Vorbericht, Anbieter] — [Cognism](https://cognism.com/blog/cold-calling-statistics)
- Kadenzen mit **1–2 Tagen Abstand** und 6–8 Tagen Gesamtdauer haben die höchsten Kontaktquoten [Vorbericht] — [MarketingProfs/InsideSales](https://www.marketingprofs.com/charts/2019/40610/the-optimal-sales-cadence-frequency-and-duration-benchmarks)
- Widerspruch („kein Interesse“) in jeder Form beachten, Sperrliste führen [Vorbericht] — [IHK Wiesbaden](https://www.ihk.de/wiesbaden/recht/rechtsberatung/internetrecht-und-werbung/telefonwerbung-1255586)
- Marktgröße: Kammerbezirk Dortmund ca. **20.600 Handwerksbetriebe**, ca. 1.660 Neueintragungen/Jahr [Vorbericht `Leadauswahl drastisch verbessern/kaufsignale_trigger.md`] — [HWK Dortmund Pressedienst](https://www.hwk-do.de/wp-content/uploads/2026/03/HWK-Pressedienst-09-Unternehmensbestand_2025-1.pdf); **94 %** der Handwerksbetriebe haben bereits eine Website (Bitkom 2025, 504 Betriebe) [Vorbericht] — [Bitkom Studienbericht Handwerk](https://www.bitkom.org/sites/main/files/2026-01/bitkom-studienbericht-handwerk.pdf)

**Feiertage / Saison**
- Arbeitgeber dürfen über Weihnachten Betriebsferien anordnen [Web, neu] — [Deutsche Handwerks Zeitung](https://www.deutsche-handwerks-zeitung.de/weihnachten-zuschlaege-urlaub-142748/); als Orientierung für die Dauer gelten etwa **zwei Wochen** [Web, neu, Ratgeber] — [Berliner Sparkasse](https://www.berliner-sparkasse.de/fi/home/ratgeber/ratgeber-handwerk/betriebsferien-im-handwerk.html?n=true)
- Keine Umfrage gefunden, wie viele Handwerksbetriebe zwischen den Jahren schließen oder wie die Erreichbarkeit sinkt [Web, neu – Suche ohne Treffer].
- Winter ist im Handwerk saisonal nachfrageschwächer (ZDH) [Vorbericht] — [Handwerksblatt](https://www.handwerksblatt.de/betriebsfuehrung/konjunktur-im-handwerk-tritt-auf-der-stelle)
- Werbeanrufe an Sonn-/Feiertagen gelten laut BNetzA in der Regel als belästigend (Verbraucherkontext) [Vorbericht] — [Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Vportal/TK/Aerger/Faelle/PredictiveDialer/artikel.html)

### Inferences

#### Modellstruktur [Modell]
Tagesgenaue Simulation ab 07.12.2026, 52 Wochen Wählbetrieb, vektorisiert über 4.000 Läufe:
1. **Kalender:** Wähltage = Mo–Fr ohne gesetzliche NRW-Feiertage (25./26.12., 01.01., Karfreitag 26.03.27, Ostermontag 29.03.27, 06.05., 17.05., 27.05.27 …); 24.12. und 31.12. wählt er nicht [Annahme].
2. **Wählversuche/Tag** je Profil (s. u.), an Arbeitstagen ×U(0,85; 1,10) Tagesschwankung; mit Wahrscheinlichkeit 0,8 (= 4 von 5 Tagen) wird überhaupt gewählt (Profile B, C).
3. **Reihenfolge:** zuerst fällige Wiederholungen (Versuch 3, dann 2), dann neue Nummern. Sind keine Nummern da, verfallen die Wählversuche („ungenutzt“) — so wirkt die **Leaderschöpfung**.
4. **Pro Wählversuch:** echtes Gespräch mit Entscheider mit p = p_connect × p_conv × Feiertagsfaktor. Kein Gespräch → Versuch 2 nach 1–2 Werktagen, Versuch 3 nach weiteren 2–3 Werktagen, danach Nummer verbraucht. Jedes Gespräch beendet die Nummer: positiver Schritt (p_pos) oder „kein Interesse“ (nie wieder anrufen).
5. **Nach positivem Schritt:** Demo gesehen/Termin gehalten (p_show) → Kauf (p_close) → Zahlung nach Lag ~ Lognormal(Median je Szenario, σ = 0,7) Kalendertagen; über Weihnachten läuft die „Entscheidungsuhr“ langsamer (Gewicht 0,15–0,7).
6. **Parameterunsicherheit:** Jeder Lauf zieht seine „wahren“ Quoten gleichverteilt aus ±20 % um den Szenariowert (ein Solo-Anfänger kennt seine Quoten nicht). Dazu kommt binomiales Zufallsrauschen.
7. **Leads:** Start 466 Nummern; ab Woche 2 jeden Montag +200 neu gescrapte Nummern [Annahme] bis zur Obergrenze von 3.000 Nummern insgesamt [Annahme: Dortmund + Nachbarstädte; reine 6 %-Rechnung (Bitkom) ergäbe im Kammerbezirk nur ≈ 1.240 Betriebe ohne Website].

#### Eingaben [Modell; Quellen siehe Cited Findings]
| Eingabe | Pessimistisch | Basis | Optimistisch | Herkunft |
|---|---|---|---|---|
| p_connect (Verbindung/Wählversuch) | 5,3 % | 9,9 % | 13,3 % | Orum / Belkins / Cognism [Anbieter] |
| p_conv (Verbindung → echtes Gespräch) | 50 % | 58 % | 65 % | Belkins 58 %, ±[Annahme] |
| p_pos (Gespräch → Termin oder vereinbarter Demo-Link) | 4,6 % | 10 % | 20 % | Belkins / [Annahme] / [Annahme] wie Vorbericht-Tabelle |
| p_show (Demo gesehen / Termin gehalten) | 55 % | 65 % | 80 % | Focus Digital: Kaltanruf-Termine 61 % Show; Same-Day 93 % [Anbieter] |
| p_close (gesehene Demo → Kauf) | 10 % | 18 % | 28 % | Vorbericht: Termin→Angebot 50–70 % × Angebot→Abschluss 20–40 % |
| Lag Gespräch → Zahlung (Median, Kalendertage) | 28 | 18 | 10 | Focus Digital 25 Tage (< 1.000 $), Vorbericht 2–6 Wochen, Same-Day-Fälle |
| Feiertage 21.–23.12. | Erreichbarkeit ×0,8; Bereitschaft ×0,6; Entscheidungsuhr ×0,6 | | | [Annahme] |
| Feiertage 24.12.–03.01. | ×0,35; ×0,4; ×0,15 | | | [Annahme], „≈ 2 Wochen Betriebsferien“ |
| Feiertage 04.–06.01. | ×0,85; ×0,8; ×0,7 | | | [Annahme] |
| max. Versuche pro Nummer | 3 | 3 | 3 | Aufgabe / Cognism / Belkins |

Wählprofile: **A** = 90/Tag an 5 von 5 Tagen ab Tag 1; **B** = 90/Tag an 4 von 5 Tagen; **C** = Hochlauf 20 (Woche 1) → 30 → 50 → ab Woche 4 80/Tag, an 4 von 5 Tagen (**realistische Referenz**); **D** = Status quo 11/Tag an allen Tagen.

#### Analytischer Erwartungswert (ohne Zufall, ohne Feiertage) [Modell]
| Szenario | Gespräch/Wählv. | Verkauf/Wählv. | Wählv. für 4 Verkäufe | Gespräch pro Nummer (3 Versuche) | Verkäufe aus 466 Nummern | Nummern für 4 Verkäufe | AT bei 90/Tag | AT bei 64/Tag (80 × 4/5) | AT bei 11/Tag |
|---|---|---|---|---|---|---|---|---|---|
| pessimistisch | 2,65 % | 0,0067 % | ≈ 59.700 | 7,7 % | 0,09 | ≈ 20.400 | 663 | 932 | 5.424 |
| basis | 5,74 % | 0,067 % | ≈ 5.950 | 16,3 % | 0,89 | ≈ 2.100 | 66 | 93 | 541 |
| optimistisch | 8,65 % | 0,39 % | ≈ 1.030 | 23,8 % | 4,96 | ≈ 380 | 11 | 16 | 94 |

#### Ergebnis Monte Carlo [Modell] (AT = Arbeitstage Mo–Fr ohne NRW-Feiertage ab 07.12.2026; Wo = Kalenderwochen ab Start; Zeitpunkt = Zahlungseingang des 4. Verkaufs)
| Trichter | Profil | P25 AT | Median AT | P75 AT | P90 AT | P25 Wo | Median Wo | P75 Wo | P90 Wo | Median-Datum | P(bis 28.02.27) | P(bis 31.03.27) | P(bis 30.06.27) | P(in 52 Wo.) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| pessimistisch | A 90/Tag 5/5 | > 52 Wo. | > 52 Wo. | > 52 Wo. | > 52 Wo. | – | – | – | – | – | 0 % | 0 % | 0 % | 0 % |
| pessimistisch | B 90/Tag 4/5 | > 52 Wo. | > 52 Wo. | > 52 Wo. | > 52 Wo. | – | – | – | – | – | 0 % | 0 % | 0 % | 0 % |
| pessimistisch | C Hochlauf 4/5 | > 52 Wo. | > 52 Wo. | > 52 Wo. | > 52 Wo. | – | – | – | – | – | 0 % | 0 % | 0 % | 0 % |
| pessimistisch | D 11/Tag | > 52 Wo. | > 52 Wo. | > 52 Wo. | > 52 Wo. | – | – | – | – | – | 0 % | 0 % | 0 % | 0 % |
| basis | A 90/Tag 5/5 | 66 | 86 | > 52 Wo.¹ | > 52 Wo.¹ | 13,4 | 18,0 | – | – | 11.04.27 | 18 % | 43 % | 74 % | 75 % |
| basis | B 90/Tag 4/5 | 76 | 102 | 159 | > 52 Wo.¹ | 15,4 | 21,1 | 33,2 | – | 03.05.27 | 11 % | 30 % | 73 % | 76 % |
| **basis** | **C Hochlauf 4/5** | **90** | **118** | **171** | **> 52 Wo.¹** | **18,6** | **25,0** | **35,4** | – | **30.05.27** | **5 %** | **18 %** | **65 %** | **76 %** |
| basis | D 11/Tag | > 52 Wo. | > 52 Wo. | > 52 Wo. | > 52 Wo. | – | – | – | – | – | 0 % | 0 % | 1 % | 12 % |
| optimistisch | A 90/Tag 5/5 | 23 | 27 | 33 | 38 | 4,7 | 5,6 | 6,7 | 7,9 | 14.01.27 | 100 % | 100 % | 100 % | 100 % |
| optimistisch | B 90/Tag 4/5 | 24 | 29 | 37 | 43 | 5,1 | 6,1 | 7,6 | 9,0 | 18.01.27 | 98 % | 100 % | 100 % | 100 % |
| optimistisch | C Hochlauf 4/5 | 33 | 38 | 47 | 55 | 6,9 | 8,0 | 9,6 | 11,3 | 31.01.27 | 94 % | 99 % | 100 % | 100 % |
| optimistisch | D 11/Tag | 77 | 107 | 148 | 193 | 15,7 | 22,3 | 30,9 | 40,0 | 11.05.27 | 11 % | 28 % | 72 % | 97 % |

¹ Grund für „> 52 Wochen“ im Basisszenario ist die **Lead-Obergrenze von 3.000 Nummern**: In ≈ 24 % der Läufe reichen 3.000 Nummern nicht für 4 Verkäufe. Mit unbegrenztem Nachschub (200/Woche) wird Basis × C zu P25 90 / Median 118 / P75 161 / **P90 208 AT (≈ 42 Wochen)**, P(in 52 Wochen) 97 %.

- Optimistisch × A: P(bis 31.01.27) = 91 %; Optimistisch × C: 53 %. Basis: P(bis 31.01.27) ≤ 2 % in allen Profilen.
- „Wählversuche bis zum 4. Abschluss“ (Median, nur erfolgreiche Läufe): Basis ≈ 5.050–5.200, Optimistisch ≈ 1.000–1.350; Pessimistisch ≈ 7.200–7.500 nur in den (fast nicht vorkommenden) Glücksläufen.
- **Leaderschöpfung ist im Basis- und Pessimistik-Fall bindend:** Mit nur 466 Nummern und ohne Nachscrapen liegt die Chance auf 4 Verkäufe innerhalb eines Jahres bei **1 %** (Basis × C); bei Obergrenze 1.240 Nummern bei **18 %**. Im optimistischen Fall reichen 466 Nummern rechnerisch für ≈ 5 Verkäufe.
- Der Status quo (11/Tag) ist nicht „langsamer derselbe Weg“, sondern im Basisszenario ein anderer Ausgang: ≈ 541 Arbeitstage Erwartungswert (> 2 Jahre).

#### Python-Code (vollständig, so ausgeführt)
Datei 1 `prognose_4_verkaeufe.py` (Simulationskern + Haupttabelle):

```python
"""
Monte-Carlo-Prognose: Wann erreicht ein Solo-Kaltakquisiteur (manuelles Waehlen, Handwerker, DE)
den 4. bezahlten Verkauf (979 EUR einmalig; 4 x 979 = 3.916 EUR > 3.200 EUR Ziel)?

Start: Montag, 07.12.2026. Simulation auf Tagesebene, vektorisiert ueber alle Laeufe.
Trichter pro Waehlversuch:
  Waehlversuch --p_connect--> Verbindung --p_conv--> echtes Gespraech mit Entscheider
  Gespraech --p_pos--> positiver naechster Schritt (Termin oder vereinbarter Demo-Link)
             sonst "kein Interesse" -> Nummer gesperrt (nie wieder anrufen)
  positiver Schritt --p_show--> Demo tatsaechlich gesehen / Termin gehalten
  Demo gesehen --p_close--> Kauf; Zahlung nach Verzoegerung "lag" (Kalendertage, lognormal)
Nicht erreicht (kein Abheben/Mailbox/Buero) -> naechster Versuch (max. 3 Versuche pro Nummer),
Versuch 2 nach 1-2 Werktagen, Versuch 3 nach weiteren 2-3 Werktagen; danach Nummer verbraucht.
Leadpool: 466 Nummern + woechentliches Nachscrapen (refill/Woche) bis Obergrenze (cap).
"""
import datetime as dt
import numpy as np

START = dt.date(2026, 12, 7)          # Montag
DIAL_DAYS = 365                         # 52 Wochen Waehlbetrieb simulieren
CAL_DAYS = DIAL_DAYS + 200              # Puffer fuer spaete Zahlungen
PRICE = 979
GOAL_SALES = 4

# ---------------- Kalender ----------------
# Gesetzliche Feiertage NRW (Dortmund) im Zeitraum; Ostern 2027 = 28.03.2027
HOLIDAYS = {dt.date(2026, 12, 25), dt.date(2026, 12, 26), dt.date(2027, 1, 1),
            dt.date(2027, 3, 26), dt.date(2027, 3, 29), dt.date(2027, 5, 1),
            dt.date(2027, 5, 6), dt.date(2027, 5, 17), dt.date(2027, 5, 27),
            dt.date(2027, 10, 3), dt.date(2027, 11, 1), dt.date(2027, 12, 25),
            dt.date(2027, 12, 26)}
CALLER_OFF = {dt.date(2026, 12, 24), dt.date(2026, 12, 31)}   # Annahme: Heiligabend/Silvester kein Waehlen

dates = [START + dt.timedelta(days=i) for i in range(CAL_DAYS)]
is_bizday = np.array([(d.weekday() < 5 and d not in HOLIDAYS) for d in dates])
is_callday = np.array([b and (d not in CALLER_OFF) for b, d in zip(is_bizday, dates)])

# Feiertagseffekt (ANNAHME, keine Quelle mit Zahlen gefunden)
connect_mult = np.ones(CAL_DAYS)   # Erreichbarkeit
pos_mult = np.ones(CAL_DAYS)       # Bereitschaft zu naechstem Schritt
lag_weight = np.ones(CAL_DAYS)     # wie schnell Entscheidungen "voranschreiten"
for i, d in enumerate(dates):
    if dt.date(2026, 12, 21) <= d <= dt.date(2026, 12, 23):
        connect_mult[i], pos_mult[i], lag_weight[i] = 0.80, 0.60, 0.60
    elif dt.date(2026, 12, 24) <= d <= dt.date(2027, 1, 3):      # Betriebsferien-Kern
        connect_mult[i], pos_mult[i], lag_weight[i] = 0.35, 0.40, 0.15
    elif dt.date(2027, 1, 4) <= d <= dt.date(2027, 1, 6):
        connect_mult[i], pos_mult[i], lag_weight[i] = 0.85, 0.80, 0.70
cum_w = np.cumsum(lag_weight)

# k-ter naechster Geschaeftstag nach Tag t (fuer Wiederholungsversuche)
biz_idx = np.flatnonzero(is_bizday)
def kth_next_bizday(t, k):
    j = np.searchsorted(biz_idx, t, side="right") + (k - 1)
    return biz_idx[j] if j < len(biz_idx) else CAL_DAYS - 1
NEXT_BIZ = np.array([[kth_next_bizday(t, k) if k else t for k in range(4)]
                     for t in range(CAL_DAYS)], dtype=np.int64)  # Spalte k = k-ter naechster Geschaeftstag

# Arbeitstage (Mo-Fr ohne Feiertage) seit Start bis inkl. Tag t
bizdays_elapsed = np.cumsum(is_bizday)

# ---------------- Szenarien ----------------
FUNNEL = {
    #             p_connect p_conv  p_pos  p_show p_close lag_median(Kalendertage)
    "pessimistisch": dict(p_connect=0.053, p_conv=0.50, p_pos=0.046, p_show=0.55, p_close=0.10, lag_med=28),
    "basis":         dict(p_connect=0.099, p_conv=0.58, p_pos=0.10,  p_show=0.65, p_close=0.18, lag_med=18),
    "optimistisch":  dict(p_connect=0.133, p_conv=0.65, p_pos=0.20,  p_show=0.80, p_close=0.28, lag_med=10),
}
LEADS = dict(start=466, refill=200, cap=3000)   # refill/Woche und cap = ANNAHME

def profile_target(name, t):
    """Ziel-Waehlversuche am Kalendertag t (nur an Waehltagen relevant)."""
    if name == "A_90_5v5":
        return 90
    if name == "B_90_4v5":
        return 90
    if name == "C_hochlauf_4v5":
        w = t // 7
        return [20, 30, 50][w] if w < 3 else 80
    if name == "C2_hochlauf_5v5":
        w = t // 7
        return [20, 30, 50][w] if w < 3 else 80
    if name == "D_status_quo_11":
        return 11
    raise ValueError(name)

WORK_PROB = {"A_90_5v5": 1.0, "B_90_4v5": 0.8, "C_hochlauf_4v5": 0.8,
             "C2_hochlauf_5v5": 1.0, "D_status_quo_11": 1.0}


def simulate(funnel, profile, n_runs=4000, leads=None, seed=1, jitter=0.20,
             lag_sigma=0.7, holiday=True, no_dials_in_holiday=False):
    rng = np.random.default_rng(seed)
    leads = leads or LEADS
    R = n_runs
    # Parameterunsicherheit innerhalb des Szenarios: jeder Lauf zieht "wahre" Quoten
    def draw(v):
        return np.clip(v * rng.uniform(1 - jitter, 1 + jitter, R), 0, 0.97)
    pc, pv, pp, ps, pk = (draw(funnel[k]) for k in ("p_connect", "p_conv", "p_pos", "p_show", "p_close"))
    lag_med = funnel["lag_med"] * rng.uniform(1 - jitter, 1 + jitter, R)

    fresh = np.full(R, leads["start"], dtype=np.int64)
    added = np.full(R, leads["start"], dtype=np.int64)
    q2 = np.zeros((R, CAL_DAYS), dtype=np.int64)   # faellig fuer Versuch 2 an Tag t
    q3 = np.zeros((R, CAL_DAYS), dtype=np.int64)
    b2 = np.zeros(R, dtype=np.int64)
    b3 = np.zeros(R, dtype=np.int64)
    closes = np.zeros((R, DIAL_DAYS), dtype=np.int64)
    dials_cum = np.zeros((R, DIAL_DAYS), dtype=np.int64)
    pos_cum = np.zeros((R, DIAL_DAYS), dtype=np.int64)
    conv_cum = np.zeros((R, DIAL_DAYS), dtype=np.int64)
    unused_total = np.zeros(R, dtype=np.int64)
    D = np.zeros(R, dtype=np.int64); P = D.copy(); C = D.copy()
    work_prob = WORK_PROB[profile]

    for t in range(DIAL_DAYS):
        b2 += q2[:, t]
        b3 += q3[:, t]
        if dates[t].weekday() == 0 and t >= 7:          # montags nachscrapen
            add = np.minimum(leads["refill"], np.maximum(leads["cap"] - added, 0))
            fresh += add
            added += add
        cm = connect_mult[t] if holiday else 1.0
        pm = pos_mult[t] if holiday else 1.0
        callday = is_callday[t] and not (no_dials_in_holiday and cm < 1.0)
        if callday:
            works = rng.random(R) < work_prob
            target = profile_target(profile, t)
            d = np.where(works, np.rint(target * rng.uniform(0.85, 1.10, R)), 0).astype(np.int64)
            n3 = np.minimum(d, b3); d -= n3; b3 -= n3
            n2 = np.minimum(d, b2); d -= n2; b2 -= n2
            n1 = np.minimum(d, fresh); d -= n1; fresh -= n1
            unused_total += d
            p_talk = pc * pv * cm
            c1 = rng.binomial(n1, p_talk); c2 = rng.binomial(n2, p_talk); c3 = rng.binomial(n3, p_talk)
            miss1, miss2 = n1 - c1, n2 - c2
            # Versuch 2 nach 1-2 Werktagen, Versuch 3 nach 2-3 Werktagen
            m1a = rng.binomial(miss1, 0.5); m2a = rng.binomial(miss2, 0.5)
            q2[:, NEXT_BIZ[t, 1]] += m1a; q2[:, NEXT_BIZ[t, 2]] += miss1 - m1a
            q3[:, NEXT_BIZ[t, 2]] += m2a; q3[:, NEXT_BIZ[t, 3]] += miss2 - m2a
            conv = c1 + c2 + c3
            pos = rng.binomial(conv, pp * pm)
            shows = rng.binomial(pos, ps)
            cl = rng.binomial(shows, pk)
            closes[:, t] = cl
            D = D + (n1 + n2 + n3); P = P + pos; C = C + conv
        dials_cum[:, t] = D; pos_cum[:, t] = P; conv_cum[:, t] = C

    # Zahlungstermine: Lag (lognormal, Kalendertage, gewichtet mit Feiertagsbremse)
    r_idx, t_idx = np.nonzero(closes)
    cnt = closes[r_idx, t_idx]
    r_rep = np.repeat(r_idx, cnt); t_rep = np.repeat(t_idx, cnt)
    lags = rng.lognormal(np.log(lag_med[r_rep]), lag_sigma)
    w = cum_w if holiday else np.arange(1, CAL_DAYS + 1, dtype=float)
    base_w = np.where(t_rep > 0, w[np.maximum(t_rep - 1, 0)], 0.0)
    pay = np.searchsorted(w, base_w + lags)              # Kalenderindex der Zahlung
    pay = np.maximum(pay, t_rep)
    order = np.lexsort((pay, r_rep))
    r_s, pay_s = r_rep[order], pay[order]
    fourth = np.full(R, np.inf)
    # Rang innerhalb Lauf
    first_pos = np.searchsorted(r_s, np.arange(R))
    counts = np.bincount(r_s, minlength=R)
    has4 = counts >= GOAL_SALES
    fourth[has4] = pay_s[first_pos[has4] + GOAL_SALES - 1]
    fourth[fourth >= CAL_DAYS] = np.inf
    # Waehlversuche bis zum 4. Abschluss (Abschlusstag, nicht Zahlungstag)
    close_day4 = np.full(R, -1)
    # 4. Abschluss nach Abschlusstag sortiert
    order2 = np.lexsort((t_rep, r_rep)); t2 = t_rep[order2]
    fp2 = np.searchsorted(r_rep[order2], np.arange(R))
    close_day4[has4] = t2[fp2[has4] + GOAL_SALES - 1]
    dials_to_4 = np.full(R, np.nan)
    dials_to_4[has4] = dials_cum[np.arange(R)[has4], close_day4[has4]]
    return dict(fourth=fourth, dials_cum=dials_cum, pos_cum=pos_cum, conv_cum=conv_cum,
                unused=unused_total, added=added, dials_to_4=dials_to_4,
                total_sales=counts)


def summarize(res):
    f = res["fourth"]
    ok = np.isfinite(f)
    wd = np.where(ok, bizdays_elapsed[np.where(ok, f, 0).astype(int)], np.inf)
    wk = np.where(ok, (f + 1) / 7.0, np.inf)
    def pct(a, q):
        with np.errstate(invalid="ignore"):
            return np.percentile(a, q)
    out = {}
    for q in (25, 50, 75, 90):
        out[f"wd_p{q}"] = pct(wd, q)
        out[f"wk_p{q}"] = pct(wk, q)
        v = pct(np.where(ok, f, np.inf), q)
        out[f"date_p{q}"] = (START + dt.timedelta(days=int(v))) if np.isfinite(v) else None
    for lab, d in (("31.01.", dt.date(2027, 1, 31)), ("28.02.", dt.date(2027, 2, 28)),
                   ("31.03.", dt.date(2027, 3, 31)), ("30.06.", dt.date(2027, 6, 30))):
        idx = (d - START).days
        out[f"p_by_{lab}"] = np.mean(f <= idx)
    out["p_in_52wk"] = np.mean(ok)
    out["dials_to_4_med"] = np.nanmedian(res["dials_to_4"]) if np.any(ok) else np.nan
    out["unused_med"] = np.median(res["unused"])
    out["leads_added_med"] = np.median(res["added"])
    return out


def fmt(v, nd=0):
    if v is None:
        return "> 52 Wo."
    if isinstance(v, dt.date):
        return v.strftime("%d.%m.%y")
    if not np.isfinite(v):
        return "> Horizont"
    return f"{v:.{nd}f}"


if __name__ == "__main__":
    import sys
    N = 4000
    profiles = ["A_90_5v5", "B_90_4v5", "C_hochlauf_4v5", "D_status_quo_11"]
    print("## Haupttabelle (Arbeitstage = Mo-Fr ohne NRW-Feiertage ab 07.12.2026; Wochen = Kalenderwochen ab Start)\n")
    print("| Trichter | Waehlprofil | P25 AT | Median AT | P75 AT | P90 AT | P25 Wo | Median Wo | P75 Wo | P90 Wo | Median-Datum | P90-Datum | P(bis 31.01.) | P(bis 28.02.) | P(bis 31.03.) | P(bis 30.06.) | P(in 52 Wo.) | Waehlv. bis 4. Abschluss (Median) | ungenutzte Waehlv. (Leads leer, Median) |")
    print("|" + "---|" * 19)
    for fn, fp in FUNNEL.items():
        for pr in profiles:
            s = summarize(simulate(fp, pr, N, seed=42))
            print(f"| {fn} | {pr} | {fmt(s['wd_p25'])} | {fmt(s['wd_p50'])} | {fmt(s['wd_p75'])} | {fmt(s['wd_p90'])} | "
                  f"{fmt(s['wk_p25'],1)} | {fmt(s['wk_p50'],1)} | {fmt(s['wk_p75'],1)} | {fmt(s['wk_p90'],1)} | "
                  f"{fmt(s['date_p50'])} | {fmt(s['date_p90'])} | {s['p_by_31.01.']:.0%} | {s['p_by_28.02.']:.0%} | "
                  f"{s['p_by_31.03.']:.0%} | {s['p_by_30.06.']:.0%} | {s['p_in_52wk']:.0%} | {fmt(s['dials_to_4_med'])} | {fmt(s['unused_med'])} |")
    sys.stdout.flush()
```

Datei 2 `analyse.py` (Tornado, Hebel, Feiertage, Frühwarnung):

```python
"""Sensitivitaet, Hebel, Leadpool, Feiertage und Fruehwarn-Checkpoints (nutzt prognose_4_verkaeufe.py)."""
import datetime as dt
import numpy as np
from prognose_4_verkaeufe import (FUNNEL, LEADS, simulate, summarize, fmt, START, CAL_DAYS)

N = 4000
BASE = FUNNEL["basis"]; PESS = FUNNEL["pessimistisch"]; OPT = FUNNEL["optimistisch"]
REF_PROFILE = "C_hochlauf_4v5"

def row(label, s):
    return (f"| {label} | {fmt(s['wd_p25'])} | {fmt(s['wd_p50'])} | {fmt(s['wd_p75'])} | {fmt(s['wd_p90'])} | "
            f"{fmt(s['wk_p50'],1)} | {s['p_by_28.02.']:.0%} | {s['p_by_31.03.']:.0%} | {s['p_by_30.06.']:.0%} | {s['p_in_52wk']:.0%} |")

HDR = ("| Variante | P25 AT | Median AT | P75 AT | P90 AT | Median Wo | P(bis 28.02.) | P(bis 31.03.) | P(bis 30.06.) | P(in 52 Wo.) |\n"
       "|---|---|---|---|---|---|---|---|---|---|")

def run(f=None, prof=REF_PROFILE, leads=None, **kw):
    return summarize(simulate(f or BASE, prof, N, leads=leads, seed=7, **kw))

# 1) Tornado: jeden Parameter einzeln auf pessimistischen bzw. optimistischen Wert
print("## 1) Tornado (Referenz: Basis-Trichter, Hochlauf 20/30/50/80 an 4 von 5 Tagen, Leads 466 + 200/Wo bis 3.000)\n")
print(HDR)
print(row("**Referenz Basis x Hochlauf 4/5**", run()))
for k in ("p_connect", "p_conv", "p_pos", "p_show", "p_close", "lag_med"):
    for lab, src in (("pess.", PESS), ("opt.", OPT)):
        f = dict(BASE); f[k] = src[k]
        print(row(f"{k} = {src[k]} ({lab})", run(f)))
for lab, lp in (("Leads nur 466, kein Nachscrapen", dict(start=466, refill=0, cap=466)),
                ("Leads cap 1.240 (≈ 6 % ohne Website von 20.600 HWK-Betrieben)", dict(start=466, refill=200, cap=1240)),
                ("Leads unbegrenzt, 200/Wo", dict(start=466, refill=200, cap=10**9)),
                ("Leads unbegrenzt, 400/Wo", dict(start=466, refill=400, cap=10**9))):
    print(row(lab, run(leads=lp)))
for lab, pr in (("Waehlprofil 90/Tag 5/5", "A_90_5v5"), ("Waehlprofil 90/Tag 4/5", "B_90_4v5"),
                ("Waehlprofil Hochlauf 5/5", "C2_hochlauf_5v5"), ("Waehlprofil Status quo 11/Tag", "D_status_quo_11")):
    print(row(lab, run(prof=pr)))

# 2) Gleiche relative Verbesserung (+25 %) je Stufe
print("\n## 2) Gleiche relative Verbesserung +25 % je Stufe (Basis x Hochlauf 4/5)\n")
print(HDR)
for k in ("p_connect", "p_conv", "p_pos", "p_show", "p_close"):
    f = dict(BASE); f[k] = BASE[k] * 1.25
    print(row(f"{k} x 1,25", run(f)))
f = dict(BASE); f["lag_med"] = BASE["lag_med"] / 1.25
print(row("lag_med / 1,25", run(f)))

# 3) Konkrete Hebel-Pakete
print("\n## 3) Hebel-Pakete gegen Referenz (Basis x Hochlauf 4/5)\n")
print(HDR)
print(row("Referenz", run()))
print(row("Mehr Waehlen: 90/Tag an 5/5 Tagen ab Tag 1", run(prof="A_90_5v5")))
print(row("Mehr Waehlen realistisch: 90/Tag an 4/5 Tagen", run(prof="B_90_4v5")))
f = dict(BASE); f["p_pos"] = 0.15
print(row("Bessere Gespraeche: p_pos 10 % -> 15 %", run(f)))
f_demo = dict(BASE); f_demo.update(p_pos=0.13, p_show=0.85, p_close=0.234)
print(row("Demo-zuerst: p_pos x1,3, p_show 85 %, p_close x1,3", run(f_demo)))
f_fu = dict(BASE); f_fu.update(lag_med=9, p_show=0.80)
print(row("Schnelles Nachfassen: Lag-Median 18 -> 9 Tage, p_show 80 %", run(f_fu)))
print(row("Mehr Leads: unbegrenzt, 400/Wo", run(leads=dict(start=466, refill=400, cap=10**9))))
f_all = dict(BASE); f_all.update(p_pos=0.13, p_show=0.85, p_close=0.234, lag_med=9)
print(row("Demo-zuerst + schnelles Nachfassen", run(f_all)))
print(row("Demo-zuerst + schnelles Nachfassen + 90/Tag 4/5", run(f_all, prof="B_90_4v5")))

# 4) Feiertage
print("\n## 4) Feiertagseffekt (Basis-Trichter)\n")
print(HDR)
for pr in ("A_90_5v5", REF_PROFILE):
    print(row(f"{pr}: mit Feiertagseffekt (Standard)", run(prof=pr)))
    print(row(f"{pr}: ohne Feiertagseffekt (Gedankenexperiment)", run(prof=pr, holiday=False)))
    print(row(f"{pr}: Feiertagseffekt + kein Waehlen 21.12.-06.01.", run(prof=pr, no_dials_in_holiday=True)))
f = OPT
for pr in ("A_90_5v5", REF_PROFILE):
    print(row(f"OPT {pr}: mit Feiertagseffekt", run(f, prof=pr)))
    print(row(f"OPT {pr}: ohne Feiertagseffekt", run(f, prof=pr, holiday=False)))

# 5) Fruehwarnung: analytisch je Szenario
print("\n## 5) Fruehwarn-Checkpoints (analytisch, Binomial, ohne Feiertagsdaempfung)\n")
rng = np.random.default_rng(3)
print("| Waehlv. | Szenario | Verbindungen erw. (P10-P90) | Gespraeche erw. (P10-P90) | pos. Schritte erw. (P10-P90) | P(0 pos. Schritte) | erw. Abschluesse |")
print("|---|---|---|---|---|---|---|")
for n in (300, 500, 1000, 1500):
    for name, f in FUNNEL.items():
        pc = f["p_connect"]; pt = pc * f["p_conv"]; pp = pt * f["p_pos"]; ps = pp * f["p_show"] * f["p_close"]
        def iv(p):
            x = rng.binomial(n, p, 200000)
            return f"{n*p:.1f} ({np.percentile(x,10):.0f}-{np.percentile(x,90):.0f})"
        print(f"| {n} | {name} | {iv(pc)} | {iv(pt)} | {iv(pp)} | {(1-pp)**n:.0%} | {n*ps:.2f} |")

print("\n### Posterior-Wahrscheinlichkeit des Szenarios bei beobachteten positiven Schritten (Gleich-Prior 1/3)\n")
print("| Waehlv. | beobachtete pos. Schritte | P(pess.) | P(basis) | P(opt.) |")
print("|---|---|---|---|---|")
from math import comb
for n in (300, 500, 1000):
    for k in (0, 1, 2, 3, 5, 8):
        L = []
        for f in FUNNEL.values():
            p = f["p_connect"] * f["p_conv"] * f["p_pos"]
            L.append(comb(n, k) * p**k * (1-p)**(n-k))
        L = np.array(L) / sum(L)
        print(f"| {n} | {k} | {L[0]:.0%} | {L[1]:.0%} | {L[2]:.0%} |")

# 6) Fruehwarnung simulationsbasiert: gemischte Szenarien (je 1/3), Hochlauf 4/5
print("\n## 6) Bedingte Prognose: positive Schritte nach X Waehlversuchen -> P(4 Verkaeufe bis 31.03./30.06.) (Mischung P/B/O je 1/3, Hochlauf 4/5)\n")
res = [simulate(f, REF_PROFILE, N, seed=11 + i) for i, f in enumerate(FUNNEL.values())]
fourth = np.concatenate([r["fourth"] for r in res])
dc = np.concatenate([r["dials_cum"] for r in res]); pcum = np.concatenate([r["pos_cum"] for r in res])
scen = np.concatenate([np.full(N, i) for i in range(3)])
i31 = (dt.date(2027, 3, 31) - START).days; i30 = (dt.date(2027, 6, 30) - START).days
print("| nach Waehlv. | pos. Schritte bis dahin | Anteil Laeufe | P(bis 31.03.) | P(bis 30.06.) | davon pess./basis/opt. | typ. Datum erreicht (Median) |")
print("|---|---|---|---|---|---|---|")
for n in (300, 500, 1000):
    reached = dc >= n
    has = reached.any(axis=1)
    day = np.where(has, reached.argmax(axis=1), -1)
    k = np.where(has, pcum[np.arange(len(day)), day], -1)
    med_day = int(np.median(day[has]))
    for lo, hi, lab in ((0, 0, "0"), (1, 1, "1"), (2, 2, "2"), (3, 4, "3-4"), (5, 999, "≥5")):
        m = has & (k >= lo) & (k <= hi)
        if m.sum() < 30:
            continue
        sc = np.bincount(scen[m], minlength=3) / m.sum()
        print(f"| {n} | {lab} | {m.mean():.0%} | {np.mean(fourth[m] <= i31):.0%} | {np.mean(fourth[m] <= i30):.0%} | "
              f"{sc[0]:.0%}/{sc[1]:.0%}/{sc[2]:.0%} | {(START+dt.timedelta(days=med_day)).strftime('%d.%m.%y')} |")

# 7) Erwartungswerte (analytisch): Waehlversuche und Leads pro 4 Verkaeufe
print("\n## 7) Analytischer Erwartungswert: Waehlversuche und Nummern fuer 4 Verkaeufe\n")
print("| Szenario | Gespraech/Waehlv. | Verkauf/Waehlv. | Waehlv. fuer 4 Verkaeufe | Gespraech pro Nummer (3 Versuche) | Verkaeufe pro 466 Nummern | Nummern fuer 4 Verkaeufe | Arbeitstage bei 90/Tag | bei 64/Tag (80 x 4/5) | bei 11/Tag |")
print("|---|---|---|---|---|---|---|---|---|---|")
for name, f in FUNNEL.items():
    pt = f["p_connect"] * f["p_conv"]
    psale = pt * f["p_pos"] * f["p_show"] * f["p_close"]
    reach = 1 - (1 - pt) ** 3
    per_lead = reach * f["p_pos"] * f["p_show"] * f["p_close"]
    dials4 = 4 / psale
    print(f"| {name} | {pt:.2%} | {psale:.4%} | {dials4:,.0f} | {reach:.1%} | {466*per_lead:.2f} | {4/per_lead:,.0f} | "
          f"{dials4/90:.0f} | {dials4/64:.0f} | {dials4/11:.0f} |")
```

Ausführen: `python3 -W ignore prognose_4_verkaeufe.py` (≈ 8 s) und `python3 -W ignore analyse.py` (≈ 30 s).

### Gaps
- **Keine einzige Trichterquote für Kaltanrufe bei deutschen Handwerkern** oder für Deals < 1.000 € (Vorbericht); alle Quoten sind US-B2B-Anbieterwerte. Die Szenariospanne (Faktor 58 zwischen pessimistisch und optimistisch beim Verkauf pro Wählversuch) ist deshalb größer als jede Modellstreuung.
- **Feiertagsfaktoren** (×0,35 Erreichbarkeit zwischen den Jahren usw.) sind reine Annahmen; keine Umfrage zu Betriebsferien-Quoten im Handwerk gefunden; Belkins nennt keine Dezember-/Januarwerte.
- **Nachscrape-Tempo (200/Woche) und Marktgröße (3.000)** sind Annahmen; wie viele passende Betriebe ohne Website es in Dortmund/Ruhr gibt, ist offen (Bitkom-Quote 94 % mit Website ist eine bundesweite Befragung, nicht Dortmund).
- Modell nimmt **konstante Quoten** an. Ein Anfänger lernt (Quoten steigen) oder ermüdet (sinken) — beides nicht modelliert. Unabhängigkeit der Versuche ist angenommen (Vorbericht weist darauf hin, dass ein Nein den nächsten Anruf nicht wahrscheinlicher macht).
- Nicht modelliert: No-Shows, die neu gebucht werden; Rückrufe auf Mailbox; Empfehlungen zufriedener Kunden; Zeitaufwand für Demos/Scrapen, der Wählzeit kostet; rechtliche Unterbrechung (Abmahnung, Rufnummernabschaltung).
- Show-Rate-Quelle (Focus Digital) ist eine Anbieter-Zusammenstellung mit „approximierten“ Kanalwerten ohne Stichprobe je Kanal.

## 2. Welcher Hebel verkürzt die Zeit am stärksten (mehr Wählen vs. bessere Conversion vs. Demo-zuerst vs. schnelleres Nachfassen)?

### Takeaway
Im Modell verkürzt **Demo-zuerst** (vorher gebaute Seite, Link noch im Gespräch, dadurch höhere Termin-, Show- und Abschlussquote) den Median am stärksten: **118 → 71 AT**, P(bis 31.03.) 17 % → 65 %; zusammen mit schnellem Nachfassen **63 AT**, plus 90 Wählversuche an 4/5 Tagen **52 AT (≈ 10,6 Wochen)**. Mehr Wählen allein (90/Tag an 5/5 Tagen ab Tag 1) bringt **118 → 87 AT**, verbrennt aber die Nummernliste schneller (P(in 52 Wo.) sinkt von 77 % auf 73 %). **Strukturell gilt:** Jede Trichterstufe hat bei gleicher relativer Verbesserung (+25 %) exakt dieselbe Wirkung (≈ 101–103 AT); entscheidend ist, **wo realistisch der größte Spielraum liegt** — und der ist bei Gespräch → positiver Schritt (Spanne 4,6–20 %, Faktor 4,3) am größten.

### Cited Findings
- Spanne der Quellen je Stufe (Grundlage für den Tornado): Verbindung 5,3–13,3 % (Faktor 2,5) [Anbieter] — [Orum](https://www.orum.com/blog/power-dialing-vs-parallel-dialing), [Belkins](https://belkins.io/blog/cold-calling-benchmarks), [Cognism](https://cognism.com/reports/cold-calling-report-2026); Gespräch → Termin 4,6 % (Belkins) bis 2,7 % *pro Wählversuch* bei Cognism, was rund 35 % pro Gespräch entspräche (Faktor 10 Widerspruch der Quellen) [Vorbericht] — [Saleshandy (Cognism-Zahl)](https://www.saleshandy.com/blog/cold-calling-statistics), [Cleverly](https://www.cleverly.co/blog/b2b-outbound-benchmarks)
- Show-Rate hängt stark vom Abstand Buchung → Termin ab: Same-Day ≈ 7 % No-Show, Termine 2 Wochen im Voraus 42–67 % (Spanne über veröffentlichte Reihen) [Web, neu, Anbieter] — [Focus Digital](https://focus-digital.co/average-no-show-rate-for-booked-sales-meetings-by-booking-channel/)
- Schnelle Reaktion: viel zitierte HBR-Auswertung (1,25 Mio. Leads, 2011), Kontakt innerhalb einer Stunde ≈ 7× höhere Qualifizierungschance — **nur Sekundärquellen, Inbound-Leads, nicht Kaltakquise** [Web, neu, Suchauszug] — [Neil Patel](https://neilpatel.com/marketing-stats/response-time-new-leads/), [Insurance Journal (Leads360 2010)](https://www.insurancejournal.com/services/newswire/2010/06/14/110352.htm)
- Demo-zuerst: Skip The Pitch (≈ 10 % Demo → Abschluss, ohne Daten), „Amber“ 5 von 11 vorgebauten Seiten verkauft (Einzelfall) [Vorbericht] — [Skip The Pitch](https://skipthepitch.app/resources/demo-first-web-design-outreach), [Substack](https://vibecodewithamber.substack.com/p/how-i-made-5000-in-a-week-selling); deutscher Anbieter Webteam24 ruft Betriebe an, für die vorab eine Website gebaut wurde (keine Quoten) — [webteam24.de](https://www.webteam24.de/)
- Bei kleinem lokalem Pool „verbrennt“ Volumen vor sauberen Grundlagen die Liste [Vorbericht, Anbieter] — [Skipcall SDR-Onboarding](https://skipcall.io/en/blog/sdr-onboarding-plan.md); 460 Wählversuche für 15 Gespräche kaum besser als 300 für 11, wenn man verbrannte Nummern mitzählt — [Aloware](https://aloware.com/blog/power-dialer-call-hundreds-of-leads)

### Inferences
#### Tornado: jeder Parameter einzeln von pessimistisch bis optimistisch (Referenz Basis × Hochlauf 4/5, Median 118 AT) [Modell]
| Parameter (pess. ↔ opt.) | Median AT pess. | Median AT opt. | P(bis 31.03.) pess. ↔ opt. | P(in 52 Wo.) pess. ↔ opt. |
|---|---|---|---|---|
| **p_pos 4,6 % ↔ 20 %** | > 52 Wo. | **75** | 2 % ↔ **58 %** | 26 % ↔ 98 % |
| p_close 10 % ↔ 28 % | > 52 Wo. | 87 | 4 % ↔ 41 % | 36 % ↔ 94 % |
| p_connect 5,3 % ↔ 13,3 % | > 52 Wo. | 97 | 3 % ↔ 32 % | 35 % ↔ 89 % |
| p_show 55 % ↔ 80 % | 135 | 104 | 12 % ↔ 27 % | 66 % ↔ 86 % |
| p_conv 50 % ↔ 65 % | 133 | 110 | 13 % ↔ 22 % | 68 % ↔ 80 % |
| Lag-Median 28 ↔ 10 Tage | 127 | 111 | 11 % ↔ 22 % | 77 % ↔ 77 % |
| Leads: nur 466 ↔ unbegrenzt (200/Wo) | > 52 Wo. | 118 | 1 % ↔ 17 % | 1 % ↔ 97 % |
| Wählprofil: 11/Tag ↔ 90/Tag 5/5 | > 52 Wo. | 87 | 0 % ↔ 43 % | 12 % ↔ 73 % |

#### Gleiche relative Verbesserung (+25 %) je Stufe [Modell]
p_connect, p_conv, p_pos, p_show, p_close jeweils ×1,25 → Median **101–103 AT**, P(bis 31.03.) 27–28 %, P(in 52 Wo.) 86–87 % — praktisch identisch, weil der Trichter multiplikativ ist. Lag ÷1,25 → nur 114 AT. **Folgerung:** Die Frage „welche Stufe“ ist eine Frage, welche Stufe sich mit vertretbarem Aufwand am meisten verbessern lässt. Stufen hinter dem Gespräch (p_pos, p_show, p_close) haben einen Zusatzvorteil: Sie verbrauchen **keine zusätzlichen Nummern** (bei begrenzter Liste wichtig), während höheres Volumen Nummern schneller verbraucht.

#### Konkrete Hebel-Pakete (Referenz Basis × Hochlauf 4/5) [Modell; Stärke der Hebel = Annahme]
| Hebel | Median AT | Median Wo | P(bis 28.02.) | P(bis 31.03.) | P(bis 30.06.) | P(in 52 Wo.) |
|---|---|---|---|---|---|---|
| Referenz | 118 | 24,8 | 4 % | 17 % | 65 % | 77 % |
| Mehr Wählen: 90/Tag an 5/5 Tagen ab Tag 1 | 87 | 18,1 | 17 % | 43 % | 72 % | 73 % |
| Mehr Wählen realistisch: 90/Tag an 4/5 Tagen | 102 | 21,1 | 10 % | 29 % | 73 % | 75 % |
| Hochlauf ohne Fehltage (5/5) | 102 | 21,1 | 7 % | 28 % | 75 % | 76 % |
| Bessere Gespräche: p_pos 10 % → 15 % | 91 | 18,7 | 12 % | 38 % | 87 % | 93 % |
| Schnelles Nachfassen: Lag 18 → 9 Tage, Show 65 → 80 % (Termin am selben/nächsten Tag) | 96 | 20,0 | 13 % | 34 % | 81 % | 86 % |
| **Demo-zuerst: p_pos ×1,3, Show 85 %, p_close ×1,3** | **71** | **14,4** | 29 % | **65 %** | 97 % | 99 % |
| Mehr Leads (unbegrenzt, 400/Wo) | 118 | 24,7 | 4 % | 17 % | 65 % | 97 % |
| Demo-zuerst + schnelles Nachfassen | 63 | 13,0 | 42 % | 74 % | 98 % | 99 % |
| Demo-zuerst + Nachfassen + 90/Tag an 4/5 | 52 | 10,6 | 63 % | 86 % | 98 % | 98 % |

- **Reihenfolge der Hebel (Median-Verkürzung):** Demo-zuerst (−47 AT) > 90/Tag ab Tag 1 an allen Tagen (−31, aber unrealistisch beim heutigen Verhalten) > bessere Gespräche +50 % (−27) > schnelles Nachfassen (−22) > 90/Tag an 4/5 Tagen bzw. keine Fehltage (je −16) > mehr Leads (±0 beim Median, aber +20 Prozentpunkte Erfolgschance in 52 Wochen: **Leadnachschub ist Decke, nicht Tempo**).
- **Wichtigster Einzelbefund für den Status quo:** Von 11 auf ≈ 64 Wählversuche/Tag (Hochlauf, 4/5) zu kommen, ist der Schritt von „12 % in einem Jahr“ auf „Median Ende Mai“. Danach bringt Qualität (Demo-zuerst, Gesprächsführung) mehr als weiteres Volumen.
- **Vorsicht bei der Demo-zuerst-Annahme:** Die Stärke (×1,3 / 85 % / ×1,3) ist nicht gemessen, nur durch Anekdoten und die Show-Rate-Logik (Link im Gespräch ≈ Sofortbuchung, 8 % No-Show) gestützt. Demo-zuerst kostet außerdem Bauzeit pro Lead, die im Modell nicht von der Wählzeit abgezogen wird.
- **Feiertage [Modell]:** Der Weihnachtseffekt kostet im Basisszenario ≈ 4–6 AT Median (A: 81 → 87; C: 114 → 118), im optimistischen Fall ≈ 9 AT (A: 18 → 27 AT, d. h. ohne Feiertage wäre er schon um den 04.01. fertig). Wählen mit hohem Volumen in den Betriebsferien „verbrennt“ frische Nummern bei 35 % Erreichbarkeit: Pause 21.12.–06.01. senkt bei Profil A den Median kaum (87 → 89 AT), erhöht aber P(in 52 Wo.) von 73 % auf 79 %. **Ableitung:** zwischen den Jahren nur Wiederholungen/Vorbereitung (Liste scrapen, Demos bauen), keine frischen Nummern.

### Gaps
- Keine Messung, um wie viel Demo-zuerst die Quoten bei deutschen Handwerkern tatsächlich hebt; alle Hebelstärken sind Annahmen und sollten durch eigene A/B-Zählung (Demo vorab vs. ohne) ersetzt werden.
- Speed-to-lead-Belege stammen aus Inbound-Leads (Formularanfragen), nicht aus Kaltakquise; Original-HBR-Studie nicht geprüft.
- Zeitkosten der Hebel (Demo bauen, Scrapen, Nachfassen) sind nicht gegen die Wählzeit gerechnet; bei einem Solo-Gründer konkurrieren sie direkt.

## 3. Ab wie vielen Wählversuchen kann er beurteilen, ob sein Trichter auf Kurs ist (Frühwarn-Checkpoints)?

### Takeaway
Verbindungs- und Gesprächsquote sind schon nach **≈ 300 Wählversuchen** (≈ Woche 3 im Hochlauf, um den 23.12.) brauchbar ablesbar; die entscheidende Größe **„positive Schritte“** trennt die Szenarien erst nach **≈ 500 Wählversuchen** (≈ 30.12.) ordentlich und nach **≈ 1.000** (≈ Mitte Januar) sicher. Faustregel: **nach 500 Wählversuchen ≥ 3 positive Schritte = Basis-Kurs** (P(4 Verkäufe bis 30.06.) ≈ 84 %), **0–1 = pessimistischer Kurs** (≈ 13–36 %) → dann Gesprächsführung/Angebot (Demo-zuerst) ändern statt mehr wählen. Nach 1.000 Wählversuchen mit ≤ 2 positiven Schritten spricht die Rechnung zu ≥ 81 % (bei 0–1 Schritten zu 95–99 %) für das pessimistische Szenario.

### Cited Findings
- Erste eigene Quoten erst nach ca. 300–500 Wählversuchen ernst nehmen (darunter stark schwankend) [Vorbericht, Ableitung] — `workflow_tracking.md`
- Nach 2 Wochen (≈ 400–900 Wählversuche) eigene Connect-Rate, Gesprächsquote und beste Uhrzeit auswerten [Vorbericht, Ableitung] — `machbarkeit_tagesplan.md`
- Ziele in Wählversuchen und Gesprächen messen, nicht in Verkäufen; Tagesergebnisse bei Verkäufen sind „fast reines Rauschen“ [Vorbericht] — `workflow_tracking.md`; Fortschrittsprinzip — [HBS Working Knowledge (Amabile/Kramer)](https://www.library.hbs.edu/working-knowledge/how-small-wins-unleash-creativity)
- Tagesscoreboard mit Ergebniscodes NA/MB/BU/GK/GS/RR/JA/NEIN-SPERRE [Vorbericht] — `workflow_tracking.md`

### Inferences
#### Erwartete Zählerstände je Checkpoint (Binomial, ohne Feiertagsdämpfung; in Klammern 80 %-Bereich P10–P90) [Modell]
| Wählv. | Szenario | Verbindungen | echte Gespräche | positive Schritte | P(0 positive Schritte) | erw. Abschlüsse |
|---|---|---|---|---|---|---|
| 300 | pess. | 15,9 (11–21) | 8,0 (5–12) | 0,4 (0–1) | 69 % | 0,02 |
| 300 | basis | 29,7 (23–36) | 17,2 (12–22) | 1,7 (0–3) | 18 % | 0,20 |
| 300 | opt. | 39,9 (32–48) | 25,9 (20–32) | 5,2 (2–8) | 1 % | 1,16 |
| 500 | pess. | 26,5 (20–33) | 13,2 (9–18) | 0,6 (0–2) | 54 % | 0,03 |
| 500 | basis | 49,5 (41–58) | 28,7 (22–35) | 2,9 (1–5) | 6 % | 0,34 |
| 500 | opt. | 66,5 (57–76) | 43,2 (35–51) | 8,6 (5–12) | 0 % | 1,94 |
| 1.000 | pess. | 53,0 (44–62) | 26,5 (20–33) | 1,2 (0–3) | 30 % | 0,07 |
| 1.000 | basis | 99,0 (87–111) | 57,4 (48–67) | 5,7 (3–9) | 0 % | 0,67 |
| 1.000 | opt. | 133,0 (119–147) | 86,5 (75–98) | 17,3 (12–23) | 0 % | 3,87 |
| 1.500 | basis | 148,5 (134–163) | 86,1 (75–98) | 8,6 (5–12) | 0 % | 1,01 |

#### Welches Szenario ist wahrscheinlich? (Bayes, Gleich-Prior je 1/3, nur positive Schritte) [Modell]
| Wählv. | beobachtete positive Schritte | P(pess.) | P(basis) | P(opt.) |
|---|---|---|---|---|
| 300 | 0 | 79 % | 20 % | 1 % |
| 300 | 2 | 12 % | 69 % | 19 % |
| 300 | 5 | 0 % | 11 % | 89 % |
| 500 | 0 | 91 % | 9 % | 0 % |
| 500 | 1 | 67 % | 33 % | 0 % |
| 500 | 3 | 8 % | 85 % | 7 % |
| 500 | 5 | 0 % | 57 % | 43 % |
| 500 | 8 | 0 % | 4 % | 96 % |
| 1.000 | 2 | 81 % | 19 % | 0 % |
| 1.000 | 3 | 47 % | 53 % | 0 % |
| 1.000 | 5 | 4 % | 96 % | 0 % |

#### Bedingte Prognose aus der Simulation (Mischung der 3 Szenarien je 1/3, Hochlauf 4/5) [Modell]
| nach Wählv. (typ. Datum) | positive Schritte bis dahin | P(4 Verkäufe bis 31.03.) | P(bis 30.06.) |
|---|---|---|---|
| 300 (≈ 23.12.26) | 0 | 5 % | 16 % |
| 300 | 1 | 19 % | 44 % |
| 300 | 2 | 43 % | 71 % |
| 300 | 3–4 | 73 % | 90 % |
| 300 | ≥ 5 | 96 % | 99 % |
| 500 (≈ 30.12.26) | 0 | 4 % | 13 % |
| 500 | 1 | 13 % | 36 % |
| 500 | 2 | 32 % | 65 % |
| 500 | 3–4 | 62 % | 84 % |
| 500 | ≥ 5 | 95 % | 99 % |
| 1.000 (≈ 13.01.27) | 0–1 | 0–1 % | 2–8 % |
| 1.000 | 2 | 5 % | 25 % |
| 1.000 | 3–4 | 15 % | 54 % |
| 1.000 | ≥ 5 | 75 % | 91 % |

#### Ableitung: Checkpoint-Regeln für die Strichliste
1. **Nach 300 Wählversuchen – Technik-Check:** Verbindungen < ≈ 20 (unter Basis-P10 von 23) → Liste/Uhrzeit/Nummernqualität prüfen (Handy vs. Festnetz, Zeitfenster früh/ab 16 Uhr laut Vorbericht), bevor Volumen steigt. Gespräche < ≈ 12 → zu viele Büro/Partner/Mailbox.
2. **Nach 500 Wählversuchen – Trichter-Check:** ≥ 3 positive Schritte = auf Basis-Kurs; ≥ 5 = Richtung optimistisch; 0–1 = pessimistisch → Opener/Angebot ändern (Demo-zuerst), nicht nur mehr wählen. Diagnose über Gespräch → positiver Schritt: Basis ≈ 10 % (≈ 3 von 29 Gesprächen).
3. **Nach 1.000 Wählversuchen – Go/No-go:** ≥ 5 positive Schritte und mindestens 1 gehaltene Demo mit Kauf oder festem Rückmeldetag; ≤ 2 positive Schritte → mit dem jetzigen Ansatz sind 4 Verkäufe bis Sommer unwahrscheinlich (≤ 25 %).
4. **Verkäufe selbst taugen nicht als Frühwarnung:** Nach 1.000 Wählversuchen erwartet das Basisszenario nur 0,67 Abschlüsse — 0 Verkäufe zu diesem Zeitpunkt ist normal. Die Nummernliste (466) ist bei Hochlauf etwa Mitte bis Ende Januar mit Erstversuchen durch; der Nachschub muss vorher stehen.
5. Weil die Checkpoints in die Feiertage fallen (300 ≈ 23.12., 500 ≈ 30.12.), sind die dort gemessenen Quoten nach unten verzerrt (Erreichbarkeit ×0,35 angenommen); Wählversuche aus 21.12.–06.01. getrennt zählen.

### Gaps
- Die Checkpoint-Schwellen setzen voraus, dass die drei Szenarien die Wirklichkeit einrahmen; liegt die echte Quote außerhalb (z. B. Handwerker-Inhaber nehmen am Handy viel häufiger selbst ab), gelten die Posterior-Werte nicht.
- „Positiver Schritt“ muss sauber definiert gezählt werden (Termin **oder** ausdrücklich vereinbarter Demo-Link); ein unscharfer Code verfälscht die wichtigste Frühwarngröße.
- Keine Quelle zu typischen Lernkurven von Solo-Anfängern im Telefonvertrieb gefunden; frühe Quoten können systematisch schlechter sein als spätere.
