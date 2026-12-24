// node scripts/check.mjs              checks this library
// node scripts/check.mjs a.css b.tsx  checks your own files
//
// It matches text, so it finds the obvious tells and nothing subtler.
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { agents, promptFor } from './agents.mjs';
import { loadPages, read } from './lib.mjs';

const tells = [
  ['gradient', /(?:linear|radial|conic)-gradient\(|\bbg-(?:gradient|linear)-to-/],
  ['gradient text', /background-clip:\s*text|\bbg-clip-text\b/],
  ['blurred glass', /backdrop-filter|\bbackdrop-blur/],
  ['default purple', /#(?:6366f1|4f46e5|7c3aed|8b5cf6|a855f7|9333ea)\b|\b(?:bg|text|from|via|to)-(?:indigo|violet|purple)-\d/i],
  ['pill shape', /border-radius:\s*(?:999+px|50rem|100vmax)|\brounded-full\b/],
  ['all-caps label', /text-transform:\s*uppercase|className="[^"]*\buppercase\b/],
  ['emoji', /\p{Emoji_Presentation}|\u26A0|✨|✦/u],
  ['arrow in text', /→\s*<\//],
  ['hover lift', /:hover[^{]*\{[^}]*transform:(?!\s*none)|\bhover:(?:scale|-translate-y)-/],
  ['focus ring removed', /outline:\s*(?:none|0)\b|\b(?:focus:)?outline-none\b/],
  ['transition on everything', /transition:\s*all|\btransition-all\b/],
  ['stock copy', /lorem ipsum|supercharge|seamless|unlock your|john doe|get started|are you sure\?/i],
];

const find = text => tells.flatMap(([name, pattern]) => {
  const match = text.match(pattern);
  return match ? [{ name, line: text.slice(0, match.index).split('\n').length }] : [];
});

let failed = false;
const report = (file, hits) => {
  for (const { name, line } of hits) {
    failed = true;
    console.log(`${file}:${line}  ${name}`);
  }
};

const files = process.argv.slice(2);
if (files.length) {
  for (const file of files) report(file, find(readFileSync(file, 'utf8')));
  if (!failed) console.log('No obvious tells found.');
} else {
  const pages = loadPages(), { groups, found } = JSON.parse(read('libraries.json')), titles = new Set();
  for (const { slug, kind, cover, room, rules, entries } of pages) {
    const ids = new Set(entries.map(({ id }) => id));
    const fail = message => { failed = true; console.log(`${kind}/${slug}.md  ${message}`); };
    if (ids.size !== entries.length) fail('two entries share a title');
    if (!ids.has(cover)) fail(`its cover, "${cover}", is not one of its entries`);
    if (!(room > 0)) fail('its cover needs a width in pixels after its name, such as "calendar 380"');
    for (const { title, brief, extra, code, slop, needs = '', show } of entries) {
      if (kind === 'elements' && titles.has(title)) fail(`${title} is already on another page`);
      if (kind === 'elements') titles.add(title);
      // Every agent must get the whole brief and the shared rules.
      for (const { id, name } of agents) for (const part of [/behavior/i, /avoid/i, /done.when/i, /visible keyboard focus/]) if (!part.test(promptFor(id, { brief, extra }, rules))) fail(`${title}: the ${name} prompt is missing ${part}`);
      if (/^[ \t]*\/\*[\w-]+\*\/$/m.test(code)) fail(`${title} uses a shared block that doesn't exist`);
      if (show && !code.includes(`id="${show.slice(1)}"`) && !code.includes('id="${')) fail(`${title} should open ${show}, which isn't in its code`);
      for (const [, script] of `${code}${slop ?? ''}`.matchAll(/<script>([\s\S]*?)<\/script>/g)) try { new Script(script); } catch (error) { fail(`${title}: ${error.message}`); }
      // The other techniques use gradients and glass on purpose.
      if (kind === 'elements' || slug === 'fixes') for (const { name } of find(code)) if (!needs.includes(name)) fail(`${title} still has a tell: ${name}`);
      // The bad example has to look bad to the checker, or the comparison shows nothing.
      if (kind === 'elements' && slop && !find(slop).length) fail(`${title}: its generic version has no tells`);
      if (slug === 'fixes' && !slop) fail(`${title} has no "before" version`);
    }
  }
  const all = Object.values(groups).flat(), names = new Set(all.map(([name]) => name));
  for (const [title, [, ...by]] of Object.entries(found)) for (const missing of [!titles.has(title) && 'an element', by.some(name => !names.has(name)) && 'a library']) if (missing) { failed = true; console.log(`libraries.json  "${title}" names ${missing} that doesn't exist`); }
  // The README and the skills link to elements by address.
  const places = new Set(['libraries', 'tokens', 'search.json', ...pages.flatMap(({ slug, entries }) => [slug, ...entries.map(({ id }) => `${slug}#${id}`)])]);
  for (const file of ['README.md', 'SKILL.md', 'skills/unslop-ideas/SKILL.md']) for (const [, place] of read(file).matchAll(/unslop-ui\.pages\.dev\/([\w.#-]+)/g)) if (!places.has(place)) { failed = true; console.log(`${file}  links to ${place}, which doesn't exist`); }
  if (!failed) console.log(`${pages.flatMap(page => page.entries).length} entries on ${pages.length} pages and ${all.length} libraries checked, no problems.`);
}
process.exitCode = failed ? 1 : 0;
