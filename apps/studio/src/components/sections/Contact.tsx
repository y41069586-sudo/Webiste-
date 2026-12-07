import { PHONE_HREF, PHONE_DISPLAY, LEGAL_BASE } from '@/lib/content';
import { Split } from '../ui/Split';
import { Logo } from '../ui/Logo';

export function Contact() {
  return (
    <>
      <section id="kontakt" className="section">
        <div className="shell">
          <div className="cta">
            <div className="cta-copy">
              <p className="eyebrow eyebrow-light" data-reveal>
                Jetzt anfragen
              </p>
              <Split className="h2" text="Damit Ihre Kunden Sie finden." />
              <p className="cta-lead" data-reveal>
                Rufen Sie an und nennen Sie uns Ihren Betrieb. Wir bauen den Entwurf kostenlos und schicken Ihnen den Link.
              </p>
              <a className="cta-call" href={PHONE_HREF} data-reveal>
                <span>Telefonisch anfragen</span>
                <strong>{PHONE_DISPLAY}</strong>
              </a>
              <p className="cta-note" data-reveal>
                Keine Zahlung · unverbindlich
              </p>
            </div>
            <div className="cta-visual">
              <div className="phone-slot cta-slot" data-phone-slot="cta" aria-hidden="true">
                <img className="phone-fallback" src="/img/fliesen-phone.webp" alt="" width={390} height={844} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="shell footer-inner">
          <span className="brand">
            <Logo /> SeitenWerk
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
          <p className="credit-line">Fotos: Unsplash (Symbolbilder) · © {new Date().getFullYear()} SeitenWerk</p>
        </div>
      </footer>
    </>
  );
}
