---
title: Menus
order: 7
group: The basics
intro: Lists of things to do or places to go that stay out of the way until asked for. All of them work with arrow keys, close with Escape and put focus back where it was.
ink: lime
cover: radial-menu 400
---

## Dropdown menu
What you can do with this one thing.
> Build the menu for a drawing in a list of drawings.
- Words say what will happen. "Move to…" ends in dots because it asks something first.
- Deleting sits last, apart from the rest.
- Shortcuts are shown for the actions that have them.
- Arrow keys and first letters move, Escape closes and returns to the button.
Avoid: more than eight things, icons on some rows only, a menu for a single action.
Done: you can rename a drawing with Enter, R, Enter and no mouse.
Also: menu, popup menu, submenu, overflow menu
Show: #doc
```html
<style>
/*btn*/
/*menu*/
</style>
<button type="button" class="u-btn" popovertarget="doc" aria-haspopup="menu">Kitchen, second go<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>
<div class="u-menu" id="doc" popover role="menu">
  <button type="button" role="menuitem">Rename<small>F2</small></button>
  <button type="button" role="menuitem">Make a copy<small>Ctrl D</small></button>
  <button type="button" role="menuitem">Move to…</button>
  <button type="button" role="menuitem">Download as PDF</button>
  <hr>
  <button type="button" role="menuitem">Delete<small>Del</small></button>
</div>
<script>
/*menukeys-js*/
const menu = document.getElementById('doc');
menuKeys(menu);
menu.addEventListener('click', event => { if (event.target.closest('[role=menuitem]')) menu.hidePopover(); });
</script>
```

## Context menu
Right-click, long press or the menu key.
> Build the right-click menu for a photo in an album.
- It opens at the pointer, and stays inside the window near an edge.
- A long press opens it on a phone, and Shift F10 opens it from the keyboard.
- Everything in it can also be done from a button that's always visible.
- The browser's own menu is still there with Shift held down.
Avoid: hiding the only way to do something in here, blocking right-click across the whole page, headings inside a short menu.
Done: near the bottom right corner the whole menu is still readable.
Also: right-click menu
Stage: 340
Show: #photo-menu
```html
<style>
/*menu*/
.u-album-photo { width: 100%; height: 280px; object-fit: cover; border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); -webkit-touch-callout: none; }
#photo-menu { inset: var(--y, 120px) auto auto var(--x, 96px); margin: 0; }
</style>
<img class="u-album-photo" tabindex="0" alt="Hills at dusk, from the train" aria-haspopup="menu">
<div class="u-menu" id="photo-menu" popover role="menu">
  <button type="button" role="menuitem">Use as cover</button>
  <button type="button" role="menuitem">Copy picture</button>
  <button type="button" role="menuitem">Add a caption…</button>
  <hr>
  <button type="button" role="menuitem">Remove from album</button>
</div>
<script>
/*menukeys-js*/
/*art-js*/
const photo = document.querySelector('.u-album-photo'), menu = document.getElementById('photo-menu');
photo.src = art(4, 600, 420);
menuKeys(menu);
const openAt = (x, y) => {
  menu.showPopover();
  menu.style.setProperty('--x', `${Math.max(8, Math.min(x, innerWidth - menu.offsetWidth - 8))}px`);
  menu.style.setProperty('--y', `${Math.max(8, Math.min(y, innerHeight - menu.offsetHeight - 8))}px`);
};
photo.addEventListener('contextmenu', event => {
  if (event.shiftKey && event.button === 2) return;
  event.preventDefault();
  const box = photo.getBoundingClientRect(), keys = event.button !== 2;
  openAt(keys ? box.left + 24 : event.clientX, keys ? box.top + 24 : event.clientY);
});
let hold;
photo.addEventListener('pointerdown', event => { if (event.pointerType === 'touch') hold = setTimeout(openAt, 500, event.clientX, event.clientY); });
for (const type of ['pointerup', 'pointercancel', 'pointermove']) photo.addEventListener(type, () => clearTimeout(hold));
menu.addEventListener('click', event => { if (event.target.closest('[role=menuitem]')) { menu.hidePopover(); photo.focus(); } });
</script>
```

## Mega menu
Everything a big shop sells, on one card.
> Build the menu behind "Plants" on a garden centre's website.
- It opens with a click, not by passing over it.
- Groups follow how people shop: by place, by kind, by season.
- One seasonal pick with a picture, chosen by a person.
- Escape and clicking outside close it. On a phone it's a plain list.
Avoid: every category in the database, opening on hover, columns with nothing in common.
Done: a beginner can find something for a shady balcony in one look.
Also: navigation menu, flyout menu
Stage: wide 480
```html
<style>
/*btn*/
.u-mega { width: 100%; font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-mega > nav { display: flex; align-items: center; min-height: 60px; }
.u-mega > nav :is(a, button) { display: flex; align-items: center; gap: 6px; height: 60px; padding: 0 18px; font: 600 1.0625rem/1 var(--u-font); color: inherit; text-decoration: none; background: none; border: 0; cursor: pointer; outline-offset: -4px; }
.u-mega > nav :is(a, button):hover { background: var(--u-panel); }
.u-mega > nav [aria-expanded="true"] { color: var(--u-on-accent); background: var(--u-accent); }
.u-mega [aria-expanded="true"] svg { rotate: 180deg; }
.u-mega-sheet { display: grid; grid-template-columns: repeat(3, 1fr) 1.5fr; border-top: 1px solid var(--u-ink); }
.u-mega-sheet[hidden] { display: none; }
.u-mega-sheet section { padding: 20px 8px 20px 18px; border-right: 1px solid var(--u-line); }
.u-mega-sheet h3 { margin: 0 0 8px; font-size: 1.1875rem; letter-spacing: -.01em; }
.u-mega-sheet section a { display: block; padding: 6px 0; color: inherit; text-decoration: none; }
.u-mega-sheet section a:hover { text-decoration: underline; text-underline-offset: 4px; }
.u-mega-sheet .pick { display: grid; grid-template-rows: 1fr auto; color: inherit; text-decoration: none; outline-offset: -4px; }
.u-mega-sheet .pick img { width: 100%; height: 100%; min-height: 150px; object-fit: cover; }
.u-mega-sheet .pick span { color: #17191c; padding: 14px 18px; text-wrap: balance; font-size: 1.1875rem; font-weight: 700; line-height: 1.2; background: var(--u-mark); border-top: 1px solid var(--u-ink); }
@media (max-width: 640px) { .u-mega-sheet { grid-template-columns: 1fr 1fr; } .u-mega-sheet section { border-bottom: 1px solid var(--u-line); } .u-mega-sheet .pick { border-bottom: 0; } .u-mega > nav a:last-child { display: none; } .u-mega > nav :is(a, button) { padding: 0 14px; } }
</style>
<div class="u-mega">
  <nav aria-label="Main"><button type="button" aria-expanded="true" aria-controls="plants">Plants<svg class="u-icon" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button><a href="/tools">Tools</a><a href="/advice">Advice</a><a href="/visit">Visit</a></nav>
  <div class="u-mega-sheet" id="plants">
    <section><h3>By place</h3><a href="#">Shady balcony</a><a href="#">Dry and sunny</a><a href="#">Heavy clay</a><a href="#">Indoors</a></section>
    <section><h3>By kind</h3><a href="#">Climbers</a><a href="#">Ferns</a><a href="#">Fruit trees</a><a href="#">Grasses</a></section>
    <section><h3>Plant now</h3><a href="#">Bare-root roses</a><a href="#">Hedging</a><a href="#">Garlic</a><a href="#">Tulips, quickly</a></section>
    <a class="pick" href="#"><img alt=""><span>Six trees for a small garden, picked by Oona</span></a>
  </div>
</div>
<script>
/*art-js*/
const root = document.querySelector('.u-mega'), button = root.querySelector('button'), sheet = root.querySelector('.u-mega-sheet');
root.querySelector('img').src = art(39, 500, 400);
const set = open => { sheet.hidden = !open; button.ariaExpanded = open; };
button.addEventListener('click', () => set(sheet.hidden));
root.addEventListener('keydown', event => { if (event.key === 'Escape' && !sheet.hidden) { set(false); button.focus(); } });
document.addEventListener('pointerdown', event => { if (!root.contains(event.target)) set(false); });
</script>
```

