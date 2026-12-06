import { PHONE_HREF, PHONE_DISPLAY, LEGAL_BASE } from '@/lib/content';
import { Split } from '../ui/Split';
import { Magnetic } from '../ui/Magnetic';
import { Logo } from '../ui/Logo';

export function Finale() {
  return (
    <>
      <section id="kontakt" data-chapter="5" className="finale" aria-labelledby="kontakt-title">
        <div className="shell finale-inner">
          <p className="kicker" data-reveal="fade">
            <span className="mono">Kapitel 05</span> Jetzt anfragen
          </p>
          <Split id="kontakt-title" className="display finale-title" text="Damit Ihre Kunden|_Sie finden._" />
          <p className="section-lede finale-lede" data-reveal="fade">
            Rufen Sie uns an und nennen Sie uns Ihren Betrieb. Wir bauen den Entwurf kostenlos und schicken Ihnen den Link.
          </p>
          <div data-reveal="fade">
            <Magnetic strength={0.22}>
              <a className="call" href={PHONE_HREF} data-cursor="Anrufen">
                <span className="call-label mono">Telefonisch kontaktieren</span>
                <span className="call-number display">{PHONE_DISPLAY}</span>
                <span className="call-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </Magnetic>
          </div>
          <ol className="finale-steps" data-reveal="fade">
            <li>
              <b>Anrufen.</b> Name des Betriebs und Ort – mehr brauchen wir nicht.
            </li>
            <li>
              <b>Wir bauen den Entwurf.</b> Aus Ihren öffentlichen Angaben. Keine Zahlung.
            </li>
            <li>
              <b>Sie entscheiden.</b> Übernehmen nach persönlichem Angebot – oder nichts tun, dann wird er gelöscht.
            </li>
          </ol>
        </div>
      </section>
      <footer className="footer">
        <div className="shell footer-inner">
          <p className="footer-mark display" aria-hidden="true">
            SeitenWerk
          </p>
          <div className="footer-row">
            <span className="footer-brand">
              <Logo size={20} /> SeitenWerk · Websites für lokale Betriebe
            </span>
            <ul>
              <li>
                <a href={`${LEGAL_BASE}/impressum/`}>Impressum</a>
              </li>
              <li>
                <a href={`${LEGAL_BASE}/datenschutz/`}>Datenschutz</a>
              </li>
              <li>
                <a href={`${LEGAL_BASE}/agb/`}>AGB</a>
              </li>
              <li>
                <a href={`${LEGAL_BASE}/entfernen/`}>Betrieb entfernen</a>
              </li>
            </ul>
            <span className="mono">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
