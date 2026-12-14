import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { About } from '@/components/sections/About';
import { Agency } from '@/components/sections/Agency';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Cursor } from '@/components/ui/Cursor';
import { IntroProvider } from '@/components/ui/Intro';

export default function Home() {
  return (
    <IntroProvider>
      <Cursor />
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Agency />
        <Experience />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </IntroProvider>
  );
}
