import { useEffect, useState } from 'react';

/** Tracks which section id is currently in the reading zone of the viewport. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const probe = window.innerHeight * 0.35;
      let current = ids[0];
      // Include sections without a menu item so a preceding item is not
      // incorrectly highlighted while the visitor reads Certifications/GitHub.
      for (const el of document.querySelectorAll<HTMLElement>('main section[id]')) {
        if (el.getBoundingClientRect().top <= probe) current = el.id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);
  return active;
}
