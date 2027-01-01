---
title: Navigation
order: 6
group: The basics
intro: Getting from here to there and knowing where you are. The current place is always marked with a shape as well as a colour, and every link says where it goes.
ink: sky
cover: sidebar 480
---

## Site header
The name, a few places to go, and the one thing people came for.
> Build the header for a bike shop with four pages and a basket.
- The current page is marked by a thick bar joined to the bottom edge.
- On a phone the links fold behind a full-width row that says "Menu", not three lines.
- The basket says how many things are in it, in words a screen reader can use.
- It stays in place while scrolling only if it's short.
Avoid: a see-through blurred bar, "Get started" on a shop, hiding links on a wide screen.
Done: at 360px wide the menu opens with one tap and closes with Escape.
Also: navbar, nav bar, app bar, top bar, navigation bar
Stage: wide 220
```html
<style>
/*btn*/
.u-site { display: flex; flex-wrap: wrap; align-items: stretch; width: 100%; font: 1.0625rem/1.2 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-site a { color: inherit; text-decoration: none; }
.u-site .name { display: flex; align-items: center; padding: 0 28px 0 20px; font-size: 1.5rem; font-weight: 850; letter-spacing: -.04em; }
.u-site nav { display: flex; flex: 1; }
.u-site nav a { display: flex; align-items: center; min-height: 72px; padding: 0 16px; }
.u-site nav a:hover { background: var(--u-tint); }
.u-site nav a[aria-current] { font-weight: 700; box-shadow: inset 0 -6px var(--u-accent); }
.u-site :is(a, button):focus-visible { outline-offset: -4px; }
.u-site .u-btn { align-self: center; margin: 0 14px; }
.u-site .fold { display: none; }
@media (max-width: 640px) {
  .u-site .name { flex: 1; min-height: 64px; padding: 0 10px 0 16px; font-size: 1.25rem; }
  .u-site .u-btn { margin: 0 12px 0 0; }
  .u-site .fold { display: flex; flex: 1 0 100%; order: 1; justify-content: space-between; min-height: 48px; margin: 0; padding: 0 20px 0 16px; border: 0; border-top: 1px solid var(--u-ink); border-radius: 0; box-shadow: none; }
  .u-site .fold::after { content: ""; width: 8px; height: 8px; border: solid; border-width: 0 2px 2px 0; rotate: 45deg; translate: 0 -3px; }
  .u-site .fold[aria-expanded="true"]::after { rotate: 225deg; translate: 0 2px; }
  .u-site nav { display: none; flex: 1 0 100%; order: 2; flex-direction: column; border-top: 1px solid var(--u-ink); }
  .u-site.open nav { display: flex; }
  .u-site nav a { min-height: 52px; font-size: 1.25rem; }
  .u-site nav a + a { border-top: 1px solid var(--u-line); }
}
</style>
<header class="u-site">
  <a class="name" href="/">Halden Cycles</a>
  <button type="button" class="u-btn fold" aria-expanded="false" aria-controls="places">Menu</button>
  <nav id="places" aria-label="Main"><a href="/bikes" aria-current="page">Bikes</a><a href="/repairs">Repairs</a><a href="/hire">Hire</a><a href="/visit">Visit us</a></nav>
  <a class="u-btn main" href="/basket" aria-label="Basket, 2 things">Basket 2</a>
</header>
<script>
const site = document.querySelector('.u-site'), fold = site.querySelector('.fold');
const set = open => { site.classList.toggle('open', open); fold.ariaExpanded = open; fold.textContent = open ? 'Close' : 'Menu'; };
fold.addEventListener('click', () => set(fold.ariaExpanded !== 'true'));
site.addEventListener('keydown', event => { if (event.key === 'Escape') { set(false); fold.focus(); } });
</script>
```

## Sidebar
The way around an app, wide or folded to icons.
> Build the sidebar for a vet practice's booking app.
- The current place is a solid block, so it can be found from across the room.
- Folding it leaves icons with their names on hover and focus.
- Counts show only where someone has to act.
- Groups have plain names and there are no more than three.
Avoid: nested menus three deep, an icon for every line that nobody can tell apart, a promo box at the bottom.
Done: folded or not, every place can be reached with Tab and is read out by name.
Also: side nav, navigation drawer, navigation rail, side menu
Stage: half 420
```html
<style>
/*btn*/
.u-side { box-sizing: border-box; width: 15rem; padding: 8px; font: 1rem/1.2 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); transition: width .2s; }
.u-side header { display: flex; align-items: center; justify-content: space-between; padding: 0 0 8px 10px; font-size: 1.125rem; font-weight: 750; letter-spacing: -.02em; white-space: nowrap; }
.u-side header button { display: grid; place-items: center; width: 40px; height: 40px; padding: 0; color: inherit; background: none; border: 0; border-radius: var(--u-r-control); cursor: pointer; }
.u-side header button:hover { background: var(--u-panel); }
.u-side h3 { margin: 14px 10px 4px; font-size: 1rem; font-weight: 400; color: var(--u-muted); }
.u-side a { position: relative; display: flex; align-items: center; gap: 12px; height: 42px; padding: 0 10px; color: inherit; text-decoration: none; white-space: nowrap; border-radius: var(--u-r-control); }
.u-side a:hover { background: var(--u-panel); }
.u-side a[aria-current] { font-weight: 700; color: var(--u-on-accent); background: var(--u-accent); }
.u-side a b { margin-left: auto; min-width: 26px; padding: 3px 0; box-sizing: border-box; font-size: .9375rem; text-align: center; color: var(--u-on-accent); background: var(--u-accent); border-radius: 4px; }
.u-side a[aria-current] b { color: var(--u-accent); background: var(--u-ground); }
.u-side.thin { width: 60px; }
.u-side.thin :is(header b, h3) { display: none; }
.u-side.thin header { padding-left: 2px; }
.u-side.thin a span { position: absolute; left: calc(100% + 14px); z-index: 1; padding: 7px 10px; font-weight: 600; color: var(--u-ground); background: var(--u-ink); border-radius: 4px; opacity: 0; pointer-events: none; }
.u-side.thin a:is(:hover, :focus-visible) span { opacity: 1; }
.u-side.thin a b { position: absolute; right: -2px; top: -2px; min-width: 20px; padding: 1px 0; }
</style>
<nav class="u-side" aria-label="Main">
  <header><b>Marsh Lane Vets</b><button type="button" aria-expanded="true" aria-label="Fold the sidebar"><svg class="u-icon" viewBox="0 0 24 24"><path d="M4 5h16v14H4zM10 5v14M17 10l-2 2 2 2"/></svg></button></header>
  <a href="/today" aria-current="page"><svg class="u-icon" viewBox="0 0 24 24"><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/></svg><span>Today</span><b aria-label="6 waiting">6</b></a>
  <a href="/animals"><svg class="u-icon" viewBox="0 0 24 24"><path d="M12 12c-3 0-6 3.5-6 6 0 3 4 1.5 6 1.5s6 1.5 6-1.5c0-2.5-3-6-6-6zM5 9v2M9 5v3M15 5v3M19 9v2"/></svg><span>Animals</span></a>
  <a href="/owners"><svg class="u-icon" viewBox="0 0 24 24"><path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3-7 8-7s8 3 8 7"/></svg><span>Owners</span></a>
  <h3>Practice</h3>
  <a href="/stock"><svg class="u-icon" viewBox="0 0 24 24"><path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/></svg><span>Stock</span><b aria-label="2 running low">2</b></a>
  <a href="/rota"><svg class="u-icon" viewBox="0 0 24 24"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2"/></svg><span>Rota</span></a>
  <a href="/accounts"><svg class="u-icon" viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/></svg><span>Accounts</span></a>
</nav>
<script>
const side = document.querySelector('.u-side'), fold = side.querySelector('button');
fold.addEventListener('click', () => { const thin = side.classList.toggle('thin'); fold.ariaExpanded = !thin; fold.ariaLabel = thin ? 'Unfold the sidebar' : 'Fold the sidebar'; });
</script>
```

