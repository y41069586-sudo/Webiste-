import {
  letterBranchBenefit,
  previewInvitationCopy,
  personalizedLetterCopy,
  reviewedLetterDetails,
  type VerifiedLetterContext,
} from './personalization';
import { DEFAULT_BLOCKLIST } from './truth-check';
import { V4_PRICES } from '../services/offers-v4';
import { applyStandard4, letterPriceText, letterPrices } from './standard4';
import { invitationContextHash, type WrittenInvitation } from './writer';
import { v4PriceText } from '../services/offers-v4';
import type { LetterData } from '@wbm/templates/letter-types';
import type { AppConfig } from '../config/settings';
import { priceTaxSuffix } from '../invoices/build';
import { formatEuroShort } from '../util/time';
import type { LetterVariantContent } from './variants';

export interface RecipientInput {
  businessName: string;
  street: string;
  houseNumber: string;
  postalCode: string;
  city: string;
}

const MAX_LINE = 45;

function wrap(text: string, max: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= max) cur += ' ' + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  if (lines.some((l) => l.length > max))
    throw new Error('Anschrift enthält ein zu langes Wort; manuelle Formatierung erforderlich.');
  return lines;
}

/**
 * Anschrift nach DIN 5008 / Deutsche Post: „An das Team von {Firmenname}“, darunter
 * Straße Hausnummer und „PLZ Ort“ (letzte Zeile, ohne Land), keine Leerzeilen, max. 5 Zeilen.
 */
export function recipientLines(r: RecipientInput): string[] {
  const name = r.businessName.trim();
  if (!name) throw new Error('Firmenname fehlt; Anschrift prüfen.');
  const head = `An das Team von ${name}`;
  const wrapped = wrap(name, MAX_LINE);
  const nameLines = head.length <= 40 ? [head] : wrapped.length <= 2 ? ['An das Team von', ...wrapped] : wrapped;
  const street = `${r.street.trim()} ${r.houseNumber.trim()}`;
  const city = `${r.postalCode.trim()} ${r.city.trim()}`;
  if (nameLines.length > 3 || street.length > MAX_LINE || city.length > MAX_LINE)
    throw new Error('Anschrift passt nicht vollständig ins Adressfenster; manuelle Prüfung erforderlich.');
  return [...nameLines, street, city];
}

export function fillPlaceholders(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? vars[k]! : m));
}

const LOWER_START = /^(Bei|Wer|Wir|Ich|Vor|Deshalb|Mit|Seit|So|Gern|Gerne|Heute|Kürzlich|Als|Da|Damit|Weil)\b/;

/** Nach der Anrede mit Komma beginnt der Text klein (außer Höflichkeitsform/Substantiv). */
export function lowerFirstWord(text: string): string {
  return text.replace(LOWER_START, (w) => w.charAt(0).toLowerCase() + w.slice(1));
}

export interface ComposeInput {
  variant: LetterVariantContent;
  cfg: AppConfig;
  recipient: RecipientInput;
  /** Verified branch label only; never infer private facts or actual service promises. */
  branchLabel?: string;
  personalization?: VerifiedLetterContext;
  invitationCopy?: WrittenInvitation;
  sequence?: 1 | 2 | 3;
  testRecipient?: boolean;
  /** Brief „Kunden, die Sie gerade verlieren könnten“ (nur mit freigegebenem Beleg in claimTexts) */
  lossLetter?: boolean;
  /** Approved slot claims remain verbatim with their existing footnotes. */
  claimTexts?: string[];
  domain: string | null;
  rating: { rating: number; count: number } | null;
  compositeDataUri: string | null;
  desktopScreenshotDataUri?: string | null;
  qrDataUri: string;
  shortUrl: string;
  dateLine: string;
  privacyNotice: string;
  objectionNotice: string;
  /** Option A, z. B. „590 €“ */
  priceLabel: string;
  /** „online bis …“ (formatiertes Datum) */
  expiresLabel: string;
  screenshotPage?: LetterData['screenshotPage'];
  /** Quellenangaben der eingesetzten Claims (Slot-Varianten) */
  footnotes?: string[];
  /** Briefdesign; „standard-4“ gilt nur für den V4-Erstbrief mit Anschriftenfeld links */
  design?: 'standard-3' | 'standard-4' | 'standard-5';
  /** Vorlage 4: Telefonnummer des Betriebs, nur wenn sie im ausgelieferten Entwurf steht */
  recipientPhone?: string | null;
  /** Vorlage 4: Handy-Ansicht des Entwurfs */
  mobileDataUri?: string | null;
  /** Vorlage 4: öffentlicher Firmeneintrag ohne verlinkte Website */
  listedWithoutWebsite?: boolean;
  industry?: string | null;
}

