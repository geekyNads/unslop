'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const id = Math.random().toString(36).slice(2); // made up for this visit, and never stored in the browser
let next; // the timer for checking in again

// Like the counter in an old car. A digit that changes rolls up, and the one it replaces goes out of the top.
const Wheels = ({ now, was }) => (
  <span className="wheels">
    {[...now].map((digit, i) => {
      const old = was?.at(i - now.length); // lined up from the right, so 9 can turn into 10
      return <i key={i}><b key={digit} data-was={old === digit ? undefined : old}>{digit}</b></i>;
    })}
  </span>
);

/** Every view of the site so far, and how many people have it on screen. Nothing shows where there's no functions/api/views.js to ask. */
export default function Views() {
  const page = usePathname(), [[now, was], show] = useState([]);

  useEffect(() => {
    if (navigator.webdriver) return; // a browser driven by a script isn't somebody looking
    let view = true; // a page counts once, when it's first seen
    const check = async () => {
      clearTimeout(next);
      const gone = document.hidden;
      if (gone && view) return; // opened in the background, and not looked at yet
      const body = JSON.stringify({ id, view, gone });
      view = false;
      try {
        const reply = await fetch('/api/views', { method: 'POST', keepalive: true, body });
        if (gone || !reply.ok) return;
        const counts = await reply.json();
        show(([now]) => [counts, now]);
        clearTimeout(next);
        next = setTimeout(check, 60_000);
      } catch {} // nobody to ask, so leave it until they open another page or come back to this one
    };
    check();
    document.addEventListener('visibilitychange', check);
    return () => { clearTimeout(next); document.removeEventListener('visibilitychange', check); };
  }, [page]);

  if (!now) return null;
  const pad = views => String(views).padStart(6, 0);
  return (
    <p className="views">
      <span className="sr">{now.views.toLocaleString('en')} views all time, {now.here} watching now</span>
      <span aria-hidden="true"><Wheels now={pad(now.views)} was={was && pad(was.views)} /> views all time</span>
      <span aria-hidden="true"><Wheels now={String(now.here)} was={was && String(was.here)} /> watching now</span>
    </p>
  );
}
