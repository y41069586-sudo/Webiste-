# Recht und Pipeline: Lead-Datenbank kleiner Betriebe für Briefwerbung (Deutschland, Stand 12/2026)

> Recherche-Notizen, keine Rechtsberatung. Unsicherheiten sind markiert. Repo-Dateien wurden nur gelesen.
> Geprüft am 01.12.2026. Primärquellen: DSK-Orientierungshilfe Werbung (Feb. 2022, Volltext ausgewertet),
> Google Maps Platform EEA Places API Permitted Uses (Volltext abgerufen), OSMF Licence and Legal FAQ,
> Rechtsprechung (OLG Stuttgart 2 U 63/22, EuGH C-621/22) über Sekundärquellen.

## 1. DSGVO: Rechtsgrundlage, Art. 14, Art. 21, Dokumentation (LIA), Fristen, Robinsonliste

### Takeaway
Briefwerbung an Einzelunternehmer aus öffentlichen Quellen lässt sich auf Art. 6 Abs. 1 lit. f DSGVO
(ErwGr. 47) stützen. Das verlangt aber eine dokumentierte Abwägung im Einzelfall. Die Information nach
Art. 14 muss spätestens mit dem ersten Brief kommen, deutlich vom Werbetext getrennt. Ein Widerspruch ist
unverzüglich umzusetzen und darf in einer Werbesperrdatei gespeichert werden. Der Abgleich mit der
Robinsonliste ist freiwillig. Das größte Risiko liegt in der DSK-Aussage zum Profiling: Werden Leads
automatisiert mit externen Daten (Bewertungen, Social-Präsenz, Scores) ausgewählt, kippt die Abwägung
nach Ansicht der DSK eher zugunsten der Betroffenen.