## Menu bar
File, Edit, View, as on a desktop.
> Build the menu bar of a floor plan editor.
- Once one menu is open, moving along the bar opens the next.
- Left and Right move between menus, Up and Down inside them.
- Settings that are on show a tick, and don't close the menu.
- Actions that can't be used now are there but faint, so people learn where they are.
Avoid: a menu bar on a website, menus inside menus inside menus, different words for the same action elsewhere.
Done: someone used to desktop apps can work it without looking at the keyboard help.
Also: main menu, app menu
Stage: half 340
Show: #m-view
```html
<style>
/*menu*/
.u-menu-bar { display: flex; padding: 0 6px; width: min(27rem, 100%); box-sizing: border-box; font: 1rem/1 var(--u-font); color: var(--u-ground); background: var(--u-ink); border-radius: var(--u-r-control); }
.u-menu-bar > button { height: 44px; padding: 0 14px; font: inherit; color: inherit; background: none; border: 0; cursor: pointer; outline-offset: -4px; outline-color: var(--u-ground); }
.u-menu-bar > button:is(:hover, :has(+ :popover-open)) { color: #17191c; background: var(--u-mark); }
.u-menu-bar .u-menu { margin: 0 8px 0 0; min-width: 15rem; border-top-left-radius: 0; }
.u-menu-bar [role="menuitemcheckbox"]::before { content: ""; width: 12px; height: 7px; border: solid currentColor; border-width: 0 0 2.5px 2.5px; rotate: -45deg; translate: 0 -2px; opacity: 0; }
.u-menu-bar [aria-checked="true"]::before { opacity: 1; }
.u-menu-bar .u-menu [aria-disabled="true"] { color: var(--u-muted); background: none; cursor: default; }
</style>
<div class="u-menu-bar" role="menubar" aria-label="Floor plan"></div>
<script>
/*menukeys-js*/
const bar = document.querySelector('.u-menu-bar'), all = { File: ['New plan|Ctrl N', 'Open…|Ctrl O', '-', 'Print…|Ctrl P'], Edit: ['Undo wall|Ctrl Z', '!Redo|Ctrl Y', '-', 'Copy room', 'Turn 90°|R'], View: ['+Grid|G', '+Measurements|M', '=Furniture|F', '-', 'Zoom to fit|0'], Help: ['Keyboard shortcuts|?', 'Send us a question'] };
bar.innerHTML = Object.entries(all).map(([title, rows], i) => { const id = `m-${title.toLowerCase()}`; return `<button type="button" role="menuitem" aria-haspopup="menu" tabindex="${i ? -1 : 0}" popovertarget="${id}">${title}</button><div class="u-menu" id="${id}" popover role="menu" aria-label="${title}">${rows.map(row => { if (row === '-') return '<hr>'; const [text, keys] = row.replace(/^[!+=]/, '').split('|'); return `<button type="button" tabindex="-1" ${/^[+=]/.test(row) ? `role="menuitemcheckbox" aria-checked="${row[0] === '+'}"` : 'role="menuitem"'} ${row[0] === '!' ? 'aria-disabled="true"' : ''}>${text}${keys ? `<small>${keys}</small>` : ''}</button>`; }).join('')}</div>`; }).join('');
const heads = [...bar.querySelectorAll('[popovertarget]')], menus = heads.map(head => head.nextElementSibling), isOpen = menu => menu.matches(':popover-open');
menus.forEach(menuKeys);
const go = at => { const i = (at + heads.length) % heads.length; menus[i].showPopover({ source: heads[i] }); };
heads.forEach((head, i) => head.addEventListener('pointerenter', () => { if (menus.some(isOpen) && !isOpen(menus[i])) go(i); }));
bar.addEventListener('click', ({ target }) => { const row = target.closest('.u-menu button'); if (!row || row.ariaDisabled) return; if (row.role === 'menuitemcheckbox') row.ariaChecked = row.ariaChecked !== 'true'; else row.closest('.u-menu').hidePopover(); });
bar.addEventListener('keydown', event => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key], now = menus.findIndex(isOpen), at = heads.indexOf(document.activeElement);
  if (step) now >= 0 ? go(now + step) : heads[(at + step + heads.length) % heads.length].focus();
  else if (event.key === 'ArrowDown' && now < 0) go(at);
  else return;
  event.preventDefault();
});
</script>
```

