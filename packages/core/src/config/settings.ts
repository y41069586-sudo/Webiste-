import { z } from 'zod';
import { BRANCH_GROUPS, INDUSTRIES, SUPPORT_CLASSES } from '../types';
import { acquisitionPolicySchema, ACQUISITION_POLICY } from '../leads/acquisition';

/** Versprechen von Funktionen, die es (noch) nicht gibt – Vorschläge damit werden verworfen. */
export const DEFAULT_UNSUPPORTED_PROMISES = [
  'domain\\s+(mitnehmen|übertragen|umziehen)',
  'vorhandene\\s+domain',
  'online-?shop',
  'buchungssystem',
  'kassensystem',
  '\\bvideo',
  'paypal',
  'kostenlos',
  'gratis',
];

/**
 * Fachliche Konfiguration („config.ts“ aus dem Auftrag). Standardwerte stehen hier,
 * Änderungen aus dem Dashboard liegen in der Tabelle `settings` (Schlüssel `app_config`)
 * und werden beim Lesen über die Standardwerte gelegt.
 */

export const branchSchema = z.object({
  /** technischer Schlüssel, z. B. `nagelstudio` */
  key: z.string().regex(/^[a-z0-9_-]+$/),
  group: z.enum(BRANCH_GROUPS),
  /** Playbook-Branche (B3); ohne Angabe gilt die Gruppe (handwerk → handwerk, beauty → beauty) */
  industry: z.enum(INDUSTRIES).optional(),
  label: z.string(),
  /** Suchbegriffe ohne Stadt, z. B. „Nagelstudio“ → „Nagelstudio Dortmund“ */
  queries: z.array(z.string()).min(1),
  /** OSM-Tags für den Overpass-Fallback, z. B. [{ key: 'shop', value: 'beauty', extra: { beauty: 'nails' } }] */
  osmTags: z.array(
    z.object({
      key: z.string(),
      value: z.string(),
      extra: z.record(z.string(), z.string()).optional(),
      /** Ausschluss per Regex, z. B. { beauty: 'nails|tanning' } (fehlender Tag zählt als passend) */
      exclude: z.record(z.string(), z.string()).optional(),
    }),
  ),
  /** Google-Places-Typen, die zur Branche passen (zur Plausibilisierung) */
  googleTypes: z.array(z.string()).default([]),
  /** Gewichtung im Score */
  weight: z.number().min(0).max(5).default(1),
  active: z.boolean().default(true),
});
export type BranchConfig = z.infer<typeof branchSchema>;