## Tabs
Dividers in a folder, with the open one joined to its page.
> Build the tabs on a book's page: about it, reviews and delivery.
- The open tab is part of the panel below it, with no line between them.
- Left and Right arrows move between tabs, and Tab goes into the panel.
- Each has a short name, with a count where it helps.
- Too many to fit? They scroll sideways and the cut-off one shows there's more.
Avoid: tabs that change the page address without the Back button working, more than six, a moving pill.
Done: the panel's height doesn't jump about as you switch.
Also: tab bar, tab list
Stage: half 340
```html
<style>
.u-tabs { width: min(28rem, 100%); font: 1rem/1.5 var(--u-font); color: var(--u-ink); }
.u-tabs [role="tablist"] { position: relative; display: flex; gap: 4px; padding: 4px 10px 0; margin-bottom: -1px; overflow-x: auto; scrollbar-width: none; }
.u-tabs [role="tab"] { flex: none; height: 46px; padding: 0 16px; font: 600 1rem/1 var(--u-font); color: inherit; background: none; border: 1px solid transparent; border-bottom-color: var(--u-ink); border-radius: 8px 8px 0 0; cursor: pointer; }
.u-tabs [role="tab"]:hover { background: color-mix(in srgb, var(--u-ground) 45%, transparent); }
.u-tabs [aria-selected="true"], .u-tabs [aria-selected="true"]:hover { background: var(--u-ground); border-color: var(--u-ink) var(--u-ink) var(--u-ground); }
.u-tabs [role="tab"]:focus-visible { outline-offset: -5px; }
.u-tabs [role="tab"] small { margin-left: 6px; font-size: 1rem; font-weight: 400; color: var(--u-muted); }
.u-tabs [role="tabpanel"] { display: grid; align-content: start; min-height: 152px; padding: 20px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-tabs [hidden] { display: none; }
.u-tabs p { margin: 0 0 10px; }
.u-tabs h3 { margin: 0 0 6px; font-size: 1.375rem; line-height: 1.2; letter-spacing: -.02em; }
</style>
<div class="u-tabs">
  <div role="tablist" aria-label="The Salt Road">
    <button type="button" role="tab" id="t1" aria-controls="p1" aria-selected="true">About</button>
    <button type="button" role="tab" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">Reviews<small>14</small></button>
    <button type="button" role="tab" id="t3" aria-controls="p3" aria-selected="false" tabindex="-1">Delivery</button>
  </div>
  <div role="tabpanel" id="p1" aria-labelledby="t1" tabindex="0"><h3>The Salt Road</h3><p>A walker follows the old trade route from Lübeck to Lüneburg and finds that most of it is now car parks.</p></div>
  <div role="tabpanel" id="p2" aria-labelledby="t2" tabindex="0" hidden><h3>4.6 out of 5</h3><p>“Funny and a bit sad. I read the chapter on the canal twice.” Ingrid, last month</p></div>
  <div role="tabpanel" id="p3" aria-labelledby="t3" tabindex="0" hidden><h3>With you on Tuesday</h3><p>Order before 3 pm. Delivery is £2.80, or free if you collect it from the shop.</p></div>
</div>
<script>
const tabs = [...document.querySelectorAll('.u-tabs [role=tab]')];
const pick = tab => { for (const other of tabs) { const on = other === tab; other.ariaSelected = on; other.tabIndex = on ? 0 : -1; document.getElementById(other.getAttribute('aria-controls')).hidden = !on; } };
for (const tab of tabs) {
  tab.addEventListener('click', () => pick(tab));
  tab.addEventListener('keydown', event => { const at = tabs.indexOf(tab), next = { ArrowRight: tabs[(at + 1) % tabs.length], ArrowLeft: tabs.at(at - 1), Home: tabs[0], End: tabs.at(-1) }[event.key]; if (next) { event.preventDefault(); pick(next); next.focus(); } });
}
</script>
```

## Vertical tabs
A list of topics on the left, the topic on the right.
> Build the settings for a smart thermostat, with four groups.
- The list says what each group is set to now, so many visits end there.
- The chosen one is joined to its panel.
- Up and Down arrows move through the list.
- On a phone the list becomes a menu at the top.
Avoid: a list so long it scrolls, icons without words, losing unsaved changes when moving between groups.
Done: you can tell the holiday setting is off without opening it.
Also: side tabs
Stage: half 360
```html
<style>
.u-vtabs { display: grid; grid-template-columns: 11.5rem 1fr; width: min(31rem, 100%); font: 1rem/1.45 var(--u-font); color: var(--u-ink); }
.u-vtabs [role="tablist"] { position: relative; display: grid; align-content: start; gap: 4px; margin: 12px -1px 12px 0; }
.u-vtabs [role="tab"] { display: block; padding: 9px 14px; font: inherit; font-weight: 650; text-align: left; color: inherit; background: none; border: 1px solid transparent; border-radius: 8px 0 0 8px; cursor: pointer; }
.u-vtabs [role="tab"] small { display: block; font-size: 1rem; font-weight: 400; color: var(--u-muted); }
.u-vtabs [role="tab"]:hover { background: color-mix(in srgb, var(--u-ground) 45%, transparent); }
.u-vtabs [aria-selected="true"], .u-vtabs [aria-selected="true"]:hover { background: var(--u-ground); border-color: var(--u-ink) var(--u-ground) var(--u-ink) var(--u-ink); }
.u-vtabs [role="tab"]:focus-visible { outline-offset: -5px; }
.u-vtabs [role="tabpanel"] { min-height: 270px; padding: 22px; box-sizing: border-box; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-vtabs h3 { margin: 0 0 8px; font-size: 2.5rem; line-height: 1; letter-spacing: -.04em; }
.u-vtabs p { margin: 0; }
@media (max-width: 520px) { .u-vtabs { grid-template-columns: 1fr; } .u-vtabs [role="tablist"] { grid-template-columns: 1fr 1fr; margin: 0 0 10px; } .u-vtabs [role="tab"] { border-radius: 8px; } .u-vtabs [aria-selected="true"], .u-vtabs [aria-selected="true"]:hover { border-color: var(--u-ink); } .u-vtabs [role="tabpanel"] { min-height: 150px; } }
</style>
<div class="u-vtabs"><div role="tablist" aria-orientation="vertical" aria-label="Heating"></div><div role="tabpanel" id="vp" tabindex="0"></div></div>
<script>
const groups = [['Daytime', '19°', '19°', 'From 6:30 until 22:00, or whenever someone is home.'], ['Night', '16°', '16°', 'From 22:00. The bathroom starts warming at 6:00.'], ['Holiday', 'Off', 'Off', 'Set your dates and the house stays at 12° until the morning you’re back.'], ['Hot water', 'Mornings', '50°', 'Heats once a day, from 5:30 to 6:30. Tap Boost for another hour.']];
const [list, panel] = document.querySelector('.u-vtabs').children;
list.innerHTML = groups.map(([name, now], i) => `<button type="button" role="tab" id="v${i}" aria-controls="vp">${name}<small>${now}</small></button>`).join('');
const pick = (at, focus) => { [...list.children].forEach((tab, i) => { tab.ariaSelected = i === at; tab.tabIndex = i === at ? 0 : -1; }); panel.setAttribute('aria-labelledby', `v${at}`); panel.innerHTML = `<h3>${groups[at][2]}</h3><p>${groups[at][3]}</p>`; if (focus) list.children[at].focus(); };
list.addEventListener('click', event => pick([...list.children].indexOf(event.target.closest('button'))));
list.addEventListener('keydown', event => { const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]; if (step) { event.preventDefault(); pick(([...list.children].indexOf(document.activeElement) + step + groups.length) % groups.length, true); } });
pick(0);
</script>
```

## Breadcrumb
The path back up, in words.
> Build the breadcrumb for a garden shop with four levels.
- Every step is a real link except the last, which is where you are.
- When there's no room the middle steps fold into a button that lists them.
- It's one line, above the title.
- Separators are ignored by screen readers.
Avoid: showing it on the home page, a trail of the pages someone happened to visit, tiny grey text.
Done: at 360px you can still see the parent and get to every step.
Also: breadcrumbs, crumb trail
```html
<style>
/*menu*/
.u-crumbs ol { display: flex; align-items: center; margin: 0; padding: 0; list-style: none; font: 1.0625rem/1.3 var(--u-font); color: var(--u-ink); white-space: nowrap; }
.u-crumbs li { display: flex; align-items: center; }
.u-crumbs li + li::before { content: ""; width: 9px; height: 1.5px; margin: 0 7px; background: var(--u-ink); rotate: -65deg; }
@media (max-width: 400px) { .u-crumbs li + li::before { margin: 0 4px; } }
.u-crumbs li a { padding: 8px 2px; color: var(--u-accent); text-underline-offset: 4px; }
.u-crumbs [aria-current] { font-weight: 700; }
.u-crumbs li button { height: 30px; padding: 0 9px; font: 700 1rem/1 var(--u-font); color: inherit; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-control); cursor: pointer; }
</style>
<nav class="u-crumbs" aria-label="Where you are">
  <ol>
    <li><a href="/">Shop</a></li>
    <li><button type="button" popovertarget="middle" aria-label="Show 2 more steps">2 more</button>
      <div class="u-menu" id="middle" popover><a href="/tools">Tools</a><a href="/tools/cutting">Cutting and pruning</a></div></li>
    <li><a href="/tools/cutting/secateurs">Secateurs</a></li>
    <li aria-current="page">No. 7</li>
  </ol>
</nav>
```

## Pagination
Where you are in the pile, and how big it is.
> Build the pages for a list of 412 recipes, 16 to a page.
- First, last, the current page and its neighbours always show.
- Next and Previous are words, and stay in the same place as you click.
- The line above says which items are on this page.
- They're real links, so opening one in a new tab works.
Avoid: numbers that shift under the pointer, circles too small to hit, going back to the top of an unrelated page.
Done: clicking Next five times never needs the mouse to move.
Also: pager, page numbers, paginator
Stage: half 240
```html
<style>
.u-pages { font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-pages p { margin: 0 0 12px; }
.u-pages ul { display: grid; grid-template-columns: 5.75rem repeat(7, 42px) 5.75rem; justify-content: start; margin: 0; padding: 0; list-style: none; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-pages li { display: grid; border-left: 1px solid var(--u-line); }
.u-pages li:first-child { border: 0; }
.u-pages :is(a, span) { display: grid; place-items: center; height: 48px; color: inherit; text-decoration: none; }
.u-pages a { font-weight: 600; outline-offset: -4px; }
.u-pages a:hover { background: var(--u-tint); }
.u-pages a[aria-current] { color: var(--u-on-accent); background: var(--u-accent); box-shadow: inset 0 4px var(--u-accent-press); }
.u-pages a[aria-disabled="true"] { font-weight: 400; color: var(--u-muted); background: none; }
@media (max-width: 480px) { .u-pages ul { grid-template-columns: 5.5rem 44px 5.5rem; } .u-pages li:not(:first-child, :last-child, .now) { display: none; } }
</style>
<nav class="u-pages" aria-label="Pages"><p aria-live="polite"></p><ul></ul></nav>
<script>
const root = document.querySelector('.u-pages'), total = 412, size = 16, last = Math.ceil(total / size);
let page = 9;
const draw = () => {
  const from = Math.min(Math.max(page - 1, 3), last - 4), spots = page < 5 ? [1, 2, 3, 4, 5, 0, last] : page > last - 4 ? [1, 0, last - 4, last - 3, last - 2, last - 1, last] : [1, 0, from, from + 1, from + 2, 0, last];
  const link = (to, text, extra = '') => `<a href="?page=${to}" data-to="${to}" ${extra}>${text}</a>`;
  root.querySelector('p').innerHTML = `Recipes <b>${(page - 1) * size + 1} to ${Math.min(page * size, total)}</b> of ${total}`;
  root.querySelector('ul').innerHTML = `<li>${link(page - 1, 'Previous', page === 1 ? 'aria-disabled="true"' : '')}</li>${spots.map(n => n ? `<li class="${n === page ? 'now' : ''}">${link(n, n, `aria-label="Page ${n}" ${n === page ? 'aria-current="page"' : ''}`)}</li>` : '<li><span>&hellip;</span></li>').join('')}<li>${link(page + 1, 'Next', page === last ? 'aria-disabled="true"' : '')}</li>`;
};
root.addEventListener('click', event => {
  const { to } = event.target.dataset;
  if (!to) return;
  event.preventDefault(); // Leave this out if each page is loaded from the server.
  const word = event.target.textContent;
  if (!event.target.ariaDisabled) { page = +to; draw(); }
  [...root.querySelectorAll('a')].find(link => link.textContent === word)?.focus();
});
draw();
</script>
```

