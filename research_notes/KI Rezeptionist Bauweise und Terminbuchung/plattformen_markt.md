# Plattformen und Markt: Worauf KI-Rezeptionisten und KI-Telefonassistenten 2026 tatsächlich aufbauen (Stand 02.12.2026)

Diese Notizen ergänzen die Vorrecherche (`reports/KI Telefonassistent für Handwerker.md`, `research_notes/KI Telefonassistent für Handwerker/technik_plattformen.md`, `markt_angebot.md`). Was dort schon belegt ist, steht hier nicht noch einmal, etwa die Retell-Einzelpreise, die ElevenLabs-Pakete, die Vapi-Gebühren, Twilio ConversationRelay mit 0,07 $/Min. und die fonio-Partnerstufen. Hier geht es nur um Neues und Aktualisiertes.

Zur Quellenlage:
- Kennzeichnung: **[H]** steht für eine Herstellerangabe, **[D]** für eine Drittquelle oder einen Wettbewerberblog.
- Beträge sind USD netto, wenn nichts anderes dasteht.
- Einordnungen unter „Inferences“ sind meine eigenen Einschätzungen und keine Belege.

## Deutsche Anbieter: eigene Technik oder fremde Plattform?

### Takeaway
Die Belege zeigen ein klares Bild: Die großen deutschsprachigen Anbieter, die mit DSGVO werben, setzen **nicht** auf Retell, Vapi oder Synthflow. Sie bauen eine **eigene Orchestrierung**, meist auf **LiveKit**, und kaufen die Bausteine einzeln ein: Spracherkennung (Soniox, Deepgram), Sprachmodell (OpenAI, Google) und Stimme (Inworld, ElevenLabs), jeweils mit EU-Verträgen.
- **fonio:** LiveKit + Soniox + OpenAI + Inworld, Telefonie über Twilio und Voxbone, Hosting bei Hetzner und OVH. Belegt durch die AVV.
- **telli:** LiveKit + ai-coustics.
- **sipgate sona:** selbst gehostete Open-Weights-Modelle und KugelAudio, Server in deutschen Rechenzentren.
- **HalloPetra, SpeakKI, Agentino, smao, Aaron.ai, HERO Voice und IONOS:** Hier fand ich keine öffentlich belegte Bauweise.

### Cited Findings

**fonio (AT/DE), Unterauftragsverarbeiter laut AVV, Anhang 3, Versionsstand 16.09.2026 [H]**

Hauptanbieter, „werden immer verwendet“:
- Hosting: Hetzner Online GmbH (DE), seit 01.10.2026 zusätzlich OVH GmbH (Köln).
- Telefonie: Twilio Ireland Ltd. (Server DE/BE/IE), seit 01.10.2026 zusätzlich Voxbone SA (Bandwidth, Brüssel) für „Telefonie / PBX-Telefonie“.
- „Virtuelle Gesprächsräume“: **LiveKit Inc.** (USA), per Region Pinning in der EU, Audio ohne persistente Speicherung.
- Spracherkennung (Speech-to-Text): **Soniox, Inc.**, Verarbeitung „im Rahmen des Enterprise Agreements in Europa“, Zero Data Retention.
- Sprachmodell: **OpenAI Ireland Ltd.**, EU-Datenresidenz über den Enterprise-Vertrag, Zero Data Retention.
- Stimme (Text-to-Speech): **Inworld AI**, Zero Data Retention.
- E-Mail: Sinch/Mailgun. Monitoring: New Relic mit EU-Rechenzentrum.

Fallback-Anbieter, für Nicht-Berufsgeheimnisträger standardmäßig aktiv:
- **Deepgram** (STT, EU-Endpunkt)
- **Google Ireland** (Sprachmodell, „Europa Region“)
- **ElevenLabs** (Stimme, EU nur im Enterprise-Vertrag)

Optional: **Nylas** für die Kalender-Integration mit Google und Outlook (Verfügbarkeitsprüfung, Terminbuchung).