## Command palette
Type a few letters to do anything.
> Build the command box for a music school's booking app.
- Ctrl K opens it. Typing finds actions, pages and people together.
- What you used last is at the top before you type.
- Words can be in any order, and matches show why they matched.
- Up and Down move, Enter does it, Escape closes.
Avoid: making it the only way to do something, results that jump about while you type, "No results" and nothing else.
Done: "bill jan" finds "Send the January bills".
Also: command menu, cmdk, quick search, spotlight
Stage: half 460
Show: #cmd
```html
<style>
/*btn*/
#cmd { box-sizing: border-box; width: min(28rem, calc(100vw - 32px)); padding: 0; font: 1rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
#cmd::backdrop { background: #17191c80; }
#cmd input { box-sizing: border-box; width: 100%; height: 62px; padding: 0 20px; font: 600 1.25rem/1 var(--u-font); color: inherit; background: none; border: 0; border-bottom: 1px solid var(--u-ink); outline-color: transparent; }
#cmd input::placeholder { color: var(--u-muted); opacity: 1; }
#cmd ul { height: 262px; margin: 0; padding: 6px; overflow: auto; list-style: none; }
#cmd li { display: flex; align-items: center; min-height: 42px; padding: 0 14px; border-radius: 4px; cursor: pointer; }
#cmd li span { margin-left: auto; padding-left: 12px; color: var(--u-muted); }
#cmd li[aria-selected="true"], #cmd li[aria-selected="true"] span { color: var(--u-on-accent); background: var(--u-accent); }
#cmd mark { font-weight: 750; color: inherit; background: none; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; }
#cmd p { margin: 0; padding: 14px 20px; color: var(--u-muted); border-top: 1px solid var(--u-line); }
</style>
<button type="button" class="u-btn">Find or do something<small style="font-size: 1rem; font-weight: 400">Ctrl K</small></button>
<dialog id="cmd" aria-label="Find or do something">
  <input role="combobox" aria-expanded="true" aria-controls="found" aria-autocomplete="list" aria-label="Find or do something" placeholder="Try “bill” or a name" autocomplete="off" spellcheck="false">
  <ul id="found" role="listbox" aria-label="Matches"></ul><p role="status"></p>
</dialog>
<script>
const box = document.getElementById('cmd'), input = box.querySelector('input'), list = box.querySelector('ul'), note = box.querySelector('p');
const all = [['Book a lesson', 'Do'], ['Send the January bills', 'Do'], ['Kofi Mensah', 'Student, cello'], ['Timetable', 'Page'], ['Room 2, piano', 'Room'], ['Print the timetable', 'Do'], ['Move a lesson', 'Do'], ['Saskia de Boer', 'Teacher, violin'], ['Unpaid bills', 'Page'], ['Kira Lindholm', 'Student, piano'], ['Holiday dates', 'Page']];
let at = 0, found = [];
const draw = () => {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  found = all.filter(([name, kind]) => words.every(word => `${name} ${kind}`.toLowerCase().includes(word)));
  at = Math.min(at, Math.max(0, found.length - 1));
  const lit = name => words.length ? name.replace(new RegExp(words.map(word => word.replace(/\W/g, '\\$&')).join('|'), 'gi'), '<mark>$&</mark>') : name;
  list.innerHTML = found.map(([name, kind], i) => `<li role="option" id="c${i}" aria-selected="${i === at}">${lit(name)}<span>${kind}</span></li>`).join('');
  input.setAttribute('aria-activedescendant', found.length ? `c${at}` : '');
  if (box.open) list.children[at]?.scrollIntoView({ block: 'nearest' });
  note.textContent = found.length ? words.length ? `${found.length} found. Enter to go` : 'Used lately' : 'Nothing by that name. Try a first name, a room or “bill”';
};
const run = () => { if (!found[at]) return; note.textContent = `${found[at][0]}, done`; box.close(); };
input.addEventListener('input', () => { at = 0; draw(); });
input.addEventListener('keydown', event => { const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]; if (step && found.length) { event.preventDefault(); at = (at + step + found.length) % found.length; draw(); } if (event.key === 'Enter') { event.preventDefault(); run(); } });
list.addEventListener('pointermove', event => { const next = [...list.children].indexOf(event.target.closest('li')); if (next >= 0 && next !== at) { at = next; draw(); } });
list.addEventListener('click', run);
const show = () => { input.value = ''; at = 0; draw(); if (!box.matches(':modal')) { box.close(); box.showModal(); } };
document.querySelector('.u-btn').addEventListener('click', show);
document.addEventListener('keydown', event => { if (event.key === 'k' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); show(); } });
box.addEventListener('click', event => { if (event.target === box) box.close(); });
draw();
</script>
```

## Account switcher
Which hat you're wearing, always on show.
> Build the switcher for a bookkeeper who looks after four small businesses.
- The current business is always visible in the bar, with its own colour and first letter.
- Switching keeps you on the same kind of page.
- Each line says what's waiting there.
- The chosen one has a tick, not only a colour.
Avoid: hiding which account is open, reloading to the front page, a list in random order.
Done: you can't pay the wrong company's bill without noticing.
Also: team switcher, workspace switcher
Stage: 360
Show: #firms
```html
<style>
/*btn*/
/*menu*/
.u-firm { justify-content: start; width: 17rem; max-width: 100%; min-height: 56px; padding: 0 12px 3px; text-align: left; }
.u-firm svg { margin-left: auto; }
.u-firm i, #firms i { flex: none; display: grid; place-items: center; width: 34px; height: 34px; font-style: normal; font-weight: 800; color: #17191c; background: var(--c); border: 1px solid #17191c; border-radius: 4px; }
#firms { width: 17rem; }
#firms [role="menuitemradio"] { min-height: 54px; line-height: 1.25; }
#firms span span { display: block; opacity: .8; }
#firms [aria-checked="true"]::after { content: ""; width: 13px; height: 7px; margin: 0 4px 0 auto; border: solid currentColor; border-width: 0 0 2.5px 2.5px; rotate: -45deg; }
</style>
<button type="button" class="u-btn u-firm" popovertarget="firms" aria-haspopup="menu"><i style="--c: #f78fb3">B</i><span>Bramble Bakery</span><svg viewBox="0 0 24 24"><path d="m8 10 4-4 4 4M8 14l4 4 4-4"/></svg></button>
<div class="u-menu" id="firms" popover role="menu" aria-label="Businesses">
  <button type="button" role="menuitemradio" aria-checked="true"><i style="--c: #f78fb3">B</i><span>Bramble Bakery<span>3 bills due</span></span></button>
  <button type="button" role="menuitemradio" aria-checked="false"><i style="--c: #8ecbf5">H</i><span>Hull Marine Paint<span>Nothing waiting</span></span></button>
  <button type="button" role="menuitemradio" aria-checked="false"><i style="--c: #f8b62b">O</i><span>Okafor &amp; Lund<span>VAT due Friday</span></span></button>
  <hr><button type="button" role="menuitem">Add a business</button>
</div>
<script>
/*menukeys-js*/
const menu = document.getElementById('firms'), button = document.querySelector('.u-firm');
menuKeys(menu);
menu.addEventListener('click', event => {
  const row = event.target.closest('[role^=menuitem]');
  if (!row) return;
  if (row.role === 'menuitemradio') { for (const other of menu.querySelectorAll('[role=menuitemradio]')) other.ariaChecked = other === row; button.querySelector('i').replaceWith(row.querySelector('i').cloneNode(true)); button.querySelector('span').textContent = row.querySelector('span').firstChild.data; }
  menu.hidePopover();
});
</script>
```

