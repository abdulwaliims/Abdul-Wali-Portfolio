import { BookOpen, Building2, GraduationCap, Smartphone, Check } from 'lucide-react';
import { aboutCards, aboutParagraphs, heroBadges, interests, profile } from '@/data/portfolio';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ProfilePhoto } from '@/components/ProfilePhoto';

const cardIcons = [GraduationCap, Building2, BookOpen, Smartphone];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading id="about-title" index="01" eyebrow="About" title="About Me" description="A little about my journey." />

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5 text-[17px] leading-[1.8] text-fg-muted">
              {aboutParagraphs.map((p, i) => (
                <p key={i} className={i === 0 ? 'text-fg' : undefined}>{p}</p>
              ))}
            </div>

            <div className="mt-10 card p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-fg">Academic information</h3>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-[120px_1fr]">
                <dt className="text-fg-dim">Degree</dt><dd className="text-fg">{profile.degree}</dd>
                <dt className="text-fg-dim">University</dt><dd className="text-fg">{profile.university}</dd>
                <dt className="text-fg-dim">Current</dt><dd className="text-fg">{profile.semester}</dd>
                <dt className="text-fg-dim">CGPA</dt><dd className="text-fg">{profile.cgpa}</dd>
              </dl>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal><ProfilePhoto /></Reveal>
            <div className="grid grid-cols-2 gap-3">
              {aboutCards.map((c, i) => {
                const Icon = cardIcons[i];
                return (
                  <Reveal key={c.label} delay={i * 0.06}>
                    <div className="card group h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo/40" data-testid={`card-about-${c.label.toLowerCase()}`}>
                      <Icon className="h-5 w-5 text-cyan transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">{c.label}</p>
                      <p className="mt-1 font-display text-base font-semibold leading-snug text-fg">{c.value}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.1}>
              <div className="card p-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-fg">Developer interests</h3>
                <ul className="mt-4 space-y-2.5">
                  {interests.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-sm text-fg-muted">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-soft" aria-hidden="true" /> {it}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-fg">Technology highlights</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {heroBadges.map((b) => <li key={b} className="chip">{b}</li>)}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
