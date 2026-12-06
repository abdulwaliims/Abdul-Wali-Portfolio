import { useState } from 'react';
import { UserRound } from 'lucide-react';
import { profilePhoto } from '@/data/portfolio';

export function ProfilePhoto() {
  const [failed, setFailed] = useState(false);
  const hasPhoto = Boolean(profilePhoto.src) && !failed;
  return (
    <div className="card flex items-center gap-5 p-5" data-testid="profile-photo">
      <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-2xl border border-dashed border-indigo/50 bg-gradient-to-br from-indigo/15 to-cyan/5">
        {hasPhoto ? (
          <img
            src={`${import.meta.env.BASE_URL}${profilePhoto.src!.replace(/^\/+/, '')}`}
            alt={profilePhoto.alt}
            width={96}
            height={96}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : <UserRound className="h-10 w-10 text-cyan/70" aria-hidden="true" />}
      </div>
      <div className="min-w-0">
        <p className="font-display text-base font-semibold text-fg">Abdul Wali</p>
        <p className="mt-1 text-sm text-fg-muted">
          {hasPhoto ? 'Software Engineering Student' : failed ? 'Profile photo could not be loaded.' : 'Profile photo coming soon.'}
        </p>
        {!hasPhoto && <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">Photo placeholder</p>}
      </div>
    </div>
  );
}
