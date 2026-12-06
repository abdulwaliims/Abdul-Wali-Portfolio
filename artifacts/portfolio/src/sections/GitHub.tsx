import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { featuredRepos, profile } from '@/data/portfolio';
import { ExternalLink } from '@/components/ExternalLink';
import { GithubIcon } from '@/components/Icons';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

export function GitHub() {
  return (
    <section id="github" aria-labelledby="github-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading id="github-title" index="06" eyebrow="Open source" title="Explore My GitHub" description="I enjoy building projects, experimenting with technologies, and continuously improving my programming skills." />
        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-2xl border border-indigo/30 bg-gradient-to-br from-indigo/20 via-ink-card to-ink-card p-7 md:p-9" data-testid="card-github-profile">
              <GithubIcon className="absolute -bottom-8 -right-8 h-48 w-48 text-white/[0.04]" />
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line bg-ink text-fg"><GithubIcon className="h-7 w-7" /></span>
              <p className="mt-6 font-mono text-sm text-cyan">@abdulwaliims</p>
              <h3 className="mt-1 text-2xl font-semibold text-fg">Abdul Wali on GitHub</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-muted">Source code for academic and personal projects, from Flask and MySQL systems to Android and Flutter apps.</p>
              <ExternalLink href={profile.github} className="btn-primary group relative mt-8" data-testid="link-github-profile">
                Visit GitHub Profile <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </ExternalLink>
            </div>
          </Reveal>
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-dim">Featured repositories</p>
            {featuredRepos.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.08}>
                <ExternalLink href={r.url} className="group flex items-start gap-4 rounded-2xl border border-line bg-ink-card p-6 transition-all hover:-translate-y-0.5 hover:border-cyan/40" data-testid={`link-repo-${r.name}`}>
                  <FolderGit2 className="mt-0.5 h-5 w-5 shrink-0 text-indigo-soft" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block break-words font-mono text-[15px] text-fg group-hover:text-cyan">abdulwaliims/{r.name}</span>
                    <span className="mt-1.5 block text-sm text-fg-muted">{r.description}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </ExternalLink>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
