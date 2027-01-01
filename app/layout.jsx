import Link from 'next/link';
import { grouped, loadPages } from '../scripts/lib.mjs';
import Search from './search';
import Sections from './sections';
import Star from './star';
import Views from './views';
import '../tokens.css';
import './globals.css';

export const metadata = {
  title: { default: 'unslop.', template: '%s, unslop.' },
  description: 'Interface elements that don’t look AI-generated, each with a live demo, its code and a prompt for your coding agent.',
};

export default function RootLayout({ children }) {
  const groups = grouped(loadPages()).map(([group, pages]) => [group, pages.map(({ slug, title, ink }) => ({ slug, title, ink }))]);
  return (
    <html lang="en">
      <head><link rel="preload" href="/schibsted-grotesk.woff2" as="font" type="font/woff2" crossOrigin="" /></head>
      <body>
        <header className="bar">
          <Link href="/" className="mark">unslop.</Link>
          <Views />
          <nav aria-label="Site">
            <button type="button" className="u-btn" popoverTarget="sections">Sections</button>
            <Search>Search</Search>
          </nav>
          <Sections groups={groups} />
        </header>
        {children}
        <footer className="foot">
          <p>Free to use under the MIT licence.</p>
          <nav aria-label="More"><Link href="/libraries">The libraries we studied</Link><Link href="/tokens">Colour tokens</Link></nav>
        </footer>
        <Star />
      </body>
    </html>
  );
}
