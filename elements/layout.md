---
title: Layout
order: 13
group: The basics
intro: How things sit next to each other. Start with one column and an even gap, then add a second when there's something worth putting beside the first.
ink: lime
cover: bento-grid 800
---

## Bento grid
Blocks of different sizes, sized by how much each one matters.
> Build the front page of a campsite as one grid of blocks.
- The biggest block is the reason to come. The smallest is a detail.
- Every block holds something different: a picture, a price list, a number, a calendar.
- The gaps are even and the outer edges line up.
- On a phone it's two columns, in the same order.
Avoid: six equal cards with an icon, a heading and two lines each, blocks that are there to fill a hole, glowing edges.
Done: take out any block and a camper would miss it.
Also: bento, feature tiles
Stage: wide 560
```html
<style>
.u-bento { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 158px; gap: 10px; width: 100%; font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-bento > * { position: relative; box-sizing: border-box; padding: 18px 20px; overflow: hidden; background: var(--u-ground); border-radius: var(--u-r-panel); }
.u-bento h2 { margin: 0; font-size: clamp(2.25rem, 5vw, 3.75rem); line-height: .9; font-weight: 850; letter-spacing: -.06em; color: #fff; }
.u-bento .hero { grid-area: span 2 / span 2; color: #fff; background: #122466; }
.u-bento .hero p { margin: 10px 0 0; }
.u-bento .hero > :is(h2, p) { position: relative; }
.u-bento .hero svg { position: absolute; inset: auto 0 0; width: 100%; }
.u-bento b { display: block; font-size: 5rem; line-height: .8; font-weight: 850; letter-spacing: -.07em; }
.u-bento .count { color: #17191c; background: var(--u-mark); text-wrap: balance; }
.u-bento .count b { margin: 4px 0 14px -.04em; }
.u-bento .price { grid-row: span 2; display: flex; flex-direction: column; }
.u-bento .price p { margin: auto 0 0; }
.u-bento dl { margin: 10px 0 0; }
.u-bento dl div { display: flex; justify-content: space-between; align-items: baseline; padding: 10px 0; border-top: 1px solid var(--u-ink); }
.u-bento dd { margin: 0; font-size: 1.5rem; font-weight: 800; letter-spacing: -.04em; }
.u-bento h3 { margin: 0; font-size: 1.1875rem; line-height: 1.15; letter-spacing: -.02em; }
.u-bento .dogs { color: #17191c; background: #f8b62b; }
.u-bento .dogs svg { position: absolute; right: 0; bottom: 0; width: 128px; }
.u-bento .open { grid-column: span 3; display: grid; align-content: space-between; }
.u-bento ol { display: grid; grid-template-columns: repeat(12, 1fr); gap: 4px; margin: 0; padding: 0; list-style: none; text-align: center; font-weight: 700; }
.u-bento li { padding: 14px 0; background: var(--u-panel); border-radius: 4px; }
.u-bento li.on { color: #17191c; background: var(--u-mark); }
.u-bento .book { display: grid; align-content: end; font-size: 1.75rem; line-height: 1; font-weight: 800; letter-spacing: -.045em; color: var(--u-ground); text-decoration: none; background: var(--u-ink); }
.u-bento .book:hover { color: #17191c; background: var(--u-mark); }
@media (max-width: 720px) { .u-bento { grid-template-columns: 1fr 1fr; grid-auto-rows: minmax(150px, auto); } .u-bento :is(.open, .book) { grid-column: span 2; } .u-bento li { padding: 9px 0; } .u-bento .hero { min-height: 270px; } .u-bento > * { padding: 14px 16px; } .u-bento .dogs svg { width: 104px; } }
</style>
<div class="u-bento">
  <section class="hero"><svg viewBox="0 0 400 210" aria-hidden="true"><circle cx="330" cy="40" r="20" fill="#fff3c4"/><path fill="#1c348f" d="M0 130 90 60l70 60 80-80 100 90 60-40v120H0z"/><path fill="#0a1540" d="M0 170q200-40 400 0v40H0z"/><path fill="#f8b62b" d="m118 186 72-92 72 92z"/><path fill="#f2542d" d="m190 94 72 92h-40z"/><path fill="#0a1540" d="m176 186 14-46 14 46z"/><path d="M190 94v-12" stroke="#f8b62b" stroke-width="4"/></svg><h2>Camp Skerry</h2><p>Grass to the edge of the sea</p></section>
  <section class="count"><b>42</b>pitches, and never more than that</section>
  <section class="price"><h3>A night</h3><dl><div><dt>Tent</dt><dd>£14</dd></div><div><dt>Van</dt><dd>£22</dd></div><div><dt>Extra person</dt><dd>£6</dd></div></dl><p>Arrive after 14:00, leave by 11:00</p></section>
  <section class="dogs"><h3>Dogs stay free</h3><svg viewBox="0 0 128 96" aria-hidden="true"><path fill="#17191c" d="M20 96V66q0-14 16-14h42l8-24q2-8 10-8l6-10 6 12 16 6q4 10-6 14l-10 2v52H98V74H40v22z"/><path d="M24 62Q8 58 10 40" stroke="#17191c" stroke-width="9" fill="none" stroke-linecap="round"/><path fill="#f2542d" d="m84 44 22 8-2 8-22-8z"/><circle cx="106" cy="26" r="2.5" fill="#fff"/></svg></section>
  <section class="open"><h3>Open from April to October</h3><ol aria-label="Months open"><li>J</li><li>F</li><li>M</li><li class="on">A</li><li class="on">M</li><li class="on">J</li><li class="on">J</li><li class="on">A</li><li class="on">S</li><li class="on">O</li><li>N</li><li>D</li></ol></section>
  <a class="book" href="/book">Book a pitch</a>
</div>
```

## Grid
Columns that everything on the page lines up with.
> Build a magazine page on twelve columns, with a way to see them.
- Text, pictures and notes all start on a column.
- One button shows the columns, so mistakes are easy to spot.
- Twelve columns become four on a phone.
- Text is never wider than about 65 letters.
Avoid: centring everything, three equal boxes, a grid that only some things follow.
Done: with the columns showing, nothing sits between them.
Also: columns, layout grid, twelve columns
Stage: wide 520
```html
<style>
/*btn*/
.u-page { position: relative; display: grid; grid-template-columns: repeat(12, 1fr); gap: 18px; width: 100%; box-sizing: border-box; padding: 26px; font: 1rem/1.55 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-page > * { position: relative; margin: 0; }
.u-page .cols { position: absolute; inset: 0 26px; display: grid; grid-template-columns: repeat(12, 1fr); gap: 18px; visibility: hidden; }
.u-page .cols i { background: var(--u-mark); opacity: .5; }
.u-page.seen .cols { visibility: visible; }
.u-page h2 { grid-column: 1 / span 9; font-size: clamp(2.5rem, 6.4vw, 4.75rem); line-height: .9; font-weight: 850; letter-spacing: -.065em; }
.u-page img { grid-column: 1 / span 5; width: 100%; height: 100%; min-height: 190px; object-fit: cover; border-radius: 4px; }
.u-page .text { grid-column: 6 / span 4; }
.u-page .note { grid-column: 10 / span 3; padding-top: 10px; font-weight: 600; border-top: 3px solid; align-self: start; }
@media (max-width: 720px) { .u-page { padding: 16px; gap: 14px; grid-template-columns: repeat(4, 1fr); } .u-page .cols { inset: 0 16px; gap: 14px; grid-template-columns: repeat(4, 1fr); } .u-page .cols i:nth-child(n + 5) { display: none; } .u-page > *, .u-page h2, .u-page img, .u-page .text { grid-column: 1 / -1; } .u-page .note { grid-column: 2 / -1; } .u-page img { min-height: 0; height: 150px; } }
</style>
<article class="u-page seen"><div class="cols" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><h2>The last bus to Orrin still runs empty</h2><img alt="A row of houses at dusk"><p class="text">It leaves at 23:10 with its lights on and nobody inside. The driver, who asked us not to print a name, has done it for nineteen years and says the quiet is the point of it.</p><p class="note">Six people used it in October. Four of them were asleep.</p></article>
<button type="button" class="u-btn" aria-pressed="true">Hide the columns</button>
<script>
/*art-js*/
document.querySelector('.u-page img').src = art(3, 600, 400);
document.querySelector('.u-btn').addEventListener('click', ({ target }) => { const seen = document.querySelector('.u-page').classList.toggle('seen'); target.ariaPressed = seen; target.textContent = seen ? 'Hide the columns' : 'Show the columns'; });
</script>
```

