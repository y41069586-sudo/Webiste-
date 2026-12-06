import { MotionProvider } from '@/components/MotionProvider';
import { Experience } from '@/components/Experience';
import { RevealController } from '@/components/RevealController';
import { Loader } from '@/components/ui/Loader';
import { Cursor } from '@/components/ui/Cursor';
import { ChapterRail } from '@/components/ui/ChapterRail';
import { Nav } from '@/components/sections/Nav';
import { Hero } from '@/components/sections/Hero';
import { Transformation } from '@/components/sections/Transformation';
import { Process } from '@/components/sections/Process';
import { Showcase } from '@/components/sections/Showcase';
import { Offer } from '@/components/sections/Offer';
import { Finale } from '@/components/sections/Finale';

export default function Page() {
  return (
    <MotionProvider>
      <a className="skip" href="#inhalt">
        Zum Inhalt springen
      </a>
      <Experience />
      <Loader />
      <Cursor />
      <Nav />
      <ChapterRail />
      <main id="inhalt">
        <Hero />
        <Transformation />
        <Process />
        <Showcase />
        <Offer />
        <Finale />
      </main>
      <RevealController />
    </MotionProvider>
  );
}
