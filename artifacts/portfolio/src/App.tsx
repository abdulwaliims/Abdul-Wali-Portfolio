import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { Projects } from '@/sections/Projects';
import { Education } from '@/sections/Education';
import { Certifications } from '@/sections/Certifications';
import { GitHub } from '@/sections/GitHub';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="backdrop relative min-h-[100dvh]">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-indigo focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="relative z-10 focus:outline-none">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <GitHub />
          <Contact />
        </main>
        <div className="relative z-10"><Footer /></div>
      </div>
    </MotionConfig>
  );
}

export default App;
