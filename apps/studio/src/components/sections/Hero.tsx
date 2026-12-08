import { PHONE_HREF } from '@/lib/content';
import { Split } from '../ui/Split';
import { PhoneSlot } from '../PhoneSlot';

export function Hero() {
  return (
    <section id="start" className="hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="pill" data-reveal>
            <span className="dot" aria-hidden="true" /> Webdesign für Unternehmen
          </p>
          <Split as="h1" className="h1" text="Wir bauen _hochwertige Websites_ für Ihr Business." />
          <p className="lead" data-reveal>
            Individuell gestaltet, auf jedem Handy gut lesbar und ganz auf Ihren Betrieb zugeschnitten. Den ersten Entwurf sehen
            Sie kostenlos.
          </p>
          <div className="actions" data-reveal>
            <a className="btn btn-primary" href={PHONE_HREF}>
              Kostenlosen Entwurf anfragen
            </a>
            <a className="btn btn-ghost" href="#ablauf">
              So funktioniert’s <span aria-hidden="true">→</span>
            </a>
          </div>
          <ul className="checks" data-reveal aria-label="Auf einen Blick">
            <li>Ansehen kostenlos</li>
            <li>Unverbindlich</li>
            <li>Monatlich kündbar</li>
          </ul>
        </div>

        <div className="hero-visual">
          <figure className="photo hero-photo" data-photo>
            <img
              src="/photos/maler-rolle.webp"
              alt="Blaue Farbe wird mit einer Rolle auf eine weiße Wand gestrichen"
              width={1700}
              height={1187}
              fetchPriority="high"
            />
            <figcaption className="credit">Symbolbild</figcaption>
          </figure>
          <PhoneSlot kind="hero" className="hero-slot" fallback="/img/reinigung-phone.webp" />
          <p className="float-chip" data-reveal aria-hidden="true">
            <span className="dot" /> Entwurf fertig
          </p>
        </div>
      </div>
    </section>
  );
}
