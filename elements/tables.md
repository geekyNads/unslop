---
title: Tables and lists
order: 11
group: The basics
intro: Rows of real things that people sort, compare, move and act on. Lines and alignment do the work, and only what needs attention gets any emphasis.
ink: sky
cover: spreadsheet 580
---

## Spreadsheet
Cells that add up.
> Build a small spreadsheet for the takings of a cake stall.
- Click or use the arrow keys to move, and type to replace. Enter goes down.
- The bar at the top shows what's really in the cell, such as =B2*C2.
- Sums, ranges and brackets work, and everything updates at once.
- A mistake shows in its own cell and says what's wrong.
Avoid: running typed text as code, a toolbar of 40 buttons, losing what was typed when clicking away.
Done: changing one price changes its line and the total.
Also: editable table, excel, data editor
Stage: half 440
```html
<style>
.u-spreadsheet { width: min(31rem, 100%); font: 1rem/1.2 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-spreadsheet header { display: grid; grid-template-columns: 4rem 1fr; border-bottom: 1px solid var(--u-ink); }
.u-spreadsheet output { display: grid; place-items: center; font-weight: 750; color: var(--u-on-accent); background: var(--u-accent); }
.u-spreadsheet input { min-width: 0; height: 46px; padding: 0 14px; font: inherit; color: inherit; background: none; border: 0; outline-offset: -4px; }
.u-spreadsheet > div { overflow-x: auto; }
.u-spreadsheet table { width: 100%; border-collapse: collapse; }
.u-spreadsheet th { height: 32px; min-width: 32px; font-weight: 400; color: var(--u-muted); background: var(--u-panel); }
.u-spreadsheet td { height: 40px; min-width: 60px; box-sizing: border-box; padding: 0 clamp(8px, 2vw, 12px); border: 1px solid var(--u-line); cursor: cell; }
.u-spreadsheet td.n { text-align: right; }
@media (max-width: 400px) { .u-spreadsheet th { min-width: 28px; } .u-spreadsheet td { min-width: 0; padding: 0 6px; } }
.u-spreadsheet tr:nth-child(1) td { font-weight: 650; }
.u-spreadsheet tr:last-child td { font-weight: 750; }
.u-spreadsheet td:focus-visible { outline-color: transparent; }
.u-spreadsheet td[aria-selected="true"] { box-shadow: inset 0 0 0 3px var(--u-accent); }
.u-spreadsheet td.bad { color: var(--u-danger); }
</style>
<div class="u-spreadsheet"><header><output></output><input aria-label="What’s in the cell" spellcheck="false" autocomplete="off"></header><div><table role="grid" aria-label="Cake stall"></table></div></div>
<script>
const cells = { A1: 'Cake', B1: 'Each', C1: 'Sold', D1: 'Takings', A2: 'Lemon', B2: '2.50', C2: '14', D2: '=B2*C2', A3: 'Carrot', B3: '2.80', C3: '9', D3: '=B3*C3', A4: 'Ginger', B4: '3', C4: '11', D4: '=B4*C4', A5: 'Stall', D5: '-12', A6: 'Left', D6: '=SUM(D2:D5)' };
const root = document.querySelector('.u-spreadsheet'), table = root.querySelector('table'), input = root.querySelector('input'), where = root.querySelector('output');
let at = [3, 5];
const nameOf = ([c, r]) => 'ABCD'[c] + (r + 1);
// Plain arithmetic with brackets. Nothing typed is ever run as code.
const maths = text => {
  const parts = text.match(/\d*\.?\d+|[-+*/()]/g) ?? []; let i = 0;
  const one = () => { const part = parts[i++]; if (part === '(') { const v = sum(); i++; return v; } return part === '-' ? -one() : Number(part); };
  const times = () => { let v = one(); while (/[*/]/.test(parts[i] ?? '')) v = parts[i++] === '*' ? v * one() : v / one(); return v; };
  const sum = () => { let v = times(); while (/[-+]/.test(parts[i] ?? '')) v = parts[i++] === '+' ? v + times() : v - times(); return v; };
  return sum();
};
const value = (name, trail = []) => {
  const raw = cells[name] ?? '';
  if (raw[0] !== '=') return raw !== '' && !isNaN(raw) ? Number(raw) : raw;
  if (trail.includes(name)) throw 'Goes in a circle';
  const get = ref => Number(value(ref, [...trail, name])) || 0;
  const total = maths(raw.slice(1).toUpperCase().replace(/SUM\(([A-D])(\d):([A-D])(\d)\)/g, (_, c1, r1, c2, r2) => { let sum = 0; for (let c = 'ABCD'.indexOf(c1); c <= 'ABCD'.indexOf(c2); c++) for (let r = +r1; r <= +r2; r++) sum += get('ABCD'[c] + r); return `(${sum})`; }).replace(/[A-D]\d/g, ref => `(${get(ref)})`));
  if (!Number.isFinite(total)) throw 'Check the sum';
  return total;
};
const draw = focus => {
  table.innerHTML = `<thead><tr><th></th>${[...'ABCD'].map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: 6 }, (_, r) => `<tr><th scope="row">${r + 1}</th>${[0, 1, 2, 3].map(c => {
    let text, bad = '';
    try { text = value(nameOf([c, r])); } catch (wrong) { text = wrong; bad = 'bad'; }
    const now = c === at[0] && r === at[1];
    return `<td class="${typeof text === 'number' ? 'n' : bad}" data-at="${c},${r}" tabindex="${now ? 0 : -1}" aria-selected="${now}">${typeof text === 'number' ? (c === 2 ? text : text.toFixed(2)) : text}</td>`;
  }).join('')}</tr>`).join('')}</tbody>`;
  where.textContent = nameOf(at); input.value = cells[nameOf(at)] ?? '';
  if (focus) table.querySelector('[tabindex="0"]').focus();
};
const go = (c, r, focus = true) => { at = [Math.min(3, Math.max(0, c)), Math.min(5, Math.max(0, r))]; draw(focus); };
table.addEventListener('click', event => { const { at: spot } = event.target.dataset; if (spot) go(...spot.split(',').map(Number)); });
table.addEventListener('dblclick', () => input.focus());
table.addEventListener('keydown', event => {
  const [x, y] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], Enter: [0, 1] }[event.key] ?? [];
  if (x !== undefined) { event.preventDefault(); go(at[0] + x, at[1] + y); }
  else if (event.key === 'Delete' || event.key === 'Backspace') { cells[nameOf(at)] = ''; draw(true); }
  else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) { input.value = ''; input.focus(); }
});
input.addEventListener('keydown', event => { if (event.key === 'Enter') { cells[nameOf(at)] = input.value.trim(); go(at[0], at[1] + 1); } if (event.key === 'Escape') draw(true); });
input.addEventListener('change', () => { cells[nameOf(at)] = input.value.trim(); draw(); });
draw();
</script>
```

## Tree table
Totals you can open up to see what's inside.
> Build the budget for a wedding, grouped, with a total for each group.
- Opening a group shows its lines. The group's total stays in the same place.
- Indenting shows the level, and amounts still line up.
- Left and Right arrows close and open, Up and Down move.
- A column shows each line's share of the whole.
Avoid: more than three levels, totals that move to the bottom when opened, thin grey lines for every level.
Done: closed, it's a four-line summary. Open, it still adds up.
Also: tree grid, expandable rows, nested table
Stage: half 420
```html
<style>
/*table*/
.u-tt { width: min(30rem, 100%); }
.u-tt .u-table :is(th, td) { padding: 0 16px; height: 42px; }
.u-tt tbody tr { outline-offset: -3px; }
.u-tt [aria-level="1"] > * { font-weight: 700; }
.u-tt [aria-level="2"] > * { font-weight: 400; background: var(--u-panel); }
.u-tt [aria-level="2"] th { padding-left: 46px; }
.u-tt button { display: flex; align-items: center; gap: 12px; width: 100%; height: 42px; padding: 0; font: inherit; color: inherit; text-align: left; background: none; border: 0; cursor: pointer; }
.u-tt button::before { content: ""; width: 9px; height: 12px; margin: 0 4px; background: currentColor; clip-path: polygon(0 0, 100% 50%, 0 100%); transition: rotate .15s; }
.u-tt [aria-expanded="true"] button::before { rotate: 90deg; }
.u-tt tfoot > tr > * { font-weight: 800; border-top: 1px solid var(--u-ink); border-bottom: 0; }
</style>
<div class="u-scroll u-tt"><table class="u-table" role="treegrid" aria-label="Wedding budget"><thead><tr><th scope="col">What</th><th scope="col" class="n">Cost</th><th scope="col" class="n">Share</th></tr></thead><tbody></tbody><tfoot><tr><th scope="row">All of it</th><td class="n"></td><td class="n">100%</td></tr></tfoot></table></div>
<script>
const budget = { Food: { Dinner: 4200, Cake: 380, Drinks: 1650 }, Place: { 'Village hall': 900, 'Tent if it rains': 1200 }, Music: { Band: 1400, 'Sound and lights': 350 }, Clothes: { 'Two suits': 1100, Alterations: 90 } };
const body = document.querySelector('.u-tt tbody'), sum = group => Object.values(group).reduce((a, b) => a + b, 0), total = Object.values(budget).reduce((a, group) => a + sum(group), 0), pounds = n => `£${n.toLocaleString('en-GB')}`;
const row = (name, cost, level, group, open) => `<tr role="row" aria-level="${level}" data-group="${group}" ${level === 1 ? `tabindex="${group ? -1 : 0}" aria-expanded="${open}"` : open ? '' : 'hidden'}><th scope="row">${level === 1 ? `<button type="button" tabindex="-1">${name}</button>` : name}</th><td class="n">${pounds(cost)}</td><td class="n">${Math.round(cost / total * 100)}%</td></tr>`;
body.innerHTML = Object.entries(budget).map(([name, lines], i) => row(name, sum(lines), 1, i, !i) + Object.entries(lines).map(([line, cost]) => row(line, cost, 2, i, !i)).join('')).join('');
document.querySelector('.u-tt tfoot td').textContent = pounds(total);
const set = (head, open) => { head.ariaExpanded = open; for (const line of body.querySelectorAll(`[data-group="${head.dataset.group}"][aria-level="2"]`)) line.hidden = !open; };
body.addEventListener('click', event => { const head = event.target.closest('[aria-level="1"]'); if (head) set(head, head.ariaExpanded !== 'true'); });
body.addEventListener('keydown', event => {
  const heads = [...body.querySelectorAll('[aria-level="1"]')], head = document.activeElement, next = heads[heads.indexOf(head) + ({ ArrowDown: 1, ArrowUp: -1 }[event.key] ?? NaN)];
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') set(head, event.key === 'ArrowRight');
  else if (event.key === 'Enter' || event.key === ' ') set(head, head.ariaExpanded !== 'true');
  else if (!next) return;
  event.preventDefault(); next?.focus();
});
</script>
```

