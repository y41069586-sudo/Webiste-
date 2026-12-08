import { Split } from '../ui/Split';

const features = [
  {
    title: 'Individuelles Design',
    text: 'Kein Baukasten-Look: Aufbau, Farben und Schrift passend zu Ihrem Betrieb – von einem Menschen geprüft.',
  },
  { title: 'Für das Handy gebaut', text: 'Gut lesbar auf jedem Bildschirm – dort, wo Ihre Kunden heute suchen.' },
  { title: 'Anruf mit einem Tipp', text: 'Telefonnummer und Kontaktformular sind auf jeder Seite sofort erreichbar.' },
  { title: 'Ihre eigene Domain', text: 'Eine .de-Adresse auf Ihren Namen, mit SSL-Verschlüsselung.' },
];

export function Features() {
  return (
    <section id="was-drin-ist" className="section">
      <div className="shell feature-grid">
        <figure className="photo feature-photo" data-photo>
          <img
            src="/photos/baeckerei.webp"
            alt="Frische Brote in den Regalen einer Bäckerei"
            width={1100}
            height={819}
            loading="lazy"
          />
          <figcaption className="credit">Symbolbild</figcaption>
        </figure>
        <div>
          <p className="eyebrow" data-reveal>
            Was drin ist
          </p>
          <Split className="h2" text="Hochwertig bis ins Detail." />
          <ul className="feature-list">
            {features.map((f, i) => (
              <li key={f.title} data-reveal>
                <span className="feature-n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