## User menu
Your face, and the few things about you.
> Build the menu behind the picture in the corner of a reading group's site.
- The name and email at the top say which account this is.
- Four or five links at most, with signing out last and apart.
- The button has a name for screen readers, not just a picture.
- Without a picture it shows initials.
Avoid: putting settings for the whole site in here, "Upgrade" as the first line, a grey silhouette.
Done: on a shared computer, anyone can check who's signed in with one click.
Also: profile menu, account menu, avatar menu
Stage: 360
Show: #me
```html
<style>
/*menu*/
.u-me { width: 52px; height: 52px; padding: 0; overflow: hidden; background: none; border: 2px solid var(--u-ink); border-radius: 12px; cursor: pointer; }
.u-me img { display: block; width: 100%; height: 100%; }
#me { width: 15rem; position-area: bottom; justify-self: anchor-center; }
#me header { padding: 6px 10px 10px; margin: 0 -6px 6px; padding-inline: 16px; border-bottom: 1px solid var(--u-line); }
#me header b { display: block; font-size: 1.125rem; }
</style>
<button type="button" class="u-me" popovertarget="me" aria-haspopup="menu" aria-label="Your account, Rosalind Achebe"><img alt=""></button>
<div class="u-menu" id="me" popover role="menu" aria-label="Your account">
  <header role="presentation"><b>Rosalind Achebe</b>rosalind@example.org</header>
  <a role="menuitem" href="/me">Your page</a>
  <a role="menuitem" href="/shelf">Your shelf<small>12 books</small></a>
  <a role="menuitem" href="/settings">Settings</a>
  <hr>
  <button type="button" role="menuitem">Sign out</button>
</div>
<script>
/*menukeys-js*/
/*face-js*/
document.querySelector('.u-me img').src = face(8);
menuKeys(document.getElementById('me'));
</script>
```

## Language menu
Every language, in its own language.
> Build the language choice for a hospital's website.
- Each name is written the way its speakers write it.
- The button shows the current language in words, with no flag.
- Changing it stays on the same page.
- Each option carries its language, so a screen reader says it properly.
Avoid: flags for languages, "Welsh" instead of "Cymraeg", choosing for people by location with no way back.
Done: someone who reads only Polish can find it.
Also: language switcher, locale picker, country select
Stage: 380
Show: #langs
```html
<style>
/*btn*/
/*menu*/
#langs { width: 21rem; max-height: none; position-area: bottom; justify-self: anchor-center; }
#langs[popover]:popover-open { display: grid; grid-template-columns: 1fr 1fr; }
#langs a { min-height: 44px; }
:is(#langs, .u-btn) [lang="ur"] { font-size: 1.5em; line-height: 1; }
#langs [aria-current]::after { content: ""; width: 12px; height: 7px; margin: 0 4px 0 auto; border: solid currentColor; border-width: 0 0 2.5px 2.5px; rotate: -45deg; }
</style>
<button type="button" class="u-btn" popovertarget="langs"><svg viewBox="0 0 24 24"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 2.5 4 5.5 4 9s-1 6.5-4 9c-3-2.5-4-5.5-4-9s1-6.5 4-9z"/></svg><span>English</span></button>
<div class="u-menu" id="langs" popover>
  <a href="/en" lang="en" aria-current="true">English</a><a href="/cy" lang="cy">Cymraeg</a>
  <a href="/pl" lang="pl">Polski</a><a href="/ro" lang="ro">Română</a>
  <a href="/pt" lang="pt">Português</a><a href="/uk" lang="uk">Українська</a>
  <a href="/ur" lang="ur" dir="rtl">اردو</a><a href="/ar" lang="ar" dir="rtl">العربية</a>
  <a href="/bn" lang="bn">বাংলা</a><a href="/zh" lang="zh">中文</a>
</div>
<script>
const langs = document.getElementById('langs'), label = document.querySelector('.u-btn span');
langs.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  event.preventDefault(); // Leave this out on a real page, so the link loads the translation.
  for (const other of langs.children) other.ariaCurrent = other === link ? 'true' : null;
  label.textContent = link.textContent; label.lang = link.lang; langs.hidePopover();
});
</script>
```

## Radial menu
Six things around your pointer, each in its own direction.
> Build the quick-add wheel for a travel diary.
- Press and slide towards one, or click to open and click to choose.
- Positions never change, so the hand learns them.
- The middle names what you're pointing at.
- Arrow keys go round, Enter picks, Escape closes.
Avoid: more than eight slices, icons with no words, using it for things done once a year.
Done: after a week someone can add a photo without looking.
Also: pie menu, circular menu
Stage: 340
Show: #ring
```html
<style>
.u-hub { width: 92px; height: 92px; padding: 0; font: 750 1.125rem/1 var(--u-font); color: var(--u-on-accent); background: var(--u-accent); border: 0; border-radius: 50%; cursor: pointer; touch-action: none; }
#ring { position-area: center; margin: 0; padding: 0; overflow: visible; background: none; border: 0; pointer-events: none; }
#ring svg { display: block; width: 280px; height: 280px; margin: -94px; overflow: visible; }
#ring g { pointer-events: auto; cursor: pointer; outline-color: transparent; }
#ring path { fill: var(--u-ground); stroke: var(--u-ink); }
#ring text { font: 650 1rem/1 var(--u-font); fill: var(--u-ink); text-anchor: middle; dominant-baseline: central; pointer-events: none; }
#ring g:is(:hover, :focus) path { fill: var(--u-mark); stroke-width: 3; }
</style>
<button type="button" class="u-hub" popovertarget="ring" aria-haspopup="menu">Add</button>
<div id="ring" popover role="menu" aria-label="Add"><svg viewBox="-140 -140 280 280"></svg></div>
<script>
const hub = document.querySelector('.u-hub'), ring = document.getElementById('ring'), things = ['Photo', 'Place', 'Cost', 'Note', 'Voice', 'Train'], slice = Math.PI * 2 / things.length;
const spot = (turn, r) => `${(Math.sin(turn) * r).toFixed(1)} ${(-Math.cos(turn) * r).toFixed(1)}`;
ring.querySelector('svg').innerHTML = things.map((name, i) => { const a = (i - .5) * slice, b = a + slice, [x, y] = spot(i * slice, 97).split(' '); return `<g role="menuitem" tabindex="-1" aria-label="${name}"><path d="M${spot(a, 138)}A138 138 0 0 1 ${spot(b, 138)}L${spot(b, 54)}A54 54 0 0 0 ${spot(a, 54)}z"/><text x="${x}" y="${y}">${name}</text></g>`; }).join('');
const items = [...ring.querySelectorAll('g')], over = event => document.elementFromPoint(event.clientX, event.clientY)?.closest('g');
const pick = item => { hub.textContent = item.ariaLabel; ring.hidePopover(); hub.focus(); setTimeout(() => { hub.textContent = 'Add'; }, 1200); };
let pressed;
hub.addEventListener('pointerdown', event => { if (!ring.matches(':popover-open')) { pressed = true; hub.setPointerCapture(event.pointerId); } });
hub.addEventListener('pointermove', event => { if (pressed && !ring.matches(':popover-open')) ring.showPopover({ source: hub }); if (pressed) (over(event) ?? hub).focus(); });
hub.addEventListener('pointerup', event => { const item = pressed && over(event); pressed = false; if (item) pick(item); });
ring.addEventListener('click', event => { const item = event.target.closest('g'); if (item) pick(item); });
ring.addEventListener('toggle', event => { if (event.newState === 'open' && document.hasFocus() && !pressed) items[0].focus(); });
ring.addEventListener('keydown', event => { const at = items.indexOf(document.activeElement), step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]; if (step) { event.preventDefault(); items[(at + step + items.length) % items.length].focus(); } if (event.key === 'Enter' && at >= 0) pick(items[at]); });
</script>
```