## Load more
Adds to the list and keeps your place.
> Build the end of a list of 23 walks, showing five at first.
- The button says how many more it will add.
- New rows appear below, and focus moves to the first of them.
- A line shows how much of the list you've seen.
- At the end it says so instead of vanishing.
Avoid: loading more as soon as someone scrolls so the footer can't be reached, a spinner with no words.
Done: after three presses you're still looking at the row you had just read.
Also: infinite scroll, infinite list
Stage: 420
```html
<style>
/*btn*/
.u-load-more { width: 18rem; max-width: 100%; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-load-more ol { height: 226px; margin: 0; padding: 0; overflow: auto; list-style: none; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-load-more li { display: flex; justify-content: space-between; padding: 11px 14px; outline-offset: -4px; }
.u-load-more li + li { border-top: 1px solid var(--u-line); }
.u-load-more li span { color: var(--u-muted); }
.u-load-more p { margin: 12px 0 6px; }
.u-load-more i { display: block; height: 10px; margin-bottom: 12px; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: 3px; overflow: hidden; }
.u-load-more i::before { content: ""; display: block; width: calc(var(--seen) * 100%); height: 100%; background: var(--u-accent); transition: width .3s; }
.u-load-more .u-btn { width: 100%; }
</style>
<div class="u-load-more"><ol tabindex="0" aria-label="Walks"></ol><p role="status"></p><i></i><button type="button" class="u-btn"></button></div>
<script>
const root = document.querySelector('.u-load-more'), list = root.querySelector('ol'), more = root.querySelector('button');
const walks = 'Harbour loop,Old railway,Beacon hill,Three bridges,Salt marsh,Mill stream,Quarry rim,Two churches,Long meadow,Fox wood,Lighthouse,Ridge and back,Ferry steps,Black lake,Orchard lane,Windmill,Chalk pits,Deer park,Sea wall,Nine elms,Castle ditch,Heron pond,Drovers’ road'.split(',').map((name, i) => [name, `${2 + (i * 7) % 11} km`]);
const add = count => {
  const at = list.children.length;
  list.insertAdjacentHTML('beforeend', walks.slice(at, at + count).map(([name, far]) => `<li tabindex="-1">${name}<span>${far}</span></li>`).join(''));
  const seen = list.children.length, left = walks.length - seen;
  root.querySelector('p').textContent = left ? `${seen} of ${walks.length} walks` : `That’s all ${walks.length} walks`;
  root.style.setProperty('--seen', seen / walks.length);
  more.textContent = `Show ${Math.min(6, left)} more`; more.style.visibility = left ? '' : 'hidden';
  if (at) { list.scrollTop = list.children[at].offsetTop - list.offsetTop - 60; list.children[at].focus({ preventScroll: true }); }
};
more.addEventListener('click', () => add(6));
add(5);
</script>
```

## Stepper
A line with stations: done, here, to come.
> Build the progress line for a passport renewal with four steps.
- Finished steps are filled and can be clicked to go back.
- The current one is larger and named in bold.
- Steps still to come can't be clicked, and look different in shape.
- On a phone the line runs downwards.
Avoid: "Step 1, Step 2" with no names, percentages, more than six steps.
Done: with the colour turned off you can still tell what's done.
Also: steps, progress steps, step indicator
Stage: half 220
```html
<style>
.u-stepper { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; width: min(32rem, 100%); margin: 0; padding: 0; list-style: none; font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-stepper li { position: relative; display: grid; justify-items: center; gap: 12px; }
.u-stepper li + li::before { content: ""; position: absolute; top: 17px; right: 50%; width: 100%; height: 10px; box-sizing: border-box; background: var(--u-ground); border: 1px solid var(--u-ink); }
.u-stepper li.done::before, .u-stepper li.now::before { background: var(--u-accent); }
.u-stepper button { position: relative; z-index: 1; width: 44px; height: 44px; padding: 0; background: none; border: 0; border-radius: 50%; cursor: pointer; }
.u-stepper button::before { content: ""; position: absolute; inset: 10px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: 50%; }
.u-stepper .done button::before { inset: 8px; background: var(--u-accent); box-shadow: inset 0 0 0 4px var(--u-ground); }
.u-stepper .now button::before { inset: 2px; border-width: 9px; }
.u-stepper button[aria-disabled="true"] { cursor: default; }
.u-stepper .now { font-weight: 750; }
@media (max-width: 480px) { .u-stepper { grid-auto-flow: row; } .u-stepper li { grid-template-columns: 44px 1fr; align-items: center; justify-items: start; min-height: 56px; } .u-stepper li + li::before { top: -50%; left: 17px; right: auto; width: 10px; height: 100%; } }
</style>
<ol class="u-stepper" aria-label="Passport renewal"><li><button type="button"></button>Your details</li><li><button type="button"></button>Photo</li><li><button type="button"></button>Pay</li><li><button type="button"></button>Send it</li></ol>
<script>
const steps = [...document.querySelectorAll('.u-stepper li')];
const go = at => steps.forEach((step, i) => {
  const state = i < at ? 'done' : i === at ? 'now' : '', button = step.firstElementChild;
  step.className = state; button.ariaLabel = `${step.textContent}, ${state === 'done' ? 'done' : state ? 'you are here' : 'still to come'}`;
  button.ariaCurrent = state === 'now' ? 'step' : null; button.setAttribute('aria-disabled', i > at + 1);
  button.onclick = () => { if (i <= at + 1) go(i); };
});
go(2);
</script>
```

## Wizard
One question at a time, and you can always go back.
> Build a three-question form that finds someone the right bike.
- One question on screen, with the number of questions left.
- Back keeps every answer. Enter goes on.
- The end lists all the answers with a way to change each one.
- Focus moves to the new question each time.
Avoid: asking for an email before showing the result, sliding panels, a wizard for two fields.
Done: changing the first answer from the summary brings you straight back to the summary.
Also: multi-step form, onboarding, step form
Stage: half 400
```html
<style>
/*btn*/
/*tick*/
.u-wizard { display: grid; grid-template-rows: auto 1fr auto; gap: 18px; width: min(25rem, 100%); min-height: 330px; box-sizing: border-box; padding: 22px; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-wizard h3 { margin: 4px 0 0; font-size: 1.625rem; line-height: 1.15; letter-spacing: -.03em; outline-color: transparent; }
.u-wizard p { margin: 0; color: var(--u-muted); }
.u-wizard fieldset { display: grid; align-content: start; margin: 0; padding: 0; border: 0; }
.u-wizard label { display: flex; align-items: center; gap: 12px; min-height: 48px; font-size: 1.0625rem; border-bottom: 1px solid var(--u-line); cursor: pointer; }
.u-wizard label:has(:checked) { font-weight: 700; }
.u-wizard footer { display: flex; justify-content: space-between; }
.u-wizard dl { display: grid; grid-template-columns: 1fr auto; margin: 0; align-content: start; }
.u-wizard dl > * { margin: 0; padding: 8px 0; border-bottom: 1px solid var(--u-line); }
.u-wizard dd button { padding: 4px 0; font: inherit; font-weight: 650; color: var(--u-accent); text-decoration: underline; text-underline-offset: 4px; background: none; border: 0; cursor: pointer; }
</style>
<form class="u-wizard"></form>
<script>
const form = document.querySelector('.u-wizard'), asks = [['Where will you ride it?', ['Mostly on roads', 'Tracks and towpaths', 'A bit of both']], ['How far is a normal ride?', ['Under 5 miles', '5 to 15 miles', 'All day']], ['What will you carry?', ['Nothing much', 'Shopping or a laptop', 'A child']]];
const said = ['A bit of both']; let at = 1, back = false;
const draw = focus => {
  const [question, choices] = asks[at] ?? [];
  form.innerHTML = question
    ? `<header><p>Question ${at + 1} of ${asks.length}</p><h3 tabindex="-1" id="q">${question}</h3></header><fieldset aria-labelledby="q">${choices.map(choice => `<label><input class="u-tick" type="radio" name="a" value="${choice}" required ${said[at] === choice ? 'checked' : ''}>${choice}</label>`).join('')}</fieldset><footer><button type="button" class="u-btn" ${at ? '' : 'style="visibility: hidden"'}>Back</button><button class="u-btn main">${back ? 'Save' : at === asks.length - 1 ? 'See my bike' : 'Next'}</button></footer>`
    : `<header><p>Your bike</p><h3 tabindex="-1">The Ferrow 3, in your size</h3></header><dl>${asks.map(([name], i) => `<dt>${said[i]}</dt><dd><button type="button" data-to="${i}" aria-label="Change: ${name}">Change</button></dd>`).join('')}</dl><footer><button type="button" class="u-btn main" style="width: 100%">Book a test ride</button></footer>`;
  if (focus) form.querySelector('h3').focus();
};
form.addEventListener('submit', event => { event.preventDefault(); said[at] = form.elements.a.value; at = back ? asks.length : at + 1; back = false; draw(true); });
form.addEventListener('click', event => { const { to } = event.target.dataset; if (to) { at = +to; back = true; draw(true); } else if (event.target.textContent === 'Back') { at--; draw(true); } });
draw();
</script>
```