### Cited Findings
**Rechtsgrundlage**
- Neben der Einwilligung ist die Interessenabwägung nach Art. 6 Abs. 1 UAbs. 1 lit. f DSGVO die Grundlage für Direktwerbung. ErwGr. 47 sagt: Direktwerbung „kann als eine einem berechtigten Interesse dienende Verarbeitung betrachtet werden“. Die DSK nennt postalische Werbung ausdrücklich als Form der Direktwerbung (DSK OH Werbung 2022, Ziff. 1.1–1.2, S. 2–3) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- Die Abwägung muss sich auf den konkreten Einzelfall, also das konkrete Werbevorhaben, beziehen. Ein Verweis auf abstrakte oder vergleichbare Fälle reicht nicht. Maßgeblich sind die subjektiven und die objektiv vernünftigen Erwartungen der Betroffenen. Die Informationen nach Art. 13/14 erweitern diese Erwartungen nicht. Werden die Informationspflichten verletzt, wirkt sich das aber negativ auf die Abwägung aus (Ziff. 1.3.1, S. 3) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- Zu Art. 5-Grundsätzen in der Abwägung zählt ausdrücklich die „Nennung der Quelle der Daten, wenn Fremddaten verarbeitet werden, Art. 14 Abs. 2 lit. f“ (S. 4) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- **Profiling-Warnung (zentral für die Pipeline):** Laut DSK sprechen „automatisierte Selektionsverfahren zur Erstellung detaillierter Profile, Verhaltensprognosen bzw. Analysen, die zu zusätzlichen Erkenntnissen führen“ für ein Überwiegen der Betroffeneninteressen. Dann sei eine Einwilligung nötig, und der Verweis auf Art. 21 reiche nicht. Auch „die Erstellung eines Profils unter Verwendung externer Datenquellen (z. B. Informationen aus sozialen Netzwerken) für Zwecke der Direktwerbung (Werbescores)“ führe in der Regel zum Überwiegen. Eine Selektion ohne zusätzlichen Erkenntnisgewinn, etwa nach PLZ, sei dagegen unkritisch (Ziff. 1.3.2 a/b, S. 4). Diese Praxisfälle betreffen allerdings Bestandskunden „nach Bestellung“ — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- Ist ein Kontaktweg nach § 7 UWG unzulässig, fehlt nach DSK schon das berechtigte Interesse. Die UWG-Wertungen fließen also in die DSGVO-Abwägung ein (Ziff. 1.4, S. 5, mit Verweis auf OVG Saarland, 16.02.2021, 2 A 355/19) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- Die DSK-OH behandelt den **Adresshandel ausdrücklich nicht** (S. 1, Fußnote): „Diese Orientierungshilfe thematisiert nicht das Thema Adresshandel, da hierzu gesonderte Beratungen erfolgen werden.“ Zur Neukundengewinnung aus selbst recherchierten öffentlichen Quellen äußert sie sich nicht direkt — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- **Kein Auslesen von Impressumsdaten:** Daten aus einem Online-Impressum zu Werbezwecken auszulesen, ist laut DSK „nicht zulässig“. Sie seien zwar allgemein zugänglich, aber nicht freiwillig, sondern aufgrund gesetzlicher Pflicht (§ 5 TMG bzw. heute DDG, § 18 MStV) veröffentlicht. Deshalb falle die Abwägung „regelmäßig“ gegen die werbliche Nutzung aus (Ziff. 4.2, S. 15) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- **OLG Stuttgart, Beschl. v. 02.02.2024, 2 U 63/22:** Personalisierte Briefwerbung an eine Person ohne Kundenbeziehung lässt sich auf Art. 6 Abs. 1 lit. f stützen. Eine vorherige Kundenbeziehung ist keine Voraussetzung. Der Brief ist erforderlich, weil E-Mail ohne Einwilligung unzumutbar wäre. Der bloße Wunsch, keine Werbung zu erhalten, überwiegt nicht. Unzulässig wird künftige Werbung erst nach einem Widerspruch gemäß Art. 21 Abs. 2. Vorinstanz: LG Stuttgart, 25.02.2022, 17 O 807/21 (die Sekundärquelle schreibt „17 O 07/21“; das Aktenzeichen weicht zwischen den Quellen ab) — [IT-Recht Kanzlei](https://www.it-recht-kanzlei.de/olg-stuttgart-briefwerbung-datenschutz.html); [Dr. Datenschutz](https://www.dr-datenschutz.de/werbung-per-post-neukunden-dsgvo-konform-akquirieren/)
- **EuGH C-621/22 (KNLTB), 04.10.2024:** Rein kommerzielle Interessen können ein berechtigtes Interesse sein. Die drei kumulativen Voraussetzungen bleiben: berechtigtes Interesse, Erforderlichkeit, keine überwiegenden Betroffeneninteressen — [Hogan Lovells](https://prod.hoganlovells.com/en/publications/cjeu-clears-the-air-dutch-dpas-interpretation-of-legitimate-interests-is-too-strict); [Loschelder Newsletter 10/2024](https://loschelder.de/fileadmin/redaktion/newsletter/pdf/datenschutzrecht/2024_10_Oktober_1_Beitrag.pdf). Nach Dr. Datenschutz (Artikel vom 06.10.2026) betont der EuGH, dass auch die übrigen DSGVO-Pflichten einschließlich Art. 13/14 erfüllt sein müssen. Verstöße können also auf die Rechtmäßigkeit durchschlagen — [Dr. Datenschutz](https://www.dr-datenschutz.de/werbung-per-post-neukunden-dsgvo-konform-akquirieren/)
- Firmendaten juristischer Personen fallen nicht unter die DSGVO. Eine Firmenanschrift mit Personennamen ist dagegen personenbezogen (Leserkommentar zur Diskussion bei Dr. Datenschutz, keine Primärquelle) — [Dr. Datenschutz](https://www.dr-datenschutz.de/werbung-per-post-neukunden-dsgvo-konform-akquirieren/). Das BayLDA-Infoblatt zur Werbung gibt es, für Einzelunternehmer wurde es hier nicht ausgewertet — [BayLDA](https://www.lda.bayern.de/media/Info-Blatt_Verantwortliche_Datenverwendung_Werbung_DS-GVO_4-2019.pdf)
- Öffentliche Verzeichnisse wie Gelbe Seiten können eine Grundlage für das berechtigte Interesse sein. Die Rechtslage gilt aber als ungeklärt (Diskussion bei Dr. Datenschutz, nicht im Haupttext) — [Dr. Datenschutz](https://www.dr-datenschutz.de/werbung-per-post-neukunden-dsgvo-konform-akquirieren/)

**Art. 14 – Zeitpunkt und Form**
- Die Information muss „innerhalb einer angemessenen Frist, jedenfalls zum Zeitpunkt der ersten Kommunikation (Aussendung einer Werbung), spätestens aber innerhalb eines Monats nach Erhalt der Daten erfolgen“, je nachdem, was zuerst eintritt. Kommt sie mit der ersten Werbung, sind Information und Werbetext „klar voneinander zu trennen“. Die Information, einschließlich des Widerspruchshinweises, ist „deutlich herauszustellen“ (Ziff. 2.2, S. 8–9) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- **Folge der Ein-Monats-Frist:** Wer Lead-Daten mehr als einen Monat vor dem ersten Brief erhebt, muss gesondert informieren. Sonst ist Art. 14 Abs. 3 lit. a verletzt. Das betrifft die Pipeline direkt, siehe Abschnitt 5 — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- Auf Briefen und Bestellkarten müssen mindestens die wichtigsten Informationen abgedruckt sein: Verantwortlicher, Zwecke, Rechte sowie die Verarbeitungen mit der stärksten Wirkung oder solche, mit denen man nicht rechnet. Für den Rest genügt eine URL oder ein QR-Code (S. 8) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- **Nachweispflicht:** Es ist zu dokumentieren, welche Informationen wann bereitgestellt wurden. Empfohlen wird eine „revisionsfeste Dokumentation der tatsächlich genutzten Texte mit Versionsnummer“, auf die in der Einzelfall-Dokumentation verwiesen wird (S. 8) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)

**Art. 21 – Widerspruch, Werbesperrdatei**
- Der Hinweis auf das Widerspruchsrecht muss nach Art. 21 Abs. 4 verständlich und von anderen Informationen getrennt sein. Zur Nachweisbarkeit empfiehlt die DSK ihn „bei jeder Werbesendung“ (Ziff. 5.2, S. 17) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- Werbesperrdateien sind über Art. 21 Abs. 3 und Art. 6 Abs. 1 lit. f i. V. m. Art. 17 Abs. 3 lit. b zulässig. Voraussetzung: Die Werbung selbst beruht auf lit. f. Betroffene sind über Sinn und Zweck der Sperrdatei zu unterrichten. Wer ausdrücklich die Löschung auch aus der Sperrdatei verlangt, ist darauf hinzuweisen, dass er dann wieder Werbung erhalten kann (Ziff. 5.1, S. 16) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf). Dr. Datenschutz nennt als Grundlage dagegen Art. 6 Abs. 1 lit. c. Hier weichen die Quellen ab — [Dr. Datenschutz](https://www.dr-datenschutz.de/werbung-per-post-neukunden-dsgvo-konform-akquirieren/)
- Ein Widerspruch ist „unverzüglich“ umzusetzen, auch wenn er formlos eingeht. Es sind stets aktuelle Datenbestände zu verwenden. Bei Briefen gilt: „keine neuen Verarbeitungen (wie z. B. neue Druckaufträge)“ dürfen starten. Nur bei bereits laufenden Großaktionen ist eine kurze Übergangszeit zumutbar, die dem Betroffenen in einem Antwortschreiben möglichst genau zu nennen ist (Ziff. 5.4, S. 19) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)

**Speicherdauer**
- Die DSK nennt keine feste Löschfrist für Werbedaten. Erwartungen an werbliche Nutzung seien aber „zeitlich nicht unbegrenzt“, und der Zeitablauf entscheide mit, wann die Werbeinteressen zurücktreten (S. 16) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- Für ungenutzte Einwilligungen nennt die DSK einen Bezugspunkt: Nach mehr als zwei Jahren ohne Nutzung wird eine Erneuerung empfohlen (S. 14). Das ist nur eine Analogie, keine Frist für lit.-f-Daten — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)

**Robinsonliste**
- Laut DSK kann ein Hinweis auf die Robinsonlisten (ichhabediewahl.de) für Betroffene hilfreich sein. Der Abgleich ist aber „freiwillig und in Deutschland nicht verpflichtend“ (Ziff. 5.1, S. 17) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- Unternehmen sind nicht verpflichtet, Robinsonlisten abzugleichen. Ein direkt erklärter Widerspruch bindet dagegen immer — [IHK Wiesbaden](https://www.ihk.de/wiesbaden/recht/rechtsberatung/internetrecht-und-werbung/telefonwerbung-1255586); [LfDI BW Merkblatt](https://www.baden-wuerttemberg.datenschutz.de/wp-content/uploads/2020/01/Merkblatt-LfDI-Was-Sie-gegen-unerwünschte-Werbung-tun-können-3-Aufl-Januar-2020.pdf). Die DDV-Brief-Robinsonliste soll vor adressierten Werbebriefen schützen. Ob Eintragung und Abgleich auch für Gewerbetreibende angeboten werden, ließ sich nicht verifizieren — [utopia.de](https://utopia.de/ratgeber/robinsonliste-so-hilft-sie-dir-bei-unerwuenschter-werbung-im-briefkasten)

**Auftragsverarbeitung**
- Ein Versanddienstleister ist in der Regel Auftragsverarbeiter (Art. 28). Ob beim Lettershop-Verfahren gemeinsame Verantwortlichkeit besteht, ist strittig: Berliner und RLP-Aufsicht sagen ja, VG Berlin (14.10.2025, 1 K 74/24) sagt nein — [Dr. Datenschutz](https://www.dr-datenschutz.de/werbung-per-post-neukunden-dsgvo-konform-akquirieren/). Für dieses Projekt passt der Fall „eigene Adressen + Druckdienstleister“, also Art. 28 mit easyNova.

### Inferences
- Bei Einzelunternehmern ist der Firmenname oft der bürgerliche Name, und die Anschrift ist zugleich die Geschäftsadresse. Die DSGVO ist daher praktisch immer anwendbar. Die Pipeline sollte alle Leads so behandeln, als seien sie personenbezogen. Das tut sie bereits.
- Am stärksten angreifbar ist die **Selektion**, nicht der Brief selbst. Nach DSK Ziff. 1.3.2 b gilt: Je mehr externe Signale automatisch zu einem Score verdichtet werden, desto eher droht die Einordnung als Profiling mit externen Daten. Gemeint sind Bewertungen, Social-only-Status, Telefon, Öffnungszeiten, Overture-Abgleich und LLM-Recherche. Das ist kein abschließendes Urteil. Die DSK-Fälle betreffen Bestandskunden und Verbraucher, und bei Gewerbetreibenden im geschäftlichen Kontext sind die Erwartungen andere. Das Risiko sollte aber in der LIA ausdrücklich adressiert und durch Datenminimierung gesenkt werden. Dazu gehört, nur sachbezogene, nicht verhaltensbezogene Kriterien zu nutzen, zum Beispiel „hat keine Website“, Branche und Ort. Bewertungen und Scores sollten nicht dauerhaft gespeichert werden, und die Kriterien sollten im Art.-14-Text transparent sein.
- „Keine eigene Website“ ist ein sachlicher Bezug zum Angebot. Das stützt die Abwägung, ähnlich wie das BGH-Kriterium „konkreter, aus dem Interessenbereich des Adressaten herzuleitender Grund“ bei B2B-Telefonwerbung (DSK S. 6, für Telefon, auf Briefe nur sinngemäß übertragbar).
- Die Ein-Monats-Frist nach Art. 14 Abs. 3 lit. a ist eine konkrete Lücke für Pipelines, die Leads auf Vorrat sammeln. Diese Frist gilt unabhängig davon, ob ein Brief folgt. Wer Leads länger als einen Monat ohne Brief hält, muss entweder vorher informieren oder die Daten löschen. Umstritten ist, ob Art. 14 Abs. 5 lit. b (unverhältnismäßiger Aufwand) greift. Für Leads, die man ohnehin per Brief anschreiben könnte, ist das eher unwahrscheinlich.
- **Robinsonliste:** Ein Abgleich ist nicht verpflichtend. Er wäre ein freiwilliges Plus in der LIA, sofern die DDV ihn für B2B-Postadressen anbietet und die Kosten tragbar sind. Das ist unverifiziert.

### Gaps
- Keine aktuelle (2025/2026) Aufsichtsbehörden-Äußerung gefunden, die speziell Neukunden-Briefwerbung an Einzelunternehmer aus selbst recherchierten öffentlichen Quellen behandelt. Die angekündigte DSK-Äußerung zum Adresshandel wurde nicht gefunden.
- LDI NRW (zuständig für Dortmund) und BfDI: Spezifische Hinweise wurden nicht gefunden bzw. nicht ausgewertet.
- Ob die DDV-Robinsonliste Gewerbeadressen führt und wie der Abgleich funktioniert (Kosten, Format), ist unklar. Die Website ichhabediewahl.de wurde nicht ausgewertet.
- Es gibt keine belastbare Quelle für eine konkrete Löschfrist bei nicht reagierenden Leads. Die 6 Monate im Repo sind eine vertretbare Eigenfestlegung, aber nicht durch eine Quelle belegt.

## 2. UWG: Briefe an Gewerbetreibende, Widerspruch, Erkennbarkeit als Werbung

### Takeaway
Adressierte Briefwerbung an Unternehmer braucht keine Einwilligung. Unzulässig ist sie nur, wenn erkennbar
ist, dass der Empfänger sie nicht wünscht (§ 7 Abs. 1 S. 2 UWG), etwa nach einem Widerspruch oder einem
Sperrvermerk. Die Einwilligungs- bzw. Vermutungstatbestände in § 7 Abs. 2 betreffen nur Telefon, E-Mail,
Fax und SMS. Der Brief muss als Werbung erkennbar sein.

### Cited Findings
- Briefwerbung ist in § 7 UWG nicht als Sonderfall geregelt. Sie ist daher grundsätzlich zulässig und hängt nicht von einer Einwilligung ab. Ein erklärter Widerspruch ist stets zu beachten, ob mündlich, schriftlich, per E-Mail, als Briefkasten-Sperrvermerk oder anders. Für Briefe an Unternehmen gilt dasselbe wie für Privatpersonen: erlaubt bis zum Widerspruch — [IHK Wiesbaden](https://www.ihk.de/wiesbaden/recht/rechtsberatung/internetrecht-und-werbung/telefonwerbung-1255586); [IHK Ostwestfalen „30 Tipps zur Werbung“](https://www.ostwestfalen.ihk.de/fileadmin/Dokumente/Recht/Merkblaetter-Recht/30_Tipps_zur_Werbung.pdf)
- Der kommerzielle Zweck muss erkennbar sein. Genannt wird § 5a Abs. 6 UWG, Tarnung als Rechnung oder privater Brief ist unzulässig — [IT-Recht Kanzlei, Briefwerbung](https://www.it-recht-kanzlei.de/voraussetzung-zulaessigkeit-briefwerbung.html) (Sekundärquelle). Das OLG Stuttgart stützt die Zulässigkeit ausdrücklich auf „als Werbung erkennbare“ Briefwerbung — [IT-Recht Kanzlei](https://www.it-recht-kanzlei.de/olg-stuttgart-briefwerbung-datenschutz.html)
- Für Telefonwerbung bei B2B genügt die mutmaßliche Einwilligung (§ 7 Abs. 2 Nr. 1 UWG, früher Nr. 2). Eine bloße Sachbezogenheit reicht aber nicht (BGH 16.11.2006, I ZR 191/03). E-Mail-Werbung braucht auch bei B2B eine ausdrückliche Einwilligung, außer im Bestandskundenfall nach § 7 Abs. 3 — [DSK OH Werbung 02/2022, S. 5–6](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)
- Gibt es einen UWG-Verstoß beim Kontaktweg, fehlt nach DSK auch das berechtigte Interesse. Die beiden Prüfungen hängen also zusammen — [DSK OH Werbung 02/2022, S. 5](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)

### Inferences
- Die Projektregeln sind konsistent mit dieser Rechtslage: nur Briefe, keine Kalt-E-Mails oder -Anrufe, WhatsApp nur eingehend, Sperrliste und Widerspruch per QR-Code oder E-Mail.
- Mit einem Briefkasten-Aufkleber „Keine Werbung“ widerspricht der Empfänger nach herrschender Ansicht vor allem unadressierter Werbung. Ob adressierte Werbung erfasst ist, hängt vom Wortlaut ab. Bei Geschäftsbriefkästen lässt sich das maschinell nicht prüfen. Gibt die Post einen Brief deswegen zurück, sollte die Pipeline das als Widerspruch werten (Rückläufer-Grund → Sperrliste). Das ist eine Inferenz, keine Quelle.
- § 7 Abs. 1 S. 2 UWG schützt auch bei vorheriger Ablehnung über andere Kanäle. Ein „Kein Interesse“ über Demo, WhatsApp oder Telefon muss deshalb in dieselbe Sperrliste fließen.
- **Folgebriefe (max. 3):** Das UWG zieht hier keine starre Grenze. Mit jedem Brief steigt aber das Belästigungsargument. Nach einem Widerspruch ist sofort Schluss, inklusive bereits erzeugter, aber noch nicht gedruckter Briefe (DSK: keine neuen Druckaufträge).

### Gaps
- Keine aktuelle Rechtsprechung (2025/2026) speziell zu wiederholter Briefwerbung an Gewerbetreibende ohne Reaktion gefunden.
- Den Wortlaut von § 5a Abs. 4/6 UWG in der aktuellen Fassung nicht im Gesetzestext geprüft. Die Paragraphennummerierung wurde 2022 geändert, deshalb die Zitierung in Sekundärquellen prüfen.

## 3. Bewertungsdaten nur zur Selektion; Bewertungstexte

### Takeaway
Zwei Risiken sind zu trennen. **Vertragsrecht (Google):** Die EEA-Bedingungen erlauben Places-Inhalte nur
für neun abschließend aufgezählte Zwecke. Lead-Filterung für Werbebriefe gehört nicht dazu. Am nächsten
liegt Nr. 3 („sales team's customers or opportunities“ visualisieren und verwalten), aber nur innerhalb
einer Kundenanwendung und neben dem Scraping-/Speicherverbot. **Datenschutz:** Eine Selektion nach
Bewertung kann als Profiling mit externen Daten eingeordnet werden (DSK). Bewertungstexte sind tabu: Sie
sind Google-Inhalte (Kopierverbot), möglicherweise urheberrechtlich geschützt und enthalten
personenbezogene Daten der Rezensenten.

### Cited Findings
- **Google EEA Places API Permitted Uses** (zuletzt geändert am 04.06.2025, abgerufen am 01.12.2026): EEA-Kunden „may only use the Google Maps Content from the Places API within Customer Applications to“ … „(1) facilitate address lookup and autocompletion …; (2) display information about Customer's physical stores …; (3) enable Customers to visualize and manage Places content related to a sales team's customers or opportunities; (4) … tasks, notes, or reminders …; (5) … real estate listing …; (6) … financial transaction; (7) … game; (8) … social platform; (9) … smart home/IoT“ — [Google Maps Platform EEA Places API Permitted Uses](https://cloud.google.com/terms/maps-platform/eea-places-api-permitted-uses)
- Im Repo zitiert: EEA ToS 3.3.2 (a)(iii) verbietet „copy and save business names, addresses, or user reviews“. Nach EEA Service Specific Terms § 3 darf die `place_id` dauerhaft gecacht werden — [EEA ToS](https://cloud.google.com/terms/maps-platform/eea); [EEA Service Specific Terms](https://cloud.google.com/terms/maps-platform/eea/maps-service-terms) (am 01.12.2026 nicht erneut im Volltext geprüft, Stand laut Repo-Doku 22./23.10.2026)
- DSK: Profilbildung aus externen Quellen für Werbezwecke („Werbescores“) führt „in der Regel“ zum Überwiegen der Betroffeneninteressen (Ziff. 1.3.2 b) — [DSK OH Werbung 02/2022](https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf)

### Inferences
- Nr. 3 der Permitted Uses ist das stärkste Argument für eine Google-Nutzung. Ein CRM-artiges Verwalten von „opportunities“ eines Vertriebs ist nach dem Wortlaut erfasst. Dagegen spricht dreierlei. Erstens „within Customer Applications“, während die Briefausgabe außerhalb liegt. Zweitens verbietet 3.3.2 die Speicherung von Namen und Adressen. Drittens geht es bei Nr. 3 um eigene Kunden oder Verkaufschancen, nicht um eine flächendeckende Suche nach neuen Zielen. Ergebnis: Eine **flüchtige** Nutzung als Ja/Nein-Signal mit nur `place_id`-Speicherung bleibt ein Graubereich. Die Repo-Einschätzung „standardmäßig aus, nur mit dokumentierter Prüfung“ ist angemessen. Die Klärung bei Google (Sales/Partner) sollte schriftlich erfolgen. Die Repo-Doku sollte Nr. 3 ausdrücklich erwähnen, denn bisher heißt es nur „Filtern von Leads … nicht aufgeführt“.
- **Datenschutzseitig** ist eine Selektion nach „Rating ≥ 4,5“ ein Merkmal mit zusätzlichem Erkenntnisgewinn aus externer Quelle. Abmildern lässt sich das so: nur als binärer Schwellenwert nutzen, Rohwert und Score nicht speichern bzw. nach dem Lauf verwerfen, im Art.-14-Text offenlegen (z. B. „ausgewählt, weil kein eigener Webauftritt verlinkt ist und der Betrieb öffentlich gut bewertet wird“) und in der LIA begründen. Das Kriterium „gut bewertet“ ist für den Betrieb eher positiv und gering eingriffsintensiv. Das ist ein Argument, keine Gewissheit.
- **Bewertungstexte:** Sie sollten weder gespeichert noch zitiert noch an ein LLM übergeben werden. Dafür gibt es drei Gründe: das Google-Kopierverbot, das mögliche Urheberrecht längerer Rezensionen (§ 2 UrhG, je nach Schöpfungshöhe) und die personenbezogenen Daten Dritter (Rezensentennamen). Das Repo fragt `reviews` bereits nicht ab.
- `USE_RATING_IN_LETTER=false` sollte bleiben. Eine gedruckte Bewertung wäre ein Export von Google-Inhalten. Außerdem würde sie dem Empfänger signalisieren, dass er „bewertet“ wurde, was die Profiling-Wahrnehmung verstärkt.

### Gaps
- Keine Google-Aussage oder Rechtsprechung dazu gefunden, ob die flüchtige Signalnutzung unter Nr. 3 fällt.
- Keine Quelle zur urheberrechtlichen Schutzfähigkeit kurzer Online-Rezensionen ausgewertet.
- Alternative Bewertungsquellen mit Direktmarketing-Lizenz (lizenzierte B2B-Adressdaten) nicht recherchiert.

## 4. Datenbankrecht (§§ 87a ff. UrhG) und ODbL bei OSM-abgeleiteten Datenbanken

### Takeaway
Wer einen nach Art oder Umfang wesentlichen Teil eines Branchenverzeichnisses entnimmt, greift in das Recht
des Datenbankherstellers ein (§ 87b UrhG). Das gilt auch für wiederholte, systematische Entnahmen
unwesentlicher Teile. Verzeichnisse wie Gelbe Seiten oder 11880 sollten daher nicht gescrapt werden. Bei
OSM (ODbL) löst die rein interne Nutzung einer abgeleiteten Datenbank kein Share-Alike aus. Der gedruckte
Brief ist allenfalls ein „Produced Work“ mit Attributionspflicht. Overture-Places-Daten sind
CDLA-Permissive-2.0 bzw. Apache-2.0 lizenziert, ohne ODbL-Bindung.

### Cited Findings
- **§ 87b Abs. 1 UrhG:** Ausschließliches Recht des Datenbankherstellers, die Datenbank insgesamt oder einen wesentlichen Teil zu vervielfältigen, zu verbreiten und öffentlich wiederzugeben. Wiederholte und systematische Entnahmen unwesentlicher Teile sind gleichgestellt, wenn sie einer normalen Auswertung zuwiderlaufen oder berechtigte Interessen unzumutbar beeinträchtigen — [gesetze-im-internet.de § 87b UrhG](https://www.gesetze-im-internet.de/urhg/__87b.html)
- **BGH „Zweite Zahnarztmeinung II“ (I ZR 196/08, 01.12.2010):** Etwa 10 % des Datenvolumens sind quantitativ kein wesentlicher Teil. Qualitativ kann die Schwelle aber erreicht sein, wenn sich im übernommenen Teil eine wesentliche Investition niederschlägt — [rewis.io](https://rewis.io/urteile/urteil/vse-01-12-2010-i-zr-19608/)
- **BGH „HIT BILANZ“ (I ZR 290/02, 21.07.2005):** Es kommt nicht darauf an, ob die Anordnung der Daten übernommen wird — [haufe.de](https://www.haufe.de/id/entscheidungen/bgh-urteil-vom-21072005-i-zr-29002-HI1406401.html)
- **LG München I, 08.03.2023, 44 O 14416/21:** Die Veröffentlichung von rund 6,9 Mio. Adressen aus einer Datenbank wurde als wesentlicher Teil gewertet (laut Suchzusammenfassung, Volltext nicht gelesen) — [gesetze-bayern.de](https://www.gesetze-bayern.de/Content/Pdf/Y-300-Z-GRURRS-B-2023-N-10226?all=True)
- **OSMF Licence and Legal FAQ:** „If you do not make Public Use of the data, then you do not have to share anything with anybody.“ Public Use bedeutet Weitergabe an Dritte. Ein „Produced Work“ (z. B. auf Papier gedruckte OSM-Daten) darf unter beliebigen Bedingungen stehen, „You must attribute the use of our data“. Empfänger können eine Kopie der zugrunde liegenden Datenbank verlangen. Share-Alike erfasst bei einer Collective Database nur die OSM-Teile — [OSMF Licence and Legal FAQ](https://osmfoundation.org/wiki/Licence_and_Legal_FAQ)
- **OSMF Collective Database Guideline (2016):** Eine Derivative Database kann bei Public Use Share-Alike auch für Nicht-OSM-Daten auslösen. Bei einer Collective Database gilt Share-Alike nur für die OSM-Teile — [OSMF Collective Database Guideline](https://osmfoundation.org/wiki/Community_Guidelines/Collective_Database_Guideline_Guideline)
- **Overture Places:** lizenziert unter CDLA-Permissive-2.0 (Meta, Microsoft) und Apache-2.0 (Foursquare). Die Lizenz richtet sich nach der Quelle des einzelnen Places. Bei Foursquare-Daten sind bei Weitergabe die Apache-Lizenz beizufügen und Änderungen zu kennzeichnen. Das Places-Thema enthält keine OSM-Daten und damit keine ODbL-Pflichten — [Overture Places Guide](https://docs.overturemaps.org/guides/places); [Overture Attribution](https://docs.overturemaps.org/attribution); [Overture Release Notes 09/2025](https://docs.overturemaps.org/blog/2025/09/24/release-notes/)

### Inferences
- Die interne Lead-Datenbank (OSM, angereichert mit eigenen Prüfungen) ist eine Derivative Database ohne Public Use. Share-Alike greift also nicht. **Aber:** Es können Datenbank-Inhalte nach außen gehen, etwa die Anschrift an easyNova (Auftragsverarbeiter, nicht „Dritter“ im Lizenzsinn, eher kein Public Use) oder OSM-Daten auf einer öffentlichen Demo-Seite (Adresse, Öffnungszeiten). Im zweiten Fall liegt eher ein Produced Work vor, das „© OpenStreetMap-Mitwirkende“ und einen ODbL-Hinweis braucht. Das ist zu prüfen: Zeigen die Demos OSM-Daten, und tragen sie eine Attribution?
- Der Brief enthält Name und Anschrift aus OSM, was als Produced Work denkbar ist. Die bestehende Nennung im Art.-14-Text („© OpenStreetMap-Mitwirkende, ODbL“) deckt die Attribution plausibel ab.
- Die Repo-Lösung beim Overture-Abgleich, nur das Prüfergebnis zu speichern und nichts zu mischen, ist lizenzrechtlich vorsichtig. Overture-Daten selbst wären auch beim Zusammenführen unproblematisch, mit Lizenzhinweis bei Apache-Teilen.
- **Verzeichnisse:** Das Abfragen von Gelben Seiten, 11880 usw. als Prüfsignal („ist dort eine Website eingetragen?“) ist nicht sicher erlaubt. Fallweise Einzelabfragen sind datenbankrechtlich wohl unwesentlich. Eine systematische, wiederholte Abfrage für alle Leads könnte aber unter § 87b Abs. 1 S. 2 fallen. Dazu kommen die AGB der Verzeichnisse (oft mit Scraping-Verbot). Empfehlung: nur manuelle Stichproben durch einen Menschen, keine automatisierten Abfragen.

### Gaps
- Die OSMF-Guideline zu „Substantial“ (Schwelle für Produced Works und Geocoding) wurde nicht im Detail ausgewertet.
- Die Bedingungen der Verzeichnisanbieter (Gelbe Seiten, Das Örtliche, 11880) wurden nicht geprüft.
- LG Nürnberg-Fürth 19 O 556/24 (Datenbank mit Brancheninformationen) wurde nur als Fundstelle gefunden, Inhalt unklar — [gesetze-bayern.de](https://www.gesetze-bayern.de/Content/Pdf/Y-300-Z-BECKRS-B-2025-N-36540?all=False)

## 5. Aktuelle Pipeline im Repo und konkrete Verbesserungsvorschläge

### Takeaway
Die Pipeline ist bereits weitgehend konservativ gebaut: OSM als Standard, Google-Modi nur mit
dokumentierter Freigabe, kein Speichern von Google-Rohwerten, Art. 14 und 21 in jedem Brief, gehashte
Sperrliste, 6-Monats-Anonymisierung und 12-Monats-Sperre gegen erneuten Kontakt. Lücken gibt es bei der
Ein-Monats-Frist nach Art. 14 Abs. 3 lit. a, der dokumentierten LIA (offenes To-do), dem Profiling-Risiko
des Scorings, der Versionierung der Pflichttexte, der Haltbarkeit der Sperrliste und den Rückläufern.

### Cited Findings (Repo, gelesen am 01.12.2026)
- **Quellen:** `packages/core/src/providers/lead-source/` enthält `overpass.ts`, `osm-extract.ts`, `overture.ts`, `google-places.ts`, `regions*.ts`. Modi laut `docs/compliance-google.md` §3: `osm` (Standard), `osm_google_signal` (nur mit `googleSignalAcknowledgement`), `google_text_search` (gesperrt ohne `googleTextSearchApproval`). Ohne Freigabe wird ein `LeadSourceConfigError` ausgelöst.
- **Google-Signal:** Rating, Anzahl und Website-URL werden nicht gespeichert, nur `google_place_id` und `google_checked_at`. Der Lösch-Job setzt abgeleitete Werte nach `timing.placesCacheDays` (max. 30) zurück (`services/retention.ts`, Schritt 7b). Die Feldmaske enthält kein `reviews` (`docs/compliance.md` §1.3).
- **Verifikation „keine Website“:** `leads/open-data-match.ts` gleicht mit Overture ab (Websites, Socials, „dauerhaft geschlossen“) und speichert nur das Prüfergebnis. Eine Liste schließt Verzeichnis- und Profilhosts als „eigene Website“ aus. `leads/website-probe.ts` ruft die Domain der E-Mail-Adresse und höchstens N aus dem Namen abgeleitete .de-Domains je einmal ab. Ergebnis ist `found`, `possible` oder `none`. „none beweist NICHTS“, manuelle Prüfung bleibt nötig.
- **Qualifizierung:** `leads/qualify.ts` (Segmente neu, social_only, etabliert; `recently_contacted` = „In den letzten 12 Monaten kontaktiert“), `leads/prescreen.ts`, `leads/acquisition.ts` (Score und Gründe), `priority-v4.ts`. `findLeads` in `services/lead-finder.ts` prüft `isSuppressed` vor der Qualifizierung.
- **Sperrliste:** `services/suppression.ts` speichert SHA-256-Hashes der Arten `business` (Name+Adresse), `address`, `source_id` und `email`. `optOutLead` legt Hashes an, `anonymizeLead` leert die PII-Felder, die Zeile bleibt für Statistiken erhalten.
- **Aufbewahrung:** `services/retention.ts`: Demos nach Ablauf löschen und ungesendete Briefe stornieren. Leads werden `leadRetentionMonths` (Standard 6) nach dem letzten Brief anonymisiert, bei Leads ohne Brief nach der Anlage. Rechnungen 10 Jahre. `docs/verarbeitungsverzeichnis.md` Z. 27: „Kontakt-Sperre bleibt als Hash + Datum für 12 Monate“. Im Lösch-Job wurde **keine** Löschung der `suppression_list` gefunden, die Sperrhashes bleiben also offenbar unbegrenzt. Die Doku weicht hier vom Code ab.
- **Art.-14-/21-Texte:** `letters/notices.ts` (`dataSourceText`, `privacyNoticeText`, `objectionNoticeText`) und `letters/standard4.ts` nennen Verantwortlichen, Quelle (OSM mit ©/ODbL, Google Places, Kleinanzeigen-Profil mit Anzeigen-ID), Zweck, lit. f, Empfänger, Löschfrist, Rechte, Beschwerde und URL. Der Widerspruch ist abgesetzt, mit QR „Kein Interesse“ und E-Mail. Eine Quelle `public_profile` (Kleinanzeigen) existiert.
- **Offenes To-do:** `docs/verarbeitungsverzeichnis.md` Z. 126: „Interessenabwägung zur Briefwerbung dokumentieren (Vorlage: Abschnitt 1)“.

### Inferences: Vorschlag für eine konforme Pipeline (Quelle → Filter → Verifikation → Brief → Aufbewahrung und Widerspruch)

**Stufe 0 – Vor dem Start (einmalig)**
1. **Die LIA schriftlich fertigstellen.** Sie ist bisher ein offenes To-do und nach DSK und EuGH C-621/22 Kernstück der Rechtmäßigkeit. Inhalt:
   - Interesse: kommerziell, legitim nach EuGH C-621/22.
   - Erforderlichkeit: Brief als mildester zulässiger Kanal, OLG Stuttgart 2 U 63/22.
   - Sachbezug: „keine Website“ als Grund aus dem Interessenbereich des Adressaten.
   - Datenminimierung: Name, Geschäftsanschrift, Branche; Bewertung höchstens flüchtig.
   - Erwartungen: öffentlich und freiwillig eingetragener Geschäftseintrag, B2B-Kontext.
   - Schutzmaßnahmen: maximal 3 Briefe, Sperrliste, 6-Monats-Löschung, keine Impressumsdaten, kein Profiling über Ja/Nein-Kriterien hinaus.
   - Dokumentation pro Kampagne mit Versionsnummer.
2. **Ausschluss sensibler Branchen beibehalten.** Gesundheit und Recht sind bereits ausgeschlossen; DSK S. 15 nennt Gesundheitsbranchen als heikel. Notdienste, Bestatter und Hebammen ebenfalls ausschließen (DSK S. 16, „akute Ausnahmesituation“). Die Liste in die LIA übernehmen.

**Stufe 1 – Quelle**
3. **OSM (Overpass) bleibt die Basis.** Name und Anschrift kommen nur aus OSM. Bei Produced Works (Brief, Demo) die Attribution sicherstellen, bei Demos mit OSM-Adresse oder -Öffnungszeiten „© OpenStreetMap-Mitwirkende (ODbL)“ im Footer prüfen. Die interne Datenbank nicht veröffentlichen und nicht an Dritte geben, damit kein Share-Alike entsteht.
4. **Overture nur als Prüfsignal**, wie bisher. Im Verarbeitungsverzeichnis als Quelle nennen. Im Art.-14-Text nur dann nennen, wenn Overture-Daten personenbezogen gespeichert werden (derzeit nur das Prüfergebnis, dann nicht zwingend, aber transparenter).
5. **Keine Impressumsdaten als Adressquelle** (DSK Ziff. 4.2). Die `website-probe` darf Impressumsseiten nur als **Ausschlussbeleg** lesen („hat doch eine Website → raus“) und daraus nichts übernehmen. Eine Code-Regel oder einen Test ergänzen, dass Probe-Ergebnisse keine Adress- oder Namensfelder überschreiben.
6. **Keine automatisierten Verzeichnisabfragen** (Gelbe Seiten, 11880, Das Örtliche), wegen § 87b UrhG und der AGB. Allenfalls manuelle Stichproben.
7. **Kleinanzeigen-/`public_profile`-Quelle:** einzeln und manuell, mit konkreter Quellenangabe. Das ist bereits erzwungen. Die AGB/Nutzungsbedingungen von Kleinanzeigen prüfen; das ist hier nicht geschehen und eine offene Lücke.

**Stufe 2 – Filter (Selektion)**
8. **Selektionskriterien auf sachliche Ja/Nein-Merkmale beschränken:** Branche, Ort, „keine eigene Website“, vollständige Anschrift, geöffnet, keine Kette, nicht gesperrt, 12 Monate nicht kontaktiert. Den Score in der LIA begründen und keine Verhaltens- oder Profilmerkmale aufnehmen. Den Score selbst nicht dauerhaft am Lead speichern oder nach dem Lauf verwerfen. Das ist zu prüfen, denn `values.scoreReasons` wird derzeit gespeichert.
9. **Google-Signal-Modus:** nur nach schriftlicher Klärung mit Google, mit Bezug auf Permitted Use Nr. 3, oder nach anwaltlicher Freigabe. Technik wie bisher: Abfrage nur für OSM-qualifizierte Kandidaten, Feldmaske ohne `reviews`, nur `place_id` dauerhaft, Schwellenwert binär auswerten. Im Art.-14-Text dann Google als Quelle des Auswahlkriteriums nennen. Bisher erscheint „Google Places“ nur, wenn `source = google_places`; bei `osm_google_signal` ist `source` vermutlich `osm`. Das ist zu prüfen und ggf. zu ergänzen.
10. **Rating-Segment „neu“ (3–20 Bewertungen)** nur mit zulässiger Bewertungsquelle. Ohne sie das Segment nicht simulieren. So ist es bereits umgesetzt.

**Stufe 3 – Verifikation (vor Demo und Brief, menschlich)**
11. **Zweistufige Website-Prüfung:** automatisch (Overture, `website-probe`) und danach eine manuelle Prüfung in der Review-Queue (Suche nach Name und Ort, Social-Profile). Das Ergebnis mit Methode und Zeitpunkt protokollieren. Das ist zugleich § 5 UWG-relevant: Ein Brief „Sie haben keine Website“ an einen Betrieb mit Website wäre eine falsche Tatsachenbehauptung.
12. **Betriebsstatus prüfen:** dauerhaft geschlossen (Overture), Rückläufer. Bei Unsicherheit nicht versenden.
13. **Unmittelbar vor dem Druck die Sperrliste erneut prüfen** (Hash-Abgleich), nicht nur bei der Lead-Suche. Der Grund ist der DSK-Satz „keine neuen Druckaufträge“ nach einem Widerspruch. Zu prüfen ist, ob `letters`-Versand und Folgebriefe `isSuppressed` unmittelbar vor `MailProvider.send` aufrufen.

**Stufe 4 – Brief**
14. **Art.-14-Frist:** Ein Lead, der länger als **30 Tage** nach der Erhebung ohne ersten Brief bleibt, wird automatisch gelöscht oder anonymisiert, ohne Sperrhash, da kein Widerspruch vorliegt. Alternativ ist er vor Fristablauf neu zu erheben. Derzeit anonymisiert der Lösch-Job Leads ohne Brief erst nach `leadRetentionMonths` (6) ab Anlage. Das passt nicht zur Ein-Monats-Frist. Das ist die wichtigste konkrete Lücke. Vorschlag: Ein Job-Schritt „unbriefed leads > 30 Tage → anonymisieren“. Den Hash `recently_contacted` braucht es dann nicht, weil kein Kontakt stattfand.
15. **Pflichttexte versionieren:** Die Versionsnummer des Art.-14-/21-Texts pro Brief speichern (DSK S. 8: revisionsfeste Dokumentation mit Versionsnummer). Den Text liefert heute eine Funktion; Hash oder Version zusätzlich in `letters` ablegen.
16. **Art.-14-Text ergänzen:**
    - die Auswahlkriterien („weil kein eigener Webauftritt gefunden wurde“), damit die Selektion transparent ist;
    - den Hinweis auf die Werbesperrdatei, also dass bei Widerspruch ein Sperrvermerk bleibt (in `objectionNoticeText` bereits enthalten);
    - optional einen Hinweis auf ichhabediewahl.de für Widersprüche gegen alle Werbung (DSK-Empfehlung).
17. **Die Werbung muss klar als Werbung erkennbar sein und darf nicht wie eine Rechnung aussehen.** Das ist bereits Projektregel.

**Stufe 5 – Widerspruch, Aufbewahrung, Löschung**
18. **Widerspruchskanäle zusammenführen:** QR „Kein Interesse“, E-Mail, WhatsApp-Eingang, Telefon und schriftlich. Alle münden in `optOutLead`. Eine Bestätigung per Brief oder E-Mail mit Hinweis auf eine eventuelle Restsendung ist optional (DSK S. 19).
19. **Rückläufer** („unbekannt verzogen“, „Annahme verweigert“) über den easyNova-Status: Bei Verweigerung oder Sperrvermerk Sperrliste, sonst Anonymisierung.
20. **Sperrliste:** Hashes unbegrenzt bzw. so lange wie Werbung betrieben wird. Die Doku angleichen, denn Z. 27 nennt 12 Monate und der Code löscht nicht. Begründung: Ein Sperrvermerk ist nur wirksam, solange Werbung möglich ist (DSK: Art. 21 Abs. 3 i. V. m. Art. 17 Abs. 3 lit. b). Ein Hash allein auf der Anschrift (`kind=address`) kann einen Nachfolgebetrieb an derselben Adresse sperren. Für Kleinunternehmen ist das vertretbar (Übersperrung ist sicherer). Ein optionales Ablaufdatum nur für `address`-Hashes wäre denkbar.
21. **Löschfristen:** 30 Tage ohne Brief (neu, siehe Punkt 14). 6 Monate nach dem letzten Brief ohne Reaktion (besteht). Die 12-Monats-Kontaktsperre nach Anonymisierung über `identityHash` absichern; ob dieser bei der Anonymisierung erhalten bleibt, wurde nicht abschließend geprüft (`anonymizeLead` setzt ihn nicht auf null). Google-abgeleitete Werte nach max. 30 Tagen (besteht).
22. **Robinsonliste:** freiwilliger Abgleich, falls die DDV B2B-Postadressen anbietet und die Kosten tragbar sind. In die LIA als zusätzliche Schutzmaßnahme aufnehmen. Ohne Abgleich ist das rechtlich kein Mangel (DSK).
23. **Auftragsverarbeitung:** AVV mit easyNova (Druck), Hosting, Resend und Anthropic (falls Lead-Daten in Prompts gelangen). Prüfen, ob Lead-Namen und Adressen an das LLM gehen; wenn ja, im Art.-14-Text als Empfänger nennen und Drittlandtransfer (USA, DPF/SCC) angeben. Der aktuelle Text nennt nur Druck-/Versanddienstleister und Hosting.

### Gaps
- Nicht geprüft, ob `isSuppressed` direkt vor jedem Versand (auch bei Folgebriefen) aufgerufen wird. Im `lead-finder` ist es belegt.
- Nicht geprüft, welche `source` ein Lead im Modus `osm_google_signal` erhält und ob der Art.-14-Text dann Google nennt.
- Nicht geprüft, ob Lead-Daten an Anthropic oder Overture gehen und ob die Empfängerliste im Art.-14-Text vollständig ist.
- Die Nutzungsbedingungen von Kleinanzeigen für die Quelle `public_profile` wurden nicht geprüft.
