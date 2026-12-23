import Link from 'next/link';
import { paint } from './frame';

export default function NotFound() {
  return (
    <main className="top missing" style={paint('marigold')}>
      <h1 style={{ '--chars': 12 }}>Not here</h1>
      <div><p>No page has this address. Press Search to find an element by name, or <Link href="/">look through all of them</Link>.</p></div>
    </main>
  );
}