## Resizable columns
Pull a column to the width you need.
> Build a table of recordings whose columns can be made wider.
- The line between two headings is the handle, with room around it to grab.
- Double-click fits the column to its longest entry.
- With focus on a handle, Left and Right change the width.
- Widths are remembered. Cut-off text can still be read in full.
Avoid: columns that push others off the page without a scrollbar, handles you can only see by accident, shrinking to nothing.
Done: you can read the longest title, then put it back with a double-click.
Also: column resize, resize handle
Stage: half 340
```html
<style>
/*table*/
.u-wide { width: min(34rem, 100%); }
.u-wide .u-table { table-layout: fixed; }
.u-wide :is(th, td) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.u-wide thead th { position: relative; overflow: visible; }
.u-wide thead i { position: absolute; right: -12px; top: 0; z-index: 1; width: 24px; height: 100%; cursor: col-resize; touch-action: none; outline-offset: -6px; }
.u-wide thead i::before { content: ""; position: absolute; left: 10px; top: 10px; bottom: 10px; width: 3px; background: var(--u-edge); border-radius: 2px; }
.u-wide thead i:is(:hover, :focus-visible)::before { background: var(--u-accent); top: 0; bottom: 0; }
</style>
<div class="u-scroll u-wide"><table class="u-table" aria-label="Recordings"><colgroup><col style="width: 190px"><col style="width: 150px"><col></colgroup><thead><tr><th scope="col">Title</th><th scope="col">Who</th><th scope="col">When</th></tr></thead><tbody><tr><td title="The tide clock and the man who winds it">The tide clock and the man who winds it</td><td>Bridget Farrow</td><td>2 Dec</td></tr><tr><td>Eels, mostly</td><td title="Haruki and Fumiko Onishi">Haruki and Fumiko Onishi</td><td>28 Nov</td></tr><tr><td title="What the bell-ringers did in the war">What the bell-ringers did in the war</td><td>Len Askew</td><td>19 Nov</td></tr><tr><td>Bread by post</td><td>Oksana Melnyk</td><td>4 Nov</td></tr></tbody></table></div>
<script>
/*drag-js*/
const table = document.querySelector('.u-wide table'), cols = [...table.querySelectorAll('col')].slice(0, -1); // the last column takes what's left
const put = (i, width) => {
  if (width) cols[i].style.width = `${Math.max(72, Math.round(width))}px`;
  const all = cols.map(col => parseInt(col.style.width));
  table.style.minWidth = `${all.reduce((sum, one) => sum + one, 110)}px`;
  try { localStorage.setItem('widths', all); } catch {}
};
put(0);
try { localStorage.getItem('widths')?.split(',').forEach((width, i) => put(i, +width)); } catch {}
cols.forEach((col, i) => {
  const head = table.tHead.rows[0].cells[i];
  const grip = document.createElement('i'); let from;
  Object.assign(grip, { tabIndex: 0, role: 'separator', ariaLabel: `Width of ${head.textContent}`, ariaOrientation: 'vertical' });
  drag(grip, (event, down) => put(i, from + event.clientX - down.clientX), event => { event.preventDefault(); from = head.offsetWidth; });
  grip.addEventListener('dblclick', () => { col.style.width = '0px'; put(i, Math.max(...[...table.rows].map(row => row.cells[i].scrollWidth)) + 4); });
  grip.addEventListener('keydown', event => { const step = { ArrowLeft: -16, ArrowRight: 16 }[event.key]; if (step) { event.preventDefault(); put(i, head.offsetWidth + step); } });
  head.append(grip);
});
</script>
```

## Table filters
Say what you want in a sentence.
> Build the filters above a list of boats for sale.
- The filters read as a sentence: "Sailing boats in any harbour under £20,000".
- Rows and the count update as each one changes.
- "Start again" appears once anything is set.
- If nothing matches, it says which filter to loosen.
Avoid: a side panel with thirty boxes, an Apply button, filters hidden behind a funnel icon.
Done: you can read the filters out loud and know what's on screen.
Also: filter bar, filter panel, faceted filter
Stage: half 440
```html
<style>
/*btn*/
/*table*/
.u-boats { width: min(32rem, 100%); font: 1.375rem/1.9 var(--u-font); font-weight: 600; letter-spacing: -.02em; color: var(--u-ink); }
.u-boats form { min-height: 5.2rem; }
.u-boats select { appearance: none; field-sizing: content; height: 38px; padding: 0 27px 0 4px; font: inherit; line-height: 1; letter-spacing: inherit; color: var(--u-accent); background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2317191c' stroke-width='2.6'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") right 3px center / 20px no-repeat; border: 0; border-bottom: 3px solid var(--u-accent); border-radius: 0; cursor: pointer; }
.u-boats select:hover { background-color: var(--u-ground); }
.u-boats .u-table { letter-spacing: 0; }
.u-boats p { display: flex; align-items: center; gap: 16px; min-height: 44px; margin: 4px 0; font: 1rem/1.4 var(--u-font); letter-spacing: 0; }
.u-boats p button { padding: 6px 0; font: inherit; color: var(--u-accent); text-decoration: underline; text-underline-offset: 4px; background: none; border: 0; cursor: pointer; }
.u-boats .u-scroll { height: 176px; }
@media (max-width: 480px) { .u-boats .u-table :is(th, td) { padding-inline: 6px; } .u-boats .u-table :is(th, td):first-child { padding-left: 12px; } .u-boats .u-table :is(th, td):last-child { padding-right: 12px; } }
</style>
<div class="u-boats">
  <form>Show <select name="kind" aria-label="Kind"><option value="">any boat</option><option value="Sail">sailing boats</option><option value="Motor">motor boats</option><option value="Rowing">rowing boats</option></select> in <select name="place" aria-label="Harbour"><option value="">any harbour</option><option>Whitby</option><option>Oban</option><option>Falmouth</option></select> under <select name="price" aria-label="Price"><option value="">any price</option><option value="5000">£5,000</option><option value="20000">£20,000</option></select></form>
  <p><span role="status"></span><button type="button">Start again</button></p>
  <div class="u-scroll" tabindex="0" role="region" aria-label="Boats"><table class="u-table"><tbody></tbody></table></div>
</div>
<script>
const boats = [['Kittiwake', 'Sail', 'Whitby', 18500], ['Second Wind', 'Sail', 'Oban', 32000], ['Mabel', 'Rowing', 'Falmouth', 950], ['Pilot 3', 'Motor', 'Whitby', 14200], ['Curlew', 'Sail', 'Falmouth', 4800], ['Dogger', 'Motor', 'Oban', 41000], ['Tern', 'Rowing', 'Whitby', 1200]];
const root = document.querySelector('.u-boats'), form = root.querySelector('form'), said = root.querySelector('[role=status]'), again = root.querySelector('button');
const show = () => {
  const { kind, place, price } = Object.fromEntries(new FormData(form)), tests = { kind: boat => !kind || boat[1] === kind, place: boat => !place || boat[2] === place, price: boat => !price || boat[3] < price };
  const found = boats.filter(boat => Object.values(tests).every(test => test(boat)));
  const loosen = Object.keys(tests).map(name => [name, boats.filter(boat => Object.entries(tests).every(([other, test]) => other === name || test(boat))).length]).sort((a, b) => b[1] - a[1])[0];
  said.textContent = found.length ? `${found.length} of ${boats.length} boats` : loosen[1] ? `None. ${{ kind: 'Any kind of boat', place: 'Any harbour', price: 'Any price' }[loosen[0]]} would give you ${loosen[1]}` : 'None. Try starting again';
  again.style.visibility = kind || place || price ? '' : 'hidden';
  root.querySelector('tbody').innerHTML = found.map(([name, type, where, cost]) => `<tr><th scope="row">${name}</th><td>${type}</td><td>${where}</td><td class="n">£${cost.toLocaleString('en-GB')}</td></tr>`).join('');
};
form.addEventListener('change', show);
again.addEventListener('click', () => { form.reset(); show(); form.elements.kind.focus(); });
form.elements.kind.value = 'Sail'; show();
</script>
```

