import { Award, ArrowUpRight } from 'lucide-react';
import { certifications } from '@/data/portfolio';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ExternalLink } from '@/components/ExternalLink';

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="cert-title" className="relative border-y border-line bg-ink-2/60 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading id="cert-title" index="05" eyebrow="Learning" title="Certifications & Learning" />
        <div className="grid gap-5 md:grid-cols-2">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-ink-card p-1.5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo/40" data-testid={`card-cert-${i}`}>
                <div className="relative h-full rounded-xl border border-dashed border-white/10 p-6 md:p-8">
                  <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute right-5 top-5 h-20 w-20 text-indigo/40 transition-transform duration-700 group-hover:rotate-45">
                    <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeDasharray="3 4" />
                    <circle cx="50" cy="50" r="32" fill="none" stroke="currentColor" />
                  </svg>
                  <Award className="h-7 w-7 text-cyan" aria-hidden="true" />
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-dim">Certificate of learning</p>
                  <h3 className="mt-2 pr-16 text-xl font-semibold text-fg md:text-2xl">{c.title}</h3>
                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
                    {c.provider && (<div><dt className="text-fg-dim">Provider</dt><dd className="mt-0.5 text-fg">{c.provider}</dd></div>)}
                    <div><dt className="text-fg-dim">Platform</dt><dd className="mt-0.5 text-fg">{c.platform}</dd></div>
                  </dl>
                  <ul className="mt-5 flex flex-wrap gap-1.5">{c.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                  {c.verificationUrl && /^https?:\/\/\S+$/i.test(c.verificationUrl) && (
                    <ExternalLink
                      href={c.verificationUrl}
                      className="btn-ghost mt-5"
                      aria-label={`Verify ${c.title} (opens in a new tab)`}
                    >
                      Verify certificate <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </ExternalLink>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
