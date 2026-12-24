import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const root = join(fileURLToPath(import.meta.url), '../..');
export const read = (...path) => readFileSync(join(root, ...path), 'utf8').replace(/\r\n/g, '\n');
const list = (folder, end) => readdirSync(join(root, folder)).filter(name => name.endsWith(end));

/** Splits "--- key: value ---" front matter from the text below it. */
function parse(file) {
  const match = read(file).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file} needs front matter between --- lines`);
  const meta = Object.fromEntries(match[1].split('\n').map(line => {
    const at = line.indexOf(':');
    return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
  }));
  return { meta, body: match[2].trim() };
}
const need = (file, values, fields) => {
  for (const field of fields) if (!values[field]) throw new Error(`${file} is missing "${field}"`);
};
const slugOf = title => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const capital = text => text[0].toUpperCase() + text.slice(1);
// Page text is typed with straight quotes and shown with curly ones. Prompts keep what was typed.
const curly = text => text?.replace(/(^|[\s(])"/g, '$1“').replace(/(^|[\s(“])'/g, '$1‘').replaceAll('"', '”').replaceAll("'", '’');

// rules.md bans glass, gradients and more. Effects ask for them on purpose, so they get shorter rules.
const effectRules = `<rules>
Use this project's framework, tokens and components if it has them. If it has none, write plain HTML, CSS and JavaScript with colours and spacing as CSS variables.
The technique in this brief is wanted, so do it properly, use it once, and keep the rest of the page plain.
Take the colours, words and pictures from this product. Use sentence case and believable content, never lorem ipsum.
Always include: visible keyboard focus, text contrast of at least 4.5:1, a layout that works at 360px wide, a touch or keyboard way to reach anything shown on hover, and no movement when the reader prefers reduced motion.
</rules>`;

// "Stage: wide 420" sets how much room a demo gets, and "Show: #menu" opens something in the gallery.
const stage = (text = '', show) => ({ span: /wide/.test(text) ? 12 : /half/.test(text) ? 6 : 4, height: Number(text.match(/\d+/)?.[0] ?? 260), show });

// A line holding only /*name*/ is replaced by the shared block with that name.
const include = (code, blocks) => code?.replace(/^[ \t]*\/\*([\w-]+)\*\/$/gm, (line, key) => blocks[key] ?? line).trim();

/** The eight elements that have a folder each, with a hand-written generic version to compare. */
function loadFolders(shared) {
  return readdirSync(join(root, 'elements'), { withFileTypes: true }).filter(entry => entry.isDirectory() && entry.name !== 'shared').map(({ name: id }) => {
    const file = `elements/${id}/prompt.md`, { meta, body } = parse(file);
    need(file, meta, ['title', 'page', 'summary']);
    return {
      page: meta.page, id, title: curly(meta.title), summary: curly(meta.summary), also: curly(meta.also), brief: body, extra: meta,
      code: include(read('elements', id, 'code.html'), shared), slop: read('elements', id, 'slop.html').trim(), ...stage(meta.stage, meta.show),
    };
  });
}

/** Reads every page of the library: elements/*.md, then techniques/*.md. CONTRIBUTING.md describes the format. */
export function loadPages() {
  const shared = Object.fromEntries(readdirSync(join(root, 'elements/shared')).map(name => [name.replace('.css', '').replace(/\.js$/, '-js'), read('elements/shared', name).trim()]));
  const folders = loadFolders(shared), full = read('rules.md').trim();
  const load = (folder, kind) => list(folder, '.md').map(name => {
    const file = `${folder}/${name}`, slug = name.slice(0, -3), { meta, body } = parse(file);
    need(file, meta, ['title', 'order', 'intro', 'ink', 'cover', kind === 'elements' ? 'group' : 'credit']);
    const [top, ...entries] = body.split(/^## /m);
    const blocks = text => Object.fromEntries([...text.matchAll(/^```\w+(?: (\w+))?\n([\s\S]*?)\n```$/gm)].map(([, key = 'code', code]) => [key, code]));
    const { base = '', ...own } = blocks(top), known = { ...shared, ...own }, [cover, room] = meta.cover.split(' ');
    const complete = code => code && include(`${base}\n${code}`, known);
    return {
      slug, kind, group: meta.group ?? 'Techniques', title: curly(meta.title), order: Number(meta.order), intro: curly(meta.intro), credit: curly(meta.credit), ink: meta.ink, cover, room: Number(room), bleed: meta.bleed === 'yes',
      rules: meta.rules === 'full' || kind === 'elements' ? full : effectRules,
      entries: [...folders.filter(entry => entry.page === slug), ...entries.map(entry => {
        const lines = entry.split('```', 1)[0].trim().split('\n'), [title, summary] = lines;
        const after = mark => lines.find(line => line.startsWith(mark))?.slice(mark.length);
        const parts = { task: after('> '), avoid: after('Avoid: '), done: after('Done: '), behavior: lines.filter(line => line.startsWith('- ')).join('\n') };
        const { code, before } = blocks(entry);
        need(`${file}, "${title}",`, { ...parts, code }, ['task', 'behavior', 'avoid', 'done', 'code']);
        return {
          id: slugOf(title), title: curly(title), summary: curly(summary), also: curly(after('Also: ')), needs: after('Needs: '), ...stage(after('Stage: ') ?? meta.stage, after('Show: ')),
          brief: `${parts.task}\n\n<behavior>\n${parts.behavior}\n</behavior>\n\n<avoid>\n${capital(parts.avoid)}\n</avoid>\n\n<done_when>\n${capital(parts.done)}\n</done_when>`,
          code: complete(code), slop: complete(before),
        };
      })],
    };
  }).sort((a, b) => a.order - b.order);
  return [...load('elements', 'elements'), ...load('techniques', 'techniques')];
}

/** The pages under the names of their groups, in the order they come. */
export const grouped = pages => [...new Set(pages.map(({ group }) => group))].map(group => [group, pages.filter(page => page.group === group)]);

/** Every library we studied, and the apps we read for what libraries leave out. `found` says how many of them have an element, and names a few to compare. */
export function loadLibraries() {
  const { groups, apps, found } = JSON.parse(read('libraries.json')), all = Object.values(groups).flat(), links = Object.fromEntries(all.toReversed()); // two libraries can share a name; the first is meant
  return {
    groups, apps, total: all.length,
    found: Object.fromEntries(Object.entries(found).map(([title, [count, ...names]]) => [title, { count, by: names.map(name => [name.replace(/ \(.*\)$/, ''), links[name]]) }])),
  };
}
