import { branches } from '@/lib/content';
import { Split } from '../ui/Split';

export function Branches() {
  return (
    <section id="fuer-wen" className="section">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow" data-reveal>
            Für wen
          </p>
          <Split className="h2" text="Für Betriebe, die gute Arbeit machen." />
          <p className="section-lead" data-reveal>
            Viele gute Betriebe haben keine Website – nicht aus Desinteresse, sondern weil im Alltag keine Zeit dafür bleibt.
            Genau diese Arbeit nehmen wir Ihnen ab.
          </p>
        </header>
        <ul className="branch-grid">
          {branches.map((b) => (
            <li key={b.name} className="branch" data-reveal>
              <figure className="photo branch-photo" data-photo>
                <img src={b.photo} alt={b.alt} width={1100} height={733} loading="lazy" />
              </figure>
              <h3>{b.name}</h3>
              <p>{b.text}</p>
            </li>
          ))}
        </ul>
        <p className="fineprint" data-reveal>
          Fotos: Symbolbilder. Gesundheitsberufe und Rechtsberatung nehmen wir derzeit nicht an, weil dort besondere Werberegeln
          gelten.
        </p>
      </div>
    </section>
  );
}