## Column chooser
Show the columns you use and put the rest away.
> Build the control that picks columns for a table of trees in a park.
- A tick shows or hides a column at once, with the menu still open.
- The name column can't be hidden, and says why.
- The button says how many columns are showing.
- The choice is remembered for this person.
Avoid: a dialog with two lists and arrows between them, hiding columns with no sign that there are more.
Done: someone can find a missing column without asking.
Also: column visibility, show and hide columns, view options
Stage: half 380
Show: #cols
```html
<style>
/*btn*/
/*menu*/
/*table*/
/*tick*/
.u-trees { display: grid; gap: 10px; justify-items: end; width: min(33rem, 100%); }
.u-trees .u-scroll { width: 100%; order: 1; }
.u-trees .u-table { min-width: max-content; }
#cols { position-area: bottom span-left; }
#cols label { display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 0 10px; border-radius: 4px; cursor: pointer; }
#cols label:hover { background: var(--u-panel); }
#cols label:has(:disabled) { color: var(--u-muted); cursor: default; }
#cols :disabled { --u-accent: var(--u-edge); --u-accent-press: var(--u-edge); cursor: default; }
</style>
<div class="u-trees"><button type="button" class="u-btn" popovertarget="cols"></button><div class="u-menu" id="cols" popover role="group" aria-label="Columns"></div><div class="u-scroll" tabindex="0" role="region" aria-label="Trees"><table class="u-table"></table></div></div>
<script>
const names = ['Tree', 'Kind', 'Planted', 'Height', 'Last checked', 'Next to'], rows = [['214', 'Copper beech', '1911', '26 m', 'June', 'Bandstand'], ['215', 'Lime', '1911', '22 m', 'June', 'Bandstand'], ['216', 'Wild cherry', '1998', '9 m', 'March', 'North gate'], ['217', 'Black poplar', '1874', '31 m', 'October', 'River path']];
const root = document.querySelector('.u-trees'), menu = document.getElementById('cols'), table = root.querySelector('table');
let on = [0, 1, 3, 5];
try { on = JSON.parse(localStorage.getItem('tree-columns')) ?? on; } catch {}
menu.innerHTML = names.map((name, i) => `<label><input class="u-tick" type="checkbox" value="${i}" ${on.includes(i) ? 'checked' : ''} ${i ? '' : 'disabled'}>${i ? name : `${name}, always shown`}</label>`).join('');
const draw = () => {
  root.querySelector('button').textContent = `Columns, ${on.length} of ${names.length}`;
  table.innerHTML = `<thead><tr>${on.map(i => `<th scope="col">${names[i]}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${on.map(i => i ? `<td>${row[i]}</td>` : `<th scope="row">${row[i]}</th>`).join('')}</tr>`).join('')}</tbody>`;
};
menu.addEventListener('change', () => { on = [...menu.querySelectorAll('input:checked')].map(box => +box.value); try { localStorage.setItem('tree-columns', JSON.stringify(on)); } catch {} draw(); });
draw();
</script>
```

## Bulk actions
Tick a few, do one thing to all of them.
> Build the list of loans in a tool library, where several can be extended together.
- A bar appears with the count and the actions once something is ticked, in the space the headings had.
- Shift-click ticks everything in between.
- The box at the top ticks what's on screen, and offers the rest separately.
- After acting it says what was done and how to undo it.
Avoid: a bar that pushes the list down, actions that are shown but always grey, "Delete" beside "Extend".
Done: extending three loans takes five clicks and no page change.
Also: batch actions, selection bar
Stage: half 400
```html
<style>
/*btn*/
/*table*/
/*tick*/
.u-loans { width: min(32rem, 100%); }
.u-loans header { display: flex; align-items: center; gap: 5px; min-height: 60px; padding: 0 7px 0 16px; font: 650 1rem/1.3 var(--u-font); color: var(--u-ink); border-bottom: 1px solid var(--u-ink); }
.u-loans header span { flex: 1; padding-left: 8px; white-space: nowrap; }
.u-loans header.on { color: var(--u-on-accent); background: var(--u-accent); }
.u-loans header.on .u-tick { --u-on-accent: var(--u-accent); background: var(--u-ground); border-color: var(--u-ground); box-shadow: none; outline-color: var(--u-ground); }
.u-loans ul { margin: 0; padding: 0; list-style: none; font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-loans li label { display: grid; grid-template-columns: 24px 1fr auto; gap: 14px; align-items: center; min-height: 48px; padding: 0 16px; cursor: pointer; }
.u-loans li + li { border-top: 1px solid var(--u-line); }
.u-loans li:has(:checked) { background: var(--u-tint); }
.u-loans .u-btn { --pad: 8px; min-height: 42px; }
</style>
<div class="u-scroll u-loans"><header><input class="u-tick" type="checkbox" aria-label="Tick all five"><span role="status"></span></header><ul></ul></div>
<script>
const loans = [['Tile cutter', 'Due Friday'], ['Long ladder', 'Due Saturday'], ['Sewing machine', 'Due Saturday'], ['Carpet cleaner', 'Due 2 January'], ['Two spades', 'Due 9 January']];
const root = document.querySelector('.u-loans'), bar = root.querySelector('header'), all = bar.querySelector('input'), said = bar.querySelector('span'), list = root.querySelector('ul');
list.innerHTML = loans.map(([name, due], i) => `<li><label><input class="u-tick" type="checkbox" ${i === 1 || i === 2 ? 'checked' : ''}>${name}<span>${due}</span></label></li>`).join('');
const boxes = [...list.querySelectorAll('input')];
let last = 0;
const show = note => {
  const on = boxes.filter(box => box.checked).length;
  all.checked = on === boxes.length; all.indeterminate = on > 0 && on < boxes.length; bar.classList.toggle('on', on > 0);
  said.textContent = note ?? (on ? `${on} ticked` : 'Five things out on loan');
  for (const button of bar.querySelectorAll('button')) button.remove();
  if (on) bar.insertAdjacentHTML('beforeend', '<button type="button" class="u-btn">Extend</button><button type="button" class="u-btn">Returned</button>');
};
list.addEventListener('click', event => { const at = boxes.indexOf(event.target); if (at < 0) return; if (event.shiftKey) for (let i = Math.min(at, last); i <= Math.max(at, last); i++) boxes[i].checked = event.target.checked; last = at; show(); });
list.addEventListener('change', () => show());
all.addEventListener('change', () => { for (const box of boxes) box.checked = all.checked; show(); });
bar.addEventListener('click', event => {
  if (!event.target.matches('button')) return;
  const done = boxes.filter(box => box.checked), longer = event.target.textContent === 'Extend';
  for (const box of done) { box.checked = false; box.closest('label').lastChild.textContent = longer ? 'A week longer' : 'Back'; }
  show(`${done.length} ${longer ? 'extended by a week' : 'returned'}`); all.focus();
});
show();
</script>
```

## List
A row for each thing, and the whole row is the link.
> Build a list of flats to rent, with a picture, the price and one line of facts.
- The rent is the first thing you read, because that's how people choose.
- One link covers the row, and "Save" is a separate button on top of it.
- Lines, not boxes, keep the rows apart.
- Long names wrap rather than getting cut off.
Avoid: a card for every row, three grey icons with numbers, "View details" on each one.
Done: you can compare five flats without opening any.
Also: list group, item, rows
Stage: half 420
```html
<style>
/*btn*/
.u-flats { width: min(31rem, 100%); margin: 0; padding: 0; list-style: none; font: 1rem/1.35 var(--u-font); color: var(--u-ink); border-top: 2px solid var(--u-ink); }
.u-flats li { position: relative; display: grid; grid-template-columns: 104px 1fr auto; gap: 16px; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--u-ink); }
.u-flats li:hover { background: color-mix(in srgb, var(--u-ground) 45%, transparent); }
.u-flats img { width: 104px; height: 78px; object-fit: cover; border-radius: var(--u-r-control); }
.u-flats a { color: inherit; text-decoration: none; font-size: 1.5rem; line-height: 1.1; font-weight: 800; letter-spacing: -.035em; }
.u-flats a::after { content: ""; position: absolute; inset: 0; }
.u-flats a span { font-size: 1rem; font-weight: 400; letter-spacing: 0; }
.u-flats p { margin: 3px 0 0; }
.u-flats .u-btn { position: relative; margin-right: 8px; }
.u-flats [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: inset 0 3px var(--u-accent-press); }
@media (max-width: 420px) { .u-flats li { grid-template-columns: 84px 1fr auto; gap: 12px; } .u-flats img { width: 84px; } .u-flats a { font-size: 1.25rem; } .u-flats .u-btn { --pad: 10px; margin: 0; } }
</style>
<ul class="u-flats"></ul>
<script>
/*art-js*/
const flats = [[3, '£840', 'Two rooms on Canal Street, free from March'], [7, '£795', 'Top floor, 68 steps and a roof'], [0, '£910', 'Garden flat by the allotments, cats welcome']], list = document.querySelector('.u-flats');
list.innerHTML = flats.map(([n, rent, text], i) => `<li><img alt="" src="${art(n, 208, 156)}"><div><a href="/flats/${i + 1}">${rent}<span> a month</span></a><p>${text}</p></div><button type="button" class="u-btn" aria-pressed="${i === 1}" aria-label="Save, ${rent}, ${text}">${i === 1 ? 'Saved' : 'Save'}</button></li>`).join('');
list.addEventListener('click', event => { if (!event.target.matches('button')) return; const on = event.target.ariaPressed !== 'true'; event.target.ariaPressed = on; event.target.textContent = on ? 'Saved' : 'Save'; });
</script>
```