## Stack
Things under each other, with gaps that mean something.
> Build the details of a clock repairer, using only the space between lines.
- Things that belong together are close. Different things are far apart.
- There are two sizes of gap and no others.
- The parent sets the gaps, so removing an item leaves no hole.
- A button shows the gaps in colour.
Avoid: the same gap between everything, margins on each item, lines doing the work of space.
Done: blur your eyes and you still see three groups.
Also: flex, spacing, vstack, hstack
Stage: 420
```html
<style>
/*btn*/
.u-stack { display: flex; flex-direction: column; gap: var(--gap); }
.u-details { width: min(18rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-details h3 { margin: 0; font-size: 1.875rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; }
.u-details p { margin: 0; }
.u-details a { color: inherit; font-weight: 650; line-height: 1.5; text-underline-offset: 4px; }
.u-details.seen .u-stack > * + *, .u-details.seen > * + * { position: relative; }
.u-details.seen .u-stack > * + *::before, .u-details.seen > * + *::before { content: ""; position: absolute; left: 0; right: 0; bottom: 100%; height: 6px; background: var(--u-mark); }
.u-details.seen > * + *::before { height: 28px; }
</style>
<section class="u-stack u-details seen" style="--gap: 28px"><div class="u-stack" style="--gap: 6px"><h3>Osric Vane</h3><p>Clocks, mended slowly</p></div><div class="u-stack" style="--gap: 6px"><p>3 Tallow Street, first floor</p><p>Tuesday to Friday, 10:00 to 16:00</p><p>Ring twice, it’s loud in here</p></div><div class="u-stack" style="--gap: 6px"><a href="tel:+441632960155">01632 960155</a><a href="/letter">Write a letter instead</a></div></section>
<button type="button" class="u-btn" aria-pressed="true">Hide the gaps</button>
<script>
document.querySelector('.u-btn').addEventListener('click', ({ target }) => { const seen = document.querySelector('.u-details').classList.toggle('seen'); target.ariaPressed = seen; target.textContent = seen ? 'Hide the gaps' : 'Show the gaps'; });
</script>
```

## Split pane
Two sides and a line you can move.
> Build the screen where a translator works, with the original beside the new text.
- The line can be dragged, and moved with the arrow keys when it has focus.
- Double-clicking it goes back to the middle.
- Neither side can get too small to read.
- On a phone one goes above the other and the line lies flat.
Avoid: a one-pixel line that's hard to grab, losing the position on reload, scrolling both sides together without asking.
Done: you can hide most of one side and get it back without a mouse.
Also: splitter, resizable panels, resize handle
Stage: half 380
```html
<style>
.u-panes { --at: 50; display: grid; grid-template: 300px / calc(var(--at) * 1%) 25px 1fr; box-sizing: border-box; width: min(35rem, 100%); overflow: hidden; font: 1.125rem/1.55 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-panes > div { min-width: 0; min-height: 0; box-sizing: border-box; padding: 18px 20px; overflow: auto; }
.u-panes p { margin: 0 0 .6em; }
.u-panes h3 { margin: 0 0 12px; font-size: 1rem; line-height: 1.3; font-weight: 700; }
.u-panes > i { display: grid; place-items: center; background: var(--u-mark); border: solid var(--u-ink); border-width: 0 1px; cursor: col-resize; touch-action: none; outline-offset: -5px; }
.u-panes > i::before { content: ""; width: 3px; height: 30px; background: currentColor; box-shadow: 6px 0, -6px 0; }
@media (max-width: 520px) { .u-panes { grid-template: calc(var(--at) * 1%) 25px 1fr / 100%; height: 380px; } .u-panes > i { border-width: 1px 0; cursor: row-resize; } .u-panes > i::before { width: 30px; height: 3px; box-shadow: 0 6px, 0 -6px; } }
</style>
<div class="u-panes"><div tabindex="0" role="region" aria-label="French" lang="fr"><h3>Le portail</h3><p>Le portail a une bonne charnière. Au vent, il chante la seule note qu’il connaît.</p><p>On pourrait l’huiler. On ne l’a pas huilé.</p></div><i tabindex="0" role="separator" aria-label="Width of the French side" aria-valuemin="20" aria-valuemax="75"></i><div tabindex="0" role="region" aria-label="English"><h3>The gate</h3><p>The gate has one good hinge. In wind it sings the only note it knows.</p><p>We could oil it. We have not oiled it.</p></div></div>
<script>
/*drag-js*/
const root = document.querySelector('.u-panes'), line = root.querySelector('i');
const put = at => { at = Math.min(75, Math.max(20, at)); root.style.setProperty('--at', at); line.ariaValueNow = Math.round(at); try { sessionStorage.setItem('split', at); } catch {} };
const flat = () => line.offsetWidth > line.offsetHeight;
drag(line, event => { const box = root.getBoundingClientRect(); put(flat() ? (event.clientY - box.y - 12) / box.height * 100 : (event.clientX - box.x - 12) / box.width * 100); }, event => event.preventDefault());
line.addEventListener('dblclick', () => put(48));
line.addEventListener('keydown', event => { const step = { ArrowLeft: -4, ArrowUp: -4, ArrowRight: 4, ArrowDown: 4 }[event.key]; if (step) { event.preventDefault(); put(+line.ariaValueNow + step); } });
let at = 48; try { at = +sessionStorage.getItem('split') || at; } catch {}
put(at);
</script>
```

## Dock layout
Panels you can move to any side.
> Build the window of a poster editor, whose panels can be docked where you like.
- Dragging a panel by its title shows where it will land before you let go.
- With a title focused, the arrow keys send it left, right or down.
- The poster takes whatever space is left.
- The arrangement is remembered, and one button puts it back.
Avoid: panels that float over the work, tiny arrows for docking, layouts that can be broken for good.
Done: a left-handed person can put everything on the right in three moves.
Also: docking panels, dock manager
Stage: wide 500
```html
<style>
/*btn*/
.u-dock-layout { position: relative; display: grid; grid-template: "left main right" 1fr "below below below" auto / auto 1fr auto; box-sizing: border-box; width: 100%; height: 430px; overflow: hidden; font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-panel); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-dock-layout > div { display: flex; flex-direction: column; min-width: 0; background: var(--u-ground); }
.u-dock-layout .left { grid-area: left; } .u-dock-layout .right { grid-area: right; } .u-dock-layout .below { grid-area: below; flex-direction: row; }
.u-dock-layout :is(.left, .right) section { width: 188px; }
.u-dock-layout .left:not(:empty) { border-right: 1px solid; } .u-dock-layout .right:not(:empty) { border-left: 1px solid; } .u-dock-layout .below:not(:empty) { border-top: 1px solid; }
.u-dock-layout .below section { flex: 1; } .u-dock-layout .below section + section { border-left: 1px solid; }
.u-dock-layout h3 { color: #17191c; margin: 0; padding: 11px 16px; font-size: 1rem; line-height: 1.3; background: var(--u-mark); border-bottom: 1px solid; cursor: grab; touch-action: none; user-select: none; outline-offset: -4px; }
.u-dock-layout section > :last-child { margin: 0; padding: 14px 16px; }
.u-dock-layout main { grid-area: main; display: grid; place-items: center; padding: 20px; min-width: 0; min-height: 0; }
.u-dock-layout main svg { max-width: 100%; max-height: 100%; min-height: 0; }
.u-dock-layout .aim { position: absolute; z-index: 2; background: var(--u-mark); opacity: .75; border: 3px solid var(--u-ink); box-sizing: border-box; pointer-events: none; }
.u-dock-layout .held { opacity: .5; }
.u-dock-layout ul { list-style: none; } .u-dock-layout li { padding: 4px 0; }
.u-dock-layout .paints { display: flex; flex-wrap: wrap; gap: 6px; } .u-dock-layout .paints i { width: 30px; height: 30px; border: 1px solid; border-radius: 4px; box-sizing: border-box; }
@media (max-width: 640px) { .u-dock-layout { height: 560px; grid-template: "main" 1fr "left" auto "right" auto "below" auto / 1fr; } .u-dock-layout :is(.left, .right) section { width: auto; } .u-dock-layout > :is(.left, .right, .below):not(:empty) { border: solid; border-width: 1px 0 0; } .u-dock-layout > :is(.left, .right) section + section { border-top: 1px solid; } .u-dock-layout section > :last-child { padding: 9px 16px; } .u-dock-layout li { display: inline-block; margin-right: 14px; } }
</style>
<div class="u-dock-layout"><div class="left"></div><main><svg viewBox="0 0 200 270" width="230" role="img" aria-label="A poster that says Jumble sale"><path fill="#f2542d" d="M0 0h200v270H0z"/><circle cx="142" cy="176" r="70" fill="#f8b62b"/><path fill="#17191c" d="m40 250 34-96 34 96z"/><path fill="#fff" d="M20 214h72v36H20z"/><text x="16" y="66" font-family="var(--u-font)" font-weight="850" font-size="50" letter-spacing="-3" fill="#fff">Jumble</text><text x="16" y="108" font-family="var(--u-font)" font-weight="850" font-size="50" letter-spacing="-3" fill="#17191c">sale</text></svg></main><div class="right"></div><div class="below"></div></div>
<button type="button" class="u-btn">Put the panels back</button>
<script>
/*drag-js*/
const root = document.querySelector('.u-dock-layout'), start = { Layers: 'left', Paint: 'right', Size: 'right' }, inside = { Layers: '<ul><li>Lettering</li><li>Triangle</li><li>Sun</li><li>Background</li></ul>', Paint: '<p class="paints"><i style="background:#f2542d"></i><i style="background:#f8b62b"></i><i style="background:#17191c"></i><i style="background:#fff"></i></p>', Size: '<p>A3, upright</p>' };
const panels = Object.fromEntries(Object.entries(inside).map(([name, html]) => { const el = document.createElement('section'); el.innerHTML = `<h3 tabindex="0" title="Drag, or use the arrow keys">${name}</h3>${html}`; return [name, el]; }));
const put = (name, side) => { root.querySelector(`.${side}`).append(panels[name]); try { sessionStorage.setItem('dock', JSON.stringify(Object.fromEntries(Object.entries(panels).map(([key, el]) => [key, el.parentElement?.className ?? start[key]])))); } catch {} };
const back = sides => { for (const name in start) put(name, sides[name] ?? start[name]); };
const spots = { left: [0, 0, 28, 100], right: [72, 0, 28, 100], below: [0, 66, 100, 34] };
let aim, side;
for (const [name, el] of Object.entries(panels)) drag(el.querySelector('h3'), event => {
  const box = root.getBoundingClientRect(), x = (event.clientX - box.x) / box.width, y = (event.clientY - box.y) / box.height;
  side = y > .7 ? 'below' : x < .3 ? 'left' : x > .7 ? 'right' : side;
  if (!aim) { aim = document.createElement('div'); aim.className = 'aim'; root.append(aim); el.classList.add('held'); }
  const [left, top, width, height] = spots[side]; aim.style.cssText = `left:${left}%;top:${top}%;width:${width}%;height:${height}%`;
}, () => { side = el.parentElement.className; }, () => { if (!aim) return; aim.remove(); aim = null; el.classList.remove('held'); put(name, side); });
for (const [name, el] of Object.entries(panels)) el.addEventListener('keydown', event => { const to = { ArrowLeft: 'left', ArrowRight: 'right', ArrowDown: 'below' }[event.key]; if (to) { event.preventDefault(); put(name, to); el.querySelector('h3').focus(); } });
document.querySelector('.u-btn').addEventListener('click', () => back(start));
let saved = {}; try { saved = JSON.parse(sessionStorage.getItem('dock')) ?? {}; } catch {}
back(saved);
</script>
```

