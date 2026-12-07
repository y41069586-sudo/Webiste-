import { MotionProvider } from '@/components/MotionProvider';
import { PhoneLayer } from '@/components/PhoneLayer';
import { Reveal } from '@/components/Reveal';
import { Nav } from '@/components/sections/Nav';
import { Hero } from '@/components/sections/Hero';
import { Branches } from '@/components/sections/Branches';
import { Features } from '@/components/sections/Features';
import { Steps } from '@/components/sections/Steps';
import { Examples } from '@/components/sections/Examples';
import { Offer } from '@/components/sections/Offer';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';
import { faq } from '@/lib/content';
import { Split } from '@/components/ui/Split';

export default function Page() {
  return (
    <MotionProvider>
      <a className="skip" href="#inhalt">
        Zum Inhalt springen
      </a>
      <PhoneLayer />
      <Nav />
      <main id="inhalt">
        <Hero />
        <Branches />
        <Features />
        <Steps />
        <Examples />
        <Offer />
        <section id="fragen" className="section section-tint">
          <div className="shell faq-grid">
            <header className="section-head faq-head">
              <p className="eyebrow" data-reveal>
                Fragen
              </p>
              <Split className="h2" text="Gut zu wissen." />
              <p className="section-lead" data-reveal>
                Die wichtigsten Antworten. Alles andere klären wir gern am Telefon.
              </p>
            </header>
            <Faq items={faq} />
          </div>
        </section>
        <Contact />
      </main>
      <Reveal />
    </MotionProvider>
  );
}