## Bottom navigation
Four places a thumb can reach.
> Build the bottom bar of a train ticket app on a phone.
- Three to five places, each with an icon and a word.
- The current one is a solid block, not just a tinted icon.
- Tapping the current one goes back to its first screen.
- It clears the phone's home bar and hides when the keyboard is open.
Avoid: a floating pill, icons with no words, a plus button that sticks out of the bar.
Done: every target is at least 48px tall and the words fit at the largest text size.
Also: tab bar, mobile nav, bottom bar
Stage: 380
```html
<style>
/*btn*/
.u-app { display: grid; grid-template-rows: 1fr auto; width: 16.5rem; height: 330px; overflow: hidden; font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: 18px; }
.u-app main { padding: 26px 20px; }
.u-app h3 { margin: 0 0 6px; font-size: 1.75rem; line-height: 1.1; letter-spacing: -.03em; }
.u-app p { margin: 0; }
.u-app nav { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--u-ink); }
.u-app nav a { position: relative; display: grid; justify-items: center; gap: 3px; padding: 10px 0 14px; font-size: .9375rem; font-weight: 600; color: inherit; text-decoration: none; outline-offset: -4px; }
.u-app nav svg { width: 24px; height: 24px; }
.u-app nav a[aria-current] { color: var(--u-on-accent); background: var(--u-accent); box-shadow: inset 0 -5px var(--u-accent-press); outline-color: var(--u-on-accent); }
.u-app nav b { position: absolute; left: calc(50% + 6px); top: 5px; min-width: 20px; padding: 1px 0; font-size: .875rem; line-height: 1.3; text-align: center; color: var(--u-on-accent); background: var(--u-danger); border-radius: 4px; }
</style>
<div class="u-app"><main aria-live="polite"></main>
  <nav aria-label="Main">
    <a href="#trips"><svg class="u-icon" viewBox="0 0 24 24"><path d="M7 4h10a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zM6 11h12M9 14h.01M15 14h.01M8 17l-2 3M16 17l2 3"/></svg>Trips</a>
    <a href="#tickets"><svg class="u-icon" viewBox="0 0 24 24"><path d="M3 7h18v3.5a1.5 1.5 0 0 0 0 3V17H3v-3.5a1.5 1.5 0 0 0 0-3zM14 7v2M14 11v2M14 15v2"/></svg>Tickets<b aria-label="1 new">1</b></a>
    <a href="#map"><svg class="u-icon" viewBox="0 0 24 24"><path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/></svg>Map</a>
    <a href="#you"><svg class="u-icon" viewBox="0 0 24 24"><path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3-7 8-7s8 3 8 7"/></svg>You</a>
  </nav>
</div>
<script>
const app = document.querySelector('.u-app'), pages = { trips: ['14:12 to Porto', 'Platform 3, on time. Coach 21, seat 48 by the window.'], tickets: ['Your ticket', 'Show this at the gate. It works with no signal.'], map: ['Campanhã', 'The metro is through the main hall and down the stairs.'], you: ['Hello, Inês', 'Your railcard runs out on 4 March.'] };
const go = to => { for (const link of app.querySelectorAll('a')) link.ariaCurrent = link.hash === `#${to}` ? 'page' : null; app.querySelector('main').innerHTML = `<h3>${pages[to][0]}</h3><p>${pages[to][1]}</p>`; if (to === 'tickets') app.querySelector('nav b')?.remove(); };
app.addEventListener('click', event => { const link = event.target.closest('a'); if (link) { event.preventDefault(); go(link.hash.slice(1)); } });
go('trips');
</script>
```

## Table of contents
Follows along as you read.
> Build the contents list beside a long guide to keeping bees.
- The part being read is marked, and the mark moves as you scroll.
- Links jump to the heading, leaving room above it.
- Two levels at most.
- On a phone it's a folded line at the top that says where you are.
Avoid: repeating every small heading, marking two parts at once, scroll that fights the reader.
Done: scrolling by hand and clicking a link always agree on where you are.
Also: toc, scrollspy, scroll spy, on this page
Stage: half 400
```html
<style>
.u-contents { display: grid; grid-template-columns: 10.5rem 1fr; width: min(32rem, 100%); height: 330px; font: 1rem/1.5 var(--u-font); color: var(--u-ink); }
.u-contents nav { position: relative; padding-top: 6px; }
.u-contents nav a { display: block; padding: 6px 12px 6px 18px; color: inherit; text-decoration: none; }
.u-contents nav a:hover { text-decoration: underline; text-underline-offset: 4px; }
.u-contents nav a[aria-current] { font-weight: 700; }
.u-contents nav::before { content: ""; position: absolute; left: 0; top: 0; width: 8px; height: 26px; background: var(--u-accent); border-radius: 2px; translate: 0 var(--y, 11px); transition: translate .25s; }
.u-contents article { padding: 0 20px 200px; overflow: auto; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); scroll-behavior: smooth; }
.u-contents h3 { margin: 0; padding: 18px 0 4px; font-size: 1.375rem; line-height: 1.2; letter-spacing: -.02em; }
.u-contents p { margin: 0 0 8px; }
@media (max-width: 520px) { .u-contents { grid-template-columns: 1fr; grid-template-rows: auto 1fr; gap: 10px; height: 360px; } .u-contents nav { display: flex; flex-wrap: wrap; padding: 0; } .u-contents nav a { padding: 5px 14px 5px 0; } .u-contents nav::before { display: none; } .u-contents nav a[aria-current] { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 5px; } }
@media (prefers-reduced-motion: reduce) { .u-contents article { scroll-behavior: auto; } }
</style>
<div class="u-contents">
  <nav aria-label="On this page"><a href="#place">Choosing a place</a><a href="#hive">The hive</a><a href="#year">The first year</a><a href="#honey">Taking honey</a></nav>
  <article tabindex="0" aria-label="Keeping bees">
    <h3 id="place">Choosing a place</h3><p>Morning sun, shelter from the wind and a hedge in front, so the bees fly up and over the neighbours.</p><p>Leave yourself space to stand behind the hive.</p>
    <h3 id="hive">The hive</h3><p>Start with two. If one struggles, the other can help it out with a frame of brood.</p><p>Buy the boxes flat and glue them on a rainy weekend.</p>
    <h3 id="year">The first year</h3><p>Open the hive once a week from April. You’re looking for eggs, food and space.</p><p>Expect to be stung. Expect to mind it less by June.</p>
    <h3 id="honey">Taking honey</h3><p>Take what’s capped, leave 18 kg for winter, and don’t count on any at all in the first year.</p>
  </article>
