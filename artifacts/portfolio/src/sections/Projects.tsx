import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { linkLabel, projects } from '@/data/portfolio';
import { ExternalLink } from '@/components/ExternalLink';
import { GithubIcon } from '@/components/Icons';
import { ProjectVisual } from '@/components/ProjectVisual';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading id="projects-title" index="03" eyebrow="Selected work" title="Featured Projects" description="Some of the academic and personal projects I have worked on." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.07} className={i === 0 ? 'md:col-span-2 lg:col-span-2' : ''}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-card transition-colors hover:border-indigo/40 hover:shadow-[0_24px_60px_-30px_rgba(99,102,241,0.6)]"
                data-testid={`card-project-${p.id}`}
              >
                <div className={`relative overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.22),transparent_70%)] ${i === 0 ? 'h-48 md:h-56' : 'h-44'}`}>
                  <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />
                  <ProjectVisual kind={p.visual} />
                  <span className="absolute left-4 top-4 font-mono text-[11px] text-fg-dim">{String(i + 1).padStart(2, '0')}</span>
                  <span className="absolute right-4 top-4 rounded-full border border-line bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted backdrop-blur">{p.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold leading-snug text-fg">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{p.description}</p>
                  <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                  </ul>
                  <ExternalLink
                    href={p.url}
                    className="mt-6 inline-flex items-center gap-2 self-start rounded-lg border border-line px-3.5 py-2 text-sm text-fg transition-all hover:border-cyan/50 hover:text-cyan"
                    aria-label={`${linkLabel[p.linkKind]} for ${p.title} on GitHub (opens in a new tab)`}
                    data-testid={`link-project-github-${p.id}`}
                  >
                    <GithubIcon className="h-4 w-4" /> {linkLabel[p.linkKind]}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </ExternalLink>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
