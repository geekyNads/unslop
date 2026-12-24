'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, ViewTransition } from 'react';
import { paint } from './frame';
import Preview from './preview';

/** Every section as a list, and one stage that shows an element from whichever you point at, reach with Tab or scroll to. */
export default function Contents({ groups, tokens }) {
  const list = useRef(null), wait = useRef(null), router = useRouter(), pages = groups.flatMap(([, rows]) => rows);
  const [[now, before], show] = useState([0]); // the section on the stage, and the one it is covering

  // Waiting a moment keeps the stage from flickering through every colour on the way past.
  const pick = (at, aimed) => {
    clearTimeout(wait.current);
    wait.current = setTimeout(() => {
      show(([now, before]) => at === now ? [now, before] : [at, now]);
      if (aimed) router.prefetch(`/${pages[at].slug}`); // only the page someone is heading for, not all of them
    }, 140);
  };
  useEffect(() => {
    const rows = [...list.current.querySelectorAll('li')], middle = new IntersectionObserver(seen => {
      for (const { isIntersecting, target } of seen) if (isIntersecting && !list.current.matches(':hover, :focus-within')) pick(rows.indexOf(target));
    }, { rootMargin: '-50% 0px' });
    for (const row of rows) middle.observe(row);
    return () => { middle.disconnect(); clearTimeout(wait.current); };
  }, []);

  return (
    <div className="contents">
      <div ref={list}>
        {groups.map(([group, rows]) => (
          <section key={group}>
            <h3>{group}</h3>
            <ul>
              {rows.map(row => {
                const { slug, title, ink, count, names } = row, i = pages.indexOf(row);
                return (
                  <li key={slug} className={i === now ? 'now' : undefined} style={paint(ink)} onPointerEnter={() => pick(i, true)} onFocus={() => pick(i, true)}>
                    <Link href={`/${slug}`} prefetch={false}><b>{title}</b><span>{count}</span><small aria-hidden="true">{names}</small></Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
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