/** Vorlage 4 greift nur beim V4-Erstbrief mit Anschrift links (DIN 5008 / easyNova). */
export function usesStandard4(i: Pick<ComposeInput, 'design' | 'cfg' | 'sequence'>): boolean {
  return (
    (i.design === 'standard-4' || i.design === 'standard-5') &&
    i.cfg.offers.activeVersion === 'v4' &&
    (i.sequence ?? 1) === 1 &&
    i.cfg.letter.addressPosition === 'left'
  );
}

/** Beide Preisoptionen in einem Satzteil – die Mindestlaufzeit steht immer direkt neben der Monatsrate. */
export function pricesPhrase(cfg: AppConfig, oneTimeLabel: string): string {
  if (cfg.offers.activeVersion === 'v4') return v4PriceText();
  const p = cfg.pricing;
  const tax = priceTaxSuffix(cfg);
  const t = tax ? ` ${tax}` : '';
  if (!p.monthlyEnabled) return `einmalig **${oneTimeLabel}**${t}`;
  return `**${oneTimeLabel} einmalig** oder **${formatEuroShort(p.monthlyCents)} pro Monat** (${p.minTermMonths} Monate Mindestlaufzeit)${tax ? `, jeweils ${tax}` : ''}`;
}

export function guaranteeSentence(cfg: AppConfig): string {
  if (!cfg.guarantee.enabled) return '';
  if (cfg.offers.activeVersion === 'v4')
    return `${cfg.guarantee.days} Tage Geld zurück für die Einrichtung ab bestätigtem Go-Live. Bedingungen: ${cfg.sender.website.replace(/\/$/, '')}/garantie.`;
  return `Gefällt sie Ihnen nach dem Kauf nicht, gibt es ${cfg.guarantee.days} Tage lang das Geld zurück.`;
}

/** Reject old promises in stored variants, without silently replacing or activating an experiment. */
function upperFirst(text: string): string {
  const t = text.trim();
  return t ? t.charAt(0).toLocaleUpperCase('de') + t.slice(1) : t;
}

export function letterTruthBlocklist(cfg: AppConfig): string[] {
  return [
    ...cfg.letter.truthCheckBlocklist,
    ...(cfg.offers.activeVersion === 'v4'
      ? [
          'fertige Website',
          'Website ist schon fertig',
          'Sie ist fertig',
          '12 Monate Mindestlaufzeit',
          // Nur die Tatsachenbehauptung über den angeschriebenen Betrieb ist gesperrt („Sie haben keine Website“).
          // Allgemeine Aussagen („findet jemand keine passende Website …“) sind zulässig (10.11.2026).
          '\\b(?:Sie|Ihr Betrieb|Ihr Unternehmen|Ihre Firma)\\b[^.!?]{0,60}\\b(?:haben|besitzen|hat|besitzt|sind|ist)\\b[^.!?]{0,40}\\b(?:keine|ohne)\\s+(?:eigene\\s+)?(?:Website|Webseite|Homepage|Internetseite)',
          '\\bIhre fehlende (?:Website|Webseite|Homepage|Internetseite)',
          'Website[^.]*haben Sie[^.]*nicht',
          'automatisch gelöscht',
          'nur noch kurz',
          'nur noch bis',
          // Beträge sind im Brief gesperrt – außer den beiden Festpreisen des Basis-Tarifs (Betreiber 20.11.2026)
          // 30.11.2026: bei offers.hidePrices gar keine Beträge im Brief
          cfg.offers.hidePrices
            ? `(?<![\\d.,])\\d[\\d.,]*\\s*(?:€|Euro\\b|EUR\\b)`
            : `(?<![\\d.,])(?!(?:${V4_PRICES.setupCents / 100}|${V4_PRICES.basisCents / 100})\\s*€)\\d[\\d.,]*\\s*(?:€|Euro\\b|EUR\\b)`,
          'Care\\+',
        ]
      : []),
  ];
}

