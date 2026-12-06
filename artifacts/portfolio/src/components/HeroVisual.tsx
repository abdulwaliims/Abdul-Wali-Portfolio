import { motion, useReducedMotion } from 'framer-motion';

const lines: { t: string; c: string }[][] = [
  [{ t: 'class ', c: '#818cf8' }, { t: 'Developer ', c: '#e5e7eb' }, { t: 'extends ', c: '#818cf8' }, { t: 'StatelessWidget', c: '#22d3ee' }, { t: ' {', c: '#9ca3af' }],
  [{ t: '  final ', c: '#818cf8' }, { t: 'name', c: '#e5e7eb' }, { t: " = 'Abdul Wali';", c: '#a5f3fc' }],
  [{ t: '  final ', c: '#818cf8' }, { t: 'city', c: '#e5e7eb' }, { t: " = 'Peshawar';", c: '#a5f3fc' }],
  [{ t: '  final ', c: '#818cf8' }, { t: 'stack', c: '#e5e7eb' }, { t: " = ['Flutter', 'Dart'];", c: '#a5f3fc' }],
  [],
  [{ t: '  @override', c: '#6b7280' }],
  [{ t: '  Widget ', c: '#22d3ee' }, { t: 'build', c: '#e5e7eb' }, { t: '(ctx) => ', c: '#9ca3af' }, { t: 'Solution', c: '#22d3ee' }, { t: '(', c: '#9ca3af' }],
  [{ t: '    from: ', c: '#9ca3af' }, { t: 'idea', c: '#e5e7eb' }, { t: ',', c: '#9ca3af' }],
  [{ t: '    practical: ', c: '#9ca3af' }, { t: 'true', c: '#818cf8' }, { t: ',', c: '#9ca3af' }],
  [{ t: '  );', c: '#9ca3af' }],
  [{ t: '}', c: '#9ca3af' }],
];

export function HeroVisual() {
  const reduce = useReducedMotion();
  const float = (d: number, dy = 8) => (reduce ? {} : { animate: { y: [0, -dy, 0] }, transition: { duration: 6 + d, repeat: Infinity, ease: 'easeInOut' as const } });

  return (
    <div className="relative mx-auto aspect-[5/5] w-full max-w-[520px]" role="img" aria-label="Illustration of a code editor showing a Flutter widget describing Abdul Wali, with a phone outline and floating code symbols">
      {/* orbit rings */}
      <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#6366f1" stopOpacity=".7" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity=".1" />
          </linearGradient>
          <radialGradient id="core" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#6366f1" stopOpacity=".35" />
            <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="250" cy="250" r="240" fill="url(#core)" />
        <circle cx="250" cy="250" r="210" fill="none" stroke="url(#ring)" strokeWidth="1" strokeDasharray="2 7" />
        <circle cx="250" cy="250" r="160" fill="none" stroke="rgba(255,255,255,.06)" />
        <motion.g style={{ originX: '250px', originY: '250px' }} animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}>
          <circle cx="250" cy="40" r="4" fill="#22d3ee" />
          <circle cx="460" cy="250" r="3" fill="#818cf8" />
        </motion.g>
      </svg>

      {/* editor window */}
      <motion.div {...float(0, 6)} className="absolute left-[4%] top-[16%] w-[84%] overflow-hidden rounded-2xl border border-line bg-ink-card/90 shadow-[0_30px_80px_-30px_rgba(99,102,241,0.55)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-cyan/70" />
          <span className="ml-3 font-mono text-[10px] text-fg-dim">lib/developer.dart</span>
        </div>
        <pre className="overflow-hidden px-4 py-4 font-mono text-[8px] leading-[1.75] min-[400px]:text-[10px] sm:text-[11.5px]">
          {lines.map((ln, i) => (
            <motion.div key={i} className="flex whitespace-pre" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.07 }}>
              <span className="mr-3 w-4 select-none text-right text-fg-dim/60">{i + 1}</span>
              {ln.map((tok, j) => <span key={j} style={{ color: tok.c }}>{tok.t}</span>)}
              {i === lines.length - 1 && <span className="caret ml-0.5 inline-block h-[1.1em] w-[6px] translate-y-[2px] bg-cyan" />}
            </motion.div>
          ))}
        </pre>
      </motion.div>

      {/* phone outline: widget tree preview */}
      <motion.div {...float(1.5, 10)} className="absolute bottom-[4%] right-[2%] w-[30%] rounded-[22px] border border-indigo/40 bg-ink p-2 shadow-2xl">
        <div className="rounded-[16px] border border-line bg-gradient-to-b from-indigo/20 to-ink-card p-2.5">
          <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/20" />
          <div className="h-2 w-3/4 rounded bg-white/25" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded bg-white/10" />
          <div className="mt-3 grid grid-cols-3 gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`aspect-square rounded-md ${i === 4 ? 'bg-cyan/70' : 'bg-white/10'}`} />
            ))}
          </div>
          <div className="mt-3 h-4 rounded-md bg-indigo" />
        </div>
      </motion.div>

      {/* floating symbols */}
      <motion.span {...float(0.7, 12)} className="absolute right-[6%] top-[6%] rounded-lg border border-line bg-ink-card px-2.5 py-1.5 font-mono text-sm text-cyan">{'</>'}</motion.span>
      <motion.span {...float(2.2, 10)} className="absolute bottom-[14%] left-[2%] rounded-lg border border-line bg-ink-card px-2.5 py-1.5 font-mono text-sm text-indigo-soft">{'{ }'}</motion.span>
      <motion.div {...float(1.1, 7)} className="absolute bottom-[10%] left-[20%] rounded-lg border border-line bg-ink-card/95 px-3 py-2 font-mono text-[10px] text-fg-muted sm:text-[11px]">
        <span className="text-cyan">$</span> flutter run <span className="text-indigo-soft">--release</span>
      </motion.div>
    </div>
  );
}
