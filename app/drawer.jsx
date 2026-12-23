'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { agents, promptFor } from '../scripts/agents.mjs';

// The agent someone picked last. With cookies blocked, storage throws and the choice just isn't remembered.
const remember = id => { try { if (id) localStorage.setItem('agent', id); return localStorage.getItem('agent'); } catch {} };

/** The prompt for each agent and the code, for one element. */
export function Handoff({ entry, rules, start, children }) {
  const text = useRef(null), [tab, setTab] = useState(start ?? agents[0].id), [message, setMessage] = useState('');
  const isCode = tab === 'code', body = isCode ? entry.code : promptFor(tab, entry, rules);

  useEffect(() => { const saved = remember(); if (!start && agents.some(({ id }) => id === saved)) setTab(saved); }, [start]);
  const choose = id => { setTab(id); setMessage(''); if (id !== 'code') remember(id); };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(body);
      setMessage('Copied');
    } catch {
      getSelection().selectAllChildren(text.current); // clipboard blocked, so leave the text selected
      setMessage('Press Ctrl+C or ⌘C');
    }
  };
  return (
    <div className="handoff">
      <fieldset className="tabs">
        <legend>Prompt for</legend>
        {[...agents, { id: 'code', name: 'Code' }].map(({ id, name }) => (
          <label key={id} className={id === 'code' ? 'apart' : undefined}><input type="radio" name="tab" value={id} checked={tab === id} onChange={() => choose(id)} />{name}</label>
        ))}
      </fieldset>
      <pre ref={text} className={isCode ? 'code' : undefined} tabIndex={0} aria-label={isCode ? 'Code' : 'Prompt'}>{body}</pre>
      <footer>
        <button type="button" className="u-btn main" onClick={copy}>{message || (isCode ? 'Copy code' : 'Copy prompt')}</button>
        <span role="status" className="sr">{message}</span>
        <p>{isCode ? <>Paste the <a href="/tokens">colour tokens</a> into your page once, then this works as it is.</> : 'Paste it into your agent, inside your own project.'}</p>
        {children}
      </footer>
    </div>
  );
}

/** The same, sliding in over a section page. */
export default function Drawer({ entry, start, rules, total, onClose }) {
  const dialog = useRef(null);
  useEffect(() => { if (entry && !dialog.current.open) dialog.current.showModal(); }, [entry]);
  if (!entry) return null;

  const { count, by = [] } = entry.found ?? {};
  return (
    <dialog className="drawer" ref={dialog} aria-labelledby="drawer-title" onClose={onClose}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="drawer-in">
        <header><h2 id="drawer-title">{entry.title}</h2><button type="button" className="u-btn" onClick={() => dialog.current.close()}>Close</button></header>
        <Handoff entry={entry} rules={rules} start={start}>
          {count && <p>Also in {count} of <a href="/libraries">the {total.toLocaleString('en')} libraries we studied</a>, such as {by.map(([name, url], i) => <Fragment key={url}>{!i ? '' : i === by.length - 1 ? ' and ' : ', '}<a href={url}>{name}</a></Fragment>)}.</p>}
        </Handoff>
      </div>
    </dialog>
  );
}
