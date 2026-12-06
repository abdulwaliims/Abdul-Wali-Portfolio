import { useId, useState } from 'react';
import { Download } from 'lucide-react';
import { cvUrl, useCvAvailable } from '@/hooks/useCvAvailable';

export function CvButton() {
  const available = useCvAvailable();
  const tipId = useId();
  const [open, setOpen] = useState(false);

  if (available) {
    return (
      <a href={cvUrl} download="AbdulWali_CV.pdf" className="btn-ghost" data-testid="button-download-cv">
        <Download className="h-4 w-4" aria-hidden="true" /> Download CV
      </a>
    );
  }

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* aria-disabled keeps the button focusable so keyboard users can read the tooltip */}
      <button
        type="button"
        aria-disabled="true"
        aria-describedby={tipId}
        onClick={(e) => e.preventDefault()}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        className="btn cursor-not-allowed border border-dashed border-line bg-transparent text-fg-dim"
        data-testid="button-download-cv"
      >
        <Download className="h-4 w-4" aria-hidden="true" /> Download CV
      </button>
      <span
        id={tipId}
        role="tooltip"
        className={`pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-max max-w-[220px] -translate-x-1/2 rounded-lg border border-line bg-ink-card px-3 py-2 text-center text-xs text-fg-muted shadow-xl transition-all duration-150 ${open ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'}`}
      >
        CV is not available yet. It will be added soon.
      </span>
    </span>
  );
}
