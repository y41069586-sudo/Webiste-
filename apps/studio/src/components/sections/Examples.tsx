import { examples } from '@/lib/content';
import { Split } from '../ui/Split';

export function Examples() {
  return (
    <section id="beispiele" className="section section-tint">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow" data-reveal>
            Beispiele
          </p>
          <Split className="h2" text="Jede Seite sieht anders aus." />
          <p className="section-lead" data-reveal>
            Aufbau, Schrift und Farben richten sich nach Ihrem Handwerk – nicht nach einer Schablone für alle.
          </p>
        </header>
        <ul className="example-grid">
          {examples.map((e) => (
            <li key={e.name} className="example" data-reveal>
              <div className="browser">
                <div className="browser-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <em>{e.domain}</em>
                </div>
                <div className="browser-view">
                  <img
                    src={e.desktop}
                    alt={`Entwurf für den fiktiven Betrieb „${e.name}“`}
                    width={1200}
                    height={750}
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="example-meta">
                <h3>{e.name}</h3>
                <span>{e.trade} · fiktives Beispiel</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="fineprint" data-reveal>
          Drei erfundene Musterbetriebe, drei echte Entwürfe aus unserem System. In Ihrer Website stehen später nur Ihre eigenen
          Angaben und Fotos.
        </p>
      </div>
    </section>
  );
}