export const appConfigSchema = z.object({
  sender: z.object({
    name: z.string(),
    company: z.string(),
    street: z.string(),
    postalCode: z.string(),
    city: z.string(),
    email: z.email(),
    phone: z.string(),
    website: z.string(),
    /** Steuernummer oder USt-IdNr. für Rechnungen (Pflichtangabe) */
    taxNumber: z.string(),
    vatId: z.string().default(''),
    /** Bankverbindung NUR für Rechnungen (nie im Werbebrief) */
    bankIban: z.string().default(''),
    bankBic: z.string().default(''),
    bankName: z.string().default(''),
    /** WhatsApp-Nummer für „Frage per WhatsApp“ (international, nur Ziffern, z. B. 491701234567); leer = Button aus */
    whatsappNumber: z
      .string()
      .regex(/^(\d{8,15})?$/, 'Nur Ziffern mit Ländervorwahl, ohne + und Leerzeichen')
      .default(''),
    /** Foto für den Vertrauensblock (öffentliche URL oder Pfad unter /public); leer = ohne Foto */
    photoUrl: z.string().default(''),
    /** Kurzvorstellung (zwei Sätze, keine erfundenen Referenzen) */
    intro: z.string().max(400).default(''),
    /**
     * Postfach nur für Hinweise auf Kundenaktivität (Scan, Klick, Frage, Kauf, Änderungswunsch, Nachricht), z. B. ein
     * privates Postfach mit Push in der Mail-App. Leer = wie alle anderen Betreiber-Mails an ADMIN_EMAIL (11.11.2026).
     */
    activityEmail: z.union([z.email(), z.literal('')]).default(''),
  }),
  offers: z
    .object({
      activeVersion: z.enum(['v4', 'legacy']).default('v4'),
      billingMode: z.enum(['saved_mandate', 'manual_checkout']).optional(),
      /** Tarif „Komplett“ (0 € + 179 €/Monat, 12 Monate) statt Care+ für Neukunden anbieten */
      komplettEnabled: z.boolean().optional(),
      /**
       * Betreiber (30.11.2026): keine Preise öffentlich zeigen (Website, Demo, Brief). Preis nur im persönlichen Gespräch
       * nach individuellem Angebot; die Online-Bestellung mit festem Tarif ist dann gesperrt, „Übernehmen“ führt zum Kontakt.
       */
      hidePrices: z.boolean().optional(),
    })
    .default({ activeVersion: 'v4' }),
  pricing: z.object({
    /** Option A „Einmalzahlung“ (Stripe mode=payment) */
    packageCents: z.number().int().positive(),
    packageName: z.string(),
    hostingMonthsIncluded: z.number().int().positive(),
    /** Option A: Abo-Link in der Erinnerungs-Mail vor Ablauf des inklusiven Hostings */
    subscriptionEnabled: z.boolean(),
    /** „Hosting & Pflege“ ab Monat 13 – gilt für Option A (optional) und Option B (automatisch) */
    subscriptionCents: z.number().int().positive(),
    subscriptionName: z.string(),
    subscriptionStartMonth: z.number().int().positive(),
    /** Option B „Monatlich“ (Stripe mode=subscription), erste Rate sofort */
    monthlyEnabled: z.boolean(),
    monthlyCents: z.number().int().positive(),
    monthlyName: z.string(),
    /** Mindestlaufzeit von Option B in Monaten; danach automatisch subscriptionCents, monatlich kündbar */
    minTermMonths: z.number().int().min(1).max(36),
    currency: z.literal('eur'),
    /** Leistungsbeschreibung (Checkout, Rechnung) */
    packageDescription: z.string(),
  }),
  guarantee: z.object({
    /** Zufriedenheitsgarantie (seit 29.10.2026 aus): Erstattung per Admin-Button, Seite offline, Domain freigeben */
    enabled: z.boolean(),
    days: z.number().int().min(1).max(60),
    /** Garantie beginnt mit dem Go-Live, spätestens aber so viele Tage nach der Zahlung */
    latestStartDays: z.number().int().min(0).max(90),
  }),
  dunning: z.object({
    /** Nach dem letzten fehlgeschlagenen Einzug (Smart Retries): Erinnerung 1 sofort, Erinnerung 2 nach X Tagen */
    secondReminderAfterDays: z.number().int().min(1).max(60),
    /** Wartungsmodus X Tage nach Erinnerung 2; danach Forderungsbrief zur Freigabe */
    maintenanceAfterDays: z.number().int().min(1).max(60),
    /** Zahlungsziel im Forderungsbrief (Tage) */
    claimDueDays: z.number().int().min(7).max(60),
  }),
  /** Messung (B6.2): Bewertung eines Monatsplans im Umsatz pro Brief */
  metrics: z
    .object({
      /** erwartete Monate „Hosting & Pflege“ nach der Mindestlaufzeit */
      expectedFollowMonths: z.number().int().min(0).max(60),
      /** erwarteter Anteil, der nach der Mindestlaufzeit kündigt (0–1) */
      expectedChurnRate: z.number().min(0).max(1),
      /** Verweildauer/Scrolltiefe per Skript auf der Demo messen (abschaltbar, falls die Rechtsprüfung zu § 25 TDDDG es verlangt) */
      engagementBeacon: z.boolean().default(false),
    })
    .default({ expectedFollowMonths: 12, expectedChurnRate: 0.5, engagementBeacon: false }),
  leadScoring: z
    .object({ goodMin: z.number().int().min(1).max(100), reviewMin: z.number().int().min(0).max(99) })
    .refine((v) => v.reviewMin < v.goodMin, 'Prüfschwelle muss unter Eignungsschwelle liegen')
    .default({ goodMin: 75, reviewMin: 40 }),
  segments: z.object({
    /** Segment „neu“: neu aufgetaucht mit so vielen Bewertungen (Mindestanzahl entfällt, Mindest-Rating bleibt) */
    newMinRatings: z.number().int().min(0),
    newMaxRatings: z.number().int().min(1),
    /** „neu“ gilt so viele Tage ab dem ersten Auftauchen */
    newWindowDays: z.number().int().min(7),
    /** Ein Betrieb gilt als „neu aufgetaucht“, wenn das Segment schon einmal durchsucht wurde (Wochen-Lauf) */
    scoreBonus: z.object({ neu: z.number(), social_only: z.number(), etabliert: z.number() }),
    /** Lead-Finder automatisch wöchentlich (montags) */
    weeklyLeadFinder: z.boolean(),
  }),
  tax: z.object({
    operatorConfirmed: z.boolean().default(false),
    kleinunternehmer: z.boolean(),
    vatRatePercent: z.number().min(0).max(100),
    /**
     * Nur ohne Kleinunternehmerregelung relevant: true = Preise sind Bruttopreise (USt wird herausgerechnet),
     * false = Nettopreise zzgl. USt. (Standard: nach Wegfall der Regelung gelten die Preise für neue Verträge
     * als Nettopreise; bestehende Bestellungen behalten ihre gespeicherten Beträge)
     */
    pricesAreGross: z.boolean(),
    invoicePrefix: z.string(),
    kleinunternehmerNote: z.string(),
  }),
  checkout: z.object({
    /** Gültigkeit der Stripe-Checkout-Session (30–1440 Minuten) */
    sessionMinutes: z.number().int().min(30).max(1440),
    /** Erlaubte Endungen für die Wunschdomain */
    allowedTlds: z.array(z.string()).min(1),
    /** Domains teurer als dieser Jahrespreis gelten als nicht verfügbar (Premium) */
    maxDomainPriceCents: z.number().int().positive(),
    /** Zahlungsarten im Stripe Checkout (müssen im Stripe-Dashboard aktiviert sein) – kein PayPal */
    paymentMethods: z.array(z.enum(['card', 'sepa_debit'])).min(1),
  }),
  targeting: z.object({
    acquisition: acquisitionPolicySchema.default(ACQUISITION_POLICY),
    cities: z.array(z.string()).min(1),
    /**
     * Amtlicher Gemeindeschlüssel (Präfix) als Eindeutigkeitsfilter für die OSM-Suche. `agsPrefix` gilt für alle
     * Städte (z. B. „05“ = NRW, leer = ganz Deutschland), `cityAgs` je Stadt für doppelte Namen (Hagen, Hamm …).
     * Ohne Schlüssel werden nur deutsche Gemeinden gesucht (Gebiete mit amtlichem Gemeindeschlüssel).
     */
    agsPrefix: z
      .string()
      .regex(/^\d{0,8}$/)
      .default(''),
    cityAgs: z.record(z.string(), z.string().regex(/^\d{2,8}$/)).default({}),
    branches: z.array(branchSchema).min(1),
    /** Bekannte Ketten-/Franchise-Namen (Teilstring, case-insensitive) */
    chainNames: z.array(z.string()),
    /** Ab wie vielen gleichnamigen Treffern in verschiedenen Städten gilt ein Name als Kette */
    chainMinCities: z.number().int().min(2),
    /** Max. Seiten (à 20 Treffer) pro Places-Suchanfrage (max. 3 = 60 Treffer) */
    maxPagesPerQuery: z.number().int().min(1).max(3),
  }),
  filters: z.object({
    minRating: z.number().min(0).max(5),
    minRatingCount: z.number().int().min(0),
    recontactMonths: z.number().int().min(0),
    requireOperational: z.boolean(),
    /** Leads ohne Bewertungsdaten ablehnen (nur sinnvoll mit zulässiger Bewertungsquelle) */
    requireRatingSignal: z.boolean(),
    socialDomains: z.array(z.string()),
    /**
     * Mindestwert der automatischen Vorauswahl (leads/prescreen.ts, 0–100). Darunter wird ein sonst geeigneter
     * Betrieb mit „score_too_low“ aussortiert; 0 schaltet die Grenze ab. Spätere Suchen bewerten neu.
     */
    minLeadScore: z.number().int().min(0).max(100).default(70),
  }),
  leadSource: z.object({
    /**
     * osm: OpenStreetMap (Standard, ODbL)
     * osm_google_signal: OSM-Kandidaten + Google-Bewertung nur flüchtig zur Qualifizierung (nur place_id gespeichert)
     * google_text_search: Google Places als Primärquelle – nur mit schriftlicher Genehmigung (siehe docs/compliance-google.md)
     */
    mode: z.enum(['osm', 'osm_google_signal', 'google_text_search']),
    /** Bestätigung, dass der Signal-Modus rechtlich geprüft wurde (Name, Datum) */
    googleSignalAcknowledgement: z.string(),
    /** Nachweis einer Genehmigung von Google für die Speicherung (z. B. Vertragsnummer) */
    googleTextSearchApproval: z.string(),
  }),
  budget: z.object({
    weeklyBudgetCents: z.number().int().min(0),
    firstBatchSize: z.number().int().min(1),
    /** Anteil des Wochenbudgets je Segment (vom Optimizer oder manuell), Summe ≈ 1 */
    segmentShares: z.record(z.string(), z.number().min(0).max(1)),
    /** Max. Kosten für Places-API pro Woche */
    weeklyPlacesBudgetCents: z.number().int().min(0),
    /** Max. Kosten für LLM pro Woche */
    weeklyLlmBudgetCents: z.number().int().min(0),
  }),
  costs: z.object({
    /** Fallback-Schätzung pro Brief (Cent), wenn der Anbieter keinen Preis liefert */
    letterEstimateCents: z.number().int().min(0),
    /** Umrechnungskurs USD → EUR für Anbieter, die in USD abrechnen */
    usdToEur: z.number().positive(),
    /** Places Text Search (Enterprise-Felder) je 1000 Anfragen in US-Cent */
    placesTextSearchPer1000UsdCents: z.number().int().min(0),
    /** Claude-Websuche (KI-Prüfung der Betriebe), Stand docs/integrations.md */
    webSearchPer1000UsdCents: z.number().int().min(0).default(1000),
    /** Sprachausgabe (Schätzung: ca. 1,5 US-Cent je Minute ≈ 2 US-Cent je 1.000 Zeichen) */
    ttsPer1000CharsUsdCents: z.number().min(0).default(2),
    /** LLM-Preise je Million Tokens in US-Cent */
    llm: z.record(
      z.string(),
      z.object({
        inputPerMTokCents: z.number(),
        outputPerMTokCents: z.number(),
        cacheReadPerMTokCents: z.number(),
        cacheWritePerMTokCents: z.number(),
        /** Teurerer Tarif ab dieser Prompt-Länge (Haiku 5.5: über 100K Tokens alle Sätze × 5) */
        longContextAboveTokens: z.number().int().positive().optional(),
        longContextMultiplier: z.number().min(1).optional(),
      }),
    ),
    domainPerYearCents: z.number().int().min(0),
  }),
  timing: z.object({
    demoExpiryDays: z.number().int().min(1),
    followupAfterDays: z.number().int().min(1),
    leadRetentionMonths: z.number().int().min(1),
    invoiceRetentionYears: z.number().int().min(1),
    /** Support-Nachrichten ohne Kundenbezug */
    supportRetentionMonths: z.number().int().min(1),
    /** Abgebrochene/unbezahlte Bestellungen (Checkout-Daten von Nicht-Käufern) */
    unpaidOrderRetentionMonths: z.number().int().min(1),
    renewalReminderDays: z.number().int().min(1),
    /** Follow-up 2: Demo-Laufzeit wird um so viele Tage verlängert („nur noch 7 Tage online“) */
    followupExtendDays: z.number().int().min(1).max(30),
    /** Follow-up 3 (heißer Lead): so viele Tage nach Scan/Klick ohne Kauf */
    hotLeadAfterDays: z.number().int().min(1),
    /** Heißer Lead ab so vielen Demo-Aufrufen (alternativ: CTA-Klick) */
    hotLeadMinViews: z.number().int().min(1),
    /** Ohne Zustellbestätigung gilt ein Brief nach X Tagen als zugestellt */
    assumeDeliveredAfterDays: z.number().int().min(1),
    /** Places-Inhalte (außer place_id) werden nach X Tagen neu geladen oder gelöscht */
    placesCacheDays: z.number().int().min(1).max(30),
  }),
  review: z.object({
    letterQualityMinimum: z.number().int().min(60).max(100).default(80),
    qualityMinimum: z.number().int().min(60).max(100).default(80),
    manualReviewFirstN: z.number().int().min(0),
    sampleRatePercent: z.number().min(0).max(100),
    /** Lighthouse in der Demo-QA (≈ 8 s je Demo) */
    qaLighthouse: z.boolean(),
    /** KI-Prüfung der Texte in der Demo-QA */
    qaLlm: z.boolean(),
    /** Brief 3 („Wir haben Ihre Website verbessert“): die ersten N Überarbeitungen und Briefe gibt der Betreiber frei */
    letter3ManualFirstN: z.number().int().min(0),
  }),
  onboarding: z.object({
    includedChangeRounds: z.number().int().min(0),
  }),
  /** Anmeldung am Admin-Dashboard (Betreiberwunsch 01.12.2026). */
  adminAuth: z
    .object({
      /**
       * Anmeldung nur mit dem Code aus der Authenticator-App, ohne Passwort. Da es nur einen Admin gibt, genügt
       * der TOTP-Code (Besitz des Geräts); Rate-Limit bleibt. Standard aus (Passwort + Code).
       */
      totpOnly: z.boolean().default(false),
      /** Angemeldet bleiben für so viele Tage (Standard 0,5 = 12 Stunden). */
      sessionDays: z.number().min(0.5).max(90).default(0.5),
    })
    .default({ totpOnly: false, sessionDays: 0.5 }),
  letter: z.object({
    color: z.boolean(),
    /** Pingen delivery_product: z. B. cheap | fast | bulk | premium | registered */
    deliveryProduct: z.string(),
    /** Seite 2 mit Screenshots */
    includeScreenshotPage: z.boolean(),
    /** Position des Anschriftenfelds: left (DIN 5008 / DE) oder right (CH) */
    addressPosition: z.enum(['left', 'right']),
    /** Max. Sendungen pro Lead (Erstbrief + bis zu zwei Folgebriefe) */
    maxLettersPerLead: z.number().int().min(1).max(3),
    /** Wahrheits-Check (B5.4): zusätzliche Sperrmuster (Regex, ohne Groß-/Kleinschreibung) */
    truthCheckBlocklist: z.array(z.string()).default([]),
    /** Höchstens so viele Statistiken pro Brief (B4: 2) */
    maxStatistics: z.number().int().min(0).max(2).default(2),
    /** Statistik-Fassung „Kunden, die Sie gerade verlieren könnten“ (mit Beleg und Fußnote). Standard aus: Vorlage 3 */
    lossStatistic: z.boolean().default(false),
    /**
     * Briefdesign für Erstbriefe im V4-Angebot (16.11.2026): „standard-4“ = Betreff neben der Anschrift, Bildbühne mit
     * Laptop und Handy, drei Schritte, feste geprüfte Texte ohne KI-Formulierung; „standard-3“ = bisherige Vorlage.
     * 16.11.2026: „standard-5“ = Entwurf Version 8 (Name zuerst, Grund als Einstieg, dunkle Bühne, Kalenderblatt).
     */
    design: z.enum(['standard-3', 'standard-4', 'standard-5']).default('standard-5'),
    /** Test-Empfänger für den allerersten echten Brief */
    testRecipient: z.object({
      name: z.string(),
      street: z.string(),
      houseNumber: z.string(),
      postalCode: z.string(),
      city: z.string(),
    }),
  }),
  /** Assistent in der Verwaltung: ohne KI nur Befehlsmodus; mit KI über den Anthropic-Schlüssel (Kosten im Ledger) */
  assistant: z
    .object({
      useAi: z.boolean(),
      /** Name für die Begrüßung durch Jarvis („Sers …“); leer = ohne Namen */
      operatorName: z.string().max(40).default(''),
      /** Jarvis antwortet mit Stimme */
      voice: z.boolean().default(true),
      /** Stimme der OpenAI-Sprachausgabe (z. B. cedar, onyx, ash, echo) */
      ttsVoice: z.string().max(20).default('cedar'),
    })
    .default({ useAi: false, operatorName: '', voice: true, ttsVoice: 'cedar' }),
  /** KI-Prüfung gefundener Betriebe: Claude sucht selbst im Netz (statt Schnellprüfung von Hand) */
  research: z
    .object({
      autoAi: z.boolean(),
      /** Höchstens so viele Betriebe je Pipeline-Takt (alle 5 Minuten) */
      perTick: z.number().int().min(1).max(20),
      /** Höchstens so viele Websuchen je Betrieb */
      maxSearches: z.number().int().min(1).max(15),
      /**
       * Sparmodus (Betreiber 06.11.2026, knappes KI-Guthaben): KI-Prüfung und Demo-Bau nur für die besten Betriebe –
       * „social_only“ oder ab `bestMinScore` Punkten. Fehlt der Wert, ist der Sparmodus an.
       */
      bestOnly: z.boolean().optional(),
      bestMinScore: z.number().int().min(0).max(100).optional(),
    })
    .default({ autoAi: false, perTick: 3, maxSearches: 8 }),
  switches: z.object({
    dryRun: z.boolean(),
    autoSend: z.boolean(),
    autoApproveDemos: z.boolean(),
    autoReply: z.boolean(),
    followupEnabled: z.boolean(),
    autoOptimize: z.boolean(),
    useRatingInLetter: z.boolean(),
    /** Not-Aus: stoppt sofort alle Jobs mit Kostenfolge */
    killSwitch: z.boolean(),
    /** Echte Briefe an Leads freigegeben (erst nach erfolgreichem Testbrief) */
    realLettersUnlocked: z.boolean(),
    /** Domains nach Vorschau-Freigabe ohne weitere Admin-Freigabe registrieren */
    autoRegisterDomains: z.boolean(),
    /** Versand pausiert (Sicherheitsnetz „unzustellbar“, B6.7) – Briefe bleiben freigegeben liegen */
    sendingPaused: z.boolean().default(false),
  }),
  support: z.object({
    autoReplyClasses: z.array(z.enum(SUPPORT_CLASSES)),
  }),
  optimizer: z.object({
    /** Exploration (B6.4: mindestens 20 %, kleinere Werte werden auf 20 % angehoben) */
    explorationShare: z.number().min(0).max(1),
    /** Fester Anteil der Kontrollvariante je Branche (B6.3: mindestens 15 %) */
    controlShare: z.number().min(0).max(0.5).default(0.15),
    /** Kontrollvariante je Branche (Variant-ID); ohne Eintrag die neutrale Variante ohne Statistik */
    controlVariants: z.record(z.string(), z.string()).default({}),
    minLettersForSignal: z.number().int().min(0),
    samples: z.number().int().min(100),
  }),
  /** Lern-Agent (L6): Versprechen, die Vorschläge nicht enthalten dürfen (Funktionen, die es nicht gibt; Regex) */
  learning: z
    .object({ unsupportedPromises: z.array(z.string()) })
    .default({ unsupportedPromises: [...DEFAULT_UNSUPPORTED_PROMISES] }),
  legal: z.object({
    /** Markdown-Texte, vom Betreiber geliefert. Leer = Platzhalterseite. */
    impressumMarkdown: z.string(),
    privacyMarkdown: z.string(),
    termsMarkdown: z.string(),
    termsVersion: z.string(),
  }),
});

