import { ArrowUp, Mail } from 'lucide-react';
import { navItems, profile } from '@/data/portfolio';
import { ExternalLink } from '@/components/ExternalLink';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';

export function Footer() {
  const year = new Date().getFullYear();
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.history.replaceState(window.history.state, '', '#home');
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.getElementById('hero-title')?.focus({ preventScroll: true });
  };
  const social = 'grid h-10 w-10 place-items-center rounded-xl border border-line text-fg-muted transition-all hover:-translate-y-0.5 hover:border-cyan/40 hover:text-cyan';

  return (
    <footer className="relative border-t border-line bg-ink-2">
      <div className="container-x py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-3xl font-bold tracking-[0.06em] text-fg md:text-4xl">ABDUL WALI</p>
            <p className="mt-2 text-sm text-fg-muted">Software Engineering Student | Flutter Developer</p>
            <p className="mt-4 font-mono text-xs text-indigo-soft">“Designed with passion and built with code.”</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {navItems.map((n) => <a key={n.id} href={`#${n.id}`} className="text-fg-muted transition-colors hover:text-fg" data-testid={`link-footer-${n.id}`}>{n.label}</a>)}
          </nav>
        </div>
        <div className="mt-10 flex flex-col-reverse gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-fg-dim" data-testid="text-copyright">&copy; {year} Abdul Wali. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <ExternalLink href={profile.github} className={social} aria-label="GitHub profile (opens in a new tab)" data-testid="link-footer-github"><GithubIcon className="h-4 w-4" /></ExternalLink>
            <ExternalLink href={profile.linkedin} className={social} aria-label="LinkedIn profile (opens in a new tab)" data-testid="link-footer-linkedin"><LinkedinIcon className="h-4 w-4" /></ExternalLink>
            <a href={`mailto:${profile.email}`} className={social} aria-label={`Email ${profile.email}`} data-testid="link-footer-email"><Mail className="h-4 w-4" /></a>
            <button type="button" onClick={toTop} className="ml-2 inline-flex h-10 items-center gap-2 rounded-xl border border-indigo/40 bg-indigo/10 px-4 text-sm text-fg transition-all hover:-translate-y-0.5 hover:bg-indigo/20" data-testid="button-back-to-top">
              <ArrowUp className="h-4 w-4" aria-hidden="true" /> Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