## Dashboard grid
Blocks of information that people arrange for themselves.
> Build the front screen of a greenhouse, whose blocks can be moved and widened.
- Drag a block by its name and the others make room.
- With a name focused, Left and Right move it, and W makes it wider or narrower.
- Each block answers one question and says when it was last true.
- The arrangement is kept for this person.
Avoid: nine small charts, blocks that need scrolling inside, an "edit mode" that hides everything.
Done: the first block answers the question you opened it with.
Also: draggable widgets, grid layout
Stage: wide 460
```html
<style>
.u-dash { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 172px; grid-auto-flow: dense; gap: 10px; width: 100%; margin: 0; padding: 0; list-style: none; font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-dash li { display: flex; flex-direction: column; box-sizing: border-box; min-width: 0; padding: 4px 18px 16px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-dash li.wide { grid-column: span 2; }
.u-dash li.hot { color: #17191c; background: var(--u-mark); }
.u-dash li.held { opacity: .45; }
.u-dash button { min-height: 40px; margin: 0 -6px; padding: 0 6px; font: 650 1rem/1.2 var(--u-font); color: inherit; text-align: left; background: none; border: 0; border-radius: 4px; cursor: grab; touch-action: none; }
.u-dash b { display: block; margin-top: auto; font-size: 3.5rem; line-height: .9; font-weight: 850; letter-spacing: -.065em; }
.u-dash p { margin: 6px 0 0; }
.u-dash meter { display: block; appearance: none; width: 100%; height: 18px; margin-top: 8px; background: var(--u-panel); border: 1px solid var(--u-ink); border-radius: 4px; overflow: hidden; }
.u-dash meter::-webkit-meter-inner-element, .u-dash meter::-webkit-meter-bar { height: 100%; background: none; border: 0; }
.u-dash meter::-webkit-meter-optimum-value { background: var(--u-accent); }
.u-dash meter::-moz-meter-bar { background: var(--u-accent); }
@media (max-width: 760px) { .u-dash { grid-template-columns: 1fr 1fr; grid-auto-rows: 150px; } .u-dash li { padding: 2px 14px 14px; } .u-dash b { font-size: 2.75rem; } }
</style>
<ul class="u-dash" aria-label="Greenhouse. Drag a name to move its block, or focus it and press an arrow key or W"></ul>
<script>
/*drag-js*/
const list = document.querySelector('.u-dash'), blocks = { inside: ['Inside now', '<b>18.4°</b><p>Just right for tomatoes</p>', 'hot wide'], out: ['Outside', '<b>6°</b><p>Frost after midnight</p>'], sun: ['Sunset', '<b>15:54</b><p>In two hours</p>'], tank: ['Rain tank', '<b>64%</b><meter value=".64">64%</meter>'], job: ['Next job', '<b>18:00</b><p>Water bed 4, then shut the vents</p>', 'wide'], slugs: ['Slugs', '<b>3</b><p>seen this week</p>'] };
let order = Object.entries(blocks).map(([id, [, , look = '']]) => [id, look.includes('wide')]);
try { order = JSON.parse(localStorage.getItem('greenhouse')) ?? order; } catch {}
list.innerHTML = order.map(([id, wide]) => `<li data-id="${id}" class="${id === 'inside' ? 'hot' : ''} ${wide ? 'wide' : ''}"><button type="button">${blocks[id][0]}</button>${blocks[id][1]}</li>`).join('');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const move = change => {
  const was = new Map([...list.children].map(el => [el, el.getBoundingClientRect()]));
  change();
  for (const [el, from] of was) { const to = el.getBoundingClientRect(); if (!still && (from.x !== to.x || from.y !== to.y)) el.animate({ translate: [`${from.x - to.x}px ${from.y - to.y}px`, '0 0'] }, { duration: 180, easing: 'ease-out' }); }
  try { localStorage.setItem('greenhouse', JSON.stringify([...list.children].map(el => [el.dataset.id, el.classList.contains('wide')]))); } catch {}
};
let held;
drag(list, event => {
  const over = document.elementFromPoint(event.clientX, event.clientY)?.closest('.u-dash li');
  if (!over || over === held || over.getAnimations().length) return;
  const all = [...list.children]; move(() => over[all.indexOf(over) > all.indexOf(held) ? 'after' : 'before'](held));
}, event => { held = event.target.closest('button')?.parentElement; if (!held) return false; held.classList.add('held'); }, () => held.classList.remove('held'));
list.addEventListener('keydown', event => {
  const el = event.target.closest('li');
  if (event.key === 'ArrowLeft' && el.previousElementSibling) move(() => el.previousElementSibling.before(el));
  else if (event.key === 'ArrowRight' && el.nextElementSibling) move(() => el.nextElementSibling.after(el));
  else if (event.key.toLowerCase() === 'w') move(() => el.classList.toggle('wide'));
  else return;
  event.preventDefault(); event.target.focus();
});
</script>
```

