// node scripts/find.mjs date picker   prints an element's brief, rules and finished code
// node scripts/find.mjs chart         lists them when several match
import { loadPages } from './lib.mjs';

const plain = text => text.toLowerCase().replaceAll('’', "'"), query = plain(process.argv.slice(2).join(' ')).trim();
const all = loadPages().flatMap(({ title: page, rules, entries }) => entries.map(entry => ({ ...entry, page, rules, names: [entry.title, ...(entry.also?.split(', ') ?? [])].map(plain) })));

// The closest kind of match wins: its name, then another name for it, then part of either, then the words in any order.
const tests = [
  ({ names }) => names[0] === query,
  ({ names }) => names.includes(query),
  ({ names }) => names.some(name => name.includes(query)),
  ({ names, page, summary }) => query.split(/\s+/).every(word => plain(`${names} ${page} ${summary}`).includes(word)),
];
const hits = query ? tests.map(test => all.filter(test)).find(found => found.length) ?? [] : all;

if (hits.length === 1) {
  const [{ title, brief, rules, code }] = hits;
  console.log(`# ${title}\n\n${brief}\n\n${rules}\n\n<code>\n${code}\n</code>`);
} else if (hits.length) {
  for (const { title, page, summary } of hits) console.log(`${title} (${page}): ${summary}`);
} else {
  console.log(`Nothing is called "${query}". Try a plainer word, such as list, date or menu.`);
  process.exitCode = 1;
}
