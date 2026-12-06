import { promises, plans, faq, PHONE_HREF } from '@/lib/content';
import { Split } from '../ui/Split';
import { TiltCard } from '../ui/TiltCard';
import { Faq } from './Faq';

/** Kapitel 4: helles „Blatt“, das über die Szene steigt – Versprechen, Leistungen, Fragen. */
export function Offer() {
  return (
    <div id="leistungen-wrap" data-chapter="4" className="sheet">
      <section id="leistungen" className="shell sheet-section" aria-labelledby="leistungen-title">
        <div className="sheet-head">
          <p className="kicker kicker-dark" data-reveal="fade">
            <span className="mono">Kapitel 04</span> Unser Versprechen
          </p>
          <Split id="leistungen-title" className="display h2" text="Sie führen den Betrieb.|_Wir kümmern uns um die Seite._" />
        </div>
        <ul className="promise-grid">
          {promises.map((p, i) => (
            <li key={p.title} data-reveal="card">
              <TiltCard className="promise">
                <span className="promise-n mono">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="promise-mark" aria-hidden="true">
                  ✓
                </span>
              </TiltCard>
            </li>
          ))}
        </ul>

        <div className="plans">
          <div className="plans-intro" data-reveal="fade">
            <p className="plans-zero">
              <span className="mono">Entwurf ansehen</span>
              <strong className="display">0 €</strong>
            </p>
            <p>
              Einmal die Einrichtung, danach ein fester Monatsbetrag – erst ab dem Tag, an dem Ihre Seite online geht. Den Preis
              besprechen wir persönlich, passend zu Ihrem Betrieb. Sie bekommen ihn vor jeder Bestellung schriftlich.
            </p>
            <a href={PHONE_HREF} className="btn btn-dark" data-cursor="Anrufen">
              <span>Persönliches Angebot</span>
              <span className="btn-icon" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
          {plans.map((p, i) => (
            <TiltCard key={p.name} className={`plan ${i === 1 ? 'plan-accent' : ''}`}>
              <h3 className="plan-name display">{p.name}</h3>
              <p className="plan-sub mono">{p.sub}</p>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </TiltCard>
          ))}
        </div>
        <p className="fineprint fineprint-dark">
          Die Einrichtung zahlen Sie erst, wenn Sie den Entwurf übernehmen. Die Monatsgebühr beginnt nach dem bestätigten Go-Live.
          Keine Mindestlaufzeit. Nicht genutzte Care+-Minuten verfallen. Das Angebot richtet sich an Unternehmer.
        </p>
      </section>

      <section id="fragen" className="shell sheet-section faq-section" aria-labelledby="fragen-title">
        <div className="faq-head">
          <p className="kicker kicker-dark" data-reveal="fade">
            <span className="mono">Fragen</span> Ehrlich beantwortet
          </p>
          <Split id="fragen-title" className="display h2" text="Ihre Fragen,|_beantwortet._" />
        </div>
        <Faq items={faq} />
      </section>
    </div>
  );
}
