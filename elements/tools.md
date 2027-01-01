---
title: Tools
order: 52
group: At work
intro: Editors, builders and panels for people who sit in front of them all day. Keys do everything, undo always works, and nothing hides.
ink: maroon
cover: keyframe-timeline 760
---

## Rich text editor
Writing with bold, headings and lists.
> Build the editor for notices that go on lamp posts and in the shop window.
- The buttons say what they do and show what's on where the cursor is.
- Text pasted from somewhere else arrives as plain text.
- A link asks for the address in the same place, not in a separate window.
- The usual keys work: Ctrl or Cmd with B, I and Z.
Avoid: three rows of icons, a font menu, losing the selection when a button is pressed.
Done: a notice about a tortoise looks good without anyone choosing a font.
Also: wysiwyg, text editor, html editor
Stage: wide 500
```html
<style>
/*btn*/
/*field*/
.u-rich { width: min(46rem, 100%); overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-rich header { display: flex; flex-wrap: wrap; gap: 5px; padding: 8px; border-bottom: 1px solid; }
.u-rich header .u-btn { --pad: 13px; min-height: 40px; }
.u-rich header [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); box-shadow: none; }
.u-rich .page { min-height: 15rem; padding: 26px clamp(18px, 5vw, 44px) 24px; font-size: 1.1875rem; line-height: 1.5; outline-offset: -4px; }
.u-rich .page > * { margin: 0 0 14px; }
.u-rich .page h3 { font-size: clamp(2.25rem, 7vw, 3.75rem); line-height: .92; font-weight: 850; letter-spacing: -.065em; }
.u-rich .page ul { padding-left: 1.2em; }
.u-rich .page a { color: inherit; text-decoration-thickness: 2px; text-underline-offset: 3px; }
.u-rich footer { display: flex; align-items: center; min-height: 46px; padding: 6px 8px 6px 16px; border-top: 1px solid; }
.u-rich form { display: flex; flex: 1; align-items: center; gap: 8px; }
.u-rich [hidden] { display: none; }
</style>
<section class="u-rich"><header role="toolbar" aria-label="Formatting"><button type="button" class="u-btn" data-act="bold" aria-pressed="false">Bold</button><button type="button" class="u-btn" data-act="italic" aria-pressed="false">Italic</button><button type="button" class="u-btn" data-act="formatBlock" data-to="h3" aria-pressed="false">Heading</button><button type="button" class="u-btn" data-act="insertUnorderedList" aria-pressed="false">List</button><button type="button" class="u-btn" data-act="link">Link</button><button type="button" class="u-btn" data-act="undo">Undo</button></header>
  <div class="page" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Notice"><h3>Lost: one tortoise</h3><p>Answers to <b>Gordon</b>. Last seen on Tuesday near the bins behind number 12, going north.</p><ul><li>About the size of a loaf</li><li>Has a white 7 painted on top</li><li>Faster than you’d think</li></ul></div>
  <footer><span role="status"></span><form hidden><input class="u-input" aria-label="Address of the link" placeholder="example.com/gordon"><button class="u-btn main">Add</button></form></footer></section>
<script>
const root = document.querySelector('.u-rich'), page = root.querySelector('.page'), bar = root.querySelector('header'), say = root.querySelector('footer span'), form = root.querySelector('form'), field = form.querySelector('input'); let kept;
const show = () => {
  for (const button of bar.querySelectorAll('[aria-pressed]')) { const { act, to } = button.dataset; button.ariaPressed = to ? document.queryCommandValue(act) === to : document.queryCommandState(act); }
  const words = page.innerText.match(/\S+/g)?.length ?? 0; say.textContent = `${words} words. ${words > 80 ? 'That’s a lot for a lamp post' : 'It fits on a lamp post'}`;
};
// execCommand is old, but every browser has it and it keeps Undo working. Use an editor library when several people write at once.
const act = (name, to) => { page.focus(); document.execCommand(name, false, to); show(); };
bar.addEventListener('pointerdown', event => event.preventDefault());
bar.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button) return; const { act: name, to } = button.dataset;
  if (name !== 'link') return act(name, to && button.ariaPressed === 'true' ? 'p' : to);
  const chosen = getSelection(); if (chosen.isCollapsed || !page.contains(chosen.anchorNode)) { say.textContent = 'Select the words for the link first'; return; }
  kept = chosen.getRangeAt(0).cloneRange(); say.hidden = true; form.hidden = false; field.focus();
});
form.addEventListener('submit', event => {
  event.preventDefault(); const typed = field.value.trim(); form.hidden = true; say.hidden = false; field.value = '';
  const chosen = getSelection(); chosen.removeAllRanges(); chosen.addRange(kept); if (typed) act('createLink', /^(https?:|mailto:)/.test(typed) ? typed : `https://${typed}`); else page.focus();
});
form.addEventListener('keydown', event => { if (event.key === 'Escape') { field.value = ''; form.requestSubmit(); } });
page.addEventListener('paste', event => { event.preventDefault(); document.execCommand('insertText', false, event.clipboardData.getData('text/plain')); });
page.addEventListener('input', show); document.addEventListener('selectionchange', () => { if (page.contains(getSelection().anchorNode)) show(); }); show();
</script>
```

## Slash menu
Type a slash and choose what comes next.
> Build the way to add things to a page in an events planner.
- It opens at the cursor when you type a slash, and typing on makes the list shorter.
- Each choice shows a small drawing of what you'll get.
- The arrow keys and Enter choose. Escape closes it and leaves the slash.
- Your hands stay on the keyboard the whole time.
Avoid: forty choices, a search box inside the menu, opening in the middle of "and/or".
Done: a table appears after typing "/ta" and Enter.
Also: slash commands, insert menu
Stage: half 500
```html
<style>
/*btn*/
/*menu*/
.u-slash { position: relative; box-sizing: border-box; width: min(32rem, 100%); min-height: 28.5rem; font: 1.125rem/1.5 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-slash .page { min-height: 23rem; padding: 26px clamp(18px, 6vw, 36px); outline-offset: -4px; }
.u-slash .page > * { margin: 0 0 12px; min-height: 1em; }
.u-slash .page h3 { font-size: 2.25rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; }
.u-slash .page blockquote { font-size: 1.5rem; line-height: 1.2; font-weight: 750; letter-spacing: -.035em; } .u-slash .page blockquote::before { content: "“"; display: inline-block; width: .5em; margin-left: -.5em; }
.u-slash .page ul { padding-left: 1.2em; }
.u-slash .page .ticks { padding: 0; list-style: none; } .u-slash .page .ticks li { position: relative; padding-left: 32px; } .u-slash .page .ticks li::before { content: ""; position: absolute; left: 0; top: 4px; width: 16px; height: 16px; border: 1px solid; border-radius: 4px; }
.u-slash .page table { width: 100%; border-collapse: collapse; } .u-slash .page td { height: 1.5em; padding: 4px 8px; border: 1px solid; }
.u-slash .u-menu { position: absolute; left: var(--x); top: var(--y); width: 16.5rem; max-height: 19rem; }
.u-slash .u-menu[hidden] { display: none; }
.u-slash .u-menu svg { flex: none; width: 46px; height: 34px; fill: none; stroke: currentColor; stroke-width: 2; }
.u-slash .u-menu p { margin: 6px 10px 8px; }
@media (max-width: 480px) { .u-slash { min-height: 32rem; } }
</style>
<section class="u-slash"><div class="page" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Page" aria-controls="add"><h3>Harvest supper</h3><p>First Saturday in October, in the barn. Bring a chair.</p><p>/</p></div><div class="u-menu" id="add" role="listbox" aria-label="What to add" hidden></div></section>
<script>
const things = [
  ['Heading', 'title big', '<path d="M3 11h30" stroke-width="8"/><path d="M3 23h40M3 29h26"/>', '<h3><br></h3>'], ['List', 'bullets points', '<path d="M4 8h2M4 17h2M4 26h2" stroke-width="5"/><path d="M14 8h29M14 17h22M14 26h26"/>', '<ul><li><br></li></ul>'],
  ['Things to do', 'tick checklist', '<path d="M3 4h8v8H3zM3 21h8v8H3zM18 8h25M18 25h18"/>', '<ul class="ticks"><li><br></li></ul>'], ['Table', 'grid rows columns', '<path d="M3 5h40v24H3zM3 13h40M3 21h40M17 5v24M30 5v24"/>', `<table>${'<tr><td><br></td><td><br></td><td><br></td></tr>'.repeat(3)}</table>`],
  ['Quote', 'said words', '<path d="M4 9h7v7q0 6-6 8M17 9h7v7q0 6-6 8" stroke-width="4"/><path d="M31 11h12M31 18h9M31 25h11"/>', '<blockquote><br></blockquote>'], ['Line', 'rule divider', '<path d="M3 17h40" stroke-width="3"/>', '<hr>'],
];
const root = document.querySelector('.u-slash'), page = root.querySelector('.page'), menu = root.querySelector('.u-menu'); let block, at = 0, shown = [];
const open = (find, rect) => {
  shown = things.filter(([name, words]) => `${name} ${words}`.toLowerCase().includes(find.toLowerCase())); at = 0; menu.hidden = false; draw(find);
  const box = root.getBoundingClientRect(); menu.style.setProperty('--x', `${Math.max(8, Math.min(rect.left - box.left - 6, box.width - 272))}px`); menu.style.setProperty('--y', `${rect.bottom - box.top + 6}px`);
};
const draw = find => { menu.innerHTML = shown.length ? shown.map(([name, , art], i) => `<div role="option" id="add-${i}" data-i="${i}" class="${i === at ? 'on' : ''}" aria-selected="${i === at}"><svg viewBox="0 0 46 34" aria-hidden="true">${art}</svg>${name}</div>`).join('') : '<p></p>'; if (!shown.length) menu.firstChild.textContent = `Nothing called “${find}”`; page.setAttribute('aria-activedescendant', shown.length ? `add-${at}` : ''); };
const close = () => { menu.hidden = true; page.removeAttribute('aria-activedescendant'); };
const add = ([, , , html]) => {
  close(); const rest = block.textContent.replace(/\/[\w ]*$/, ''), made = document.createRange().createContextualFragment(html).firstChild;
  block.textContent = rest; block.after(made); if (!rest.trim()) block.remove(); if (made.matches('hr')) made.after(document.createElement('p'));
  const inner = made.matches('hr') ? made.nextSibling : made.querySelector('li, td') ?? made; if (!inner.firstChild) inner.append(document.createElement('br')); page.focus(); getSelection().collapse(inner, 0);
};
page.addEventListener('input', () => {
  const { anchorNode: node, anchorOffset: offset } = getSelection(), find = node?.nodeType === 3 && node.data.slice(0, offset).match(/(?:^|\s)\/([\w ]*)$/)?.[1]; if (find === undefined || find === false) return close();
  block = node; while (block.parentNode !== page) block = block.parentNode; const range = document.createRange(); range.setStart(node, offset - find.length - 1); range.setEnd(node, offset); open(find, range.getBoundingClientRect());
});
page.addEventListener('keydown', event => {
  if (menu.hidden) return; const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]; if (event.key === 'Escape') { event.preventDefault(); close(); }
  if (step && shown.length) { event.preventDefault(); at = (at + step + shown.length) % shown.length; draw(); menu.querySelector('.on').scrollIntoView({ block: 'nearest' }); } if (event.key === 'Enter' && shown.length) { event.preventDefault(); add(shown[at]); }
});
menu.addEventListener('pointerdown', event => event.preventDefault()); menu.addEventListener('click', event => { const { i } = event.target.closest('[data-i]')?.dataset ?? {}; if (i) add(shown[i]); });
page.addEventListener('blur', close);
block = page.lastElementChild; const start = () => { const range = document.createRange(); range.selectNodeContents(block); open('', range.getBoundingClientRect()); }; start(); document.fonts.ready.then(start);
</script>
```

## Selection toolbar
Select some words and act on them right there.
> Build the way to mark up a lease before signing it.
- A short row of buttons appears next to the selection, never on top of it.
- Marks stay on the page, and pressing one again takes it off.
- "Ask about this" collects the questions underneath, each with the words it's about.
- On a phone it sits below the selection, because the phone puts its own menu above.
Avoid: twelve buttons, opening on every click, covering the line you're reading.
Done: the tenant sends three questions to the landlord with the exact words in them.
Also: bubble menu, floating toolbar
Stage: half 500
```html
<style>
/*btn*/
.u-selection { position: relative; box-sizing: border-box; width: min(34rem, 100%); padding: 26px clamp(18px, 5vw, 32px) 20px; font: 1.125rem/1.6 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; }
.u-selection h3 { margin: 0 0 8px; font-size: 1.75rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; }
.u-selection article p { margin: 0 0 .8em; }
.u-selection ::highlight(kept) { background: #f8b62b; color: #17191c; }
.u-selection ::highlight(asked) { background: #fdd3e1; color: #17191c; }
.u-selection .bar { position: absolute; left: var(--x); top: var(--y); z-index: 1; display: flex; gap: 4px; padding: 5px; background: #17191c; border-radius: var(--u-r-panel); }
.u-selection .bar[hidden] { display: none; }
.u-selection .bar .u-btn { --pad: 12px; min-height: 38px; white-space: nowrap; }
.u-selection ul { margin: 14px 0 0; padding: 12px 0 0; list-style: none; border-top: 1px solid; font-size: 1rem; line-height: 1.4; }
.u-selection li + li { margin-top: 6px; }
.u-selection li b { color: #17191c; background: #fdd3e1; }
</style>
<section class="u-selection"><article><h3>Your lease, page 3</h3><p>The tenant won’t keep a goat, a drum kit or more than two bicycles in the hall.</p><p>The landlord will mend the roof within ten days of being told about it in writing. Rain that comes in before then belongs to the tenant.</p></article><div class="bar" role="toolbar" aria-label="For the selected words" hidden><button type="button" class="u-btn">Mark</button><button type="button" class="u-btn">Ask about this</button><button type="button" class="u-btn">Copy</button></div><ul aria-label="Questions"></ul></section>
<script>
const root = document.querySelector('.u-selection'), text = root.querySelector('article'), bar = root.querySelector('.bar'), [mark, ask, copy] = bar.children, list = root.querySelector('ul'), kept = new Highlight(), asked = new Highlight(), touch = matchMedia('(pointer: coarse)').matches;
CSS.highlights.set('kept', kept); CSS.highlights.set('asked', asked);
const rangeOf = words => { for (const { firstChild: node } of text.children) { const at = node.data.indexOf(words); if (at < 0) continue; const range = document.createRange(); range.setStart(node, at); range.setEnd(node, at + words.length); return range; } };
const chosen = () => { const now = getSelection(); return now.rangeCount && !now.isCollapsed && text.contains(now.anchorNode) && text.contains(now.focusNode) ? now.getRangeAt(0) : null; };
const same = range => [...kept].find(one => one.compareBoundaryPoints(Range.END_TO_START, range) < 0 && one.compareBoundaryPoints(Range.START_TO_END, range) > 0);
const show = () => {
  const range = chosen(); bar.hidden = !range; if (!range) return; mark.textContent = same(range) ? 'Unmark' : 'Mark'; copy.textContent = 'Copy';
  const box = root.getBoundingClientRect(), at = range.getBoundingClientRect(), above = at.top - box.top - bar.offsetHeight - 8;
  bar.style.setProperty('--x', `${Math.max(6, Math.min(box.width - bar.offsetWidth - 6, at.left + at.width / 2 - box.left - bar.offsetWidth / 2))}px`); bar.style.setProperty('--y', `${touch || above < 0 ? at.bottom - box.top + 10 : above}px`);
};
const question = range => { asked.add(range); const item = document.createElement('li'); item.append('About ', Object.assign(document.createElement('b'), { textContent: `“${range}”` }), ': what does this mean?'); list.append(item); };
document.addEventListener('selectionchange', show); addEventListener('resize', show); bar.addEventListener('pointerdown', event => event.preventDefault());
mark.addEventListener('click', () => { const range = chosen(), old = same(range); if (old) kept.delete(old); else kept.add(range.cloneRange()); show(); });
ask.addEventListener('click', () => { question(chosen().cloneRange()); getSelection().removeAllRanges(); });
copy.addEventListener('click', () => navigator.clipboard.writeText(String(chosen())).then(() => { copy.textContent = 'Copied'; }, () => { copy.textContent = 'Press Ctrl C'; }));
kept.add(rangeOf('more than two bicycles')); question(rangeOf('belongs to the tenant')); getSelection().addRange(rangeOf('mend the roof within ten days')); document.fonts.ready.then(show);
</script>
```

## Markdown editor
Plain text on one side, the page on the other.
> Build the editor for an allotment newsletter.
- The page follows every key you press.
- Both sides scroll together.
- What someone types is always treated as text, never run as code.
- On a phone the page is under the text.
Avoid: a toolbar that types the stars for you, a preview button, a grey page that looks nothing like the real one.
Done: Winnie writes the newsletter without knowing what markdown is called.
Also: md editor, markdown preview
Stage: wide 500
```html
<style>
.u-markdown { display: grid; grid-template-columns: 1fr 1fr; width: min(60rem, 100%); height: 27rem; overflow: hidden; font: 1rem/1.5 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-markdown textarea { box-sizing: border-box; width: 100%; height: 100%; min-width: 0; margin: 0; padding: 24px 26px; font: 1rem/1.6 ui-monospace, Menlo, monospace; color: #fff; caret-color: #f8b62b; background: #17191c; border: 0; resize: none; outline-offset: -5px; outline-color: #f8b62b; }
.u-markdown article { min-width: 0; padding: 24px 28px; overflow: auto; font-size: 1.0625rem; outline-offset: -5px; }
.u-markdown article > * { margin: 0 0 14px; }
.u-markdown h3 { font-size: 3rem; line-height: .92; font-weight: 850; letter-spacing: -.065em; }
.u-markdown h4 { font-size: 1.5rem; line-height: 1.1; letter-spacing: -.04em; }
.u-markdown ul { padding-left: 1.2em; }
.u-markdown blockquote { padding: 12px 18px 14px; font-size: 1.25rem; line-height: 1.3; font-weight: 650; letter-spacing: -.02em; color: var(--u-on-accent); background: var(--u-accent); }
.u-markdown a { color: inherit; }
@media (max-width: 680px) { .u-markdown { grid-template: 15rem 19rem / 100%; height: auto; } .u-markdown :is(textarea, article) { padding: 16px 18px; } .u-markdown h3 { font-size: 2.25rem; } }
</style>
<section class="u-markdown"><textarea aria-label="The text" spellcheck="false">
&#35; Allotment news

The gate code changes on **1 January**. Ask Winnie for the new one.

&#35;&#35; Wanted

- Somebody to turn the compost
- A wheelbarrow with a *round* wheel

> The goat isn’t ours. Please stop feeding it.

Next meeting: 14 January, in the shed.</textarea><article tabindex="0" aria-label="The page"></article></section>
<script>
const root = document.querySelector('.u-markdown'), field = root.querySelector('textarea'), page = root.querySelector('article');
const safe = text => text.replace(/[&<>"]/g, sign => `&#${sign.charCodeAt(0)};`);
const inline = text => safe(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/\[(.+?)\]\((https?:[^\s)]+)\)/g, '<a href="$2">$1</a>');
// Headings, lists, quotes, bold, italic and links. Use a library if you need tables or footnotes.
const html = text => text.replace(/^(#{1,2} .+)$/gm, '\n$1\n').split(/\n\s*\n/).map(block => block.trim()).filter(Boolean).map(block => {
  const head = block.match(/^(#{1,2}) (.+)$/); if (head) return `<h${head[1].length + 2}>${inline(head[2])}</h${head[1].length + 2}>`;
  if (/^[-*] /.test(block)) return `<ul>${block.split('\n').map(line => `<li>${inline(line.replace(/^[-*] /, ''))}</li>`).join('')}</ul>`;
  return block.startsWith('> ') ? `<blockquote>${inline(block.replace(/^> ?/gm, ''))}</blockquote>` : `<p>${inline(block)}</p>`;
}).join('');
const show = () => { page.innerHTML = html(field.value); }; field.addEventListener('input', show); show();
let leader; for (const [one, other] of [[field, page], [page, field]]) { for (const type of ['pointerenter', 'focus']) one.addEventListener(type, () => { leader = one; }); one.addEventListener('scroll', () => { if (leader === one) other.scrollTop = one.scrollTop / (one.scrollHeight - one.clientHeight || 1) * (other.scrollHeight - other.clientHeight); }, { passive: true }); }
</script>
```

## Code editor
A few lines of settings, checked while you type.
> Build the settings editor for the bells in a school.
- Names, words and numbers have their own colour, and every line has a number.
- A mistake marks its line and says in plain words what's missing.
- Tab puts in two spaces. Escape and then Tab moves on, so nobody gets stuck.
- When it's right it says what will happen: when the next bell rings.
Avoid: a dark theme with neon text, a red line under half a word, "Unexpected token".
Done: the caretaker finds the missing comma without ringing anyone.
Also: codemirror, monaco, script editor
Stage: half 460
```html
<style>
.u-bells { width: min(34rem, 100%); overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-bells > div { position: relative; height: 17.5rem; }
.u-bells :is(pre, textarea) { position: absolute; inset: 0; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 14px 16px 14px 60px; font: 1rem/1.75 ui-monospace, Menlo, monospace; white-space: pre; overflow: auto; border: 0; tab-size: 2; }
.u-bells textarea { color: transparent; caret-color: var(--u-ink); background: none; resize: none; outline-offset: -4px; }
.u-bells pre { overflow: hidden; background: var(--u-ground); }
.u-bells pre div { position: relative; min-height: 1.75em; }
.u-bells pre div::before { content: attr(data-n); position: absolute; left: -60px; width: 34px; padding-right: 12px; text-align: right; color: var(--u-muted); background: var(--u-ground); }
.u-bells pre .bad { color: #17191c; isolation: isolate; }
.u-bells pre .bad::after { content: ""; position: absolute; z-index: -1; inset: 0 -100vw 0 -14px; background: #fdd3e1; }
.u-bells pre .bad::before { color: #fff; background: #b0300c; }
.u-bells .name { font-weight: 700; } .u-bells .word { color: light-dark(#125f3a, #7ed69a); } .u-bells .number { color: light-dark(#2745bd, #8fb8ff); }
.u-bells .bad .word { color: #125f3a; }
.u-bells .bad .number { color: #2745bd; }
.u-bells footer { padding: 12px 16px 14px; font-weight: 600; border-top: 1px solid; }
</style>
<section class="u-bells"><div><pre aria-hidden="true"></pre><textarea aria-label="Bell settings" aria-describedby="bells-say" spellcheck="false" autocapitalize="off">
{
  "school": "Orrin Primary",
  "bells": ["08:50", "10:30", "12:05"],
  "seconds": 4
  "on Fridays": "the big one",
  "in the snow": "ring twice"
}</textarea></div><footer id="bells-say" role="status"></footer></section>
<script>
const root = document.querySelector('.u-bells'), field = root.querySelector('textarea'), under = root.querySelector('pre'), say = root.querySelector('footer');
const safe = text => text.replace(/[&<]/g, sign => `&#${sign.charCodeAt(0)};`);
const paint = line => safe(line).replace(/("[^"]*")(\s*:)?|\b(\d+|true|false|null)\b/g, (all, word, colon, number) => number ? `<span class="number">${number}</span>` : colon ? `<span class="name">${word}</span>${colon}` : `<span class="word">${word}</span>`);
// Reads the text the way JSON.parse does and says where it goes wrong. Browsers all word that differently.
const fault = text => {
  const words = [...text.matchAll(/[{}\[\]:,]|"(?:[^"\\\n]|\\.)*"|[^\s{}\[\]:,"]+|"/g)].map(({ 0: word, index }) => ({ word, line: text.slice(0, index).split('\n').length })), end = { word: '', line: text.trimEnd().split('\n').length }; let at = 0;
  const now = () => words[at] ?? end, stop = (line, text) => { throw { line, text }; };
  const group = (close, item) => {
    at++; if (now().word === close) return at++;
    while (true) { item(); const { line } = words[at - 1], { word, line: next } = now(); at++; if (word === close) return; if (word !== ',') stop(line, word ? next > line ? `Line ${line} needs a comma at the end` : `Line ${line} needs a comma before ${word}` : `It needs a ${close} at the end`); if (now().word === close) stop(line, `Line ${line} is the last one, so it has no comma`); }
  };
  const value = () => {
    const { word, line } = now(); if (word === '[') return group(']', value); if (word !== '{') { if (!/^("..*"|""|-?\d+(\.\d+)?|true|false|null)$/.test(word)) stop(line, word === '"' ? `Line ${line} has a quote mark with no partner` : word ? `Line ${line} needs quote marks around ${word}` : `Line ${line} stops too soon`); return at++; }
    group('}', () => { const { word, line } = now(); if (!/^".*"$/.test(word) || word === '"') stop(line, `The name on line ${line} needs quote marks around it`); at++; if (now().word !== ':') stop(line, `Line ${line} needs a colon after the name`); at++; value(); });
  };
  try { value(); if (words[at]) stop(words[at].line, `Line ${words[at].line} comes after the end`); } catch (found) { return found; }
};
const check = text => { const wrong = fault(text); if (wrong) return wrong; const { bells } = JSON.parse(text), list = Array.isArray(bells) ? bells.map(String).sort() : []; if (!list.length) return { text: 'Good, but there are no bells' }; const next = list.find(bell => bell > new Date().toTimeString().slice(0, 5)); return { text: `Good. The next bell is at ${next ?? `${list[0]} tomorrow`}` }; };
const show = () => { const { line, text } = check(field.value); say.textContent = text; field.ariaInvalid = !!line; under.innerHTML = field.value.split('\n').map((one, i) => `<div data-n="${i + 1}" class="${i + 1 === line ? 'bad' : ''}">${paint(one)}</div>`).join(''); follow(); };
const follow = () => { under.scrollTop = field.scrollTop; under.scrollLeft = field.scrollLeft; };
let leaving = false;
field.addEventListener('keydown', event => { if (event.key === 'Tab' && !leaving && !event.shiftKey) { event.preventDefault(); document.execCommand('insertText', false, '  '); } leaving = event.key === 'Escape'; });
field.addEventListener('input', show); field.addEventListener('scroll', follow); show();
</script>
```

## Terminal
Typing a command and reading what comes back.
> Build a small terminal for the keeper of a lighthouse.
- "help" lists what it knows, with an example of each.
- The up arrow brings back what you typed before. Tab finishes a word.
- A mistyped command gets a suggestion, not only an error.
- Everything on it can be selected and copied.
Avoid: green letters on black, fake loading lines, a command that can't be undone and doesn't ask.
Done: someone new turns the lamp on without a manual.
Also: console, command line, shell
Stage: half 460
```html
<style>
.u-term { display: flex; flex-direction: column; box-sizing: border-box; width: min(34rem, 100%); height: 23rem; padding: 18px 20px; overflow: auto; font: 1rem/1.6 ui-monospace, Menlo, monospace; color: #fff; background: #17191c; border-radius: var(--u-r-panel); outline-color: #f8b62b; cursor: text; }
.u-term div { white-space: pre-wrap; overflow-wrap: anywhere; }
.u-term b { color: #f8b62b; font-weight: 700; }
.u-term form { display: flex; gap: 1ch; }
.u-term input { flex: 1; min-width: 0; padding: 0; font: inherit; color: #f8b62b; caret-color: #fff; background: none; border: 0; outline-color: transparent; }
.u-term:has(input:focus-visible) { outline: 3px solid #f8b62b; outline-offset: 3px; }
</style>
<section class="u-term" aria-label="Terminal"><div role="log"></div><form><label for="line">orrin</label><input id="line" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Command"></form></section>
<script>
const root = document.querySelector('.u-term'), log = root.querySelector('div'), form = root.querySelector('form'), field = root.querySelector('input'), typed = []; let lamp = false, back = 0;
const commands = {
  help: () => 'lamp on    turn the lamp on, or off\ntide       the next high water\nlog        the last three nights\nsay hello  put words on the radio\nclear      empty the screen',
  lamp: want => { if (want !== 'on' && want !== 'off') return `The lamp is ${lamp ? 'on' : 'off'}. Type: lamp ${lamp ? 'off' : 'on'}`; lamp = want === 'on'; return lamp ? 'Lamp on. It can be seen for 18 miles.' : 'Lamp off. Sunset is at 15:38.'; },
  tide: () => 'High water at 14:52, 4.1 m\nLow water at 21:06, 0.9 m', log: () => 'Mon  clear, 11 ships\nSun  fog from 02:00, horn on\nSat  clear, 1 whale, not logged as a ship', say: (...words) => words.length ? `On the radio: ${words.join(' ')}` : 'Say what? Type: say hello', clear: () => { log.replaceChildren(); return ''; },
};
const near = (a, b) => { const row = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let last = row[0]++; for (let k = 1; k <= b.length; k++) { const keep = row[k]; row[k] = a[i - 1] === b[k - 1] ? last : 1 + Math.min(last, row[k], row[k - 1]); last = keep; } } return row[b.length]; };
const print = (text, strong) => { if (!text) return; log.append(...(strong ? ['orrin ', Object.assign(document.createElement('b'), { textContent: text })] : [text]), '\n'); };
const run = line => { print(line, true); const [name, ...rest] = line.toLowerCase().split(/\s+/); if (Object.hasOwn(commands, name)) return print(commands[name](...rest)); const best = Object.keys(commands).sort((a, b) => near(name, a) - near(name, b))[0]; print(`There’s no command called ${name}. ${near(name, best) < 3 ? `Did you mean ${best}?` : 'Type help to see them all.'}`); };
form.addEventListener('submit', event => { event.preventDefault(); const line = field.value.trim(); if (!line) return; run(line); typed.push(line); back = typed.length; field.value = ''; root.scrollTop = root.scrollHeight; });
field.addEventListener('keydown', event => {
  const by = { ArrowUp: -1, ArrowDown: 1 }[event.key]; if (by) { event.preventDefault(); back = Math.max(0, Math.min(typed.length, back + by)); field.value = typed[back] ?? ''; }
  const word = field.value.trim(), fit = event.key === 'Tab' && !event.shiftKey && word && Object.keys(commands).find(name => name.startsWith(word) && name !== word); if (fit) { event.preventDefault(); field.value = `${fit} `; }
});
root.addEventListener('click', () => { if (getSelection().isCollapsed) field.focus({ preventScroll: true }); });
print('Orrin light. Type help if it’s your first night.'); for (const line of ['tide', 'lapm on', 'lamp on']) { run(line); typed.push(line); } back = typed.length; root.scrollTop = root.scrollHeight;
</script>
```

## Query builder
A question for a list, built like a sentence.
> Build the way to find members of a bowls club.
- Each rule reads as a sentence: "joined before 2015".
- The number and the names change at once with every choice.
- You choose whether all the rules must fit, or just one.
- A rule only offers words that make sense for it.
Avoid: "AND", "OR" and "NOT IN", brackets inside brackets, a Search button at the bottom.
Done: the treasurer finds who owes money and lives in Pell in three choices.
Also: filter builder, rule builder, conditions, advanced search
Stage: wide 520
```html
<style>
/*btn*/
/*field*/
.u-query { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 28px clamp(28px, 5vw, 64px); width: 100%; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-query .fit { display: flex; align-items: center; gap: 10px; margin: 0 0 12px; font-size: 1.25rem; font-weight: 700; letter-spacing: -.03em; }
.u-query .fit select { width: auto; font-weight: 700; }
.u-query ul { margin: 0 0 12px; padding: 0; list-style: none; border-top: 1px solid; }
.u-query .rules li { display: grid; grid-template-columns: 1.2fr 1fr 1fr auto; gap: 6px; padding: 9px 0; border-bottom: 1px solid; }
.u-query .rules .u-btn { --pad: 11px; }
.u-query h3 { margin: 0 0 14px; font-size: clamp(2.75rem, 6vw, 4.75rem); line-height: .86; font-weight: 850; letter-spacing: -.07em; }
.u-query .names { display: flex; flex-wrap: wrap; gap: 4px; margin: 0; border: 0; }
.u-query .names li { padding: 3px 9px 5px; border: 1px solid transparent; border-radius: var(--u-r-control); }
.u-query .names .on { font-weight: 650; color: var(--u-on-accent); background: var(--u-accent); }
@media (max-width: 760px) { .u-query { grid-template-columns: 100%; } .u-query .rules li { grid-template-columns: 1fr 1fr; } }
</style>
<section class="u-query"><div><p class="fit">Members who fit <select class="u-input" aria-label="How many rules must fit"><option value="every">all of these</option><option value="some">any of these</option></select></p><ul class="rules"></ul><button type="button" class="u-btn">Add a rule</button></div><div><h3 role="status"></h3><ul class="names" aria-label="Members"></ul></div></section>
<script>
const people = 'Ada Moss,2011,Orrin,yes;Colin Fry,2019,Pell,no;Winnie Achebe,2008,Orrin,yes;Tom Pike,2022,Whitgate,yes;Nadia Rahman,2014,Pell,no;Idris Bell,2009,Orrin,no;Bea Lund,2016,Whitgate,yes;Femi Ojo,2013,Orrin,yes;Ruth Penrose,1998,Pell,yes;Arthur Penrose,1998,Pell,no;Mags Doyle,2021,Orrin,yes;Stan Kowal,2012,Whitgate,no;Lotte Berg,2024,Orrin,no;Priya Raman,2010,Pell,yes;Owen Price,2006,Orrin,yes;Sunita Rao,2018,Whitgate,yes'.split(';').map(row => { const [name, joined, town, paid] = row.split(','); return { name, joined, town, paid }; });
const kinds = { joined: { how: ['before', 'after'], start: '2015' }, town: { say: 'live', how: ['in', 'outside'], pick: ['Orrin', 'Pell', 'Whitgate'] }, paid: { say: 'have paid', how: ['this year:'], pick: ['yes', 'no'] } };
const fits = (person, { kind, how, what }) => kind === 'joined' ? (how === 'before' ? +person.joined < +what : +person.joined > +what) : (person[kind] === what) !== (how === 'outside');
const rules = [{ kind: 'joined', how: 'before', what: '2015' }, { kind: 'town', how: 'in', what: 'Orrin' }];
const root = document.querySelector('.u-query'), list = root.querySelector('.rules'), mode = root.querySelector('.fit select'), names = root.querySelector('.names');
const choice = (part, words, now, label) => `<select class="u-input" data-part="${part}" aria-label="${label}">${words.map(([value, text]) => `<option value="${value}" ${value === now ? 'selected' : ''}>${text}</option>`).join('')}</select>`;
const draw = () => { list.innerHTML = rules.map(({ kind, how, what }, i) => { const { how: hows, pick } = kinds[kind]; return `<li data-i="${i}">${choice('kind', Object.keys(kinds).map(key => [key, kinds[key].say ?? key]), kind, 'What about them')}${choice('how', hows.map(word => [word, word]), how, 'How')}${pick ? choice('what', pick.map(word => [word, word]), what, 'Which') : `<input class="u-input" data-part="what" type="number" inputmode="numeric" value="${what}" aria-label="Year">`}<button type="button" class="u-btn" aria-label="Remove rule ${i + 1}">Remove</button></li>`; }).join(''); find(); };
const find = () => { const found = people.filter(person => !rules.length || rules[mode.value](rule => fits(person, rule))); root.querySelector('h3').textContent = `${found.length} of ${people.length}`; names.innerHTML = people.map(person => `<li class="${found.includes(person) ? 'on' : ''}">${person.name}</li>`).join(''); };
list.addEventListener('input', ({ target }) => { const { i } = target.closest('li').dataset, rule = rules[i], { part } = target.dataset; rule[part] = target.value; if (part !== 'kind') return find(); const { how, pick, start } = kinds[rule.kind]; Object.assign(rule, { how: how[0], what: pick?.[0] ?? start }); draw(); list.children[i].querySelector('select').focus(); });
list.addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; rules.splice(button.closest('li').dataset.i, 1); draw(); (list.querySelector('button') ?? root.querySelector('div > .u-btn')).focus(); });
root.querySelector('div > .u-btn').addEventListener('click', () => { rules.push({ kind: 'paid', how: 'this year:', what: 'no' }); draw(); list.lastElementChild.querySelector('select').focus(); });
mode.addEventListener('change', find); draw();
</script>
```

## Node editor
Boxes joined by lines, and something running through them.
> Build the editor for the heating in a village hall.
- A line that carries a "yes" is thick and coloured, so you can see why the boiler is on.
- Drag from one dot to another to join them. Or press one, then the other.
- Pressing a dot that has a line takes the line off.
- Boxes move with the mouse, a finger or the arrow keys. Loops are refused, with a reason.
Avoid: a dotted grid with glowing lines, boxes full of settings, an editor where nothing happens until you press Run.
Done: you turn the thermometer down and watch the boiler light.
Also: flow editor, workflow builder, flowchart
Stage: wide 520
```html
<style>
/*btn*/
/*range*/
/*switch*/
.u-nodes { width: 100%; font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-nodes > div { position: relative; height: 410px; overflow: auto; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-nodes .sheet { position: relative; width: 1060px; height: 100%; }
.u-nodes .wires { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; pointer-events: none; }
.u-nodes .wires path { stroke: var(--u-edge); stroke-width: 3; }
.u-nodes .wires .on { stroke: #f2542d; stroke-width: 8; }
.u-nodes .box { position: absolute; left: 0; top: 0; width: 208px; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-nodes .box.on { background: var(--u-tint, #f0d0d8); }
.u-nodes h3 { margin: 0; padding: 10px 14px 9px; font-size: 1.1875rem; line-height: 1.15; letter-spacing: -.03em; cursor: grab; touch-action: none; border-radius: var(--u-r-panel); }
.u-nodes .box p { display: flex; align-items: center; gap: 10px; min-height: 32px; margin: 0; padding: 0 14px 10px; }
.u-nodes .box .u-range { flex: 1; }
.u-nodes .dot { position: absolute; width: 30px; height: 30px; padding: 0; background: none; border: 0; border-radius: 50%; cursor: pointer; touch-action: none; }
.u-nodes .dot::before { content: ""; position: absolute; inset: 6px; background: var(--u-ground); border: 3px solid var(--u-ink); border-radius: 50%; }
.u-nodes .dot:is(:hover, .from)::before { inset: 2px; background: #f2542d; }
.u-nodes .out { right: -16px; top: 8px; } .u-nodes .in { left: -16px; }
.u-nodes .flame { display: block; width: 62px; margin: 0 auto 6px; } .u-nodes .box:not(.on) .flame { opacity: .25; }
.u-nodes > p { min-height: 1.35em; margin: 10px 0 0; }
</style>
<section class="u-nodes"><div tabindex="0" aria-label="Heating plan"><div class="sheet"><svg class="wires" aria-hidden="true"></svg></div></div><p role="status"></p></section>
<script>
/*drag-js*/
const boxes = {
  temp: { name: 'Thermometer', x: 26, y: 30, value: 14, body: '<p><b></b><span class="u-range"><input type="range" min="5" max="25" value="14" aria-label="Temperature"></span></p>', gives: () => boxes.temp.value, say: n => `${n}°` },
  door: { name: 'Someone’s in', x: 26, y: 224, value: true, body: '<p><input type="checkbox" role="switch" class="u-switch" aria-label="Someone’s in" checked><b></b></p>', gives: () => boxes.door.value, say: n => n ? 'Yes' : 'Nobody' },
  cold: { name: 'Below 17°', x: 306, y: 64, in: ['the temperature'], body: '<p><b></b></p>', gives: ([n]) => typeof n === 'number' && n < 17, say: n => n ? 'Yes, it’s cold' : 'No' },
  both: { name: 'Both of these', x: 574, y: 142, in: ['the first', 'the second'], body: '<p><b></b></p>', gives: ([a, b]) => !!a && !!b, say: n => n ? 'Yes' : 'Not both' },
  heat: { name: 'Boiler', x: 828, y: 96, in: ['the switch'], body: '<svg class="flame" viewBox="0 0 52 60" aria-hidden="true"><path fill="#f2542d" d="M27 0c-4 18-23 22-23 40a22 20 0 0 0 44 0c0-10-6-14-8-22-3 4-4 6-8 8 0-10 0-18-5-26z"/><path fill="#f8b62b" d="M27 32c-3 8-10 10-10 17a10 10 0 0 0 20 0c0-7-7-9-10-17z"/></svg><p style="justify-content: center"><b></b></p>', gives: ([n]) => !!n, say: n => n ? 'Burning' : 'Off' },
};
let wires = [['temp', 'cold', 0], ['cold', 'both', 0], ['door', 'both', 1], ['both', 'heat', 0]], from;
const root = document.querySelector('.u-nodes'), sheet = root.querySelector('.sheet'), svg = root.querySelector('.wires'), say = root.querySelector('[role=status]');
for (const [id, box] of Object.entries(boxes)) {
  box.el = Object.assign(document.createElement('div'), { className: 'box' }); box.el.dataset.id = id;
  box.el.innerHTML = `<h3 tabindex="0" aria-label="${box.name}. Move with the arrow keys">${box.name}</h3>${box.body}${(box.in ?? []).map((name, i) => `<button type="button" class="dot in" data-slot="${i}" style="top: ${8 + i * 38}px" aria-label="Into ${box.name}: ${name}"></button>`).join('')}${id === 'heat' ? '' : `<button type="button" class="dot out" aria-label="Out of ${box.name}"></button>`}`; sheet.append(box.el);
  const head = box.el.querySelector('h3'), move = (x, y) => { box.x = Math.max(16, Math.min(836, x)); box.y = Math.max(4, Math.min(300, y)); show(); }; let start;
  drag(head, (event, down) => move(start[0] + event.clientX - down.clientX, start[1] + event.clientY - down.clientY), () => { start = [box.x, box.y]; });
  head.addEventListener('keydown', event => { const by = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key]; if (by) { event.preventDefault(); move(box.x + by[0], box.y + by[1]); } });
}
const value = id => boxes[id].gives((boxes[id].in ?? []).map((_, slot) => { const wire = wires.find(([, to, at]) => to === id && at === slot); return wire && value(wire[0]); }));
const reaches = (id, goal) => id === goal || wires.some(([a, b]) => a === id && reaches(b, goal));
const curve = (x, y, a, b) => { const bend = Math.max(28, Math.abs(a - x) / 2); return `M${x} ${y}C${x + bend} ${y} ${a - bend} ${b} ${a} ${b}`; };
const show = loose => {
  for (const [id, box] of Object.entries(boxes)) { const now = value(id); box.el.style.translate = `${box.x}px ${box.y}px`; box.el.classList.toggle('on', now === true); box.el.querySelector('b').textContent = box.say(now); }
  svg.innerHTML = wires.map(([a, b, slot]) => `<path class="${a === 'temp' ? '' : value(a) ? 'on' : ''}" d="${curve(boxes[a].x + 208, boxes[a].y + 23, boxes[b].x, boxes[b].y + 23 + slot * 38)}"/>`).join('') + (loose ? `<path d="${curve(boxes[from].x + 208, boxes[from].y + 23, ...loose)}"/>` : '');
  const range = boxes.temp.el.querySelector('.u-range'); range.style.setProperty('--at', (boxes.temp.value - 5) / 20);
};
const pick = id => { from = id; for (const dot of sheet.querySelectorAll('.out')) dot.classList.toggle('from', dot.parentElement.dataset.id === id); };
const join = (to, slot) => { if (reaches(to, from)) { say.textContent = `${boxes[from].name} already depends on ${boxes[to].name}, so that would go round in circles.`; pick(); return show(); } wires = wires.filter(wire => wire[1] !== to || wire[2] !== slot); wires.push([from, to, slot]); say.textContent = `${boxes[from].name} now goes into ${boxes[to].name}`; pick(); show(); };
sheet.addEventListener('pointerdown', event => {
  const dot = event.target.closest('.out'); if (!dot) return; pick(dot.parentElement.dataset.id);
  const go = move => { const box = sheet.getBoundingClientRect(); show([move.clientX - box.x, move.clientY - box.y]); };
  addEventListener('pointermove', go); addEventListener('pointerup', up => { removeEventListener('pointermove', go); const hit = document.elementFromPoint(up.clientX, up.clientY)?.closest('.in'); if (hit) join(hit.parentElement.dataset.id, +hit.dataset.slot); else show(); }, { once: true });
});
sheet.addEventListener('click', event => {
  const dot = event.target.closest('.dot'); if (!dot) return; const { id } = dot.parentElement.dataset; if (dot.matches('.out')) { pick(id); say.textContent = 'Now press the dot it should go to'; return; }
  const slot = +dot.dataset.slot; if (from) return join(id, slot); const count = wires.length; wires = wires.filter(wire => wire[1] !== id || wire[2] !== slot); say.textContent = wires.length < count ? `Nothing goes into ${boxes[id].name} there now` : 'Press the dot it should come from first'; show();
});
sheet.addEventListener('input', ({ target }) => { if (target.type === 'range') boxes.temp.value = +target.value; else boxes.door.value = target.checked; show(); });
show(); say.textContent = 'Drag the thermometer to 18 and see what happens';
</script>
```

## Mind map
Thoughts around a thought.
> Build a mind map for planning a village fair.
- It arranges itself. Nobody has to line anything up. On a phone it's an indented list.
- Each main branch has its own colour, and its lines get thinner as they go out.
- You can add, rename and remove with buttons or keys.
- The arrow keys go from one thought to the next, the way they look.
Avoid: dragging bubbles about, pictures on every branch, a map that starts empty.
Done: ten ideas in two minutes, and none of them overlap.
Also: brainstorm, idea map
Stage: wide 520
```html
<style>
/*btn*/
/*field*/
.u-mind { width: 100%; font: 1rem/1.2 var(--u-font); color: var(--u-ink); }
.u-mind > div { overflow: auto; }
.u-mind .map { position: relative; width: max(100%, 860px); height: 380px; }
.u-mind svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; }
.u-mind .map button { position: absolute; left: calc(50% + var(--x) * 1px); top: calc(var(--y) * 1px); min-height: 34px; padding: 4px 11px 6px; font: 600 1.0625rem/1.15 var(--u-font); letter-spacing: -.02em; color: inherit; white-space: nowrap; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-control); translate: var(--shift) -50%; cursor: pointer; }
.u-mind .map .main { padding: 6px 14px 9px; font-size: 1.375rem; font-weight: 800; letter-spacing: -.045em; word-spacing: .08em; color: var(--on); background: var(--k); }
.u-mind .map .root { padding: 14px 20px 18px; font-size: 2rem; line-height: .95; font-weight: 850; letter-spacing: -.06em; word-spacing: .08em; color: #fff; background: #17191c; }
.u-mind .map [aria-pressed="true"] { outline: 4px solid var(--u-ink); outline-offset: 2px; }
@media (max-width: 640px) { .u-mind > div { overflow: visible; } .u-mind .map { display: grid; justify-items: start; gap: 7px; width: 100%; height: auto; } .u-mind .map svg { display: none; } .u-mind .map button { position: static; margin-left: calc((var(--depth) - 1) * 26px); translate: none; } .u-mind .map button:not(.root, .main) { color: #17191c; background: color-mix(in srgb, var(--k), #fff 72%); } .u-mind .map .root { margin-left: 0; } }
.u-mind form { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; }
.u-mind form .u-input { width: min(16rem, 100%); }
</style>
<section class="u-mind"><div><div class="map" role="group" aria-label="Ideas for the fair"></div></div><form><input class="u-input" aria-label="Name of the chosen idea" autocomplete="off"><button type="button" class="u-btn main">Add to it</button><button type="button" class="u-btn">Remove</button></form></section>
<script>
const make = (text, kids = []) => ({ text, kids: kids.map(kid => typeof kid === 'string' ? make(kid) : kid) });
const fair = make('Village fair', [make('Food', ['Cake stall', 'Hog roast', 'Who brings plates?']), make('Games', ['Welly throwing', 'Guess the marrow']), make('If it rains', ['The barn', 'More tea']), make('Music', ['Brass band', 'Not Colin'])]), colours = [['#f2542d', '#17191c'], ['#f8b62b', '#17191c'], ['#8ecbf5', '#17191c'], ['#16794a', '#fff'], ['#f78fb3', '#17191c'], ['#2745bd', '#fff']];
const root = document.querySelector('.u-mind'), map = root.querySelector('.map'), form = root.querySelector('form'), field = form.querySelector('input'), [add, remove] = form.querySelectorAll('button'); let now = fair.kids[1], spots;
const leaves = one => one.kids.reduce((sum, kid) => sum + leaves(kid), 0) || 1;
const lay = () => {
  spots = new Map([[fair, { x: 0, y: 190, depth: 0 }]]); const sides = [[], []]; for (const kid of fair.kids) { const [a, b] = sides.map(side => side.reduce((sum, one) => sum + leaves(one), 0)); kid.side ??= a <= b ? 0 : 1; sides[kid.side].push(kid); }
  sides.forEach((side, s) => { const way = s ? -1 : 1, all = side.reduce((sum, kid) => sum + leaves(kid), 0), step = Math.min(66, 372 / all); let y = 190 - all * step / 2; const put = (one, depth, parent, k) => { const top = y, spot = { x: way * (depth === 1 ? 150 : 90 + depth * 98), depth, parent, way, k }; spots.set(one, spot); for (const kid of one.kids) put(kid, depth + 1, one, k); if (!one.kids.length) y += step; spot.y = (top + y) / 2; }; for (const kid of side) put(kid, 1, fair, fair.kids.indexOf(kid) % colours.length); });
};
const show = focus => {
  lay(); map.replaceChildren(document.createElementNS('http://www.w3.org/2000/svg', 'svg'));
  for (const [one, { x, y, depth, way = 0, k = 0 }] of spots) { const button = Object.assign(document.createElement('button'), { type: 'button', className: ['root', 'main'][depth] ?? '', textContent: one.text, ariaPressed: one === now }); button.style = `--x: ${x}; --y: ${y}; --depth: ${depth}; --shift: ${way ? way > 0 ? '0' : '-100%' : '-50%'}; --k: ${colours[k][0]}; --on: ${colours[k][1]}`; button.addEventListener('click', () => { now = one; show(true); }); one.el = button; map.append(button); }
  lines(); field.value = now.text; remove.disabled = now === fair; if (focus) now.el.focus();
};
const lines = () => { const half = map.clientWidth / 2; map.firstChild.innerHTML = [...spots].filter(([, spot]) => spot.parent).map(([, { x, y, depth, parent, way, k }]) => { const from = spots.get(parent), start = half + from.x + (parent === fair ? 0 : way * parent.el.offsetWidth); return `<path stroke="${colours[k][0]}" stroke-width="${depth === 1 ? 9 : 4}" d="M${start} ${from.y}C${start + way * (parent === fair ? 110 : 30)} ${from.y} ${half + x - way * 40} ${y} ${half + x + way * 4} ${y}"/>`; }).join(''); };
add.addEventListener('click', () => { const one = make('New idea'); now.kids.push(one); now = one; show(); field.focus(); field.select(); });
remove.addEventListener('click', () => { const { parent } = spots.get(now); parent.kids.splice(parent.kids.indexOf(now), 1); now = parent; show(true); });
field.addEventListener('input', () => { now.text = field.value; now.el.textContent = field.value || ' '; lines(); }); form.addEventListener('submit', event => { event.preventDefault(); show(true); });
map.addEventListener('keydown', event => {
  if (event.key === 'Delete' && now !== fair) return remove.click(); const here = spots.get(now), way = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key]; if (!way) return; event.preventDefault();
  const best = [...spots].filter(([, { x, y }]) => way[0] ? (x - here.x) * way[0] > 20 : (y - here.y) * way[1] > 5 && Math.abs(x - here.x) < 60).sort(([, a], [, b]) => Math.hypot(a.x - here.x, (a.y - here.y) * (way[0] ? 2 : 1)) - Math.hypot(b.x - here.x, (b.y - here.y) * (way[0] ? 2 : 1)))[0]; if (best) { [now] = best; show(true); }
});
show(); document.fonts.ready.then(() => { lines(); const box = map.parentElement; box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2; }); addEventListener('resize', lines);
</script>
```

## Property panel
Exact numbers for the thing you're looking at.
> Build the side panel for people who make signs for shop doors.
- Dragging the name of a number sideways changes it. So do the arrow keys, ten at a time with Shift.
- A number field also takes a sum, like 60/2.
- What you changed is marked, and pressing the mark puts the old value back.
- The sign follows while you drag.
Avoid: labels like "W" and "H", a panel with forty fields, a slider for a number people know.
Done: the sign is 42 cm wide because that's how wide the door is.
Also: inspector, property grid, controls, tweaks
Stage: wide 480
```html
<style>
/*btn*/
/*field*/
.u-props { display: grid; grid-template-columns: 1fr 17.5rem; box-sizing: border-box; width: min(56rem, 100%); overflow: hidden; font: 1rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-props .view { display: grid; place-items: center; min-height: 390px; overflow: hidden; background: #8ecbf5; border-right: 1px solid; }
.u-props .sign { position: relative; display: grid; place-items: center; box-sizing: border-box; width: calc(var(--w) * 6px); height: calc(var(--h) * 6px); font-size: calc(var(--size) * 6px); line-height: .9; font-weight: 850; letter-spacing: -.055em; word-spacing: .08em; text-align: center; text-wrap: balance; color: var(--on); background: var(--k); border-radius: calc(var(--round) * 6px); rotate: calc(var(--turn) * 1deg); transform-origin: 50% -50px; }
.u-props .sign::before { content: ""; position: absolute; left: 18%; right: 18%; bottom: 100%; height: 56px; background: #17191c; clip-path: polygon(50% 0, 100% 100%, calc(100% - 3px) 100%, 50% 4px, 3px 100%, 0 100%); }
.u-props form { display: grid; align-content: start; gap: 8px; padding: 16px; }
.u-props .row { display: grid; grid-template-columns: 1fr 5rem 2.25rem; align-items: center; gap: 8px; }
.u-props .row .u-input { min-height: 40px; }
.u-props .row label { display: flex; align-items: center; min-height: 40px; font-weight: 600; cursor: ew-resize; touch-action: none; user-select: none; }
.u-props .row button { grid-column: 1 / -1; justify-self: start; margin-top: -8px; padding: 4px 0 6px; font: inherit; color: var(--u-accent); text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; }
.u-props .row button[hidden] { display: none; }
.u-props fieldset { display: flex; gap: 6px; margin: 6px 0 0; padding: 0; border: 0; }
.u-props fieldset label { position: relative; flex: 1; height: 42px; background: var(--c); border: 1px solid; border-radius: var(--u-r-control); }
.u-props fieldset label:has(:checked) { outline: 3px solid var(--u-ink); outline-offset: 1px; }
.u-props fieldset label:has(:focus-visible) { outline-offset: 3px; }
.u-props fieldset input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
@media (max-width: 680px) { .u-props { grid-template-columns: 100%; } .u-props .view { min-height: 290px; border-right: 0; border-bottom: 1px solid; } .u-props .sign { zoom: .8; } }
</style>
<section class="u-props"><div class="view"><div class="sign">Back in five minutes</div></div><form aria-label="The sign"><input class="u-input" name="words" value="Back in five minutes" aria-label="Words"></form></section>
<script>
/*drag-js*/
const start = { w: 42, h: 24, size: 7, round: 2, turn: -3 }, now = { ...start }, rows = [['w', 'Width', 'cm', 12, 60], ['h', 'Height', 'cm', 8, 40], ['size', 'Letters', 'cm', 2, 16], ['round', 'Corners', 'cm', 0, 20], ['turn', 'Turn', 'deg', -45, 45]], colours = [['Orange', '#f2542d', '#17191c'], ['Yellow', '#f8b62b', '#17191c'], ['Green', '#16794a', '#fff'], ['White', '#fff', '#17191c'], ['Black', '#17191c', '#fff']];
const root = document.querySelector('.u-props'), sign = root.querySelector('.sign'), form = root.querySelector('form');
const sum = text => { const [, a, sign, b] = text.replace(',', '.').match(/^\s*(-?[\d.]+)\s*(?:([-+*/x])\s*([\d.]+))?\s*$/) ?? []; return { undefined: +a, '+': +a + +b, '-': a - b, '*': a * b, x: a * b, '/': a / b }[sign]; };
const show = () => { for (const [key] of rows) { sign.style.setProperty(`--${key}`, now[key]); const row = form.querySelector(`[data-key=${key}]`); row.querySelector('input').value = now[key]; const back = row.querySelector('button'); back.hidden = now[key] === start[key]; back.textContent = `It was ${start[key]}`; } };
for (const [key, name, unit, min, max] of rows) {
  form.insertAdjacentHTML('beforeend', `<div class="row" data-key="${key}"><label for="p-${key}">${name}</label><input class="u-input" id="p-${key}" inputmode="decimal"><span>${unit}</span><button type="button"></button></div>`);
  const row = form.lastElementChild, field = row.querySelector('input'), set = value => { if (Number.isFinite(value)) now[key] = Math.round(Math.max(min, Math.min(max, value)) * 10) / 10; show(); }; let from;
  drag(row.querySelector('label'), (event, down) => set(from + Math.round((event.clientX - down.clientX) / 4)), () => { from = now[key]; });
  field.addEventListener('change', () => set(sum(field.value))); row.querySelector('button').addEventListener('click', () => { set(start[key]); field.focus(); });
  field.addEventListener('keydown', event => { const by = { ArrowUp: 1, ArrowDown: -1 }[event.key]; if (by) { event.preventDefault(); set((sum(field.value) || 0) + by * (event.shiftKey ? 10 : 1)); } });
}
form.insertAdjacentHTML('beforeend', `<fieldset aria-label="Colour">${colours.map(([name, c], i) => `<label style="--c: ${c}"><input type="radio" name="colour" value="${i}" aria-label="${name}" ${i ? '' : 'checked'}></label>`).join('')}</fieldset>`);
form.addEventListener('input', ({ target }) => { if (target.name === 'words') sign.textContent = target.value; if (target.name === 'colour') paint(); }); form.addEventListener('submit', event => event.preventDefault());
const paint = () => { const [, k, on] = colours[form.colour.value]; sign.style.setProperty('--k', k); sign.style.setProperty('--on', on); }; paint(); show();
</script>
```

## Keyframe timeline
When each thing moves, laid out on a line.
> Build the timeline for making a whale jump out of the sea.
- Each kind of movement has its own row, with a diamond where it's set.
- Diamonds can be dragged in time. The picture follows straight away.
- Choosing one shows its value underneath, where you can change it.
- The arrow keys move a diamond by a tenth of a second. Delete takes it away.
Avoid: curves nobody asked for, a hundred rows, diamonds too small for a finger.
Done: the whale lands a bit later, and it took one drag.
Also: animation timeline, timeline editor
Stage: wide 560
```html
<style>
/*btn*/
/*range*/
.u-keyframes { width: min(56rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-keyframes > svg { display: block; width: 100%; border-radius: var(--u-r-panel); }
.u-keyframes .rows { position: relative; margin: 6px 0 12px; }
.u-keyframes .row { display: grid; grid-template-columns: 5rem 1fr; align-items: center; height: 42px; font-weight: 650; }
.u-keyframes .track { position: relative; height: 28px; margin: 0 14px; background: var(--u-ground); border: 1px solid; border-radius: 4px; }
.u-keyframes .track::before { content: ""; position: absolute; left: calc(var(--from) * 100%); right: calc(100% - var(--to) * 100%); top: 8px; bottom: 8px; background: var(--u-tint, #f0d0d8); border: 1px solid var(--u-accent); }
.u-keyframes .u-range { grid-column: 2; margin: 0; }
.u-keyframes .key { position: absolute; left: calc(var(--at) * 100%); top: 50%; width: 34px; height: 40px; padding: 0; background: none; border: 0; border-radius: var(--u-r-control); translate: -50% -50%; cursor: ew-resize; touch-action: none; }
.u-keyframes .key::before { content: ""; position: absolute; left: 8px; top: 11px; width: 16px; height: 16px; background: var(--u-ground); border: 1.5px solid var(--u-ink); rotate: 45deg; }
.u-keyframes .key[aria-pressed="true"]::before { background: #f2542d; }
.u-keyframes .rows::after { content: ""; position: absolute; left: calc(5rem + 14px + var(--at) * (100% - 5rem - 28px)); top: 34px; bottom: 0; width: 2px; margin-left: -1px; background: var(--u-ink); pointer-events: none; }
.u-keyframes footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
.u-keyframes footer .main { min-width: 6rem; }
.u-keyframes footer label { display: flex; flex: 1 1 15rem; align-items: center; gap: 12px; font-weight: 600; white-space: nowrap; }
.u-keyframes footer .u-range { flex: 1; min-width: 5rem; }
</style>
<section class="u-keyframes"><svg viewBox="0 0 800 260" role="img" aria-label="A whale jumping out of the sea"><path fill="#f7b3ca" d="M0 0h800v260H0z"/><circle cx="640" cy="80" r="44" fill="#f8b62b"/><path fill="#5f8fb5" d="M0 184h800v76H0z"/><g class="whale"><path fill="#122466" d="M-72 6c0-32 34-46 72-46 34 0 58 12 76 32 8-12 6-26 2-34 16 2 24 12 26 22 8-8 20-10 30-6-8 22-26 38-50 42-20 26-52 34-86 34-44 0-70-16-70-44z"/><path fill="#fff" d="M-70 16c20 14 56 18 100 14-20 16-46 20-32 20-40 0-64-12-68-34z"/><circle cx="-42" cy="-4" r="4.5" fill="#fff"/></g><path fill="#2c6f8f" d="M0 206q50-20 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0v54H0z"/></svg><div class="rows"><div class="row"><span>Time</span><div class="u-range"><input type="range" min="0" max="4" step="0.05" value="1.5" aria-label="Time"></div></div></div><footer><button type="button" class="u-btn main">Play</button><label><span></span><span class="u-range"><input type="range" aria-label="Value"></span></label></footer></section>
<script>
/*drag-js*/
const long = 4, tracks = { Across: { keys: [[0, 60], [4, 730]], min: 0, max: 800, unit: 'px' }, Height: { keys: [[.5, -60], [1.9, 130], [3.3, -60]], min: -80, max: 160, unit: 'px' }, Turn: { keys: [[.5, 34], [1.9, 0], [3.3, -40]], min: -90, max: 90, unit: '°' } };
const root = document.querySelector('.u-keyframes'), whale = root.querySelector('.whale'), rows = root.querySelector('.rows'), time = rows.querySelector('input'), play = root.querySelector('.main'), label = root.querySelector('footer label'), amount = label.querySelector('input'); let now = 1.5, chosen = tracks.Height.keys[1], owner = 'Height', playing = false, before;
const at = (keys, t) => { const next = keys.findIndex(key => key[0] >= t); if (next === 0) return keys[0][1]; if (next < 0) return keys.at(-1)[1]; const [a, from] = keys[next - 1], [b, to] = keys[next], k = (t - a) / (b - a); return from + (to - from) * (.5 - Math.cos(k * Math.PI) / 2); };
const show = () => {
  const [x, y, turn] = Object.values(tracks).map(({ keys }) => at(keys, now)); whale.setAttribute('transform', `translate(${800 - x} ${200 - y}) rotate(${turn})`); time.value = now; time.setAttribute('aria-valuetext', `${now.toFixed(1)} seconds`); time.parentElement.style.setProperty('--at', now / long); rows.style.setProperty('--at', now / long); play.textContent = playing ? 'Stop' : 'Play';
  for (const [name, { keys, el }] of Object.entries(tracks)) { el.style.setProperty('--from', keys[0][0] / long); el.style.setProperty('--to', keys.at(-1)[0] / long); for (const button of el.children) { const { key } = button; button.style.setProperty('--at', key[0] / long); button.ariaPressed = key === chosen; button.ariaLabel = `${name} at ${key[0].toFixed(1)} seconds`; } }
  const { min, max, unit } = tracks[owner]; Object.assign(amount, { min, max, value: chosen[1] }); amount.parentElement.style.setProperty('--at', (chosen[1] - min) / (max - min)); label.firstChild.textContent = `${owner} at ${chosen[0].toFixed(1)} s: ${Math.round(chosen[1])}${unit === '°' ? '' : ' '}${unit}`;
};
const choose = (name, key) => { owner = name; chosen = key; now = key[0]; show(); };
for (const [name, track] of Object.entries(tracks)) {
  rows.insertAdjacentHTML('beforeend', `<div class="row"><span>${name}</span><div class="track"></div></div>`); track.el = rows.lastElementChild.lastChild;
  for (const key of track.keys) {
    const button = Object.assign(document.createElement('button'), { type: 'button', className: 'key', key }); track.el.append(button); let from;
    const move = t => { const i = track.keys.indexOf(key), low = track.keys[i - 1]?.[0] + .1 || 0, high = track.keys[i + 1]?.[0] - .1 || long; key[0] = Math.round(Math.max(low, Math.min(high, t)) * 20) / 20; choose(name, key); };
    drag(button, (event, down) => move(from + (event.clientX - down.clientX) / track.el.clientWidth * long), () => { playing = false; from = key[0]; choose(name, key); }); button.addEventListener('click', () => choose(name, key));
    button.addEventListener('keydown', event => { const by = { ArrowLeft: -.1, ArrowRight: .1 }[event.key]; if (by) { event.preventDefault(); move(key[0] + by); } if (['Delete', 'Backspace'].includes(event.key) && track.keys.length > 1) { track.keys.splice(track.keys.indexOf(key), 1); button.remove(); choose(name, track.keys[0]); track.el.firstChild.focus(); } });
  }
}
amount.addEventListener('input', () => { chosen[1] = +amount.value; now = chosen[0]; show(); }); time.addEventListener('input', () => { playing = false; now = +time.value; show(); });
const run = t => { if (!playing) return; now += (t - (before ?? t)) / 1000; before = t; if (now >= long) { now = long; playing = false; } show(); requestAnimationFrame(run); };
play.addEventListener('click', () => { playing = !playing; before = undefined; if (now >= long) now = 0; show(); requestAnimationFrame(run); }); show();
</script>
```

## Layers panel
What's in front of what.
> Build the list of layers for a children's picture maker.
- The top of the list is the front of the picture.
- Drag a row to move it, or use the arrow keys on its handle.
- Every row has a small picture of just that layer.
- Hiding a layer doesn't change its place.
Avoid: "Layer 1 copy 3", an eye that's hard to tell from a closed eye, a list that jumps while you drag.
Done: the goat ends up in front of the house.
Also: layer list, layer tree
Stage: half 520
```html
<style>
/*btn*/
.u-layers { width: min(33rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-layers > svg { display: block; width: 100%; margin-bottom: 10px; background: #fff; border-radius: var(--u-r-panel); }
.u-layers ul { display: grid; gap: 4px; margin: 0; padding: 0; list-style: none; }
.u-layers li { display: grid; grid-template-columns: 34px 64px 1fr auto; align-items: center; gap: 12px; padding: 4px 6px 4px 4px; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-control); }
.u-layers li.held { position: relative; z-index: 1; background: #f8b62b; }
.u-layers li svg { display: block; width: 64px; background: #dfe1e4; border-radius: 4px; }
.u-layers li b { font-size: 1.125rem; letter-spacing: -.02em; }
.u-layers li.off :is(b, svg) { opacity: .4; }
.u-layers .grip { display: grid; gap: 4px; align-content: center; justify-items: center; height: 40px; padding: 0; background: none; border: 0; border-radius: 4px; cursor: grab; touch-action: none; }
.u-layers .grip::before, .u-layers .grip::after { content: ""; width: 18px; height: 3px; background: currentColor; box-shadow: 0 7px currentColor; }
.u-layers .grip::after { margin-top: 7px; height: 0; box-shadow: none; }
.u-layers li .u-btn { --pad: 11px; min-width: 4.25rem; min-height: 38px; }
</style>
<section class="u-layers"><svg viewBox="0 0 400 190" role="img" aria-label="The picture"></svg><ul></ul><p class="u-sr" role="status" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)"></p></section>
<script>
/*drag-js*/
const parts = {
  Goat: '<path d="M252 140v34m16-30v30m48-30v30m14-34v34" stroke="#17191c" stroke-width="6"/><path fill="#fff" stroke="#17191c" stroke-width="2.5" d="M240 116q2-16 20-16h58q20 0 20 20 0 28-24 28h-52q-24 0-22-32z"/><path fill="#fff" stroke="#17191c" stroke-width="2.5" d="M250 118q-26 6-38-8l10-20q22-10 34 8z"/><path d="M234 86q-2-20 14-24M242 88q4-16 18-18" stroke="#17191c" stroke-width="5" fill="none"/><circle cx="232" cy="98" r="2.8" fill="#17191c"/><path d="m216 114-4 16 12-12z" fill="#17191c"/>',
  Tree: '<path fill="#7a4a2c" d="M334 104h12v66h-12z"/><circle cx="340" cy="78" r="40" fill="#16794a"/><circle cx="326" cy="66" r="6" fill="#f2542d"/><circle cx="352" cy="88" r="6" fill="#f2542d"/><circle cx="350" cy="56" r="6" fill="#f2542d"/>',
  House: '<path fill="#f8b62b" d="M170 84h126v84H170z"/><path fill="#b0300c" d="m156 88 77-54 77 54z"/><path fill="#17191c" d="M220 124h26v44h-26zM184 104h22v22h-22zm76 0h22v22h-22z"/>',
  Hills: '<path fill="#8fbf5a" d="M0 150q70-50 160-14t240-10v64H0z"/>',
  Sky: '<path fill="#8ecbf5" d="M0 0h400v190H0z"/><circle cx="70" cy="50" r="24" fill="#fff3c4"/>',
};
const root = document.querySelector('.u-layers'), picture = root.querySelector('svg'), list = root.querySelector('ul'), say = root.querySelector('[role=status]');
list.innerHTML = Object.entries({ House: 0, Goat: 0, Tree: 0, Hills: 0, Sky: 0 }).map(([name]) => `<li data-name="${name}"><button type="button" class="grip" aria-label="Move ${name}. Use the arrow keys"></button><svg viewBox="0 0 400 190" aria-hidden="true">${parts[name]}</svg><b>${name}</b><button type="button" class="u-btn" aria-label="Hide ${name}">Hide</button></li>`).join('');
const draw = () => { picture.innerHTML = [...list.children].reverse().filter(row => !row.matches('.off')).map(row => parts[row.dataset.name]).join(''); };
const tell = row => { draw(); say.textContent = `${row.dataset.name} is ${[...list.children].indexOf(row) + 1} from the front`; };
for (const row of list.children) {
  const grip = row.querySelector('.grip'), hide = row.querySelector('.u-btn');
  // The rows around it move, never the one being held, so the pointer keeps hold of it.
  drag(grip, event => { const { previousElementSibling: up, nextElementSibling: down } = row, middle = one => { const box = one.getBoundingClientRect(); return box.top + box.height / 2; }; if (up && event.clientY < middle(up)) { row.after(up); tell(row); } else if (down && event.clientY > middle(down)) { row.before(down); tell(row); } }, () => row.classList.add('held'), () => row.classList.remove('held'));
  grip.addEventListener('keydown', event => { const { previousElementSibling: up, nextElementSibling: down } = row; if (event.key === 'ArrowUp' && up) row.after(up); else if (event.key === 'ArrowDown' && down) row.before(down); else return; event.preventDefault(); tell(row); });
  hide.addEventListener('click', () => { const off = row.classList.toggle('off'); hide.textContent = off ? 'Show' : 'Hide'; hide.ariaLabel = `${hide.textContent} ${row.dataset.name}`; draw(); });
}
draw();
</script>
```

## Shortcut recorder
Press the keys you'd like to use.
> Build the page where a radio presenter chooses keys for the buttons they use on air.
- Press "Change", then the keys. They appear as you hold them.
- If the keys are taken it says by what, and offers to swap.
- Keys the browser needs for itself are refused, with the reason.
- Escape cancels. "Take off" leaves it without keys.
Avoid: a text field where you type "Ctrl+Shift+P", symbols without names, finding out about a clash on air.
Done: the presenter plays the jingle without looking down.
Also: key binding, hotkey input, keymap
Stage: half 460
```html
<style>
/*btn*/
.u-caps { width: min(32rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-caps ul { margin: 0; padding: 0; list-style: none; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); overflow: hidden; }
.u-caps li { display: grid; grid-template-columns: 1fr auto auto; align-items: center; gap: 6px 14px; min-height: 48px; padding: 9px 10px 9px 16px; }
.u-caps li + li { border-top: 1px solid var(--u-line); }
.u-caps li > b { font-size: 1.125rem; letter-spacing: -.02em; }
.u-caps li.on { background: var(--u-tint, #f0d0d8); }
.u-caps .keys { display: flex; gap: 5px; }
.u-caps kbd { min-width: 1.4em; padding: 6px 9px 9px; font: 700 1rem/1 var(--u-font); text-align: center; color: #fff; background: #17191c; border-radius: 5px; box-shadow: inset 0 -4px #4a4f57; }
.u-caps li .u-btn { min-width: 5.5rem; }
.u-caps [role="status"] { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; min-height: 44px; margin: 12px 0 0; }
@media (max-width: 480px) { .u-caps li { grid-template-columns: 1fr auto; } .u-caps .keys { grid-column: 1; grid-row: 2; } .u-caps li .u-btn { grid-row: span 2; } }
</style>
<section class="u-caps"><ul></ul><p role="status"></p></section>
<script>
const mac = /Mac|iP/.test(navigator.platform), main = mac ? 'Cmd' : 'Ctrl', keys = { 'Play the jingle': [main, 'J'], 'Cut the microphone': ['Space'], 'Next song': [main, 'Shift', 'N'], 'Call the studio': [] }, kept = { W: 'closes the tab', T: 'opens a new tab', N: 'opens a new window', R: 'loads the page again', Q: 'closes the browser' };
const root = document.querySelector('.u-caps'), list = root.querySelector('ul'), say = root.querySelector('[role=status]'); let now;
const draw = held => { list.innerHTML = Object.entries(keys).map(([name, set]) => { const shown = name === now ? held ?? [] : set; return `<li class="${name === now ? 'on' : ''}" data-name="${name}"><b>${name}</b><span class="keys">${shown.length ? shown.map(key => `<kbd>${key}</kbd>`).join('') : name === now ? 'Press them now' : 'No keys yet'}</span><button type="button" class="u-btn" data-act="${name === now ? 'clear' : 'change'}" aria-label="${name === now ? 'Take off the keys for' : 'Change the keys for'} ${name}">${name === now ? 'Take off' : 'Change'}</button></li>`; }).join(''); };
const focus = name => list.querySelector(`[data-name="${name}"] button`).focus();
const finish = (text, ...more) => { const name = now; now = undefined; draw(); focus(name); say.replaceChildren(text, ...more); };
list.addEventListener('click', event => { const { act } = event.target.dataset; if (!act) return; const { name } = event.target.closest('li').dataset; if (act === 'clear') { keys[name] = []; return finish(`${name} has no keys now`); } now = name; draw(); focus(name); say.textContent = 'Hold the keys together. Escape leaves it as it was.'; });
const pressed = event => [event.metaKey && 'Cmd', event.ctrlKey && 'Ctrl', event.altKey && (mac ? 'Option' : 'Alt'), event.shiftKey && 'Shift'].filter(Boolean);
root.addEventListener('keydown', event => {
  if (!now || event.key === 'Tab') return; event.preventDefault(); if (event.key === 'Escape') return finish('Left as it was');
  const held = pressed(event); if (['Meta', 'Control', 'Alt', 'Shift'].includes(event.key)) return draw(held), focus(now);
  const key = event.code.replace(/^Key|^Digit|^Arrow/, ''), set = [...held, key]; if (held.length === 1 && held[0] === main && kept[key]) { say.textContent = `${main} and ${key} ${kept[key]}, so the browser won’t share it. Try another.`; return draw(), focus(now); }
  const name = now, taken = Object.keys(keys).find(other => other !== name && keys[other].join() === set.join()), old = keys[name]; if (!taken) { keys[name] = set; return finish(`Saved for ${name}`); }
  const swap = Object.assign(document.createElement('button'), { type: 'button', className: 'u-btn', textContent: 'Swap them' }); swap.addEventListener('click', () => { keys[taken] = old; keys[name] = set; now = name; finish(`Swapped with ${taken}`); }); finish(`Those are for “${taken}”.`, swap);
});
root.addEventListener('focusout', event => { if (now && !root.contains(event.relatedTarget)) setTimeout(() => { if (now && !root.contains(document.activeElement)) { now = undefined; draw(); say.textContent = 'Left as it was'; } }); });
draw(); say.textContent = 'These work while the programme is on air';
</script>
```

## Pan and zoom
A drawing too big for the screen.
> Build the viewer for the floor plan of a museum.
- Drag to move it. Pinch, press the buttons or use plus and minus to zoom.
- It zooms towards the spot you're pointing at.
- A small plan in the corner shows which part you see, and can be dragged too.
- "All of it" always brings the whole plan back.
Avoid: taking over the scroll wheel, getting lost in empty space, blurry text when it's close.
Done: a visitor finds the toilets from the second floor.
Also: zoom canvas, minimap, pinch zoom
Stage: wide 520
```html
<style>
/*btn*/
.u-pan-zoom { position: relative; width: 100%; height: 440px; overflow: hidden; font: 1rem/1.3 var(--u-font); background: #17191c; border-radius: var(--u-r-panel); }
.u-pan-zoom .plan { display: block; width: 100%; height: 100%; touch-action: none; cursor: grab; outline-offset: -5px; outline-color: #f8b62b; }
.u-pan-zoom .plan text { font-family: var(--u-font); font-weight: 800; letter-spacing: -.04em; fill: #17191c; }
.u-pan-zoom .small { position: absolute; right: 12px; bottom: 64px; width: 150px; background: #17191c; border: 2px solid #fff; border-radius: var(--u-r-control); cursor: pointer; touch-action: none; }
.u-pan-zoom .small rect.seen { fill: none; stroke: #fff; stroke-width: 16; }
.u-pan-zoom div { position: absolute; right: 12px; bottom: 12px; display: flex; gap: 6px; }
.u-pan-zoom .u-btn { --pad: 12px; outline-color: #f8b62b; }
@media (max-width: 480px) { .u-pan-zoom .small { width: 104px; } }
</style>
<section class="u-pan-zoom" aria-label="Floor plan"><svg class="plan" tabindex="0" role="application" aria-label="Plan of the ground floor. Arrow keys move it, plus and minus zoom"></svg><svg class="small" viewBox="-20 -20 1240 740" aria-hidden="true"></svg><div><button type="button" class="u-btn" aria-label="Closer"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button><button type="button" class="u-btn" aria-label="Further away"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><button type="button" class="u-btn">All of it</button></div></section>
<script>
/*drag-js*/
const rooms = [['Whale', '#8ecbf5', 0, 0, 520, 400, 64], ['Birds', '#f8b62b', 520, 0, 300, 230, 46], ['Things in jars', '#c8dc4b', 820, 0, 380, 330, 40], ['Entrance', '#fff', 520, 230, 300, 470, 44], ['Rocks', '#f5a083', 0, 400, 300, 300, 46], ['Café', '#f78fb3', 300, 400, 220, 300, 46], ['Dinosaurs', '#9fd3b6', 820, 330, 380, 260, 44], ['Toilets', '#dfe1e4', 820, 590, 190, 110, 26], ['Shop', '#dfe1e4', 1010, 590, 190, 110, 26]];
const doors = 'M500 180h40M640 210v40M800 440h40M360 380v40M280 540h40M500 560h40M900 310v40M800 640h40M980 640h60M640 680v40', whale = '<g transform="translate(270 262) scale(1.9)"><path fill="#122466" d="M-72 6c0-32 34-46 72-46 34 0 58 12 76 32 8-12 6-26 2-34 16 2 24 12 26 22 8-8 20-10 30-6-8 22-26 38-50 42-20 26-52 34-86 34-44 0-70-16-70-44z"/><circle cx="-42" cy="-4" r="4.5" fill="#fff"/></g>';
const details = [[40, 660, 'Please don’t lick them'], [566, 200, 'Mostly stuffed'], [850, 300, 'Not for the squeamish'], [850, 560, 'Bones up to 6 m long'], [330, 660, 'Soup until 15:00'], [560, 660, 'Tickets, coats, maps']].map(([x, y, text]) => `<text x="${x}" y="${y}" font-size="15" style="font-weight: 600; letter-spacing: 0">${text}</text>`).join('');
const art = `${rooms.map(([name, k, x, y, w, h, size]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${k}" stroke="#17191c" stroke-width="10"/><text x="${x + 26}" y="${y + 20 + size}" font-size="${size}">${name}</text>`).join('')}<path d="${doors}" stroke="#fff" stroke-width="13"/>${whale}`;
const root = document.querySelector('.u-pan-zoom'), plan = root.querySelector('.plan'), small = root.querySelector('.small'), [closer, further, all] = root.querySelectorAll('button'), W = 1200, H = 700; plan.innerHTML = art + details; small.innerHTML = `${art}<rect class="seen"/>`;
let view, still = matchMedia('(prefers-reduced-motion: reduce)').matches, frame; const least = () => Math.min(plan.clientWidth / (W + 60), plan.clientHeight / (H + 60));
const show = () => {
  view.zoom = Math.max(least(), Math.min(4, view.zoom)); const w = plan.clientWidth / view.zoom, h = plan.clientHeight / view.zoom, keep = (at, seen, size) => seen > size ? size / 2 : Math.max(seen / 2 - 30, Math.min(size - seen / 2 + 30, at)); view.x = keep(view.x, w, W); view.y = keep(view.y, h, H);
  const box = [view.x - w / 2, view.y - h / 2, w, h]; plan.setAttribute('viewBox', box.join(' ')); ['x', 'y', 'width', 'height'].forEach((key, i) => small.lastChild.setAttribute(key, box[i])); further.disabled = all.disabled = view.zoom <= least() * 1.01; closer.disabled = view.zoom >= 4;
};
// Zooms by k and keeps the spot under (cx, cy) where it is.
const zoom = (k, cx = plan.clientWidth / 2, cy = plan.clientHeight / 2) => { const old = view.zoom; view.zoom = Math.max(least(), Math.min(4, old * k)); const slip = 1 / old - 1 / view.zoom; view.x += (cx - plan.clientWidth / 2) * slip; view.y += (cy - plan.clientHeight / 2) * slip; show(); };
const glide = (k, ...at) => { cancelAnimationFrame(frame); if (still) return zoom(k, ...at); let left = 12; const step = () => { zoom(k ** (1 / 12), ...at); if (--left) frame = requestAnimationFrame(step); }; step(); };
const spot = event => { const box = plan.getBoundingClientRect(); return [event.clientX - box.x, event.clientY - box.y]; }, fingers = new Map();
plan.addEventListener('pointerdown', event => { if (event.button) return; cancelAnimationFrame(frame); plan.setPointerCapture(event.pointerId); fingers.set(event.pointerId, spot(event)); });
plan.addEventListener('pointermove', event => {
  const was = fingers.get(event.pointerId); if (!was) return; const now = spot(event), other = [...fingers].find(([id]) => id !== event.pointerId)?.[1];
  if (other) zoom(Math.hypot(now[0] - other[0], now[1] - other[1]) / Math.max(1, Math.hypot(was[0] - other[0], was[1] - other[1])), (now[0] + other[0]) / 2, (now[1] + other[1]) / 2); const share = other ? 2 : 1; view.x -= (now[0] - was[0]) / view.zoom / share; view.y -= (now[1] - was[1]) / view.zoom / share; fingers.set(event.pointerId, now); show();
});
plan.addEventListener('lostpointercapture', event => fingers.delete(event.pointerId)); plan.addEventListener('dblclick', event => glide(2, ...spot(event)));
plan.addEventListener('wheel', event => { if (!event.ctrlKey && !event.metaKey) return; event.preventDefault(); zoom(Math.exp(-event.deltaY / 200), ...spot(event)); }, { passive: false });
plan.addEventListener('keydown', event => { const by = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] }[event.key]; if (by) { event.preventDefault(); view.x += by[0] / view.zoom; view.y += by[1] / view.zoom; show(); } if ('+='.includes(event.key)) glide(1.5); if (event.key === '-') glide(1 / 1.5); if (event.key === '0') glide(least() / view.zoom); });
const jump = event => { const box = small.getBoundingClientRect(); view.x = (event.clientX - box.x) / box.width * 1240 - 20; view.y = (event.clientY - box.y) / box.height * 740 - 20; show(); }; drag(small, jump, down => { jump(down); });
closer.addEventListener('click', () => glide(1.6)); further.addEventListener('click', () => glide(1 / 1.6)); all.addEventListener('click', () => glide(least() / view.zoom));
view = { x: 560, y: 240, zoom: Math.max(.55, least() * 1.5) }; show(); new ResizeObserver(show).observe(plan);
</script>
```

## File manager
Folders side by side, so you can see where you are.
> Build the file window for a school office.
- Opening a folder shows what's in it in the next column. The ones before it stay.
- Choose several with Shift or Ctrl, or by tapping. Drag them onto a folder to move them.
- "Move to" does the same without dragging, for a keyboard or a phone.
- Moving can be undone, and it says what went where.
Avoid: double clicks to open, a grid of identical icons, names cut off in the middle.
Done: three letters end up in the right year without opening a second window.
Also: file browser, file explorer, folder view
Stage: wide 520
```html
<style>
/*btn*/
/*field*/
.u-files { width: min(60rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-files .cols { display: grid; grid-template-columns: repeat(3, 1fr); height: 20rem; overflow: hidden; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-files ul { margin: 0; padding: 6px; overflow: auto; list-style: none; }
.u-files ul + *, .u-files .about { border-left: 1px solid; }
.u-files li button { display: grid; grid-template-columns: 28px 1fr auto; align-items: center; gap: 10px; width: 100%; min-height: 40px; padding: 4px 10px; font: inherit; color: inherit; text-align: left; background: none; border: 0; border-radius: var(--u-r-control); outline-offset: -3px; cursor: pointer; }
.u-files li button:hover { background: var(--u-panel); }
.u-files li .in { background: var(--u-tint, #f0d0d8); font-weight: 700; }
.u-files li .on { color: var(--u-on-accent); background: var(--u-accent); }
.u-files li .over { outline: 3px dashed var(--u-ink); }
.u-files li svg { width: 28px; height: 28px; }
.u-files .about { padding: 22px; }
.u-files .about svg { width: 76px; }
.u-files .about h3 { margin: 10px 0 4px; font-size: 1.625rem; line-height: 1.05; font-weight: 850; letter-spacing: -.05em; overflow-wrap: anywhere; }
.u-files footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; min-height: 46px; margin-top: 10px; }
.u-files footer span { flex: 1 1 12rem; }
.u-files footer select { width: auto; }
.u-files [hidden] { display: none; }
@media (max-width: 680px) { .u-files .cols { grid-template-columns: 1fr; height: auto; } .u-files ul { max-height: 13rem; } .u-files ul + *, .u-files .about { border-left: 0; border-top: 1px solid; } .u-files .about { padding: 14px 18px; } .u-files .about svg { display: none; } }
</style>
<section class="u-files" aria-label="Files"><div class="cols"></div><footer><span role="status"></span><button type="button" class="u-btn" hidden>Undo</button><select class="u-input" aria-label="Move the chosen files to"></select></footer></section>
<script>
const office = { Letters: { '2025': { 'School photos.pdf': '88 kB, 3 March 2025' }, '2026': { 'Snow day.pdf': '61 kB, 9 January' }, 'Trip to the zoo.docx': '46 kB, 14 December', 'Nits again.docx': '38 kB, 2 December', 'Nativity, what to wear.docx': '52 kB, 27 November' }, Photos: { 'Sports day.jpg': '2.4 MB, 3 July', 'The goat.jpg': '3.1 MB, 4 July' }, Rotas: { 'Gate, spring.xlsx': '21 kB, today' }, 'Phone numbers.xlsx': '18 kB, 1 September' };
const root = document.querySelector('.u-files'), cols = root.querySelector('.cols'), say = root.querySelector('footer span'), undo = root.querySelector('footer button'), move = root.querySelector('select'), touch = matchMedia('(pointer: coarse)').matches; let path = ['Letters'], chosen = new Set(['Trip to the zoo.docx', 'Nits again.docx']), last, back;
const at = names => names.reduce((folder, name) => folder[name], office), isFolder = thing => typeof thing === 'object';
const art = (name, thing) => isFolder(thing) ? '<svg viewBox="0 0 28 28" aria-hidden="true"><path fill="#f8b62b" stroke="#17191c" d="M2.5 6.5h8l3 3h12v14h-23z"/></svg>' : `<svg viewBox="0 0 28 28" aria-hidden="true"><path fill="${{ pdf: '#f2542d', docx: '#8ecbf5', xlsx: '#9fd3b6', jpg: '#f78fb3' }[name.split('.').pop()]}" stroke="#17191c" d="M5.5 2.5h11l6 6v17h-17z"/><path stroke="#17191c" d="M16.5 2.5v6h6" fill="none"/></svg>`;
const folders = (folder = office, names = []) => Object.entries(folder).filter(([, thing]) => isFolder(thing)).flatMap(([name, thing]) => [[...names, name], ...folders(thing, [...names, name])]);
const show = focus => {
  cols.replaceChildren(...[...path.keys(), path.length].map(depth => {
    const names = path.slice(0, depth), folder = at(names), list = document.createElement('ul'); list.ariaLabel = names.at(-1) ?? 'Office'; const open = depth === path.length;
    for (const name of Object.keys(folder).sort((a, b) => isFolder(folder[b]) - isFolder(folder[a]) || a.localeCompare(b, 'en', { numeric: true }))) {
      const button = Object.assign(document.createElement('button'), { type: 'button', draggable: !isFolder(folder[name]), className: open && chosen.has(name) ? 'on' : path[depth] === name ? 'in' : '' }); button.innerHTML = `${art(name, folder[name])}<span></span>`; button.children[1].textContent = name; if (isFolder(folder[name])) { button.insertAdjacentHTML('beforeend', `<span>${Object.keys(folder[name]).length}</span>`); button.ariaExpanded = path[depth] === name; } else button.ariaPressed = open && chosen.has(name);
      button.addEventListener('click', event => pick(names, name, event));
      if (isFolder(folder[name])) { button.addEventListener('dragover', event => { event.preventDefault(); button.classList.add('over'); }); button.addEventListener('dragleave', () => button.classList.remove('over')); button.addEventListener('drop', event => { event.preventDefault(); put([...names, name]); }); } else button.addEventListener('dragstart', () => { if (!open || !chosen.has(name)) { path = names; chosen = new Set([name]); } button.classList.add('on'); });
      list.append(Object.assign(document.createElement('li'), {})); list.lastChild.append(button); if (focus === name && open) requestAnimationFrame(() => button.focus());
    } return list;
  }).slice(-2), about());
  const count = chosen.size; move.disabled = !count; move.innerHTML = `<option value="">Move ${count > 1 ? `${count} files` : 'it'} to</option>${folders().filter(names => names.join() !== path.join()).map(names => `<option value="${names.join('/')}">${names.join(', ')}</option>`).join('')}`;
};
const about = () => { const box = document.createElement('div'), [name] = chosen, folder = at(path); box.className = 'about'; if (!chosen.size) { const { length } = Object.keys(folder); box.innerHTML = `<h3></h3>${length || 'No'} thing${length === 1 ? '' : 's'} in here`; box.firstChild.textContent = path.at(-1) ?? 'Office'; } else if (chosen.size > 1) box.innerHTML = `${art(name, '')}<h3>${chosen.size} files</h3>${touch ? 'Now choose where they go' : 'Drag them onto a folder'}`; else { box.innerHTML = `${art(name, '')}<h3></h3>${folder[name]}`; box.querySelector('h3').textContent = name; } return box; };
const pick = (names, name, { shiftKey, ctrlKey, metaKey, pointerType }) => {
  const folder = at(names); if (isFolder(folder[name])) { path = [...names, name]; chosen = new Set(); return show(); } if (names.join() !== path.join()) { path = names; chosen = new Set(); }
  const files = [...cols.querySelectorAll('ul')].at(-1), order = [...files.querySelectorAll('button:not([aria-expanded]) span')].map(one => one.textContent);
  if (shiftKey && last) { const [a, b] = [order.indexOf(last), order.indexOf(name)].sort((x, y) => x - y); chosen = new Set(order.slice(Math.max(0, a), b + 1)); } else if (ctrlKey || metaKey || pointerType === 'touch') { if (!chosen.delete(name)) chosen.add(name); last = name; } else { chosen = new Set([name]); last = name; } show(name);
};
const put = names => { const from = [...path], things = [...chosen], a = at(from), b = at(names); if (a === b || !things.length) return; for (const name of things) { b[name] = a[name]; delete a[name]; } chosen = new Set(); say.textContent = `${things.length > 1 ? `${things.length} files are` : `“${things[0]}” is`} in ${names.at(-1)} now`; undo.hidden = false; back = () => { for (const name of things) { a[name] = b[name]; delete b[name]; } path = from; chosen = new Set(things); }; show(); };
move.addEventListener('change', () => { if (move.value) put(move.value.split('/')); }); undo.addEventListener('click', () => { back(); undo.hidden = true; say.textContent = 'Put back where they were'; show(); });
show(); say.textContent = touch ? 'Tap as many as you like' : 'Hold Shift or Ctrl to choose more than one';
</script>
```

## Calculator
A pocket calculator that remembers.
> Build the calculator for a market stall.
- The whole sum is shown while you type it, not only the last number.
- Finished sums stay on a paper roll. Pressing one brings its answer back.
- Per cent works the way people say it: 80 minus 20% is 64.
- Every key works on the keyboard too.
Avoid: "Error", a scientific mode, an answer like 0.30000000000000004.
Done: the stallholder checks the sum from three customers ago.
Also: sums, number pad
Stage: 560
```html
<style>
.u-calc { width: min(18.5rem, 100%); font: 1rem/1.3 var(--u-font); }
.u-calc ol { display: flex; flex-direction: column; justify-content: end; height: 104px; margin: 0 14px; padding: 0 0 8px; overflow: hidden; list-style: none; color: #17191c; background: #fff; }
.u-calc ol button { width: 100%; min-height: 28px; padding: 2px 12px; font: 500 1rem/1.2 ui-monospace, Menlo, monospace; color: inherit; text-align: right; background: none; border: 0; outline-offset: -3px; cursor: pointer; }
.u-calc ol button:hover { background: #f8b62b; }
.u-calc > div { padding: 14px; background: #17191c; border-radius: 14px; }
.u-calc output { display: flex; align-items: center; justify-content: end; box-sizing: border-box; height: 74px; margin-bottom: 12px; padding: 0 14px; overflow: hidden; font-size: var(--size, 3.25rem); line-height: 1; font-weight: 850; letter-spacing: -.065em; white-space: pre; color: #17191c; background: #c8dc4b; border-radius: var(--u-r-control); box-shadow: inset 0 5px #9bad2b; }
.u-calc .keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; }
.u-calc .keys button { height: 52px; padding: 0 0 5px; font: 750 1.5rem/1 var(--u-font); color: #17191c; background: var(--k, #fff); border: 0; border-radius: var(--u-r-control); box-shadow: inset 0 -5px rgb(0 0 0 / .22); outline-color: #fff; cursor: pointer; }
.u-calc .keys button:active, .u-calc .keys .down { padding: 5px 0 0; box-shadow: inset 0 5px rgb(0 0 0 / .22); }
.u-calc .keys .do { --k: #f8b62b; } .u-calc .keys .wide { grid-column: span 2; --k: #f2542d; }
</style>
<section class="u-calc" aria-label="Calculator"><ol aria-label="Finished sums"></ol><div><output aria-live="polite"></output><div class="keys"></div></div></section>
<script>
const signs = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b }, neat = n => String(+n.toPrecision(11));
// "80−20%" is 80 less a fifth of 80. Times and divide go before plus and minus.
const work = sum => {
  const parts = sum.match(/^−?[\d.]+%?|[+−×÷]|[\d.]+%?/g) ?? []; if (!/[\d.%]$/.test(sum)) parts.pop(); const list = [parts.shift()?.replace('−', '-') ?? '0'], rest = []; for (let i = 0; i < parts.length; i += 2) rest.push([parts[i], parts[i + 1]]);
  const plain = text => text.endsWith('%') ? parseFloat(text) / 100 : +text; let total = 0, now = plain(list[0]), add = 1; const settle = () => { total += add * now; };
  rest.forEach(([sign, text], i) => { if ('×÷'.includes(sign)) { now = signs[sign](now, plain(text)); return; } settle(); add = sign === '+' ? 1 : -1; now = text.endsWith('%') && !'×÷'.includes(rest[i + 1]?.[0] ?? ' ') ? total * parseFloat(text) / 100 : plain(text); }); settle(); return total;
};
const root = document.querySelector('.u-calc'), roll = root.querySelector('ol'), screen = root.querySelector('output'), pad = root.querySelector('.keys'); let sum = '', done = false;
pad.innerHTML = ['C', '÷', '×', '−', '7', '8', '9', '+', '4', '5', '6', '%', '1', '2', '3', '.', '0', 'Back', '='].map(key => `<button type="button" data-key="${key}" class="${key === '=' ? 'wide' : /[\d.]/.test(key) ? '' : 'do'}" aria-label="${{ C: 'Clear', '÷': 'Divide', '×': 'Times', '−': 'Minus', '+': 'Plus', '%': 'Per cent', '=': 'Equals', '.': 'Point' }[key] ?? key}">${key === 'Back' ? '<svg viewBox="0 0 28 20" width="28" aria-hidden="true"><path d="M9 1h18v18H9L1 10z M13 6l8 8m0-8-8 8" fill="none" stroke="#17191c" stroke-width="2.5"/></svg>' : key}</button>`).join('');
const show = () => { screen.textContent = sum || '0'; screen.style.setProperty('--size', `${Math.min(3.25, 27 / Math.max(1, sum.length))}rem`); };
const keep = (text, answer) => { const item = document.createElement('li'); item.innerHTML = '<button type="button"></button>'; item.firstChild.textContent = `${text} = ${answer}`; item.firstChild.addEventListener('click', () => { sum = answer; done = true; show(); }); roll.append(item); if (roll.children.length > 3) roll.firstChild.remove(); };
const press = key => {
  if (key === 'C') sum = ''; else if (key === 'Back') sum = done ? '' : sum.slice(0, -1);
  else if (key === '=') { if (!/[+−×÷%]/.test(sum.slice(1))) return; const answer = work(sum); if (!Number.isFinite(answer)) { sum = ''; screen.textContent = 'Not by zero'; screen.style.setProperty('--size', '1.75rem'); return; } const text = neat(answer).replace('-', '−'); keep(sum, text); sum = text; done = true; return show(); }
  else if (/[\d.]/.test(key) && sum.endsWith('%')) return; else if (/\d/.test(key)) sum = (done ? '' : sum) + key; else if (key === '.') { if (done) sum = ''; const number = sum.match(/[\d.]*$/)[0]; if (!number.includes('.')) sum += number ? '.' : '0.'; }
  else if (key === '%') { if (/\d$/.test(sum)) sum += '%'; } else if (sum || key === '−') sum = sum.replace(/[+−×÷]$/, '') + key;
  done = false; if (sum.length > 22) sum = sum.slice(0, 22); show();
};
pad.addEventListener('click', event => { const button = event.target.closest('button'); if (button) press(button.dataset.key); });
root.addEventListener('keydown', event => { const key = { '-': '−', '*': '×', x: '×', '/': '÷', Backspace: 'Back', Escape: 'C', Delete: 'C', ',': '.' }[event.key] ?? event.key, button = !event.metaKey && !event.ctrlKey && [...pad.children].find(one => one.dataset.key === key); if (!button) return; event.preventDefault(); press(key); button.classList.add('down'); setTimeout(() => button.classList.remove('down'), 110); });
root.addEventListener('pointerenter', () => { if (document.activeElement === document.body) pad.lastChild.focus({ preventScroll: true }); });
for (const text of ['3×4.50', '12×1.20', '80−20%']) keep(text, neat(work(text))); sum = '3×4.50+2'; show();
</script>
```

## Undo history
Every step you took, and a way back to each.
> Build the history for an app where people design a quilt.
- Each step is named by what it did: "4 patches to pink".
- Pointing at a step shows the quilt as it was. Pressing it goes there.
- Steps after it stay in the list until you do something new.
- Ctrl or Cmd with Z goes back one, and with Shift it goes forward.
Avoid: "Action 14", losing everything after one wrong press, a history that forgets when you save.
Done: you try three blues, and go back to the first.
Also: undo redo, history panel, time travel
Stage: wide 560
```html
<style>
/*btn*/
.u-quilt { display: grid; grid-template-columns: minmax(0, 27rem) minmax(0, 20rem); justify-content: center; gap: 24px clamp(24px, 5vw, 64px); width: 100%; font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-quilt .cloth { display: grid; grid-template-columns: repeat(6, 1fr); padding: 14px; background: var(--u-accent); border-radius: 4px; touch-action: none; }
.u-quilt .cloth button { position: relative; aspect-ratio: 1; padding: 0; background: #fff; border: 0; border-radius: 0; outline-offset: -5px; outline-color: #17191c; cursor: pointer; }
.u-quilt .cloth button::before { content: ""; position: absolute; inset: 0; background: var(--c); clip-path: polygon(0 0, 100% 0, 0 100%); rotate: var(--turn); }
.u-quilt fieldset { display: flex; gap: 6px; margin: 12px 0 0; padding: 0; border: 0; }
.u-quilt label { position: relative; flex: 1; height: 44px; background: var(--c); border: 1px solid; border-radius: var(--u-r-control); box-shadow: inset 0 -4px rgb(0 0 0 / .18); }
.u-quilt label:has(:checked) { outline: 3px solid var(--u-ink); outline-offset: 1px; box-shadow: none; }
.u-quilt label:has(:focus-visible) { outline-offset: 3px; }
.u-quilt label input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-quilt h3 { margin: 0 0 10px; font-size: 2rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; }
.u-quilt ol { height: 21rem; margin: 0 0 12px; padding: 0; overflow: auto; list-style: none; border-block: 1px solid; }
.u-quilt li button { display: grid; grid-template-columns: 20px 1fr; align-items: center; gap: 12px; width: 100%; min-height: 42px; padding: 0 10px; font: 600 1.0625rem/1.2 var(--u-font); color: inherit; text-align: left; background: none; border: 0; border-bottom: 1px solid rgb(0 0 0 / .18); outline-offset: -3px; cursor: pointer; }
.u-quilt li i { width: 18px; height: 18px; background: var(--c); border: 1px solid; border-radius: 4px; }
.u-quilt li button:hover { background: var(--u-ground); }
.u-quilt li [aria-current] { color: var(--u-on-accent); background: var(--u-accent); }
.u-quilt li.later button { font-weight: 400; text-decoration: line-through; }
.u-quilt footer { display: flex; gap: 6px; }
@media (max-width: 760px) { .u-quilt { grid-template-columns: 100%; } .u-quilt ol { height: 13rem; } }
</style>
<section class="u-quilt"><div><div class="cloth" role="group" aria-label="The quilt"></div><fieldset aria-label="Colour"></fieldset></div><div><h3>What you did</h3><ol></ol><footer><button type="button" class="u-btn">Undo</button><button type="button" class="u-btn">Redo</button></footer></div></section>
<script>
const colours = { red: '#7b1832', pink: '#f78fb3', yellow: '#f8b62b', blue: '#2f55e0', 'pale blue': '#8ecbf5', green: '#16794a', orange: '#f2542d' }, side = 6;
const root = document.querySelector('.u-quilt'), cloth = root.querySelector('.cloth'), list = root.querySelector('ol'), picks = root.querySelector('fieldset'), [undo, redo] = root.querySelectorAll('footer button');
const ring = i => { const x = i % side, y = i / side | 0; return Math.min(x, side - 1 - x) + Math.min(y, side - 1 - y); };
const first = Array.from({ length: side * side }, (_, i) => ['blue', 'yellow', 'pink', 'orange', 'red'][ring(i)]);
// Each step keeps the whole quilt. That's fine for 36 patches. Keep only the changes if yours is big.
let steps = [{ name: 'Started with a star', cloth: first }], now = 0;
cloth.innerHTML = first.map((_, i) => { const x = i % side < side / 2, y = i < side * side / 2; return `<button type="button" data-i="${i}" style="--turn: ${x ? y ? 180 : 90 : y ? 270 : 0}deg"></button>`; }).join('');
picks.innerHTML = Object.entries(colours).map(([name, c], i) => `<label style="--c: ${c}"><input type="radio" name="colour" value="${name}" aria-label="${name}" ${i === 4 ? 'checked' : ''}></label>`).join('');
const draw = quilt => { [...cloth.children].forEach((patch, i) => { patch.style.setProperty('--c', colours[quilt[i]]); patch.ariaLabel = `Row ${(i / side | 0) + 1}, patch ${i % side + 1}: ${quilt[i]}`; }); };
const show = () => { draw(steps[now].cloth); list.innerHTML = steps.map(({ name, colour = 'yellow' }, i) => `<li class="${i > now ? 'later' : ''}"><button type="button" ${i === now ? 'aria-current="step"' : ''} style="--c: ${colours[colour]}"><i></i>${name}</button></li>`).join(''); list.scrollTop = list.children[now].offsetTop - list.offsetTop - list.clientHeight / 2; undo.disabled = !now; redo.disabled = now === steps.length - 1; };
const go = to => { now = Math.max(0, Math.min(steps.length - 1, to)); show(); };
const paint = (i, colour, fresh) => { const old = steps[now]; if (old.cloth[i] === colour) return; const next = old.cloth.with(i, colour), more = !fresh && old.colour === colour && now === steps.length - 1; if (!more) { steps = [...steps.slice(0, ++now), { colour, count: 0 }]; } const step = steps[now]; step.cloth = next; step.count++; step.name = step.count === 1 ? `One patch to ${colour}` : `${step.count} patches to ${colour}`; };
const chosen = () => picks.querySelector(':checked').value; let painting = false;
cloth.addEventListener('pointerdown', event => { const { i } = event.target.dataset; if (i === undefined) return; event.target.releasePointerCapture?.(event.pointerId); painting = true; paint(+i, chosen(), true); show(); });
addEventListener('pointermove', event => { if (!painting) return; const { i } = document.elementFromPoint(event.clientX, event.clientY)?.closest('.u-quilt .cloth button')?.dataset ?? {}; if (i !== undefined) { paint(+i, chosen()); show(); } }); for (const type of ['pointerup', 'pointercancel']) addEventListener(type, () => { painting = false; });
cloth.addEventListener('keydown', event => { const { i } = event.target.dataset, by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -side, ArrowDown: side }[event.key]; if (by) { event.preventDefault(); cloth.children[+i + by]?.focus(); } if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); paint(+i, chosen()); show(); } });
list.addEventListener('click', event => { const item = event.target.closest('li'); if (item) { go([...list.children].indexOf(item)); list.children[now].firstChild.focus({ preventScroll: true }); } });
list.addEventListener('pointerover', event => { const item = event.target.closest('li'); if (item) draw(steps[[...list.children].indexOf(item)].cloth); }); list.addEventListener('pointerleave', () => draw(steps[now].cloth));
undo.addEventListener('click', () => go(now - 1)); redo.addEventListener('click', () => go(now + 1));
root.addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') { event.preventDefault(); go(now + (event.shiftKey ? 1 : -1)); } });
const edge = [...first.keys()].filter(i => ring(i) === 1), corner = [...first.keys()].filter(i => ring(i) === 0); edge.forEach((i, n) => paint(i, 'pale blue', !n)); corner.forEach((i, n) => paint(i, 'green', !n)); [14, 15, 20, 21].forEach((i, n) => paint(i, 'yellow', !n)); corner.forEach((i, n) => paint(i, 'red', !n)); go(3);
</script>
```

## Invite people
Who else can see this, and what they can do.
> Build the sharing panel for a tea rota at a cricket club.
- Several addresses can be pasted at once. Each is checked on its own.
- What someone can do is said in words: "Can look" and "Can change it".
- People who haven't opened it yet are marked, and can be reminded.
- The link has its own switch, and it says who the link works for.
Avoid: "Viewer", "Commenter" and "Editor" with no explanation, a link that's public without saying so, removing the last person who can change it.
Done: eleven people get the rota, and only two can move the scones.
Also: invite members, share access, add teammates
Stage: half 580
```html
<style>
/*btn*/
/*field*/
/*switch*/
.u-sharing { width: min(33rem, 100%); overflow: hidden; font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-sharing h3 { margin: 0; padding: 18px 20px 12px; font-size: 1.875rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; }
.u-sharing form { display: grid; grid-template-columns: 1fr auto; gap: 6px; padding: 0 20px; }
.u-sharing .u-hint { min-height: 1.35em; padding: 6px 20px 12px; }
.u-sharing ul { max-height: 15.5rem; margin: 0; padding: 0; overflow: auto; list-style: none; border-block: 1px solid; }
.u-sharing li { display: grid; grid-template-columns: 42px minmax(0, 1fr) auto; align-items: center; gap: 12px; padding: 8px 20px; }
.u-sharing li + li { border-top: 1px solid var(--u-line); }
.u-sharing li img, .u-sharing li i { display: grid; place-items: center; width: 42px; height: 42px; font-style: normal; font-weight: 800; background: var(--u-tint, #f0d0d8); border-radius: var(--u-r-control); }
.u-sharing li b { display: block; overflow: hidden; text-overflow: ellipsis; }
.u-sharing li select { width: auto; }
.u-sharing li button { padding: 0; font: inherit; color: inherit; text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; min-height: 24px; cursor: pointer; }
.u-sharing label.link { display: flex; align-items: center; gap: 14px; padding: 14px 20px 16px; }
.u-sharing label.link span { flex: 1; }
.u-sharing label.link b { display: block; }
@media (max-width: 480px) { .u-sharing ul { max-height: none; } .u-sharing li { grid-template-columns: 42px minmax(0, 1fr); padding-inline: 14px; } .u-sharing li select { grid-column: 2; } .u-sharing :is(h3, form, .u-hint, label.link) { padding-inline: 14px; } }
</style>
<section class="u-sharing" aria-labelledby="share-name"><h3 id="share-name">Share the tea rota</h3><form novalidate><input class="u-input" type="text" inputmode="email" autocapitalize="off" aria-label="Email addresses" aria-describedby="share-say" placeholder="Email addresses" value="mags@example.com, stan@example"><button class="u-btn main">Invite</button></form><p class="u-hint" id="share-say" role="status">Paste as many as you like</p><ul aria-label="People"></ul><label class="link"><span><b>Share with a link</b><span></span></span><input type="checkbox" role="switch" class="u-switch"></label></section>
<script>
/*face-js*/
const people = [{ name: 'You', note: 'Made it', face: 8, role: 'owner' }, { name: 'Winnie Achebe', note: 'Looked at it today', face: 12, role: 'change' }, { name: 'Tom Pike', note: 'Hasn’t opened it yet', face: 20, role: 'look', waiting: true }];
const root = document.querySelector('.u-sharing'), form = root.querySelector('form'), field = form.querySelector('input'), say = root.querySelector('.u-hint'), list = root.querySelector('ul'), link = root.querySelector('.link input');
const tell = (text, bad) => { say.textContent = text; say.classList.toggle('bad', !!bad); field.ariaInvalid = bad ? 'true' : null; };
const show = () => list.replaceChildren(...people.map(person => {
  const item = document.createElement('li'); item.innerHTML = `${person.face ? `<img alt="" src="${face(person.face)}">` : `<i aria-hidden="true"></i>`}<span><b></b><span></span></span>${person.role === 'owner' ? '' : `<select class="u-input"><option value="look">Can look</option><option value="change">Can change it</option><option value="out">Remove</option></select>`}`;
  item.querySelector('b').textContent = person.name; item.querySelector('span span').textContent = person.note; if (!person.face) item.querySelector('i').textContent = person.name[0].toUpperCase();
  if (person.waiting) { const remind = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Remind' }); remind.ariaLabel = `Remind ${person.name}`; remind.addEventListener('click', () => { person.waiting = false; person.note = 'Reminded just now'; show(); }); item.querySelector('span span').append(' ', remind); }
  const select = item.querySelector('select'); if (select) { select.value = person.role; select.ariaLabel = `What ${person.name} can do`; select.addEventListener('change', () => { if (select.value === 'out') { people.splice(people.indexOf(person), 1); tell(`${person.name} can’t see it any more`); show(); } else { person.role = select.value; tell(`${person.name} can ${person.role === 'look' ? 'look, but not change it' : 'change it'}`); } }); } return item;
}));
form.addEventListener('submit', event => {
  event.preventDefault(); const typed = field.value.split(/[\s,;]+/).filter(Boolean), fine = typed.filter(one => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(one)), wrong = typed.filter(one => !fine.includes(one)), fresh = fine.filter(one => !people.some(({ name }) => name === one));
  people.push(...fresh.map(name => ({ name, note: 'Invited just now', role: 'look' }))); field.value = wrong.join(', '); show(); list.scrollTop = list.scrollHeight;
  if (wrong.length) { tell(`${fresh.length ? `${fresh.length} sent. ` : ''}“${wrong[0]}” isn’t finished. Is the end missing?`, true); field.focus(); } else tell(fresh.length ? `${fresh.length === 1 ? 'Sent' : `${fresh.length} sent`}. They can look, but not change it` : typed.length ? 'They already have it' : 'Type an address first', !typed.length);
});
const open = () => { root.querySelector('.link span span').textContent = link.checked ? 'Anyone who has the link can look at it' : 'Off. Only the people above can see it'; }; link.addEventListener('change', open); open(); show();
</script>
```

## Transform box
Four corners to pull and a stalk to turn it by.
> Build the box round the picture on a poster for a lost goat.
- Drag the picture to move it, a corner to size it, and the stalk to turn it.
- The far corner stays put, and the picture never gets squashed.
- It catches when it's level.
- The four numbers are the same thing. Type one and the picture goes there.
- Arrow keys move it by one, or by ten with Shift.
Avoid: handles too small for a thumb, eight of them, a squashed goat.
Done: he's on every lamp post, and he's the right way up.
Also: resize handles, bounding box, rotate handle, scale, free transform, move and resize
Stage: half 640
```html
<style>
/*kit*/
/*field*/
.u-transform { --w: 27rem; } .u-transform .paper { position: relative; height: 430px; overflow: hidden; color: #17191c; background: #fffaf0; border: 2px solid; touch-action: none; } .u-transform .paper b { position: absolute; inset: 12px 0 auto; font-size: 5.5rem; line-height: .9; font-weight: 850; letter-spacing: -.07em; text-align: center; } .u-transform .paper span { position: absolute; inset: auto 12px 16px; text-wrap: balance; font-size: 1.125rem; font-weight: 700; text-align: center; } .u-transform .pic { position: absolute; left: 0; top: 0; aspect-ratio: 4 / 3; translate: calc(var(--x) * 1px - 50%) calc(var(--y) * 1px - 50%); rotate: calc(var(--a) * 1deg); width: calc(var(--s) * 1px); background: #8ecbf5; outline: 2px solid #17191c; cursor: move; } .u-transform .pic:focus-visible { outline: 4px solid var(--u-accent); } .u-transform .pic > svg { width: 100%; height: 100%; } .u-transform i { position: absolute; width: 18px; height: 18px; margin: -9px; background: #f8b62b; border: 2px solid #17191c; } .u-transform i::before { content: ""; position: absolute; inset: -14px; } .u-transform .turn { left: 50%; top: -36px; border-radius: 50%; cursor: grab; } .u-transform .turn::after { content: ""; position: absolute; left: 6px; top: 16px; height: 18px; border-left: 2px solid #17191c; } .u-transform .nums { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 10px; } .u-transform label { font-weight: 650; } .u-transform input { padding-inline: 8px; } @media (max-width: 26rem) { .u-transform .paper { height: 380px; } }
</style>
<section class="u-box u-transform"><div class="paper"><b>LOST</b><span>Answers to Keith. He doesn’t, actually.</span><div class="pic" tabindex="0" role="group" aria-label="Picture of a goat. Arrow keys move it."><svg viewBox="0 0 160 120"><path fill="#16794a" d="M0 98h160v22H0z"/><g stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#fff"><path fill="none" stroke-width="6" d="M46 78v28M58 78v28M94 78v28M106 78v28M120 24q-2-15-16-16M128 24q2-14-6-20M36 54l-12-9"/><path d="M42 48h58l16-24h22l12 14-7 11h-15l-14 20v13H36V60q0-12 6-12z"/><path fill="#f78fb3" d="M116 28l-15 3 10 9z"/><path d="M138 50l-2 13-7-12z"/></g><circle cx="133" cy="34" r="3" fill="#17191c"/></svg><i class="turn"></i><i style="left: 0; top: 0; cursor: nwse-resize"></i><i style="left: 100%; top: 0; cursor: nesw-resize"></i><i style="left: 0; top: 100%; cursor: nesw-resize"></i><i style="left: 100%; top: 100%; cursor: nwse-resize"></i></div></div><div class="nums"></div></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-transform'), paper = root.querySelector('.paper'), pic = root.querySelector('.pic'), nums = root.querySelector('.nums'), wide = paper.clientWidth, at = { x: Math.round(wide / 2), y: 216, s: Math.round(wide * .5), a: -7 }, names = { x: 'Across', y: 'Down', s: 'Wide', a: 'Turn' }, limit = { x: [0, wide], y: [0, 430], s: [60, 400], a: [-180, 180] }; let from, far, line, long;
nums.innerHTML = Object.keys(names).map(k => `<label>${names[k]}<input class="u-input" type="number" data-k="${k}"></label>`).join('');
const show = typing => { for (const k in at) { at[k] = Math.round(Math.min(limit[k][1], Math.max(limit[k][0], at[k]))); pic.style.setProperty(`--${k}`, at[k]); const field = nums.querySelector(`[data-k=${k}]`); if (field !== typing) field.value = at[k]; } }, middle = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
drag(pic, (event, down) => { at.x = from.x + event.clientX - down.clientX; at.y = from.y + event.clientY - down.clientY; show(); }, down => { if (down.target.matches('i')) return false; from = { ...at }; });
for (const corner of pic.querySelectorAll('i:not(.turn)')) drag(corner, event => { const pull = Math.max(75, (event.clientX - far[0]) * line[0] + (event.clientY - far[1]) * line[1]); Object.assign(at, { s: from.s * pull / long, x: from.x + line[0] * (pull - long) / 2, y: from.y + line[1] * (pull - long) / 2 }); show(); }, () => { const c = middle(pic), h = middle(corner); from = { ...at }; far = [2 * c[0] - h[0], 2 * c[1] - h[1]]; long = Math.hypot(h[0] - far[0], h[1] - far[1]); line = [(h[0] - far[0]) / long, (h[1] - far[1]) / long]; });
drag(pic.querySelector('.turn'), event => { const c = middle(pic); let a = Math.atan2(event.clientY - c[1], event.clientX - c[0]) * 180 / Math.PI + 90; if (a > 180) a -= 360; at.a = Math.abs(a) < 4 ? 0 : a; show(); });
pic.addEventListener('keydown', event => { const way = { ArrowLeft: ['x', -1], ArrowRight: ['x', 1], ArrowUp: ['y', -1], ArrowDown: ['y', 1] }[event.key]; if (way) { event.preventDefault(); at[way[0]] += way[1] * (event.shiftKey ? 10 : 1); show(); } }); nums.addEventListener('input', event => { if (event.target.value !== '') { at[event.target.dataset.k] = +event.target.value; show(event.target); } }); nums.addEventListener('change', () => show()); show();
</script>
```

## Live cursors
Everybody's pointer on the same plan, with a name on it.
> Build the plan for a village fete, where four people are moving the tents about at once.
- Everybody else's pointer has a name and a colour. Yours hasn't, because you know where you are.
- They glide from place to place. They don't jump.
- What somebody's got hold of has their colour round it, and you can't take it off them.
- The heading says what just happened, for anyone who can't see the pointers.
- Somebody who's stopped for a while goes faint.
Avoid: a name bigger than a tent, a pointer that stays when they've gone for lunch.
Done: the tea tent's moved twice and nobody's had to ring anybody.
Also: multiplayer cursors, presence, collaboration, who's here, shared pointers
Stage: half 560
```html
<style>
/*kit*/
.u-fete { --w: 33rem; } .u-fete h3 { font-size: 1.75rem; } .u-fete .plan { position: relative; aspect-ratio: 4 / 3; margin: 12px 0; overflow: hidden; background: #c8dc4b; border: 2px solid #17191c; border-radius: 12px; touch-action: none; } .u-fete .plan > svg { position: absolute; inset: 0; } .u-fete .tent, .u-fete .at { position: absolute; left: 0; top: 0; translate: calc(var(--x) * 1px) calc(var(--y) * 1px); transition: translate 1s cubic-bezier(.3, .1, .3, 1); } .u-fete .tent { width: 92px; height: 74px; margin: -46px 0 0 -46px; padding: 0; font: inherit; color: #17191c; background: none; border: 0; border-radius: 10px; cursor: grab; } .u-fete .tent svg { stroke: #17191c; stroke-width: 2.5; stroke-linejoin: round; } .u-fete .tent span { display: block; margin-top: -1px; font-weight: 750; } .u-fete .tent.mine { transition: none; cursor: grabbing; } .u-fete .tent.held { outline: 4px solid var(--k); outline-offset: 3px; cursor: not-allowed; } .u-fete .at { z-index: 2; pointer-events: none; } .u-fete .at svg { width: 22px; height: 26px; stroke: #17191c; stroke-width: 2; stroke-linejoin: round; fill: var(--k); } .u-fete .at b { position: absolute; left: 18px; top: 20px; padding: 1px 8px 3px; font-size: .9375rem; font-weight: 750; color: #17191c; background: var(--k); border: 2px solid; border-radius: 0 8px 8px 8px; } .u-fete .at.left b { left: auto; right: 14px; border-radius: 8px 0 8px 8px; } .u-fete .at.up b { top: auto; bottom: 20px; border-radius: 8px; } .u-fete .at.quiet { opacity: .4; } .u-fete ul { display: flex; flex-wrap: wrap; gap: 4px 18px; } .u-fete li { display: flex; align-items: center; gap: 7px; } .u-fete li i { width: 16px; height: 16px; background: var(--k); border: 2px solid #17191c; border-radius: 4px; } @media (max-width: 26rem) { .u-fete h3 { min-height: 2.2em; } .u-fete .tent { width: 72px; height: 62px; margin: -36px 0 0 -36px; font-size: .9375rem; } } @media (prefers-reduced-motion: reduce) { .u-fete * { transition: none !important; } }
</style>
<section class="u-box u-fete"><h3 role="status">Four of you are on this</h3><div class="plan"><svg viewBox="0 0 400 300" aria-hidden="true"><path fill="none" stroke="#fffaf0" stroke-width="26" d="M-10 262Q140 214 210 262T420 232"/><g stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#fffaf0" d="M150 40h104v44H150z"/><path fill="#f2542d" d="M142 40 202 8l60 32z"/></g><g fill="#16794a"><circle cx="28" cy="36" r="20"/><circle cx="58" cy="24" r="16"/><circle cx="372" cy="40" r="24"/><circle cx="376" cy="178" r="16"/></g></svg></div><ul></ul></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-fete'), plan = root.querySelector('.plan'), list = root.querySelector('ul'), people = { Priya: { k: '#f78fb3', x: .82, y: .42 }, Bill: { k: '#f8b62b', x: .4, y: .7 }, Tom: { k: '#8ecbf5', x: .62, y: .88 } }, tents = { Tea: { k: '#f2542d', x: .2, y: .46 }, Cakes: { k: '#2f55e0', x: .5, y: .42 }, Raffle: { k: '#f78fb3', x: .8, y: .62 } };
const place = o => { o.el.style.setProperty('--x', o.x * plan.clientWidth); o.el.style.setProperty('--y', o.y * plan.clientHeight); o.el.classList.toggle('left', o.x > .7); o.el.classList.toggle('up', o.y > .8); }, add = (o, tag, html, name) => { o.el = document.createElement(tag); o.el.className = name; o.el.style.setProperty('--k', o.k); o.el.innerHTML = html; plan.append(o.el); place(o); }, say = text => { root.querySelector('h3').textContent = text; };
for (const [name, t] of Object.entries(tents)) { add(t, 'button', `<svg viewBox="0 0 92 50"><path fill="#fffaf0" d="M12 24h68v24H12z"/><path fill="${t.k}" d="M46 3 6 26h80z"/><path fill="#17191c" d="M40 48V34h12v14z"/></svg><span>${name}</span>`, 'tent'); t.el.type = 'button'; let from; const put = (x, y) => { t.x = Math.min(.88, Math.max(.12, x)); t.y = Math.min(.86, Math.max(.24, y)); place(t); }; drag(t.el, (event, down) => put(from.x + (event.clientX - down.clientX) / plan.clientWidth, from.y + (event.clientY - down.clientY) / plan.clientHeight), () => { if (t.by) { say(`${t.by}’s got that one`); return false; } t.mine = true; t.el.classList.add('mine'); from = { ...t }; }, () => { t.mine = false; t.el.classList.remove('mine'); say(`You moved the ${name.toLowerCase()} tent`); }); t.el.addEventListener('keydown', event => { const way = { ArrowLeft: [-.03, 0], ArrowRight: [.03, 0], ArrowUp: [0, -.03], ArrowDown: [0, .03] }[event.key]; if (way) { event.preventDefault(); if (t.by) say(`${t.by}’s got that one`); else put(t.x + way[0], t.y + way[1]); } }); }
for (const [name, p] of Object.entries(people)) add(p, 'div', `<svg viewBox="0 0 22 26"><path d="M2 2v19l5-5 4 8 5-2-4-8h7z"/></svg><b>${name}</b>`, 'at'); const who = () => { list.innerHTML = Object.entries(people).map(([name, p]) => `<li style="--k: ${p.k}"><i></i>${name}${p.quiet ? ', gone quiet' : ''}</li>`).join('') + '<li>and you</li>'; };
// What the others get up to. A real one would hear this from the server.
const news = [['Bill', 'Tea'], ['Bill', 'Tea', .3, .78, 'Bill’s moved the tea tent'], ['Priya', 'Tea'], ['Priya', 'Tea', .18, .44, 'Priya’s put it back'], ['Tom', 'Raffle'], ['Tom', 'Raffle', .78, .76, 'Tom’s moved the raffle'], ['Bill', 'Cakes'], ['Bill', 'Cakes', .55, .56, 'Bill’s moved the cakes'], ['Priya', 'Cakes'], ['Priya', 'Cakes', .5, .42, 'Priya’s put them back'], ['Tom', 'Raffle', .8, .62, 'Tom’s thought better of it']]; let step = 0;
const next = () => { const [name, tent, x, y, text] = news[step++ % news.length], p = people[name], t = tents[tent]; for (const n in people) { people[n].last = n === name ? 0 : (people[n].last || 0) + 1; people[n].quiet = people[n].last > 3; people[n].el.classList.toggle('quiet', people[n].quiet); } for (const o of Object.values(tents)) { o.by = ''; o.el.classList.remove('held'); } if (!t.mine) { if (x) { t.by = name; t.el.style.setProperty('--k', p.k); t.el.classList.add('held'); t.x = x; t.y = y; place(t); say(text); } p.x = t.x + .02; p.y = t.y; place(p); } who(); }; who(); setInterval(next, 1700); new ResizeObserver(() => [...Object.values(people), ...Object.values(tents)].forEach(place)).observe(plan);
</script>
```

## Smart guides
Lines that turn up when two things line up.
> Build the way to plan four pictures on a wall, before anybody picks up a hammer.
- Drag one, and a line appears when its edge or its middle meets another one's.
- It catches there for a moment. Pull a bit harder and it lets go.
- The heading says what's in line with what.
- Arrow keys move it by one, and the lines turn up for them too.
- When you let go, the lines go.
Avoid: a grid you didn't ask for, lines that stay, sticking so hard you can't get off.
Done: four pictures, all level, and only four holes in the wall.
Also: alignment guides, snapping, magnetic guides, snap to object, align
Stage: half 560
```html
<style>
/*kit*/
.u-hang { --w: 32rem; } .u-hang h3 { min-height: 2.2em; font-size: 1.625rem; } .u-hang svg { margin-top: 10px; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; touch-action: none; user-select: none; } .u-hang g { cursor: grab; } .u-hang g:focus-visible { outline: 4px solid var(--u-accent); outline-offset: 3px; } .u-hang rect { fill: #fff; stroke: #17191c; stroke-width: 3; } .u-hang line { stroke: #f2542d; stroke-width: 2.5; } @media (max-width: 26rem) { .u-hang h3 { min-height: 3.3em; font-size: 1.5rem; } }
</style>
<section class="u-box u-hang"><h3 role="status"></h3><svg viewBox="0 0 440 330"></svg></section>
<script>
/*art-js*/
/*drag-js*/
const items = [{ name: 'harbour', n: 2, x: 34, y: 40, w: 132, h: 96 }, { name: 'mountain', n: 4, x: 250, y: 40, w: 84, h: 112 }, { name: 'street', n: 6, x: 64, y: 190, w: 72, h: 90 }, { name: 'boat', n: 5, x: 226, y: 190, w: 132, h: 96 }], svg = document.querySelector('.u-hang svg'), title = document.querySelector('.u-hang h3'), side = { x: ['left edge', 'middle', 'right edge'], y: ['top', 'middle', 'bottom'] }, size = { x: 'w', y: 'h' };
svg.innerHTML = items.map(m => `<g tabindex="0" role="img" aria-label="The ${m.name}"><rect width="${m.w}" height="${m.h}"/><image href="${art(m.n, m.w - 16, m.h - 16)}" x="8" y="8" width="${m.w - 16}" height="${m.h - 16}"/></g>`).join('') + '<g class="lines" pointer-events="none"></g>';
const lines = svg.querySelector('.lines'), points = (m, axis) => [0, .5, 1].map(p => m[axis] + p * m[size[axis]]), place = () => items.forEach((m, i) => svg.children[i].setAttribute('transform', `translate(${m.x} ${m.y})`));
// Every edge and middle of this one, against every edge and middle of the others.
const pairs = (m, axis) => items.filter(o => o !== m).flatMap(o => points(m, axis).flatMap((a, i) => points(o, axis).map((b, j) => ({ o, i, j, at: b, off: b - a })))), near = (m, axis) => pairs(m, axis).sort((p, q) => Math.abs(p.off) - Math.abs(q.off) || Math.abs(p.i - p.j) - Math.abs(q.i - q.j))[0];
const guide = m => { const found = ['x', 'y'].map(axis => ({ axis, ...near(m, axis) })).filter(p => Math.abs(p.off) < .5); lines.innerHTML = found.map(({ axis, at, o }) => { const other = axis === 'x' ? 'y' : 'x', a = Math.min(m[other], o[other]) - 12, b = Math.max(m[other] + m[size[other]], o[other] + o[size[other]]) + 12; return axis === 'x' ? `<line x1="${at}" x2="${at}" y1="${a}" y2="${b}"/>` : `<line x1="${a}" x2="${b}" y1="${at}" y2="${at}"/>`; }).join(''); const p = found[0]; title.textContent = p ? `The ${m.name}’s ${side[p.axis][p.i]} is in line with the ${p.o.name}’s${p.i === p.j ? '' : ` ${side[p.axis][p.j]}`}` : `The ${m.name} isn’t in line with anything`; };
items.forEach((m, i) => { const el = svg.children[i]; let from; const keep = () => { m.x = Math.min(436 - m.w, Math.max(4, m.x)); m.y = Math.min(326 - m.h, Math.max(4, m.y)); place(); guide(m); }; drag(el, (event, down) => { const k = 440 / svg.clientWidth; m.x = from.x + (event.clientX - down.clientX) * k; m.y = from.y + (event.clientY - down.clientY) * k; for (const axis of ['x', 'y']) { const p = near(m, axis); if (Math.abs(p.off) < 7) m[axis] += p.off; } keep(); }, () => { from = { ...m }; }, () => { lines.innerHTML = ''; }); el.addEventListener('keydown', event => { const way = { ArrowLeft: ['x', -1], ArrowRight: ['x', 1], ArrowUp: ['y', -1], ArrowDown: ['y', 1] }[event.key]; if (way) { event.preventDefault(); m[way[0]] = Math.round(m[way[0]]) + way[1]; keep(); } }); el.addEventListener('blur', () => { lines.innerHTML = ''; }); }); place(); guide(items[3]);
</script>
```
