import { GraduationCap, School } from 'lucide-react';
import { education } from '@/data/portfolio';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading id="education-title" index="04" eyebrow="Academics" title="My Education" />
        <ol className="relative ml-3 max-w-3xl border-l border-line md:ml-5">
          <span aria-hidden="true" className="absolute -left-px top-0 h-40 w-px bg-gradient-to-b from-cyan via-indigo to-transparent" />
          {education.map((e, i) => {
            const Icon = i === 0 ? GraduationCap : School;
            return (
              <li key={e.degree} className="relative pb-12 pl-10 last:pb-0 md:pl-14">
                <span className={`absolute -left-[18px] top-0 grid h-9 w-9 place-items-center rounded-full border bg-ink ${e.current ? 'border-cyan text-cyan' : 'border-line text-fg-muted'}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <Reveal delay={i * 0.1}>
                  <div className="card p-6 transition-colors hover:border-indigo/35 md:p-7" data-testid={`card-education-${i}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      {e.period && <span className="font-mono text-xs text-cyan">{e.period}</span>}
                      {e.current && <span className="rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan">In progress</span>}
                    </div>
                    <h3 className="mt-3 text-xl font-semibold text-fg md:text-2xl">{e.degree}</h3>
                    <p className="mt-1.5 text-fg-muted">{e.school}</p>
                    {e.detail && <p className="mt-4 text-sm text-fg">{e.detail}</p>}
                    {e.cgpa && <p className="mt-2 text-sm text-fg"><span className="text-fg-muted">Current CGPA:</span> {e.cgpa}</p>}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
