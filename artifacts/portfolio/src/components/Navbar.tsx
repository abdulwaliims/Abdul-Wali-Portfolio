import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/portfolio';
import { useActiveSection } from '@/hooks/useActiveSection';

const ids = navItems.map((n) => n.id);

export function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'glass border-b border-line' : 'border-b border-transparent'}`}>
      <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between">
        <a href="#home" className="group flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.18em] text-fg" data-testid="link-logo">
          <span className="grid h-7 w-7 place-items-center rounded-lg border border-indigo/40 bg-indigo/10 font-mono text-[11px] tracking-normal text-cyan transition-transform group-hover:rotate-[-6deg]" aria-hidden="true">AW</span>
          ABDUL WALI
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm transition-colors ${active === item.id ? 'text-fg' : 'text-fg-muted hover:text-fg'}`}
                data-testid={`link-nav-${item.id}`}
              >
                {active === item.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-lg border border-indigo/30 bg-indigo/10" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          ref={menuButton}
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-line text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          data-testid="button-mobile-menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-line md:hidden"
          >
            <ul className="container-x flex flex-col py-3">
              {navItems.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => {
                      setOpen(false);
                      const section = document.getElementById(item.id);
                      if (section) {
                        section.tabIndex = -1;
                        section.focus({ preventScroll: true });
                      }
                    }}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-3 font-display text-lg ${active === item.id ? 'bg-indigo/10 text-fg' : 'text-fg-muted'}`}
                    data-testid={`link-mobile-${item.id}`}
                  >
                    {item.label}
                    <span className="font-mono text-xs text-fg-dim">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
