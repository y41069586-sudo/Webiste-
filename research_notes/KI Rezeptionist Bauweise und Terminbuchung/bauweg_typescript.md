# Bauweg KI-Rezeptionist für Handwerksbetriebe mit TypeScript/Node (Stand 02.12.2026)

Vorbemerkung: Baut auf `reports/KI Telefonassistent für Handwerker.md` und `research_notes/KI Telefonassistent für Handwerker/technik_plattformen.md` auf. Preise, Rufumleitungscodes, Twilio-DE-Nummernregeln, Rechtsfragen (Art. 50 KI-VO, § 201 StGB, AVV) stehen dort und werden hier nicht wiederholt. Neu hier: konkrete API-Felder, Webhooks, Mandanten-Routing, Testwerkzeuge, Claude-Einbindung, Aufwand. Offizielle Doku am 02.12.2026 abgerufen. Alle Aufwands- und Kostenrechnungen unter "Inferences" sind **Schätzungen**.

## Retell: SDK, Agent/LLM per API, Custom LLM, Webhooks, Analyse, Nummern, Tools, Variablen, Datenspeicherung

### Takeaway
Retell deckt alles für ein MVP per API ab: Claude Haiku 5.5 ist als eingebautes Modell `claude-5.5-haiku` wählbar (kein eigener LLM-Server nötig), Mandanten werden über den Inbound-Call-Webhook (`to_number` → Mandant → `dynamic_variables`/`agent_override`) aufgelöst, Ergebnisse kommen per signiertem Webhook (`call_ended`, `call_analyzed` mit strukturierten Feldern). Audio/Transkript-Speicherung lässt sich mit `data_storage_setting` und `data_storage_retention_days` begrenzen. Wichtiger Haken: Custom-LLM-Agenten (eigener Claude-WebSocket) sind von Retells Simulation/Batch-Tests ausgeschlossen.

### Cited Findings
**Agent anlegen (Create Agent API)**
- `response_engine` hat drei Typen: `retell-llm` (braucht `llm_id`), `custom-llm` (braucht `llm_websocket_url`), `conversation-flow` (braucht `conversation_flow_id`) — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent)
- `language` akzeptiert `de-DE` (Standard `en-US`); `voice_id` ist Pflicht (z. B. `retell-Cimo`), `fallback_voice_ids` für Stimmen anderer TTS-Anbieter; `max_call_duration_ms` 60.000–7.200.000 (Standard 3.600.000); `end_call_after_silence_ms` ≥ 10.000 (Standard 600.000) — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent)
- Webhooks pro Agent: `webhook_url`, `webhook_events` (Standard `call_started`, `call_ended`, `call_analyzed`), `webhook_timeout_ms` (Standard 10.000) — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent)

**Datenspeicherung / Aufnahme**
- `data_storage_setting`: `everything` | `everything_except_pii` | `basic_attributes_only`; Standard `everything`. Ersetzt das veraltete `opt_out_sensitive_data_storage` — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent)
- `data_storage_retention_days`: 1–730 oder `null`; ohne Angabe werden Daten laut Spezifikation **unbegrenzt** aufbewahrt — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent)
- `pii_config` mit `mode: post_call` und Kategorien u. a. `person_name`, `address`, `phone_number`, `email`; leeres Array = keine Schwärzung — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent); PII-Entfernung kostet +0,01 $/Min. — [Retell Pricing](https://www.retellai.com/pricing) (aus Vorgänger-Notiz)
- `opt_in_signed_url` und `signed_url_expiration_ms` (Standard 24 h) für signierte Abruf-URLs — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent)

**Post-Call-Analyse (strukturierte Felder)**
- `post_call_analysis_data`: Liste aus eigenen Feldern mit `type` `string` | `enum` | `boolean` | `number` plus `name`, `description`, `required`, `conditional_prompt` (bei `enum` zusätzlich `choices`) oder System-Presets `call_summary`, `call_successful`, `user_sentiment` — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent)
- `post_call_analysis_model`: z. B. `gpt-4.1-mini`, `gpt-5`, `claude-4.6-sonnet`, `gemini-3.0-flash`, `tell-1`; Standard `tell-1` — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent)

