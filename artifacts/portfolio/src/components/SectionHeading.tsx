import { Reveal } from './Reveal';

export function SectionHeading({ index, eyebrow, title, description, id }: { index: string; eyebrow: string; title: string; description?: string; id: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-indigo-soft">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-indigo to-cyan" aria-hidden="true" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 id={id} className="mt-4 max-w-3xl text-3xl font-semibold text-fg sm:text-4xl md:text-5xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg">{description}</p>}
    </Reveal>
  );
}