## Full-screen menu
Four big words and a phone number.
> Build the menu for a restaurant's website on a phone.
- The words are as big as the screen allows.
- Today's opening hours and the phone number are here too, because that's why people came.
- Closing it returns to the exact place on the page.
- Focus stays inside while it's open.
Avoid: hiding three links behind it on a desktop, letters flying in one by one, a menu that scrolls.
Done: with one hand you can open it and call the restaurant.
Also: mobile menu, hamburger menu, burger
Stage: half 460
Show: #whole
```html
<style>
/*btn*/
#whole { box-sizing: border-box; width: 100%; height: 100%; max-width: none; max-height: none; inset: 0; margin: 0; padding: 18px 24px 24px; font: 1.0625rem/1.4 var(--u-font); color: #17191c; background: var(--u-mark); border: 0; }
#whole:popover-open { display: grid; grid-template-rows: auto 1fr auto; }
#whole header { display: flex; justify-content: space-between; align-items: center; font-weight: 750; }
#whole nav { align-self: center; display: grid; justify-items: start; }
#whole nav a { font-size: clamp(2.75rem, 13vw, 4.25rem); line-height: 1.08; font-weight: 850; letter-spacing: -.055em; word-spacing: .08em; color: inherit; text-decoration: none; }
#whole nav a:hover { text-decoration: underline; text-decoration-thickness: .08em; text-underline-offset: .1em; }
#whole footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 20px; padding-top: 14px; border-top: 2px solid; }
#whole footer a { font-weight: 700; color: inherit; }
</style>
<button type="button" class="u-btn" popovertarget="whole">Menu</button>
<div id="whole" popover role="dialog" aria-label="Menu">
  <header>Nettle &amp; Rye<button type="button" class="u-btn" popovertarget="whole" popovertargetaction="hide">Close</button></header>
  <nav aria-label="Main"><a href="/eat">Eat</a><a href="/book">Book</a><a href="/find">Find us</a><a href="/gifts">Gifts</a></nav>
  <footer><span>Open tonight until 23:00</span><a href="tel:+441632960771">01632 960771</a></footer>
</div>
<script>
const whole = document.getElementById('whole');
// Keep Tab inside while it covers the page.
whole.addEventListener('keydown', event => { if (event.key !== 'Tab') return; const all = [...whole.querySelectorAll('a, button')], edge = event.shiftKey ? all[0] : all.at(-1); if (document.activeElement === edge) { event.preventDefault(); (event.shiftKey ? all.at(-1) : all[0]).focus(); } });
</script>
```

