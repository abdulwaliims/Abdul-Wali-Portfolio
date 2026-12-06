import { useEffect, useState } from 'react';
import { CV_PATH } from '@/data/portfolio';

export const cvUrl = `${import.meta.env.BASE_URL}${CV_PATH}`;

/**
 * Checks whether a real PDF exists at public/cv/AbdulWali_CV.pdf.
 * The dev server/SPA hosts may answer missing files with index.html,
 * so we require a PDF content type rather than just a 200.
 */
export function useCvAvailable() {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    let cancelled = false;
    fetch(cvUrl, { method: 'HEAD', cache: 'no-store' })
      .then((res) => {
        const type = res.headers.get('content-type') ?? '';
        if (!cancelled) setAvailable(res.ok && type.toLowerCase().includes('pdf'));
      })
      .catch(() => !cancelled && setAvailable(false));
    return () => { cancelled = true; };
  }, []);
  return available;
}