## Description list
Facts about one thing, with their names.
> Build the facts about one patient on a dentist's screen.
- Labels are quiet and values are strong, in two columns that line up.
- Something that isn't known says "Not asked yet", with a way to add it.
- Numbers people read out can be copied with one press.
- What matters most for safety comes first and stands out.
Avoid: a grid of boxes, labels in capitals, an empty value with a dash.
Done: the allergy is the first thing anyone sees.
Also: key value, definition list, details, properties
Stage: 340
```html
<style>
/*btn*/
.u-facts { width: min(19rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-facts dl { display: grid; grid-template-columns: auto 1fr; margin: 0; }
.u-facts dl > * { margin: 0; padding: 9px 0; border-bottom: 1px solid var(--u-edge); }
.u-facts dt { padding-right: 24px; }
.u-facts dd { font-weight: 650; }
.u-facts dl .first { grid-column: 1 / -1; padding: 10px 14px 12px; margin-bottom: 4px; color: var(--u-ground); background: var(--u-danger); border: 0; border-radius: var(--u-r-control); }
.u-facts .first dd { margin: 0; font-size: 1.5rem; line-height: 1.1; font-weight: 800; letter-spacing: -.03em; }
.u-facts button { min-height: 28px; padding: 0; font: inherit; color: var(--u-accent); text-decoration: underline; text-underline-offset: 4px; background: none; border: 0; cursor: pointer; }
</style>
<div class="u-facts"><dl><div class="first"><dt>Allergy</dt><dd>Penicillin</dd></div><dt>Born</dt><dd>4 May 1961, aged 65</dd><dt>Number</dt><dd><button type="button" data-copy="4857773456" aria-label="Copy the number 485 777 3456">485 777 3456</button></dd><dt>Last seen</dt><dd>11 August, for a filling</dd><dt>Doctor</dt><dd><button type="button">Not asked yet. Add it</button></dd></dl></div>
<script>
document.querySelector('.u-facts').addEventListener('click', async ({ target }) => { const { copy } = target.dataset; if (!copy) return; try { await navigator.clipboard.writeText(copy); const was = target.textContent; target.textContent = 'Copied'; setTimeout(() => { target.textContent = was; }, 1200); } catch { getSelection().selectAllChildren(target); } });
</script>
```

## Virtual list
A hundred thousand rows, and only a few exist.
> Build a list of 100,000 library cards that scrolls without stuttering.
- Only the rows on screen, and a few either side, are in the page.
- The scrollbar has the right length and jumps work.
- You can type a number to go straight to it.
- Screen readers are told the real position of each row.
Avoid: rows of different heights with no plan for it, blank gaps on fast scrolling, using it for 200 rows.
Done: dragging the scrollbar to the end lands on card 100,000.
Also: virtual scroll, windowing, virtualizer
Stage: 400
```html
<style>
/*field*/
.u-many { width: 17.5rem; gap: 10px; }
.u-many > div { height: 270px; overflow: auto; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); outline-offset: -4px; }
.u-many ul { position: relative; margin: 0; padding: 0; list-style: none; }
.u-many li { position: absolute; left: 0; right: 0; display: flex; justify-content: space-between; align-items: center; height: 42px; box-sizing: border-box; padding: 0 16px; border-bottom: 1px solid var(--u-line); }
.u-many li b { font-weight: 650; }
.u-many li.hit { color: var(--u-on-accent); background: var(--u-accent); }
.u-many label { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 12px; }
</style>
<div class="u-field u-many"><label>Go to card<input class="u-input" inputmode="numeric" value="48,210"></label><div tabindex="0" role="region" aria-label="Library cards"><ul></ul></div><p class="u-hint"></p></div>
<script>
const root = document.querySelector('.u-many'), box = root.querySelector('div'), list = root.querySelector('ul'), go = root.querySelector('input'), note = root.querySelector('p'), total = 100000, tall = 42;
const first = ['Ada', 'Bo', 'Cem', 'Dina', 'Ezra', 'Fay', 'Gus', 'Hedda', 'Ivo', 'June', 'Kit'], last = ['Abara', 'Bell', 'Costa', 'Dahl', 'Evans', 'Farouk', 'Gray', 'Holm', 'Ito'];
let hit = -1;
const draw = () => {
  const from = Math.max(0, Math.floor(box.scrollTop / tall) - 4), to = Math.min(total, from + Math.ceil(box.clientHeight / tall) + 8);
  list.innerHTML = Array.from({ length: to - from }, (_, k) => { const i = from + k; return `<li class="${i === hit ? 'hit' : ''}" style="top:${i * tall}px" aria-setsize="${total}" aria-posinset="${i + 1}"><b>${first[i * 7 % 11]} ${last[i * 5 % 9]}</b>${(i + 1).toLocaleString('en-GB')}</li>`; }).join('');
  note.textContent = `${total.toLocaleString('en-GB')} cards, ${to - from} in the page`;
};
const jump = () => { hit = Math.min(total, Math.max(1, parseInt(go.value.replace(/\D/g, '')) || 1)) - 1; go.value = (hit + 1).toLocaleString('en-GB'); box.scrollTop = hit * tall - 96; draw(); };
list.style.height = `${total * tall}px`; // ponytail: browsers cap an element near 33 million px, so past about 700,000 rows scale the scroll position instead
box.addEventListener('scroll', draw, { passive: true });
go.addEventListener('change', jump);
jump();
</script>
```

## Sortable list
Drag into order, or nudge with the keyboard.
> Build the running order for a school concert.
- The handle drags. The others move aside as you pass.
- With focus on a handle, Up and Down move the row.
- The new position is read out: "Choir, 2 of 5".
- The order saves when you let go.
Avoid: dragging as the only way, a row that vanishes while it's held, sorting that also scrolls the page.
Done: moving the last act to first takes one drag or four key presses.
Also: drag and drop, reorder, draggable
Stage: 360
```html
<style>
.u-order { position: relative; width: 17.5rem; max-width: 100%; margin: 0; padding: 0; list-style: none; counter-reset: row; font: 1.0625rem/1.3 var(--u-font); color: var(--u-ink); }
.u-order li { position: relative; display: grid; grid-template-columns: 1.75rem 1fr 44px; align-items: center; height: 48px; margin-bottom: 6px; padding-left: 14px; font-weight: 600; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); box-sizing: border-box; }
.u-order li::before { counter-increment: row; content: counter(row); color: var(--u-muted); font-weight: 400; }
.u-order li.held { z-index: 1; color: var(--u-on-accent); background: var(--u-accent); }
.u-order li.held::before { color: inherit; }
.u-order button { display: grid; place-items: center; height: 46px; padding: 0; color: inherit; background: none; border: 0; cursor: grab; touch-action: none; outline-offset: -5px; }
.u-order button::before { content: ""; width: 18px; height: 2px; background: currentColor; box-shadow: 0 5px, 0 -5px; }
</style>
<ol class="u-order" aria-label="Running order"></ol><span role="status" style="position: absolute; clip-path: inset(50%)"></span>
<script>
/*drag-js*/
const list = document.querySelector('.u-order'), said = document.querySelector('[role=status]'), tall = 54;
list.innerHTML = ['Year 4 recorders', 'Choir', 'Tap dancing', 'Jokes with Ms Bello', 'Everyone sings'].map(name => `<li><span>${name}</span><button type="button" aria-label="Move ${name}"></button></li>`).join('');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const move = (row, to) => {
  const rows = [...list.children], from = rows.indexOf(row);
  if (to < 0 || to >= rows.length || to === from) return;
  rows[to][to > from ? 'after' : 'before'](row);
  for (const other of rows.slice(Math.min(from, to), Math.max(from, to) + 1)) if (other !== row && !still) other.animate({ translate: [`0 ${to > from ? tall : -tall}px`, '0 0'] }, { duration: 160, easing: 'ease-out' });
  said.textContent = `${row.firstChild.textContent}, ${to + 1} of ${rows.length}`;
};
let row, grab;
drag(list, event => {
  const y = event.clientY - grab - list.getBoundingClientRect().top;
  move(row, Math.min(list.children.length - 1, Math.max(0, Math.round(y / tall))));
  row.style.translate = `0 ${y - [...list.children].indexOf(row) * tall}px`;
}, event => {
  row = event.target.closest('button')?.parentElement;
  if (!row) return false;
  grab = event.clientY - row.getBoundingClientRect().top; row.classList.add('held');
}, () => { row.classList.remove('held'); row.style.translate = ''; });
list.addEventListener('keydown', event => { const step = { ArrowUp: -1, ArrowDown: 1 }[event.key], own = event.target.closest('li'); if (step && own) { event.preventDefault(); move(own, [...list.children].indexOf(own) + step); event.target.focus(); } });
</script>
```

