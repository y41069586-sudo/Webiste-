import { PHONE_HREF, PHONE_DISPLAY } from '@/lib/content';
import { Split } from '../ui/Split';
import { Magnetic } from '../ui/Magnetic';

export function Hero() {
  return (
    <section id="start" data-chapter="0" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner shell">
        <p className="eyebrow" data-hero>
          <span className="pulse" aria-hidden="true" /> SeitenWerk · Websites für lokale Betriebe
        </p>
        <Split
          as="h1"
          id="hero-title"
          className="display hero-title"
          text="Sie haben den|Betrieb aufgebaut.|Wir bauen|_die Website._"
        />
        <div className="hero-foot">
          <p className="lede" data-hero>
            Aus Ihren öffentlichen Angaben – Leistungen, Öffnungszeiten, Kontakt – gestalten wir einen Website-Entwurf, der auf
            jedem Handy funktioniert. Ansehen kostet nichts. Gefällt er Ihnen, besprechen wir Umfang und Preis persönlich.
          </p>
          <div className="hero-actions" data-hero>
            <Magnetic>
              <a className="btn btn-light" href={PHONE_HREF} data-cursor="Anrufen">
                <span>Entwurf anfragen</span>
                <span className="btn-icon" aria-hidden="true">
                  ↗
                </span>
              </a>
            </Magnetic>
            <a className="btn btn-ghost" href="#verwandlung" data-cursor="Weiter">
              So funktioniert’s
            </a>
          </div>
          <ul className="chips" data-hero aria-label="Auf einen Blick">
            <li>Ansehen kostenlos</li>
            <li>Unverbindlich</li>
            <li>Monatlich kündbar</li>
          </ul>
        </div>
      </div>
      <div className="hero-meta shell" data-hero aria-hidden="true">
        <span className="scroll-cue">
          <span className="scroll-line" /> Scrollen
        </span>
        <span className="mono">Telefon {PHONE_DISPLAY}</span>
      </div>
    </section>
  );
}