function composeVars(i: ComposeInput): Record<string, string> {
  const hasFacts = i.personalization && reviewedLetterDetails(i.personalization).length > 0;
  const personalized = hasFacts ? personalizedLetterCopy(i.personalization!) : undefined;
  const personal =
    personalized?.intro[0] ??
    (i.variant.hook === '{branch_benefit}'
      ? 'Leistungen, Texte und Bilder sind Beispiele, bis Sie Ihre tatsächlichen Inhalte bestätigen.'
      : letterBranchBenefit(i.branchLabel ?? ''));
  return {
    personal_context: personal,
    research_opening: personalized?.researchOpening ?? 'wir haben eine Website-Idee speziell für Ihren Betrieb gestaltet.',
    absender_email: i.cfg.sender.email,
    firmenname: i.recipient.businessName,
    branch_benefit: personalized?.researchOpening ?? letterBranchBenefit(i.branchLabel ?? ''),
    ort: i.recipient.city,
    preis: i.priceLabel,
    preise: pricesPhrase(i.cfg, i.priceLabel),
    preis_monat: formatEuroShort(i.cfg.pricing.monthlyCents),
    mindestlaufzeit: String(i.cfg.pricing.minTermMonths),
    preis_pflege: formatEuroShort(i.cfg.pricing.subscriptionCents),
    garantie_satz: guaranteeSentence(i.cfg),
    ablaufdatum: i.expiresLabel,
    domain_vorschlag: i.domain ?? '',
    ablauf_tage: String(i.cfg.timing.demoExpiryDays),
    hosting_monate: String(i.cfg.pricing.hostingMonthsIncluded),
    absender_name: i.cfg.sender.name,
    rating: i.rating ? i.rating.rating.toFixed(1).replace('.', ',') : '',
    rating_count: i.rating ? String(i.rating.count) : '',
  };
}

/**
 * Ausgefüllte Platzhalter, die Ziffern enthalten dürfen (für den Wahrheits-Check): Firmenname, Domain,
 * Datum, Preise, Garantie, Absender und – nur mit USE_RATING_IN_LETTER – der Bewertungssatz.
 */
/**
 * Persönliche Absenderzeile unter dem QR-Bereich: hinterlegte Vorstellung des Betreibers (nur ohne Ziffern, damit der
 * Wahrheits-Check keine unbelegte Zahl findet) und direkte Kontaktwege.
 */
/** Hinterlegte Telefonnummer ist dieselbe wie die WhatsApp-Nummer (Ziffernvergleich, 0… ↔ 49…) */
export function whatsappMatchesPhone(cfg: AppConfig): boolean {
  const digits = (v: string) => v.replace(/\D/g, '').replace(/^00/, '').replace(/^0/, '49');
  const wa = digits(cfg.sender.whatsappNumber);
  return Boolean(wa && cfg.sender.phone.trim() && digits(cfg.sender.phone) === wa);
}

export function senderContactLine(cfg: AppConfig, opts: { withIntro?: boolean } = {}): string {
  // Nur der erste Satz der hinterlegten Vorstellung: wer schreibt – der Brief bleibt einseitig
  const intro = (cfg.sender.intro.trim().match(/^.+?[.!?](?=\s|$)/)?.[0] ?? cfg.sender.intro.trim()).trim();
  // Betreiber (06.11.2026): Kontakt nur per E-Mail – keine Telefon- oder WhatsApp-Nummer im Brief
  const email = cfg.sender.email.trim();
  return [
    opts.withIntro !== false && intro && !/\d/.test(intro) ? intro : '',
    `Fragen beantworte ich gern${email ? ` per E-Mail an ${email}` : ''}.`,
  ]
    .filter(Boolean)
    .join(' ');
}