## Ribbon toolbar
Every tool out in the open, in named groups.
> Build the ribbon for a sheet music editor, with three tabs.
- The most used tools are the biggest.
- Groups are named underneath, so you learn where things live.
- Tools that are on look pressed in.
- When it's narrow the groups at the end fold into one button first.
Avoid: a ribbon for ten tools, moving things when the window changes, unnamed icons in tiny squares.
Done: a new user can find "Repeat" by reading, without hovering over anything.
Also: ribbon, office ribbon
Stage: wide 300
```html
<style>
/*btn*/
.u-ribbon { width: 100%; font: .9375rem/1.2 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-ribbon [role="tablist"] { display: flex; padding: 0 8px; background: var(--u-ink); }
.u-ribbon [role="tab"] { height: 42px; padding: 0 18px; font: 600 1rem/1 var(--u-font); color: var(--u-ground); background: none; border: 0; cursor: pointer; outline-color: var(--u-ground); outline-offset: -4px; }
.u-ribbon [aria-selected="true"] { color: var(--u-ink); background: var(--u-ground); outline-color: var(--u-ink); }
.u-ribbon [role="tabpanel"] { display: flex; overflow-x: auto; }
.u-ribbon section { flex: 1 0 auto; display: grid; justify-items: center; grid-template-rows: 88px auto; padding: 10px 14px 8px; }
.u-ribbon section + section { border-left: 1px solid var(--u-line); }
.u-ribbon section div { display: grid; grid-auto-flow: column; grid-template-rows: repeat(2, 42px); gap: 4px; align-content: start; }
.u-ribbon h3 { margin: 0; font-size: .9375rem; font-weight: 400; text-align: center; color: var(--u-muted); }
.u-ribbon section button { display: flex; align-items: center; gap: 8px; padding: 0 10px; font: 600 .9375rem/1.1 var(--u-font); color: inherit; background: none; border: 1px solid transparent; border-radius: 4px; cursor: pointer; }
.u-ribbon section button.big { grid-row: span 2; flex-direction: column; justify-content: center; min-width: 76px; }
.u-ribbon section button.big svg { width: 34px; height: 34px; stroke-width: 1.5; }
.u-ribbon section button:hover { border-color: var(--u-ink); }
.u-ribbon section button[aria-pressed="true"] { color: #17191c; background: var(--u-mark); border-color: var(--u-ink); box-shadow: inset 0 3px #17191c40; }
</style>
<div class="u-ribbon"><div role="tablist" aria-label="Tools"></div><div role="tabpanel" tabindex="0" id="rib"></div></div>
<script>
const icon = { note: 'M9 18a3 2.3 0 1 1-6 0 3 2.3 0 0 1 6 0zM9 18V4l10-2v13M19 15a3 2.3 0 1 1-6 0 3 2.3 0 0 1 6 0z', rest: 'M9 3l6 7-4 3 4 5c-4-1-6 0-4 3', tie: 'M3 15c4-7 14-7 18 0M3 15c4-5 14-5 18 0', dot: 'M8 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 14h.01', sharp: 'M9 4v16M15 3v16M6 9l12-2M6 16l12-2', flat: 'M8 3v17c6-3 8-6 8-8.5S11 8 8 13', repeat: 'M4 4v16M8 4v16M13 9h.01M13 15h.01M20 4v16', loud: 'M20 5 4 12l16 7', slow: 'M4 19h16M7 19l3-14h4l3 14M12 14l4-7', words: 'M4 7V5h16v2M12 5v14M9 19h6', play: 'M7 4l12 8-12 8z', print: 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z' };
const tabs = { Write: [['Notes', '*Note:note:on', 'Rest:rest', 'Tie:tie', 'Dotted:dot'], ['Pitch', 'Sharp:sharp', 'Flat:flat'], ['Bars', '*Repeat:repeat'], ['Feeling', 'Get louder:loud', 'Tempo:slow'], ['Text', '*Lyrics:words']], Play: [['Listen', '*Play:play', 'Slower:slow', 'Loop:repeat:on']], Share: [['Paper', '*Print:print', 'One part:note', 'Words only:words']] };
const [list, panel] = document.querySelector('.u-ribbon').children;
list.innerHTML = Object.keys(tabs).map((title, i) => `<button type="button" role="tab" id="r${i}" aria-controls="rib">${title}</button>`).join('');
const pick = tab => {
  for (const other of list.children) { other.ariaSelected = other === tab; other.tabIndex = other === tab ? 0 : -1; }
  panel.setAttribute('aria-labelledby', tab.id);
  panel.innerHTML = tabs[tab.textContent].map(([title, ...tools]) => `<section aria-label="${title}"><div>${tools.map(tool => { const [text, path, on] = tool.replace('*', '').split(':'); return `<button type="button" class="${tool[0] === '*' ? 'big' : ''}" aria-pressed="${!!on}"><svg class="u-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icon[path]}"/></svg>${text}</button>`; }).join('')}</div><h3>${title}</h3></section>`).join('');
};
list.addEventListener('click', event => pick(event.target.closest('button')));
list.addEventListener('keydown', event => { const all = [...list.children], step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]; if (step) { const next = all[(all.indexOf(document.activeElement) + step + all.length) % all.length]; pick(next); next.focus(); } });
panel.addEventListener('click', event => { const tool = event.target.closest('button'); if (tool) tool.ariaPressed = tool.ariaPressed !== 'true'; });
pick(list.children[0]);
</script>
```

## Drill-down menu
One level at a time, with the way back at the top.
> Build the department menu for a hardware shop's phone site.
- Choosing a department slides in what's inside it.
- The top row goes back and says where to.
- Focus follows, so the keyboard and screen readers keep up.
- "All of Paint" is the first line at every level.
Avoid: three levels squeezed into one indented list, a back button in the browser that leaves the site, levels with one item.
Done: you can get to masonry paint and back again without losing your place.
Also: nested menu, multi-level menu, slide menu
Stage: 400
```html
<style>
.u-drill { width: 17.5rem; max-width: 100%; height: 330px; overflow: hidden; font: 1.0625rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-drill ul { margin: 0; padding: 0; list-style: none; }
.u-drill ul.in { animation: u-in .22s ease-out; } .u-drill ul.out { animation: u-in .22s ease-out reverse; animation-direction: normal; animation-name: u-out; }
@keyframes u-in { from { translate: 60px; opacity: 0; } } @keyframes u-out { from { translate: -60px; opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .u-drill ul { animation: none !important; } }
.u-drill button { display: flex; align-items: center; justify-content: space-between; box-sizing: border-box; width: 100%; height: 50px; padding: 0 18px; font: inherit; text-align: left; color: inherit; background: none; border: 0; cursor: pointer; outline-offset: -5px; }
.u-drill li + li button { border-top: 1px solid var(--u-line); }
.u-drill button:hover { background: var(--u-panel); }
.u-drill .back { justify-content: start; gap: 14px; font-weight: 750; color: var(--u-on-accent); background: var(--u-accent); outline-color: var(--u-on-accent); }
.u-drill .more::after, .u-drill .back::before { content: ""; width: 8px; height: 8px; border: solid currentColor; border-width: 2px 2px 0 0; rotate: 45deg; }
.u-drill .back::before { rotate: -135deg; }
</style>
<nav class="u-drill" aria-label="Departments"></nav>
<script>
const shop = { Paint: { 'Inside walls': 0, Masonry: { White: 0, Cream: 0, 'Brick red': 0 }, 'Wood and metal': 0, 'Brushes and rollers': 0 }, 'Nails and screws': { Screws: 0, Nails: 0, 'Wall plugs': 0 }, Timber: 0, Plumbing: { Taps: 0, Pipes: 0, 'Washers and seals': 0 }, Garden: 0, 'Key cutting': 0 };
const root = document.querySelector('.u-drill');
let path = ['Paint'];
const draw = move => {
  const here = path.reduce((level, name) => level[name], shop), name = path.at(-1);
  root.innerHTML = `<ul class="${move ?? ''}">${name ? `<li><button type="button" class="back" aria-label="Back to ${path.at(-2) ?? 'all departments'}">${name}</button></li><li><button type="button">All of ${name}</button></li>` : ''}${Object.entries(here).map(([title, inside]) => `<li><button type="button" class="${inside ? 'more' : ''}">${title}</button></li>`).join('')}</ul>`;
};
root.addEventListener('click', event => {
  const button = event.target.closest('button'), from = path.at(-1);
  if (button.matches('.back')) { path.pop(); draw('out'); [...root.querySelectorAll('button')].find(other => other.textContent === from).focus(); }
  else if (button.matches('.more')) { path.push(button.textContent); draw('in'); root.querySelector('button').focus(); }
});
draw();
</script>
```

