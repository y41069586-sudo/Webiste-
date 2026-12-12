# KI-Anrufservice für SHK/Handwerk: Technik-Stack, laufende Kosten und Rohertrag pro Paket

Recherchestand: 12.12.2026 (alle Quellen an diesem Tag abgerufen, sofern nicht anders vermerkt). USD-Preise sind mit der **Annahme 1 USD ≈ 0,87 €** umgerechnet (Kurs nicht geprüft, vor Kalkulation aktualisieren). Alle Preise netto, sofern nicht anders angegeben.

---

## 1. Worauf aufbauen: deutsche/EU-Reseller- und White-Label-Programme oder eine Plattform?

### Takeaway
Bei den deutschen Anbietern gibt es nur bei fonio ein dokumentiertes Reseller-Programm (Mengeneinkauf, eigene Endkundenpreise, Rabatt bzw. Provision von etwa 20–35 %), aber laut fonio ausdrücklich **kein echtes White Label** (die Aussagen widersprechen sich). Für HalloPetra, Kiki und telli wurden keine öffentlichen Partnerkonditionen gefunden. Volle Kontrolle über Marke, Workflows und Marge gibt es nur auf einer Entwickler-Plattform (Retell, ElevenLabs Agents, Vapi). Dort ist Datenschutz/AVV in den unteren Tarifen aber schwächer dokumentiert.

