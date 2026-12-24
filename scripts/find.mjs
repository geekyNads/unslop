// node scripts/find.mjs                        lists the sections
// node scripts/find.mjs money                  lists the elements in one
// node scripts/find.mjs date picker            prints an element's brief, rules and finished code, or a list when several match equally well
// node scripts/find.mjs --brief date picker    leaves out the rules and code
import { grouped, loadPages } from './lib.mjs';

const plain = text => text.toLowerCase().replaceAll('’', "'").replace(/[^a-z0-9']+/g, ' ').trim(); // "check-in" is found by "check in"
const given = process.argv.slice(2), query = plain(given.filter(word => word !== '--brief').join(' '));
const pages = loadPages(), all = pages.flatMap(({ slug, title: page, rules, entries }) => entries.map(entry => ({ ...entry, slug, page, rules, link: `https://unslop-ui.pages.dev/${slug}#${entry.id}`, names: [entry.title, ...(entry.also?.split(', ') ?? [])].map(plain) })));
const list = entries => { for (const { title, link, summary } of entries) console.log(`${title} (${link}): ${summary}`); };

// The closest kind of match wins: its name, its section, another name for it, words in either or in its summary, words in its brief, then any part of a name.
const words = (...texts) => query.split(' ').every(word => ` ${plain(texts.join(' '))}`.includes(` ${word}`));
const tests = [
  ({ names }) => names[0] === query,
  ({ page, slug }) => [plain(page), plain(slug)].includes(query),
  ({ names }) => names.includes(query),
  ({ names }) => names.some(name => ` ${name}`.includes(` ${query}`)),
  ({ names, page, summary }) => words(...names, page, summary),
  ({ brief, summary }) => words(brief, summary),
  ({ names }) => names.some(name => name.includes(query)),
];
const hits = query ? tests.map(test => all.filter(test)).find(found => found.length) ?? [] : [];
// An exact match can hide a better idea ("copy" is another name for a reference number), so the next closest are named too.
const others = query && [...new Set(tests.slice(2, 5).flatMap(test => all.filter(test)))].filter(entry => !hits.includes(entry)).slice(0, 12).map(({ title }) => title).join(', ');

if (!query) {
  for (const [group, sections] of grouped(pages)) console.log(`${group}\n${sections.map(({ slug, title, intro, entries }) => `- ${slug}: ${title}, ${entries.length}. ${intro}`).join('\n')}\n`);
} else if (hits.length === 1) {
  const [{ title, link, brief, rules, code }] = hits;
  console.log(`# ${title}\n${link}\n${others && `Also matches: ${others}\n`}\n${brief}${given.includes('--brief') ? '' : `\n\n${rules}\n\n<code>\n${code}\n</code>`}`);
} else if (hits.length) {
  list(hits);
  if (others) console.log(`\nAlso matches: ${others}`);
} else {
  console.log(`Nothing matches "${query}". Try a plainer word, such as list, date or menu.`);
  process.exitCode = 1;
}
