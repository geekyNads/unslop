'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { paint } from './frame';
import { remember } from './remember';

let waiting; // one wait for the whole visit, however many pages that takes in

/** Asks for a star on GitHub, 11 seconds after somebody starts looking round. Once they've answered it never asks again. */
export default function Star() {
  const page = usePathname(), [open, setOpen] = useState(false);

  useEffect(() => {
    // A dialog makes the rest of the page unusable, so let them finish with it first.
    const show = () => {
      const dialog = document.querySelector('dialog[open]');
      if (dialog) dialog.addEventListener('close', show, { once: true });
      else if (!remember('star')) setOpen(true);
    };
    const start = () => { waiting ??= setTimeout(show, 11_000); };
    if (page !== '/') start();
    const signs = ['scroll', 'click'];
    for (const sign of signs) addEventListener(sign, start, { once: true, capture: true, passive: true });
    return () => { for (const sign of signs) removeEventListener(sign, start, { capture: true }); };
  }, [page]);

  const answer = () => { remember('star', 'answered'); setOpen(false); };
  return (
    <div aria-live="polite">
      {open && (
        <section className="star" style={paint('ink')} aria-label="Star unslop. on GitHub" onKeyDown={event => { if (event.key === 'Escape') answer(); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6l-5.8 3.1 1.1-6.5L2.6 9.6l6.5-.9z" /></svg>
          <p>If you like this, star it on GitHub</p>
          <div>
            <a className="u-btn main" href="https://github.com/geekyNads/unslop" target="_blank" rel="noopener" onClick={answer}>Star on GitHub</a>
            <button type="button" className="u-btn" onClick={answer}>No thanks</button>
          </div>
        </section>
      )}
    </div>
  );
}