### Cited Findings
**fonio.ai (Österreich/DACH)**
- Zwei Partnermodelle: Referral/Affiliate mit 15–30 % Lifetime-Kickback und Reseller mit Wiederverkäuferrabatt. Neuere Seiten nennen bis zu 35 % Umsatzbeteiligung, Reseller starten mit 20 % statt 15 % — [fonio Partnerprogramm](https://www.fonio.ai/de/partner-werden), [fonio Partner (PPC)](https://www.fonio.ai/de/campaign/partner-werden---ppc)
- Reseller legen ihre Endkundenpreise selbst fest, kaufen Volumen ein und rechnen direkt mit ihren Kunden ab. 1st- und 2nd-Level-Support liegt beim Partner, fonio übernimmt Plattform, Betrieb und 3rd-Level-Support — [fonio Partner Program (EN)](https://fonio.ai/en/become-a-partner), [Reseller-Anmeldung](https://www.fonio.ai/en/partner-application/reseller-partner-werden)
- **Widerspruch zum White Label:** Eine englische Kampagnenseite sagt, aus Gründen der Transparenz gegenüber Endkunden und wegen Datenschutz/Compliance gebe es *keine* White-Label-Lösungen. Die Kennenlern-Seite nennt Co-Branding („powered by fonio“), eine französische Seite bejaht White Label für Reseller — [fonio Kennenlerngespräch](https://www.fonio.ai/de/partner-werden/kennenlerngespraech), [fonio campaign EN](https://www.fonio.ai/en/campaign/become-a-partner-copy)
- Endkunden-Listenpreise (die Basis für den Reseller-Einkauf): „Solo“ mit 1.000 inkludierten Minuten, 99 €/Monat bzw. 84 € bei Jahreszahlung. Mehrminuten werden automatisch in 100-Minuten-Paketen zu 15 € (Jahrestarif 12 €) nachgebucht, zusätzliche Rufnummern kosten je 9 €/Monat. Eine Version der Seite sagt „keine Parallelanrufe enthalten“ — [fonio Preise](https://www.fonio.ai/de/preise)
- Drittquellen (Sept. 2026) nennen andere Werte: Solo 119 €/1.000 Min/1 paralleler Call, Team 359 €/3.600 Min/3 Calls, Scale ab 599 €/6.000+ Min. Ein Wettbewerber gibt Team mit 299 €/3.000 Min an, danach 0,12 €/Min — [CloudTalk fonio pricing](https://www.cloudtalk.io/blog/fonio-ai-pricing/), [Famulor Vergleich](https://www.famulor.io/de/blog/fonio-alternative-2026-pricing-limits-and-famulor-compared). **Widersprüchlich, direkt prüfen.**

**sipgate (Düsseldorf)**
- sipgate AI Agents (ältere Tarife): Medium 74,95 €/Monat mit 300 Min, danach 0,25 €/Min. Large 199,95 € mit 1.000 Min, danach 0,20 €/Min. Enterprise ab 449,95 € mit 2.500 Min, ab 0,18 €/Min. Abgerechnet wird nur Gesprächszeit des Agenten, kein Klingeln und keine Wartezeit. Monatlich kündbar, keine Einrichtungsgebühr, 7 Tage Test. Agenten, die nach dem 22.09.2026 angelegt wurden, laufen auf den neuen „sona“-Tarifen (separat dokumentiert) — [sipgate Hilfe: Tarife & Kosten](https://help.sipgate.de/ai-agents/en/plans-and-costs/tarife-and-kosten)
- sona laut Drittquelle: 0 € bis 500 Min/Monat, danach 0,12 €/Min (**nicht auf sipgate-Seite verifiziert**) — [hackceleration KI-Telefonanlage 2026](https://hackceleration.com/de/labs/trends/ki-telefonanlage)
- sipgate AI Flow ist eine Schnittstelle, um *externe* KI-Agenten/Voicebots an die sipgate-Infrastruktur anzubinden, und lässt sich weiter anpassen als die AI Agents — [sipgate Hilfe: Was ist sipgate AI Flow](https://help.sipgate.de/cloud-telefonanlage/en/using-sipgate/sipgate-ai-agents/was-ist-sipgate-ai-flow). Ein Flow-Minutenpreis wurde nicht gefunden. Mobiflip meldet einen sipgate-KI-Assistenten für kleine Unternehmen ohne Grundgebühr ab 0,69 €/Min (unklar, ob das Flow ist) — [mobiflip](https://www.mobiflip.de/shortnews/sipgate-startet-ai-telefonassistent-fuer-kleine-unternehmen/amp/)
- sipgate hat eine HERO-Integration für die sipgate-App — [sipgate Hilfe: HERO-Integration](https://help.sipgate.de/cloud-telefonanlage/anbindungen-und-integrationen/integrationen-fur-die-sipgate-app/hero-integration)

**HalloPetra / Kiki / telli**
- Für HalloPetra wurde kein öffentliches Partner- oder Agenturprogramm gefunden. Endkundenpreise stehen unter hallopetra.de/preise (nicht abgerufen) — [KI-Syndikat zu HalloPetra](https://www.ki-syndikat.de/tools/hallopetra/)
- Wettbewerber Zeeg wirbt mit KI-Minuten ab 0,08 €/Min und hat ein Partnerprogramm mit 30 % wiederkehrender Provision (Werbeaussage) — [Zeeg HalloPetra-Alternative](https://zeeg.me/de/vergleich/hallopetra-alternative), [Zeeg Partnerprogramm](https://zeeg.me/de/partnerprogramm)

**Plattformen (USA)**
- **Retell AI:** Kein Agentur- oder White-Label-Programm auf der Preisseite beschrieben, nur „Solution Partner Program“ und „Creator Partners“ ohne Konditionen. SOC 2, HIPAA-ready, angepasste MSA/DPA im Enterprise-Plan. EU-Datenresidenz oder DSGVO werden auf der Preisseite nicht erwähnt — [Retell Pricing](https://www.retellai.com/pricing)
- **ElevenLabs Agents:** Die Preisseite erwähnt weder EU-Datenresidenz noch DSGVO. „Custom terms & assurance around DPA/SLAs“ und SOC 2 Type II stehen nur bei Enterprise — [ElevenLabs Agents Pricing](https://elevenlabs.io/pricing/agents). Laut ElevenLabs-Doku sind bei aktivierter EU-Datenresidenz einige ältere Gemini-/Claude-LLMs nicht verfügbar, OpenAI- und eigene LLMs schon (es gibt also einen EU-Residenzmodus). Eine Drittquelle ordnet regionale Residenz dem Enterprise-Tarif zu — [ElevenLabs Docs Conversational AI](https://cdntest.elevenlabs.io/docs/conversational-ai), [stork.ai](https://www.stork.ai/blog/elevenlabs-agents-pricing-2026)
- **Vapi:** HIPAA kostet 2.000 $/Monat, Zero Data Retention 1.000 $/Monat (in Build und Scale) — [Vapi Docs Pricing](https://docs.vapi.ai/pricing) (über Suchsnippet), [CloudTalk Vapi pricing](https://cloudtalk.io/blog/vapi-ai-pricing)

### Inferences
- **fonio als Reseller** ist der schnellste Weg ohne Technik: deutsche Stimme, DACH-Datenschutz, Handwerk-Fokus. Nachteile sind die sichtbare Marke („powered by fonio“) und das Preisrisiko: Der Kunde sieht, dass fonio Solo selbst 99 € kostet, während das Büro-Paket 399 € kostet. Der Aufpreis muss über Service (Einrichtung, Rückruf-/Angebots-Nachfass-Logik, Monatsbericht, WhatsApp-Zusammenfassung) begründet werden.
- **Eigene Plattform-Lösung (Retell/ElevenLabs + Twilio/sipgate + n8n)** passt zum geplanten Leistungsumfang (Lead-Liste, Rückruferinnerungen, Angebots-Nachfass, Bericht) am besten, weil diese Workflows bei den fertigen deutschen Produkten nicht zwingend enthalten sind. Sie setzt aber AVV und Drittlandtransfer-Prüfung (USA) voraus.
- Eine Hybridlösung wäre **sipgate AI Flow** (deutsche Telefonie, deutsche Rufnummern) plus externer KI-Agent. Die Kosten sind mangels Flow-Preis aber nicht kalkulierbar.

### Gaps
- Echte Reseller-Einkaufspreise von fonio (nur Prozentsätze öffentlich), Mindestabnahme und ob die Endkunden-AVV über fonio oder über den Reseller läuft.
- HalloPetra-, Kiki- und telli-Partnerkonditionen: keine öffentlichen Angaben gefunden, Anfrage nötig.
- sipgate AI Flow und sona: offizielle Minutenpreise nicht gefunden (sipgate.ai/preise nicht abgerufen).
- Synthflow und Bland wurden aus Zeitgründen nicht recherchiert.
- Ob Retell, ElevenLabs und Vapi im Self-Serve-Tarif eine Standard-AVV/DPA anbieten (Trust Center nicht geprüft) und ob sie unter dem EU-US Data Privacy Framework zertifiziert sind.

---

## 2. Minutenpreise 2026, Plattformgebühren, deutsche Rufnummern und SIP-Trunk

### Takeaway
Bei einem Eigenbau liegen die reinen Gesprächskosten realistisch bei **etwa 0,08–0,12 €/Minute** (Retell mit ElevenLabs-Stimme ca. 0,10 €, ElevenLabs Agents ca. 0,09 €, Vapi laut Rechner 0,07–0,11 €). Eine deutsche Ortsnetznummer kostet bei Twilio ca. 1,35 $/Monat. Sie bekommt aber nur ein Unternehmen mit **Adresse im Ortsnetz der Vorwahl** und Handelsregisterauszug bzw. Steuernummer.

### Cited Findings
**Retell AI (offizielle Preisseite)**
- Voice Infra (Plattformgebühr): 0,055 $/Min. LLM: OpenAI GPT ab 0,0016 $/Min, Claude ab 0,0032 $/Min, Gemini ab 0,008 $/Min, eigenes „Tell-1“ 0,035 $/Min. TTS mit Retell-, Cartesia-, OpenAI- und Minimax-Stimmen 0,015 $/Min, mit ElevenLabs ab 0,040 $/Min. Speech-to-Speech mit GPT Realtime ab 0,070 $/Min — [Retell Pricing](https://www.retellai.com/pricing)
- Telefonie: Retell-Twilio/Telnyx (USA) 0,015 $/Min. SIP-Trunking/eigene Telefonie ohne Retell-Gebühr. Retell-Nummern 2 $/Monat, „custom phone numbers“ kostenlos. SMS 0,01 $/Nachricht — [Retell Pricing](https://www.retellai.com/pricing)
- Add-ons je +0,005 $/Min: Knowledge Base, Advanced Denoising, Safety Guardrails, Conversational Personality. PII Removal +0,01 $/Min. Post-Call-Analyse zum Chatpreis des Modells. 20 parallele Calls inklusive, jeder weitere 8 $/Monat — [Retell Pricing](https://www.retellai.com/pricing)
- Retells eigener Rechner zeigt eine Beispielkonfiguration für 0,134 $/Min. Drittquellen nennen eine Spanne von 0,07–0,31 $/Min — [Retell Pricing Calculator](https://www.retellai.com/pricing-calculator), [eesel.ai](https://www.eesel.ai/blog/retell-ai-pricing)

**ElevenLabs Agents (offizielle Preisseite)**
- Tarife (Monat / inkl. Minuten / parallele Calls): Pro 99 $ / 1.238 / 20; Scale 299 $ / 3.738 / 30; Business 990 $ / 12.375 / 40. Jede Mehrminute kostet 0,08 $. LLM wird „at cost“ separat abgerechnet, Telefonie ohne ElevenLabs-Aufschlag „at cost“ bzw. direkt vom eigenen Provider — [ElevenLabs Agents Pricing](https://elevenlabs.io/pricing/agents)
- Burst-Calls über dem Parallel-Limit kosten laut Drittquelle 0,16 $/Min. Die Business-Angaben widersprechen sich zwischen Doku und Preisseite (13.750 Min bzw. 1.320 $) — [stork.ai](https://www.stork.ai/blog/elevenlabs-agents-pricing-2026)

**Vapi**
- Plattformgebühr 0,05 $/Min (sekundengenau). Transcriber, Modell, Stimme und Telefonie werden zum Einkaufspreis weitergegeben (0 $ bei eigenen API-Keys). Zusätzliche Parallel-Leitung 10 $/Monat — [Vapi Docs Pricing](https://docs.vapi.ai/pricing) (über Suchsnippet), [CloudTalk](https://cloudtalk.io/blog/vapi-ai-pricing)
- Komplettpreis laut Vapi-Rechner ca. 0,082–0,129 $/Min. Unabhängige Tests nennen 0,07 bis über 1,00 $/Min — [activepieces](https://www.activepieces.com/blog/vapi-pricing-2026-the-real-cost-per-minute), [zeeg](https://www.zeeg.me/en/blog/post/vapi-ai-pricing)

**Twilio Deutschland (offizielle Preis- und Regulierungsseite)**
- Ortsnetznummer 1,35 $/Monat, Mobilnummer 30 $/Monat. Eingehende Anrufe 0,0100 $/Min, SIP-Interface und BYOC-Trunking je 0,0040 $/Min. Ausgehend ins Festnetz 0,0283 $/Min. Media Streams 0,0044 $/Min, ConversationRelay 0,07 $/Min — [Twilio Voice Pricing DE](https://www.twilio.com/en-us/voice/pricing/de)
- Deutsche Ortsnetznummern gibt es nicht für Privatpersonen. Unternehmen brauchen eine Adresse **innerhalb des Ortsnetzes/der Region der Vorwahl** (kein Postfach), die zur Adresse im Registrierungsdokument passt. Verlangt wird ein Handelsregisterauszug mit HRB-Nummer, ersatzweise USt-ID oder Steuernummer. Mobilnummern gibt es ebenfalls nicht für Privatpersonen. Für Freecall-Nummern bewirbt man sich bei der BNetzA und braucht eine Adresse in Deutschland — [Twilio Regulatory Guidelines DE](https://www.twilio.com/en-us/guidelines/de/regulatory)

**sipgate Trunking (offizielle Preisliste, Stand März 2025, laut Suchsnippet)**
- Trunking business 2 für 9,95 €/Monat, business 10 für 16,77 €, business 50 für 41,98 €. Festnetz-Minutenpakete: 5.000 Min für 24,95 €, 20.000 für 99,95 €. Ins Mobilnetz 12,52 ct/Min. Rufnummernpreise stehen nicht in der Preisliste. Ein älterer Flyer nennt 4,95 €/Monat für einen 10er-Rufnummernblock (vermutlich veraltet) — [sipgate alle Tarife](https://www.sipgate.de/alletarife), [sipgate Hilfe Minutenpakete](https://help.sipgate.de/trunking/kann-ich-minutenpakete-fuer-meinen-trunk-buchen)

### Inferences
Kalkulationsbasis pro *KI-Gesprächsminute* (eingehend; Ziel-Nummer bei Twilio per SIP zur Plattform):

| Komponente | Retell + ElevenLabs-Stimme | Retell + Standard-Stimme | ElevenLabs Agents | Vapi (Rechner-Mitte) |
|---|---|---|---|---|
| Plattform | 0,055 $ | 0,055 $ | 0,080 $ | 0,050 $ |
| LLM (Mini-Modell, Annahme) | ~0,006 $ | ~0,006 $ | ~0,006 $ | in Rechner-Summe |
| TTS | 0,040 $ | 0,015 $ | inkl. | in Rechner-Summe |
| Add-ons (Denoising + KB) | 0,010 $ | 0,010 $ | – | – |
| Twilio eingehend + SIP | 0,014 $ | 0,014 $ | 0,014 $ | in Rechner-Summe |
| **Summe** | **~0,125 $ ≈ 0,11 €** | **~0,10 $ ≈ 0,087 €** | **~0,10 $ ≈ 0,087 €** | **~0,105 $ ≈ 0,09 €** |

- Die LLM-Kosten von ~0,006 $/Min sind eine Annahme, denn Retell nennt nur „ab 0,0016 $“. Mit einem größeren Modell können es mehrere Cent mehr sein.
- Für die deutsche Sprachqualität im Handwerk (Dialekte, Fachbegriffe wie „Therme“, „Heizungsausfall“) ist ElevenLabs-TTS bzw. ElevenLabs Agents naheliegend. Die Qualität wurde nicht getestet und muss mit Testanrufen geprüft werden.
- Bei ElevenLabs Agents rechnet sich der Scale-Tarif (299 $ für 3.738 Min = 0,08 $/Min) ab etwa 3–4 Start-Kunden oder einem Komplett-Kunden. Darunter genügt Pro (99 $ für 1.238 Min).

### Gaps
- Ein offizieller Twilio-SMS-Preis für Deutschland wurde nicht abgerufen.
- Rufnummernpreise und Minutenpreise bei sipgate Trunking 2026 sind nicht verifiziert (die Liste stammt von 2025).
- Placetel-, easybell- und Telnyx-Nummernpreise wurden nicht recherchiert.
- Deutsche STT-Qualität (Deepgram, Azure usw.) im Vapi-Stack wurde nicht recherchiert.

---

## 3. Rufumleitung bei deutschen Geschäftsanschlüssen

### Takeaway
Der Kunde richtet eine **bedingte Rufumleitung** ein („bei Nichtmelden nach X Sekunden“ und „bei besetzt“) auf die KI-Nummer. Das geht per Tastencode, im Kundencenter oder in der Fritzbox/Telefonanlage. Die Einrichtung ist meist kostenlos. Die **umgeleiteten Minuten bezahlt der Kunde nach seinem eigenen Tarif.** Deshalb sollte die KI-Zielnummer eine deutsche **Festnetz-(Ortsnetz-)Nummer** sein, die in typischen Business-Flatrates enthalten ist.

### Cited Findings
- Telekom Festnetz: Code für Weiterleitung bei Nichterreichbarkeit `*61*Zielrufnummer#`, abschalten mit `#61#`. Laut t-online ist im Code ein Zeitwert von 5–60 Sekunden möglich (`*61*Zielrufnummer*Zeitwert#`). Andere Quellen nennen 20 s Standard (GIGA), 25 s im Telekom-Kundencenter und 15 s (Vodafone-Forum). Einrichtung alternativ über Kundencenter, Telefoniecenter oder MeinMagenta-App — [Telekom Hilfe Anrufweiterleitung](https://www.telekom.de/hilfe/internet-telefonie/telefonie/anrufweiterleitungen), [Telekom ohne Kundencenter](https://www.telekom.de/hilfe/kundencenter/kundencenter-festnetz/anrufweiterschaltung-ohne-kundencenter-einrichten), [t-online](https://www.t-online.de/digital/smartphone/id_100081906/rufumleitung-festnetz-aufs-handy-so-einfach-richten-sie-sie-ein.html), [GIGA](https://www.giga.de/unternehmen/deutsche-telekom/tipps/die-rufumleitung-bei-der-telekom-einrichten-alle-methoden/)
- Die Weiterleitungskosten richten sich nach dem Festnetztarif des Inhabers, der Anrufer zahlt weiter nur den normalen Preis zur Festnetznummer. Die Einrichtung ist in der Regel kostenlos, die weiteren Kosten hängen vom Vertrag ab. Teurer wird es bei Weiterleitung aufs Handy, auf Mehrwertnummern oder ins Ausland — [t-online](https://www.t-online.de/digital/smartphone/id_100081906/rufumleitung-festnetz-aufs-handy-so-einfach-richten-sie-sie-ein.html), [Finanztip](https://www.finanztip.de/handyvertrag/rufumleitung/), [GIGA](https://www.giga.de/tipp/rufumleitung-vom-festnetz-aufs-handy-einrichten-so-gehts/)
- Telekom-Mobilbox: Weiterleitungszeit in 5er-Schritten zwischen 5 und 30 Sekunden, Standard 15 s — [Telekom Mobilbox Zeit einstellen](https://www.telekom.de/hilfe/mobilfunk/mailbox/mobilbox-zeit-einstellen)
- O2: Die Freizeichendauer für „Rufumleitung bei Nichtmelden“ ist einstellbar (Community-Thread) — [O2 Hilfe-Community](https://hilfe.o2online.de/archiv-o2-home-73/freizeichendauer-rufumleitung-bei-nichtmelden-einstellen-40505)
- Vodafone: ein Forumsthread zur Umleitung vom Festnetz auf Mobilfunk — [Vodafone Forum](https://forum.vodafone.de/t5/Archiv-Kabel/Rumumleitung-am-Festnetz-zu-Mobilfunk/td-p/2009834)

### Inferences
- **Typische Stolperfallen** (aus den Quellen abgeleitet und Praxiswissen, nicht einzeln belegt):
  1. Eine vorhandene **Mailbox/Mobilbox** „gewinnt“ das Rennen. Sie muss aus sein oder eine längere Zeit haben als die Umleitung, sonst landet der Anruf auf dem AB statt bei der KI.
  2. Wird die Umleitung **in der Fritzbox** eingerichtet, belegt sie beim weitergeleiteten Gespräch zwei Sprachkanäle (ein- und ausgehend). Bei Anschlüssen mit nur zwei Kanälen ist dann die Leitung belegt. Eine netzseitige Umleitung (Tastencode oder Kundencenter) vermeidet das. *Nicht verifiziert, mit AVM-Doku prüfen.*
  3. **Rufnummernübermittlung (CLIP):** Die KI muss die Original-Anrufernummer sehen, damit der Rückruf funktioniert. Bei manchen Umleitungen wird stattdessen die Nummer des Kunden übermittelt. *Nicht verifiziert, je Provider testen.*
  4. Handwerker telefonieren oft über das **Handy** (Mobilfunk-GSM-Codes für bedingte Umleitung: 61 = Nichtmelden, 67 = besetzt, 62 = nicht erreichbar, nach GSM-Standard; *nicht im Detail verifiziert*). Die Umleitung aufs Festnetz ist in Mobil-Allnet-Flats meist enthalten, das hängt aber vom Vertrag ab.
  5. Umleitungsziel bitte nur eine **deutsche geografische Nummer**, keine 0180/0900 und keine ausländische Nummer, sonst entstehen Kosten.
- Der Standardablauf für eine 20–30-minütige Einrichtung per Bildschirmfreigabe lässt sich als Checkliste pro Provider (Telekom, Vodafone, O2, 1&1, Fritzbox, sipgate, Placetel) standardisieren, mit Testanruf am Ende.

### Gaps
- Offizielle Hilfeseiten von Vodafone, O2, AVM (Fritzbox), sipgate und Placetel zu Umleitungsarten und Kanalbelegung wurden nicht abgerufen.
- Ob die Telekom bei Geschäftskunden-Tarifen (z. B. MagentaBusiness/CompanyFlex) umgeleitete Minuten extra berechnet, wurde nicht belegt.

---

## 4. Integrationen: Zusammenfassungen (SMS/E-Mail/WhatsApp), Lead-Liste/CRM, Handwerkersoftware, Kalender

### Takeaway
Am günstigsten und rechtlich einfachsten ist die Zusammenfassung per **E-Mail** (praktisch 0 €). **WhatsApp** über die Business-API kostet in Deutschland ca. **0,046 € je Utility-Template-Nachricht** und braucht eine BSP-Anbindung und Opt-in des Empfängers. **HERO** hat eine dokumentierte Lead-API und eine GraphQL-API, damit lassen sich Anfragen direkt als Projekt anlegen. Für die Automatisierung bietet sich n8n (selbst gehostet) oder Make an.

### Cited Findings
- WhatsApp Business Platform, Deutschland: Utility-Nachricht 0,0456 €, Marketing 0,1131 € je zugestellter Nachricht. Staffelrabatte bis 25 % für Utility/Authentication. Das Gültigkeitsdatum ist widersprüchlich (01.07. bzw. 01.10.2026). Ob Utility-Templates im offenen 24-h-Fenster kostenlos sind, ist ebenfalls widersprüchlich (eesel: ab Oktober 2026 kostenpflichtig). Alle Angaben stammen von BSP-/Drittanbietern, nicht aus Metas Rate Card — [Chatarmin](https://chatarmin.com/blog/whatsapp-business-kosten.md), [ChatMaxima DE](https://chatmaxima.com/de/whatsapp-api-pricing/germany/), [eesel.ai](https://www.eesel.ai/de/blog/whatsapp-business-api-preise)
- Infobip und blckalpaca beschreiben BSP-Gebühren bzw. EU-Hosting-Aspekte für die WhatsApp-API — [Infobip Preise](https://www.infobip.com/de/whatsapp-business-plattform/preise), [blckalpaca EU-Hosting](https://blckalpaca.at/de/wissen/social-media/social-media-plattformen-vergleich/whatsapp-business-api-kosten-eu-hosting)
- Retell kann SMS für 0,01 $/Nachricht senden (Retell-SMS 20 $/Monat, über eigene Telefonie ohne Retell-Gebühr). Die Twilio-SMS-Markenregistrierung (45 $ bzw. 4 $) und die Kampagnenregistrierung (15 $) gelten für die USA — [Retell Pricing](https://www.retellai.com/pricing)
- **HERO Handwerkersoftware:** Die Lead-API legt per `POST https://login.hero-software.de/api/v1/Projects/create` mit Bearer-Token Projekte aus externen Quellen an, z. B. mit `source_medium` und eigener `lead_id`. Die GraphQL-API (`/api/external/v7/graphql`) bietet Vollzugriff mit u. a. `create_contact`, `create_project_match` und `add_logbook_entry`. Den API-Schlüssel gibt es auf Anfrage beim HERO-Support — [HERO Lead-API Doku](https://hero-software.de/api-doku/lead-api), [HERO GraphQL Guide](https://hero-software.de/api-doku/graphql-guide)
- Make hat ein HERO-Modul (braucht API-Schlüssel und ein bezahltes HERO-Konto) — [Make: HERO Software](https://apps.make.com/hero-software)
- ElevenLabs bietet in der „Reception AI“-Doku fertige Integrationen u. a. mit JobNimbus, EspoCRM und ERPNext — [ElevenLabs Docs JobNimbus](https://elevenlabs.io/docs/de/reception-ai/integrations/jobnimbus)

### Inferences
- **Empfohlene Standardlösung:** Post-Call-Webhook der Voice-Plattform an **n8n** (selbst gehostet auf einem EU-VPS). n8n schreibt die Lead-Zeile (Google Sheets, Airtable oder HubSpot Free), sendet eine E-Mail-Zusammenfassung (z. B. über das bereits genutzte Resend) und optional ein WhatsApp-Utility-Template. Optional legt es bei HERO-Kunden ein Projekt an. Rückruf- und Angebots-Erinnerungen laufen als zeitgesteuerte n8n-Workflows aus der Lead-Liste. Der Monatsbericht entsteht aus derselben Tabelle.
- **WhatsApp-Kosten pro Kunde:** bei geschätzt 2,5 Min pro Gespräch (Annahme, nicht belegt) etwa 160 / 400 / 1.000 Gespräche pro Paket, also ca. **7 € / 18 € / 46 €** pro Monat bei je einer Utility-Nachricht. E-Mail sollte Standard sein, WhatsApp nur als Option.
- WhatsApp an den *Betriebsinhaber* (nicht an den Anrufer) ist rechtlich unkritischer, weil es eine vertraglich vereinbarte Benachrichtigung ist (Opt-in im Onboarding einholen). Nachrichten an Anrufer per WhatsApp/SMS wären Werbung bzw. brauchen eine Einwilligung (§ 7 UWG). *Rechtlich nicht geprüft.*

### Gaps
- ToolTime- und plancraft-APIs: nicht recherchiert, keine Angaben.
- n8n-Cloud- und Make-Preise 2026 sowie HubSpot-/Pipedrive-/Airtable-Preise wurden nicht abgerufen.
- Kalenderbuchung (Cal.com, Google Calendar über Retell/ElevenLabs-Tools) wurde nicht recherchiert.
- Metas offizielle WhatsApp-Rate-Card wurde nicht direkt geprüft.

---

## 5. Kosten pro Kunde und Monat sowie Rohertrag bei 249 / 399 / 699 €

### Takeaway
Wenn die Minuten voll ausgeschöpft werden, liegen die direkten Kosten pro Kunde im Eigenbau-Stack bei **ca. 45–55 € (Start), 105–130 € (Büro) und 255–310 € (Komplett)**. Das ergibt einen Rohertrag von **ca. 78–82 % / 67–74 % / 55–64 %**. Der Komplett-Tarif hat die dünnste Marge, und Mehrminuten sollten mindestens 0,25–0,30 €/Min kosten. Mit fonio als Reseller sind die Kosten bei Start und Büro ähnlich oder niedriger, die Marke ist aber nicht die eigene.

### Cited Findings
(Alle Einzelpreise sind in den Abschnitten 2 und 4 belegt: [Retell Pricing](https://www.retellai.com/pricing), [ElevenLabs Agents Pricing](https://elevenlabs.io/pricing/agents), [Twilio Voice Pricing DE](https://www.twilio.com/en-us/voice/pricing/de), [fonio Preise](https://www.fonio.ai/de/preise), [sipgate AI Agents Tarife](https://help.sipgate.de/ai-agents/en/plans-and-costs/tarife-and-kosten), [WhatsApp-Preise DE via Chatarmin](https://chatarmin.com/blog/whatsapp-business-kosten.md).)

### Inferences
**Annahmen:** Paketminuten = KI-Gesprächsminuten, voll genutzt (Worst Case). 2,5 Min pro Gespräch. Je Gespräch eine WhatsApp-Utility-Nachricht (0,0456 €), E-Mail kostenlos. Twilio-Nummer 1,35 $ ≈ 1,20 €. Anteilige Fixkosten (VPS/n8n, Monitoring, Mail) ca. 3 € je Kunde bei 10–20 Kunden (geschätzt, nicht belegt). Ohne Zahlungsgebühren, Akquise, Steuer und Arbeitszeit.

**Option A – Retell + ElevenLabs-Stimme + Twilio DE + n8n (≈ 0,11 €/Min)**

| Paket | Minuten | Voice | Nummer | WhatsApp | Fix | **Kosten** | Preis | **Rohertrag** |
|---|---|---|---|---|---|---|---|---|
| Start | 400 | 44 € | 1,2 € | 7,3 € | 3 € | **≈ 56 €** | 249 € | **≈ 193 € (78 %)** |
| Büro | 1.000 | 110 € | 1,2 € | 18,2 € | 3 € | **≈ 132 €** | 399 € | **≈ 267 € (67 %)** |
| Komplett | 2.500 | 275 € | 1,2 € | 45,6 € | 3 € | **≈ 325 €** | 699 € | **≈ 374 € (54 %)** |

Ohne WhatsApp (nur E-Mail): Start ≈ 48 € (81 %), Büro ≈ 114 € (71 %), Komplett ≈ 279 € (60 %).

**Option B – ElevenLabs Agents (Scale-Tarif, 0,08 $/Min) + LLM + Twilio DE + n8n (≈ 0,087 €/Min)**

| Paket | Voice | + Nummer/Fix | + WhatsApp | **Kosten** | **Rohertrag** |
|---|---|---|---|---|---|
| Start | 35 € | 4,2 € | 7,3 € | **≈ 46 €** | **≈ 203 € (81 %)** |
| Büro | 87 € | 4,2 € | 18,2 € | **≈ 109 €** | **≈ 290 € (73 %)** |
| Komplett | 218 € | 4,2 € | 45,6 € | **≈ 268 €** | **≈ 431 € (62 %)** |

Hinweis: Der ElevenLabs-Tarif ist pauschal (Scale 299 $ ≈ 260 € für 3.738 Min). Bei wenigen Kunden bleiben Minuten ungenutzt, die Fixkosten sind dann höher als die Minutenrechnung.

**Option C – fonio als Reseller (Listenpreise vor Reseller-Rabatt, Telefonie inklusive)**

| Paket | fonio-Tarif (Annahme) | Einkauf Liste | mit 20 % Rabatt | + WhatsApp/n8n | **Rohertrag (Liste / Rabatt)** |
|---|---|---|---|---|---|
| Start (400) | Solo 99 € (1.000 Min) | 99 € | ~79 € | +10 € | **≈ 140 € (56 %) / ≈ 160 € (64 %)** |
| Büro (1.000) | Solo 99 € | 99 € | ~79 € | +21 € | **≈ 279 € (70 %) / ≈ 299 € (75 %)** |
| Komplett (2.500) | Team 299–359 € bzw. Solo + 15 × 15 € = 324 € | ~299–359 € | ~240–287 € | +49 € | **≈ 291–351 € (42–50 %) / ≈ 363–410 € (52–59 %)** |

Unsicher: fonio-Tarife widersprechen sich (Abschnitt 1), und Reseller kaufen „Volumen“ ein statt Endkunden-Tarife. Ob WhatsApp, Lead-Liste und Erinnerungen über fonio abbildbar sind oder ob trotzdem n8n nötig ist, wurde nicht geprüft.

**Option D (Vergleich) – sipgate AI Agents (alte Tarife):** 400 Min ≈ 99,95 € (Medium + 100 × 0,25 €), 1.000 Min = 199,95 €, 2.500 Min = 449,95 €. Rohertrag ≈ 149 € (60 %), 199 € (50 %), 249 € (36 %). Das ist die teuerste Option, und ein Reseller-Modell ist nicht belegt.

**Stresstest:** Wenn die echten Kosten bei 0,20 $/Min ≈ 0,17 € liegen (größeres LLM, mehr Add-ons, ElevenLabs-Premium), kostet Komplett ≈ 475 € und der Rohertrag sinkt auf ≈ 224 € (32 %).

**Zeitaufwand (Schätzung, nicht belegt):**
- Setup pro Kunde 3–6 h: Prompt aus SHK-Vorlage, FAQ/Leistungen/Notdienstregeln, Rufnummer, Umleitung per Bildschirmfreigabe, n8n-Workflow aus Vorlage klonen, 5–10 Testanrufe. Bei 490–990 € Setup entspricht das ca. 100–200 € pro Stunde.
- Laufende Betreuung 0,5–1,5 h/Monat: Transkripte stichprobenartig prüfen, Prompt nachschärfen, Bericht versenden (automatisierbar).
- **Standardisierbar:** SHK-Agentenvorlage (Notdienst, Heizungsausfall, Wartungstermin, Angebotsanfrage), Provider-Checklisten für die Umleitung, n8n-Workflow-Vorlage mit Kundenvariablen, Monatsbericht aus Sheets/Airtable, AI-Disclosure-Begrüßung und Onboarding-Formular.

**Empfehlung (Inferenz):** Mit **Option B oder A** starten, also ElevenLabs Agents bzw. Retell mit ElevenLabs-Stimme. Eine deutsche Twilio-Ortsnetznummer läuft auf den Kunden, Workflows über n8n auf einem EU-VPS, Standardkanal E-Mail plus Google Sheet/Airtable, WhatsApp als Aufpreisoption. Parallel ein fonio-Reseller-Gespräch führen als Fallback bzw. Vergleich, falls AVV/Drittland bei den US-Plattformen nicht sauber lösbar ist. Im Komplett-Paket entweder Minuten auf ~2.000 senken oder Mehrminuten deutlich über den Einkaufspreis legen.

### Gaps
- Echte durchschnittliche Gesprächsdauer und tatsächliche Minutennutzung bei SHK-Betrieben (keine Daten gefunden). Die meisten Kunden schöpfen ihr Kontingent vermutlich nicht aus, das verbessert die Marge.
- Echter LLM-Minutenpreis für das gewählte Modell und Kosten der Post-Call-Analyse.
- Zahlungsgebühren (Stripe/SEPA) sind nicht eingerechnet.

---

## 6. Fernbetrieb aus Ägypten: technische und anbieterseitige Einschränkungen

### Takeaway
Technisch spricht nichts gegen den Betrieb aus Ägypten (Cloud-Dashboards). Die Engpässe sind **regulatorisch**: Deutsche Ortsnetznummern verlangen ein Unternehmen mit Adresse im Ortsnetz und deutsche Registerdokumente. Am einfachsten wird die Nummer deshalb mit den Daten des jeweiligen Handwerksbetriebs beantragt. Außerdem wird der Zugriff auf Gesprächsdaten aus Ägypten zu einem **Drittlandtransfer nach DSGVO**, und die US-Plattformen bieten DPA bzw. EU-Residenz laut Preisseiten teils nur im Enterprise-Tarif an.

### Cited Findings
- Twilio verlangt für deutsche Ortsnetznummern eine Geschäftsadresse im Vorwahlbereich, die zum Registrierungsdokument passt, und einen Handelsregisterauszug bzw. eine Steuernummer. Privatpersonen sind ausgeschlossen — [Twilio Regulatory Guidelines DE](https://www.twilio.com/en-us/guidelines/de/regulatory)
- Twilio weist darauf hin, dass die Leitlinien keine Rechtsberatung sind und sich ohne Ankündigung ändern können — [Twilio Regulatory Guidelines DE](https://www.twilio.com/en-us/guidelines/de/regulatory)
- Freecall-Nummern (0800) vergibt die BNetzA, dafür ist eine Adresse in Deutschland nötig — [Twilio Regulatory Guidelines DE](https://www.twilio.com/en-us/guidelines/de/regulatory)
- Retell nennt DPA/MSA ausdrücklich für Enterprise, ElevenLabs DPA-Zusicherungen nur für Enterprise. Vapi verlangt 1.000 $/Monat für Zero Data Retention — [Retell Pricing](https://www.retellai.com/pricing), [ElevenLabs Agents Pricing](https://elevenlabs.io/pricing/agents), [CloudTalk Vapi](https://cloudtalk.io/blog/vapi-ai-pricing)
- ElevenLabs hat einen EU-Datenresidenzmodus mit Einschränkungen bei der LLM-Auswahl — [ElevenLabs Docs](https://cdntest.elevenlabs.io/docs/conversational-ai)

### Inferences
- **Rufnummer:** Für jeden Kunden eine Ortsnetznummer im *Namen und mit der Adresse des Kunden* beantragen (Twilio Regulatory Bundle pro Endkunde, Dokumente im Onboarding einsammeln). Alternativ portiert der Kunde eine Nummer oder nutzt eine Zusatznummer seines eigenen Providers (z. B. sipgate), die per SIP an die Plattform geht. Eine Agentur mit Sitz in Ägypten bekommt keine deutschen Ortsnetznummern auf eigenen Namen.
- **Firmensitz:** Für AVV-Verträge mit deutschen Handwerkern, Stripe und deutsche Telefonieverträge (sipgate, Telekom) ist eine **deutsche/EU-Gesellschaft mit deutscher Geschäftsadresse** praktisch Voraussetzung (bereits laut CLAUDE.md eine deutsche Unternehmensstruktur). Ob sipgate Business-Konten eine deutsche Anschrift verlangen, ist nicht belegt.
- **DSGVO:** Ägypten hat (soweit bekannt) keinen Angemessenheitsbeschluss der EU-Kommission. Der Zugriff des Gründers aus Ägypten auf Transkripte und Anrufernummern sollte in AVV und Verarbeitungsverzeichnis offen genannt und rechtlich abgesichert werden (z. B. Standardvertragsklauseln bzw. TOMs). Hinzu kommen US-Unterauftragsverarbeiter (Retell/ElevenLabs/Vapi/Twilio/OpenAI). *Nicht rechtlich geprüft, Anwalt bzw. Datenschutzberater nötig.* Ein deutscher/EU-Anbieter wie fonio oder sipgate senkt dieses Risiko.
- **KI-Hinweis:** Die geplante Ansage „Sie sprechen mit einem KI-Assistenten“ entspricht der Transparenzpflicht der EU-KI-Verordnung für Systeme, die mit Menschen interagieren (Art. 50, gilt nach meinem Kenntnisstand ab 02.08.2026). *In dieser Recherche nicht mit einer Primärquelle belegt.*
- Latenz ist kein Thema, weil alle Gespräche in der Cloud laufen. Für die Bedienung der Admin-Dashboards aus Ägypten genügt eine normale Internetverbindung. Mögliche Kontosperren bei Login aus Ägypten (Fraud-Checks bei Twilio/Stripe) sollten mit 2FA und fester IP bzw. VPN-Hinweis an den Support vorgebeugt werden (*Annahme, nicht belegt*).

### Gaps
- Ob Retell, ElevenLabs, Vapi, Twilio oder fonio Konten bzw. Logins aus Ägypten einschränken (Sanktions- oder Länderlisten): keine Quelle gefunden.
- Ob fonio/sipgate für Reseller eine EU-Gesellschaft verlangen: nicht belegt.
- Bundesnetzagentur-Primärquelle zu den Zuteilungsregeln für Ortsnetzrufnummern (Wohnsitz/Standort im Ortsnetz) wurde nicht direkt abgerufen. Die Regel ist nur über Twilios Leitlinie belegt.
- Ob es einen EU-Angemessenheitsbeschluss für Ägypten gibt, wurde nicht geprüft.