## App shell
The frame that stays while the middle changes.
> Build the frame of an allotment diary: header, places to go, and the work.
- On a wide screen the places are on the left. On a phone they move to the bottom, by the thumb.
- Only the middle scrolls.
- Where you are is marked by more than colour.
- There's a link to skip straight to the middle.
Avoid: a menu button that hides four links, two rows of navigation, a header taller than your thumb.
Done: resize the window slowly and nothing jumps twice.
Also: app layout, scaffold, page layout
Stage: wide 460
```html
<style>
.u-shell { display: grid; grid-template: "head head" auto "nav main" 1fr / 12rem 1fr; box-sizing: border-box; width: 100%; height: 400px; overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-shell header { grid-area: head; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; color: var(--u-ground); background: var(--u-ink); }
.u-shell header b { font-size: 1.375rem; letter-spacing: -.035em; }
.u-shell nav { grid-area: nav; display: flex; flex-direction: column; gap: 4px; padding: 14px 0 14px 12px; color: #17191c; background: var(--u-mark); border-right: 1px solid var(--u-ink); }
.u-shell nav a { display: flex; align-items: center; min-height: 44px; padding: 0 14px; font-weight: 600; color: inherit; text-decoration: none; text-underline-offset: 5px; border: 1px solid transparent; border-right: 0; border-radius: var(--u-r-control) 0 0 var(--u-r-control); }
.u-shell nav a:hover { text-decoration: underline; }
/* the place you're in is a tab that opens onto the page */
.u-shell nav [aria-current] { margin-right: -1px; font-weight: 800; color: var(--u-ink); background: var(--u-ground); border-color: var(--u-ink); }
.u-shell main { grid-area: main; padding: 22px 26px; overflow: auto; outline-offset: -5px; }
.u-shell h2 { margin: 0 0 10px; font-size: 2.25rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; }
.u-shell li { padding: 11px 0; border-bottom: 1px solid var(--u-line); }
.u-shell ul { max-width: 34rem; margin: 0; padding: 0; list-style: none; }
.u-shell .skip { position: absolute; padding: 10px 14px; color: #17191c; background: var(--u-mark); }
.u-shell .skip:not(:focus) { clip-path: inset(50%); }
@media (max-width: 640px) { .u-shell { grid-template: "head" auto "main" 1fr "nav" auto / 1fr; height: 460px; } .u-shell nav { flex-direction: row; gap: 0; padding: 0 8px 8px; border-right: 0; border-top: 1px solid var(--u-ink); } .u-shell nav a { flex: 1; justify-content: center; min-height: 52px; padding: 0; border-width: 0 1px 1px; border-right: 1px solid transparent; border-radius: 0 0 var(--u-r-control) var(--u-r-control); } .u-shell nav [aria-current] { margin: -1px 0 0; } .u-shell main { padding: 18px 20px; } }
</style>
<div class="u-shell"><a class="skip" href="#work">Skip to the diary</a><header><b>Plot 17</b><span>Wed 23 December</span></header><nav aria-label="Diary"><a href="#today" aria-current="page">Today</a><a href="#beds">Beds</a><a href="#seeds">Seeds</a><a href="#people">People</a></nav><main id="work" tabindex="0"><h2>Today</h2><ul></ul></main></div>
<script>
const pages = { Today: ['Cover the leeks before dark', 'Order garlic from Mr Tennant', 'Return the good spade', 'Check the mouse didn’t come back'], Beds: ['Bed 1, leeks until March', 'Bed 2, resting under straw', 'Bed 3, broad beans, just showing'], Seeds: ['Garlic, none left', 'Peas, two packets', 'Something in an envelope marked “?”'], People: ['Ivy has plot 16 and the best shed', 'Mr Tennant sells garlic', 'Lou has our wheelbarrow'] };
const root = document.querySelector('.u-shell'), nav = root.querySelector('nav');
const show = name => { root.querySelector('h2').textContent = name; root.querySelector('ul').innerHTML = pages[name].map(text => `<li>${text}</li>`).join(''); for (const link of nav.children) link.ariaCurrent = link.textContent === name ? 'page' : null; root.querySelector('main').scrollTop = 0; };
nav.addEventListener('click', event => { const name = event.target.textContent; if (pages[name]) { event.preventDefault(); show(name); } });
show('Today');
</script>
```

## List and detail
Choose on one side, read on the other.
> Build the messages of a village choir.
- The chosen row stays marked while you read.
- Up and Down move through the list, and the reading side follows.
- On a phone you see the list, then the message, with a way back to the same row.
- With nothing chosen, the reading side says what to do.
Avoid: opening a new page for each one on a wide screen, losing your place in the list, three columns.
Done: you can read four messages in a row without touching the mouse.
Also: master detail, two-pane view, split view
Stage: wide 440
```html
<style>
/*btn*/
.u-mail { display: grid; grid-template-columns: minmax(15rem, 2fr) 3fr; box-sizing: border-box; width: 100%; height: 380px; overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-mail ul { margin: 0; padding: 0; overflow: auto; list-style: none; border-right: 1px solid; }
.u-mail li { padding: 13px 20px; border-bottom: 1px solid var(--u-line); cursor: pointer; outline-offset: -5px; }
.u-mail li:hover { background: var(--u-panel); }
.u-mail li[aria-selected="true"] { color: #17191c; background: var(--u-mark); border-color: var(--u-ink); }
.u-mail li b { display: flex; justify-content: space-between; }
.u-mail li b span { font-weight: 400; }
.u-mail article { padding: 22px 26px; overflow: auto; }
.u-mail h3 { margin: 0 0 4px; font-size: 1.75rem; line-height: 1.05; letter-spacing: -.045em; outline-color: transparent; }
.u-mail article p { max-width: 32rem; margin: 12px 0 0; font-size: 1.0625rem; line-height: 1.55; }
.u-mail article .u-btn { display: none; margin-bottom: 16px; }
@media (max-width: 640px) { .u-mail { grid-template-columns: 100%; } .u-mail ul { border: 0; } .u-mail:not(.reading) article, .u-mail.reading ul { display: none; } .u-mail article .u-btn { display: inline-flex; } .u-mail article { padding: 16px 20px; } }
</style>
<div class="u-mail"><ul role="listbox" aria-label="Messages"></ul><article aria-live="polite"></article></div>
<script>
const mail = [['Beatrix', 'Who has the tenor parts?', '9:12', 'Page 14 has gone missing from every copy but mine, and mine has jam on it. If you took one home on Thursday, could you bring it back?'], ['Mr Okoro', 'Hall is booked for the 9th', 'Tue', 'The dance class has it from seven. We can have the school if we leave the chairs as we found them, which last time we did not.'], ['Sian', 'Lift to the concert', 'Mon', 'I have four seats and room for one cello. Leaving the bakery at half past five.'], ['Beatrix', 'The high note', 'Sun', 'We are not cutting it. Practise it in the bath.']];
const root = document.querySelector('.u-mail'), list = root.querySelector('ul'), page = root.querySelector('article');
list.innerHTML = mail.map(([who, title, when], i) => `<li role="option" tabindex="${i ? -1 : 0}" aria-selected="false"><b>${who}<span>${when}</span></b>${title}</li>`).join('');
const rows = [...list.children];
const open = (i, enter) => {
  const [who, title, when, text] = mail[i];
  rows.forEach((row, k) => { row.ariaSelected = k === i; row.tabIndex = k === i ? 0 : -1; });
  page.innerHTML = '<button type="button" class="u-btn">Back to messages</button><h3 tabindex="-1"></h3><span></span><p></p>';
  page.querySelector('h3').textContent = title; page.querySelector('span').textContent = `${who}, ${when}`; page.querySelector('p').textContent = text;
  page.querySelector('button').addEventListener('click', () => { root.classList.remove('reading'); rows[i].focus(); });
  if (enter) { root.classList.add('reading'); if (!list.offsetParent) page.querySelector('h3').focus(); }
};
list.addEventListener('click', event => { const i = rows.indexOf(event.target.closest('li')); if (i >= 0) open(i, true); });
list.addEventListener('keydown', event => { const i = rows.indexOf(event.target), next = i + ({ ArrowDown: 1, ArrowUp: -1 }[event.key] ?? 0); if (event.key === 'Enter') open(i, true); else if (next !== i && rows[next]) { event.preventDefault(); rows[next].focus(); open(next); } });
open(0);
</script>
```

## Masonry
Pictures of different heights, packed without holes.
> Build the wall of drawings from a primary school's art week.
- Each picture goes in the shortest column, so the order still runs roughly left to right.
- Pictures keep their own shape. None is cropped.
- The number of columns depends on the space, not on the device.
- The Tab key follows the order you see.
Avoid: columns that read all the way down first, pictures that move after they load, round corners on every one.
Done: no gap is taller than the space between two pictures.
Also: pinterest grid, waterfall
Stage: wide 520
```html
<style>
.u-masonry { position: relative; width: 100%; margin: 0; padding: 0; list-style: none; font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-masonry li { position: absolute; }
.u-masonry img { display: block; width: 100%; border-radius: 4px; }
.u-masonry a { display: block; color: inherit; text-decoration: none; }
.u-masonry span { display: block; padding: 6px 0 0; }
.u-masonry a:hover span { text-decoration: underline; text-underline-offset: 4px; }
</style>
<ul class="u-masonry"></ul>
<script>
/*art-js*/
const drawings = [['Our street, by Noor', 3, .8], ['The sea was cross, by Finn', 15, 1.25], ['Hills, by Agnes', 26, 1.6], ['Mountain, by Dev', 1, .75], ['A boat for my gran, by Lola', 8, 1.3], ['Night houses, by Tomek', 22, 1], ['More hills, by Agnes', 0, 1.7], ['Red evening, by Suki', 31, 1.4]], wall = document.querySelector('.u-masonry'), gap = 14;
wall.innerHTML = drawings.map(([name, n, shape], i) => `<li><a href="#drawing-${i + 1}"><img alt="" src="${art(n, 400, Math.round(400 / shape))}" style="aspect-ratio: ${shape}"><span>${name}</span></a></li>`).join('');
const pack = () => {
  const width = wall.clientWidth, count = Math.max(2, Math.round(width / 260)), each = (width - gap * (count - 1)) / count, deep = Array(count).fill(0);
  for (const item of wall.children) {
    item.style.width = `${each}px`;
    const column = deep.indexOf(Math.min(...deep));
    item.style.left = `${column * (each + gap)}px`; item.style.top = `${deep[column]}px`;
    deep[column] += item.offsetHeight + gap;
  }
  wall.style.height = `${Math.max(...deep) - gap}px`;
};
pack(); addEventListener('resize', pack); document.fonts.ready.then(pack);
</script>
```

