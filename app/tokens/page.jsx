import { read } from '../../scripts/lib.mjs';
import Copy from '../copy';
import { paint } from '../frame';

export const metadata = { title: 'Colour tokens, unslop', description: 'The colours, corners and typeface every snippet reads.' };

const isDark = hex => [.299, .587, .114].reduce((sum, share, i) => sum + share * parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16), 0) < 110;

export default function Tokens() {
  const tokens = read('tokens.css').trim();
  return (
    <div style={paint('sky')}>
      <header className="top">
        <h1 style={{ '--chars': 13 }}>Colour tokens</h1>
        <div>
          <p>Every snippet reads its colours, corners and typeface from these variables. Paste them into your page once, then change the values to suit your product. The prompts don’t need them.</p>
          <p>The typeface is <a href="https://github.com/schibsted/schibsted-grotesk">Schibsted Grotesk</a>, which is free. Without it, snippets use the system font.</p>
          <Copy text={tokens}>Copy tokens</Copy>
        </div>
        <ul className="swatches">
          {[...tokens.matchAll(/--u-([\w-]+): (#\w{6});(?: *\/\* (.+?) \*\/)?/g)].map(([, name, value, use]) => (
            <li key={name} style={{ color: isDark(value) ? '#fff' : 'var(--u-ink)', background: value }}><b>{name}</b> <span>{value}</span> {use && <span>{use}</span>}</li>
          ))}
        </ul>
      </header>
      <main className="sheet"><pre tabIndex={0} aria-label="Tokens">{tokens}</pre></main>
    </div>
  );
}