## Kanban board
Work moving from left to right.
> Build the board for a furniture workshop: to do, on the bench, ready.
- Cards drag between columns, and a gap shows where one will land.
- With focus on a card, Ctrl and the arrow keys move it.
- "On the bench" holds three at most, and says so when it's full.
- On a phone the columns sit side by side and snap as you swipe.
Avoid: five labels on every card, columns nobody uses, a board for a list of six things.
Done: you can see at a glance what's stuck.
Also: board, task board, trello
Stage: wide 480
```html
<style>
.u-board { display: grid; grid-template-columns: repeat(3, minmax(15rem, 1fr)); gap: 14px; width: 100%; padding-bottom: 6px; overflow-x: auto; scroll-snap-type: x mandatory; font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-board section { display: flex; flex-direction: column; min-height: 380px; padding: 0 10px 10px; background: color-mix(in srgb, var(--u-mark) 55%, var(--u-tint)); border-radius: var(--u-r-panel); scroll-snap-align: start; }
.u-board section.full { background: var(--u-ink); color: #fff; }
.u-board h3 { display: flex; justify-content: space-between; margin: 0; padding: 14px 6px 12px; font-size: 1.1875rem; line-height: 1.2; letter-spacing: -.02em; }
.u-board h3 span { font-size: 1rem; font-weight: 400; letter-spacing: 0; }
.u-board ul { flex: 1; display: grid; gap: 8px; align-content: start; margin: 0; padding: 0; list-style: none; }
.u-board li { padding: 12px 14px 14px; color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); box-shadow: inset 0 -3px var(--u-line); cursor: grab; touch-action: pan-y; user-select: none; }
.u-board li b { display: block; font-size: 1.0625rem; }
.u-board li:focus-visible { outline-color: var(--u-ground); box-shadow: 0 0 0 6px var(--u-accent); }
.u-board li.gap { opacity: .25; border-style: dashed; }
.u-board li.ghost { position: fixed; z-index: 5; margin: 0; box-sizing: border-box; pointer-events: none; rotate: 2deg; }
</style>
<div class="u-board">
  <section data-name="To do"><h3>To do<span></span></h3><ul><li tabindex="0"><b>Two bar stools</b>Ash, for Ngozi, by 14 Jan</li><li tabindex="0"><b>Shelf for the vet</b>Pine, painted</li><li tabindex="0"><b>Mend a cradle</b>Waiting for glue</li></ul></section>
  <section data-name="On the bench" data-most="3"><h3>On the bench<span></span></h3><ul><li tabindex="0"><b>Oak table</b>Second coat on Thursday</li><li tabindex="0"><b>Coffin for a cat</b>Quietly, please</li></ul></section>
  <section data-name="Ready"><h3>Ready<span></span></h3><ul><li tabindex="0"><b>Six coat pegs</b>Collecting on Saturday</li></ul></section>
</div><span role="status" style="position: absolute; clip-path: inset(50%)"></span>
<script>
/*drag-js*/
const board = document.querySelector('.u-board'), lanes = [...board.children], said = document.querySelector('[role=status]');
const count = () => { for (const lane of lanes) { const n = lane.querySelectorAll('li').length, most = +lane.dataset.most; lane.classList.toggle('full', n >= most); lane.querySelector('h3 span').textContent = most ? n >= most ? `${n}, full` : `${n} of ${most}` : n; } };
const room = (lane, card) => !lane.dataset.most || lane.contains(card) || lane.querySelectorAll('li:not(.ghost)').length < lane.dataset.most;
const tell = card => { const lane = card.closest('section'); count(); said.textContent = `${card.firstChild.textContent}, ${lane.dataset.name}, ${[...card.parentElement.children].indexOf(card) + 1} of ${card.parentElement.children.length}`; };
let card, ghost;
drag(board, (event, down) => {
  if (!ghost) {
    if (Math.hypot(event.clientX - down.clientX, event.clientY - down.clientY) < 6) return;
    const { left, top, width } = card.getBoundingClientRect();
    ghost = card.cloneNode(true); ghost.className = 'ghost'; ghost.style.cssText = `left:${left}px;top:${top}px;width:${width}px`; board.append(ghost); card.classList.add('gap');
  }
  ghost.style.translate = `${event.clientX - down.clientX}px ${event.clientY - down.clientY}px`;
  const lane = lanes.find(other => { const box = other.getBoundingClientRect(); return event.clientX >= box.left && event.clientX <= box.right; });
  if (!lane || !room(lane, card)) return;
  const next = [...lane.querySelectorAll('li')].find(other => { const box = other.getBoundingClientRect(); return other !== card && event.clientY < box.top + box.height / 2; });
  lane.querySelector('ul').insertBefore(card, next ?? null); count();
}, event => { card = event.target.closest('li'); if (!card) return false; }, () => { if (!ghost) return; ghost.remove(); ghost = null; card.classList.remove('gap'); tell(card); });
board.addEventListener('keydown', event => {
  const own = event.target.closest('li');
  if (!own || !event.ctrlKey) return;
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key], lane = lanes[lanes.indexOf(own.closest('section')) + step];
  if (lane) room(lane, own) ? lane.querySelector('ul').append(own) : said.textContent = `${lane.dataset.name} is full`;
  else if (event.key === 'ArrowUp') own.previousElementSibling?.before(own);
  else if (event.key === 'ArrowDown') own.nextElementSibling?.after(own);
  else return;
  event.preventDefault(); own.focus(); if (!lane || room(lane, own)) tell(own);
});
count();
</script>
```

## Swipe actions
Slide a row aside to deal with it.
> Build a list of messages where a row can be slid left to file it or right to reply later.
- What will happen shows behind the row, in words, before you let go.
- A short slide springs back. A long one does it.
- Every row also has a button with the same choices.
- Undo stays on screen for a few seconds.
Avoid: swiping as the only way to delete, two actions that look the same, fighting with vertical scrolling.
Done: you can clear five messages with one thumb and get one back.
Also: swipe cell, swipe to delete, swipeable row
Stage: 360
```html
<style>
.u-swipe { width: 18.5rem; max-width: 100%; margin: 0; padding: 0; overflow: hidden; list-style: none; font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-swipe li { position: relative; display: flex; align-items: center; justify-content: space-between; height: 72px; padding: 0 18px; font-weight: 700; color: var(--u-on-accent); background: var(--u-ink); }
.u-swipe li.left { background: var(--u-accent); }
.u-swipe li + li { border-top: 1px solid var(--u-line); }
.u-swipe div { position: absolute; inset: 0; display: grid; grid-template-columns: 1fr auto; align-items: center; padding: 0 4px 0 18px; font-weight: 400; color: var(--u-ink); background: var(--u-ground); touch-action: pan-y; cursor: grab; transition: translate .2s; }
.u-swipe .held div { transition: none; }
.u-swipe b { display: block; }
.u-swipe button { width: 48px; height: 48px; padding: 0; color: inherit; background: none; border: 0; cursor: pointer; }
.u-swipe button svg { width: 24px; height: 24px; fill: currentColor; }
.u-swipe .undo { justify-content: space-between; color: var(--u-ink); background: var(--u-tint); font-weight: 400; }
.u-swipe .undo button { width: auto; font: 650 1rem/1 var(--u-font); text-decoration: underline; text-underline-offset: 4px; }
</style>
<ul class="u-swipe"></ul>
<script>
/*drag-js*/
const list = document.querySelector('.u-swipe');
list.innerHTML = [['Piano tuner', 'I can do Monday or not at all'], ['Mum', 'Did you get the jumper?'], ['Library', 'The Salt Road is in'], ['Dev', 'Bring the big ladder']].map(([who, text]) => `<li><span>Later</span><span>File</span><div><span><b>${who}</b>${text}</span><button type="button" aria-label="File the message from ${who}"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button></div></li>`).join('');
const put = (row, what) => {
  const was = row.innerHTML;
  row.className = 'undo'; row.innerHTML = `<span role="status">${what}</span><button type="button">Undo</button>`;
  const timer = setTimeout(() => row.remove(), 5000);
  row.querySelector('button').addEventListener('click', event => { event.stopPropagation(); clearTimeout(timer); row.className = ''; row.innerHTML = was; row.querySelector('div').style.translate = ''; row.querySelector('button').focus(); }, { once: true });
};
let row, far = 0;
drag(list, (event, down) => { far = event.clientX - down.clientX; if (Math.abs(far) < 6) return; row.classList.toggle('left', far > 0); row.querySelector('div').style.translate = `${far}px`; }, event => { row = event.target.closest('li:not(.undo)'); far = 0; if (!row || event.target.closest('button')) return false; row.classList.add('held'); }, () => { row.classList.remove('held'); Math.abs(far) > row.offsetWidth * .4 ? put(row, far > 0 ? 'Back tomorrow at 9' : 'Filed') : row.querySelector('div').style.translate = ''; });
list.addEventListener('click', event => { const own = event.target.closest('li:not(.undo)'); if (own && event.target.closest('button')) put(own, 'Filed'); });
</script>
```

## Comparison table
Three choices, and only the differences that matter.
> Build the comparison of three sleeping bags in an outdoor shop.
- Names and prices stay in view while the rows scroll.
- A switch hides every row where all three are the same.
- The best value in a row is marked in words, not only in colour.
- Values are facts, such as "1.2 kg", not ticks.
Avoid: a wall of green ticks and red crosses, a "Most popular" ribbon, rows that nobody would choose by.
Done: in ten seconds you know why one costs twice as much.
Also: compare plans, feature comparison
Stage: wide 560
```html
<style>
/*btn*/
/*table*/
/*tick*/
.u-cmp { width: 100%; }
.u-cmp .u-scroll { max-height: 500px; }
.u-cmp .u-table { min-width: 40rem; table-layout: fixed; }
.u-cmp thead th { position: sticky; top: 0; z-index: 1; padding: 14px 16px; vertical-align: bottom; font-weight: 400; }
.u-cmp thead b { display: block; font-size: 1.375rem; line-height: 1.1; font-weight: 800; letter-spacing: -.035em; }
.u-cmp thead label { display: flex; align-items: center; gap: 10px; cursor: pointer; }
.u-cmp :is(th, td):first-child { position: sticky; left: 0; z-index: 2; }
.u-cmp td em { display: block; font-style: normal; color: var(--u-accent); font-weight: 650; }
.u-cmp td { font-weight: 500; }
.u-cmp tr.best td { background: var(--u-tint); }
@media (max-width: 480px) { .u-cmp .u-table { min-width: 28.5rem; } .u-cmp .u-table :is(th, td) { padding-inline: 12px; } .u-cmp thead th:first-child { width: 8rem; } }
</style>
<div class="u-cmp"><div class="u-scroll" tabindex="0" role="region" aria-label="Three sleeping bags"><table class="u-table"><thead><tr><th scope="col"><label><input class="u-tick" type="checkbox" checked>Only what differs</label></th><th scope="col"><b>Fell 5</b>£95</th><th scope="col"><b>Tarn</b>£140</th><th scope="col"><b>Skye 300</b>£210</th></tr></thead><tbody></tbody></table></div></div>
<script>
const rows = [['Warm down to', '5°', '0°', '*−7°'], ['Weight', '1.4 kg', '1.2 kg', '*0.9 kg'], ['Packs to the size of', 'A bucket', 'A loaf', '*A pint glass'], ['Filling', 'Polyester', 'Polyester', 'Duck down'], ['If it gets wet', '*Still warm', '*Still warm', 'Cold until dry'], ['Longest person', '185 cm', '185 cm', '*195 cm'], ['Zip', 'Left', 'Left', 'Left'], ['Guarantee', '3 years', '3 years', '3 years']], marks = { 'Warm down to': 'Warmest', Weight: 'Lightest', 'Packs to the size of': 'Smallest', 'If it gets wet': 'Best in rain', 'Longest person': 'Longest' };
const root = document.querySelector('.u-cmp'), box = root.querySelector('input');
const draw = () => { root.querySelector('tbody').innerHTML = rows.filter(([, ...cells]) => !box.checked || new Set(cells).size > 1).map(([name, ...cells]) => `<tr><th scope="row">${name}</th>${cells.map(text => `<td>${text.replace('*', '')}${text[0] === '*' ? `<em>${marks[name]}</em>` : ''}</td>`).join('')}</tr>`).join(''); };
box.addEventListener('change', draw);
draw();
</script>
```