export type AppConfig = z.infer<typeof appConfigSchema>;

export const DEFAULT_BRANCHES: BranchConfig[] = [
  {
    key: 'nagelstudio',
    group: 'beauty',
    label: 'Nagelstudio',
    queries: ['Nagelstudio'],
    osmTags: [{ key: 'shop', value: 'beauty', extra: { beauty: 'nails' } }],
    googleTypes: ['nail_salon', 'beauty_salon'],
    weight: 1,
    active: true,
  },
  {
    key: 'kosmetikstudio',
    group: 'beauty',
    label: 'Kosmetikstudio',
    queries: ['Kosmetikstudio'],
    osmTags: [
      { key: 'shop', value: 'beauty', extra: { beauty: 'cosmetics' } },
      {
        key: 'shop',
        value: 'beauty',
        exclude: { beauty: 'nails|tanning|hair|hair_removal|waxing|massage|tattoo|piercing|lashes|brows|spa' },
      },
    ],
    googleTypes: ['beauty_salon', 'skin_care_clinic', 'spa'],
    weight: 1,
    active: true,
  },
  {
    key: 'maler',
    group: 'handwerk',
    label: 'Malerbetrieb',
    queries: ['Malerbetrieb'],
    osmTags: [{ key: 'craft', value: 'painter' }],
    googleTypes: ['painter', 'general_contractor'],
    weight: 1.1,
    active: true,
  },
  {
    key: 'elektriker',
    group: 'handwerk',
    label: 'Elektriker',
    queries: ['Elektriker'],
    osmTags: [{ key: 'craft', value: 'electrician' }],
    googleTypes: ['electrician'],
    weight: 1.1,
    active: true,
  },
  // Gastronomie (erste Charge, B10) – Einzelhandel und Kurse zunächst inaktiv
  {
    key: 'restaurant',
    group: 'gastronomie',
    industry: 'gastronomie',
    label: 'Restaurant',
    queries: ['Restaurant'],
    osmTags: [{ key: 'amenity', value: 'restaurant' }],
    googleTypes: ['restaurant'],
    weight: 1,
    active: true,
  },
  {
    key: 'cafe',
    group: 'gastronomie',
    industry: 'gastronomie',
    label: 'Café',
    queries: ['Café'],
    osmTags: [{ key: 'amenity', value: 'cafe' }],
    googleTypes: ['cafe', 'coffee_shop'],
    weight: 1,
    active: true,
  },
  {
    key: 'blumenladen',
    group: 'einzelhandel',
    industry: 'einzelhandel',
    label: 'Blumenladen',
    queries: ['Blumenladen'],
    osmTags: [{ key: 'shop', value: 'florist' }],
    googleTypes: ['florist'],
    weight: 1,
    active: false,
  },
  {
    key: 'modegeschaeft',
    group: 'einzelhandel',
    industry: 'einzelhandel',
    label: 'Modegeschäft',
    queries: ['Boutique', 'Modegeschäft'],
    osmTags: [{ key: 'shop', value: 'clothes' }],
    googleTypes: ['clothing_store'],
    weight: 1,
    active: false,
  },
  {
    key: 'yogastudio',
    group: 'kurse',
    industry: 'kurse_training',
    label: 'Yogastudio',
    queries: ['Yogastudio'],
    osmTags: [{ key: 'sport', value: 'yoga' }],
    googleTypes: ['yoga_studio'],
    weight: 1,
    active: false,
  },
  {
    key: 'tanzschule',
    group: 'kurse',
    industry: 'kurse_training',
    label: 'Tanzschule',
    queries: ['Tanzschule'],
    osmTags: [
      { key: 'amenity', value: 'dancing_school' },
      { key: 'leisure', value: 'dance' },
    ],
    googleTypes: ['dance_school'],
    weight: 1,
    active: false,
  },
  {
    key: 'friseur',
    group: 'beauty',
    label: 'Friseursalon',
    queries: ['Friseursalon'],
    osmTags: [{ key: 'shop', value: 'hairdresser' }],
    googleTypes: [],
    weight: 1,
    active: false,
  },
  {
    key: 'gartenbau',
    group: 'handwerk',
    label: 'Garten- und Landschaftsbau',
    queries: ['Gartenbau'],
    osmTags: [{ key: 'craft', value: 'gardener' }],
    googleTypes: [],
    weight: 1,
    active: false,
  },
  {
    key: 'reinigung',
    group: 'handwerk',
    label: 'Reinigungsunternehmen',
    queries: ['Gebäudereinigung'],
    osmTags: [{ key: 'craft', value: 'cleaning' }],
    googleTypes: [],
    weight: 1,
    active: false,
  },
  {
    key: 'sanitaer',
    group: 'handwerk',
    label: 'Sanitärbetrieb',
    queries: ['Sanitärbetrieb'],
    osmTags: [{ key: 'craft', value: 'plumber' }],
    googleTypes: [],
    weight: 1,
    active: false,
  },
  ...(
    [
      ['fliesenleger', 'Fliesenleger', 'tiler', ['Fliesenleger', 'Fliesenarbeiten']],
      ['bodenleger', 'Bodenleger', 'floorer', ['Bodenleger', 'Bodenverlegung']],
      ['parkettleger', 'Parkettleger', 'parquet_layer', ['Parkettleger']],
      ['entruempelung', 'Entrümpelungsunternehmen', 'clearance', ['Entrümpelung', 'Haushaltsauflösung']],
      // Weitere Handwerksbranchen (28.10.2026): in Dortmund liefert OSM für die Kampagnen-Kernbranchen nur
      // eine Handvoll adressierbarer Betriebe ohne Website (docs/entscheidungen.md)
      ['tischler', 'Tischlerei', 'joiner|cabinet_maker', ['Tischlerei', 'Schreinerei']],
      ['zimmerer', 'Zimmerei', 'carpenter', ['Zimmerei']],
      ['dachdecker', 'Dachdeckerbetrieb', 'roofer', ['Dachdecker']],
      ['heizung', 'Heizungs- und Klimatechnik', 'hvac', ['Heizungsbau', 'Klimatechnik']],
      ['glaser', 'Glaserei', 'glaziery', ['Glaserei']],
      // Weitere zahlungsstarke Gewerke (06.11.2026, Betreiber: „mehr Elektriker, Dachdecker und so“)
      ['metallbau', 'Metallbau und Schlosserei', 'metal_construction', ['Metallbau', 'Schlosserei']],
      ['maurer', 'Bauunternehmen und Maurer', 'builder', ['Bauunternehmen', 'Maurerbetrieb']],
      ['stuckateur', 'Stuckateur und Putz', 'plasterer', ['Stuckateur', 'Verputzer']],
    ] as const
  ).map(([key, label, craft, queries]) => ({
    key,
    label,
    group: 'handwerk' as const,
    industry: 'handwerk' as const,
    queries: [...queries],
    osmTags: craft.split('|').map((value) => ({ key: 'craft', value })),
    googleTypes: [],
    weight: 1,
    active: false,
  })),
];

