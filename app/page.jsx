import Link from 'next/link';
import { grouped, loadLibraries, loadPages, read } from '../scripts/lib.mjs';
import Contents from './contents';
import { Handoff } from './drawer';
import { paint } from './frame';
import Opening from './opening';
import Preview from './preview';
import Search from './search';

// What stands on the shelf, and how much room each needs.
const shelf = [['event-card', 330], ['seat-picker', 400], ['gauge', 320], ['lock-screen', 340], ['weather-card', 420]];

export default function Home() {
  const pages = loadPages(), { apps, total } = loadLibraries(), tokens = read('tokens.css').trim(), look = { tokens, ink: 'marigold', field: true };
  const all = pages.flatMap(({ slug, title, rules, entries }) => entries.map(entry => ({ ...entry, page: title, rules, href: `/${slug}#${entry.id}` })));
  const find = id => all.find(entry => entry.id === id), elements = pages.filter(({ kind }) => kind === 'elements'), example = find('delete-dialog');
  const count = elements.reduce((sum, { entries }) => sum + entries.length, 0);
  return (
    <main>
      <Opening>
        <div className="lead">
          <h1>{count.toLocaleString('en')} interface elements that don’t look AI&#8209;generated</h1>
          <p>Try each one here. Then copy its code, or a prompt written for Claude Code, Codex, Copilot, Cursor or Gemini.</p>
          <Search className="find">Find an element</Search>
        </div>
        <ul className="shelf" style={paint('marigold')}>
          {shelf.map(([id, width]) => {
            const { title, code, href } = find(id);
            return <li key={id} style={{ '--w': `${width}px` }}><Preview title={`${title} demo`} code={code} height={560} {...look} /><Link href={href}>{title}</Link></li>;
          })}
        </ul>
      </Opening>
      <section className="take" style={paint('cobalt')}>
        <div>
          <h2>Take the prompt, or take the code</h2>
          <p>A prompt says what to build, how it behaves, what to avoid and when it’s done. Paste it into your agent and it works with the components and colours you already have.</p>
          <Preview title={`${example.title} demo`} code={example.code} show={example.show} height={340} tokens={tokens} ink="cobalt" />
        </div>
        <Handoff entry={{ code: example.code, brief: example.brief, extra: example.extra }} rules={example.rules} />
      </section>
      <section className="every">
        <h2>{elements.length} sections of elements and {pages.length - elements.length} of techniques</h2>
        <p>The first 342 came from going through <Link href="/libraries">{total.toLocaleString('en')} UI libraries</Link>. The rest came from the component lists of {apps.length} apps with public code, such as Home Assistant and Lichess, and from our own ideas. We designed and wrote every one ourselves.</p>
        <Contents tokens={tokens} groups={grouped(pages).map(([group, pages]) => [group, pages.map(({ slug, title, ink, kind, bleed, cover, room, entries }) => {
          const { title: name, code, show } = entries.find(({ id }) => id === cover);
          return { slug, title, ink, room, flow: kind === 'techniques', bleed, count: entries.length, names: entries.slice(0, 9).map(entry => entry.title).join(', '), cover: { title: name, code, show } };
        })])} />
      </section>
    </main>
  );
}
