import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/fraunces/wght.css';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/500.css';
import '@fontsource/hanken-grotesk/600.css';
import '@fontsource/jetbrains-mono/500.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'SeitenWerk – Sie haben den Betrieb aufgebaut. Wir bauen die Website.',
  description:
    'SeitenWerk baut lokalen Betrieben einen Website-Entwurf aus ihren öffentlichen Angaben. Ansehen kostet nichts. Gefällt er, bekommen Sie ein persönliches Angebot.',
  icons: { icon: '/img/favicon.png' },
  // Studio-Variante: bis zur Freigabe durch den Betreiber nicht indexieren
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#040a1d',
  width: 'device-width',
  initialScale: 1,
};

// Vor dem ersten Paint: JS-/Bewegungs-Klassen setzen, damit nichts aufblitzt
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('reduced')}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