export function placeholderValues(i: ComposeInput): string[] {
  const vars = composeVars(i);
  if (i.cfg.offers.activeVersion === 'v4')
    return [
      i.recipient.businessName,
      i.recipient.city,
      i.expiresLabel,
      i.cfg.sender.email,
      ...(usesStandard4(i) && i.recipientPhone?.trim() ? [i.recipientPhone.trim()] : []),
      ...(usesStandard4(i) && i.personalization ? [i.personalization.businessName] : []),
      // Vorlage 5 nennt die Frist ohne Jahr („bis 17. Dezember online“)
      ...(usesStandard4(i)
        ? [
            i.expiresLabel.replace(/\s+\d{4}$/, ''),
            // Beträge nur, wenn sie im Brief auch genannt werden (offers.hidePrices: kein Preis im Brief)
            ...(i.cfg.offers.hidePrices ? [] : [letterPriceText(), letterPrices().setup, letterPrices().monthly]),
          ]
        : []),
      ...(i.personalization
        ? reviewedLetterDetails(i.personalization)
            .filter((f) => f.kind !== 'website_search')
            .map((f) => f.text)
        : []),
    ];
  const keys = [
    'firmenname',
    'domain_vorschlag',
    'ablaufdatum',
    'preise',
    'garantie_satz',
    'absender_name',
    'personal_context',
    'research_opening',
  ];
  const out = keys.map((k) => vars[k]!).filter(Boolean);
  if (i.rating && i.variant.ratingSentence) out.push(fillPlaceholders(i.variant.ratingSentence, vars));
  return out;
}

