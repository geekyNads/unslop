import Link from 'next/link';
import { ViewTransition } from 'react';
import { loadPages, read } from '../scripts/lib.mjs';
import { paint } from './frame';
import Preview from './preview';
import Search from './search';

export default function Home() {
  const pages = loadPages(), tokens = read('tokens.css').trim();
  const index = pages.flatMap(({ slug, title, entries }) => entries.map(entry => [entry.title, `/${slug}#${entry.id}`, title, entry.also ?? '']));
  return (
    <main className="wall">
      <div className="tile lead">
        <h1>{index.length} interface elements that don’t look AI&#8209;generated</h1>
        <p>Try each one here. Then copy its code, or a prompt written for Claude Code, Codex, Copilot, Cursor or Gemini.</p>
        <Search index={index} className="find">Find an element</Search>
      </div>
      {pages.map(({ slug, title, ink, tile, cover, kind, bleed, entries }) => {
        const [w, h] = tile.split('x'), demo = entries.find(({ id }) => id === cover) ?? entries[0];
        return (
          <ViewTransition key={slug} name={`page-${slug}`} share="grow" default="none">
            <section className="tile" style={{ ...paint(ink), '--w': w, '--h': h }}>
              <h2><Link href={`/${slug}`}>{title}</Link><span>{entries.length}</span></h2>
              <Preview title={`${demo.title} demo`} code={demo.code} show={demo.show} height={0} tokens={tokens} ink={ink} field flow={kind === 'techniques'} bleed={bleed} />
            </section>
          </ViewTransition>
        );
      })}
    </main>
  );
}
