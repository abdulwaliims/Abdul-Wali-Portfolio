import { motion } from 'framer-motion';
import { Code2, Database, Globe, Smartphone, Wrench, type LucideIcon } from 'lucide-react';
import { skillGroups, type SkillGroupKey } from '@/data/portfolio';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

const icons: Record<SkillGroupKey, LucideIcon> = { languages: Code2, mobile: Smartphone, database: Database, web: Globe, tools: Wrench };
const spans: Record<SkillGroupKey, string> = {
  languages: 'md:col-span-2', mobile: 'md:col-span-2 md:row-span-2', database: '', web: '', tools: 'md:col-span-2',
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative border-y border-line bg-ink-2/60 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading id="skills-title" index="02" eyebrow="Toolkit" title="Technical Skills" description="Technologies and tools I use to build and develop software applications." />
        <div className="grid gap-4 md:grid-cols-4">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.key];
            const featured = g.key === 'mobile';
            return (
              <Reveal key={g.key} delay={i * 0.06} className={spans[g.key]}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className={`group relative h-full overflow-hidden rounded-2xl border p-6 transition-colors ${featured ? 'border-indigo/40 bg-gradient-to-br from-indigo/[0.18] via-ink-card to-ink-card' : 'border-line bg-ink-card hover:border-indigo/35'}`}
                  data-testid={`card-skill-${g.key}`}
                >
                  <div className="flex items-start justify-between">
                    <span className={`grid h-11 w-11 place-items-center rounded-xl border ${featured ? 'border-cyan/40 bg-cyan/10 text-cyan' : 'border-line bg-white/[0.03] text-indigo-soft'}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">{g.note}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-fg">{g.title}</h3>
                  <ul className={`mt-4 flex flex-wrap gap-2 ${featured ? 'md:flex-col md:items-start' : ''}`}>
                    {g.items.map((s) => (
                      <li key={s} className={`rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-sm text-fg transition-colors group-hover:border-white/10 ${featured ? 'md:text-base' : ''}`}>{s}</li>
                    ))}
                  </ul>
                  {featured && (
                    <svg aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 opacity-30 transition-transform duration-700 group-hover:rotate-12">
                      <path d="M120 20 40 100l25 25 105-105h-50Zm0 80-40 40 40 40h50l-40-40 40-40h-50Z" fill="none" stroke="#22d3ee" strokeWidth="2" />
                    </svg>
                  )}
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
