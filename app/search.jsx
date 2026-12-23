'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, useTransition } from 'react';

/** Finds any element by name. Opens with the button, "/" or Ctrl+K. */
export default function Search({ index, children, className }) {
  const dialog = useRef(null), chosen = useRef(null), router = useRouter(), [going, start] = useTransition();
  const [query, setQuery] = useState(''), [at, setAt] = useState(0);

  const found = useMemo(() => {
    const text = query.trim().toLowerCase().replaceAll("'", '’'), words = text.split(/\s+/);
    return index.filter(([title, , page, also]) => words.every(word => `${title} ${page} ${also}`.toLowerCase().includes(word))).map(([title, href, page, also]) => {
      // When only another name matches ("snackbar" for a toast), show it, so the result makes sense.
      const name = title.toLowerCase().includes(text) ? '' : also.split(', ').find(other => other.toLowerCase().includes(text));
      return { title, href, page, name, rank: title.toLowerCase() === text ? 0 : title.toLowerCase().startsWith(text) ? 1 : `, ${also.toLowerCase()}`.includes(`, ${text}`) ? 2 : 3 };
    }).sort((a, b) => a.rank - b.rank).slice(0, 40);
  }, [index, query]);

  useEffect(() => {
    const key = event => {
      const typing = event.target.closest?.('input, textarea, select, [contenteditable]');
      if ((event.key === '/' && !typing) || (event.key === 'k' && (event.metaKey || event.ctrlKey))) {
        event.preventDefault();
        if (!document.querySelector('dialog[open]')) dialog.current.showModal();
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
      <button type="button" className={className ?? 'u-btn'} onClick={() => dialog.current.showModal()}>{children}</button>
      <dialog className="search" ref={dialog} aria-label="Find an element" onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <input type="search" role="combobox" aria-expanded="true" aria-controls={`${id}-hits`} aria-activedescendant={found[at] ? `${id}-hit-${at}` : undefined} aria-label="Find an element"
          placeholder="Try calendar, toast or chart" autoFocus onFocus={event => event.target.select()} value={query} onKeyDown={keys} onChange={event => { setQuery(event.target.value); setAt(0); }} />
        <ul role="listbox" id={`${id}-hits`} aria-label="Elements">
          {found.map((hit, i) => (
            <li key={hit.href} id={`${id}-hit-${i}`} role="option" aria-selected={i === at} onClick={() => go(hit)} onPointerMove={() => setAt(i)}><b>{hit.title}</b>{hit.name && <i>{hit.name}</i>}<span>{hit.page}</span></li>
          ))}
        </ul>
        {!found.length && <p>Nothing is called “{query}”. Try a plainer word, such as list, date or menu.</p>}
      </dialog>
    </>
  );
}
