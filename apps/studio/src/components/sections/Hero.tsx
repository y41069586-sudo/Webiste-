import { PHONE_HREF } from '@/lib/content';
import { Split } from '../ui/Split';

export function Hero() {
  return (
    <section id="start" className="hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="pill" data-reveal>
            <span className="dot" aria-hidden="true" /> Für lokale Betriebe ohne eigene Website
          </p>
          <Split as="h1" className="h1" text="Sie haben den Betrieb aufgebaut. _Wir bauen die Website._" />
          <p className="lead" data-reveal>
            Wir gestalten aus Ihren öffentlichen Angaben einen Website-Entwurf, der auf jedem Handy funktioniert. Ansehen kostet
            nichts.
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
          <div className="phone-slot hero-slot" data-phone-slot="hero" aria-hidden="true">
            <img className="phone-fallback" src="/img/maler-phone.webp" alt="" width={390} height={844} />
          </div>
          <p className="float-chip" data-reveal aria-hidden="true">
            <span className="dot" /> Entwurf fertig
          </p>
        </div>
      </div>
    </section>
  );
}