## Bar list
A ranked list you can read like a chart.
> Build the list of where a museum's visitors heard about it.
- Each name sits on a bar as long as its number.
- They're in order, longest first, and the small ones are grouped as "Everything else".
- Numbers line up on the right.
- Clicking one shows only those visitors.
Avoid: a pie chart, a different colour for every bar, percentages with no totals.
Done: the top two are obvious from across a desk.
Also: ranking, leaderboard, top list
```html
<style>
.u-bar-list { width: min(20rem, 100%); margin: 0; padding: 0; list-style: none; font: 1rem/1.2 var(--u-font); color: var(--u-ink); }
.u-bar-list button { position: relative; display: flex; justify-content: space-between; align-items: center; width: 100%; height: 36px; margin-bottom: 4px; padding: 0 0 0 10px; font: inherit; color: inherit; text-align: left; background: none; border: 0; cursor: pointer; }
.u-bar-list button::before { content: ""; position: absolute; left: 0; top: 0; z-index: -1; width: calc(var(--w) * 82%); height: 100%; background: var(--u-mark); background: light-dark(var(--u-mark), color-mix(in srgb, var(--u-mark) 45%, var(--u-ground))); border-radius: 3px; }
.u-bar-list li { position: relative; z-index: 0; }
.u-bar-list button:hover::before { background: color-mix(in srgb, var(--u-mark), var(--u-ink) 14%); }
.u-bar-list button[aria-pressed="true"] { font-weight: 700; color: var(--u-on-accent); }
.u-bar-list button[aria-pressed="true"]::before { width: 100%; background: var(--u-accent); }
.u-bar-list button b { padding: 0 8px; font-weight: 700; }
</style>
<ul class="u-bar-list" aria-label="How visitors heard about us"></ul>
<script>
const heard = [['A friend told them', 412], ['Walked past', 288], ['The poster at the station', 131], ['Local paper', 74], ['Everything else', 59]], list = document.querySelector('.u-bar-list');
list.innerHTML = heard.map(([name, n]) => `<li><button type="button" aria-pressed="false" style="--w: ${n / heard[0][1]}">${name}<b>${n}</b></button></li>`).join('');
list.addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; const on = button.ariaPressed !== 'true'; for (const other of list.querySelectorAll('button')) other.ariaPressed = false; button.ariaPressed = on; });
</script>
```

## Timeline
What happened, in order, with room to breathe.
> Build the history of a lighthouse in five moments.
- Dates are large, and the gaps between them match the years that passed.
- The line is continuous, and the present day is its end.
- Each moment is one or two sentences and may have a picture.
- It's an ordered list underneath.
Avoid: cards on alternating sides, an icon in a circle for every entry, animation as each scrolls in.
Done: you notice the 80-year gap without reading a number.
Also: history, events
Stage: half 500
```html
<style>
.u-years { width: min(27rem, 100%); margin: 0; padding: 0; list-style: none; font: 1rem/1.45 var(--u-font); color: var(--u-ink); }
.u-years li { position: relative; display: grid; grid-template-columns: 5.5rem 1fr; gap: 48px; padding-bottom: calc(18px + var(--gap) * 1px); }
.u-years li::before { content: ""; position: absolute; left: calc(5.5rem + 21px); top: 12px; bottom: -12px; width: 6px; background: var(--u-accent); }
.u-years li::after { content: ""; position: absolute; left: calc(5.5rem + 14px); top: 6px; width: 20px; height: 20px; box-sizing: border-box; background: var(--u-ground); border: 5px solid var(--u-accent); border-radius: 50%; }
.u-years li:last-child { padding: 0; } .u-years li:last-child::before { display: none; } .u-years li:last-child::after { background: var(--u-accent); }
.u-years time { font-size: 1.875rem; line-height: 1.05; font-weight: 850; letter-spacing: -.05em; text-align: right; }
.u-years p { margin: 4px 0 0; }
</style>
<ol class="u-years">
  <li style="--gap: 10"><time>1826</time><p>First lit on a Tuesday, with twelve oil lamps and a keeper called Marr.</p></li>
  <li style="--gap: 80"><time>1841</time><p>A storm takes the kitchen roof. The light stays on.</p></li>
  <li style="--gap: 34"><time>1923</time><p>Electricity arrives by boat.</p></li>
  <li style="--gap: 12"><time>1984</time><p>The last keepers leave. They forget the kettle.</p></li>
  <li><time>Today</time><p>It runs itself, and you can sleep in the keepers’ rooms.</p></li>
</ol>
```

## Activity feed
Who did what, with the small stuff joined up.
> Build the feed for a shared cookbook that a family edits together.
- Repeated changes by one person become one line: "changed 6 recipes".
- The thing that changed is the link.
- Changes can be undone from here where that makes sense.
- New ones wait behind "2 new" instead of pushing the page down.
Avoid: "User updated entity", a line for every keystroke, faces so small they're dots.
Done: someone back from holiday understands the week in one read.
Also: audit log, activity log, change history
Stage: half 440
```html
<style>
/*btn*/
.u-feed { width: min(27rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-feed ol { margin: 0; padding: 0; list-style: none; }
.u-feed li { display: grid; grid-template-columns: 46px 1fr; gap: 14px; padding: 12px 0; border-bottom: 1px solid var(--u-edge); }
.u-feed img { width: 46px; height: 46px; border-radius: var(--u-r-control); }
.u-feed p { margin: 0; }
.u-feed span { display: block; color: var(--u-muted); }
.u-feed a { font-weight: 600; color: inherit; text-underline-offset: 3px; }
.u-feed q { display: block; margin: 6px 0; padding: 8px 12px; background: var(--u-ground); border-radius: var(--u-r-control); quotes: none; }
.u-feed > .u-btn { width: 100%; margin-bottom: 6px; }
</style>
<div class="u-feed"><button type="button" class="u-btn">2 new since you opened this</button><ol></ol></div>
<script>
/*face-js*/
const root = document.querySelector('.u-feed'), list = root.querySelector('ol');
const line = ([n, text, when]) => `<li><img alt="" src="${face(n)}"><p>${text}<span>${when}</span></p></li>`;
list.innerHTML = [[4, '<b>Aunt Vesna</b> changed 6 recipes, mostly adding garlic', 'This morning'], [9, '<b>Milo</b> wrote on <a href="#">Plum dumplings</a> <q>The dough needs an hour, not ten minutes. Ask me how I know.</q>', 'Yesterday'], [6, '<b>Dad</b> added <a href="#">Soup for when you’re ill</a>', 'Sunday']].map(line).join('');
root.querySelector('button').addEventListener('click', event => { list.insertAdjacentHTML('afterbegin', [[2, '<b>Ana</b> added a photo to <a href="#">Burek</a>', 'Just now'], [4, '<b>Aunt Vesna</b> took the photo off again', 'Just now']].map(line).join('')); event.target.remove(); });
</script>
```