Quelle: [fonio AVV (PDF, Anhang 3)](https://a.storyblok.com/f/293491369270379/b222ef5a84/fonio-avv-de-06-08-2026.pdf)

Weitere Angaben zu fonio:
- fonio schreibt im eigenen Vergleich, Vapi richte sich „an Entwicklerteams mit hohem Anpassungsbedarf“ (Vapi 0,05 $/Min. plus Zusatzkosten). Über sich selbst sagt fonio: „Die Server von fonio befinden sich in der EU“ [H] — [fonio vs. Vapi](https://www.fonio.ai/nl/news-cool-stuff/fonio-vs-vapi-ai-vergleich-2026)
- fonio hat laut einem Drittguide im September 2025 den Linzer Anbieter fluently übernommen und wirbt mit „10.000+ Unternehmen“ [H/D] — [fonio Landingpage](https://www.fonio.ai/de/campaign/ki-telefonassistent/), [innfactory](https://innfactory.ai/de/blog/ki-telefonassistent-fonio-voicebot-einrichten/)

**telli (Berlin, Enterprise-Telefonie)**
- telli hat den Sprachverkehr auf **LiveKit Agents** umgestellt. Laut LiveKit und ai-coustics laufen darüber mehr als 30.000 Enterprise-Anrufe pro Tag. Das ai-coustics-Modell „Quail Voice Focus“ sitzt zwischen dem eingehenden SIP-Audio und der Spracherkennung. Der erste Produktiv-Stack lief auf einem anderen Open-Source-Framework [H, Herstellerblogs der Zulieferer] — [LiveKit Blog](https://livekit.com/blog/telli-automates-high-volume-enterprise-phone-operations-with-livekit-ai-coustics), [ai-coustics Blog](https://ai-coustics.com/blog/telli-voice-agents-enterprise)
- Laut Stellenanzeige nutzt telli: Python, FastAPI, LiveKit, TypeScript, Bun, Node.js, Fastify, PostgreSQL, Redis, Temporal und OpenTelemetry — [Haystack-Stellenanzeige telli](https://haystackapp.io/jobs/239314b0-a51d-4a91-958d-f37748c9f3eb)

**sipgate sona (Start 22.09.2026)**
- 500 Inklusivminuten pro Monat sind kostenlos, Zielgruppe sind KMU. Funktionen und Wissen werden per Drag-and-Drop eingerichtet, dazu kommen Playbooks und CRM-Zugriff. Gespräche lassen sich mit Kontext an Mitarbeiter übergeben [H] — [mobiflip](https://www.mobiflip.de/sipgate-startet-ki-telefonagent-sona/)
- Zur Technik [H]:
  - Server stehen „ausschließlich in deutschen Rechenzentren“ (ISO 27001).
  - sipgate nutzt **selbst gehostete Open-Weights-Sprachmodelle**.
  - Partner ist unter anderem der „europäische Voice-AI-Anbieter KugelAudio“; dessen Rolle ist nicht beschrieben.
  - sipgate nennt über 40.000 Firmenkunden und rund 1 Mrd. Gesprächsminuten pro Jahr in der Telefonie.

  — [mobiflip](https://www.mobiflip.de/sipgate-startet-ki-telefonagent-sona/)
- Die älteren sipgate-KI-Produkte (Frontdesk, Assist, Flow) führen laut Bericht vom 24.08.2025 über 1 Mio. Gespräche pro Monat autonom. Frontdesk kostete damals 0,69 €/Min. ohne Grundgebühr [H] — [Notebookcheck](https://www.notebookcheck.com/Sipgates-KI-nimmt-monatlich-eine-Million-Anrufe-an.1095284.0.html)
- Laut FAQ sona läuft sona zuverlässig auf Deutsch; Englisch ist alternativ aktivierbar, aber nicht parallel — [sipgate Hilfe FAQ](https://help.sipgate.de/cloud-telefonanlage/en/using-sipgate/sipgate-ai-agents/sipgate-ai-agents-haeufige-fragen-und-antworten)

**IONOS AI Receptionist / AI Frontdesk**
- Betrieben wird der Dienst von einem **nicht genannten technischen Subunternehmer**, „appointed by IONOS“. Dieser setzt seinerseits weitere, ebenfalls ungenannte Unterauftragnehmer ein.
- Die Verarbeitung findet in der EU statt („dedicated EU instances“). Zugriffe aus Drittländern, „particularly by US-based providers“, seien „technisch nicht völlig auszuschließen“.
- Es gibt keine Aufnahme, „No audio is stored after the call“. Übrig bleiben nur eine Zusammenfassung und Metadaten [H].

— [IONOS Hilfe Datenschutz AI Frontdesk](https://www.ionos.com/help/ai/ai-frontdesk/privacy-and-legal-information/ai-frontdesk-an-overview-of-data-protection-and-data-processing/)

**HalloPetra**
- Die Datenschutzerklärung nennt nur Website-Dienstleister: Vercel, PostHog (EU), Meta Pixel, Ahrefs, YouTube. Zur KI-Assistentin steht dort nur der Verweis auf die AVV, ohne Liste der Unterauftragnehmer — [HalloPetra Datenschutz](https://www.hallopetra.de/datenschutz)
- Auf der Jobseite sind keine offenen Stellen ausgeschrieben, ältere Engineering-Gesuche nennen keinen Stack — [HalloPetra Jobs](https://www.hallopetra.de/jobs)

### Inferences
- In Deutschland ist das Muster bei den **etablierten Produktanbietern** offenbar folgendes: eigene Orchestrierung auf LiveKit (oder ganz eigene Modelle wie bei sipgate), dazu einzeln eingekaufte STT/LLM/TTS-Dienste mit **EU-Enterprise-Verträgen** und Zero Data Retention. Der Grund dürfte das Verkaufsargument „EU/DSGVO“ sein. Retell betreibt laut Vorrecherche keine EU-Infrastruktur, Vapi bietet EU-Hosting nur in Premier, ElevenLabs nur in Enterprise.
- fonio zeigt ein typisches Redundanz-Muster: jeweils zwei Anbieter pro Stufe (Soniox/Deepgram, OpenAI/Google, Inworld/ElevenLabs) und zwei Carrier (Twilio/Voxbone).
- Bei den kleineren deutschen Anbietern (SpeakKI, Agentino, smao, Callioo, Famulor, Fonpilot, assistent24) bleibt offen, ob sie Retell/Vapi weiterverkaufen oder selbst bauen. Plausibel ist bei mehreren ein Retell-/Vapi-Unterbau, belegt ist es nicht.

### Gaps
- Für HalloPetra, SpeakKI, Agentino, smao, Aaron.ai, HERO Voice und Fyrst fand ich keine öffentliche Unterauftragsverarbeiter-Liste und keine Stellenanzeige mit Tech-Stack. Der nächste Schritt wäre, die AVV direkt anzufragen (Art. 28 DSGVO verpflichtet zur Nennung).
- Nicht geklärt: Ist HERO Voice eine Eigenentwicklung oder ein Partnerprodukt (etwa von fonio)? Die Suche lieferte nichts.
- Welchen Subunternehmer IONOS einsetzt, bleibt offen.
- Die Rolle von KugelAudio bei sipgate (Stimme? Sprachmodell?) wird nicht beschrieben.

## US- und internationale SMB-Rezeptionisten (Smith.ai, Goodcall, Rosie, My AI Front Desk, Dialzara)

### Takeaway
Keiner der großen US-SMB-Anbieter legt in öffentlich auffindbaren Dokumenten offen, welche Sprachplattform er nutzt. Belegt ist der Unterbau nur bei kleineren Produkten: Imagicle nutzt Deepgram + ElevenLabs + OpenAI, das heißt eine klassische STT → LLM → TTS-Kette aus Einzel-APIs.

### Cited Findings
- **My AI Front Desk:** Die Datenschutzseite nennt nur Google Analytics und Mixpanel. Daten können „in the United States and other jurisdictions“ von „vetted service providers“ verarbeitet werden, KI- und Telefonie-Anbieter werden nicht genannt [H] — [My AI Front Desk Privacy & Data Handling](https://llms.myaifrontdesk.com/privacy-data-handling-compliance)
- **Rosie:** Die Datenschutzerklärung (Stand 08.01.2026) wurde gefunden, nennt in den ausgewerteten Teilen aber keine KI-Anbieter — [Rosie Privacy](https://heyrosie.com/legal/privacy)
- **Imagicle AI Receptionist:** „Deepgram for speech-to-text (STT), ElevenLabs for text-to-speech (TTS), and OpenAI (ChatGPT) for large language model capabilities“ [H] — [Imagicle AI Transparency](https://terms.imagicle.com/ai-transparency/2.5/ai-transparency-ai-receptionist)
- Open-Source-Eigenbauten für Rezeptionisten setzen auf die **OpenAI Realtime API** (Speech-to-Speech). Ein GitHub-Projekt bezeichnet sich als „Drop-in replacement for overpriced AI receptionist SaaS“ — [GitHub kirklandsig/AIReceptionist](https://github.com/kirklandsig/AIReceptionist)
- Ein weiteres öffentliches Muster ist Retell + Claude mit signierten Custom Functions für Verfügbarkeit, Buchung, Übergabe und Zusammenfassung — [GitHub retell-ai-receptionist](https://github.com/ParishSynthMind/retell-ai-receptionist)

### Inferences
- Für US-Rezeptionisten lässt sich „die meisten nutzen X“ nicht belegen. Die Anbieter verschweigen ihren Unterbau. Das könnte darauf hindeuten, dass sie Plattformen weiterverkaufen, beweist es aber nicht.

### Gaps
- Für Smith.ai, Goodcall und Dialzara fand ich keine Liste der Unterauftragsverarbeiter und keine Angaben zum Stack.

## AI-Receptionist-Agenturen (Solo-Gründer, 200–500 $/Monat an KMU): typischer Stack und Marktsignale

### Takeaway
Bei Agenturen und Freelancern ist der Standard-Stack gut erkennbar:
- **Retell oder Vapi** als Sprach-Engine
- **GoHighLevel** als CRM (oder dessen eingebaute Voice AI)
- **Cal.com oder Google Calendar** für Termine
- **n8n oder Make** als Klebstoff

Wer echtes White-Label will, legt einen **Wrapper** (VoiceAIWrapper ab 29 $/Monat) über Vapi oder Retell. Die Marktgröße zeigen Retell (über 100 Mio. Anrufe pro Monat, über 4.000 Kunden, 100 Mio. $ Run-Rate, Nov. 2026) und Vapi (über 1 Mrd. Anrufe kumuliert, 50 Mio. $ Series B, Mai 2026).

### Cited Findings

**Stack-Muster**
- Laut Retell prüft der Rezeptionisten-Agent die Verfügbarkeit live, bucht während des Anrufs in **Cal.com oder Google Calendar** und kann dort auch verschieben oder absagen. Native CRM-Anbindungen gibt es an **GoHighLevel** und HubSpot, sonst n8n oder Webhooks [H] — [Retell Use Case Receptionists](https://www.retellai.com/use-cases/receptionists)
- Fiverr-Angebote „AI receptionist mit Vapi/Retell + GoHighLevel/n8n/Make“ kosten 20 bis 100 $ Bauleistung. Nutzungsgebühren sind ausdrücklich ausgeschlossen („Not included: Vapi, Retell, Twilio or OpenAI usage fees“) [D] — [Fiverr Gig 1](https://www.fiverr.com/gigpilot_33/build-make-com-n8n-automation-ai-voice-agent-vapi-ai-receptionist-retell-ai), [Fiverr Gig 2](https://www.fiverr.com/oluwole_miro/vapi-ai-calling-agents-gohighlevel-automations-ai-voice-bots-twilio-sms-system), [Fiverr Gig 3](https://www.fiverr.com/themethodcrew/build-a-vapi-ai-voice-agent-retell-ai-receptionist-or-ai-calling-agent)
- Ein Agentur-Guide von 2026 empfiehlt GoHighLevel Voice AI, wenn GHL schon das CRM ist, und Vapi/Retell als „developer platforms“ für komplexere Gespräche über die API [D] — [arslanautomates GHL Voice AI Guide](https://arslanautomates.com/blog/gohighlevel-voice-ai-guide/), [builtwithagents](https://www.builtwithagents.ai/blog/ai-receptionist-for-real-estate)
- Es gibt fertige „GHL + Retell AI Receptionist“-Vorlagen mit einem n8n-Workflow für Agenturen [D] — [Gumroad Vorlage](https://xolarion.gumroad.com/l/ghl-retell-ai-receptionist)
- Retell hat eine eigene Use-Case-Seite „White Label AI Receptionist for Agencies, Resellers, and MSPs“ und ein „Solution Partner Program“. Retell nennt als White-Label-Optionen: HighLevel Voice AI, Trillet, VoiceAIWrapper, Autocalls und Synthflow [H] — [Retell White Label](https://www.retellai.com/use-cases/white-label-ai-receptionist), [Retell Blog White Label](https://www.retellai.com/blog/white-label-voice-ai-platforms-agencies)
- **VoiceAIWrapper** (White-Label-Dashboard über mehreren Anbietern, „Vapi, ElevenLabs, Retell AI“): Starter 29 $, Growth 79 $, Scale 249 $, Pro 499 $ pro Monat [H] — [VoiceAIWrapper Skool](https://www.skool.com/voice-ai-wrapper-academy-3838/voice-ai-pricing-for-agency-clients-voiceaiwrapper)
- Laut Trillet (selbst Anbieter) zahlen die meisten Agenturen 99 bis 499 $/Monat Plattformgebühr plus 0,12 bis 0,15 $/Min. Die Spanne reicht von ca. 29 $ (Wrapper) bis ca. 2.000 $ (Synthflow-Reseller-Toolkit). Trillet trennt „native“ Plattformen mit eigener Infrastruktur von Wrappern, bei denen jede Schicht eine weitere Fehlerquelle ist [D, Wettbewerber] — [Trillet White Label Pricing](https://trillet.ai/blogs/ai-receptionist-white-label-pricing)
- Laut Smallest.ai kosten White-Label-Rezeptionisten 29 bis 1.400 $/Monat plus 0,08 bis 0,15 $/Min. [D] — [smallest.ai](https://smallest.ai/blog/white-label-ai-receptionist-explained)

**Marktsignale und Zahlen**
- **Retell (12.11.2026) [H]:**
  - 100 Mio. $ Revenue Run Rate
  - nur 4,6 Mio. $ Kapital eingesammelt
  - „4,000+ customers running 100 million-plus calls a month“
  - gegründet 2023 (YC W24)
  - Branchenseiten nennen Healthcare, Finance, Insurance, Logistics, Retail, Travel und Debt Collection, eine SMB- oder Agentur-Zahl fehlt

  — [Retell Blog 100M Run Rate](https://www.retellai.com/blog/retell-100m-revenue-run-rate)
- Frühere Werte zu Retell laut Drittquellen: 40 Mio. Anrufe/Monat (März 2026), über 50 Mio. (April 2026, ARR 2025 = 50 Mio. $), ca. 55 Mio. (Juni 2026). CB Insights nennt eine Finanzierung von 5,1 Mio. $ statt 4,6 Mio. $ (Abweichung) [D] — [Sacra](https://sacra.com/c/retell-ai), [enterprisedna](https://enterprisedna.co/resources/news/retell-ai-50m-arr-voice-ai-market-validation-2026), [CB Insights](https://www.cbinsights.com/company/retell-ai)
- **Vapi (12.05.2026):**
  - 50 Mio. $ Series B unter Führung von Peak XV (mit M12, Kleiner Perkins, Bessemer), insgesamt 72 Mio. $
  - Bewertung 500 Mio. $ post-money
  - über **1 Mrd. Anrufe** auf der Plattform (kumuliert, nicht pro Monat)
  - genannte Kunden: Amazon Ring (laut Bericht aus über 40 Anbietern ausgewählt), New York Life, Intuit, ServiceTitan
  - „10x ARR growth“ ist eine Herstellerangabe

  — [TechCrunch](https://techcrunch.com/2026/05/12/vapi-hits-500m-valuation-as-amazon-ring-chose-its-ai-platform-over-40-rivals/), [SiliconANGLE](https://siliconangle.com/2026/05/12/vapi-nabs-50m-make-voice-ai-human/), [IT Brief](https://itbrief.news/story/vapi-raises-usd-50-million-as-calls-pass-1-billion)
- Eine Drittquelle schreibt, ElevenLabs sei „de facto“ die Premium-TTS im ganzen Markt; ihre Stimmen liefen auf Retell, Vapi und Bland [D] — [Suchergebnis aus Vergleichsartikeln, u. a. ventureharbour](https://ventureharbour.com/voice-ai-platforms-compared-i-built-voice-agents-on-7-tools/) (Aussage nicht wörtlich verifiziert)
- Trustpilot-Bewertung von Vapi laut fonio: 2,7/5 [D, Wettbewerber] — [fonio vs. Vapi](https://www.fonio.ai/nl/news-cool-stuff/fonio-vs-vapi-ai-vergleich-2026)

### Inferences
- „Was die meisten machen“, nach Segment:
  1. **Agenturen und Solo-Wiederverkäufer:** Retell oder Vapi (oder GHL Voice AI), dazu GHL/Cal.com und n8n/Make, bei Bedarf ein Wrapper-Dashboard. Das ist der klare Standard laut Tutorials, Fiverr und den Herstellerseiten.
  2. **Etablierte SaaS-Anbieter mit eigenem Produkt (DE/EU):** eigene Orchestrierung auf LiveKit (seltener Pipecat) mit eingekauften Einzel-APIs.
  3. **Telko-Konzerne:** eigene Modelle oder ein eingekaufter White-Label-Dienstleister (sipgate bzw. IONOS).
- Retell (100 Mio. Anrufe/Monat) und Vapi (1 Mrd. kumuliert) sind keine vergleichbaren Kennzahlen. Einen öffentlichen Marktanteil zwischen beiden gibt es nicht.
- Für uns heißt das: Auf Retell oder Vapi aufzubauen, ist der Marktstandard für kleine Anbieter. Das DSGVO-Verkaufsargument der großen deutschen Anbieter (EU-Verarbeitung, Zero Data Retention) erreicht man damit aber nicht.

### Gaps
- Es gibt keine unabhängige Erhebung, wie viele Agenturen welche Plattform nutzen. Reddit-Threads mit Praxiszahlen wurden in dieser Runde nicht gefunden.
- Kundenzahl von Vapi und Anteil SMB/Agenturen bei Retell: nicht veröffentlicht.

## Preise 2026 pro Minute, Agentur-/White-Label-Pläne, deutsche Qualität und Latenz, EU-Hosting

### Takeaway
- Die neuen Belege seit der Vorrecherche:
  - **Bland:** 0,14 bzw. 0,12 $/Min. inklusive LLM, STT und TTS, Telefonie extra.
  - **Synthflow:** nur noch jährliche Enterprise-Verträge, ohne Minutenpreis; White-Label ist darin enthalten.
  - **OpenAI:** Realtime 2.1 kostet 32/64 $ pro 1 Mio. Audio-Token. **GPT-Live** ist neu und kostet 0,05 $/Min. (Standby 0,02 $/Min.). Datenresidenz kostet 10 % Aufschlag.
  - **GoHighLevel Voice AI:** laut Drittquellen 0,045 $/Min. Engine plus Stimme, LLM und Telefonie.
- Zur Latenz auf Deutsch gibt es weiterhin **keine unabhängigen Messungen**.

### Cited Findings

**Preise**
- **Bland (offizielle Preisseite, abgerufen 02.12.2026) [H]:**
  - Start: 0,14 $/Min. Gesprächszeit, Transfer 0,05 $/Min., keine Plattformgebühr, 10 parallele Anrufe, 100 Anrufe pro Tag
  - Build: 0,12 $/Min., Transfer 0,04 $/Min., 299 $/Monat, 50 parallele Anrufe, 2.000 Anrufe pro Tag
  - Enterprise: individuell
  - LLM, STT und TTS sind inklusive („No token charges“), Telefonie läuft über den eigenen Carrier oder zum Durchreichpreis über Bland
  - „GDPR compliant with a DPA“, Datenresidenz nur in Enterprise, ohne Regionen; kein White-Label auf der Seite

  — [Bland Pricing](https://www.bland.ai/pricing)
- **Synthflow (offizielle Preisseite, abgerufen 02.12.2026) [H]:**
  - „sold as an annual enterprise agreement“, „no rate by the minute“, „no free plan or trial“
  - White-Label ist „in the annual enterprise agreement“ enthalten
  - Badges „EU Hosting“ und „US Hosting“, ohne Details
  - Damit sind die älteren Angaben (Agency-Plan 1.400 $, White-Label-Toolkit 2.000 $) für Neukunden faktisch überholt

  — [Synthflow Pricing](https://synthflow.ai/pricing)
- **OpenAI (offizielle Preisseite, abgerufen 02.12.2026) [H]:**
  - gpt-realtime-2.1 und -2: Audio-Input 32 $, Audio-Output 64 $, Cached Audio 0,40 $ pro 1 Mio. Token
  - gpt-realtime-2.1-mini und -mini: 10 $ / 20 $
  - **gpt-live-1.1 und gpt-live-1: 0,05 $/Min. aktiv, 0,02 $/Min. Standby**, sekundengenau abgerechnet; Backend-Modell und Tools kosten extra
  - „Regional processing (data residency) endpoints are charged a 10% uplift for models released on or after March 5, 2026“
  - SIP-Preise sind nicht ausgewiesen

  — [OpenAI API Pricing](https://developers.openai.com/api/docs/pricing)
- Laut OpenAI-Doku entspricht 1 Audio-Token 100 ms Nutzer-Audio bzw. 50 ms Assistenten-Audio. Daraus ergibt sich überschlägig: 1 Min. Anrufer-Audio ≈ 600 Token ≈ 0,02 $, 1 Min. KI-Audio ≈ 1.200 Token ≈ 0,077 $ (eigene Rechnung, ohne Text und Kontext) — [OpenAI Realtime Costs](https://developers.openai.com/docs/guides/realtime-costs)
- Zum Vergleich der Retell-Durchreichpreis für Realtime: 0,345 bis 0,38 $/Min. (Vorrecherche) — [Retell Pricing](https://www.retellai.com/pricing)
- **GoHighLevel Voice AI [D, nicht offiziell geprüft]:**
  - Engine 0,045 $/Min. seit 20.05.2026
  - Stimme 0,015 $/Min. (OpenAI/Cartesia) bis 0,17 $/Min. (Premium-ElevenLabs)
  - LLM-Token extra
  - LC-Phone-Telefonie eingehend ca. 0,0128 $/Min., ausgehend 0,021 $/Min.
  - der Plan „AI Employee Unlimited“ für 97 $ soll die Minutengebühren der KI entfallen lassen
  - ältere Angaben (0,13 $/Min.) sind veraltet

  — [eseospace](https://eseospace.com/blog/gohighlevel-voice-ai-cost/), [netpartners](https://netpartners.marketing/gohighlevel-voice-ai-conversation-ai-pricing-2026/), [botpenguin](https://botpenguin.com/blogs/gohighlevel-ai-pricing)
- **Retell:** „pricing starts at $0.07 per minute“ [H]. Starter 149 $/Monat und Enterprise ab 3.000 $ Monatsnutzung laut Drittquelle [D]. Laut Vorrecherche (26.11.) gibt es Pay-as-you-go ohne Plattformgebühr; ob der Starter-Plan neu ist, bleibt unklar und widerspricht sich — [Retell White Label](https://www.retellai.com/use-cases/white-label-ai-receptionist), [Suchzusammenfassung Sacra/Builtin](https://sacra.com/c/retell-ai)
- Zu Retell, ElevenLabs, Vapi und Twilio ConversationRelay gelten die Preise aus der Vorrecherche (Stand 26.11.2026) — [technik_plattformen.md](../KI%20Telefonassistent%20f%C3%BCr%20Handwerker/technik_plattformen.md)

**Deutsche Stimmqualität und Latenz**
- Alle auffindbaren „Tests“ stammen von Anbietern:
  - Retell meldet ca. 600 ms bei 180 eigenen Testanrufen bzw. 580 bis 620 ms bei über 200 Testanrufen [H]
  - Ringg AI wird in einer Retell-Liste mit unter 400 ms genannt, ohne Beleg
  - für fonio und HalloPetra gibt es keine Latenzmessung

  — [Retell DE Blog](https://www.retellai.com/de/blog/best-ai-voice-agents-phone-support-automation), [Retell DE Blog Sprachassistenten](https://www.retellai.com/de/blog/best-ai-voice-assistants)
- Deutschsprachige „Vergleiche“ (drweb mit 33 Anbietern, zeeg mit 11 Anbietern, OMR) sind Ratgeber ohne Messung — [drweb](https://www.drweb.de/ki-telefonassistenten-vergleich/), [zeeg DSGVO-Vergleich](https://zeeg.me/content/dsgvo-konforme-ki-telefonassistenten), [OMR](https://omr.com/de/reviews/contenthub/welche-ki-telefonassistenten-kaufen)
- telli setzt eine eigene Störgeräusch-Filterung (ai-coustics) vor die Spracherkennung. Das deutet darauf hin, dass Lärm und Telefonqualität in der Praxis ein Problem sind [H] — [ai-coustics Blog](https://ai-coustics.com/blog/telli-voice-agents-enterprise)

**EU-Hosting und DSGVO-Optionen (neu belegt)**
- **fonio:** alle Kern-Komponenten mit EU-Verarbeitung über Enterprise-Verträge (Soniox EU, OpenAI EU-Residenz, Deepgram EU-Endpunkt, LiveKit Region Pinning, Hosting bei Hetzner/OVH) und Zero Data Retention für Audio [H] — [fonio AVV](https://a.storyblok.com/f/293491369270379/b222ef5a84/fonio-avv-de-06-08-2026.pdf)
- **OpenAI:** Datenresidenz-Endpunkte mit 10 % Aufschlag; fonio nutzt sie über einen Enterprise-Vertrag [H] — [OpenAI Pricing](https://developers.openai.com/api/docs/pricing), [fonio AVV](https://a.storyblok.com/f/293491369270379/b222ef5a84/fonio-avv-de-06-08-2026.pdf)
- **sipgate:** deutsche Rechenzentren und selbst gehostete Open-Weights-Modelle [H] — [mobiflip](https://www.mobiflip.de/sipgate-startet-ki-telefonagent-sona/)
- **IONOS:** EU-Instanzen, aber ausdrücklich keine Garantie gegen US-Zugriff [H] — [IONOS Hilfe](https://www.ionos.com/help/ai/ai-frontdesk/privacy-and-legal-information/ai-frontdesk-an-overview-of-data-protection-and-data-processing/)
- **Bland:** Datenresidenz nur in Enterprise. **Synthflow:** „EU Hosting“-Badge ohne Details [H] — [Bland Pricing](https://www.bland.ai/pricing), [Synthflow Pricing](https://synthflow.ai/pricing)
- Zu Retell (keine EU-Infrastruktur), Vapi (EU nur in Premier) und ElevenLabs (EU-Residenz nur in Enterprise) siehe Vorrecherche.

### Inferences
- Mit Self-Serve-Konten ist eine **EU-only-Verarbeitung praktisch nicht erreichbar**. Bei fonio, Vapi, ElevenLabs, Bland, OpenAI und Deepgram setzt sie überall einen Enterprise- bzw. Premium-Vertrag voraus. Ausnahmen sind ein eigener Stack mit LiveKit Cloud (Region Pinning) und EU-Endpunkten, wo diese self-serve buchbar sind (nicht geprüft), oder ein deutscher Telko-Anbieter wie sipgate.
- Preisrangliste der variablen Kosten bei kleinen Volumen (Schätzung, inklusive Sprachmodell, ohne Telefonie):

  | Variante | $/Min. |
  |---|---|
  | GHL Voice AI mit günstiger Stimme | ≈ 0,06–0,07 |
  | GPT-Live (plus Backend-LLM) | 0,05 + x |
  | Retell + Haiku 5.5 | ≈ 0,07–0,09 |
  | ElevenLabs | ≈ 0,08–0,10 |
  | Vapi | ≈ 0,08–0,13 |
  | Bland | 0,12–0,14 |
  | Retell-Realtime | 0,35–0,38 |

  Synthflow ist für Kleinstanbieter nicht mehr zugänglich.
- GPT-Live für 0,05 $/Min. ist neu und könnte Speech-to-Speech günstiger machen als bisherige Realtime-Modelle. Wie gut es auf Deutsch funktioniert, ob es SIP unterstützt und ob es sich mit Retell oder Vapi kombinieren lässt, ist ungeprüft.

### Gaps
- GoHighLevel-Preise nicht auf der offiziellen HighLevel-Seite verifiziert.
- Was GPT-Live genau leistet (eigenständiger Sprachagent? Sprachen? Telefonie-Anbindung?), konnte ich nicht über die Preiszeile hinaus prüfen.
- Keine unabhängige Messung von deutscher Stimmqualität, Erkennungsrate oder Latenz für irgendeine Plattform. Eigene Testanrufe bleiben nötig.
- Preise von Soniox und Inworld (fonio-Stack) für eine Eigenbau-Kalkulation nicht abgerufen.
