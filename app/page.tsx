import { Hero } from '@/components/home/hero';
import { Statement } from '@/components/home/statement';
import { WorkStack } from '@/components/home/work-stack';
import { Services } from '@/components/home/services';
import { Process } from '@/components/home/process';
import { About } from '@/components/home/about';
import { Resume } from '@/components/home/resume';
import { Faq } from '@/components/home/faq';
import { Cta } from '@/components/home/cta';
import { PROJECTS } from '@/lib/projects';

export default function Home() {
  return (
    <main className="min-h-screen bg-paper selection:bg-lime selection:text-forest">
      <Hero />
      <Statement />
      <WorkStack projects={PROJECTS} />
      <Services />
      <Process />
      <About />
      <Resume />
      <Faq />
      <Cta />
    </main>
  );
}
