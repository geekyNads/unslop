import Link from 'next/link';
import { loadLibraries, loadPages } from '../../scripts/lib.mjs';
import { paint } from '../frame';
import Filter from './filter';

export const metadata = { title: 'Libraries', description: 'The UI libraries we went through to find every element people build.' };

const notes = {
  'Not open source, despite public code': 'You can read the code, but the licence limits what you may do with it.',
  'No clear licence found': 'With no licence you have no permission to reuse the code, so ask the author first.',
};
const anchor = group => group.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function Libraries() {
  const { groups, apps, found, total } = loadLibraries(), number = n => n.toLocaleString('en');
  const elements = loadPages().filter(({ kind }) => kind === 'elements').flatMap(({ slug, entries }) => entries.map(({ id, title }) => ({ title, href: `/${slug}#${id}`, count: found[title]?.count ?? 0 })));
  const common = elements.toSorted((a, b) => b.count - a.count).slice(0, 24);
  return (
    <div style={paint('ink')}>
      <header className="top">
        <h1 style={{ '--chars': 9 }}>Libraries</h1>
        <div>
          <p>We went through {number(total)} UI libraries to find the elements people build, which gave us the first 342. For the rest, we read the component lists of <Link href="#apps" prefetch={false}>{apps.length} apps with public code</Link> and added ideas of our own. We designed and wrote every one ourselves. No code or artwork here comes from any of them.</p>
        </div>
        <nav aria-label="On this page"><ul>{Object.keys(groups).map(group => <li key={group}><Link href={`#${anchor(group)}`} prefetch={false}>{group.replace(/ \(.*\)$/, '')}</Link></li>)}</ul></nav>
      </header>
      <main className="libs">
        <section aria-labelledby="common">
          <h2 id="common">What most of them have</h2>
          <p>How many of the {number(total)} have each element. We counted file and folder names, so the numbers are close, not exact.</p>
          <ol>{common.map(({ title, href, count }) => <li key={href}><Link href={href}>{title}</Link><span style={{ '--share': count / common[0].count }}>{number(count)}</span></li>)}</ol>
        </section>
        <Filter total={total} />
        {Object.entries(groups).map(([group, rows]) => (
          <section key={group} id={anchor(group)} data-group={group}>
            <h2>{group}</h2>
            {notes[group] && <p>{notes[group]}</p>}
            <ul>{rows.map(([name, url, licence, old]) => <li key={url}><a href={url}>{name}</a> <span>{[licence, old && 'unmaintained'].filter(Boolean).join(', ')}</span></li>)}</ul>
          </section>
        ))}
        <p>A † means the licence couldn’t be read from the repository, so check it before you use the code.</p>
        <section id="apps">
          <h2>Apps we read for the rest</h2>
          <p>We read the names of their components, to see what real products need that libraries leave out. We took nothing else.</p>
          <ul>{apps.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
        </section>
      </main>
    </div>
  );
}