## Comments
A conversation next to the thing it's about.
> Build the comments under a planning drawing.
- Replies sit under what they answer, one level deep.
- Writing happens in place, and what you typed survives a mistake.
- Settled ones fold to a single line.
- Names and times come before the words, and the words are the biggest thing.
Avoid: endless nesting, likes, a rich text toolbar for one sentence.
Done: you can tell what's still open without reading everything.
Also: replies, discussion, notes
Stage: half 500
```html
<style>
/*btn*/
/*field*/
.u-comments { width: min(27rem, 100%); font: 1rem/1.45 var(--u-font); color: var(--u-ink); }
.u-comments article { display: grid; grid-template-columns: 40px 1fr; gap: 12px; }
.u-comments article img { width: 40px; height: 40px; border-radius: var(--u-r-control); }
.u-comments p { margin: 0 0 4px; font-size: 1.0625rem; }
.u-comments header b { margin-right: 8px; }
.u-comments .reply { margin: 14px 0 0 52px; }
.u-comments form { margin: 14px 0 0 52px; }
.u-comments form div { display: flex; gap: 8px; margin-top: 8px; }
.u-comments textarea { padding-top: 10px; }
.u-comments details { margin-bottom: 20px; padding-bottom: 14px; border-bottom: 1px solid var(--u-ink); }
.u-comments summary { cursor: pointer; }
.u-comments details article { margin-top: 12px; }
</style>
<section class="u-comments" aria-label="Comments">
  <details><summary>Settled: door width on the north side</summary><article><img alt="" data-face="6"><div><header><b>Ola</b>last week</header><p>900 mm. A wheelchair fits.</p></div></article></details>
  <article><img alt="" data-face="3"><div><header><b>Grete</b>yesterday</header><p>The stairs land right in front of the boiler. Can they turn the other way?</p></div></article>
  <article class="reply"><img alt="" data-face="6"><div><header><b>Ola</b>20 minutes ago</header><p>They can, but you lose the window seat.</p></div></article>
  <form><textarea class="u-input" rows="2" aria-label="Your reply" placeholder="Reply to Grete and Ola" required></textarea><div><button class="u-btn main">Reply</button><button type="button" class="u-btn">Settle this</button></div></form>
</section>
<script>
/*face-js*/
const root = document.querySelector('.u-comments'), form = root.querySelector('form');
for (const img of root.querySelectorAll('[data-face]')) img.src = face(+img.dataset.face);
form.addEventListener('submit', event => {
  event.preventDefault();
  const row = document.createElement('article'); row.className = 'reply';
  row.innerHTML = `<img alt="" src="${face(10)}"><div><header><b>You</b>just now</header><p></p></div>`;
  row.querySelector('p').textContent = form.querySelector('textarea').value; form.before(row); form.reset();
});
form.querySelector('[type=button]').addEventListener('click', () => { const fold = document.createElement('details'), open = [...root.querySelectorAll(':scope > article')]; fold.innerHTML = '<summary>Settled: which way the stairs turn</summary>'; root.firstElementChild.after(fold); fold.append(...open); form.remove(); });
</script>
```

## Organisation chart
Who asks whom.
> Build the chart for a small theatre of nine people.
- Choosing someone lights up the line from them to the top.
- Everyone has a face, a name and what they do.
- On a phone it becomes an indented list with the same lines.
- It's a nested list underneath, so it reads properly aloud.
Avoid: boxes in five colours, tiny text to fit it all in, a chart you have to drag around to read.
Done: a new volunteer can see who to ask about lights.
Also: org chart, organization chart, hierarchy
Stage: wide 460
```html
<style>
.u-org { width: 100%; font: 1rem/1.25 var(--u-font); color: var(--u-ink); }
.u-org ul { display: flex; justify-content: center; margin: 0; padding: 0; list-style: none; }
.u-org ul ul { position: relative; padding-top: 48px; }
.u-org li { position: relative; display: grid; justify-items: center; align-content: start; padding: 0 9px; }
.u-org ul ul::before { content: ""; position: absolute; left: calc(50% - 1px); top: 0; width: 2px; height: 24px; background: var(--u-ink); }
.u-org ul ul > li::before { content: ""; position: absolute; left: 0; right: 0; top: -24px; height: 2px; background: var(--u-ink); }
.u-org ul ul > li:first-child::before { left: 50%; } .u-org ul ul > li:last-child::before { right: 50%; } .u-org ul ul > li:only-child::before { display: none; }
.u-org ul ul > li::after { content: ""; position: absolute; left: calc(50% - 1px); top: -24px; width: 2px; height: 24px; background: var(--u-ink); }
.u-org button { display: grid; justify-items: center; gap: 2px; width: 132px; padding: 8px 6px 10px; font: inherit; color: inherit; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); cursor: pointer; }
.u-org button:hover { background: var(--u-panel); }
.u-org img { width: 48px; height: 48px; margin-bottom: 3px; border-radius: 50%; }
.u-org li:has([aria-pressed="true"]) > button { color: var(--u-on-accent); background: var(--u-accent); }
@media (max-width: 900px) {
  .u-org ul { display: grid; justify-content: stretch; gap: 8px; } .u-org ul ul { padding: 8px 0 0 22px; margin-left: 24px; } .u-org ul ul::before { display: none; }
  .u-org li { justify-items: stretch; padding: 0; }
  .u-org ul ul > li:nth-child(n)::before { display: block; left: -22px; right: auto; top: -8px; width: 2px; height: calc(100% + 8px); } .u-org ul ul > li:last-child::before { height: 38px; }
  .u-org ul ul > li::after { left: -22px; top: 28px; width: 22px; height: 2px; }
  .u-org button { grid-template-columns: 40px 1fr; justify-items: start; gap: 0 12px; width: 100%; padding: 8px 12px; text-align: left; } .u-org img { grid-row: span 2; width: 40px; height: 40px; margin: 0; }
}
</style>
<nav class="u-org" aria-label="Who’s who"></nav>
<script>
/*face-js*/
const team = ['Imogen', 'Runs the place', 8, [['Kwame', 'Stage', 11, [['Tilda', 'Lights', 2], ['Rafe', 'Sound', 5]]], ['Yusra', 'Front of house', 4, [['Bill', 'Bar', 6], ['Noor', 'Tickets', 14]]], ['Edvin', 'Costumes', 3, [['Pia', 'Wigs', 7]]]]];
const root = document.querySelector('.u-org');
const person = ([name, does, n, under]) => `<li><button type="button" aria-pressed="${name === 'Tilda'}"><img alt="" src="${face(n)}"><b>${name}</b><span>${does}</span></button>${under ? `<ul>${under.map(person).join('')}</ul>` : ''}</li>`;
root.innerHTML = `<ul>${person(team)}</ul>`;
root.addEventListener('click', event => { const button = event.target.closest('button'); if (button) for (const other of root.querySelectorAll('button')) other.ariaPressed = other === button; });
</script>
```

## Rate card
Two things you know, and the price where they cross.
> Build the prices for a village post office, for anybody with a parcel and no idea.
- How heavy goes down the side and how far goes along the top. Yours is where the two lines cross.
- Press any price to go there, or use the arrow keys. All the others stay in sight.
- The heading says it as one sentence, to read out at the counter.
- It tells you when a bit more weight would cost nothing.
Avoid: a form that gives you one price at a time, footnotes, a PDF.
Done: the jumper's gone, with a jar of jam in the sleeve.
Also: price matrix, lookup table, tariff, shipping rates, price grid, price list
Stage: half 560
```html
<style>
/*kit*/
.u-rates { --w: 31rem; } .u-rates h3 { font-size: 1.875rem; } .u-rates table { width: 100%; margin: 14px 0 12px; border-collapse: collapse; table-layout: fixed; } .u-rates th { height: 40px; font-weight: 750; text-align: right; } .u-rates th:first-child { width: 22%; text-align: left; } .u-rates td { padding: 0; border-top: 1px solid; } .u-rates tbody th { border-top: 1px solid; } .u-rates td button { width: 100%; height: 48px; padding: 0 8px 0 0; font: 500 1.0625rem/1 var(--u-font); text-align: right; color: inherit; background: none; border: 0; cursor: pointer; } .u-rates .line { color: #17191c; background: #fffaf0; } .u-rates .line button { font-weight: 700; } .u-rates .here button { font-size: 1.1875rem; font-weight: 850; background: #f8b62b; box-shadow: inset 0 0 0 2.5px #17191c; } .u-rates button:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 2px; } .u-rates thead th.line { padding-right: 8px; font-weight: 850; } .u-rates thead th { padding-right: 8px; } .u-rates > p { min-height: 1.4em; } @media (max-width: 26rem) { .u-rates h3 { min-height: 2.2em; font-size: 1.75rem; } .u-rates thead { font-size: .9375rem; letter-spacing: -.02em; } .u-rates td button { padding-right: 5px; font-size: 1rem; } .u-rates .here button { font-size: 1.0625rem; } .u-rates thead th, .u-rates thead th.line { padding-right: 5px; } }
</style>
<section class="u-box u-rates"><h3 role="status"></h3><table aria-label="Parcel prices"></table><p></p></section>
<script>
const far = [['Dale', 'in the dale'], ['UK', 'anywhere in the UK'], ['Europe', 'to Europe'], ['World', 'to anywhere at all']], heavy = ['500 g', '1 kg', '2 kg', '5 kg', '10 kg'], price = [[3.2, 4.1, 8.9, 14.5], [3.2, 4.9, 11.2, 19], [4.6, 6.4, 14.6, 27.5], [4.6, 8.8, 22.4, 48], [9, 12.5, 36, 82]], pounds = n => `£${n.toFixed(2)}`, root = document.querySelector('.u-rates'), table = root.querySelector('table'); let row = 2, col = 0;
table.innerHTML = `<thead><tr><th scope="col">Up to</th>${far.map(f => `<th scope="col">${f[0]}</th>`).join('')}</tr></thead><tbody>${price.map((p, r) => `<tr><th scope="row">${heavy[r]}</th>${p.map((n, c) => `<td><button type="button" data-row="${r}" data-col="${c}">${n.toFixed(2)}</button></td>`).join('')}</tr>`).join('')}</tbody>`;
const show = focus => { for (const cell of table.querySelectorAll('th, td')) { const r = cell.parentNode.rowIndex - 1, c = cell.cellIndex - 1; cell.className = `${r === row && c <= col || c === col && r <= row ? 'line' : ''} ${r === row && c === col ? 'here' : ''}`; if (cell.firstChild.dataset) cell.firstChild.tabIndex = r === row && c === col ? 0 : -1; } const now = price[row][col], next = price[row + 1]?.[col]; root.querySelector('h3').textContent = `${pounds(now)} for ${heavy[row].replace(' ', '\u00a0')}, ${far[col][1]}`; root.querySelector('p').textContent = next === undefined ? 'Any heavier and it’ll need its own seat.' : next === now ? `You could go up to ${heavy[row + 1]} for nothing.` : `Going up to ${heavy[row + 1]} is another ${pounds(next - now)}.`; if (focus) table.querySelector('.here button').focus({ preventScroll: true }); };
table.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { row = +b.dataset.row; col = +b.dataset.col; show(true); } }); table.addEventListener('keydown', event => { const by = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key]; if (by) { event.preventDefault(); row = Math.max(0, Math.min(4, row + by[0])); col = Math.max(0, Math.min(3, col + by[1])); show(true); } }); show();
</script>
```