## Tile menu
The other places you can go, as a block of tiles.
> Build the switcher between six tools a school uses.
- Each tile has a drawing and a name. The one you're in is filled.
- People can drag them into their own order, or move one with Ctrl and an arrow key.
- It opens from one button in the corner of every tool.
- The grid is the same size for everyone, so tiles stay where they were.
Avoid: 30 apps nobody opened, pastel squares that all look alike, "Coming soon".
Done: a supply teacher finds the register in one look.
Also: icon grid, app grid, quick actions
Stage: 420
Show: #tiles
```html
<style>
/*btn*/
#tiles { position-area: bottom; justify-self: anchor-center; margin: 6px 0; padding: 0; overflow: hidden; background: var(--u-ink); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
#tiles:popover-open { display: grid; grid-template-columns: repeat(3, 92px); gap: 1px; }
#tiles a { display: grid; justify-items: center; align-content: center; gap: 8px; height: 96px; font: 600 1rem/1 var(--u-font); color: var(--u-ink); text-decoration: none; background: var(--u-ground); outline-offset: -5px; }
#tiles a:hover { color: #17191c; background: var(--u-mark); }
#tiles a[aria-current] { color: var(--u-on-accent); background: var(--u-accent); outline-color: var(--u-on-accent); }
#tiles svg { width: 30px; height: 30px; stroke-width: 1.6; }
#tiles .held { opacity: .4; }
</style>
<button type="button" class="u-btn" popovertarget="tiles"><svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>Lunch</button>
<div id="tiles" popover></div>
<script>
const tiles = document.getElementById('tiles');
tiles.innerHTML = [['Register', 'M6 4h12v17H6zM9 3h6v3H9zM9 11l2 2 4-4M9 17h6'], ['Marks', 'M5 20l1-4L16 6l3 3L9 19zM14 8l3 3'], ['Rooms', 'M5 21V4h10v17M15 8h4v13M3 21h18M9 12h.01'], ['Lunch', 'M7 3v7a2 2 0 0 0 4 0V3M9 3v18M17 21v-8c-3-1-3-10 0-10z'], ['Trips', 'M4 6h16v11H4zM4 12h16M7 17v3M17 17v3M8 14.5h.01M16 14.5h.01'], ['Letters', 'M3 6h18v12H3zM3 7l9 7 9-7']].map(([name, path]) => `<a href="/${name.toLowerCase()}" draggable="true" ${name === 'Lunch' ? 'aria-current="page"' : ''}><svg class="u-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>${name}</a>`).join('');
let held;
tiles.addEventListener('dragstart', event => { held = event.target.closest('a'); held.classList.add('held'); });
tiles.addEventListener('dragover', event => { const over = event.target.closest('a'); event.preventDefault(); if (over && over !== held) over[[...tiles.children].indexOf(held) < [...tiles.children].indexOf(over) ? 'after' : 'before'](held); });
tiles.addEventListener('dragend', () => held.classList.remove('held'));
tiles.addEventListener('keydown', event => { const tile = document.activeElement, back = event.key === 'ArrowLeft', next = back ? tile.previousElementSibling : tile.nextElementSibling; if (event.ctrlKey && next && /Arrow(Left|Right)/.test(event.key)) { next[back ? 'before' : 'after'](tile); tile.focus(); } });
</script>
```

## Action sheet
Big choices at the bottom, where the thumb is.
> Build the sheet that opens from a photo's "More" button on a phone.
- It says what it's about at the top.
- Each choice is a full-width row at least 52px tall.
- Cancel is separate and closest to the thumb.
- Tapping outside or swiping down closes it.
Avoid: using it on a wide screen, more than six choices, a delete button next to cancel.
Done: someone can share a photo with one hand on a moving bus.
Also: share sheet, bottom menu
Stage: 420
Show: #sheet
```html
<style>
/*btn*/
#sheet { position: fixed; inset: auto 0 0; box-sizing: border-box; width: min(100%, 24rem); max-width: none; margin: 0 auto; padding: 0 0 12px; font: 1.125rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: solid var(--u-ink); border-width: 1px 1px 0; border-radius: 16px 16px 0 0; }
#sheet::backdrop { background: #17191c80; }
#sheet[open] { transition: translate .25s ease-out; @starting-style { translate: 0 100%; } }
#sheet header { display: flex; align-items: center; gap: 14px; padding: 16px 20px; touch-action: none; }
#sheet img { width: 52px; height: 52px; object-fit: cover; border-radius: var(--u-r-control); }
#sheet header b { display: block; }
#sheet button { display: block; width: 100%; height: 54px; padding: 0 20px; font: inherit; text-align: left; color: inherit; background: none; border: 0; border-top: 1px solid var(--u-line); cursor: pointer; outline-offset: -5px; }
#sheet button:hover { background: var(--u-panel); }
#sheet button:last-child { width: calc(100% - 24px); margin: 10px 12px 0; font-weight: 700; text-align: center; color: var(--u-on-accent); background: var(--u-accent); border: 0; border-radius: var(--u-r-control); }
</style>
<button type="button" class="u-btn">More about this photo</button>
<dialog id="sheet" aria-label="Photo"><form method="dialog"><header><img alt=""><span><b>Low tide, Morecambe</b>Sunday, 16:42</span></header><button>Send to someone</button><button>Save to this phone</button><button>Hide from the album</button><button>Cancel</button></form></dialog>
<script>
/*art-js*/
/*drag-js*/
const sheet = document.getElementById('sheet'), grip = sheet.querySelector('header');
sheet.querySelector('img').src = art(2, 120, 120);
document.querySelector('.u-btn').addEventListener('click', () => sheet.showModal());
sheet.addEventListener('click', event => { if (event.target === sheet) sheet.close(); });
let from;
drag(grip, event => { sheet.style.translate = `0 ${Math.max(0, event.clientY - from)}px`; }, down => { from = down.clientY; }, event => { sheet.style.translate = ''; if (event.clientY - from > 90) sheet.close(); });
</script>
```

## Sort menu
What order it's in, said the way you'd say it.
> Build the "in what order?" button above a list of second-hand boats.
- The button says the order it's in now. "Cheapest first."
- Every choice has its own words, so nobody has to work out which way "Price" goes.
- Pick the one you're on and it turns round. The menu says what you'd get.
- The number beside each boat is the one it's sorted by.
- The boats slide to their new places, so you can see who went up.
Avoid: "Price: ascending", an arrow that might mean either, going back to the top of the page.
Done: the cheapest one's at the top, and it says why.
Also: sort by, order by, ordering, sort control
Stage: 520
Show: #by
```html
<style>
/*kit*/
/*btn*/
/*menu*/
.u-sort-menu .u-btn { margin-bottom: 14px; } .u-sort-menu li { display: grid; grid-template-columns: 1fr auto; gap: 0 12px; min-height: 66px; padding: 10px 0; align-content: center; border-top: 1px solid; } .u-sort-menu li b { font-size: 1.1875rem; line-height: 1.25; font-weight: 800; letter-spacing: -.03em; } .u-sort-menu li span { grid-column: 1 / -1; }
</style>
<section class="u-box u-sort-menu"><button type="button" class="u-btn" popovertarget="by" aria-haspopup="menu"><span></span><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button><div class="u-menu" id="by" popover role="menu"></div><ol></ol></section>
<script>
/*menukeys-js*/
const boats = [['Mild Panic', 5, 2900, 5.4, 3, 'New sails. Old everything else'], ['Sprat', 2, 400, 3.1, 12, 'Leaks, but only on one side'], ['Soup', 0, 850, 4.2, 40, 'Smells of it'], ['Ruth’s Regret', 21, 6200, 7.8, 1, 'Sleeps three, if they’re friends']], ways = [['When it went up', 'Newest first', 'Oldest first', n => n ? `${n} days ago` : 'Today'], ['Price', 'Cheapest first', 'Dearest first', n => `£${n.toLocaleString('en-GB')}`], ['Length', 'Shortest first', 'Longest first', n => `${n} m`], ['Distance', 'Nearest first', 'Furthest first', n => `${n} mile${n > 1 ? 's' : ''}`]], root = document.querySelector('.u-sort-menu'), menu = root.querySelector('.u-menu'), list = root.querySelector('ol'); let by = 1, back = false; menuKeys(menu);
const show = () => { const was = Object.fromEntries([...list.children].map(li => [li.dataset.boat, li.getBoundingClientRect().top])), sorted = [...boats].sort((a, b) => (a[by + 1] - b[by + 1]) * (back ? -1 : 1)); root.querySelector('.u-btn span').textContent = ways[by][back ? 2 : 1]; menu.innerHTML = ways.map(([name, one, two], i) => `<button type="button" role="menuitemradio" aria-checked="${i === by}">${name}<small>${i === by && !back ? two : one}</small></button>`).join(''); list.innerHTML = sorted.map(b => `<li data-boat="${b[0]}"><b>${b[0]}</b><b>${ways[by][3](b[by + 1])}</b><span>${b[5]}</span></li>`).join(''); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (const li of list.children) { const by = was[li.dataset.boat] - li.getBoundingClientRect().top; if (by) li.animate([{ translate: `0 ${by}px` }, { translate: '0 0' }], { duration: 280, easing: 'cubic-bezier(.3, 1, .4, 1)' }); } };
menu.addEventListener('click', event => { const i = [...menu.children].indexOf(event.target.closest('button')); if (i < 0) return; back = i === by && !back; by = i; menu.hidePopover(); show(); }); show();
</script>
```

## Assignee picker
Who's doing it, and who's got room to.
> Build the "whose job is it?" button on a job card for four gardeners.
- The button's the face of whoever's got it.
- The one with the most room is at the top. Everybody's day is drawn as eight little hours.
- Somebody who's away is at the bottom, with when they're back. You can still pick them.
- Typing a letter goes to that name, and "Nobody yet" is a proper answer.
Avoid: two hundred names from A to Z, a percentage, finding out they're in Spain on Thursday.
Done: Priya does the hedge, and Ines doesn't say anything she'd regret.
Also: assign to, owner, people picker, user select, delegate, responsible
Stage: 600
Show: #who
```html
<style>
/*kit*/
/*btn*/
/*menu*/
.u-whose { padding: 18px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-whose h3 + p { margin: 6px 0 14px; } .u-whose .u-btn { --pad: 10px; width: 100%; min-height: 52px; justify-content: flex-start; } .u-whose .u-btn > svg { margin-left: auto; } .u-whose img, .u-whose .none { flex: none; width: 36px; height: 36px; border: 1.5px solid #17191c; border-radius: 50%; } .u-whose .none { border-style: dashed; } .u-whose .say { min-height: 1.4em; margin-top: 10px; } .u-whose .u-menu { width: 18rem; max-height: none; } .u-whose [role="menuitemradio"] { min-height: 54px; } .u-whose [role="menuitemradio"] > span { line-height: 1.2; } .u-whose [role="menuitemradio"] b { display: block; font-weight: 750; } .u-whose .day { display: grid; grid-template-columns: repeat(4, 11px); gap: 3px; margin-left: auto; } .u-whose .day i { height: 11px; border: 1.5px solid currentColor; } .u-whose .day .full { background: currentColor; }
</style>
<section class="u-box u-whose"><h3>Cut the hedge at the school</h3><p>Thursday at two. It takes two hours, and there’s a wasp.</p><button type="button" class="u-btn" popovertarget="who" aria-haspopup="menu"></button><p class="say" role="status"></p><div class="u-menu" id="who" popover role="menu"></div></section>
<script>
/*face-js*/
/*menukeys-js*/
const people = [['Ines', 5, 8], ['Ola', 2, 5], ['Priya', 7, 2], ['Tom', 6, 0, 'Back on Monday']].sort((a, b) => !!a[3] - !!b[3] || a[2] - b[2]), root = document.querySelector('.u-whose'), menu = root.querySelector('.u-menu'), button = root.querySelector('.u-btn'); menuKeys(menu);
const face_of = p => p ? `<img src="${face(p[1])}" alt="">` : '<i class="none"></i>', show = who => { button.innerHTML = `${face_of(who)}<span>${who ? who[0] : 'Nobody yet'}</span><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>`; button.ariaLabel = who ? `${who[0]}’s doing it. Change` : 'Nobody’s doing it. Choose'; root.querySelector('.say').textContent = !who ? 'It isn’t going to cut itself.' : who[3] ? `${who[0]}’s away on Thursday.` : who[2] > 6 ? `That’s ${who[2] + 2} hours for ${who[0]}. Bring cake.` : `That’s ${who[2] + 2} hours on Thursday.`; menu.innerHTML = [...people, null].map((p, i) => `<button type="button" role="menuitemradio" aria-checked="${p === who}">${face_of(p)}<span><b>${p ? p[0] : 'Nobody yet'}</b>${!p ? '' : p[3] ?? (p[2] >= 8 ? 'Full up' : `${8 - p[2]} hours spare`)}</span>${p && !p[3] ? `<span class="day" aria-hidden="true">${Array.from({ length: 8 }, (_, h) => `<i class="${h < p[2] ? 'full' : ''}"></i>`).join('')}</span>` : ''}</button>`).join(''); };
menu.addEventListener('click', event => { const i = [...menu.children].indexOf(event.target.closest('button')); if (i < 0) return; menu.hidePopover(); show(people[i]); }); show(people[1]);
</script>
```
