import type { ProjectVisualKind } from '@/data/portfolio';
import type { ReactNode } from 'react';

const frame = 'relative h-full w-full';

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="absolute left-1/2 top-5 h-[150%] w-[44%] max-w-[150px] -translate-x-1/2 rounded-[20px] border border-white/15 bg-ink p-1.5 transition-transform duration-500 group-hover:-translate-y-2">
      <div className="h-full rounded-[15px] bg-ink-card p-2.5">{children}</div>
    </div>
  );
}

export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  switch (kind) {
    case 'immigration':
      return (
        <svg viewBox="0 0 320 170" className={frame} aria-hidden="true">
          {[['Country', 30, 30], ['Traveler', 130, 22], ['Visa', 230, 40], ['Port', 60, 108], ['Crossing', 170, 112]].map(([label, x, y], i) => (
            <g key={i}>
              <rect x={x as number} y={y as number} width="74" height="34" rx="7" fill="#11111a" stroke={i === 1 ? '#22d3ee' : 'rgba(129,140,248,.55)'} />
              <rect x={x as number} y={y as number} width="74" height="11" rx="5" fill={i === 1 ? 'rgba(34,211,238,.18)' : 'rgba(99,102,241,.2)'} />
              <text x={(x as number) + 8} y={(y as number) + 26} fill="#e5e7eb" fontSize="10" fontFamily="JetBrains Mono, monospace">{label}</text>
            </g>
          ))}
          <path d="M104 47 H130 M204 39 L230 55 M67 64 V108 M167 56 L200 112 M267 74 L230 112" stroke="rgba(229,231,235,.3)" strokeDasharray="3 3" fill="none" />
          <circle cx="292" cy="130" r="10" fill="none" stroke="#f87171" strokeOpacity=".6" />
          <path d="M285 137 L299 123" stroke="#f87171" strokeOpacity=".6" />
        </svg>
      );
    case 'todo':
      return (
        <Phone>
          <div className="mb-2 h-2 w-1/2 rounded bg-white/30" />
          {[1, 0, 1, 0].map((done, i) => (
            <div key={i} className="mt-1.5 flex items-center gap-1.5 rounded-md bg-white/5 p-1.5">
              <span className={`h-2.5 w-2.5 rounded-[3px] border ${done ? 'border-cyan bg-cyan/70' : 'border-white/30'}`} />
              <span className={`h-1.5 flex-1 rounded ${done ? 'bg-white/10' : 'bg-white/25'}`} />
            </div>
          ))}
        </Phone>
      );
    case 'calculator':
    case 'flutter-calc': {
      const accent = kind === 'calculator' ? 'bg-indigo/80' : 'bg-cyan/70';
      return (
        <Phone>
          <div className="mb-2 text-right font-mono text-[11px] text-fg">{kind === 'calculator' ? '128 × 4' : '47.2 + 9'}</div>
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className={`aspect-square rounded-[5px] ${i % 4 === 3 ? accent : 'bg-white/10'}`} />
            ))}
          </div>
        </Phone>
      );
    }
    case 'quiz':
      return (
        <Phone>
          <div className="h-1 w-full rounded bg-white/10"><div className="h-1 w-3/5 rounded bg-indigo" /></div>
          <div className="mt-2 h-1.5 w-full rounded bg-white/30" />
          <div className="mt-1 h-1.5 w-2/3 rounded bg-white/20" />
          {['A', 'B', 'C', 'D'].map((l, i) => (
            <div key={l} className={`mt-1.5 flex items-center gap-1.5 rounded-md border p-1 ${i === 2 ? 'border-cyan/70 bg-cyan/10' : 'border-white/10'}`}>
              <span className="font-mono text-[8px] text-fg-muted">{l}</span>
              <span className="h-1 flex-1 rounded bg-white/15" />
            </div>
          ))}
        </Phone>
      );
    case 'chat':
      return (
        <Phone>
          <div className="-mx-2.5 -mt-2.5 mb-2 flex items-center gap-1.5 rounded-t-[15px] bg-indigo/30 p-2">
            <span className="h-3.5 w-3.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-10 rounded bg-white/40" />
          </div>
          <div className="mt-1 h-3 w-3/4 rounded-lg rounded-tl-sm bg-white/10" />
          <div className="ml-auto mt-1.5 h-3 w-2/3 rounded-lg rounded-tr-sm bg-cyan/50" />
          <div className="mt-1.5 h-3 w-1/2 rounded-lg rounded-tl-sm bg-white/10" />
          <div className="ml-auto mt-1.5 h-3 w-3/5 rounded-lg rounded-tr-sm bg-cyan/50" />
        </Phone>
      );
  }
}
