import Link from 'next/link';
import { loadPages } from '../scripts/lib.mjs';
import { paint } from './frame';
import Search from './search';
import '../tokens.css';
import './globals.css';

export const metadata = {
  title: 'unslop',
  description: 'Interface elements that don’t look AI-generated, each with a live demo, its code and a prompt for your coding agent.',
};

export default function RootLayout({ children }) {
  const pages = loadPages();
  const index = pages.flatMap(({ slug, title, entries }) => entries.map(entry => [entry.title, `/${slug}#${entry.id}`, title, entry.also ?? '']));
  return (
    <html lang="en">
      <head><link rel="preload" href="/schibsted-grotesk.woff2" as="font" type="font/woff2" crossOrigin="" /></head>
      <body>
        <header className="bar">
          <Link href="/" className="mark">unslop</Link>
          <nav aria-label="Site">
            <button type="button" className="u-btn" popoverTarget="sections">Sections</button>
            <Search index={index}>Search</Search>
          </nav>
          <div popover="auto" id="sections" className="sections">
            {pages.map(({ slug, title, ink }) => <Link key={slug} href={`/${slug}`} style={paint(ink)}>{title}</Link>)}
          </div>
        </header>
        {children}
        <footer className="foot">
          <p>Free to use under the MIT licence.</p>
          <nav aria-label="More"><Link href="/libraries">The libraries we studied</Link><Link href="/tokens">Colour tokens</Link></nav>
        </footer>
      </body>
    </html>
  );
}
