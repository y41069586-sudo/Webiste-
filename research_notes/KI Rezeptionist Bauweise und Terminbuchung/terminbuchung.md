# Terminbuchung durch KI-Telefonassistenten für Handwerksbetriebe (Stand 02.12.2026)

Hinweis zur Recherche: 23 Werkzeugaufrufe am 02.12.2026. Diese Notizen bauen auf `reports/KI Telefonassistent für Handwerker.md` und `research_notes/KI Telefonassistent für Handwerker/telefonie_integration.md` auf. Was dort schon steht (Telefonie, Rufumleitung, HERO Lead API, SMS an den Inhaber, AI-Act-Ansage, Haftung „KI-Erklärung wird dem Betrieb zugerechnet“), wird hier nicht wiederholt, nur darauf verwiesen. Primärquellen sind die offizielle Doku von Retell, Vapi, ElevenLabs, Cal.com, Google und Microsoft sowie die HalloPetra-Website. Einige Inhalte kamen über die Zusammenfassung des Abrufwerkzeugs und nicht als Volltext. Das ist jeweils markiert.

## 1. Eingebaute Kalender-Funktionen der Voice-Plattformen (Retell, Vapi, ElevenLabs, Synthflow, Bland)

### Takeaway
Retell hat die ausgereifteste fertige Kalenderanbindung. Es bietet 8 Cal.com-Tools (prüfen, buchen, suchen, verschieben, absagen) und 5 Calendly-Tools. Die alten eingebauten Cal.com-Tools wurden am 31.10.2026 migriert. Google Calendar direkt ist bei Retell noch „coming soon“, Outlook läuft nur über Cal.com. Vapi hat native Google-Calendar-Tools (prüfen und anlegen). ElevenLabs hat keine fertigen Kalender-Tools, nur generische Webhook-Tools. Synthflow bucht nativ über Cal.com und GoHighLevel. Puffer, Arbeitszeiten und Doppelbuchungsschutz liegen bei allen Plattformen im **Kalendersystem** (Cal.com/Calendly), nicht in der Voice-Plattform. Die Plattform reicht nur Fehler wie 409 weiter.