## Carousel
A row of things you push sideways.
> Build the row of six walks on a tourist office's page.
- The edge of the next one shows, so it's clear there's more.
- It stops neatly on each walk, whether you swipe, scroll or press the buttons.
- "2 of 6" says where you are. The buttons stop at the ends.
- It never moves on its own.
Avoid: dots nobody can hit, sliding every five seconds, putting the only important link on slide four.
Done: you can get to the last walk with a thumb, a wheel or the keyboard.
Also: image slider, slideshow, swiper
Stage: half 440
```html
<style>
/*btn*/
.u-reel { width: 100%; min-width: 0; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-reel ul { display: grid; grid-auto-flow: column; grid-auto-columns: min(76%, 22rem); gap: 12px; margin: 0; padding: 0; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; list-style: none; outline-offset: 4px; }
.u-reel li { scroll-snap-align: start; }
.u-reel img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: var(--u-r-control); }
.u-reel h3 { margin: 10px 0 2px; font-size: 1.5rem; line-height: 1.1; letter-spacing: -.04em; }
.u-reel p { margin: 0; }
.u-reel footer { display: flex; align-items: center; gap: 8px; margin-top: 16px; }
.u-reel footer span { margin-left: 8px; }
.u-reel .u-btn { --pad: 13px; }
.u-reel .u-btn[aria-disabled="true"] { opacity: .45; cursor: default; }
</style>
<section class="u-reel" aria-label="Walks"><ul tabindex="0"></ul><footer><button type="button" class="u-btn" aria-label="Previous walk"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" class="u-btn" aria-label="Next walk"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button><span role="status"></span></footer></section>
<script>
/*art-js*/
const walks = [['The long field', '40 minutes, one stile', 23], ['Three peaks, badly', '5 hours and a packed lunch', 11], ['Round the bay', '2 hours, at low tide only', 18], ['Back lanes', '1 hour, two cafés', 3], ['Ridge path', '3 hours, not in wind', 4], ['Harbour and back', '25 minutes, fine for prams', 8]];
const root = document.querySelector('.u-reel'), list = root.querySelector('ul'), [back, next] = root.querySelectorAll('button');
list.innerHTML = walks.map(([name, text, n]) => `<li><img alt="" src="${art(n, 640, 400)}"><h3>${name}</h3><p>${text}</p></li>`).join('');
const step = () => list.children[1].offsetLeft - list.children[0].offsetLeft, end = () => list.scrollLeft >= list.scrollWidth - list.clientWidth - 4, at = () => end() ? walks.length - 1 : Math.round(list.scrollLeft / step());
const show = () => { root.querySelector('span').textContent = `${at() + 1} of ${walks.length}`; back.ariaDisabled = list.scrollLeft < 4; next.ariaDisabled = end(); };
const go = by => list.scrollBy({ left: by * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
back.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
list.addEventListener('scroll', show, { passive: true });
show();
</script>
```

## Marquee
A line of text that travels past.
> Build the strip outside a small cinema, with tonight's films going by.
- It moves at a steady reading speed, however long the text is.
- Pointing at it or focusing it stops it, and there's a button to pause.
- With reduced motion it stands still and can be scrolled.
- The loop has no jump, and screen readers hear the text once.
Avoid: customer logos going round for ever, two strips in opposite directions, anything people must read in time.
Done: you can read a whole title without turning your head.
Also: ticker, scrolling text
Stage: wide 300
```html
<style>
/*btn*/
.u-marquee { display: flex; align-items: center; width: 100%; overflow: hidden; color: var(--u-mark); background: #17191c; border-radius: var(--u-r-panel); }
.u-marquee > div { flex: 1; min-width: 0; overflow: hidden; }
.u-marquee ul { display: flex; width: max-content; margin: 0; padding: 0; list-style: none; font: 850 clamp(2.25rem, 6vw, 3.75rem)/1 var(--u-font); letter-spacing: -.055em; word-spacing: .08em; white-space: nowrap; animation: u-pass var(--time, 30s) linear infinite; }
.u-marquee li { padding: 26px 26px 30px 0; }
.u-marquee li span { color: #fff; }
.u-marquee:is(:hover, .held) ul, .u-marquee:focus-within ul { animation-play-state: paused; }
.u-marquee .u-btn { margin: 0 16px; outline-color: #fff; }
@keyframes u-pass { to { translate: -50% 0; } }
@media (max-width: 560px) { .u-marquee { display: block; padding-bottom: 16px; } .u-marquee li { padding-block: 20px 22px; } }
@media (prefers-reduced-motion: reduce) { .u-marquee > div { overflow-x: auto; } .u-marquee ul { animation: none; } .u-marquee [aria-hidden], .u-marquee .u-btn { display: none; } }
</style>
<section class="u-marquee" aria-label="On tonight"><div><ul></ul></div><button type="button" class="u-btn">Pause</button></section>
<script>
const films = [['18:15', 'The Lamplighter'], ['19:00', 'Eel Season'], ['20:30', 'My Other Uncle'], ['21:10', 'Night Ferry to Nowhere']];
const root = document.querySelector('.u-marquee'), list = root.querySelector('ul'), button = root.querySelector('button');
const row = hidden => films.map(([time, name]) => `<li ${hidden ? 'aria-hidden="true"' : ''}><span>${time}</span> ${name}</li>`).join('');
list.innerHTML = row() + row(true);
new ResizeObserver(() => root.style.setProperty('--time', `${list.scrollWidth / 2 / 70}s`)).observe(list); // 70 pixels a second
button.addEventListener('click', () => { const held = root.classList.toggle('held'); button.textContent = held ? 'Carry on' : 'Pause'; button.blur(); });
</script>
```

