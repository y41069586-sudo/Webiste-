import { plans, PHONE_HREF } from '@/lib/content';
import { Split } from '../ui/Split';

export function Offer() {
  return (
    <section id="leistungen" className="section">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow" data-reveal>
            Leistungen
          </p>
          <Split className="h2" text="Klar und ohne Überraschungen." />
          <p className="section-lead" data-reveal>
            Erst sehen Sie den fertigen Entwurf. Gefällt er Ihnen, besprechen wir Umfang und Preis persönlich – Sie bekommen ihn
            vor jeder Bestellung schriftlich.
          </p>
        </header>
        <ul className="plan-grid">
          {plans.map((p) => (
            <li key={p.name} className={`plan ${p.highlight ? 'plan-highlight' : ''}`} data-reveal>
              <h3>{p.name}</h3>
              <p className="plan-price">{p.price}</p>
              <p className="plan-sub">{p.sub}</p>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="offer-foot" data-reveal>
          <p className="fineprint">
            Die Einrichtung zahlen Sie erst, wenn Sie den Entwurf übernehmen. Der Monatsbetrag beginnt nach dem bestätigten
            Go-Live. Keine Mindestlaufzeit, monatlich kündbar. Nicht genutzte Care+-Minuten verfallen. Das Angebot richtet sich an
            Unternehmer.
          </p>
          <a className="btn btn-primary" href={PHONE_HREF}>
            Persönliches Angebot
          </a>
        </div>
      </div>
    </section>
  );
}
