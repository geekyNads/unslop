'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, useTransition } from 'react';

let list; // both search buttons share one copy
const load = () => list ??= fetch('/search.json').then(reply => reply.json()).catch(() => list = null); // null lets the next try fetch again

/** Finds any element by name, or by what it does. Opens with the button, "/" or Ctrl+K. */
export default function Search({ children, className }) {
  const dialog = useRef(null), chosen = useRef(null), router = useRouter(), [going, start] = useTransition();
  const [index, setIndex] = useState(), [query, setQuery] = useState(''), [at, setAt] = useState(0);

  const found = useMemo(() => {
    const text = query.trim().toLowerCase().replaceAll("'", '’'), words = text.split(/\s+/);
    return (index ?? []).flatMap(([title, href, page, also, summary]) => {
      const lower = title.toLowerCase(), names = `${lower} ${page} ${also}`.toLowerCase(), named = words.every(word => names.includes(word));
      if (!named && !words.every(word => `${names} ${summary.toLowerCase()}`.includes(word))) return [];
      // When only another name matches ("snackbar" for a toast) or only the summary, show it, so the result makes sense.
      const name = named && !lower.includes(text) && also.split(', ').find(other => other.toLowerCase().includes(text));
      return { title, href, page, name, summary: !named && summary, rank: lower === text ? 0 : lower.startsWith(text) ? 1 : `, ${also.toLowerCase()}`.includes(`, ${text}`) ? 2 : named ? 3 : 4 };
    }).sort((a, b) => a.rank - b.rank).slice(0, 40);
  }, [index, query]);

  const open = () => { dialog.current.showModal(); load().then(setIndex); };
  useEffect(() => {
    const key = event => {
      const typing = event.target.closest?.('input, textarea, select, [contenteditable]');
      if ((event.key === '/' && !typing) || (event.key === 'k' && (event.metaKey || event.ctrlKey))) {
        event.preventDefault();
        if (!document.querySelector('dialog[open]')) open();
      }
    };
    if (className) return; // only the button in the bar listens for keys
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [className]);
  useEffect(() => { document.getElementById(`${className ?? 'bar'}-hit-${at}`)?.scrollIntoView({ block: 'nearest' }); }, [at, className]);

  const go = hit => { if (hit) { dialog.current.close(); chosen.current = hit.href.split('#')[1]; start(() => router.push(hit.href)); } };
  // Once we're there, carry on from the element that was found.
  useEffect(() => { if (!going && chosen.current) { document.getElementById(chosen.current)?.querySelector('h2 a').focus({ preventScroll: true }); chosen.current = null; } }, [going]);
  const keys = event => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && found.length) { event.preventDefault(); setAt((at + step + found.length) % found.length); }
    if (event.key === 'Enter') { event.preventDefault(); go(found[at]); }
  };
  const id = className ?? 'bar';
  return (
    <>
      <button type="button" className={className ?? 'u-btn'} onPointerEnter={load} onClick={open}>{children}</button>
      <dialog className="search" ref={dialog} aria-label="Find an element" onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <input type="search" role="combobox" aria-expanded="true" aria-controls={`${id}-hits`} aria-activedescendant={found[at] ? `${id}-hit-${at}` : undefined} aria-label="Find an element"
          placeholder="Try calendar, toast or chart" autoFocus onFocus={event => event.target.select()} value={query} onKeyDown={keys} onChange={event => { setQuery(event.target.value); setAt(0); }} />
        <ul role="listbox" id={`${id}-hits`} aria-label="Elements">
          {found.map((hit, i) => (
            <li key={hit.href} id={`${id}-hit-${i}`} role="option" aria-selected={i === at} onClick={() => go(hit)} onPointerMove={() => setAt(i)}><b>{hit.title}</b>{hit.name && <i>{hit.name}</i>}<span>{hit.page}</span>{hit.summary && <small>{hit.summary}</small>}</li>
          ))}
        </ul>
        {index && !found.length && <p>Nothing matches “{query}”. Try a plainer word, such as list, date or menu.</p>}
        {index === null && <p>The list didn’t load. Check your connection, then close this and open it again.</p>}
      </dialog>
    </>
  );
}
