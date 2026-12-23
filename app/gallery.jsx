'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { agents } from '../scripts/agents.mjs';
import Drawer from './drawer';
import Preview from './preview';

const names = [...agents.map(({ id }) => id), 'code'];

function Plate({ entry, look, here, onOpen }) {
  const [before, setBefore] = useState(false);
  const { id, title, summary, code, slop, height, show, span } = entry;
  return (
    <section id={id} className={here ? 'plate here' : 'plate'} style={{ '--span': span }}>
      <Preview title={`${title} demo`} code={before ? slop : code} show={before ? undefined : show} height={height} {...look} />
      <div className="caption">
        <h2><Link href={`#${id}`} prefetch={false}>{title}</Link></h2>
        <p>{summary}</p>
        <div className="acts">
          <button type="button" className="u-btn" onClick={() => onOpen(entry)}>Prompt<span className="sr"> for {title}</span></button>
          <button type="button" className="u-btn" onClick={() => onOpen(entry, 'code')}>Code<span className="sr"> for {title}</span></button>
        </div>
        {slop && <label className="before"><input type="checkbox" checked={before} onChange={event => setBefore(event.target.checked)} />Show the generic version</label>}
      </div>
    </section>
  );
}

export default function Gallery({ entries, rules, total, ...look }) {
  const [entry, setEntry] = useState(null);
  const [agent, setAgent] = useState(names[0]); // one choice for the whole site
  const [tab, setTab] = useState(names[0]);
  const [here, setHere] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('agent');
    if (names.includes(saved)) setAgent(saved);
  }, []);
  // Next changes the address without updating the browser's :target, so find the element it points to here.
  useEffect(() => {
    const mark = () => queueMicrotask(() => setHere(location.hash.slice(1))); // Next is still rendering when the address changes
    mark();
    window.navigation?.addEventListener('currententrychange', mark);
    return () => window.navigation?.removeEventListener('currententrychange', mark);
  }, []);
  const choose = id => {
    setTab(id);
    if (id !== 'code') { setAgent(id); localStorage.setItem('agent', id); }
  };

  return (
    <main className="plates">
      {entries.map(item => <Plate key={item.id} entry={item} look={look} here={item.id === here} onOpen={(next, to) => { setTab(to ?? agent); setEntry(next); }} />)}
      <Drawer entry={entry} tab={tab} setTab={choose} rules={rules} total={total} onClose={() => setEntry(null)} />
    </main>
  );
}
