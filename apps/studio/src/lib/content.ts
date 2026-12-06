/**
 * Alle Texte der Studio-Seite. Inhaltlich deckungsgleich mit der Launch-Seite (apps/launch):
 * keine Preise, keine erfundenen Zahlen, keine Kundenstimmen (§ 5 UWG). Konfigurationsabhängige
 * Werte (Änderungsrunden, Löschfrist in Tagen) werden bewusst nicht als Zahl genannt.
 */
export const PHONE_DISPLAY = '+49 1521 968 2134';
export const PHONE_HREF = 'tel:+4915219682134';
export const LEGAL_BASE = 'https://seitenwerk.world';

export const nav = [
  { href: '#verwandlung', label: 'Idee' },
  { href: '#ablauf', label: 'Ablauf' },
  { href: '#beispiele', label: 'Beispiele' },
  { href: '#leistungen', label: 'Leistungen' },
  { href: '#fragen', label: 'Fragen' },
];

export const fragments = ['Leistungen', 'Öffnungszeiten', 'Adresse & Karte', 'Telefonnummer'];

export const transformation = [
  {
    kicker: 'Heute',
    title: 'Ihre Angaben liegen verstreut im Netz.',
    text: 'Leistungen hier, Öffnungszeiten dort, die Telefonnummer irgendwo dazwischen. Wer Sie auf dem Handy sucht, muss sich alles zusammensuchen – oder ruft beim Nächsten an.',
  },
  {
    kicker: 'Wir ordnen',
    title: 'Wir sammeln, was öffentlich über Sie bekannt ist.',
    text: 'Aus Ihren öffentlichen Angaben stellen wir zusammen, was Ihre Kunden wissen müssen. Ein Mensch prüft jedes Wort. Wir erfinden nichts – keine Bewertungen, keine Referenzen.',
  },
  {
    kicker: 'Das Ergebnis',
    title: 'Daraus wird eine Website, die auf jedem Handy funktioniert.',
    text: 'Aufbau, Schrift und Farben richten sich nach Ihrem Handwerk – nicht nach einer Schablone für alle. Sie sehen den fertigen Entwurf, bevor Sie etwas bezahlen.',
  },
];

export const steps = [
  {
    n: '01',
    title: 'Sie nennen Ihren Betrieb.',
    text: 'Name und Ort – mehr braucht es nicht. Die öffentlichen Angaben zu Ihrem Betrieb suchen wir selbst zusammen.',
    meta: 'Ein Anruf genügt',
  },
  {
    n: '02',
    title: 'Wir bauen den Entwurf.',
    text: 'Eine echte Website mit Ihren Leistungen, Ihren Zeiten und Ihrem Kontakt. Ein Mensch prüft jedes Wort, bevor Sie den Link bekommen.',
    meta: 'Keine Zahlungsdaten nötig',
  },
  {
    n: '03',
    title: 'Sie sehen ihn an und entscheiden.',
    text: 'Gefällt er Ihnen, bekommen Sie ein persönliches Angebot. Oder Sie lassen es – der Entwurf ist nicht in Suchmaschinen und wird nach Ablauf gelöscht.',
    meta: 'Unverbindlich',
  },
];

export const examples = [
  {
    name: 'Malerei Muster',
    trade: 'Malerbetrieb',
    domain: 'malerei-muster.de',
    desktop: '/img/maler-desktop.webp',
    phone: '/img/maler-phone.webp',
    note: 'Ruhige Flächen, klare Leistungen, Anfrage mit einem Tipp.',
  },
  {
    name: 'Reinigung Muster',
    trade: 'Gebäudereinigung',
    domain: 'reinigung-muster.de',
    desktop: '/img/reinigung-desktop.webp',
    phone: '/img/reinigung-phone.webp',
    note: 'Sachlich und hell – Einsatzgebiet und Kontakt zuerst.',
  },
  {
    name: 'Fliesen Muster',
    trade: 'Fliesenleger',
    domain: 'fliesen-muster.de',
    desktop: '/img/fliesen-desktop.webp',
    phone: '/img/fliesen-phone.webp',
    note: 'Material im Mittelpunkt, Arbeitsbeispiele als gekennzeichnete Bilder.',
  },
];

export const promises = [
  {
    title: 'Nichts vorbereiten',
    text: 'Kein Baukasten, kein freier Nachmittag. Wir bauen den Entwurf, bevor Sie sich überhaupt entscheiden.',
  },
  {
    title: 'Hosting und SSL inklusive',
    text: 'Betrieb der Seite mit verschlüsselter Verbindung ist im Monatspreis enthalten – ohne Technik-Ärger.',
  },
  {
    title: 'Eigene Domain inklusive',
    text: 'Eine verfügbare .de-Domain ist dabei – registriert auf Sie als Inhaber.',
  },
  {
    title: 'Änderungen vor dem Start',
    text: 'Änderungsrunden vor der Veröffentlichung sind enthalten. Online geht die Seite erst nach Ihrer Freigabe.',
  },
  {
    title: 'Persönlich per E-Mail',
    text: 'Ihre Nachricht liest ein Mensch. Kein Callcenter, keine Warteschleife – schriftlich und nachvollziehbar.',
  },
  {
    title: 'Monatlich kündbar',
    text: 'Keine Mindestlaufzeit. Der Monatsbetrag beginnt erst, wenn Ihre Seite online ist.',
  },
];

export const plans = [
  {
    name: 'Basis',
    sub: 'Monatsbetrag ab Go-Live',
    items: [
      'Website nach Ihrem Entwurf, an Ihre Angaben angepasst',
      'Hosting und SSL-Verschlüsselung',
      'Eigene .de-Domain inklusive',
      'Hilfe bei technischen Störungen',
    ],
  },
  {
    name: 'Care+',
    sub: 'Basis ist enthalten',
    items: [
      'Alles aus Basis',
      'Bis zu 60 Minuten kleine Änderungen pro Monat',
      'Monitoring und monatlicher Technik-Check',
      'Persönlicher schriftlicher Support',
    ],
  },
];

export const faq: [string, string][] = [
  [
    'Ab wann zahle ich die Monatsgebühr – und wie lange?',
    'Die Monatsgebühr beginnt erst, wenn Ihre Website nach Ihrer Freigabe tatsächlich online ist. Es gibt keine Mindestlaufzeit; Sie können monatlich zum Ende des Abrechnungszeitraums kündigen.',
  ],
  [
    'Woher haben Sie die Angaben zu meinem Betrieb?',
    'Aus öffentlich zugänglichen Angaben, zum Beispiel OpenStreetMap oder Ihren eigenen Profilen, und aus dem, was Sie uns am Telefon nennen. Ein Mensch prüft jede Angabe. Wir erfinden nichts: keine Bewertungen, keine Referenzen, keine Kundenstimmen. Beispielleistungen sind als Beispiel gekennzeichnet.',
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
