import Link from 'next/link';
import { ViewTransition } from 'react';
import { loadLibraries, loadPages, read } from '../../scripts/lib.mjs';
import { paint } from '../frame';
import Gallery from '../gallery';

export const dynamicParams = false;
export const generateStaticParams = () => loadPages().map(({ slug }) => ({ collection: slug }));

export async function generateMetadata({ params }) {
  const { collection } = await params;
  const { title, intro } = loadPages().find(({ slug }) => slug === collection);
  return { title: `${title}, unslop`, description: intro };
}

export default async function Page({ params }) {
  const { collection } = await params, pages = loadPages();
  const at = pages.findIndex(({ slug }) => slug === collection), next = pages[(at + 1) % pages.length];
  const { slug, title, intro, credit, ink, kind, bleed, rules, entries } = pages[at], { found, total } = loadLibraries();
  return (
    <div style={paint(ink)} key={slug}>
      <ViewTransition name={`page-${slug}`} share="grow" default="none">
        <header className="top">
          <h1 style={{ '--chars': Math.max(title.length, 8) }}>{title}</h1>
          <div>
            <p>{intro}</p>
            {credit && <p>{credit}. The demos, code and prompts are our own.</p>}
          </div>
          <nav aria-label="On this page"><ul>{entries.map(({ id, title: name }) => <li key={id}><Link href={`#${id}`} prefetch={false}>{name}</Link></li>)}</ul></nav>
        </header>
      </ViewTransition>
      <Gallery entries={kind === 'elements' ? entries.map(entry => ({ ...entry, found: found[entry.title] })) : entries} total={total} rules={rules} tokens={read('tokens.css').trim()} ink={ink} flow={kind === 'techniques'} bleed={bleed} />
      <ViewTransition name={`page-${next.slug}`} share="grow" default="none">
        <Link className="next" href={`/${next.slug}`} style={paint(next.ink)}><span>Next section</span>{next.title}</Link>
      </ViewTransition>
    </div>
  );
}
