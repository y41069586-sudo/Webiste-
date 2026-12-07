/**
 * Alle Texte der Studio-Seite. Inhaltlich deckungsgleich mit der Launch-Seite (apps/launch):
 * keine Preise außer „Ansehen 0 €“, keine erfundenen Zahlen, keine Kundenstimmen (§ 5 UWG).
 * Fotos sind Symbolbilder (Unsplash-Lizenz), keine Kunden oder Referenzen.
 */
export const PHONE_DISPLAY = '+49 1521 968 2134';
export const PHONE_HREF = 'tel:+4915219682134';
export const LEGAL_BASE = 'https://seitenwerk.world';

export const nav = [
  { href: '#ablauf', label: 'So funktioniert’s' },
  { href: '#beispiele', label: 'Beispiele' },
  { href: '#leistungen', label: 'Leistungen' },
  { href: '#fragen', label: 'Fragen' },
];

export const branches = [
  {
    name: 'Handwerk',
    text: 'Maler, Schreiner, Elektriker, Fliesenleger',
    photo: '/photos/handwerk.webp',
    alt: 'Handwerker bei der Arbeit mit Holz',
  },
  {
    name: 'Beauty',
    text: 'Friseur, Kosmetik, Nagelstudio',
    photo: '/photos/beauty.webp',
    alt: 'Heller Friseursalon mit Stühlen vor dem Spiegel',
  },
  {
    name: 'Gastronomie',
    text: 'Café, Bäckerei, Restaurant',
    photo: '/photos/gastro.webp',
    alt: 'Gemütliches Café mit Pflanzen und Holztischen',
  },
  {
    name: 'Handel',
    text: 'Laden, Hofladen, Fachgeschäft',
    photo: '/photos/handel.webp',
    alt: 'Regal mit frischem Obst und Gemüse',
  },
];

export const steps = [
  {
    title: 'Sie nennen Ihren Betrieb.',
    text: 'Name und Ort – mehr braucht es nicht. Die öffentlichen Angaben zu Ihrem Betrieb suchen wir selbst zusammen.',
    note: 'Ein Anruf genügt',
  },
  {
    title: 'Wir bauen den Entwurf.',
    text: 'Eine echte Website mit Ihren Leistungen, Ihren Zeiten und Ihrem Kontakt. Ein Mensch prüft jedes Wort, bevor Sie den Link bekommen.',
    note: 'Keine Zahlungsdaten nötig',
  },
  {
    title: 'Sie sehen ihn an und entscheiden.',
    text: 'Gefällt er Ihnen, bekommen Sie ein persönliches Angebot. Wenn nicht, lassen Sie es – der Entwurf wird nach Ablauf gelöscht.',
    note: 'Unverbindlich',
  },
];

export const examples = [
  { name: 'Malerei Muster', trade: 'Malerbetrieb', domain: 'malerei-muster.de', desktop: '/img/maler-desktop.webp' },
  { name: 'Reinigung Muster', trade: 'Gebäudereinigung', domain: 'reinigung-muster.de', desktop: '/img/reinigung-desktop.webp' },
  { name: 'Fliesen Muster', trade: 'Fliesenleger', domain: 'fliesen-muster.de', desktop: '/img/fliesen-desktop.webp' },
];

export const plans = [
  {
    name: 'Entwurf',
    price: '0 €',
    sub: 'Ansehen ist kostenlos',
    items: [
      'Fertiger Website-Entwurf für Ihren Betrieb',
      'Von einem Menschen geprüft',
      'Nicht in Suchmaschinen',
      'Unverbindlich – ohne Zahlungsdaten',
    ],
  },
  {
    name: 'Basis',
    price: 'Persönliches Angebot',
    sub: 'Monatsbetrag erst ab Go-Live',
    items: [
      'Website nach Ihrem Entwurf, an Ihre Angaben angepasst',
      'Hosting und SSL-Verschlüsselung',
      'Eigene .de-Domain inklusive',
      'Hilfe bei technischen Störungen',
    ],
  },
  {
    name: 'Care+',
    price: 'Persönliches Angebot',
    sub: 'Alles aus Basis, dazu:',
    items: [
      'Bis zu 60 Minuten kleine Änderungen pro Monat',
      'Monitoring und monatlicher Technik-Check',
      'Persönlicher schriftlicher Support',
    ],
    highlight: true,
  },
];

export const faq: [string, string][] = [
  [
    'Ab wann zahle ich die Monatsgebühr – und wie lange?',
    'Die Monatsgebühr beginnt erst, wenn Ihre Website nach Ihrer Freigabe tatsächlich online ist. Es gibt keine Mindestlaufzeit; Sie können monatlich zum Ende des Abrechnungszeitraums kündigen.',
  ],
  [
    'Woher haben Sie die Angaben zu meinem Betrieb?',
    'Aus öffentlich zugänglichen Angaben, zum Beispiel OpenStreetMap oder Ihren eigenen Profilen, und aus dem, was Sie uns am Telefon nennen. Ein Mensch prüft jede Angabe. Wir erfinden nichts: keine Bewertungen, keine Referenzen, keine Kundenstimmen.',
  ],
  [
    'Was muss ich vorbereiten?',
    'Für den Entwurf: nichts. Wenn Sie ihn übernehmen, ergänzen Sie in einem Formular Ihre Pflichtangaben für das Impressum und Ihre Datenschutzerklärung und prüfen alle Texte. Eigene Fotos können Sie jederzeit mitschicken.',
  ],
  [
    'Kann ich vor dem Start noch etwas ändern?',
    'Ja. Vor der Veröffentlichung sind Änderungsrunden enthalten, und online geht die Seite erst nach Ihrer ausdrücklichen Freigabe. Laufende Text- und Bildänderungen danach sind in Care+ mit bis zu 60 Minuten pro Monat enthalten.',
  ],
  [
    'Gehört die Domain mir?',
    'Ja. Die Domain wird auf Sie als Inhaber registriert. Wenn Sie kündigen, bekommen Sie den Auth-Code für den Umzug und auf Wunsch die Website-Dateien als Archiv.',
  ],
  [
    'Ist mein Entwurf öffentlich zu finden?',
    'Nein. Der Entwurf ist für Suchmaschinen gesperrt und nur über Ihren persönlichen Link erreichbar. Übernehmen Sie ihn nicht, wird er nach Ablauf gelöscht.',
  ],
  [
    'Für welche Betriebe ist das gedacht?',
    'Für lokale Betriebe und Selbstständige, vor allem Handwerk, Beauty, Gastronomie, Einzelhandel, Kurse und Dienstleistungen. Gesundheitsberufe und Rechtsberatung nehmen wir derzeit nicht an, weil dort besondere Werberegeln gelten.',
  ],
];