### Cited Findings
**Retell (Cal.com)**
- Retell bietet 8 Cal.com-Tools: Check Availability, Book Appointment (beide fest an einen Event-Typ gebunden), dieselben zwei als „Dynamic Event Type“ (Event-Typ zur Laufzeit), List Bookings (bis 50 Buchungen per Teilnehmer-E-Mail in einem Zeitfenster), Get Booking (per UID), Reschedule Booking und Cancel Booking. — [Retell Docs: Cal.com functions](https://docs.retellai.com/integrations/cal-com-functions)
- Zeitzone: Retell verlangt eine IANA-Zeitzone (z. B. `Europe/Berlin`) getrennt von der Zeit. Die Zeit wird lokal als `YYYY-MM-DDTHH:mm:ss` angegeben. Retell rechnet nicht selbst um: „Convert a returned timestamp to that timezone before entering it; don't just remove its UTC suffix or offset.“ — [Retell Docs: Cal.com functions](https://docs.retellai.com/integrations/cal-com-functions)
- Konflikt: Ist der Slot zwischen Prüfung und Buchung weg, kommt HTTP 409 („is no longer available or conflicts with another booking“). Vorgesehen ist, die Verfügbarkeit neu zu prüfen und aus dem neuesten Ergebnis zu buchen. — [Retell Docs: Cal.com functions](https://docs.retellai.com/integrations/cal-com-functions)
- Abkündigung: Seit dem 30.09.2026 legt die API keine alten eingebauten Cal.com-Tools mehr an. Bestehende liefen bis zum 31.10.2026 und wurden dann migriert. Tools mit einem von Cal.com abgelehnten API-Key wurden übersprungen und funktionieren nicht mehr. — [Retell Docs: Cal.com functions](https://docs.retellai.com/integrations/cal-com-functions)
- Grenzen: Die dynamische Buchung kann keine eigenen Buchungsfragen des Event-Typs zeigen. Pflichtfragen werden mit Standardwerten gesendet. List Bookings sucht nur über die Teilnehmer-E-Mail. Verfügbarkeit gibt es nur, wenn der Event-Typ offene Zeiten und einen verbundenen Kalender hat. Live-Tests legen echte Buchungen an. — [Retell Docs: Cal.com functions](https://docs.retellai.com/integrations/cal-com-functions)
- Community-Fallstricke: Ein Agent ruft wiederholt `check_availability_cal` statt `book_appointment_cal` auf (Aug. 2026). Die Buchung scheitert an der Validierung, obwohl API-Key und Event-ID bei der Verfügbarkeitsprüfung funktionieren. Beides sind Nutzerberichte, nicht offiziell bestätigt, und kamen nur über Suchauszüge. — [Retell Community: Agent ruft wiederholt check_availability](https://community.retellai.com/t/cal-com-booking-issue-agent-repeatedly-calls-check-availability-cal-instead-of-book-appointment-cal/3496); [Retell Community: Book Appointment Fehler](https://community.retellai.com/t/error-using-book-appointment-feature-for-cal-com/1017)

**Retell (Calendly, GoHighLevel, Google, Outlook)**
- Calendly: 5 Tools (Check, Book, List, Get, Cancel), **kein Reschedule**. Verschieben heißt absagen und neu buchen. Book braucht Name **und E-Mail** des Anrufers. Verfügbarkeit gibt es höchstens 7 Tage pro Abfrage. Buchen geht nur mit einem **bezahlten Calendly-Plan**, weil Calendly die Scheduling API auf „paid subscriptions“ beschränkt (Stand Aug. 2026). Nötige Scopes: `users:read`, `event_types:read`, `scheduled_events:write`, `availability:read`. — [Retell Docs: Calendly functions](https://docs.retellai.com/integrations/calendly-functions)
- Retell-Blog vom 17.11.2026 (Herstellerinhalt): Google Calendar ist bei Retell „Not yet available“ bzw. „coming soon“. Outlook gibt es nur über einen in Cal.com verbundenen Kalender. GoHighLevel prüft bis 31 Tage pro Abfrage. Zu Puffern und Doppelbuchungsschutz sagt der Artikel nichts außer der 409-Behandlung, er verweist auf die Einstellungen des Kalendersystems. — [Retell Blog: AI voice agent calendar integration](https://www.retellai.com/blog/ai-voice-agent-calendar-integration)
- Laut Retell-Blog verschicken Cal.com- und Calendly-Buchungen die Benachrichtigungen und Einladungen, die im Event-Typ eingestellt sind. Ein „Send SMS“-Tool kann dem Anrufer schreiben. Über eine SMS-freigegebene Retell-Nummer gilt eine feste Vorlage, die „cannot be edited“. Eigene Texte brauchen eine A2P-Freischaltung, und man „should collect SMS consent first“. Beides ist US-orientiert. — [Retell Blog](https://www.retellai.com/blog/ai-voice-agent-calendar-integration)
- Laut Retell-Blog läuft der Agent nach einem Tool-Fehler weiter („the agent continues the conversation“). Der Prompt muss also festlegen, was er dann sagt. Systemvariablen für aktuelle Zeit und einen 14-Tage-Kalender lösen „Donnerstag“ in ein Datum auf. — [Retell Blog](https://www.retellai.com/blog/ai-voice-agent-calendar-integration)

**Vapi**
- Es gibt zwei native Tools, `google.calendar.event.create` und `google.calendar.availability.check`. Die Verbindung läuft per OAuth im Vapi-Dashboard („Integrations → Google Calendar → Connect“). Parameter: `summary`, `startDateTime`, `endDateTime`, `attendees` (E-Mails), `timeZone` (**Standard UTC**), `calendarId` (Standard primary). Alle Zeiten in ISO 8601. Die Doku rät, vor dem Anlegen die Verfügbarkeit zu prüfen und Antworten für den Fehlerfall vorzusehen. Formale Grenzen nennt sie nicht. — [Vapi Docs: Google Calendar](https://docs.vapi.ai/tools/google-calendar)
- Auf der Vapi-Seite stehen weder Cal.com noch Puffer, Arbeitszeiten oder Slots. Das Tool prüft also nur Belegung in einem Zeitraum, Slot-Logik muss der Prompt oder ein eigener Server liefern (Ableitung aus dem Parameterumfang). — [Vapi Docs: Google Calendar](https://docs.vapi.ai/tools/google-calendar)

**ElevenLabs Agents**
- Laut abgerufener Doku gibt es keine fertigen Kalender-Tools, nur „Server Tools“ (Webhooks). Der Agent füllt Path-, Query- und Body-Parameter aus dem Gespräch. Authentifizierung per Custom-Header, Bearer-Token als Secret, Basic Auth, OAuth2 Client Credentials oder OAuth2 JWT. Antwortwerte lassen sich als dynamische Variablen speichern. Die Doku empfiehlt klare Parameterbeschreibungen mit Format (z. B. YYYY-mm-dd) und ein „high-intelligence model“, weil schwächere Modelle bei der Parameterextraktion Fehler machen. Timeouts und Kalenderbeispiele stehen auf der Seite nicht. — [ElevenLabs Docs: Server tools](https://elevenlabs.io/docs/agents-platform/customization/tools/server-tools)

**Synthflow**
- Synthflow hat eine „Real-Time Booking“-Aktion mit Cal.com oder GoHighLevel als Anbieter. Sie nutzt die Zeitzone des Anrufers, wenn bekannt, sonst die Vorgaben von Event oder Host in Cal.com. Voraussetzung sind korrekt eingestellte Geschäftszeiten und Puffer in Cal.com. Team- und Round-Robin-Events sind möglich. Google Calendar wird in der Knoten-Doku als möglicher Anbieter genannt, eine native Einrichtung war aber nicht belegbar. Das stammt nur aus Suchauszügen, die Seiten wurden nicht vollständig gelesen. — [Synthflow Docs: Cal.com](https://docs.synthflow.ai/calcom); [Synthflow: Real-Time Booking Cal.com](https://docs.synthflow.ai/docs/real-time-booking-with-calcom-1); [Synthflow: Real-Time Booking Node](https://docs.synthflow.ai/configure-real-time-booking-node.md)

### Inferences
- Bei allen Plattformen hängen Puffer, Arbeitszeiten, Mindestvorlauf und Doppelbuchungsschutz am **Kalendersystem** (Cal.com, Calendly, GHL). Retell und Synthflow erben das von Cal.com. Vapis Google-Tool prüft nur Belegung, ElevenLabs hat gar keine eingebaute Logik. Fahrzeiten und Einsatzgebiet deckt keine Plattform ab.
- Für Retell plus deutsche Handwerker ist **Cal.com als Zwischenschicht** der Standardweg. Cal.com verbindet Google und Outlook, Retell nutzt dann die Cal.com-Tools. Calendly fällt eher weg: Buchen nur im Bezahlplan, Anrufer-E-Mail Pflicht, kein Reschedule.
- Viele Anrufer haben am Telefon keine E-Mail parat oder buchstabieren sie fehlerhaft. Tools, die eine E-Mail verlangen (Calendly-Book, Retell List Bookings), passen schlecht zum Telefon.
- Typische Fehlerquelle sind Zeitzonen: Vapi nimmt standardmäßig UTC, und Retell rechnet nicht um. Ohne feste `Europe/Berlin`-Vorgabe drohen Buchungen, die um 1–2 Stunden verschoben sind (Sommer- und Winterzeit).

### Gaps
- **Bland:** nicht recherchiert (Aufrufbudget). Keine Aussage zu Kalender-Tools möglich.
- Ob Vapi heute auch native Cal.com- oder Outlook-Tools hat, steht nicht auf der abgerufenen Seite und ist nicht geprüft.
- Timeouts der Tool-Aufrufe (wie lange der Agent auf den Kalender wartet) sind für keine Plattform belegt.
- Ob es bei Retell den Google-Calendar-Direktanschluss inzwischen gibt (Stand Blog 17.11.2026: „coming soon“), ist nicht geprüft.

## 2. Eigene Tools (Function Calling) gegen Google Calendar, Microsoft Graph, Cal.com API v2, Calendly

### Takeaway
Für einen TypeScript-Entwickler ist Cal.com API v2 der kürzeste Weg. Es gibt fertige Slots (`GET /v2/slots`) mit eingebauten Arbeitszeiten und Puffern, die Buchung braucht **keine** Anrufer-E-Mail, und 409 kommt bei Konflikt. Direkt gegen Google Calendar muss man Slots, Puffer und Konfliktprüfung selbst bauen. Dazu kommt Googles Verifizierung für sensible Scopes (bis 10 Tage, Video, Begründung je Scope), wenn mehr als wenige bekannte Nutzer angebunden werden. Microsoft Graph `getSchedule` geht nur mit Geschäftskonten (Microsoft 365), **nicht mit privaten Microsoft-Konten**.

### Cited Findings
**Cal.com API v2**
- `GET /v2/slots` braucht den Header `cal-api-version: 2024-09-04` („If not set to this value, the endpoint will default to an older version“). Parameter: `start` und `end` (Pflicht, UTC ISO 8601), `eventTypeId`, `timeZone` (Standard UTC), `duration`, `format=range` (Start und Ende je Slot), `bookingUidToReschedule` (der alte Termin gilt beim Verschieben als frei). Die Antwort ist ein Objekt mit Datum als Schlüssel und je einer Slot-Liste. Ohne freie Zeit ist `data` gleich `{}`. Bei Managed Event Types muss man die Child-IDs nutzen. — [Cal.com API v2: Slots](https://cal.com/docs/api-reference/v2/slots/get-available-time-slots-for-an-event-type)
- `POST /v2/bookings` braucht den Header `cal-api-version: 2026-02-25` (laut Abruf; bitte vor Nutzung prüfen, weil er sich vom Slots-Header unterscheidet). Body: `start` (Pflicht, UTC), `eventTypeId` oder Slug, `attendee` mit Pflichtfeldern `name` und `timeZone`. `email` ist laut Schema **optional**. `phoneNumber` ist optional, außer „when SMS reminders are enabled for the event type“. Dazu kommen `bookingFieldsResponses` und `metadata` (max. 50 Schlüssel, Werte bis 500 Zeichen). `allowConflicts` umgeht die Verfügbarkeit, aber nur für Besitzer und Admins. Bei Erfolg kommt 201. Idempotenz ist auf der Seite nicht dokumentiert. — [Cal.com API v2: Create a booking](https://cal.com/docs/api-reference/v2/bookings/create-a-booking)
- Ein Konflikt liefert bei Cal.com 409 Conflict (über Retell dokumentiert). — [Retell Docs: Cal.com functions](https://docs.retellai.com/integrations/cal-com-functions)

**Google Calendar API**
- `events.insert`: `POST https://www.googleapis.com/calendar/v3/calendars/{calendarId}/events` (`primary` ist möglich). Pflichtfelder sind `start` und `end`. `dateTime` braucht einen Offset oder `timeZone`. `sendUpdates` kennt `all`, `externalOnly` und `none`. Ein eigenes `id` ist möglich (a–v, 0–9, 5–1024 Zeichen, eindeutig pro Kalender), aber „we cannot guarantee that ID collisions will be detected at event creation time“. Erlaubte Scopes: `calendar`, `calendar.events`, `calendar.app.created`, `calendar.events.owned`. — [Google Calendar API: events.insert](https://developers.google.com/workspace/calendar/api/v3/reference/events/insert)
- Scopes: `calendar.freebusy` gibt nur Lesezugriff auf die Verfügbarkeit, `calendar.events.owned` Lesen und Schreiben auf eigene Kalender, `calendar.app.created` eigene Zweitkalender der App. Google empfiehlt „the most narrowly focused scope possible“. Wer als öffentliche App bestimmte Nutzerdaten-Scopes nutzt, „must complete a verification process“. — [Google Calendar API: Auth](https://developers.google.com/workspace/calendar/api/auth)
- Sensible Scopes: „Examples of sensitive scopes include reading events stored in Google Calendar.“ Die Verifizierung „can take up to 10 days“. Nötig sind verifizierte Domain, Startseite und Datenschutzerklärung auf der eigenen Domain, eine Begründung je Scope und ein Video des gesamten OAuth-Ablaufs. Ausnahmen: persönliche Nutzung („only a few users, all of whom are known personally to you“), Entwicklung und Test, nur interne Workspace-Nutzung. Unverifizierte Apps haben einen „user cap“ und im Testmodus eine begrenzte Refresh-Token-Laufzeit. Die genauen Zahlen stehen nicht auf der Seite. — [Google: Sensitive scope verification](https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification); [Google Cloud Help: Verification requirements](https://support.google.com/cloud/answer/13464321)
- Die Einstufung einzelner Calendar-Scopes (z. B. ob `calendar.freebusy` nicht sensibel ist) war in keiner abgerufenen Quelle ausdrücklich genannt. — siehe Gaps

**Microsoft Graph**
- `POST /me/calendar/getSchedule` bzw. `/users/{id}/calendar/getSchedule`, minimale Berechtigung `Calendars.ReadBasic` (delegiert oder Anwendung). **„Delegated (personal Microsoft account): Not supported.“** Body: `schedules` (SMTP-Adressen), `startTime` und `endTime` (dateTimeTimeZone), `availabilityViewInterval` (Standard 30, min. 5, max. 1440 Minuten). Header `Prefer: outlook.timezone` steuert die Zeitzone der Antwort, sonst UTC. Die Antwort enthält `availabilityView` als Ziffernkette (0 frei, 1 vorläufig, 2 belegt, 3 abwesend), `scheduleItems` und `workingHours`. Bei mehr als 1000 Einträgen im Zeitraum kommt Fehler 5006. — [Microsoft Graph: calendar getSchedule](https://learn.microsoft.com/en-us/graph/api/calendar-getschedule)

**Calendly**
- Buchen über die Scheduling API geht nur mit bezahltem Calendly-Plan, Stand Aug. 2026 laut Retell-Doku. Die Calendly-Primärdoku wurde nicht abgerufen. — [Retell Docs: Calendly functions](https://docs.retellai.com/integrations/calendly-functions)

### Inferences
- Google direkt: Für den Start mit wenigen persönlich bekannten Betrieben greift vermutlich die Ausnahme „persönliche Nutzung“. Ab einer echten Kundenzahl braucht es die Verifizierung mit Datenschutzerklärung, Video und Begründung. Restricted-Scope-Audits (jährliches Sicherheitsaudit) betreffen Calendar nach den abgerufenen Quellen nicht, das gilt nur für Restricted Scopes.
- Engster sinnvoller Google-Ansatz: `calendar.freebusy` zum Prüfen plus `calendar.events.owned` zum Eintragen. Alternativ `calendar.app.created`: Die App legt einen eigenen Kalender „Telefon-Termine“ an, den der Handwerker sieht. Das ist ein engerer Zugriff, aber freeBusy auf den Hauptkalender braucht man trotzdem.
- Das Doppelbuchungsrisiko bei Google direkt ist eine Race Condition (freeBusy → insert). Google hat keinen atomaren Buchungsaufruf. Ein eigener Lock pro Kalender und Slot in Postgres plus erneutes freeBusy direkt vor `insert` ist nötig. Das ist eine Ableitung, belegt ist nur, dass Google ID-Kollisionen nicht garantiert erkennt.
- Microsoft Graph passt nur für Betriebe mit Microsoft 365 Business. Wer ein privates Outlook.com-Konto nutzt, ist mit `getSchedule` nicht abgedeckt (dann `calendarView` lesen, nicht recherchiert). Cal.com löst beides mit einer Anbindung.

### Gaps
- Kosten und Rate-Limits der Google Calendar API und von Cal.com (Plan, der API v2 erlaubt, und Preis für Teams oder Plattform) wurden nicht abgerufen.
- Klassifizierung von `calendar.freebusy` und `calendar.events.owned` (sensibel oder nicht) ist nicht direkt belegt. In der Cloud Console prüfen.
- Microsoft `findMeetingTimes` und `events`-Endpunkt sowie Admin-Consent-Pflicht im Mandanten wurden nicht abgerufen.
- Cal.com: genaue Cancel- und Reschedule-Endpunkte und Idempotenz nicht abgerufen. Retell nutzt sie aber, also existieren sie.
- Calendly: Ob es 2025/2026 eine eigene Booking-API („Scheduling API“, create invitee) gibt, ist nur über die Retell-Doku belegt, nicht über die Calendly-Doku.

## 3. Handwerker-Software (HERO, Plancraft, Craftnote, ToolTime/Streit, openHandwerk, Taifun, Label) und wie deutsche Anbieter sie anbinden

### Takeaway
Öffentlich dokumentierte APIs gibt es nur bei **HERO** (Lead API und GraphQL, siehe frühere Notizen) und **Craftnote** (REST mit OpenAPI-3.0 und Webhooks, Key per `X-CN-API-KEY`). Für Plancraft, ToolTime/Streit, openHandwerk und Label fand sich keine öffentliche API-Doku. HalloPetra wirbt mit 23 Handwerker-Software-Anbindungen, darunter Taifun, OneQrew und Sykasoft, sowie Webhooks/API und Zapier/Make/n8n. Die technischen Details nennt HalloPetra nicht öffentlich.

### Cited Findings
- HERO Lead API (`POST login.hero-software.de/api/v1/Projects/create`, Bearer) und GraphQL (`/api/external/v7/graphql`, Key über den Support) stehen schon in den früheren Notizen. — [HERO Lead API](https://hero-software.de/api-doku/lead-api); [HERO GraphQL](https://hero-software.de/api-doku/graphql-guide)
- Craftnote: öffentliche REST-API mit OpenAPI-3.0-Definition und Webhooks. Authentifizierung per Header `X-CN-API-KEY`, den der Firmeninhaber in den Craftnote-Einstellungen erzeugt. Künftige Versionen brauchen eine Client-ID über schnittstelle@craftnote.de. Gefunden wurde ein Spiegel des GitHub-Repos `craftnote/api-doc`, nur per Suchauszug. Ob dort Termine bzw. Kalender abbildbar sind, ist nicht geprüft. — [craftnote/api-doc (Spiegel)](https://gh.r-mj.com/craftnote/api-doc)
- openHandwerk: Termine aller Mitarbeiter in Tages-, Wochen- und Monatsansicht, automatischer Versand eingetragener Termine per E-Mail an Mitarbeiter und Auftraggeber. Die Lexware-Office-Schnittstelle überträgt nur Rechnungen. Eine öffentliche API-Doku wurde nicht gefunden. — [Lexware Partner openHandwerk](https://www.lexware.de/partner/openhandwerk/)
- ToolTime: Belegt sind nur IDS-Schnittstelle (Großhandel) und GAEB, keine öffentliche Entwickler-API. — [Lexware Partner ToolTime](https://www.lexware.de/partner/tooltime/); [trusted.de ToolTime](https://trusted.de/tooltime)
- Plancraft: keine API-Doku gefunden. — [Plancraft Vergleich](https://plancraft.com/en-gb/plancraft-comparison)
- HalloPetra: „Petra ist an keine Software gebunden“. Sie arbeitet mit Taifun, OneQrew, Sykasoft und weiteren Programmen. Die Integrationsseite nennt 23 Handwerker-Software-Apps, 7 CRM- und Datenbank-Anbindungen (HubSpot, Salesforce, Pipedrive, Notion u. a.), 2 Kalender (Google, Outlook) sowie Webhooks/API und Zapier, Make, n8n. Ein Auftrag geht per WhatsApp an das zuständige Teammitglied. Das stammt aus der Abrufzusammenfassung der Startseite, die Unterseiten wurden nicht geöffnet. — [HalloPetra Startseite](https://www.hallopetra.de/); [HalloPetra Integrationen](https://www.hallopetra.de/integrationen); [HalloPetra Taifun](https://www.hallopetra.de/integrationen/taifun); [HalloPetra Webhooks](https://www.hallopetra.de/integrationen/webhooks)
- fonio: Kalender werden über native Calendly- und Cal.com-Integrationen angebunden. Google, iCloud und Outlook laufen über Calendly bzw. Cal.com. Die Verfügbarkeit wird im Gespräch in Echtzeit geprüft. Automatisierte Terminvereinbarung ab 99 €/Monat. Das stammt aus Suchauszügen der fonio-Seiten und des Cal.com-App-Store-Eintrags. — [fonio: Terminvereinbarungen & FAQ](https://www.fonio.ai/de/use-cases/terminvereinbarungen-faq); [fonio Integrationen](https://www.fonio.ai/de/integrationen/); [Cal.com App: fonio ai](https://cal.com/apps/fonio-ai); [Calendly + Fonio.ai](https://calendly.com/integration/fonio-ai)
- HERO Voice: keine neue Quelle in dieser Runde. Preis 89 €/150 Min. laut früherem Bericht, Anbieter-Vergleich SpeakKI.

### Inferences
- Deutsche Anbieter nutzen zwei Wege. (a) **Kalender direkt** (Google/Outlook, wie HalloPetra) oder über Cal.com/Calendly (fonio). (b) **Anfrage als Datensatz** in die Handwerkersoftware (Projekt oder Lead per API/Webhook/Zapier). Weg (b) ist bei Handwerkersoftware der Normalfall, weil es kaum öffentliche Termin-APIs gibt.
- Für einen Solo-Entwickler ist das Verhältnis von Aufwand zu Nutzen bei HERO (Lead API) und Craftnote (REST/Webhooks) gut. Für alle anderen reicht E-Mail an den Inhaber oder ein generischer Webhook (Make/n8n).
- Die Zielgruppe des Projekts (Betriebe **ohne** Website) nutzt eher selten Spezialsoftware. Laut früherem Bericht nutzen nur 4 % KI, laut Bitkom haben 94 % der Handwerksbetriebe eine Website. Integrationen in Handwerkersoftware haben also niedrige Priorität.

### Gaps
- Taifun, Label, Streit (ToolTime) und openHandwerk: keine öffentliche Termin-API gefunden. Ob HalloPetras Taifun-Anbindung Termine oder nur Anfragen schreibt, ist nicht geprüft.
- Craftnote: Kalender- und Termin-Endpunkte nicht verifiziert, nur API-Grundlagen. Original-GitHub-URL nicht direkt abgerufen.
- HERO Voice: Wie es Termine in HERO bucht, ist nicht recherchiert.

## 4. Gute Praxis: Terminwunsch vs. fester Termin, Doppelbuchung, Bestätigung, Änderungslink, Benachrichtigung, Haftung

### Takeaway
Fertige Systeme (HalloPetra, Cal.com) lösen Doppelbuchung, Puffer, Fahrzeit-Puffer und Absagelinks im Kalendersystem. Das Einsatzgebiet bzw. die Entfernung zum Kunden prüft keine der gefundenen Lösungen dokumentiert. Bestätigungen an den Anrufer laufen über die E-Mail- und SMS-Erinnerungen des Kalendersystems. SMS an Anrufer braucht laut Twilio und Retell eine Einwilligung („opt-in consent“). Rechtlich bleibt der Grundsatz aus dem Vorbericht: Was die KI zusagt, wird dem Betrieb zugerechnet. Darum ist bei Handwerkern ein **Terminwunsch mit Bestätigung durch den Betrieb** der sichere Standard. Feste Buchung lohnt sich nur für klar abgegrenzte Termintypen (Besichtigung, Beratung im Laden, Abholung).

### Cited Findings
- HalloPetra: „Petra schlägt direkt im Anruf freie Termine vor“. Der Betrieb legt Termintypen, Dauer, „Anfahrt und Pufferzeiten“ fest, und „Petra bucht nur, was wirklich passt“. Synchronisiert mit Google Kalender und Outlook, Doppelbuchungen werden laut FAQ vermieden. Der Kunde kann über die „Bestätigung“ verschieben oder absagen, der Kanal wird nicht genannt. Kunde und Betrieb bekommen automatisch eine Erinnerung, im Demo-Widget „Erinnerung 1 Tag vorher“. Gebucht wird rund um die Uhr „nach den Regeln, die du hinterlegst“. Einsatzgebiet: nicht erwähnt. — [HalloPetra: Termine](https://www.hallopetra.de/produkt/termine)
- HalloPetra-Startseite: „Sie nimmt Terminwünsche, Verschiebungen und Absagen auf. Ist dein Kalender verbunden, trägt sie Termine direkt dort ein.“ Es gibt also zwei Modi: Terminwunsch ohne Kalender und direkte Buchung mit Kalender. — [HalloPetra](https://www.hallopetra.de/)
- Cal.com: `bookingUidToReschedule` hält beim Verschieben den alten Slot frei. Erinnerungs-SMS über Cal.com machen die Telefonnummer zur Pflicht. — [Cal.com Slots](https://cal.com/docs/api-reference/v2/slots/get-available-time-slots-for-an-event-type); [Cal.com Create booking](https://cal.com/docs/api-reference/v2/bookings/create-a-booking)
- Synthflow nennt Geschäftszeiten und „buffer times“ in Cal.com als Voraussetzung für die Echtzeitbuchung. — [Synthflow Docs: Real-Time Booking Node](https://docs.synthflow.ai/configure-real-time-booking-node.md)
- SMS-Einwilligung: Twilio Deutschland verlangt „Get opt-in consent from each end-user before sending any communication to them“. SMS an Festnetznummern sind nicht möglich (aus den früheren Notizen). — [Twilio DE SMS Guidelines](https://www.twilio.com/en-us/guidelines/de/sms). Retell: vor eigener SMS „should collect SMS consent first“. — [Retell Blog](https://www.retellai.com/blog/ai-voice-agent-calendar-integration)
- Google: `sendUpdates=all` verschickt Kalendereinladungen an Gäste. `none` kann laut Google „significant adverse effects“ haben, z. B. fehlende Synchronisation mit externen Kalendern. — [Google events.insert](https://developers.google.com/workspace/calendar/api/v3/reference/events/insert)
- Testfälle: Live-Tests mit Retell-Kalender-Tools „create, reschedule, or cancel real bookings and can send notifications“. Empfohlen wird ein Testkalender. — [Retell Blog](https://www.retellai.com/blog/ai-voice-agent-calendar-integration)
- Haftung und Zurechnung: KI-Erklärungen werden dem Betreiber zugerechnet, siehe Vorbericht mit Quelle Händlerbund. — [Händlerbund: Agentic Commerce](https://www.haendlerbund.de/de/ratgeber/recht/agentic-commerce)

### Inferences
- **Empfohlenes Muster für Handwerker:** Standard ist „Terminwunsch“. Die KI erfasst zwei bis drei Wunschfenster („Dienstag Vormittag oder Donnerstag ab 14 Uhr“), Adresse, Anliegen und Rückrufnummer. Der Betrieb bestätigt per Klick, und erst dann geht eine Bestätigung an den Kunden. Optional gibt es „feste Buchung“ nur für einen Termintyp „Besichtigung/Aufmaß“ mit fester Dauer, Puffer für Anfahrt und einer Postleitzahl-Liste als Einsatzgebiet. Die PLZ-Liste muss man selbst prüfen, weil das keine Plattform dokumentiert anbietet.
- Gegen Doppelbuchung hilft eine Kette: Cal.com mit verbundenem Hauptkalender (Konfliktprüfung über alle Kalender), 409 abfangen, neu prüfen, Alternative anbieten. Bei Google direkt braucht man einen eigenen Lock.
- Die Bestätigung an den Anrufer läuft am einfachsten per **E-Mail aus dem Kalendersystem**, wenn der Anrufer sie freiwillig nennt und Cal.com einen Absage-/Verschiebelink mitschickt. SMS nur nach ausdrücklicher Zustimmung im Gespräch („Darf ich Ihnen die Bestätigung per SMS schicken?“), nur an Mobilnummern. Die KI liest Datum, Uhrzeit und Adresse zur Bestätigung vor.
- Die Benachrichtigung an den Handwerker erledigt der Kalendereintrag mit Einladung plus die bestehende Resend-Mail mit Zusammenfassung (siehe Vorbericht).
- Haftung: Eine fest gebuchte Zusage gilt als Erklärung des Betriebs. Falsch gebuchte Termine (Zeitzone, Fehlverstehen, Doppelbuchung) fallen also auf den Betrieb zurück und im Innenverhältnis eventuell auf uns. Das spricht für den Terminwunsch als Standard und eine Haftungsbegrenzung in unseren AGB, wie im Vorbericht beschrieben.

### Gaps
- Keine Quelle zur rechtlichen Einordnung einer Termin-Bestätigungs-SMS oder -E-Mail an Anrufer nach UWG/DSGVO in Deutschland (z. B. Transaktionsnachricht ohne Werbung). Das braucht eine Rechtsprüfung.
- Keine Quelle zu Haftungsfällen oder Urteilen wegen falsch gebuchter KI-Termine.
- Fahrzeit- oder Einsatzgebietsprüfung (Routing, Entfernung) in Voice-Plattformen: keine Belege gefunden.

## 5. Was deutsche Anbieter anbieten und wie oft echte Buchung vs. Terminwunsch genutzt wird

### Takeaway
HalloPetra (Google/Outlook direkt, mit Puffer und Anfahrt, Verschieben und Absagen) und fonio (über Cal.com/Calendly, ab 99 €/Monat) bieten echte Buchung im Gespräch. Zahlen dazu, wie viele Betriebe tatsächlich fest buchen lassen statt nur Wünsche aufzunehmen, gibt es nirgends. Die einzige Anbieterzahl zeigt: Nur rund **11 %** der Anrufe bei Handwerkern betreffen überhaupt Termine (SpeakKI, n=202, Anbieterdaten).

### Cited Findings
- HalloPetra: direkte Buchung im Anruf in Google oder Outlook, ohne Kalender nur Terminwunsch. Allgemeine Zahlen: „2.500+ Betriebe“, 4,5 Google-Bewertung, keine Buchungsstatistik. — [HalloPetra: Termine](https://www.hallopetra.de/produkt/termine); [HalloPetra](https://www.hallopetra.de/)
- fonio: Terminvereinbarung über Calendly/Cal.com, ab 99 €/Monat (Suchauszug). — [fonio: Terminvereinbarung](https://www.fonio.ai/de/use-cases/terminvereinbarungen-faq)
- Anrufanlässe im Handwerk laut SpeakKI: Angebot 41 %, Chef sprechen 18 %, Auftragsnachfrage 16 %, Störung 14 %, Termin 11 % (Anbieterdaten, n=202, aus dem Vorbericht). — [SpeakKI](https://speakki.de/blog/ki-telefonassistent-handwerk)
- Konkurrent Zeeg behauptet, HalloPetra verbinde sich nur mit Google und Outlook. Das deckt sich mit HalloPetras eigener Seite (2 Kalender). — [Zeeg: HalloPetra Alternative](https://zeeg.me/de/vergleich/hallopetra-alternative)

### Inferences
- Echte Buchung ist bei deutschen Anbietern **Standard-Feature im Marketing**, aber kein Kernnutzen im Handwerk: Termine sind nur ein kleiner Anteil der Anrufe, und Einsätze brauchen meist Besichtigung und Planung.
- Für unser Add-on reicht in Stufe 2 der Terminwunsch. Eine echte Buchung (Cal.com) passt in Stufe 3 als Extra für Betriebe mit klaren Termintypen (z. B. Kfz-Werkstatt, Schornsteinfeger, Beratungstermin).

### Gaps
- **Keine Daten** zum Anteil „echte Buchung vs. Terminwunsch“ bei HalloPetra, fonio, HERO Voice oder anderen. Auch keine Nutzerumfragen.
- Wie oft KI-gebuchte Termine im Handwerk storniert oder falsch gebucht werden: keine Quelle.

---

## Empfehlung für einen Solo-Entwickler (TypeScript/Node), abgeleitet aus den Belegen oben

1. **MVP (Stufe 2): kein Kalenderzugriff.** Ein Tool `anfrage_anlegen` (Webhook in `apps/web`) speichert Terminwunsch-Fenster, Adresse, Anliegen und Rückrufnummer. Der Handwerker bekommt eine E-Mail mit dem Knopf „Termin bestätigen“, der eine Bestätigung an den Kunden auslöst, falls dieser eine E-Mail genannt hat. Kein OAuth, keine Google-Verifizierung, keine Haftung für feste Zusagen.
2. **Stufe 3, feste Buchung:** **Cal.com als Zwischenschicht.** Wer Retell nutzt, nimmt die Retell-Cal.com-Tools (fest an Event-Typ „Besichtigung“, `Europe/Berlin` fest vorgeben). Wer eigene Tools baut, nutzt `GET /v2/slots` und `POST /v2/bookings`. Cal.com übernimmt Google- und Outlook-Anbindung, Arbeitszeiten, Puffer, Konfliktprüfung, Bestätigungs-Mail und Absagelink. 409 abfangen, neu prüfen, Alternative anbieten. Die E-Mail des Anrufers ist bei Cal.com optional.
3. **Google direkt nur, wenn Cal.com ausscheidet:** `freeBusy` plus `events.insert` mit eigenem Lock. Die Verifizierung für sensible Scopes (bis 10 Tage, Video, Datenschutzerklärung auf der eigenen Domain) vor mehr als wenigen Kunden einplanen. **Microsoft Graph** nur für Microsoft-365-Geschäftskonten, private Outlook-Konten gehen mit `getSchedule` nicht.
4. **Handwerkersoftware:** nur HERO (Lead API) und eventuell Craftnote (REST/Webhooks) auf Kundenwunsch, sonst ein generischer Webhook.
5. **Kalender-Tools immer gegen einen Testkalender testen**, weil Live-Tests echte Buchungen und Benachrichtigungen auslösen.