export function composeLetter(i: ComposeInput): LetterData {
  const vars = composeVars(i);
  const v = i.variant;
  let first = [i.rating && v.ratingSentence ? fillPlaceholders(v.ratingSentence, vars) : '', fillPlaceholders(v.hook, vars)]
    .filter(Boolean)
    .join(' ');
  // Retain stored variants; personalize only the exact previous V4 default opening when evidence exists.
  if (
    i.cfg.offers.activeVersion === 'v4' &&
    v.hook === 'für Ihren Betrieb habe ich diese unverbindliche Website-Vorschau vorbereitet.' &&
    i.personalization &&
    reviewedLetterDetails(i.personalization).length > 0
  ) {
    const research = personalizedLetterCopy(i.personalization).researchOpening;
    if (research) first = research;
  }
  const intro = [lowerFirstWord(first), ...v.intro.map((p) => fillPlaceholders(p, vars))].filter(Boolean);
  const data: LetterData = {
    sender: {
      name: i.cfg.sender.name,
      company: i.cfg.sender.company,
      street: i.cfg.sender.street,
      postalCode: i.cfg.sender.postalCode,
      city: i.cfg.sender.city,
      email: i.cfg.sender.email,
      phone: '',
      ...(whatsappMatchesPhone(i.cfg) ? { phoneLabel: 'WhatsApp' } : {}),
      website: i.cfg.sender.website,
    },
    recipientLines: recipientLines(i.recipient),
    dateLine: i.dateLine,
    subject: fillPlaceholders(v.subject, vars),
    greeting: fillPlaceholders(v.greeting, vars),
    intro,
    compositeDataUri: i.compositeDataUri,
    desktopScreenshotDataUri: i.desktopScreenshotDataUri,
    qrDataUri: i.qrDataUri,
    qrCaption: fillPlaceholders(v.qrCaption, vars),
    shortUrl: i.shortUrl,
    offer: fillPlaceholders(i.domain ? v.offerWithDomain : v.offerWithoutDomain, vars).trim(),
    noAction: fillPlaceholders(v.noAction, vars),
    closing: v.closing,
    signatureName: i.cfg.sender.name,
    privacyNotice: i.privacyNotice,
    objectionNotice: i.objectionNotice,
    footnotes: i.footnotes?.length ? i.footnotes : undefined,
    addressPosition: i.cfg.letter.addressPosition,
    screenshotPage: i.screenshotPage ?? null,
  };
  if (i.cfg.offers.activeVersion === 'v4') {
    const context: VerifiedLetterContext = i.personalization ?? {
      businessName: i.recipient.businessName,
      city: i.recipient.city,
      branchLabel: i.branchLabel ?? 'Betrieb',
      details: [],
    };
    if (
      (!i.testRecipient && (context.businessName !== i.recipient.businessName || context.city !== i.recipient.city)) ||
      (i.branchLabel && context.branchLabel !== i.branchLabel)
    )
      throw Error('Personalisierung gehört nicht zum adressierten Betrieb.');
    if (i.invitationCopy && i.invitationCopy.contextHash !== invitationContextHash(context, i.sequence ?? 1))
      throw Error('Brieftext gehört nicht zum aktuellen Faktenpaket oder zur Versandfolge.');
    const copy =
      i.invitationCopy?.copy ??
      previewInvitationCopy(context, i.sequence ?? 1, /Leistungen auf einen Blick/.test(v.subject) ? 'B' : 'A', {
        loss: i.lossLetter === true,
      });
    // Never launder an unsafe stored arm through the new composer. Its offending text stays blockable.
    const original = [v.subject, v.hook, ...v.intro, v.offerWithDomain, v.offerWithoutDomain, v.noAction].join(' ');
    const unsafe =
      DEFAULT_BLOCKLIST.some((rule) => rule.pattern.test(original)) ||
      letterTruthBlocklist(i.cfg).some((pattern) => new RegExp(pattern, 'i').test(original));
    if (!unsafe) {
      data.subject = copy.subject;
      // Verlustbrief: Aufhänger und Recherche, direkt danach der Beleg, dann die Brücke zum Entwurf
      data.intro = copy.loss
        ? [
            lowerFirstWord(copy.opening),
            // Beleg und Brücke in einem Absatz: „… Handwerksbetriebs.¹ Deshalb habe ich …“
            [...(i.claimTexts ?? []), copy.intro[0] ?? ''].join(' ').trim(),
            ...copy.intro.slice(1),
            copy.scan,
          ]
        : copy.core
          ? [
              // Standardvorlage 3: feste Kernbotschaft zuerst, danach der persönliche Teil in einem Absatz
              copy.core,
              [upperFirst(copy.opening), ...copy.intro, ...(i.claimTexts ?? [])].join(' ').trim(),
              copy.scan,
            ]
          : [lowerFirstWord(copy.opening), ...copy.intro, ...(i.claimTexts ?? []), copy.scan];
      data.qrCaption = copy.qrCaption;
      data.copyEvidence = {
        version: copy.version,
        level: copy.level,
        profile: copy.profile,
        usedFacts: copy.sources,
        engine: i.invitationCopy?.engine ?? 'fallback',
        attempts: i.invitationCopy?.attempts ?? 0,
        reviewReasons: i.invitationCopy?.reviewReasons ?? [
          'Regelbasierte Vorschau; individuelle Text- und Demoabnahme erforderlich.',
        ],
      };
    }
    data.previewInvitation = true;
    if (!unsafe) {
      data.offer = copy.next;
      data.noAction = senderContactLine(i.cfg);
      data.postscript = `**P. S.** Ihre Vorschau ist bis ${i.expiresLabel} online. Schauen Sie gern vorher kurz rein – vielleicht gefällt sie Ihnen ja.`;
      // Verlustbrief trägt Beleg und Fußnote: Ablaufdatum in die QR-Zeile statt eigenem P. S. (bleibt so immer drin)
      if (copy.loss && data.intro?.length) {
        data.intro[data.intro.length - 1] =
          `**QR-Code mit der Handykamera scannen und kostenlos ansehen:** Ihre Vorschau ist nur über Ihren persönlichen Link erreichbar und bis ${i.expiresLabel} online.`;
        data.postscript = undefined;
      }
    }
    if (!unsafe && usesStandard4(i))
      applyStandard4(data, {
        cfg: i.cfg,
        businessName: i.recipient.businessName,
        branchLabel: i.branchLabel,
        industry: i.industry,
        personalization: i.personalization,
        recipientPhone: i.recipientPhone,
        listedWithoutWebsite: i.listedWithoutWebsite,
        mobileDataUri: i.mobileDataUri,
        expiresLabel: i.expiresLabel,
        style: i.design === 'standard-5' ? 'standard-5' : 'standard-4',
      });
  }
  return data;
}
