'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { paint } from './frame';
import { remember } from './remember';

let waiting, moving; // timers that last the whole visit, however many pages that takes in

/** Asks for a star on GitHub, 4 seconds after somebody starts looking round: first in the middle of the screen, then out of the way in the corner. Once they've answered it never asks again. */
export default function Star() {
  const page = usePathname(), [at, setAt] = useState(); // nowhere, then the 'middle', then the 'corner'
  // Starts again whenever the pointer moves over the card, so it doesn't slip away from somebody about to press a button.
  const moveSoon = () => { clearTimeout(moving); moving = setTimeout(setAt, 2500, at => at && 'corner'); };

  useEffect(() => {
    // A dialog or the menu covers the page, so let them finish with it first.
    const show = () => {
      if (document.querySelector('dialog[open], :popover-open')) setTimeout(show, 1000);
      else if (!remember('star')) { setAt('middle'); moveSoon(); }
    };
    const start = () => { waiting ??= setTimeout(show, 4000); };
    if (page !== '/') start();
    const signs = ['scroll', 'click'];
    for (const sign of signs) addEventListener(sign, start, { once: true, capture: true, passive: true });
    return () => { for (const sign of signs) removeEventListener(sign, start, { capture: true }); };
  }, [page]);

  const answer = () => { remember('star', 'answered'); setAt(); };
  return (
    <div aria-live="polite">
      {at && (
        <section className={`star ${at}`} style={paint('ink')} aria-label="Star unslop. on GitHub" onPointerMove={moveSoon} onKeyDown={event => { if (event.key === 'Escape') answer(); }}>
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