## Pivot table
A year of receipts, added up whichever way you ask.
> Build the "what sells when?" table for a bakery with nine hundred receipts and one pencil.
- You say what goes down the side and what goes along the top. That's two menus, in words.
- Each box adds up its receipts. The deeper the blue, the more it took.
- The heading's the biggest one, as a sentence.
- One button swaps the side and the top.
- The totals round the edge always come to the same thing.
Avoid: dragging field names into boxes, "Sum of Amount", pennies.
Done: they've stopped making scones on a Wednesday.
Also: crosstab, cross tabulation, summary table, group by, breakdown
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-pivot { --w: 33rem; } .u-pivot h3 { font-size: 1.75rem; } .u-pivot .ask { display: grid; grid-template-columns: 1fr 1fr auto; align-items: end; gap: 8px; margin: 14px 0; font-weight: 650; } .u-pivot .ask label { display: grid; gap: 4px; } .u-pivot .ask .u-btn { min-height: 46px; } .u-pivot table { width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 3px; } .u-pivot th { height: 34px; padding: 0; font-weight: 750; text-align: left; } .u-pivot thead th:not(:first-child) { text-align: center; } .u-pivot td { height: 46px; padding: 0; font-weight: 700; text-align: center; color: #17191c; background: var(--k); border-radius: 5px; } .u-pivot .sum { font-weight: 850; color: var(--u-ink); background: none; } .u-pivot .top { outline: 3px solid var(--u-ink); } @media (max-width: 26rem) { .u-pivot h3 { min-height: 2.2em; } .u-pivot .ask { grid-template-columns: 1fr 1fr; } .u-pivot .ask .u-btn { grid-column: 1 / -1; } .u-pivot table { font-size: .9375rem; letter-spacing: -.02em; border-spacing: 2px; } .u-pivot thead th:first-child { width: 54px; } }
</style>
<section class="u-box u-pivot"><h3 role="status"></h3><div class="ask"><label>Down the side<select class="u-input"></select></label><label>Along the top<select class="u-input"></select></label><button type="button" class="u-btn">Swap</button></div><table></table></section>
<script>
const sides = { What: ['Pies', 'Bread', 'Scones', 'Cake'], Day: ['Wed', 'Thu', 'Fri', 'Sat'], Who: ['Ruth', 'Bill', 'Ola'] }, receipts = [];
// Nine hundred made-up receipts: how well each thing sells, how busy each day is, and who's good at it.
for (let i = 0; i < 900; i++) { const What = sides.What[[0, 1, 1, 2, 0, 3, 1, 0, 3][i % 9]], Day = sides.Day[[3, 2, 3, 0, 1, 3, 0, 1, 2, 3, 1][i % 11]], Who = sides.Who[[0, 0, 1, 2, 0, 1, 2][i % 7]]; if (What !== 'Scones' || Day !== 'Wed' || i % 5 === 0) receipts.push({ What, Day, Who, took: { Pies: 5, Bread: 3, Scones: 2, Cake: 4 }[What] * (1 + i * 7 % 3) }); }
const root = document.querySelector('.u-pivot'), [side, along] = root.querySelectorAll('select'), table = root.querySelector('table'), pounds = n => n.toLocaleString('en-GB'), day = { Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' }; for (const s of [side, along]) s.innerHTML = Object.keys(sides).map(k => `<option>${k}</option>`).join(''); side.value = 'What'; along.value = 'Day'; let last = ['What', 'Day'];
const show = () => { if (side.value === along.value) [side.value, along.value] = [last[1], last[0]]; last = [side.value, along.value]; const [a, b] = last, sum = (r, c) => receipts.reduce((s, x) => s + ((!r || x[a] === r) && (!c || x[b] === c) ? x.took : 0), 0), cells = sides[a].flatMap(r => sides[b].map(c => [sum(r, c), r, c])), [most, r, c] = cells.reduce((m, x) => x[0] > m[0] ? x : m), said = [r, c].map(k => day[k] ? `on a ${day[k]}` : sides.Who.includes(k) ? `from ${k}` : k).sort((x, y) => sides.What.includes(y) - sides.What.includes(x));
  root.querySelector('h3').textContent = `${said[0][0].toUpperCase()}${said[0].slice(1)}, ${said[1]}: £${pounds(most)}`; table.innerHTML = `<thead><tr><th></th>${sides[b].map(k => `<th scope="col">${k}</th>`).join('')}<th scope="col">All</th></tr></thead><tbody>${sides[a].map(r => `<tr><th scope="row">${r}</th>${sides[b].map(c => { const n = sum(r, c); return `<td class="${n === most ? 'top' : ''}" style="--k: color-mix(in srgb, #2745bd ${Math.round(n / most * 66)}%, #fff)">${pounds(n)}</td>`; }).join('')}<td class="sum">${pounds(sum(r))}</td></tr>`).join('')}<tr><th scope="row">All</th>${sides[b].map(c => `<td class="sum">${pounds(sum(0, c))}</td>`).join('')}<td class="sum">${pounds(sum())}</td></tr></tbody>`; };
side.addEventListener('change', show); along.addEventListener('change', show); root.querySelector('.u-btn').addEventListener('click', () => { [side.value, along.value] = [along.value, side.value]; show(); }); show();
</script>
```

## Stacked table
A table that turns into cards when there's no room.
> Build the list of who's paid for the coach trip, for somebody reading it on a phone in a car park.
- With room it's a table. Without, each row turns into a card and every number keeps its name.
- Nothing's left out, and nothing slides off the side.
- It goes by the room it's got, not by the size of the screen.
- It's still a table to a screen reader, both ways.
- Drag the slider to see where it turns.
Avoid: tiny letters, sliding sideways to find the price, leaving out the column that mattered.
Done: Bill can read it on his phone. He owes £36.
Also: responsive table, mobile table, table to cards, collapsing table, container query
Stage: half 600
```html
<style>
/*kit*/
/*range*/
.u-stacked-table { --w: 32rem; min-height: 540px; } .u-stacked-table h3 { font-size: 1.875rem; } .u-stacked-table label { display: grid; margin: 6px 0 10px; font-weight: 650; } .u-stacked-table .room { width: var(--room, 100%); container-type: inline-size; } .u-stacked-table table { width: 100%; border-collapse: collapse; color: #17191c; background: #fffaf0; border: 2px solid #17191c; } .u-stacked-table :is(th, td) { padding: 12px 14px; text-align: left; border-top: 1px solid #17191c; } .u-stacked-table thead th { font-weight: 850; border: 0; } .u-stacked-table tbody th { font-size: 1.125rem; font-weight: 850; letter-spacing: -.03em; } .u-stacked-table .owes { font-weight: 850; background: #f8b62b; } @container (max-width: 26rem) { .u-stacked-table thead { position: absolute; clip-path: inset(50%); } .u-stacked-table table { background: none; border: 0; } .u-stacked-table tr { display: grid; grid-template-columns: repeat(3, 1fr); margin-bottom: 8px; background: #fffaf0; border: 2px solid #17191c; } .u-stacked-table :is(th, td) { padding: 6px 12px 10px; border: 0; } .u-stacked-table tbody th { grid-column: 1 / -1; padding-bottom: 0; font-size: 1.375rem; } .u-stacked-table td::before { content: attr(data-name); display: block; font-size: .9375rem; font-weight: 500; } } @media (max-width: 26rem) { .u-stacked-table label { display: none; } .u-stacked-table { min-height: 0; } .u-stacked-table h3 { margin-bottom: 12px; } }
</style>
<section class="u-box u-stacked-table"><h3>£54 still to come</h3><label>How much room it’s got<span class="u-range" style="--at: 1"><input type="range" min="300" max="512" value="512"></span></label><div class="room"><table role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader">Who</th><th role="columnheader">Paid</th><th role="columnheader">Owes</th><th role="columnheader">Gets on at</th></tr></thead><tbody role="rowgroup"></tbody></table></div></section>
<script>
const names = ['Who', 'Paid', 'Owes', 'Gets on at'], people = [['Ruth', '£36', 'Nothing', 'The hall'], ['Bill', 'Nothing', '£36', 'The pub'], ['Ola', '£18', 'Nothing', 'The hall'], ['Marnie', '£36', '£18', 'Her gate']], root = document.querySelector('.u-stacked-table'), slide = root.querySelector('input');
root.querySelector('tbody').innerHTML = people.map(p => `<tr role="row">${p.map((t, i) => i ? `<td role="cell" data-name="${names[i]}" class="${i === 2 && t !== 'Nothing' ? 'owes' : ''}">${t}</td>` : `<th role="rowheader">${t}</th>`).join('')}</tr>`).join(''); slide.addEventListener('input', () => { slide.parentNode.style.setProperty('--at', (slide.value - 300) / 212); root.style.setProperty('--room', slide.value === slide.max ? '100%' : `${slide.value}px`); });
</script>
```