export const DEFAULT_CONFIG: AppConfig = {
  offers: { activeVersion: 'v4', komplettEnabled: false },
  sender: {
    name: 'Vorname Nachname',
    company: 'Website-Brief (Platzhalter)',
    street: 'Musterstraße 1',
    postalCode: '44135',
    city: 'Dortmund',
    email: 'hallo@example.com',
    phone: '0231 000000',
    website: 'example.com',
    taxNumber: '000/000/00000',
    vatId: '',
    bankIban: '',
    bankBic: '',
    bankName: '',
    whatsappNumber: '',
    photoUrl: '',
    activityEmail: '',
    intro: '',
  },
  pricing: {
    packageCents: 59000,
    packageName: 'Website-Paket',
    hostingMonthsIncluded: 12,
    subscriptionEnabled: true,
    subscriptionCents: 1900,
    subscriptionName: 'Hosting & Pflege',
    subscriptionStartMonth: 13,
    monthlyEnabled: true,
    monthlyCents: 4900,
    monthlyName: 'Website-Paket monatlich',
    minTermMonths: 12,
    currency: 'eur',
    packageDescription:
      'Ihre Website auf Basis des Entwurfs, eigene Domain auf Ihren Namen, Hosting mit SSL für 12 Monate ab Veröffentlichung, bis zu 2 Änderungsrunden vor dem Start.',
  },
  guarantee: {
    enabled: false,
    days: 14,
    latestStartDays: 14,
  },
  dunning: {
    secondReminderAfterDays: 7,
    maintenanceAfterDays: 7,
    claimDueDays: 14,
  },
  metrics: { expectedFollowMonths: 12, expectedChurnRate: 0.5, engagementBeacon: false },
  leadScoring: { goodMin: 75, reviewMin: 40 },
  segments: {
    newMinRatings: 3,
    newMaxRatings: 20,
    newWindowDays: 90,
    scoreBonus: { neu: 6, social_only: 3, etabliert: 0 },
    weeklyLeadFinder: true,
  },
  tax: {
    operatorConfirmed: false,
    kleinunternehmer: true,
    vatRatePercent: 19,
    pricesAreGross: false,
    invoicePrefix: 'RE',
    kleinunternehmerNote: 'Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.',
  },
  targeting: {
    acquisition: ACQUISITION_POLICY,
    // Städte aller Bundesländer; je Stadt die Karte ihres Landes (src/providers/lead-source/regions.ts)
    cities: [
      'Dortmund',
      'Köln',
      'Düsseldorf',
      'Essen',
      'Duisburg',
      'Bochum',
      'Wuppertal',
      'Bielefeld',
      'Bonn',
      'Münster',
      'Gelsenkirchen',
      'Mönchengladbach',
      'Aachen',
      'Krefeld',
      'Oberhausen',
      'Hagen',
      'Hamm',
      'Herne',
      'Solingen',
      'Leverkusen',
      'Paderborn',
      'Recklinghausen',
      'München',
      'Nürnberg',
      'Augsburg',
      'Regensburg',
      'Würzburg',
      'Ingolstadt',
      'Fürth',
      'Erlangen',
      'Stuttgart',
      'Mannheim',
      'Karlsruhe',
      'Freiburg im Breisgau',
      'Heidelberg',
      'Ulm',
      'Heilbronn',
      'Pforzheim',
      'Hannover',
      'Braunschweig',
      'Oldenburg',
      'Osnabrück',
      'Wolfsburg',
      'Göttingen',
      'Salzgitter',
      'Frankfurt am Main',
      'Wiesbaden',
      'Kassel',
      'Darmstadt',
      'Offenbach am Main',
      'Mainz',
      'Ludwigshafen am Rhein',
      'Koblenz',
      'Trier',
      'Kaiserslautern',
      'Leipzig',
      'Dresden',
      'Chemnitz',
      'Halle (Saale)',
      'Magdeburg',
      'Erfurt',
      'Jena',
      'Gera',
      'Potsdam',
      'Cottbus',
      'Berlin',
      'Hamburg',
      'Bremen',
      'Bremerhaven',
      'Kiel',
      'Lübeck',
      'Flensburg',
      'Rostock',
      'Schwerin',
      'Saarbrücken',
    ],
    agsPrefix: '',
    cityAgs: {},
    branches: DEFAULT_BRANCHES.map((branch) => ({
      ...branch,
      active: [...ACQUISITION_POLICY.primary, ...ACQUISITION_POLICY.secondary, ...ACQUISITION_POLICY.tertiary].includes(
        branch.key,
      ),
    })),
    chainNames: [
      'Douglas',
      'Yves Rocher',
      'Klier',
      'Essanelle',
      'Hairkiller',
      'Wax in the City',
      'Senzera',
      'OBI',
      'Bauhaus',
      'Hornbach',
      'toom',
      'hagebau',
      'E.ON',
      'Engie',
      'Stadtwerke',
      'DEW21',
      'Westnetz',
    ],
    chainMinCities: 3,
    maxPagesPerQuery: 3,
  },
  filters: {
    minRating: 4.5,
    minRatingCount: 30,
    recontactMonths: 12,
    requireOperational: true,
    requireRatingSignal: false,
    minLeadScore: 70,
    socialDomains: [
      'instagram.com',
      'facebook.com',
      'fb.com',
      'fb.me',
      'tiktok.com',
      'linktr.ee',
      'linktree.com',
      'youtube.com',
      'wa.me',
      'whatsapp.com',
      'treatwell.de',
      'booksy.com',
      'planity.com',
      'shore.com',
      'my.setmore.com',
      'calendly.com',
      'google.com',
      'business.site',
      'g.page',
      'maps.app.goo.gl',
      'goo.gl',
      'linkedin.com',
      'xing.com',
      'pinterest.com',
      'myhammer.de',
      'gelbeseiten.de',
      'dasoertliche.de',
      'meinestadt.de',
      'yelp.de',
    ],
  },
  leadSource: {
    mode: 'osm',
    googleSignalAcknowledgement: '',
    googleTextSearchApproval: '',
  },
  budget: {
    weeklyBudgetCents: 6000,
    firstBatchSize: 40,
    segmentShares: {},
    weeklyPlacesBudgetCents: 2000,
    weeklyLlmBudgetCents: 3000,
  },
  costs: {
    letterEstimateCents: 150,
    usdToEur: 0.9,
    // Places API (New) Text Search Enterprise (Stand siehe docs/integrations.md)
    placesTextSearchPer1000UsdCents: 3500,
    webSearchPer1000UsdCents: 1000,
    ttsPer1000CharsUsdCents: 2,
    llm: {
      // Preise in US-Cent je 1 Mio. Tokens (Stand 2026-10, siehe docs/integrations.md)
      'claude-opus-5-5': {
        inputPerMTokCents: 400,
        outputPerMTokCents: 2000,
        cacheReadPerMTokCents: 20,
        cacheWritePerMTokCents: 500,
      },
      'claude-haiku-5-5': {
        inputPerMTokCents: 10,
        outputPerMTokCents: 50,
        cacheReadPerMTokCents: 1,
        cacheWritePerMTokCents: 12.5,
        // Prompts über 100K Tokens: 0,50 $ / 2,50 $ je MTok (Stand 2026-11)
        longContextAboveTokens: 100_000,
        longContextMultiplier: 5,
      },
      'claude-sonnet-5-5': {
        inputPerMTokCents: 200,
        outputPerMTokCents: 1000,
        cacheReadPerMTokCents: 20,
        cacheWritePerMTokCents: 250,
      },
      'claude-opus-4-8': {
        inputPerMTokCents: 500,
        outputPerMTokCents: 2500,
        cacheReadPerMTokCents: 50,
        cacheWritePerMTokCents: 625,
      },
    },
    domainPerYearCents: 600,
  },
  timing: {
    demoExpiryDays: 30,
    followupAfterDays: 12,
    leadRetentionMonths: 6,
    invoiceRetentionYears: 10,
    supportRetentionMonths: 12,
    unpaidOrderRetentionMonths: 6,
    renewalReminderDays: 30,
    followupExtendDays: 7,
    hotLeadAfterDays: 7,
    hotLeadMinViews: 2,
    assumeDeliveredAfterDays: 4,
    placesCacheDays: 30,
  },
  review: {
    letterQualityMinimum: 80,
    qualityMinimum: 80,
    manualReviewFirstN: 30,
    sampleRatePercent: 10,
    qaLighthouse: true,
    qaLlm: true,
    letter3ManualFirstN: 20,
  },
  checkout: {
    sessionMinutes: 60,
    allowedTlds: ['de'],
    maxDomainPriceCents: 1500,
    paymentMethods: ['card'],
  },
  onboarding: {
    includedChangeRounds: 2,
  },
  adminAuth: {
    totpOnly: false,
    sessionDays: 0.5,
  },
  letter: {
    color: true,
    deliveryProduct: 'cheap',
    includeScreenshotPage: false,
    addressPosition: 'left',
    maxLettersPerLead: 3,
    truthCheckBlocklist: [],
    maxStatistics: 2,
    lossStatistic: false,
    design: 'standard-5',
    testRecipient: {
      name: '',
      street: '',
      houseNumber: '',
      postalCode: '',
      city: '',
    },
  },
  assistant: { useAi: false, operatorName: '', voice: true, ttsVoice: 'cedar' },
  research: { autoAi: false, perTick: 3, maxSearches: 8 },
  switches: {
    dryRun: true,
    autoSend: false,
    autoApproveDemos: false,
    autoReply: false,
    followupEnabled: false,
    autoOptimize: false,
    useRatingInLetter: false,
    killSwitch: false,
    realLettersUnlocked: false,
    autoRegisterDomains: false,
    sendingPaused: false,
  },
  support: {
    autoReplyClasses: [],
  },
  optimizer: {
    explorationShare: 0.2,
    controlShare: 0.15,
    controlVariants: {},
    minLettersForSignal: 10,
    samples: 4000,
  },
  learning: { unsupportedPromises: [...DEFAULT_UNSUPPORTED_PROMISES] },
  legal: {
    impressumMarkdown: '',
    privacyMarkdown: '',
    termsMarkdown: '',
    termsVersion: 'entwurf-1',
  },
};

type DeepPartial<T> = T extends (infer U)[] ? U[] : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;
export type AppConfigPatch = DeepPartial<AppConfig>;

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/** Tiefes Zusammenführen: Arrays werden ersetzt, Objekte rekursiv gemischt. */
export function deepMerge<T>(base: T, patch: unknown): T {
  if (!isPlainObject(base) || !isPlainObject(patch)) {
    return (patch === undefined ? base : (patch as T)) as T;
  }
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(patch)) {
    if (v === undefined) continue;
    const cur = (base as Record<string, unknown>)[k];
    out[k] = isPlainObject(cur) && isPlainObject(v) ? deepMerge(cur, v) : v;
  }
  return out as T;
}