## Before and after slider
Two pictures of the same place, and a line between them.
> Build the comparison of a garden in February and in July.
- Drag the line, or use the arrow keys, to show more of either picture.
- Both sides are named, and the names never cover the line.
- Both pictures are the same size and taken from the same spot.
- It works with a finger without stopping the page from scrolling.
Avoid: a glowing handle, comparing two different views, moving on its own.
Done: people drag it back and forth more than once.
Also: image compare, comparison slider
Stage: half 420
```html
<style>
.u-ba { position: relative; width: min(32rem, 100%); overflow: hidden; border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); --at: 46; font: 700 1rem/1 var(--u-font); }
.u-ba svg { display: block; width: 100%; }
.u-ba .after { position: absolute; inset: 0; clip-path: inset(0 0 0 calc(var(--at) * 1%)); }
.u-ba input { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; touch-action: pan-y; }
.u-ba i { position: absolute; top: 0; bottom: 0; left: calc(var(--at) * 1%); width: 5px; margin-left: -2px; background: var(--u-ink); }
.u-ba i::before { content: ""; position: absolute; left: -17px; top: calc(50% - 22px); width: 38px; height: 44px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); box-shadow: inset 0 -4px var(--u-line); }
.u-ba i::after { content: ""; position: absolute; left: -8px; top: calc(50% - 8px); width: 21px; height: 14px; background: var(--u-ink); clip-path: polygon(0 50%, 36% 0, 36% 100%, 0 50%, 100% 50%, 64% 0, 64% 100%, 100% 50%); }
.u-ba input:focus-visible ~ i::before { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-ba b { position: absolute; bottom: 12px; padding: 7px 10px 8px; color: #17191c; background: #fff; border-radius: 4px; }
.u-ba b.a { left: 12px; } .u-ba b.z { right: 12px; }
</style>
<div class="u-ba"><div></div><div class="after"></div><input type="range" min="0" max="100" value="46" aria-label="How much of February to show"><i></i><b class="a">February</b><b class="z">July</b></div>
<script>
const garden = summer => {
  const [sky, hill, grass, crown, roof] = summer ? ['#8ecbf5', '#7fb596', '#3f9a4e', '#16794a', '#f2542d'] : ['#cfd9e2', '#e9eef2', '#f7f9fa', '', '#7b1832'];
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-70M0-34l-26-30M0-46l24-34M0-60l-12-30M-14-50l-20-6M12-63l18-4" stroke="#3b2a22" stroke-width="8" stroke-linecap="round" fill="none"/>${summer ? `<circle cx="0" cy="-92" r="40" fill="${crown}"/><circle cx="-32" cy="-68" r="28" fill="${crown}"/><circle cx="32" cy="-72" r="30" fill="${crown}"/>` : ''}</g>`;
  return `<svg viewBox="0 0 480 320" aria-hidden="true"><path fill="${sky}" d="M0 0h480v320H0z"/><circle cx="392" cy="62" r="${summer ? 34 : 22}" fill="${summer ? '#f8b62b' : '#fff'}"/><path fill="${hill}" d="M0 190q120-60 250-20t230-20v170H0z"/><path fill="${grass}" d="M0 236q240-30 480 0v84H0z"/><path fill="#fff" d="M196 154h104v88H196z"/><path fill="${roof}" d="m180 158 68-52 68 52z"/><path fill="#17191c" d="M236 194h24v48h-24z"/><path fill="#8ecbf5" d="M208 178h18v18h-18zm62 0h18v18h-18z"/>${summer ? '' : '<path fill="#fff" d="m180 158 68-52 68 52-22-6-20 8-26-8-24 8-20-8z"/>'}${tree(104, 262, 1.15)}${tree(388, 268, .95)}${Array.from({ length: 16 }, (_, i) => { const x = 20 + i * 29, y = 284 + i * 37 % 26; return summer ? `<path d="M${x} ${y + 10}v-14" stroke="#0c4329" stroke-width="3"/><circle cx="${x}" cy="${y - 6}" r="6" fill="${['#f78fb3', '#f8b62b', '#fff', '#f2542d'][i % 4]}"/>` : i % 4 ? '' : `<path d="M${x} ${y + 8}v-9" stroke="#8a7a6a" stroke-width="3"/>`; }).join('')}</svg>`;
};
const root = document.querySelector('.u-ba'), [before, after] = root.children, input = root.querySelector('input');
before.innerHTML = garden(false); after.innerHTML = garden(true);
input.addEventListener('input', () => root.style.setProperty('--at', input.value));
</script>
```

## Card stack
A pile you go through one at a time.
> Build a pile of names for a new boat, to keep or throw away.
- Push a card right to keep it or left to drop it. Buttons do the same.
- The next one is already showing its edge underneath.
- The last choice can be undone.
- At the end you see what you kept.
Avoid: a heart and a cross with no words, cards that spin off the screen, more than about twenty.
Done: two people can settle on a name in a minute.
Also: swipe cards, deck
Stage: 440
```html
<style>
/*btn*/
.u-pile { width: min(17rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); text-align: center; }
.u-pile > div { position: relative; height: 220px; margin-bottom: 26px; }
.u-pile p { position: absolute; inset: 0; display: grid; place-items: center; margin: 0; padding: 20px; font-size: 2.75rem; line-height: .92; font-weight: 850; letter-spacing: -.06em; word-spacing: .08em; color: var(--on); background: var(--k); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); touch-action: pan-y; cursor: grab; user-select: none; transition: translate .22s, rotate .22s; }
.u-pile p:nth-last-child(2) { translate: 0 9px; scale: .96 1; } .u-pile p:nth-last-child(n + 3) { translate: 0 18px; scale: .92 1; }
.u-pile p.held { transition: none; }
.u-pile p.done { cursor: default; font-size: 1.375rem; line-height: 1.2; letter-spacing: -.03em; }
.u-pile footer { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.u-pile footer + button { min-height: 44px; margin-top: 4px; font: inherit; color: inherit; text-decoration: underline; text-underline-offset: 4px; background: none; border: 0; cursor: pointer; }
</style>
<section class="u-pile" aria-label="Names for the boat"><div></div><footer><button type="button" class="u-btn">Drop it</button><button type="button" class="u-btn main">Keep it</button></footer><button type="button" style="visibility: hidden">Undo</button><span role="status" style="position: absolute; clip-path: inset(50%)"></span></section>
<script>
/*drag-js*/
const names = ['Second Wind', 'Unsinkable II', 'Soup', 'The Tax Rebate', 'Mabel'], paints = [['#c8dc4b', '#17191c'], ['#17191c', '#fff'], ['#fff', '#17191c'], ['#f2542d', '#17191c'], ['#2745bd', '#fff']];
const root = document.querySelector('.u-pile'), pile = root.querySelector('div'), [drop, keep, undo] = root.querySelectorAll('button'), said = root.querySelector('[role=status]'), past = [];
const show = () => {
  const left = names.slice(past.length), kept = names.filter((_, i) => past[i]);
  pile.innerHTML = left.length ? left.slice(0, 3).map((name, i) => { const [k, on] = paints[(past.length + i) % paints.length]; return `<p style="--k: ${k}; --on: ${on}">${name}</p>`; }).reverse().join('') : `<p class="done" style="--k: var(--u-ground); --on: var(--u-ink)">${kept.length ? `You kept ${kept.join(' and ')}` : 'None of them, then'}</p>`;
  drop.disabled = keep.disabled = !left.length; undo.style.visibility = past.length ? '' : 'hidden'; said.textContent = left[0] ?? pile.textContent;
};
const choose = liked => { if (past.length === names.length) return; const card = pile.lastElementChild; card.classList.remove('held'); card.style.translate = `${liked ? 150 : -150}% 0`; card.style.rotate = `${liked ? 12 : -12}deg`; past.push(liked); setTimeout(show, 200); };
let card;
drag(pile, (event, down) => { const x = event.clientX - down.clientX; card.style.translate = `${x}px 0`; card.style.rotate = `${x / 16}deg`; }, () => { card = pile.lastElementChild; if (card.matches('.done')) return false; card.classList.add('held'); }, event => { const x = parseFloat(card.style.translate) || 0; card.classList.remove('held'); if (Math.abs(x) > 90) choose(x > 0); else { card.style.translate = card.style.rotate = ''; } });
drop.addEventListener('click', () => choose(false)); keep.addEventListener('click', () => choose(true)); undo.addEventListener('click', () => { past.pop(); show(); });
show();
</script>
```

## Aspect ratio
A frame that keeps its shape whatever goes in it.
> Build the frame for photos of boats, which come in every size.
- The shape is set before the photo arrives, so nothing moves.
- The part that matters stays in view: each photo can say where to look.
- Four shapes cover the whole site.
- Changing the shape never squashes the picture.
Avoid: a new shape on every page, heights in pixels, cutting off heads.
Done: the boat is in the frame in all four shapes.
Also: ratio box
Stage: 420
```html
<style>
/*btn*/
.u-shape { display: grid; justify-items: center; gap: 16px; width: 100%; }
.u-shape > div { display: grid; place-items: center; width: 100%; height: 240px; }
.u-shape img { width: min(100%, calc(240px * var(--w) / var(--h))); aspect-ratio: var(--w) / var(--h); object-fit: cover; object-position: var(--look, 50%) 50%; border-radius: var(--u-r-control); transition: width .25s ease-out, aspect-ratio .25s ease-out; }
.u-shape p { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 0; }
.u-shape .u-btn { --pad: 12px; }
.u-shape [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: none; }
</style>
<div class="u-shape"><div><img alt="A sailing boat at sunset" style="--w: 4; --h: 3; --look: 8%"></div><p role="group" aria-label="Shape"><button type="button" class="u-btn">Square</button><button type="button" class="u-btn">4 by 3</button><button type="button" class="u-btn">16 by 9</button><button type="button" class="u-btn">3 by 4</button></p></div>
<script>
/*art-js*/
const img = document.querySelector('.u-shape img'), buttons = [...document.querySelectorAll('.u-shape button')];
const set = button => { const [w, h] = button.textContent === 'Square' ? [1, 1] : button.textContent.split(' by '); img.style.setProperty('--w', w); img.style.setProperty('--h', h); for (const other of buttons) other.ariaPressed = other === button; };
img.src = art(31, 800, 600);
for (const button of buttons) button.addEventListener('click', () => set(button));
set(buttons[1]);
</script>
```

## Scroll area
A box that scrolls, and says so.
> Build the list of stops on a tram line, inside a small panel.
- A tab at the edge says how many more there are in that direction.
- It uses the browser's own scrolling, with a thin bar in the page's colours.
- It can be reached and scrolled with the keyboard.
- When everything fits, there's no bar and no tab.
Avoid: hiding the scrollbar with nothing in its place, scrolling the page when you reach the end, a box inside a box that both scroll.
Done: nobody thinks the line ends at Foundry Street.
Also: custom scrollbar, scroll view
Stage: 420
```html
<style>
.u-stops { position: relative; width: 17rem; max-width: 100%; overflow: hidden; font: 1.0625rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-stops ol { height: 300px; margin: 0; padding: 12px 0; box-sizing: border-box; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--u-ink) transparent; list-style: none; outline-offset: -5px; }
.u-stops li { position: relative; padding: 11px 20px 11px 52px; }
.u-stops li::before { content: ""; position: absolute; left: 25px; top: 0; bottom: 0; width: 6px; background: var(--u-ink); }
.u-stops li::after { content: ""; position: absolute; left: 20px; top: calc(50% - 8px); width: 16px; height: 16px; box-sizing: border-box; background: var(--u-mark); border: 3px solid var(--u-ink); border-radius: 50%; }
.u-stops li:first-child::before { top: 50%; } .u-stops li:last-child::before { bottom: 50%; }
.u-stops p { color: #17191c; position: absolute; left: 0; right: 0; margin: 0; padding: 7px 20px; font-size: 1rem; font-weight: 650; background: var(--u-mark); pointer-events: none; z-index: 1; }
.u-stops p:first-child { top: 0; border-bottom: 1px solid; } .u-stops p:last-child { bottom: 0; border-top: 1px solid; }
.u-stops p[hidden] { display: none; }
</style>
<section class="u-stops"><p hidden></p><ol tabindex="0" aria-label="Stops on line 5"><li>Harbour</li><li>Fish Market</li><li>St Brannoc’s</li><li>Library</li><li>Foundry Street</li><li>Old Barracks</li><li>Hospital</li><li>Lime Avenue</li><li>Football ground</li><li>Reservoir</li><li>Hilltop</li></ol><p hidden></p></section>
<script>
const root = document.querySelector('.u-stops'), list = root.querySelector('ol'), [above, below] = root.querySelectorAll('p'), stops = [...list.children];
const show = () => {
  const box = list.getBoundingClientRect(), up = stops.filter(stop => stop.getBoundingClientRect().bottom < box.top + 20).length, down = stops.filter(stop => stop.getBoundingClientRect().top > box.bottom - 34).length;
  above.hidden = !up; below.hidden = !down; above.textContent = `${up} more above`; below.textContent = `${down} more below`;
};
list.addEventListener('scroll', show, { passive: true });
show();
</script>
```

## Sticky header
The heading stays while its part goes by.
> Build a diary where the day stays at the top until the next day pushes it away.
- The day you're in is always visible.
- Each new day pushes the last one off. They never overlap.
- It's done with CSS alone.
- Linking to a day leaves room for the heading above it.
Avoid: a bar that takes a third of a phone, three things sticking at once, shadows that appear on scroll.
Done: wherever you stop, you know what day it is.
Also: affix, sticky bar, hide on scroll
Stage: 420
```html
<style>
.u-sticky-head { width: 18rem; max-width: 100%; height: 330px; box-sizing: border-box; overflow-y: auto; scroll-padding-top: 52px; font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); outline-offset: 3px; }
.u-sticky-head h3 { color: #17191c; position: sticky; top: 0; z-index: 1; margin: 0; padding: 10px 18px 11px; font-size: 1.375rem; line-height: 1.15; font-weight: 850; letter-spacing: -.04em; background: var(--u-mark); border-block: 1px solid var(--u-ink); }
.u-sticky-head section:first-child h3 { border-top: 0; }
.u-sticky-head ul { margin: 0; padding: 4px 18px 16px; list-style: none; }
.u-sticky-head li { display: grid; grid-template-columns: 4rem 1fr; padding: 11px 0; border-bottom: 1px solid var(--u-line); }
.u-sticky-head li:last-child { border: 0; }
.u-sticky-head time { font-weight: 700; }
</style>
<div class="u-sticky-head" tabindex="0" role="region" aria-label="Diary">
  <section><h3>Tuesday</h3><ul><li><time>9:00</time>Dentist, with Ola</li><li><time>13:30</time>Pick up the frames</li><li><time>19:00</time>Choir</li></ul></section>
  <section><h3>Wednesday</h3><ul><li><time>8:15</time>School run, it’s our turn</li><li><time>11:00</time>Call the roofer again</li><li><time>16:00</time>Swimming</li></ul></section>
  <section><h3>Thursday</h3><ul><li><time>10:00</time>Roofer, if they come</li><li><time>12:45</time>Lunch with Priya</li><li><time>18:30</time>Parents’ evening</li></ul></section>
</div>
<script>document.querySelector('.u-sticky-head').scrollTop = 118;</script>
```

## Panel
A plain box that says "these belong together".
> Build the box with the delivery details on an order page.
- One border and one heading. Lines divide what's inside.
- The action for the whole box sits by its heading.
- It can be folded, and still says the important part when it is.
- Boxes never go inside boxes.
Avoid: a shadow, a coloured stripe down one side, a box round a single sentence.
Done: folded, it still tells you when it's coming.
Also: group box, frame, well
Stage: 380
```html
<style>
/*btn*/
.u-panel { width: min(19rem, 100%); overflow: hidden; font: 1rem/1.45 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-panel summary { display: grid; grid-template-columns: 1fr 20px; align-items: center; padding: 13px 18px 14px; list-style: none; cursor: pointer; outline-offset: -5px; }
.u-panel summary::-webkit-details-marker { display: none; }
.u-panel summary::after { content: ""; width: 12px; height: 8px; justify-self: end; background: currentColor; clip-path: polygon(0 0, 50% 100%, 100% 0); }
.u-panel[open] summary::after { rotate: 180deg; }
.u-panel[open] summary { color: #17191c; background: var(--u-mark); border-bottom: 1px solid; }
.u-panel b { font-size: 1.1875rem; line-height: 1.2; letter-spacing: -.02em; }
.u-panel summary span { grid-column: 1; }
.u-panel div { padding: 13px 18px 15px; }
.u-panel div + div { border-top: 1px solid var(--u-line); }
.u-panel p { margin: 0; }
.u-panel .u-btn { margin-top: 12px; }
</style>
<details class="u-panel" open><summary><b>Delivery</b><span>Friday, before noon</span></summary><div><p>Flat 3, 12 Quay Road<br>Leave it with Mrs Pereira if we’re out</p><button type="button" class="u-btn">Change this</button></div><div><p>One large box, 14 kg. Two people will carry it up.</p></div></details>
```

## Device frame
A drawing of a phone or a browser around your own screen.
> Build the frame that shows a tram app on the company's page.
- It's drawn simply, so people look at the screen and not at the phone.
- What's on the screen is real text and works.
- The same screen fits a phone or a browser window.
- It keeps its proportions at any size.
Avoid: a shiny photo of last year's phone, tilting it, a screenshot too small to read.
Done: you could sign off the design from the frame alone.
Also: phone mockup, browser mockup
Stage: half 500
```html
<style>
/*btn*/
.u-device { display: grid; justify-items: center; gap: 16px; width: 100%; font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-frame { box-sizing: border-box; width: 212px; height: 400px; overflow: hidden; background: var(--u-ground); border: 11px solid var(--u-ink); border-radius: 34px; transition: width .3s ease-out, height .3s ease-out, border-radius .3s; }
.u-frame > header { display: flex; justify-content: center; padding: 8px; }
.u-frame > header::before { content: ""; width: 56px; height: 7px; background: var(--u-ink); border-radius: 4px; }
.u-frame > header span { display: none; flex: 1; padding: 5px 12px; background: var(--u-panel); border-radius: 4px; }
.u-frame.browser { width: min(30rem, 100%); height: 300px; border-width: 2px; border-radius: 10px; }
.u-frame.browser > header { padding: 7px; border-bottom: 2px solid; }
.u-frame.browser > header::before { display: none; } .u-frame.browser > header span { display: block; }
.u-frame main { padding: 8px 16px; }
.u-frame b { display: block; font-size: 3.375rem; line-height: .95; white-space: nowrap; font-weight: 850; letter-spacing: -.07em; word-spacing: .08em; }
.u-frame .next { color: #17191c; margin: 0 -16px 8px; padding: 14px 16px 18px; background: var(--u-mark); }
.u-frame p { margin: 0; }
.u-frame li { display: flex; justify-content: space-between; padding: 9px 0; border-bottom: 1px solid var(--u-line); }
.u-frame ul { margin: 0; padding: 0; list-style: none; }
.u-device > p { display: flex; gap: 6px; margin: 0; }
.u-device [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); box-shadow: none; }
</style>
<div class="u-device"><div class="u-frame"><header><span>trams.example</span></header><main><div class="next"><p>Harbour, in</p><b>4 min</b></div><ul><li>Airport<span>9 min</span></li><li>Harbour<span>11 min</span></li><li>University<span>16 min</span></li></ul></main></div><p role="group" aria-label="Frame"><button type="button" class="u-btn" aria-pressed="true">Phone</button><button type="button" class="u-btn" aria-pressed="false">Browser</button></p></div>
<script>
const frame = document.querySelector('.u-frame'), buttons = [...document.querySelectorAll('.u-device button')];
for (const button of buttons) button.addEventListener('click', () => { frame.classList.toggle('browser', button === buttons[1]); for (const other of buttons) other.ariaPressed = other === button; });
</script>
```

## Sticky stack
Cards that pile up as you go down, with their names still showing.
> Build the four reasons on a campsite's page, so that by the bottom you can see all of them.
- Each card stops near the top, and the next one slides over it.
- It leaves the name of the last one showing. Press a name to go back to it.
- The price and the button land last, under all four names.
- Nothing watches you scroll, and what's underneath doesn't shrink, fade or blur.
Avoid: grabbing the scroll wheel, cards taller than the screen, more than five.
Done: four names in a pile, and they've booked the one by the river.
Also: stacking cards, sticky cards, card stack on scroll, overlapping sections, scroll pile
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-heap { --w: 32rem; } .u-heap .view { position: relative; height: 480px; overflow-y: auto; border: 2px solid #17191c; border-radius: 14px; color: #17191c; background: #fffaf0; } .u-heap .view:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 3px; } .u-heap article { position: sticky; top: calc(var(--i) * 52px); height: 318px; background: var(--k); border-bottom: 2px solid #17191c; } .u-heap article + article { border-top: 2px solid #17191c; } .u-heap article button { display: block; width: 100%; height: 52px; padding: 0 18px; font: 850 1.5rem/1 var(--u-font); letter-spacing: -.045em; text-align: left; color: inherit; background: none; border: 0; cursor: pointer; } .u-heap article button:focus-visible { outline: 3px solid #17191c; outline-offset: -6px; } .u-heap article p { padding: 0 18px 14px; } .u-heap article img { display: block; width: calc(100% - 36px); height: 182px; margin: 0 18px; object-fit: cover; border: 2px solid #17191c; border-radius: 8px; } .u-heap .end { position: sticky; top: 208px; display: grid; align-content: center; gap: 8px; box-sizing: border-box; height: 268px; padding: 18px; background: #fffaf0; border-top: 2px solid #17191c; } .u-heap .end b { font-size: 2.5rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; } .u-heap article button, .u-heap .end .u-btn { justify-self: start; }
</style>
<section class="u-box u-heap"><div class="view" tabindex="0" role="region" aria-label="Why camp here"></div></section>
<script>
/*art-js*/
const why = [['There’s a river', 'You can hear it from every pitch but one. That one’s cheaper.', 18, '#8ecbf5'], ['It gets dark', 'Properly dark. Bring a torch, and then don’t use it.', 10, '#f8b62b'], ['There’s a shop', 'It’s got milk, pegs and Ruth. It shuts when she’s fed the goat.', 9, '#c8dc4b'], ['There’s nothing else', 'That’s the main one, really.', 11, '#f78fb3']], view = document.querySelector('.u-heap .view');
view.innerHTML = why.map(([name, text, n, k], i) => `<article style="--i: ${i}; --k: ${k}"><button type="button">${name}</button><p>${text}</p><img src="${art(n, 480, 182)}" alt=""></article>`).join('') + '<div class="end"><b>£9 a night</b><span>Goats are extra.</span><button type="button" class="u-btn main">Book a pitch</button></div>'; view.addEventListener('click', event => { const card = event.target.closest('article button')?.parentNode; if (event.target.matches('.u-btn')) event.target.textContent = 'Booked. Bring a torch'; if (!card) return; const i = [...view.children].indexOf(card), calm = matchMedia('(prefers-reduced-motion: reduce)').matches; view.scrollTo({ top: i * (318 - 52), behavior: calm ? 'auto' : 'smooth' }); }); view.scrollTop = 330;
</script>
```

## Expanding panels
Five in a row, and the one you want makes room for itself.
> Build the way to choose a bedroom at an inn that's got five of them.
- All five are always there. The open one's wide, and the rest are slices with their names up the side.
- Press one, or use the arrow keys. It doesn't open because you went past.
- What's inside doesn't rearrange itself on the way.
- On a phone they go down the page instead of across.
Avoid: opening on hover, more than six, words that wrap differently halfway through.
Done: they've looked in all five, and they want the one with the bath.
Also: image accordion, horizontal accordion, expanding cards, flex gallery, slices
Stage: wide 520
```html
<style>
/*kit*/
.u-expanding { --w: 56rem; container-type: inline-size; display: flex; gap: 8px; height: 400px; } .u-expanding label { position: relative; flex: 1 1 0; min-width: 0; overflow: hidden; color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 14px; cursor: pointer; transition: flex-grow .4s cubic-bezier(.3, 1, .4, 1); } .u-expanding label:has(:checked) { flex-grow: 6.5; } .u-expanding label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; } .u-expanding input { position: absolute; opacity: 0; } .u-expanding .name { position: absolute; left: 50%; bottom: 16px; font-size: 1.375rem; line-height: 1; font-weight: 850; letter-spacing: -.04em; white-space: nowrap; writing-mode: vertical-rl; rotate: 180deg; translate: -50% 0; transition: opacity .15s; } .u-expanding .in { position: absolute; inset: 0 auto 0 0; display: flex; flex-direction: column; width: calc((100cqi - 32px) * .62); opacity: 0; transition: opacity .2s; } .u-expanding .in img { flex: 1; display: block; width: 100%; height: 0; object-fit: cover; border-bottom: 2px solid #17191c; } .u-expanding .say { padding: 14px 18px 18px; } .u-expanding .in b { display: block; font-size: 1.875rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; } .u-expanding .in b { margin-bottom: 6px; } .u-expanding :checked ~ .in { opacity: 1; transition-delay: .1s; } .u-expanding :checked ~ .name { opacity: 0; } @media (max-width: 40rem) { .u-expanding { flex-direction: column; height: 560px; } .u-expanding .name { left: 16px; bottom: 50%; writing-mode: horizontal-tb; rotate: none; translate: 0 50%; } .u-expanding .in { width: 100%; } .u-expanding label:has(:checked) { flex-grow: 5.5; } } @media (prefers-reduced-motion: reduce) { .u-expanding * { transition: none !important; } }
</style>
<div class="u-box u-expanding" role="radiogroup" aria-label="Which room"></div>
<script>
/*art-js*/
const rooms = [['The Blue Room', 'It’s got a bath in it. Not next to it. In it.', '£94', 6, '#8ecbf5'], ['The Attic', 'Mind your head on the way in, on the way out and at three in the morning.', '£62', 7, '#f8b62b'], ['The Harbour', 'You can see the boats. They can see you.', '£88', 2, '#f78fb3'], ['The Quiet One', 'It’s over the kitchen, so it’s quiet from ten till five.', '£70', 11, '#c8dc4b'], ['The Good One', 'It’s usually got the owner’s mother in it.', '£110', 3, '#fffaf0']];
document.querySelector('.u-expanding').innerHTML = rooms.map(([name, text, price, n, k], i) => `<label style="--k: ${k}"><input type="radio" name="u-room" aria-label="${name}, ${price} a night" ${i ? '' : 'checked'}><span class="name" aria-hidden="true">${name}</span><span class="in"><img src="${art(n, 480, 260)}" alt=""><span class="say"><b>${name}, ${price}</b>${text}</span></span></label>`).join('');
</script>
```

## Aligned cards
Three cards of different lengths, with every line level.
> Build the three evening classes at a village hall, one of which has got a very long name.
- The names, the words, the prices and the buttons line up right across.
- Each row's as tall as the longest thing in it. Nobody typed a height.
- One switch shows what it'd be like without. It isn't good.
- On a phone they're one under another, and each is its own size.
Avoid: cutting the name off after two lines, buttons at three heights, a fixed height that breaks in German.
Done: you can read straight across the prices.
Also: subgrid, equal height cards, card grid, card deck, matching rows, alignment
Stage: wide 520
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-aligned { --w: 58rem; } .u-aligned > label { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; font-weight: 700; } .u-aligned ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-content: start; column-gap: 14px; min-height: 312px; } .u-aligned li { display: grid; grid-template-rows: subgrid; grid-row: span 4; gap: 12px; align-content: start; padding: 18px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-aligned li:nth-child(1) { background: #f8b62b; } .u-aligned li:nth-child(2) { background: #8ecbf5; } .u-aligned li:nth-child(3) { background: #f78fb3; } .u-aligned h3 { align-self: end; font-size: 1.5rem; } .u-aligned .price { padding-top: 10px; font-size: 2.25rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; border-top: 2px solid; } .u-aligned .price span { font-size: 1rem; font-weight: 600; letter-spacing: 0; } .u-aligned .ragged li { grid-template-rows: none; align-self: start; } @media (max-width: 46rem) { .u-aligned ul { grid-template-columns: 1fr; gap: 10px; } .u-aligned li { grid-template-rows: none; grid-row: auto; } .u-aligned > label { display: none; } }
</style>
<section class="u-box u-aligned"><label><input type="checkbox" role="switch" class="u-switch" checked>Line them up</label><ul><li><h3>Bread</h3><p>Six weeks, six loaves. You take them home, and your house smells like somebody else’s.</p><p class="price">£48 <span>for six</span></p><button type="button" class="u-btn main">Book Bread</button></li><li><h3>Mending things that you’d been about to throw away</h3><p>Bring one thing.</p><p class="price">£5 <span>a go</span></p><button type="button" class="u-btn main">Book Mending</button></li><li><h3>Clay, for beginners</h3><p>It’ll be a bowl. Whatever you’d planned, it’ll be a bowl, and you’ll keep your keys in it for years.</p><p class="price">£72 <span>for eight</span></p><button type="button" class="u-btn main">Book Clay</button></li></ul></section>
<script>
const root = document.querySelector('.u-aligned'); root.querySelector('input').addEventListener('change', event => root.querySelector('ul').classList.toggle('ragged', !event.target.checked)); root.querySelector('ul').addEventListener('click', event => { const b = event.target.closest('button'); if (b) b.textContent = b.textContent.startsWith('Book') ? 'You’re in' : `Book ${b.closest('li').querySelector('h3').textContent.split(/[ ,]/)[0]}`; });
</script>
```