</div>
<script>
const [nav, article] = document.querySelector('.u-contents').children, links = [...nav.children], heads = links.map(link => article.querySelector(link.hash));
const mark = () => {
  const line = article.getBoundingClientRect().top + 60, at = Math.max(0, heads.findLastIndex(head => head.getBoundingClientRect().top <= line));
  links.forEach((link, i) => { link.ariaCurrent = i === at ? 'true' : null; });
  nav.style.setProperty('--y', `${links[at].offsetTop + links[at].offsetHeight / 2 - 13}px`);
};
nav.addEventListener('click', event => { const at = links.indexOf(event.target); if (at < 0) return; event.preventDefault(); article.scrollTop = heads[at].offsetTop - article.offsetTop; });
article.addEventListener('scroll', mark, { passive: true });
mark();
</script>
```

## Tree view
Folders you can open without losing the shape.
> Build the file list for a small theatre's shared drive.
- Right opens a folder or steps into it. Left closes it or steps out.
- Lines show which folder something belongs to.
- Typing a letter jumps to the next name that starts with it.
- Folders say how many things are inside when they're closed.
Avoid: opening everything at the start, a chevron too small to hit, different icons for twelve file types.
Done: you can find and open a file using only the keyboard.
Also: file tree, tree list, directory tree
Stage: 400
```html
<style>
.u-tree { box-sizing: border-box; width: 18rem; max-width: 100%; height: 340px; margin: 0; padding: 8px; overflow: auto; list-style: none; font: 1rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-tree ul { margin: 0 0 0 19px; padding: 0 0 0 8px; list-style: none; border-left: 1px solid var(--u-edge); }
.u-tree li { outline-color: transparent; }
.u-tree li > span { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 8px; border-radius: 4px; cursor: pointer; }
.u-tree li > span:hover { background: var(--u-panel); }
.u-tree li > span::before { content: ""; flex: none; width: 12px; height: 15px; box-sizing: border-box; margin: 0 5px; border: 1.5px solid currentColor; border-radius: 2px; }
.u-tree li[aria-expanded] > span { font-weight: 650; }
.u-tree li[aria-expanded] > span::before { width: 22px; height: 16px; margin: 0; background: var(--u-mark); clip-path: polygon(0 0, 42% 0, 54% 16%, 100% 16%, 100% 100%, 0 100%); border: 0; border-radius: 0; }
.u-tree li[aria-expanded="true"] > span::before { clip-path: polygon(0 0, 42% 0, 54% 16%, 84% 16%, 84% 36%, 100% 36%, 86% 100%, 0 100%); }
.u-tree li[aria-expanded="false"] > ul { display: none; }
.u-tree small { margin-left: auto; font-size: 1rem; font-weight: 400; color: var(--u-muted); }
.u-tree li[aria-expanded="true"] > span small { display: none; }
.u-tree li[aria-selected="true"] > span { color: var(--u-on-accent); background: var(--u-accent); }
.u-tree li[aria-selected="true"] > span small { color: inherit; }
.u-tree li:focus-visible > span { outline: 3px solid var(--u-accent); outline-offset: 1px; }
</style>
<ul class="u-tree" role="tree" aria-label="Shared files"></ul>
<script>
const files = { 'Spring show': { Script: ['Act one, final', 'Act two, notes'], 'Set and lights': ['Cue list', 'Floor plan', 'Paint colours'], 'Cast list': 0 }, 'Box office': ['Prices 2027', 'Season tickets'], Building: ['Fire plan', 'Boiler manual', 'Keys'], 'Wi-Fi password': 0 };
const tree = document.querySelector('.u-tree');
const branch = (inside, open) => (Array.isArray(inside) ? inside.map(name => [name, 0]) : Object.entries(inside)).map(([name, kids]) => { const count = kids && (Array.isArray(kids) ? kids : Object.keys(kids)).length; return `<li role="treeitem" tabindex="-1" aria-selected="false" ${kids ? `aria-expanded="${open.includes(name)}"` : ''}><span>${name}${kids ? `<small>${count}</small>` : ''}</span>${kids ? `<ul role="group">${branch(kids, open)}</ul>` : ''}</li>`; }).join('');
tree.innerHTML = branch(files, ['Spring show', 'Set and lights']);
const all = () => [...tree.querySelectorAll('li')].filter(item => item.checkVisibility()), nameOf = item => item.querySelector('span').firstChild.data;
const pick = (item, focus = true) => { for (const other of tree.querySelectorAll('li')) { other.ariaSelected = other === item; other.tabIndex = other === item ? 0 : -1; } if (focus) item.focus(); };
const set = (item, open) => item.setAttribute('aria-expanded', open);
tree.addEventListener('click', event => { const item = event.target.closest('span')?.parentElement; if (item) { if (item.ariaExpanded) set(item, item.ariaExpanded !== 'true'); pick(item); } });
tree.addEventListener('keydown', event => {
  const item = document.activeElement, list = all(), at = list.indexOf(item), { key } = event;
  if (at < 0) return;
  let next = { ArrowDown: list[at + 1], ArrowUp: list[at - 1], Home: list[0], End: list.at(-1) }[key];
  if (key === 'ArrowRight' && item.ariaExpanded) item.ariaExpanded === 'true' ? next = list[at + 1] : set(item, true);
  else if (key === 'ArrowLeft') item.ariaExpanded === 'true' ? set(item, false) : next = item.parentElement.closest('li');
  else if (key === 'Enter' || key === ' ') item.click();
  else if (key.length === 1) next = [...list.slice(at + 1), ...list].find(other => nameOf(other).toLowerCase().startsWith(key.toLowerCase()));
  else if (!next) return;
  event.preventDefault();
  if (next) pick(next);
});
pick([...tree.querySelectorAll('li')].find(item => nameOf(item) === 'Floor plan'), false);
</script>
```

## Skip link
The first Tab press jumps past the menu.
> Build the skip link for a council website with 40 links in its header.
- It's hidden until it gets focus, then it's impossible to miss.
- It's the first thing on the page.
- Using it moves focus to the content, not only the view.
- It says where it goes.
Avoid: hiding it with display none, showing it faintly, sending people to an element that can't take focus.
Done: Tab, then Enter, then Tab again lands on the first link in the content.
Also: skip to content, skip nav
```html
<style>
/*btn*/
.u-skip-page { position: relative; width: min(19rem, 100%); overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-skip { position: absolute; left: 8px; right: 8px; top: 8px; z-index: 1; padding: 14px; font-size: 1.125rem; font-weight: 700; text-align: center; color: var(--u-ground); background: var(--u-ink); border-radius: 4px; translate: 0 -200%; }
.u-skip:focus { translate: 0; outline-offset: -6px; outline-color: var(--u-mark); }
.u-skip-page header { display: flex; gap: 14px; padding: 14px 16px; border-bottom: 1px solid var(--u-line); }
.u-skip-page header a { padding: 4px 0; color: inherit; }
.u-skip-page main { padding: 16px; outline-offset: -5px; }
.u-skip-page h3 { margin: 0 0 10px; font-size: 1.25rem; line-height: 1.2; }
.u-skip-page main:focus { outline: 3px solid var(--u-accent); }
</style>
<div class="u-skip-page">
  <a class="u-skip" href="#content">Skip to the content</a>
  <header><a href="/bins">Bins</a><a href="/parking">Parking</a><a href="/schools">Schools</a><a href="/all">37 more</a></header>
  <main id="content" tabindex="-1"><h3>Report a pothole</h3><button type="button" class="u-btn">Show me the skip link</button></main>
</div>
<script>
const skip = document.querySelector('.u-skip'), content = document.getElementById('content');
skip.addEventListener('click', event => { event.preventDefault(); content.focus(); });
document.querySelector('.u-skip-page button').addEventListener('click', () => skip.focus());
</script>
```

## Page header
What this is, how it stands, and what you can do about it.
> Build the top of a page for one job in a joinery workshop.
- The title is the thing's own name, with its state next to it.
- One line gives the facts people check most.
- One main action. The others sit in a menu when there's no room.
- The way back is above the title.
Avoid: a title that repeats the menu, a row of five equal buttons, a banner picture.
Done: on a phone the main action is still visible without opening anything.
Also: page title, back button
Stage: wide 260
```html
<style>
/*btn*/
/*menu*/
.u-page-head { display: grid; grid-template-columns: 1fr auto; gap: 6px 24px; align-items: end; width: 100%; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-page-head > a { grid-column: 1 / -1; justify-self: start; padding: 4px 0; color: inherit; text-underline-offset: 4px; }
.u-page-head h2 { margin: 0; font-size: clamp(1.875rem, 5vw, 2.75rem); line-height: 1.05; font-weight: 800; letter-spacing: -.04em; text-wrap: balance; }
.u-page-head p { grid-column: 1; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 10px; margin: 6px 0 0; }
.u-page-head p b { padding: 3px 8px; color: var(--u-on-accent); background: var(--u-accent); border-radius: 4px; }
.u-page-head > div { display: flex; gap: 8px; grid-column: 2; grid-row: 2 / span 2; }
@media (max-width: 640px) { .u-page-head { grid-template-columns: 1fr; } .u-page-head > div { grid-column: 1; grid-row: auto; margin-top: 14px; } .u-page-head .main { flex: 1; } .u-page-head .wide { display: none; } }
</style>
<header class="u-page-head">
  <a href="/jobs">All jobs</a>
  <h2>Oak stairs for 14 Quay Street</h2>
  <p><b>Fitting Thursday</b> Quoted at £4,850. Half paid.</p>
  <div><button type="button" class="u-btn wide">Send the invoice</button><button type="button" class="u-btn" popovertarget="rest" aria-haspopup="menu">More</button><button type="button" class="u-btn main">Message Anya</button>
    <div class="u-menu" id="rest" popover role="menu"><button type="button" role="menuitem">Change the date</button><button type="button" role="menuitem">Print the drawing</button><hr><button type="button" role="menuitem">Cancel this job</button></div></div>
</header>
<script>
/*menukeys-js*/
menuKeys(document.getElementById('rest'));
</script>
```

## Footer
The last useful thing on the page.
> Build the footer for a pottery studio's website.
- The address, the opening hours and how to get in touch come first.
- Links are grouped under plain headings.
- The small print is last and still big enough to read.
- It looks like part of the site, not a list of everything.
Avoid: five columns of links nobody asked for, a row of grey social icons, a newsletter form in every corner.
Done: someone standing in the street can find the door and the phone number.
Also: site footer
Stage: wide 400
```html
<style>
.u-foot { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 32px 40px; box-sizing: border-box; width: 100%; padding: 36px; font: 1.0625rem/1.5 var(--u-font); color: #fff; background: #17191c; border-radius: var(--u-r-panel); }
.u-foot address { font-style: normal; }
.u-foot strong { display: block; margin-bottom: 14px; font-size: clamp(2rem, 6vw, 3.25rem); line-height: .95; font-weight: 850; letter-spacing: -.05em; word-spacing: .08em; }
.u-foot h3 { margin: 0 0 8px; font-size: 1.0625rem; color: var(--u-mark); }
.u-foot a { color: inherit; text-underline-offset: 4px; }
.u-foot ul { margin: 0; padding: 0; list-style: none; }
.u-foot li a { display: inline-block; padding: 4px 0; }
.u-foot p { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 4px 24px; margin: 0; padding-top: 18px; font-size: 1rem; border-top: 1px solid #ffffff59; }
@media (max-width: 640px) { .u-foot { grid-template-columns: 1fr 1fr; padding: 24px 20px; } .u-foot address { grid-column: 1 / -1; } }
</style>
<footer class="u-foot">
  <address><strong>Kiln &amp; Kettle</strong>3 Tanner’s Yard, behind the bakery<br>Tuesday to Sunday, 10 to 6<br><a href="tel:+441632960118">01632 960118</a></address>
  <nav aria-labelledby="f1"><h3 id="f1">Make</h3><ul><li><a href="/classes">Classes</a></li><li><a href="/open">Open studio</a></li><li><a href="/firing">Firing</a></li></ul></nav>
  <nav aria-labelledby="f2"><h3 id="f2">Buy</h3><ul><li><a href="/shop">Shop</a></li><li><a href="/orders">Orders</a></li><li><a href="/vouchers">Vouchers</a></li></ul></nav>
  <p><span>Kiln &amp; Kettle Ltd, company 0482 6619</span><a href="/privacy">Privacy</a></p>
</footer>
```

## Dock
The few things you always reach for.
> Build a dock of six tools for a drawing app.
- Tools lift a little under the pointer and show their name.
- The one in use is pressed in, not just coloured.
- Number keys choose a tool.
- It can sit on any edge and never covers the work.
Avoid: tiles that swell and push the others away, frosted glass, unnamed icons.
Done: pressing 3 picks the third tool, and a screen reader says which one is on.
Also: app launcher, taskbar
Stage: half 240
```html
<style>
/*btn*/
.u-dock { display: flex; gap: 4px; padding: 8px; background: var(--u-ink); border-radius: 14px; }
.u-dock button { position: relative; display: grid; place-items: center; width: 52px; height: 56px; padding: 0 0 5px; color: var(--u-ink); background: var(--c); border: 0; border-radius: 8px; box-shadow: inset 0 -5px color-mix(in srgb, var(--c), #000 28%); cursor: pointer; transition: translate .15s; }
.u-dock button:hover { translate: 0 -6px; }
.u-dock button[aria-pressed="true"] { padding: 5px 0 0; background: #fff; box-shadow: inset 0 5px #c9cdd3; translate: 0; }
.u-dock button:focus-visible { outline-color: #fff; outline-offset: -5px; z-index: 1; }
.u-dock svg { width: 26px; height: 26px; }
.u-dock span { position: absolute; bottom: calc(100% + 14px); padding: 6px 10px; font: 600 1rem/1.2 var(--u-font); white-space: nowrap; color: #fff; background: var(--u-ink); border-radius: 4px; opacity: 0; pointer-events: none; }
.u-dock button:is(:hover, :focus-visible) span { opacity: 1; }
@media (max-width: 400px) { .u-dock button { width: 44px; } }
</style>
<div class="u-dock" role="toolbar" aria-label="Tools"></div>
<script>
const tools = [['Move', '#8ecbf5', 'M6 4l12 8-5 1.5L10.5 19z'], ['Pencil', '#f8b62b', 'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3'], ['Fill', '#f78fb3', 'M5 12l7-7 7 7-7 7zM5 12h14M20 15v3'], ['Shapes', '#c8dc4b', 'M4 12h9v8H4zM15 13a4.5 4.5 0 1 0-4.5-4.5'], ['Text', '#ff9d7d', 'M6 6h12M12 6v13M9 19h6'], ['Rubber', '#fff', 'M4 15l9-9 6 6-7 7H8zM9 10l6 6']];
const dock = document.querySelector('.u-dock');
dock.innerHTML = tools.map(([name, colour, path], i) => `<button type="button" style="--c: ${colour}" aria-pressed="${i === 1}" aria-keyshortcuts="${i + 1}"><svg class="u-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg><span>${name} ${i + 1}</span></button>`).join('');
const pick = button => { for (const other of dock.children) other.ariaPressed = other === button; };
dock.addEventListener('click', event => { const button = event.target.closest('button'); if (button) pick(button); });
addEventListener('keydown', event => { if (!event.target.matches('input, textarea') && dock.children[event.key - 1]) pick(dock.children[event.key - 1]); });
</script>
```

## Alphabet index
Slide down the letters to jump through names.
> Build the letter strip for an address book of 200 people on a phone.
- Dragging along the strip jumps as you go, and a large letter shows where you are.
- Letters with nobody under them are faint and take you to the nearest one.
- The current letter follows normal scrolling too.
- Arrow keys work once the strip has focus.
Avoid: a strip so thin a thumb misses it, letters jumping by one row, using it for a list of 20.
Done: getting to S takes one slide, without lifting your thumb.
Also: index bar, contact list, a to z
Stage: 450
```html
<style>
.u-az { position: relative; display: grid; grid-template-columns: 1fr 34px; width: 17rem; height: 404px; overflow: hidden; font: 1rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-az > div { position: relative; overflow: auto; outline-offset: -4px; }
.u-az h3 { position: sticky; top: 0; margin: 0; padding: 4px 16px; font-size: 1.0625rem; color: var(--u-ink); background: var(--u-tint); }
.u-az p { margin: 0; padding: 10px 16px; }
.u-az p + p { border-top: 1px solid var(--u-line); }
.u-az ol { display: grid; margin: 0; padding: 4px 0; list-style: none; font-size: .875rem; line-height: 1; font-weight: 700; text-align: center; border-left: 1px solid var(--u-line); touch-action: none; cursor: pointer; outline-offset: -3px; user-select: none; }
.u-az li { display: grid; place-items: center; }
.u-az li.none { font-weight: 400; color: var(--u-muted); }
.u-az li.now { color: var(--u-on-accent); background: var(--u-accent); }
.u-az b { position: absolute; right: 48px; top: calc(50% - 36px); display: grid; place-items: center; width: 72px; height: 72px; font-size: 2.5rem; color: var(--u-on-accent); background: var(--u-accent); border-radius: var(--u-r-panel); opacity: 0; pointer-events: none; }
.u-az.held b { opacity: 1; }
</style>
<div class="u-az"><div tabindex="0" aria-label="People" role="region"></div><ol tabindex="0" role="slider" aria-label="Jump to a letter" aria-orientation="vertical" aria-valuemin="1" aria-valuemax="26"></ol><b aria-hidden="true"></b></div>
<script>
/*drag-js*/
const root = document.querySelector('.u-az'), [list, strip, big] = root.children, letters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const people = 'Aino,Amara,Anders,Beatriz,Bram,Chidi,Clare,Dalia,Elif,Emre,Farah,Goran,Hana,Hugo,Inês,Jonas,Kemi,Lena,Luca,Maeve,Mateus,Noor,Olu,Pavel,Priya,Rosa,Rowan,Saoirse,Sefa,Sven,Tariq,Tove,Uma,Vera,Wen,Yara,Zoë'.split(','), used = letters.filter(letter => people.some(name => name[0] === letter));
list.innerHTML = used.map(letter => `<section data-letter="${letter}"><h3>${letter}</h3>${people.filter(name => name[0] === letter).map(name => `<p>${name}</p>`).join('')}</section>`).join('');
strip.innerHTML = letters.map(letter => `<li class="${used.includes(letter) ? '' : 'none'}">${letter}</li>`).join('');
const mark = letter => { [...strip.children].forEach(item => item.classList.toggle('now', item.textContent === letter)); strip.setAttribute('aria-valuenow', letters.indexOf(letter) + 1); strip.setAttribute('aria-valuetext', letter); big.textContent = letter; };
const jump = at => { const letter = used.findLast(other => other <= letters[at]) ?? used[0]; list.scrollTop = list.querySelector(`[data-letter=${letter}]`).offsetTop; mark(letter); };
const slide = event => { const { top, height } = strip.getBoundingClientRect(); jump(Math.min(25, Math.max(0, Math.floor((event.clientY - top) / height * 26)))); };
drag(strip, slide, event => { root.classList.add('held'); slide(event); }, () => root.classList.remove('held'));
strip.addEventListener('keydown', event => { const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]; if (step) { event.preventDefault(); const at = used.indexOf(big.textContent) + step; if (used[at]) jump(letters.indexOf(used[at])); } });
list.addEventListener('scroll', () => { if (!root.classList.contains('held')) mark([...list.children].findLast(part => part.offsetTop <= list.scrollTop + 4).dataset.letter); }, { passive: true });
mark('A');
</script>
```

## Column browser
Each choice opens the next column, and the path stays in view.
> Build the way to find a part for a coffee machine: maker, model, then part.
- Picking a row fills the column to its right. The path stays marked.
- Left and Right move between columns, Up and Down within one.
- Rows that lead somewhere look different from rows that are an end.
- On a phone the newest column slides into view.
Avoid: more than four levels on screen, columns that change width, losing the path when you go back.
Done: comparing two models takes one click, not three steps back.
Also: miller columns, column view
Stage: half 400
```html
<style>
.u-cols { display: grid; grid-template-columns: repeat(3, minmax(10rem, 1fr)); width: min(33rem, 100%); height: 310px; overflow-x: auto; scroll-snap-type: x proximity; font: 1rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-cols ul { margin: 0; padding: 6px; overflow-y: auto; list-style: none; scroll-snap-align: end; }
.u-cols ul + * { border-left: 1px solid var(--u-ink); }
.u-cols button { display: flex; align-items: center; justify-content: space-between; box-sizing: border-box; width: 100%; min-height: 40px; padding: 0 10px; font: inherit; text-align: left; color: inherit; background: none; border: 0; border-radius: 4px; cursor: pointer; }
.u-cols button:hover { background: var(--u-panel); }
.u-cols button.more::after { content: ""; width: 7px; height: 7px; border: solid currentColor; border-width: 1.8px 1.8px 0 0; rotate: 45deg; }
.u-cols button[aria-current] { font-weight: 650; background: var(--u-tint); }
.u-cols ul.here button[aria-current] { color: var(--u-on-accent); background: var(--u-accent); }
.u-cols div { padding: 16px; scroll-snap-align: end; text-wrap: pretty; }
@media (max-width: 500px) { .u-cols { grid-template-columns: repeat(3, 50%); } }
.u-cols div b { display: block; margin-bottom: 4px; font-size: 1.75rem; line-height: 1.1; letter-spacing: -.03em; }
</style>
<div class="u-cols" role="group" aria-label="Find a part"></div>
<script>
const parts = { Rancilio: { 'Silvia': { 'Group seal': '£6.40', 'Steam wand': '£38', 'Water tank': '£22' }, 'Silvia Pro': { 'Group seal': '£7.10', 'Drip tray': '£19' } }, Gaggia: { Classic: { 'Shower plate': '£4.20', 'Steam wand': '£24', Pump: '£31', 'Group seal': '£5' }, Baby: { 'Group seal': '£5', Boiler: '£58' } }, Lelit: { Anna: { 'Group seal': '£6', 'Pressure gauge': '£27' } } };
const root = document.querySelector('.u-cols');
let path = ['Gaggia', 'Classic', 'Steam wand'];
const draw = (focus = -1) => {
  let level = parts;
  const levels = [];
  for (let i = 0; i < 3; i++) { levels.push(level); level = level?.[path[i]]; if (!level) break; }
  const cols = path.length === 3 ? levels.slice(1) : levels, skip = levels.length - cols.length; // keep three columns in view
  root.innerHTML = cols.map((items, i) => `<ul data-depth="${i + skip}" class="${i + skip === path.length - 1 ? 'here' : ''}">${Object.entries(items).map(([name, kids]) => `<li><button type="button" class="${typeof kids === 'string' ? '' : 'more'}" ${path[i + skip] === name ? 'aria-current="true"' : ''}>${name}</button></li>`).join('')}</ul>`).join('') + (typeof level === 'string' ? `<div role="status"><b>${level}</b>${path[2]} for the ${path[0]} ${path[1]}. In stock, sent today.</div>` : '');
  root.scrollLeft = root.scrollWidth;
  if (focus >= 0) (root.querySelector(`[data-depth="${focus}"] [aria-current]`) ?? root.querySelector(`[data-depth="${focus}"] button`))?.focus();
};
const pick = (depth, name, focus = depth) => { path = [...path.slice(0, depth), name]; draw(focus); };
root.addEventListener('click', event => { const button = event.target.closest('button'); if (button) pick(+button.closest('ul').dataset.depth, button.textContent); });
root.addEventListener('keydown', event => {
  const button = document.activeElement, column = button.closest('ul');
  if (!column) return;
  const depth = +column.dataset.depth, rows = [...column.querySelectorAll('button')], next = rows[rows.indexOf(button) + ({ ArrowDown: 1, ArrowUp: -1 }[event.key] ?? NaN)];
  if (next) pick(depth, next.textContent);
  else if (event.key === 'ArrowRight' && button.matches('.more')) { const inside = path.slice(0, depth + 1).reduce((level, name) => level[name], parts); pick(depth + 1, Object.keys(inside)[0]); }
  else if (event.key === 'ArrowLeft' && depth) { path = path.slice(0, depth); draw(depth - 1); }
  else return;
  event.preventDefault();
});
draw();
</script>
```

## Reading progress
How much is left, in minutes.
> Build the reading bar for a long article.
- The bar fills as you read the article, not the comments or the footer.
- The words beside it say how many minutes are left.
- It's quiet: one thin line, no movement of its own.
- Screen readers aren't told about every change.
Avoid: a circle that follows the reader around, "You're 43% done!", showing it on a page of three paragraphs.
Done: at the last sentence it's full, even if there's a long footer below.
Also: scroll progress, scroll indicator
Stage: 380
```html
<style>
.u-read { width: 18.5rem; max-width: 100%; height: 330px; overflow: auto; font: 1.0625rem/1.55 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); outline-offset: -4px; }
.u-read header { position: sticky; top: 0; display: flex; justify-content: space-between; padding: 12px 18px; font-size: 1rem; line-height: 1.2; background: var(--u-ground); border-bottom: 1px solid var(--u-ink); }
.u-read header::after { content: ""; position: absolute; left: 0; bottom: -6px; width: 100%; height: 5px; background: var(--u-accent); transform-origin: 0; scale: var(--read, 0) 1; }
.u-read article { padding: 14px 18px 4px; }
.u-read h3 { margin: 0 0 8px; font-size: 1.625rem; line-height: 1.1; letter-spacing: -.03em; }
.u-read p { margin: 0 0 12px; }
.u-read footer { padding: 18px; color: var(--u-muted); border-top: 1px solid var(--u-line); }
</style>
<div class="u-read" tabindex="0" role="region" aria-label="Article">
  <header><b>Field notes</b><span></span></header>
  <article><h3>The last night boat to Harwich</h3><p>There were eleven of us in the bar when it left, and the barman counted twice.</p><p>He had worked this crossing since 1988. He knew which windows leaked and which of the regulars would sleep in their cars.</p><p>By two in the morning the sea was flat, and the only sound was the ice machine.</p><p>A lorry driver from Gdańsk taught us a card game whose rules changed whenever he was losing.</p><p>Nobody made a speech. At six we could see the cranes, and someone said, “Well, that’s that then.”</p></article>
  <footer>Photographs by Mirela Dragan. First printed in the winter issue. Letters to the usual address.</footer>
</div>
<script>
const root = document.querySelector('.u-read'), article = root.querySelector('article'), left = root.querySelector('span'), minutes = 6;
const show = () => {
  const read = Math.min(1, Math.max(0, root.scrollTop / Math.max(1, article.offsetTop + article.offsetHeight - root.offsetTop - root.clientHeight))), rest = Math.ceil(minutes * (1 - read));
  root.style.setProperty('--read', read); left.textContent = rest ? `${rest} min left` : 'The end';
};
root.addEventListener('scroll', show, { passive: true });
root.scrollTop = 120; show();
</script>
```

## Previous and next
What came before, and what's coming, by name.
> Build the foot of a chapter in a story that's told one page at a time.
- Each one says what it's called. "Next" on its own isn't worth pressing.
- The next one's bigger and has a picture, because that's where nearly everybody's going.
- The left and right arrow keys turn the page.
- At the end it doesn't just stop. It offers the beginning.
Avoid: two small arrows the same size, a title cut off halfway, turning the page by accident.
Done: eight chapters, and now it's one in the morning.
Also: pager, sequential navigation, article navigation, chapter, page turn
Stage: half 460
```html
<style>
/*kit*/
.u-prev-next { --w: 33rem; } .u-prev-next .page { min-height: 86px; } .u-prev-next .page p { margin-top: 8px; } .u-prev-next h3 { font-size: 2rem; } .u-prev-next nav { display: grid; grid-template-columns: 2fr 3fr; gap: 10px; } .u-prev-next a { display: grid; align-content: end; min-height: 132px; padding: 12px 14px; color: #17191c; text-decoration: none; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; overflow: hidden; } .u-prev-next a:last-child { position: relative; background: #f8b62b; } .u-prev-next a img { position: absolute; right: 0; top: 0; width: 44%; height: 100%; object-fit: cover; border-left: 2px solid #17191c; } .u-prev-next a:last-child span, .u-prev-next a:last-child b { width: 54%; } .u-prev-next a b { font-size: 1.125rem; line-height: 1.12; font-weight: 850; letter-spacing: -.03em; } .u-prev-next a:last-child b { font-size: 1.375rem; } .u-prev-next a:hover b { text-decoration: underline; text-decoration-thickness: 2px; } .u-prev-next a:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 2px; } @media (max-width: 26rem) { .u-prev-next nav { grid-template-columns: 1fr; } .u-prev-next a { min-height: 0; } .u-prev-next a:last-child { order: -1; min-height: 124px; } .u-prev-next .page { min-height: 150px; } }
</style>
<section class="u-box u-prev-next"><div class="page" aria-live="polite"><h3></h3><p></p></div><nav aria-label="Chapters"></nav></section>
<script>
/*art-js*/
const story = [['The goat arrives', 'It came on the Tuesday bus. Nobody had bought it a ticket, and nobody liked to ask.', 1], ['Bill buys a gate', 'It was a good gate. It had a latch, and the latch had a reputation.', 9], ['The gate doesn’t help', 'By Friday it was in the bakery. It had been very neat about it.', 6], ['Ruth has an idea', 'It was the same idea she’d had about the geese, and look how that went.', 11], ['Snow', 'Forty centimetres of it. The goat stood on the wall and looked pleased.', 12]], root = document.querySelector('.u-prev-next'), nav = root.querySelector('nav'); let at = 1;
const link = (i, label) => `<a href="#${i + 1}" data-to="${i}"><span>${label}</span><b>${story[i][0]}</b></a>`, show = () => { const [title, text] = story[at], end = at === story.length - 1, to = end ? 0 : at + 1; root.querySelector('h3').textContent = `${at + 1}. ${title}`; root.querySelector('p').textContent = text; nav.innerHTML = (at ? link(at - 1, 'Before') : '<span></span>') + link(to, end ? 'That’s the lot. Start again' : 'Next').replace('</a>', `<img src="${art(story[to][2], 240, 180)}" alt=""></a>`); }, go = to => { at = Math.max(0, Math.min(story.length - 1, to)); show(); };
nav.addEventListener('click', event => { const a = event.target.closest('a'); if (!a) return; event.preventDefault(); const last = a === nav.lastElementChild; go(+a.dataset.to); (last ? nav.lastElementChild : nav.querySelector('a')).focus({ preventScroll: true }); }); addEventListener('keydown', event => { if (event.target.closest('input, textarea')) return; if (event.key === 'ArrowRight') go(at + 1); if (event.key === 'ArrowLeft') go(at - 1); }); show();
</script>
```

## Closable tabs
The things you've got open, and a way to shut them.
> Build the tabs along the top of a recipe editor, for a cook with six things on the go.
- Every one has a cross you can see. The Delete key does the same.
- Shut one and the next slides under your finger, so you can shut the lot without moving.
- One that isn't saved has a dot, and says so when you point at it.
- The last one you shut comes back, with everything you'd typed.
Avoid: a cross that only shows when you're on it, "Are you sure" every time, tabs squashed till you can't read them.
Done: the soup came back, with the note about the salt.
Also: browser tabs, editor tabs, document tabs, tab strip, dynamic tabs, open files
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-shut { --w: 34rem; } .u-shut .row { display: flex; align-items: end; } .u-shut .tabs { display: flex; flex: 0 1 auto; min-width: 0; padding-right: 2px; overflow-x: auto; scrollbar-width: none; } .u-shut .tab { display: flex; flex: none; width: 162px; align-items: center; margin-right: -2px; border: 2px solid #17191c; border-radius: 10px 10px 0 0; color: #17191c; background: #8ecbf5; } .u-shut .tab.on { position: relative; background: #fffaf0; border-bottom-color: #fffaf0; } .u-shut .tab button { height: 44px; padding: 0; font: 700 1rem/1 var(--u-font); color: inherit; background: none; border: 0; cursor: pointer; } .u-shut .tab [role="tab"] { flex: 1; min-width: 0; padding-left: 12px; overflow: hidden; text-align: left; text-overflow: ellipsis; white-space: nowrap; } .u-shut .tab .x { display: grid; flex: none; place-items: center; width: 38px; } .u-shut .tab svg { width: 14px; fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; } .u-shut .tab i { flex: none; margin-left: 6px; width: 10px; height: 10px; background: #f2542d; border-radius: 50%; } .u-shut button:focus-visible { outline: 3px solid var(--u-accent); outline-offset: -4px; } .u-shut .new { flex: none; width: 44px; height: 44px; font: 800 1.5rem/1 var(--u-font); color: inherit; background: none; border: 0; cursor: pointer; } .u-shut textarea { display: block; width: 100%; height: 180px; margin-top: -2px; padding: 16px; font: 1.0625rem/1.5 var(--u-font); color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 0 0 10px 10px; resize: none; } .u-shut textarea:focus-visible { outline: 3px solid var(--u-accent); } .u-shut .foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 56px; padding-top: 10px; }
</style>
<section class="u-box u-shut"><div class="row"><div class="tabs" role="tablist" aria-label="Open recipes"></div><button type="button" class="new" aria-label="New recipe">+</button></div><textarea role="tabpanel" aria-label="The recipe"></textarea><div class="foot"><span role="status"></span><button type="button" class="u-btn"></button></div></section>
<script>
const open = [['Pies', '400 g flour, 200 g cold butter, one egg. Don’t handle it more than you’ve got to.', false], ['Soup for 40', 'Six kilos of leeks. Go easy on the salt, the ham’s salty already.', true], ['Chutney', 'Leave it eight weeks. Hide it from Bill.', false]], shut = [], root = document.querySelector('.u-shut'), tabs = root.querySelector('.tabs'), text = root.querySelector('textarea'), [say, back] = root.querySelector('.foot').children; let at = 1;
const show = (note = '') => { tabs.innerHTML = open.map(([name, , loose], i) => `<span class="tab ${i === at ? 'on' : ''}" role="presentation"><button type="button" role="tab" aria-selected="${i === at}" tabindex="${i === at ? 0 : -1}" ${loose ? 'title="Not saved yet"' : ''}>${name}</button>${loose ? '<i></i>' : ''}<button type="button" class="x" tabindex="-1" aria-label="Shut ${name}"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg></button></span>`).join(''); const now = open[at]; text.value = now?.[1] ?? ''; text.disabled = !now; text.placeholder = now ? 'What goes in it?' : 'Nothing’s open. Have a sit down.'; const last = shut.at(-1); say.textContent = note || (now?.[2] ? 'Not saved yet' : now ? 'Saved' : ''); back.textContent = last && note ? 'Open it again' : 'Save it'; back.hidden = !(last && note) && !now?.[2]; tabs.scrollLeft = (tabs.children[at]?.offsetLeft ?? 0) - tabs.offsetLeft - 70; };
const close = i => { const [gone] = open.splice(i, 1); shut.push([gone, i]); if (i < at || at === open.length) at = Math.max(0, at - 1); show(`You’ve shut ${gone[0]}.`); };
tabs.addEventListener('click', event => { const tab = event.target.closest('.tab'); if (!tab) return; const i = [...tabs.children].indexOf(tab); if (event.target.closest('.x')) close(i); else { at = i; show(); tabs.children[at].firstChild.focus({ preventScroll: true }); } }); tabs.addEventListener('keydown', event => { const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key]; if (by) at = (at + by + open.length) % open.length; else if (event.key === 'Delete' || event.key === 'Backspace') close(at); else return; event.preventDefault(); if (by) show(); tabs.children[at]?.firstChild.focus({ preventScroll: true }); });
text.addEventListener('input', () => { open[at][1] = text.value; if (!open[at][2]) { open[at][2] = true; show(); } }); back.addEventListener('click', () => { if (back.textContent === 'Save it') open[at][2] = false; else { const [it, i] = shut.pop(); at = Math.min(i, open.length); open.splice(at, 0, it); } show(); }); root.querySelector('.new').addEventListener('click', () => { open.push([`Recipe ${open.length + shut.length + 1}`, '', false]); at = open.length - 1; show(); text.focus({ preventScroll: true }); }); show();
</script>
```

## Crumb menus
The way back up, and what's next door.
> Build the path across the top of a village archive, for somebody looking for one carnival out of nine.
- Each step goes back to that level. The chevron after it opens what else is there.
- So going sideways is one press. You don't go up and come down again.
- The one you're in is marked in its menu.
- Typing a letter in the menu goes to it.
Avoid: menus that open when you pass over them, a path you can't press, hiding half of it behind dots.
Done: from 1974 to 1983 in one go.
Also: breadcrumb dropdown, path bar, address bar, sibling menu, location bar
Stage: half 460
Show: #beside
```html
<style>
/*kit*/
/*btn*/
/*menu*/
.u-crumb-menus { --w: 32rem; } .u-crumb-menus ol { display: flex; flex-wrap: wrap; gap: 6px 4px; padding-bottom: 14px; border-bottom: 1px solid; } .u-crumb-menus ol li { display: flex; } .u-crumb-menus ol button { min-height: 44px; padding: 0 10px; font: 700 1rem/1 var(--u-font); color: inherit; background: none; border: 0; border-radius: 6px; cursor: pointer; } .u-crumb-menus ol .go:hover { text-decoration: underline; } .u-crumb-menus ol li:last-child .go { font-weight: 850; } .u-crumb-menus ol .more { display: grid; place-items: center; width: 34px; padding: 0; border: 1px solid var(--u-ink); background: var(--u-ground); } .u-crumb-menus ol .more svg { width: 16px; fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; } .u-crumb-menus ol button:focus-visible { outline: 3px solid var(--u-accent); } .u-crumb-menus .in { min-height: 262px; padding-top: 16px; } .u-crumb-menus .in img { display: block; width: 100%; height: 176px; object-fit: cover; border: 2px solid #17191c; border-radius: 10px; } .u-crumb-menus .in h3 { margin-bottom: 12px; } .u-crumb-menus .in .u-btn { margin: 0 6px 6px 0; }
</style>
<section class="u-box u-crumb-menus"><nav aria-label="Where you are"><ol></ol></nav><div class="in"></div><div class="u-menu" id="beside" popover role="menu"></div></section>
<script>
/*menukeys-js*/
/*art-js*/
const archive = { Photos: { '1960s': { 'The flood': 41, 'The new bus': 8 }, '1970s': { 'Carnival, 1974': 63, 'The hot summer': 27, 'School trip': 19 }, '1980s': { 'Carnival, 1983': 88, 'Snowed in': 34 } }, Maps: { 'Before the road': { 'Tithe map': 1, 'Bill’s grandad’s map': 1 }, 'After the road': { 'Road plans': 12 } }, Letters: { 'About the goat': { 'From the council': 6, 'To the council': 31 } } }, root = document.querySelector('.u-crumb-menus'), line = root.querySelector('ol'), inside = root.querySelector('.in'), menu = root.querySelector('.u-menu'); let path = ['Photos', '1970s', 'Carnival, 1974'], level = 0;
const under = n => path.slice(0, n).reduce((a, k) => a[k], archive), first = (list, n) => { while (typeof list === 'object' && n--) { const k = Object.keys(list)[0]; path.push(k); list = list[k]; } }; menuKeys(menu);
const show = () => { line.innerHTML = path.map((name, i) => `<li><button type="button" class="go" value="${i}" ${i === path.length - 1 ? 'aria-current="page"' : ''}>${name}</button><button type="button" class="more" value="${i}" popovertarget="beside" aria-haspopup="menu" aria-label="What’s beside ${name}"><svg viewBox="0 0 24 24"><path d="m5 9 7 7 7-7"/></svg></button></li>`).join(''); const now = under(path.length), name = path.at(-1); inside.innerHTML = typeof now === 'number' ? `<h3>${name}</h3><img src="${art(name.length % 12 + 2, 520, 176)}" alt=""><p style="padding-top: 8px">${now > 1 ? `${now} of them, in a shoebox.` : 'Only the one. Mind the corners.'}</p>` : `<h3>${name}</h3>${Object.keys(now).map(k => `<button type="button" class="u-btn" value="${k}">${k}</button>`).join('')}`; };
const fill = n => { level = n; menu.innerHTML = Object.keys(under(level)).map(k => `<button type="button" role="menuitemradio" aria-checked="${k === path[level]}" value="${k}">${k}${k === path[level] ? '<small>You’re here</small>' : ''}</button>`).join(''); };
line.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.className === 'go') { path.length = +b.value + 1; show(); } else fill(+b.value); });
menu.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const deep = path.length; path.length = level; path.push(b.value); first(under(path.length), deep - level - 1); menu.hidePopover(); show(); line.querySelectorAll('.more')[level].focus({ preventScroll: true }); }); inside.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { path.push(b.value); show(); } }); show(); fill(0);
</script>
```