**Retell-LLM (eingebautes LLM) mit Claude**
- Erlaubte Claude-Modelle in `LLMModel`: `claude-4.6-sonnet`, `claude-5-opus`, `claude-5.5-opus`, `claude-5-sonnet`, `claude-5.5-sonnet`, `claude-5.5-haiku`, `claude-4.5-haiku` — [Retell API: Create Retell LLM](https://docs.retellai.com/api-references/create-retell-llm)
- Felder: `general_prompt`, `general_tools` (Typen u. a. `end_call`, `transfer_call` mit `transfer_destination`/`transfer_option`, `custom` mit `url` und `method`, Standard POST), `begin_message` (leer = Agent wartet; ungesetzt = LLM generiert), `default_dynamic_variables` (String-Paare, werden in Prompt und Tool-Beschreibungen eingesetzt), `model_config.temperature` (0–1, Standard 0, niedrig für Tool-Calling empfohlen), `start_speaker` (Pflicht: `user`|`agent`), `knowledge_base_ids` — [Retell API: Create Retell LLM](https://docs.retellai.com/api-references/create-retell-llm)
- Preis Claude 5.5 Haiku über Retell 0,0032 $/Min. — [Retell Pricing](https://www.retellai.com/pricing) (aus Vorgänger-Notiz)

**Custom LLM per WebSocket (eigenes Claude)**
- Retell verbindet sich zu `{eigener-ws-endpunkt}/{call_id}`. Ereignisse von Retell (`interaction_type`): `call_details`, `update_only` (Live-Transkript, keine Antwort nötig), `response_required` (mit `response_id` und Transkript), `reminder_required` (Nutzer schweigt), `ping_pong` (alle 2 s bei `auto_reconnect`) — [Retell API: LLM WebSocket](https://docs.retellai.com/api-references/llm-websocket)
- Antwort: `response_type: "response"`, `response_id`, `content` (streambar), `content_complete`, optional `end_call`, `transfer_number`, `no_interruption_allowed`, `digit_to_press`. Config-Event: `auto_reconnect` (nach 5 s Stille Reconnect, max. 2×), `call_details`, `transcript_with_tool_calls` — [Retell API: LLM WebSocket](https://docs.retellai.com/api-references/llm-websocket)
- Bei Custom LLM liegen Latenz, Verfügbarkeit und Reconnect beim Betreiber — [Retell Docs: Custom LLM](https://docs.retellai.com/integrate-llm/overview) (aus Vorgänger-Notiz)

**Webhooks**
- Ereignisse: `call_started`, `call_ended`, `call_analyzed`, `transcript_updated`, `transfer_started`, `transfer_bridged`, `transfer_cancelled`, `transfer_ended`. Body: `event` + `call`-Objekt (wie Get-Call-API). `call_ended` enthält alles außer `call_analysis`, `call_analyzed` enthält `call_analysis`. Bei nicht verbundenen Anrufen (z. B. `dial_failed`) kommt kein `call_started`, aber `call_ended`/`call_analyzed` — [Retell Docs: Webhook Overview](https://docs.retellai.com/features/webhook-overview)
- Signatur: Header `x-retell-signature`, Node: `Retell.verify(rawBody, process.env.RETELL_API_KEY, signature)` aus `retell-sdk`, gegen den **rohen** Body (nicht `JSON.stringify(req.body)`) — [Retell Docs: Webhook Overview](https://docs.retellai.com/features/webhook-overview)
- 10 s Timeout, bis zu 3 Retries, Duplikate möglich → Deduplizierung über `event` + `call_id`; erwartet 2xx ohne Body (Beispiele: 204); IP-Allowlist `100.20.5.228`; localhost/private IPs blockiert (lokal ngrok o. ä.) — [Retell Docs: Webhook Overview](https://docs.retellai.com/features/webhook-overview)

**Inbound-Call-Webhook (Mandanten-Routing)**
- Wird pro Telefonnummer konfiguriert ("Inbound Webhook URL"). Payload `event: "call_inbound"` mit `call_inbound.call_id` (stabil über Retries), `from_number`, `to_number`, optional `agent_id`, `agent_version`, `custom_sip_headers` — [Retell Docs: Inbound Call Webhook](https://docs.retellai.com/features/inbound-call-webhook)
- Antwort unter `call_inbound`: `override_agent_id`, `override_agent_version`, `agent_override` (Gruppen `agent`, `retell_llm`, `conversation_flow`, ändert den gespeicherten Agenten nicht), `dynamic_variables`, `metadata`, `reject: true` (nur Boolean) — [Retell Docs: Inbound Call Webhook](https://docs.retellai.com/features/inbound-call-webhook)
- 10 s Timeout pro Versuch, max. 3 Versuche mit Backoff; scheitern alle, nimmt der hinterlegte Inbound-Agent der Nummer an, sonst wird aufgelegt; Anruf klingelt währenddessen — [Retell Docs: Inbound Call Webhook](https://docs.retellai.com/features/inbound-call-webhook)

**Telefonnummern (Twilio/Telnyx per SIP)**
- Elastic SIP Trunk: Origination-URI beim Anbieter auf `sip:sip.retellai.com`; Termination-URI des Anbieters (+ ggf. Benutzer/Passwort) beim Import in Retell eintragen ("Import via SIP trunking"); "Test SIP Connection" prüft nur SIP OPTIONS; Codecs PCMU, PCMA, G.722 standardmäßig an — [Retell Docs: Custom Telephony](https://docs.retellai.com/deploy/custom-telephony)
- Keine Hinweise zu deutschen Nummern auf dieser Seite — [Retell Docs: Custom Telephony](https://docs.retellai.com/deploy/custom-telephony); Retell verkauft keine DE-Nummern, BYO über Twilio/Telnyx — [Retell Community](https://community.retellai.com/t/availability-of-international-phone-numbers/836) (aus Bericht)

**Testen**
- Batch-Tests: gespeicherte Simulations-Testfälle gesammelt ausführen, Pass-Rate je Lauf in "Batch Testing History"; per API startbar (Create Batch Test → ID, Get Batch Test bis `complete`, Pass/Fail/Error-Zählung) → CI-tauglich — [Retell Docs: Batch Test Simulation](https://docs.retellai.com/test/batch-test-simulation), [Retell API: Create Batch Test](https://docs.retellai.com/api-references/create-batch-test)
- **Custom-LLM-Agenten können nicht simuliert/batch-getestet werden**, nur per Web- oder Telefonanruf — [Retell Docs: Test Overview](https://docs.retellai.com/test/test-overview)
- "Conductor" (Retell-KI-Copilot) kann Testfälle aus echten Anrufen entwerfen — [Retell Docs: Testing with Conductor](https://docs.retellai.com/test/testing-with-conductor.md)

### Inferences
- Für das MVP: **Retell-LLM mit `claude-5.5-haiku`** statt Custom LLM. Spart den WebSocket-Server, behält Batch-Tests und Retells Tool-/Transfer-Logik. Das ist "eigenes LLM" im Sinne von Claude, nur von Retell aufgerufen. Custom LLM erst, wenn eigene Logik (z. B. eigene Kalenderprüfung zwischen den Turns) es verlangt.
- Mandanten-Muster: **ein Vorlagen-Agent + eine Retell-LLM-Vorlage**; pro Anruf liefert der Inbound-Webhook `dynamic_variables` (`firma`, `leistungen`, `oeffnungszeiten`, `einsatzgebiet`, `notfall_nummer`) aus Postgres anhand `to_number`. Alternativ pro Mandant eigener Agent per API (`createAgent`) und `override_agent_id`. Variante 1 vermeidet Prompt-Drift über viele Agenten; Variante 2 erlaubt mandantenspezifische Stimmen/Tools ohne Override-Logik. Der Inbound-Webhook muss < 10 s antworten (Next.js-Route, nur DB-Lookup).
- Datenschutz-Einstellung pro Agent: `data_storage_setting: "basic_attributes_only"` (oder `everything_except_pii`) + `data_storage_retention_days` klein (z. B. 1–7) + eigene Zusammenfassung über `post_call_analysis_data` in die eigene DB. Ob die Post-Call-Analyse bei `basic_attributes_only` noch läuft und im Webhook ankommt, ist **nicht belegt** (siehe Gaps) → im Test prüfen.
- Strukturierte Felder für Handwerk: `anliegen` (string), `kategorie` (enum: anfrage/rueckruf/stoerung/notfall/termin/sonstiges), `name`, `rueckrufnummer`, `adresse`, `dringend` (boolean), `terminwunsch` (string). Ersetzt ein eigenes `anfrage_speichern`-Tool für das MVP; ein Tool braucht man erst für Live-Aktionen (Termin prüfen/buchen).
- Webhook-Route in Next.js muss den Raw-Body lesen (`await req.text()`), dann `Retell.verify`, dann Deduplizierung über die bestehende Tabelle `webhook_events` (Schlüssel `event:call_id`), dann pg-boss-Job — passt zum vorhandenen Stripe-Webhook-Muster.

### Gaps
- Exakte Feldnamen im `call`-Objekt für Dauer/Kosten (z. B. `duration_ms`, `call_cost`) nicht direkt aus der Get-Call-Referenz gelesen; vor Implementierung prüfen.
- Was `basic_attributes_only` genau behält (Analyse-Ergebnis? Transkript im Webhook?) nicht in der Doku verifiziert.
- Telnyx/Twilio-Import mit **deutschen** Nummern und CLIP (Anrufernummer bei Rufumleitung) nicht dokumentiert; nur Praxistest klärt das.
- Kein offizielles Node-Demo-Repo für Custom LLM auf der abgerufenen Seite verlinkt.

## Vapi: Server-URL, assistant-request, Tools, Squads, SDK

### Takeaway
Vapi bietet mit `assistant-request` das sauberste "Mandant pro Anruf"-Muster (eigener Server liefert Assistent oder Squad dynamisch), hat Claude Haiku 5.5 nativ (`claude-haiku-5-5`) und ein Simulations-Testsystem. Harte Grenze: 7,5 s Antwortzeit ohne Retry. Für das Projekt bleibt Retell günstiger und hat den EU-Nachteil gemeinsam; Vapi-EU nur im Premier-Paket.

### Cited Findings
- Alle Server-Nachrichten: `POST` mit `{"message": {"type": ..., "call": {...}}}`. Antwortpflichtig: `assistant-request`, `tool-calls`, `transfer-destination-request`, `knowledge-base-request`, `handoff-destination-request`. Informativ u. a.: `status-update`, `end-of-call-report`, `hang`, `conversation-update`, `transcript`, `speech-update`, `model-output`, `transfer-update`, `user-interrupted` — [Vapi Docs: Server Events](https://docs.vapi.ai/server-url/events)
- `assistant-request`-Antwort: `assistantId`, `assistant` (transient), `squadId`/`squad`, `destination` (sofortige Weiterleitung, hat Vorrang), `error` (wird dem Anrufer vorgelesen) — [Vapi Docs: Server Events](https://docs.vapi.ai/server-url/events)
- "You must respond to the assistant-request webhook within 7.5 seconds end-to-end"; fest, kein Retry, sonst Anrufende mit `assistant-request-returned-error` — [Vapi Docs: Server Events](https://docs.vapi.ai/server-url/events)
- Claude nativ mit `model.provider: "anthropic"`; IDs u. a. `claude-haiku-5-5`, `claude-sonnet-5`, `claude-sonnet-4-6`, `claude-haiku-4-5-20251001`, `claude-opus-4-6` (Sonnet 5.5 nicht gelistet) — [Vapi Docs: Anthropic](https://docs.vapi.ai/providers/model/anthropic)
- Custom LLM als OpenAI-kompatibler Endpunkt; Tools gehen an die beim Tool hinterlegte Server-URL — [Vapi Docs Custom LLM](https://docs.vapi.ai/assistants/custom-llm), [Vapi Tool Calling](https://docs.vapi.ai/customization/tool-calling-integration) (aus Vorgänger-Notiz)
- Testen: **Simulations** (KI-Tester führt echtes Gespräch mit Assistent oder Squad, Szenario + Persönlichkeit, Chat-Modus ohne Audio billiger/schneller, Voice-Modus testet STT/Turn-Taking), **Evals** (geskriptete Gespräche, Prüfung per Exact Match/Regex/KI-Richter/Tool-Call-Check), **Test Suites** werden abgekündigt und durch Simulations ersetzt — [Vapi Docs: Simulations Overview](https://docs.vapi.ai/observability/simulations-overview), [Vapi Docs: Test Suites](https://docs.vapi.ai/test/test-suites), [Vapi Docs: Simulations Manage](https://docs.vapi.ai/observability/simulations-manage)
- EU-Region nur mit Premier-Paket — [Vapi Docs EU Region](https://docs.vapi.ai/security-and-privacy/eu-region) (aus Vorgänger-Notiz)

### Inferences
- `assistant-request` mit transientem `assistant` (Prompt aus DB zusammengebaut) ist funktional gleichwertig zu Retells Inbound-Webhook + `agent_override`; Retell erlaubt dabei 10 s und 3 Versuche mit Fallback-Agent, Vapi 7,5 s ohne Retry → Retell ist robuster bei kaltem Next.js/VPS.
- Squads (mehrere Assistenten mit Übergabe) sind für einen Annahme-Assistenten im MVP nicht nötig.

### Gaps
- Inhalt von `end-of-call-report` (Analyse, strukturierte Daten, Kosten, Aufnahme-URL) nicht abgerufen; die Events-Seite verweist auf eine eigene Seite.
- Name/Version des Vapi-TypeScript-Server-SDK nicht verifiziert.
- Ob `assistantOverrides.variableValues` als Antwort auf `assistant-request` zulässig ist, auf der abgerufenen Seite nicht bestätigt.

## ElevenLabs Agents (kurz)

### Takeaway
ElevenLabs hat ein gleichwertiges Mandanten-Muster für eingehende Twilio-Anrufe (Conversation-Initiation-Webhook mit `dynamic_variables` und Overrides), aber Claude Haiku 5.5 ist dort laut früherer Recherche nicht eingebaut (nur Haiku 4.5, Sonnet 5.5 usw.).

### Cited Findings
- Bei eingehendem Twilio-Anruf POST an die eigene Webhook-URL mit `caller_id`, `agent_id`, `called_number`, `call_sid`, `conversation_id`; Antwort `type: "conversation_initiation_client_data"`, **Pflicht** `dynamic_variables` (alle definierten Variablen), optional `conversation_config_override` (Prompt, LLM, erste Nachricht, Sprache, Stimme) — [ElevenLabs Docs: Twilio Personalization](https://elevenlabs.io/docs/agents-platform/customization/personalization/twilio-personalization)
- Kein konkreter Timeout genannt ("within a reasonable timeout period"); Absicherung über HTTPS + Header-Authentifizierung + Secrets-Manager — [ElevenLabs Docs: Twilio Personalization](https://elevenlabs.io/docs/agents-platform/customization/personalization/twilio-personalization)
- Tool-Typen: Client, Webhook, Code (sandboxed JS), MCP, System — [ElevenLabs Docs Tools](https://elevenlabs.io/docs/agents-platform/customization/tools); Claude-Liste ohne Haiku 5.5 — [ElevenLabs Docs LLM](https://elevenlabs.io/docs/agents-platform/customization/llm) (beides aus Vorgänger-Notiz)

### Inferences
- Nur als Ausweichplattform, falls die deutsche Stimmqualität bei Retell im Test nicht reicht.

### Gaps
- Post-Call-Webhooks (Format, HMAC-Signatur), "Data Collection"/"Evaluation Criteria" und Zero-Retention-Schalter in dieser Runde nicht abgerufen.

## Twilio ConversationRelay mit eigenem Node-WebSocket und Claude-Streaming

### Takeaway
Twilio liefert offizielle Node-Tutorials genau für "ConversationRelay + Claude" (Basis, Token-Streaming mit Unterbrechung, Function Calling). Das Protokoll ist klein (setup/prompt/interrupt ↔ text-Tokens), aber man baut Gesprächszustand, Tool-Loop, Unterbrechungslogik, Notiz-Extraktion, Tests und Monitoring selbst. Eignet sich als spätere Kostenoption hinter dem `VoiceAgentProvider`, nicht fürs MVP.

### Cited Findings
- Twilio-Tutorial "Integrate Claude … with Twilio Voice Using ConversationRelay": Node.js (Fastify + `@fastify/websocket` + `@fastify/formbody`), `@anthropic-ai/sdk`, Node ≥ 23 laut Tutorial, Twilio-Nummer, ngrok — [Twilio Blog](https://www.twilio.com/en-us/blog/integrate-anthropic-twilio-voice-using-conversationrelay)
- Folge-Tutorials: Token-Streaming + Unterbrechungen — [Twilio Blog](https://www.twilio.com/en-us/blog/anthropic-conversationrelay-token-streaming-interruptions-javascript); Function Calling mit Claude — [Twilio Blog](https://www.twilio.com/en-us/blog/developers/tutorials/product/function-calling-twilio-voice-anthropic-claude-integration); externe APIs aus Node — [Twilio Blog](https://www.twilio.com/en-us/blog/developers/tutorials/product/how-to-connect-twilio-agent-to-external-apis-nodejs)
- WebSocket muss über `wss://` erreichbar sein; eingehende Nachrichten über `X-Twilio-Signature` validieren — [Twilio Docs: ConversationRelay Onboarding](https://www.twilio.com/docs/voice/conversationrelay/onboarding)
- Twilio → App: `setup` (`callSid`, `from`, `to`, `customParameters` aus `<Parameter>`), `prompt` (`voicePrompt`, `lang`, `last`), `interrupt` (`utteranceUntilInterrupt`, `durationUntilInterruptMs`), `dtmf`, `error`, `info`. App → Twilio: `text` (`token`, `last`, `interruptible`, `preemptible`, `lang`), `play`, `sendDigits`, `language`, `end` (`handoffData`), `config`, `hints` — [Twilio Docs: WebSocket Messages](https://www.twilio.com/docs/voice/conversationrelay/websocket-messages)
- Latenz: Tokens sofort streamen ("reduces latency"); `partialPrompts` liefert frühe Zwischen-Prompts; `applicationReconnect` puffert bis 500 Events / 10 s — [Twilio Docs: WebSocket Messages](https://www.twilio.com/docs/voice/conversationrelay/websocket-messages)
- Preis 0,07 $/Min. + Sprachminuten — [Twilio Conversational AI Pricing](https://twilio.com/en-us/products/conversational-ai/pricing) (aus Vorgänger-Notiz)

### Inferences
- Mandant: `to` im `setup` bzw. `customParameters` in der TwiML (pro Nummer) → Prompt aus DB. Ein langlebiger WebSocket-Prozess passt nicht in Next.js-Route-Handler; er gehört in einen eigenen Node-Dienst (z. B. im Worker-Container mit Fastify), hinter Caddy mit `wss://`.
- Aufwand Schätzung: Prototyp nach Tutorial 1–2 Tage; produktionsreif (Unterbrechungen, Tool-Loop, Timeouts, Reconnect, Post-Call-Zusammenfassung per zweitem Claude-Aufruf, Kostenbuchung, Monitoring) eher 8–12 Tage zusätzlich zum Plattform-MVP. Simulationstests muss man selbst bauen (Text-Ebene gegen die Gesprächslogik).

### Gaps
- Keine unabhängige Latenzmessung ConversationRelay + Claude Haiku 5.5 auf Deutsch gefunden.
- Ob ConversationRelay-Sitzungen in der EU verarbeitet werden können, nicht geprüft.

## Multi-Mandant: Nummer pro Kunde vs. Rufumleitung, Prompt pro Mandant, Minutenzählung, Stripe 279 €/Monat, Missbrauchsschutz

### Takeaway
Technisch am einfachsten: **eine Twilio-Nummer pro Mandant** (im Ortsnetz des Kunden, siehe Vorgänger-Bericht), auf die der Handwerker per bedingter Rufumleitung weiterleitet; die Nummer (`to_number`) ist der Mandanten-Schlüssel. Prompt-Inhalte als `dynamic_variables` aus Postgres. Minuten aus dem `call_ended`-Webhook ins eigene Ledger. Stripe-Abo als fester Preis, Mehrminuten als nutzungsbasierter Posten.

### Cited Findings
- Inbound-Webhook liefert `from_number`/`to_number` und erlaubt `dynamic_variables`, `agent_override`, `metadata`, `reject` — [Retell Docs: Inbound Call Webhook](https://docs.retellai.com/features/inbound-call-webhook)
- `default_dynamic_variables` am Retell-LLM als Rückfallwerte; Variablen wirken in Prompt und Tool-Beschreibungen — [Retell API: Create Retell LLM](https://docs.retellai.com/api-references/create-retell-llm)
- `metadata` und `retell_llm_dynamic_variables` erscheinen im Webhook-`call`-Objekt, wenn gesetzt — [Retell Docs: Webhook Overview](https://docs.retellai.com/features/webhook-overview)
- Anruf ablehnen per `{"call_inbound": {"reject": true}}`; kein Call-Objekt wird erzeugt — [Retell Docs: Inbound Call Webhook](https://docs.retellai.com/features/inbound-call-webhook)
- `max_call_duration_ms` begrenzt Anrufdauer (min. 60 s) — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent)
- Retell: 20 parallele Anrufe frei, danach 8 $/Kanal/Monat; nicht verbundene Anrufe kostenlos — [Retell Pricing](https://www.retellai.com/pricing) (aus Vorgänger-Notiz)
- Twilio-DE-Ortsnummer nur mit Adresse im Ortsnetz und Gewerbenachweis — [Twilio DE Regulatory](https://www.twilio.com/en-us/guidelines/de/regulatory) (aus Vorgänger-Notiz)

### Inferences
- Datenmodell (additiv): `voice_tenants`/`voice_agents` (customer_id, phone_e164 unique, provider_agent_id, knowledge jsonb, status, included_minutes, emergency_phone), `voice_calls` (provider_call_id unique, tenant_id, started_at, duration_s, Analyse-Felder, delete_after). Mandanten-Auflösung: `to_number` → `voice_agents.phone_e164`; unbekannte oder pausierte Nummer → `reject: true` oder Ansage "zurzeit nicht verfügbar".
- Minutenzählung: im `call_ended`-Job Dauer auf volle Sekunden buchen (Retell rechnet sekundengenau) in `budget_ledger` (Kategorie `voice`, Idempotenzschlüssel `call_id`) und in eine Monatsaggregation pro Mandant; Warnung bei 80 %, harte Grenze z. B. über Inbound-Webhook (`reject` oder Kurz-Agent "Bitte später erneut") bei Überschreitung eines Notfall-Deckels.
- Stripe 279 €/Monat: bestehendes Muster (Checkout `mode=subscription`, Webhooks `invoice.paid`, `invoice.payment_failed`, `customer.subscription.*`) wiederverwenden; Mehrminuten entweder als zweite, nutzungsbasierte Abo-Position (Stripe Meter, per Worker gemeldet) oder einfacher als monatliche Rechnungsposition durch den Worker. Bei 279 € gegen ca. 0,09 $/Min. Plattformkosten ist ein großzügiges Kontingent (z. B. 500–1.000 Min.) rechnerisch tragbar (500 Min. ≈ 45 $, Schätzung).
- Missbrauchsschutz: (1) `max_call_duration_ms` z. B. 300.000–480.000; (2) `end_call_after_silence_ms` auf ~20.000; (3) Rate-Limit pro `from_number` im Inbound-Webhook (z. B. > 5 Anrufe/Stunde → `reject`), nur gehasht speichern; (4) Not-Aus pro Mandant und global (`voice.enabled` in `settings`); (5) Monats-Kostendeckel im Ledger; (6) Rufnummern-Sperrliste; (7) keine ausgehenden Anrufe/Transfers außer zur hinterlegten Notfallnummer.
- Variante "eine Sammelnummer + Kennziffer" (wie Demo-Code im Vorgänger-Bericht) nur für Demo, nicht für Kunden: Rufumleitung überträgt keine Kennziffer, und ob die umgeleitete Zielnummer erkennbar ist (z. B. SIP-Diversion-Header in `custom_sip_headers`), ist ungeprüft.

### Gaps
- Ob bei Rufumleitung vom deutschen Handy-/Festnetz die ursprünglich gewählte Nummer (Diversion-Header) bei Twilio/Retell ankommt: nicht belegt → würde Sammelnummer-Modell ermöglichen.
- Stripe-Usage-Billing (Meters) für EUR-Abos in dieser Runde nicht nachgelesen.

## Claude im Telefon: Latenz, Prompt-Caching, Tool-Use, native Verfügbarkeit

### Takeaway
Claude Haiku 5.5 ist 2026 nativ bei Retell (`claude-5.5-haiku`) und Vapi (`claude-haiku-5-5`) wählbar, bei ElevenLabs bisher nicht (nur Haiku 4.5). Eine veröffentlichte TTFT-Zahl für Haiku 5.5 (Deutsch) gibt es nicht; selbst messen. Wer Claude selbst aufruft: Thinking runterfahren, System-Prompt + Tools stabil halten (≥ 512 Token cachebar), streamen.

### Cited Findings
- Preise: Haiku 5.5 0,10 $/0,50 $ pro Mio. Token (bis 100K Prompt; darüber 0,50/2,50 $), Sonnet 5.5 2 $/10 $, Cache-Reads Sonnet 5.5 0,10 $ — Anthropic-Modelltabelle laut Claude-API-Referenz (Cache 03.11.2026), offizielle Quelle: [Anthropic Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Haiku 5.5: Thinking adaptiv und standardmäßig **an**, Effort-Standard `medium`; `thinking: {type: "disabled"}` nur bei Effort `high` oder niedriger zulässig; `budget_tokens` → 400. Sonnet 5.5: `disabled` → 400, Abschalten nur über `{type: "between_tools"}` (Effort ≤ `high`) — Claude-API-Referenz, offizielle Quelle: [Anthropic Models Overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- Mindestlänge cachebares Präfix für Haiku 5.5 und Sonnet 5.5: 512 Token; Cache-Reads ~0,1×, Writes ~1,25× Inputpreis; TTL 5 Min. (optional 1 h); Pre-Warming lohnt bei sprach-/chatartigen, latenzkritischen Erstanfragen — [Anthropic Prompt Caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) (laut Claude-API-Referenz)
- Für Sprach-Turns zählt die "Zeit bis zur ersten sichtbaren Ausgabe" (erster Text; ein Tool-Call ist keine Sprache); bei Thinking kommt sie erst nach dem Denken, also u. U. Sekunden nach dem ersten Token — [Anthropic Reduce Latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency) (sinngemäß laut Claude-API-Latenzleitfaden)
- Feingranulares Tool-Streaming: `eager_input_streaming: true` pro Tool, kein Beta-Header — Claude-API-Referenz
- `inference_geo` nur `global` oder `us` (1,1× Preis), keine EU-Option in der Erstanbieter-API — [Anthropic Data Residency](https://platform.claude.com/docs/en/build-with-claude/data-residency) (aus Vorgänger-Notiz)
- Retell-Claude-Liste: `claude-5.5-haiku`, `claude-5.5-sonnet`, `claude-5.5-opus`, `claude-5-sonnet`, `claude-5-opus`, `claude-4.6-sonnet`, `claude-4.5-haiku` — [Retell API: Create Retell LLM](https://docs.retellai.com/api-references/create-retell-llm); Vapi-Liste mit `claude-haiku-5-5`, ohne Sonnet 5.5 — [Vapi Docs: Anthropic](https://docs.vapi.ai/providers/model/anthropic)
- Drittbenchmark (englisch): Pipecat + Claude + Cartesia P50 410 ms — [DEV Community](https://dev.to/kenimo49/i-benchmarked-5-voice-ai-stacks-only-2-stayed-under-300ms-2bka) (aus Vorgänger-Notiz)

### Inferences
- Bei Retell-LLM steuert Retell die Claude-Parameter; ob man dort Thinking/Effort einstellen kann, ist offen → im Test Latenz pro Turn messen (Retell zeigt Latenzen im Call-Log, laut Vorgänger-Notiz Herstellerangabe 580–640 ms).
- Bei eigenem Claude-Aufruf (Custom LLM/ConversationRelay): `claude-haiku-5-5`, Effort `low` und Thinking `disabled` (bei ≤ `high` zulässig), `system` als Block mit `cache_control`, Tools fix sortiert, Streaming via `client.messages.stream`, kurze Antworten per Prompt erzwingen; Kunden-/Mandantendaten hinter den Cache-Breakpoint oder in den stabilen Teil pro Mandant (Cache ist pro Präfix, 5-Min-TTL → bei seltenen Anrufen pro Mandant meist kalt; Pre-Warming beim Klingeln/Inbound-Webhook denkbar).

### Gaps
- Keine veröffentlichte, gemessene TTFT für Haiku 5.5 oder Sonnet 5.5, schon gar nicht auf Deutsch.
- Ob Retell bei `claude-5.5-haiku` Thinking deaktiviert bzw. welche Effort-Stufe es nutzt, nicht dokumentiert gefunden.
- EU-Verfügbarkeit von Haiku 5.5 bei Bedrock/Vertex nicht geprüft.

## Testen: Simulation, Last, Monitoring

### Takeaway
Retell (Batch-Simulation per API, nicht für Custom LLM) und Vapi (Simulations + Evals) bieten automatisierte Gesprächstests; damit lässt sich ein Regressionsset (Notfall/112, Preisfrage, Terminwunsch, Dialekt-Transkript, Abbruch) in CI fahren. Echte Sprachqualität auf Deutsch braucht trotzdem manuelle Testanrufe.

### Cited Findings
- Retell Batch-Test per API: Start → ID → Polling bis `complete` → Pass/Fail/Error-Zählung, Transkripte je Lauf abrufbar — [Retell Docs: Batch Test Simulation](https://docs.retellai.com/test/batch-test-simulation), [Retell API: List Test Runs](https://docs.retellai.com/api-references/list-test-runs)
- Retell: Custom-LLM-Agenten von Simulation/Batch ausgeschlossen — [Retell Docs: Test Overview](https://docs.retellai.com/test/test-overview)
- Vapi Simulations (Chat- und Voice-Modus), Evals (Tool-/Argument-Prüfung), Test Suites abgekündigt — [Vapi Docs: Simulations Overview](https://docs.vapi.ai/observability/simulations-overview)
- Vapi informativ: `status-update`, `end-of-call-report`, `user-interrupted` u. a. für Monitoring; Alerts über `issue.created` — [Vapi Docs: Server Events](https://docs.vapi.ai/server-url/events)
- Retell `transcript_updated`, Transfer-Events für Monitoring — [Retell Docs: Webhook Overview](https://docs.retellai.com/features/webhook-overview)

### Inferences
- Testpyramide fürs Projekt: (1) Vitest für Webhook-Routen mit aufgezeichneten Beispiel-Payloads (Signatur, Dedupe, Mandanten-Lookup, Ledger); (2) Retell-Batch-Test als CI-Job (manuell ausgelöst, kostet Minuten); (3) 20–30 manuelle Anrufe auf Deutsch (Dialekt, Lärm, Handy). Last: Retell hat 20 parallele Kanäle frei; für Handwerker-Volumen ist Last kein MVP-Thema, eher Inbound-Webhook-Antwortzeit (< 1 s anstreben).
- Monitoring: Alert bei `call_analyzed` mit Kategorie `notfall`, bei Anrufen ohne Analyse nach X Minuten, bei Webhook-Fehlern; Health-Check der Webhook-Route.

### Gaps
- Kosten einer Retell-Simulation (pro Testfall/Minute) nicht geprüft.

## Realistischer Zeitaufwand MVP (Solo, mit Claude Code)

### Takeaway
Mit Retell + Retell-LLM (`claude-5.5-haiku`) und dem vorhandenen Stack ist ein MVP (Annahme, KI-Ansage, Anliegen notieren, E-Mail an Handwerker, Admin-Ansicht) in ca. **8–12 Arbeitstagen** realistisch; echte Terminbuchung mit Kalenderabgleich kommt mit **+4–8 Tagen** dazu. Selbstbau über ConversationRelay verdoppelt den Aufwand grob. Alles Schätzungen, keine Quelle.

### Cited Findings
- Bausteine sind per API/Webhook vorhanden: Agent-/LLM-Anlage, Inbound-Routing, signierte Webhooks, strukturierte Analyse, Batch-Tests — [Retell API: Create Agent](https://docs.retellai.com/api-references/create-agent), [Retell Docs: Inbound Call Webhook](https://docs.retellai.com/features/inbound-call-webhook), [Retell Docs: Webhook Overview](https://docs.retellai.com/features/webhook-overview), [Retell Docs: Batch Test Simulation](https://docs.retellai.com/test/batch-test-simulation)
- `begin_message` erlaubt eine feste erste Äußerung (KI-Ansage) — [Retell API: Create Retell LLM](https://docs.retellai.com/api-references/create-retell-llm)
- Twilio-Regulatory-Prüfung für DE-Nummern bis 3 Werktage, teils Wochen — [Twilio DE Regulatory](https://www.twilio.com/en-us/guidelines/de/regulatory) (aus Vorgänger-Notiz)

### Inferences (Schätzung in Arbeitstagen)
| Baustein | Tage |
|---|---|
| Konten, Twilio-Nummer + SIP-Trunk zu Retell, Testagent, 20 Testanrufe, Latenz messen | 1–2 (+ Wartezeit Nummernprüfung) |
| `VoiceAgentProvider` (retell + mock), `retell-sdk`, Agent/LLM-Vorlage per Code anlegen, feste KI-Ansage als `begin_message` (Art. 50 KI-VO, nicht abschaltbar) | 1–1,5 |
| DB-Migration (`voice_agents`, `voice_calls`), Inbound-Webhook (Mandant, Variablen, Reject, Rate-Limit) | 1–1,5 |
| Post-Call-Webhook (`call_ended`/`call_analyzed`): Signatur, Dedupe, pg-boss-Job, Ledger, Resend-Mail an Handwerker, Notfall-Alert, Löschfrist | 1,5–2 |
| Onboarding-Schritt Telefon (Leistungen, Zeiten, Einsatzgebiet, Notfallnummer, Umleitungsanleitung, Testanruf) | 1,5–2 |
| Admin: Anrufliste, Minuten je Mandant, Not-Aus, Agent neu ausrollen | 1–1,5 |
| Stripe-Abo 279 € + Minutenkontingent/Mehrminuten | 1 |
| Tests (Vitest Webhooks, Retell-Batch-Set), Doku, Rechtstexte einbauen | 1–1,5 |
| **Summe MVP ohne Kalender** | **≈ 8,5–13** |
| Terminbuchung: Custom Tools `slots_pruefen`/`termin_anlegen` (Retell `custom`-Tool → Next.js-Route), eigener einfacher Slot-Kalender oder Google/Outlook-Anbindung, Bestätigung per Mail, Doppelbuchungsschutz | +4–8 |

- Empfehlung zur Reihenfolge: zuerst "Terminwunsch aufnehmen" (nur Analysefeld), echte Buchung erst, wenn Kunden es fordern; reduziert Haftungs- und Fehlerrisiko (KI sagt nichts verbindlich zu, siehe Vorgänger-Bericht).

### Gaps
- Keine externen Erfahrungswerte zu Entwicklungszeiten solcher Systeme gefunden; Werte sind reine Einschätzung.
- Terminbuchungs-APIs (Google Calendar, Microsoft Graph, Cal.com) in dieser Runde nicht recherchiert.
