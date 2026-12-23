'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, ViewTransition } from 'react';
import { paint } from './frame';
import Preview from './preview';

/** Every section as a list, and one stage that shows an element from whichever you point at, reach with Tab or scroll to. */
export default function Contents({ pages, tokens }) {
  const list = useRef(null), wait = useRef(null);
  const [[now, before], show] = useState([0]); // the section on the stage, and the one it is covering

  // Waiting a moment keeps the stage from flickering through every colour on the way past.
  const pick = at => {
    clearTimeout(wait.current);
    wait.current = setTimeout(() => show(([now, before]) => at === now ? [now, before] : [at, now]), 140);
  };
  useEffect(() => {
    const middle = new IntersectionObserver(rows => {
      for (const { isIntersecting, target } of rows) if (isIntersecting && !list.current.matches(':hover, :focus-within')) pick([...list.current.children].indexOf(target));
    }, { rootMargin: '-50% 0px' });
    for (const row of list.current.children) middle.observe(row);
    return () => { middle.disconnect(); clearTimeout(wait.current); };
  }, []);

  return (
    <div className="contents">
      <ul ref={list}>
        {pages.map(({ slug, title, ink, count, names }, i) => (
          <li key={slug} className={i === now ? 'now' : undefined} style={paint(ink)} onPointerEnter={() => pick(i)} onFocus={() => pick(i)}>
            <Link href={`/${slug}`}><b>{title}</b><span>{count}</span><small aria-hidden="true">{names}</small></Link>
          </li>
        ))}
      </ul>
      <div className="stand">
        {[before, now].filter(at => at !== undefined).map(at => {
          const { slug, ink, room, flow, bleed, cover: { title, code, show } } = pages[at];
          return (
            <ViewTransition key={slug} name={at === now ? `page-${slug}` : undefined} share="grow" default="none">
              <div style={{ ...paint(ink), '--room': `${room}px` }}><Preview title={`${title} demo`} code={code} show={show} height={0} tokens={tokens} ink={ink} field flow={flow} bleed={bleed} /></div>
            </ViewTransition>
          );
        })}
      </div>
    </div>
  );
}
