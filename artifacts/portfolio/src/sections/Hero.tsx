import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { heroBadges, profile } from '@/data/portfolio';
import { CvButton } from '@/components/CvButton';
import { HeroVisual } from '@/components/HeroVisual';

const ease = [0.22, 1, 0.36, 1] as const;
const up = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease } });

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[480px] w-[480px] rounded-full bg-indigo/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-120px] top-60 h-[360px] w-[360px] rounded-full bg-cyan/10 blur-[110px]" />

      <div className="container-x relative grid items-center gap-14 pb-20 lg:grid-cols-[1.1fr_1fr] lg:pb-28">
        <div>
          <motion.div {...up(0)} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pl-2.5 pr-3.5 text-xs text-fg-muted" data-testid="status-availability">
            <span className="relative flex h-2 w-2">
              <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-cyan" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            Open to Internship Opportunities
          </motion.div>

          <motion.p {...up(0.08)} className="mt-8 flex items-center gap-2 font-mono text-xs text-fg-dim">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {profile.location}
          </motion.p>

          <motion.h1 {...up(0.12)} id="hero-title" tabIndex={-1} className="outline-none mt-3 text-[clamp(3.2rem,11vw,7rem)] font-bold leading-[0.9] tracking-[-0.04em] text-fg">
            ABDUL<br />
            <span className="bg-gradient-to-r from-indigo-soft via-indigo to-cyan bg-clip-text text-transparent">WALI</span>
          </motion.h1>

          <motion.p {...up(0.22)} className="mt-6 font-display text-xl font-medium leading-snug text-fg sm:text-2xl">
            Software Engineering Student<br className="hidden sm:block" /> <span className="text-fg-muted">&amp;</span> Flutter Developer
          </motion.p>

          <motion.blockquote {...up(0.3)} className="mt-6 border-l-2 border-cyan pl-4 text-lg text-fg">
            “{profile.tagline}”
          </motion.blockquote>
          <motion.p {...up(0.36)} className="mt-3 max-w-lg leading-relaxed text-fg-muted">{profile.supporting}</motion.p>

          <motion.div {...up(0.44)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary group" data-testid="button-view-projects">
              View My Projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <CvButton />
            <a href="#contact" className="btn-ghost group" data-testid="button-contact-me">
              Contact Me <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.ul {...up(0.52)} aria-label="Core technologies" className="mt-10 flex flex-wrap items-center gap-2">
            {heroBadges.map((b) => (
              <li key={b} className="chip transition-colors hover:border-cyan/50 hover:text-cyan">{b}</li>
            ))}
          </motion.ul>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2, ease }}>
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
