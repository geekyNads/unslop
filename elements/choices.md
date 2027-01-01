---
title: Choosing
order: 3
group: The basics
intro: One of many, some of many, yes or no. Show the choices when there is room, and only hide them behind a click when there isn't.
ink: marigold
cover: choice-cards 540
---

## Checkbox
A yes or no that only counts when the form is sent.
> Build the "keep me signed in" checkbox under a sign-in form.
- The whole line is clickable, not just the box.
- The label is a full phrase that makes sense when it's ticked.
- A second line explains the effect in plain words.
- It's never ticked in advance if it costs money or shares data.
Avoid: a switch in its place, a label that says "Do not", a tick smaller than 20px.
Done: tapping the last word of the label ticks it.
Also: check box, tick box
```html
<style>
/*tick*/
.u-check { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; max-width: 20rem; font: 1rem/1.5 var(--u-font); color: var(--u-ink); cursor: pointer; }
.u-check b { font-weight: 600; }
.u-check small { grid-column: 2; font-size: 1rem; color: var(--u-muted); }
</style>
<label class="u-check"><input class="u-tick" type="checkbox" checked><b>Keep me signed in</b><small>For 30 days on this laptop. Leave it off on a shared computer.</small></label>
```

## Checkbox group
Ticks for a list, with one box that speaks for all of them.
> Build the choice of which weekly emails to get, with a box that turns on all of them.
- The top box shows a dash when only some are ticked.
- Clicking the top box ticks everything. Clicking again clears everything.
- The items are indented under it, so it's clear what it controls.
- A line says how many emails that adds up to.
Avoid: a "select all" link far from the list, a disabled box with no reason, more than about eight items without groups.
Done: unticking one item turns the top box from a tick to a dash.
Also: checklist, check list
Stage: 320
```html
<style>
/*tick*/
.u-set { margin: 0; padding: 0; border: 0; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-set label { display: flex; align-items: center; gap: 12px; min-height: 40px; cursor: pointer; }
.u-set legend + label { font-weight: 650; }
.u-set legend { position: absolute; clip-path: inset(50%); }
.u-set div { margin-left: 11px; padding-left: 24px; border-left: 2px solid var(--u-ink); }
.u-set p { margin: 10px 0 0; color: var(--u-muted); }
</style>
<fieldset class="u-set">
  <legend>Weekly emails</legend>
  <label><input class="u-tick" type="checkbox">Everything</label>
  <div>
    <label><input class="u-tick" type="checkbox" checked>New listings near you</label>
    <label><input class="u-tick" type="checkbox" checked>Price drops</label>
    <label><input class="u-tick" type="checkbox">Selling tips</label>
  </div>
  <p role="status"></p>
</fieldset>
<script>
const set = document.querySelector('.u-set'), [all, ...items] = set.querySelectorAll('input');
const update = () => {
  const on = items.filter(item => item.checked).length;
  all.checked = on === items.length;
  all.indeterminate = on > 0 && !all.checked;
  set.querySelector('p').textContent = on ? `About ${on} email${on === 1 ? '' : 's'} a week` : 'No emails at all';
};
set.addEventListener('change', event => { if (event.target === all) items.forEach(item => { item.checked = all.checked; }); update(); });
update();
</script>
```

## Radio group
All the options in view, one of them picked.
> Build the choice of how to be told about a delayed train.
- Every option is visible. Arrow keys move between them.
- The most common one is chosen already, unless picking for someone would be presumptuous.
- An option that needs more detail shows its field directly underneath.
- The question is the group's label, so it's read out with the options.
Avoid: using it for on and off, options in alphabetical order when one is usual, a dropdown for three choices.
Done: choosing "Text message" opens the number field right under it and nowhere else.
Also: radio buttons, option group
Stage: 320
```html
<style>
/*tick*/
/*field*/
.u-radio { margin: 0; padding: 0; border: 0; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-radio legend { margin-bottom: 8px; padding: 0; font-weight: 650; }
.u-radio label { display: flex; align-items: center; gap: 12px; min-height: 42px; cursor: pointer; }
.u-radio .more { display: none; margin: 2px 0 8px 36px; }
.u-radio label:has(:checked) + .more { display: block; }
</style>
<fieldset class="u-radio">
  <legend>If your train is late, tell me by</legend>
  <label><input class="u-tick" type="radio" name="how">App notification</label>
  <label><input class="u-tick" type="radio" name="how" checked>Text message</label>
  <div class="more"><input class="u-input" type="tel" aria-label="Mobile number" value="07700 900 431"></div>
  <label><input class="u-tick" type="radio" name="how">Email</label>
  <label><input class="u-tick" type="radio" name="how">Don’t tell me</label>
</fieldset>
```

## Choice cards
Options big enough to hold the facts you're choosing between.
> Build the choice between three delivery speeds, each with a day and a price.
- Each option is one large target with a name, the arrival day and the cost lined up.
- The chosen one has a thick border and a filled radio, so it doesn't depend on colour.
- They are radio buttons underneath, so arrow keys work.
- The days are real dates, not "3 to 5 business days".
Avoid: a "Most popular" ribbon, icons of trucks, cards that lift or change size when picked.
Done: you can compare all three prices by looking down one column.
Also: radio cards, checkbox cards, radio tiles
Stage: half 340
```html
<style>
/*tick*/
.u-cards { display: grid; gap: 8px; width: min(28rem, 100%); margin: 0; padding: 0; border: 0; font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-cards legend { margin-bottom: 10px; padding: 0; font-weight: 650; }
.u-cards label { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0 14px; padding: 14px 16px; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-panel); cursor: pointer; }
.u-cards label:has(:checked) { background: var(--u-tint); outline: 2px solid var(--u-accent); outline-offset: -2px; }
.u-cards label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-cards input { grid-row: span 2; }
.u-cards input:focus-visible { outline-color: transparent; }
.u-cards b { font-size: 1.125rem; font-weight: 700; }
.u-cards span { grid-column: 2; color: var(--u-muted); }
.u-cards b:last-child { grid-area: 1 / 3 / 3; }
</style>
<fieldset class="u-cards">
  <legend>When do you need it?</legend>
  <label><input class="u-tick" type="radio" name="speed"><b>Tomorrow</b><span>Thursday 24 December, before noon</span><b>£7.50</b></label>
  <label><input class="u-tick" type="radio" name="speed" checked><b>After Christmas</b><span>Tuesday 29 December</span><b>£3.20</b></label>
  <label><input class="u-tick" type="radio" name="speed"><b>Pick it up</b><span>Hebden Bridge shop, from Monday</span><b>Free</b></label>
</fieldset>
```

## Switch
On or off, and it happens immediately.
> Build three switches for a smart heating app: heating, hot water and away mode.
- Flipping it takes effect at once, with no save button.
- The position and the word both show the state.
- If the change fails, it flips back and says why.
- It's a real checkbox with a switch role, so Space works.
Avoid: a switch inside a form that needs submitting, a bouncing knob, green as the only sign that it's on.
Done: in black and white you can still tell which ones are on.
Also: toggle switch, on and off
Stage: 280
```html
<style>
.u-switches { width: min(17rem, 100%); font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-switches label { display: flex; align-items: center; gap: 12px; padding: 12px 16px; font-weight: 600; cursor: pointer; }
.u-switches label + label { border-top: 1px solid var(--u-line); }
.u-switches span { margin-left: auto; font-weight: 400; color: var(--u-muted); }
/*switch*/
</style>
<div class="u-switches">
  <label>Heating<span>On</span><input class="u-switch" type="checkbox" role="switch" checked></label>
  <label>Hot water<span>On</span><input class="u-switch" type="checkbox" role="switch" checked></label>
  <label>Away mode<span>Off</span><input class="u-switch" type="checkbox" role="switch"></label>
</div>
<script>
document.querySelector('.u-switches').addEventListener('change', ({ target }) => { target.previousElementSibling.textContent = target.checked ? 'On' : 'Off'; });
</script>
```

## Segmented control
Two to four views of the same thing, side by side.
> Build the control that switches a bus timetable between weekdays, Saturday and Sunday.
- The chosen part looks raised out of a sunken track, and it slides to the new place.
- All parts are the same width, so nothing shifts.
- It is a set of radio buttons, so arrow keys and screen readers work.
- The content below changes without scrolling the page.
Avoid: more than four parts, using it to move to another page, labels long enough to wrap.
Done: switching days changes only the times.
Also: segmented button, segments
```html
<style>
.u-seg { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); width: min(21rem, 100%); margin: 0; padding: 4px; box-sizing: border-box; font: 600 1rem/1 var(--u-font); color: var(--u-ink); background: var(--u-panel); border: 1px solid var(--u-edge); border-radius: var(--u-r-panel); box-shadow: inset 0 3px var(--u-line); }
.u-seg::before { content: ""; position: absolute; left: 4px; top: 4px; bottom: 4px; width: calc((100% - 8px) / 3); box-sizing: border-box; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); box-shadow: inset 0 -3px var(--u-line); translate: calc(var(--at, 0) * 100%); transition: translate .18s cubic-bezier(.3, .8, .3, 1); }
.u-seg label { position: relative; display: grid; place-items: center; height: 42px; padding-bottom: 2px; cursor: pointer; }
.u-seg input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-seg:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-seg:has(label:nth-of-type(2) :checked) { --at: 1; }
.u-seg:has(label:nth-of-type(3) :checked) { --at: 2; }
.u-departures { margin: 0; font: 1.25rem/1.6 var(--u-font); color: var(--u-ink); }
</style>
<div class="u-seg" role="radiogroup" aria-label="Day">
  <label><input type="radio" name="d" value="7:12  7:32  7:52  8:12" checked>Weekdays</label>
  <label><input type="radio" name="d" value="8:04  8:34  9:04  9:34">Saturday</label>
  <label><input type="radio" name="d" value="9:20  10:20  11:20">Sunday</label>
</div>
<p class="u-departures" role="status">7:12 &nbsp;7:32 &nbsp;7:52 &nbsp;8:12</p>
<script>
document.querySelector('.u-seg').addEventListener('change', event => { document.querySelector('.u-departures').textContent = event.target.value.replaceAll('  ', ' \u00a0'); });
</script>
```

## Select
A closed box that opens a list, for when space is short.
> Build the "sort by" control above search results on a flat rental site.
- Closed, it shows the current choice. Open, that choice is marked with a tick.
- It opens with Enter, Space or an arrow key, and typing a letter jumps to a match.
- Escape closes it and puts focus back on the button.
- The list is at least as wide as the button.
Avoid: a custom list where a native select would do, grey text for the current choice, more than about ten options without search.
Done: you can change the order without looking away from the results.
Also: dropdown list, picker, select box
Stage: 360
Show: #sort-list
```html
<style>
/*btn*/
/*menu*/
.u-select { justify-content: space-between; min-width: 15rem; text-align: left; }
.u-select span { font-weight: 400; }
.u-menu [aria-selected="true"]::after { content: ""; width: 14px; height: 14px; margin-left: auto; background: currentColor; clip-path: polygon(12% 48%, 0 62%, 38% 98%, 100% 20%, 86% 6%, 37% 70%); }
#sort-list { min-width: 15rem; }
</style>
<button type="button" class="u-btn u-select" popovertarget="sort-list" aria-haspopup="listbox"><span>Sort by <b>newest</b></span><svg viewBox="0 0 24 24"><path d="m7 9 5-5 5 5M7 15l5 5 5-5"/></svg></button>
<div class="u-menu" id="sort-list" popover role="listbox" aria-label="Sort by">
  <button type="button" role="option" aria-selected="true">Newest</button>
  <button type="button" role="option" aria-selected="false">Lowest rent</button>
  <button type="button" role="option" aria-selected="false">Largest</button>
  <button type="button" role="option" aria-selected="false">Closest to work</button>
</div>
<script>
const opener = document.querySelector('.u-select'), list = document.getElementById('sort-list'), options = [...list.children];
opener.addEventListener('keydown', event => { if (event.key.startsWith('Arrow')) { event.preventDefault(); list.showPopover({ source: opener }); } });
list.addEventListener('toggle', event => { if (event.newState === 'open' && document.hasFocus()) list.querySelector('[aria-selected=true]').focus(); });
list.addEventListener('keydown', event => {
  const at = options.indexOf(document.activeElement);
  const next = { ArrowDown: options[at + 1], ArrowUp: options[at - 1], Home: options[0], End: options.at(-1) }[event.key] ?? (event.key.length === 1 && options.find(option => option.textContent.toLowerCase().startsWith(event.key)));
  if (next) { event.preventDefault(); next.focus(); }
});
list.addEventListener('click', event => {
  const chosen = event.target.closest('button');
  options.forEach(option => option.setAttribute('aria-selected', option === chosen));
  opener.querySelector('b').textContent = chosen.textContent.toLowerCase();
  list.hidePopover();
  opener.focus();
});
</script>
```

## Native select
The browser's own list, dressed to match.
> Style a plain select for choosing a shirt size, and leave the list to the browser.
- Use the real element. Only the closed box is styled.
- On phones it opens the system picker.
- Sizes that are sold out are listed but can't be chosen, and say so.
- The first option asks for a choice only when there is no sensible default.
Avoid: rebuilding it in JavaScript for looks, removing the arrow, text smaller than 16px, which makes phones zoom in.
Done: it works with JavaScript turned off.
Also: select element
```html
<style>
/*field*/
</style>
<div class="u-field" style="width: 16rem">
  <label for="size">Size</label>
  <select class="u-input" id="size"><option>XS, chest 84 cm</option><option>S, chest 90 cm</option><option selected>M, chest 96 cm</option><option disabled>L, sold out</option><option>XL, chest 110 cm</option></select>
  <p class="u-hint">Between sizes? Go up one</p>
</div>
```

## Combobox
A field that searches a long list as you type.
> Build the station picker for a train ticket site with a few hundred stations.
- Typing narrows the list. Matches at the start of a word come first.
- The field accepts only stations on the list, and leaving it half-typed puts the last choice back.
- Arrow keys, Enter and Escape work, and the count of matches is read out.
- Focusing the field selects the text, so typing replaces it.
Avoid: showing all the stations at once, matching in the middle of words first, a list that opens over the field.
Done: typing "yor" and Enter picks York, not Great Yarmouth.
Also: autocomplete, typeahead, suggestions
Stage: 360
```html
<style>
/*field*/
/*menu*/
.u-combo { position: relative; align-content: start; min-height: 290px; }
.u-combo .u-menu { position: absolute; top: 80px; left: 0; width: 100%; }
</style>
<div class="u-field u-combo">
  <label for="from">From</label>
  <input class="u-input" id="from" role="combobox" aria-expanded="true" aria-controls="stations" aria-autocomplete="list" autocomplete="off" value="Le">
  <div class="u-menu" id="stations" role="listbox" aria-label="Stations"></div>
</div>
<script>
const stations = ['Leeds', 'Leicester', 'Lewes', 'Leamington Spa', 'Newcastle', 'York', 'Great Yarmouth', 'London Kings Cross', 'Lancaster', 'Nottingham', 'Bristol Temple Meads', 'Hebden Bridge', 'Edinburgh'];
const from = document.getElementById('from'), list = document.getElementById('stations');
let at = 0, chosen = 'Leeds';
const draw = () => {
  const typed = from.value.trim().toLowerCase();
  const found = stations.filter(name => name.toLowerCase().split(' ').some(word => word.startsWith(typed))).sort((a, b) => b.toLowerCase().startsWith(typed) - a.toLowerCase().startsWith(typed)).slice(0, 5);
  list.innerHTML = found.map((name, i) => `<button type="button" role="option" tabindex="-1" id="s${i}" class="${i === at ? 'on' : ''}" aria-selected="${i === at}">${name}</button>`).join('') || '<div style="padding:10px">No station starts with that</div>';
  list.hidden = false; from.ariaExpanded = 'true';
  from.setAttribute('aria-activedescendant', `s${at}`);
};
const close = () => { list.hidden = true; from.ariaExpanded = 'false'; from.value = chosen; };
from.addEventListener('focus', () => from.select());
from.addEventListener('input', () => { at = 0; draw(); });
from.addEventListener('keydown', event => {
  const options = list.querySelectorAll('button'), step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step) { event.preventDefault(); if (!list.hidden) at = (at + step + options.length) % options.length; draw(); }
  if (event.key === 'Enter' && options[at] && !list.hidden) { event.preventDefault(); chosen = options[at].textContent; close(); }
  if (event.key === 'Escape') close();
});
from.addEventListener('blur', close);
list.addEventListener('mousedown', event => { event.preventDefault(); const row = event.target.closest('button'); if (row) { chosen = row.textContent; close(); } });
draw();
</script>
```

## Multi-select
Several from a list, and the box says which.
> Build a filter for choosing which neighbourhoods to search for a flat.
- The closed box names the choices, then "and 2 more" when they don't fit.
- The list stays open while ticking, and closes with Escape or a click outside.
- Ticked ones stay where they are, so the list never reorders under your finger.
- "Clear" removes everything in one go.
Avoid: a wall of removable tags inside the box, holding Ctrl to choose more than one, closing after each tick.
Done: with five chosen the box is the same height as with one.
Also: multiple select, multi combobox, tag picker
Stage: 420
Show: #areas
```html
<style>
/*tick*/
/*btn*/
/*menu*/
.u-multi { justify-content: space-between; width: min(19rem, 100%); text-align: left; }
.u-multi span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#areas { width: anchor-size(width, 19rem); }
#areas label { display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 0 10px; border-radius: 4px; cursor: pointer; }
#areas label:hover { background: var(--u-tint); }
#areas small { margin-left: auto; }
#areas button { padding: 8px 10px; font: inherit; color: var(--u-accent); text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; }
</style>
<button type="button" class="u-btn u-multi" popovertarget="areas"><span></span><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>
<div class="u-menu" id="areas" popover role="group" aria-label="Neighbourhoods">
  <label><input class="u-tick" type="checkbox" checked>Neukölln<small>214</small></label>
  <label><input class="u-tick" type="checkbox">Moabit<small>96</small></label>
  <label><input class="u-tick" type="checkbox" checked>Wedding<small>131</small></label>
  <label><input class="u-tick" type="checkbox">Pankow<small>88</small></label>
  <label><input class="u-tick" type="checkbox">Treptow<small>57</small></label>
  <hr><button type="button">Clear</button>
</div>
<script>
const areas = document.getElementById('areas'), text = document.querySelector('.u-multi span'), boxes = [...areas.querySelectorAll('input')];
const say = () => {
  const names = boxes.filter(box => box.checked).map(box => box.nextSibling.data);
  text.textContent = !names.length ? 'Any neighbourhood' : names.length > 2 ? `${names.slice(0, 2).join(', ')} and ${names.length - 2} more` : names.join(' and ');
};
areas.addEventListener('change', say);
areas.querySelector('button').addEventListener('click', () => { boxes.forEach(box => { box.checked = false; }); say(); });
say();
</script>
```

## Listbox
A short list that's always open.
> Build a list for choosing which of five accounts to pay from, with balances.
- One choice at a time. Up and Down move it, and the choice is made as you move.
- The current choice is filled, not just outlined.
- Numbers line up on the right, so balances can be compared.
- An account without enough money says so instead of failing later.
Avoid: a scroll area showing two and a half rows, zebra stripes, double-clicking to choose.
Done: with the keyboard alone you can move from the first account to the last and always see where you are.
Also: list box, option list
Stage: 320
```html
<style>
.u-list { width: min(20rem, 100%); padding: 5px; box-sizing: border-box; font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-list [role="option"] { display: grid; grid-template-columns: 1fr auto; padding: 9px 12px 10px; border-radius: 5px; cursor: pointer; }
.u-list span { }
.u-list small { grid-column: 1 / -1; font-size: .9375rem; color: var(--u-muted); }
.u-list [aria-selected="true"], .u-list [aria-selected="true"] small { color: var(--u-on-accent); background: var(--u-accent); }
</style>
<div class="u-list" role="listbox" aria-label="Pay from" tabindex="0" aria-activedescendant="a0">
  <div role="option" id="a0" aria-selected="true"><b>Everyday</b><span>£1,204.18</span></div>
  <div role="option" id="a1" aria-selected="false"><b>Bills</b><span>£386.00</span></div>
  <div role="option" id="a2" aria-selected="false"><b>Joint with Sam</b><span>£2,950.40</span></div>
  <div role="option" id="a3" aria-selected="false"><b>Holiday pot</b><span>£41.75</span><small>Not enough for this £64 payment</small></div>
</div>
<script>
const list = document.querySelector('.u-list'), rows = [...list.children];
const pick = row => { if (!row) return; rows.forEach(other => other.setAttribute('aria-selected', other === row)); list.setAttribute('aria-activedescendant', row.id); };
list.addEventListener('click', event => pick(event.target.closest('[role=option]')));
list.addEventListener('keydown', event => {
  const at = rows.findIndex(row => row.ariaSelected === 'true');
  const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: rows.length - 1 }[event.key];
  if (next !== undefined) { event.preventDefault(); pick(rows[next]); }
});
</script>
```

## Cascader
Each choice opens the next column.
> Build the category picker for listing something on a second-hand site, three levels deep.
- Columns sit side by side and earlier choices stay visible.
- Right arrow goes deeper, Left goes back, Up and Down move within a column.
- The full path is written out underneath as you go.
- On a phone one column shows at a time, with the path as the way back.
Avoid: menus that open on hover and vanish, resetting everything when one level changes, more than four levels.
Done: you can see that "Lamps" is inside "Lighting" inside "Home" without going back.
Also: cascade select, nested select
Stage: half 360
```html
<style>
.u-cascade { width: min(34rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-cascade > div { display: flex; height: 220px; overflow-x: auto; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-cascade ul { flex: 1 0 9.5rem; margin: 0; padding: 5px; overflow: auto; list-style: none; }
.u-cascade ul + ul { border-left: 1px solid var(--u-line); }
.u-cascade button { display: flex; justify-content: space-between; align-items: center; width: 100%; min-height: 40px; padding: 0 10px; font: inherit; text-align: left; color: inherit; background: none; border: 0; border-radius: 4px; cursor: pointer; }
.u-cascade button:hover { background: var(--u-tint); }
.u-cascade button.on { color: var(--u-on-accent); background: var(--u-accent); }
.u-cascade button.more::after { content: ""; width: 7px; height: 7px; border: solid currentColor; border-width: 2px 2px 0 0; rotate: 45deg; }
.u-cascade p { margin: 12px 0 0; }
</style>
<div class="u-cascade"><div></div><p role="status"></p></div>
<script>
const tree = { Home: { Lighting: ['Lamps', 'Ceiling lights', 'Candles'], Furniture: ['Chairs', 'Tables', 'Shelves', 'Beds'], Kitchen: ['Pans', 'Knives'] }, Bikes: { 'Whole bikes': ['Road', 'City', 'Children'], Parts: ['Wheels', 'Saddles'] }, Clothes: { Women: ['Coats', 'Shoes'], Men: ['Coats', 'Shoes'], Children: ['Baby', 'School'] }, Books: { Fiction: ['Crime', 'Poetry'], Other: ['Cookery', 'Travel'] } };
const wrap = document.querySelector('.u-cascade > div'), text = document.querySelector('.u-cascade p');
let path = ['Home', 'Lighting', 'Lamps'];
const draw = focus => {
  let level = tree;
  wrap.replaceChildren(...[0, 1, 2].filter(depth => depth <= path.length).map(depth => {
    const names = Array.isArray(level) ? level : Object.keys(level), column = document.createElement('ul');
    for (const name of names) {
      const button = document.createElement('button'), item = document.createElement('li');
      button.type = 'button'; button.textContent = name; button.tabIndex = path[depth] === name || (!path[depth] && name === names[0]) ? 0 : -1;
      button.className = `${path[depth] === name ? 'on' : ''} ${depth < 2 ? 'more' : ''}`;
      button.addEventListener('click', () => { path = [...path.slice(0, depth), name]; draw(depth); });
      item.append(button); column.append(item);
    }
    level = level[path[depth]] ?? {};
    return column;
  }));
  text.textContent = path.length === 3 ? `Listing under ${path.join(', ')}` : 'Keep going to the last column';
  if (focus !== undefined) wrap.children[focus].querySelector('.on')?.focus();
  wrap.scrollLeft = document.hasFocus() ? wrap.scrollWidth : 0;
};
wrap.addEventListener('keydown', event => {
  const item = event.target.closest('li'), column = item.parentElement;
  const next = { ArrowDown: item.nextSibling, ArrowUp: item.previousSibling, ArrowLeft: column.previousSibling, ArrowRight: column.nextSibling }[event.key];
  if (!next) return;
  event.preventDefault();
  (event.key === 'ArrowLeft' || event.key === 'ArrowRight' ? next.querySelector('[tabindex="0"]') : next.firstChild).focus();
});
draw();
</script>
```

## Tree select
Tick a whole branch, or just the leaves you want.
> Build the picker for which parts of a school get a newsletter.
- Ticking a year ticks its classes. A mix shows a dash.
- Branches open and close without changing what's ticked.
- The summary names whole branches ("Year 1") rather than listing every class.
- Search is not needed until there are more than about 30 items.
Avoid: a flat list of 40 classes, lines and folder icons, ticks that only apply to visible rows.
Done: ticking Year 1, then unticking 1B, leaves a dash on the year and one class in the summary.
Also: tree picker
Stage: 420
```html
<style>
/*tick*/
.u-tree-select { width: min(18rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-tree-select > div { position: relative; border-top: 1px solid var(--u-ink); }
.u-tree-select summary { min-height: 46px; list-style: none; cursor: pointer; }
.u-tree-select summary::before { content: ""; position: absolute; right: 8px; top: 16px; width: 8px; height: 8px; border: solid; border-width: 0 2px 2px 0; rotate: 45deg; }
.u-tree-select details[open] > summary::before { rotate: -135deg; top: 20px; }
.u-tree-select label { display: flex; align-items: center; gap: 12px; min-height: 42px; cursor: pointer; }
.u-tree-select > div > label { position: absolute; top: 2px; font-weight: 650; }
.u-tree-select details label { margin-left: 36px; }
.u-tree-select summary span { position: absolute; clip-path: inset(50%); }
.u-tree-select p { margin: 0; padding: 12px 0 0; font-weight: 650; border-top: 1px solid var(--u-ink); }
</style>
<div class="u-tree-select"></div>
<script>
const school = { 'Year 1': ['1A', '1B', '1C'], 'Year 2': ['2A', '2B'], 'Year 3': ['3A', '3B', '3C'] }, root = document.querySelector('.u-tree-select');
root.innerHTML = `${Object.entries(school).map(([year, classes], i) => `<div><label><input class="u-tick" type="checkbox">${year}</label><details ${i ? '' : 'open'}><summary><span>${year} classes</span></summary>${classes.map(name => `<label><input class="u-tick" type="checkbox" value="${name}">${name}</label>`).join('')}</details></div>`).join('')}<p role="status"></p>`;
const update = () => {
  const parts = [...root.querySelectorAll('div')].flatMap(branch => {
    const [year, ...leaves] = branch.querySelectorAll('input'), on = leaves.filter(leaf => leaf.checked);
    year.checked = on.length === leaves.length; year.indeterminate = on.length > 0 && !year.checked;
    return year.checked ? branch.textContent.slice(0, 6) : on.map(leaf => leaf.value);
  });
  root.querySelector('p').textContent = parts.length ? `Send to ${new Intl.ListFormat('en-GB').format(parts)}` : 'Nobody chosen yet';
};
root.addEventListener('change', ({ target }) => {
  if (target.value === 'on') target.closest('div').querySelectorAll('details input').forEach(leaf => { leaf.checked = target.checked; });
  update();
});
root.querySelectorAll('input[value="1A"], input[value="1C"]').forEach(leaf => { leaf.checked = true; });
update();
</script>
```

## Transfer list
Two lists, and things move from one to the other.
> Build the screen for choosing which columns appear in a report, and in what order.
- Tick items on either side, then move them across together.
- The moved items stay ticked on the other side, so a mistake is easy to undo.
- The button says how many will move.
- On a phone the lists stack and the buttons sit between them.
Avoid: double arrows with no words, losing the scroll position, drag and drop as the only way.
Done: you can move three columns across and back with six key presses or fewer after ticking.
Also: dual list, pick list, list builder
Stage: wide 360
```html
<style>
/*tick*/
/*btn*/
.u-move { display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: center; width: min(44rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-move fieldset { align-self: stretch; min-width: 0; min-height: 230px; margin: 0; padding: 6px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-move legend { padding: 0 6px; font-weight: 650; }
.u-move label { display: flex; align-items: center; gap: 12px; min-height: 42px; padding: 0 8px; border-radius: 4px; cursor: pointer; }
.u-move label:hover { background: var(--u-tint); }
.u-move > div { display: grid; gap: 8px; }
.u-move .u-btn { min-width: 8.5rem; }
.u-move .u-btn[aria-disabled="true"] { color: var(--u-muted); background: none; border-style: dashed; box-shadow: inset 0 0 transparent; cursor: default; }
@media (max-width: 600px) { .u-move { grid-template-columns: 1fr; } .u-move fieldset { min-height: 100px; } .u-move > div { display: flex; } .u-move .u-btn { flex: 1; min-width: 0; } }
</style>
<div class="u-move">
  <fieldset><legend>Not in the report</legend></fieldset>
  <div><button type="button" class="u-btn"></button><button type="button" class="u-btn"></button></div>
  <fieldset><legend>In the report</legend></fieldset>
</div>
<script>
const [out, into] = document.querySelectorAll('.u-move fieldset'), [add, drop] = document.querySelectorAll('.u-move button');
const item = (name, on) => { const label = document.createElement('label'); label.innerHTML = `<input class="u-tick" type="checkbox" ${on ? 'checked' : ''}>${name}`; return label; };
const ticked = side => [...side.querySelectorAll('label')].filter(label => label.control.checked);
const update = () => [[add, out, 'Add'], [drop, into, 'Remove']].forEach(([button, side, verb]) => { const count = ticked(side).length; button.textContent = count ? `${verb} ${count}` : verb; button.setAttribute('aria-disabled', !count); });
add.addEventListener('click', () => { into.append(...ticked(out)); update(); });
drop.addEventListener('click', () => { out.append(...ticked(into)); update(); });
document.querySelector('.u-move').addEventListener('change', update);
out.append(...['Postcode', 'Referral', 'Refunds', 'Notes'].map((name, i) => item(name, i === 1 || i === 2)));
into.append(...['Order date', 'Customer', 'Total'].map(name => item(name)));
update();
</script>
```

## Filter chips
Narrow a list with one tap each.
> Build the filters above a list of walks: dog friendly, under 5 miles, step free and has a pub.
- Each chip is on or off and filters straight away.
- A chosen chip gains a tick and a fill, and keeps its width.
- The number of results is stated and updates.
- When nothing fits, name the filter to remove.
Avoid: chips that scroll out of sight with no hint, a separate "Apply" button, leaving an empty screen.
Done: turning on two filters shows only walks that match both.
Also: chip group, choice chips, selectable tags
Stage: half 380
```html
<style>
.u-walks { width: min(30rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-walks > div { display: flex; flex-wrap: wrap; gap: 8px; }
.u-chip { display: inline-flex; align-items: center; height: 40px; padding: 0 14px 0 34px; position: relative; font: 600 1rem/1 var(--u-font); color: inherit; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-control); cursor: pointer; }
.u-chip::before { content: ""; position: absolute; left: 12px; width: 12px; height: 12px; box-sizing: border-box; border: 1px solid var(--u-edge); border-radius: 3px; }
.u-chip[aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); }
.u-chip[aria-pressed="true"]::before { background: currentColor; border: 0; border-radius: 0; clip-path: polygon(12% 48%, 0 62%, 38% 98%, 100% 20%, 86% 6%, 37% 70%); }
.u-walks p { margin: 16px 0 4px; font-weight: 650; }
.u-walks ul { min-height: 150px; margin: 0; padding: 0; list-style: none; }
.u-walks li { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--u-line); }
.u-walks li span { color: var(--u-muted); }
</style>
<div class="u-walks">
  <div role="group" aria-label="Filter walks"></div><p role="status"></p><ul></ul>
</div>
<script>
const walks = [['Malham Cove loop', 4.5, 'dp'], ['Derwent Edge', 9, 'd'], ['Saltaire canal', 3, 'dsp'], ['Brimham Rocks', 2.5, 'ds'], ['Robin Hood’s Bay', 7, 'dp']];
const filters = { 'Dog friendly': walk => walk[2].includes('d'), 'Under 5 miles': walk => walk[1] < 5, 'Step free': walk => walk[2].includes('s'), 'Has a pub': walk => walk[2].includes('p') };
const box = document.querySelector('.u-walks'), on = new Set(['Under 5 miles']);
const draw = () => {
  const found = walks.filter(walk => [...on].every(name => filters[name](walk)));
  box.querySelector('p').textContent = found.length ? `${found.length} walk${found.length === 1 ? '' : 's'}` : `Nothing fits all of these. Try without “${[...on].at(-1)}”`;
  box.querySelector('ul').innerHTML = found.map(([name, miles]) => `<li>${name}<span>${miles} miles</span></li>`).join('');
};
box.firstElementChild.append(...Object.keys(filters).map(name => {
  const chip = document.createElement('button');
  chip.type = 'button'; chip.className = 'u-chip'; chip.textContent = name; chip.ariaPressed = on.has(name);
  chip.addEventListener('click', () => { on.delete(name) || on.add(name); chip.ariaPressed = on.has(name); draw(); });
  return chip;
}));
draw();
</script>
```

## Rating
Five stars you can pick, or take back.
> Build the star rating someone gives a plumber after a job.
- Hovering or arrowing previews the rating, with a word for each: "Poor" to "Excellent".
- Choosing the same star again clears it.
- The stars are radio buttons, so they work from the keyboard.
- Stars are at least 40px on touch screens.
Avoid: half stars for input, yellow stars on white with no outline, submitting the moment a star is touched.
Done: someone using a screen reader hears "4 stars, good" when they move to the fourth.
Also: star rating, stars, rate
```html
<style>
.u-rate { margin: 0; padding: 0; border: 0; font: 1.125rem/1.4 var(--u-font); color: var(--u-ink); }
.u-rate legend { margin-bottom: 6px; padding: 0; font-weight: 650; }
.u-rate div { display: flex; }
.u-rate label { position: relative; padding: 4px; cursor: pointer; }
.u-rate label:first-child { margin-left: -4px; }
.u-rate input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-rate svg { display: block; width: 40px; height: 40px; fill: var(--u-ground); stroke: var(--u-ink); stroke-width: 1.4; stroke-linejoin: round; }
.u-rate div:not(:hover) label:has(~ label :checked, :checked) svg, .u-rate div:hover label:has(~ label:hover) svg, .u-rate label:hover svg { fill: var(--u-mark); }
.u-rate label:has(:focus-visible) { outline: 3px solid var(--u-accent); border-radius: 4px; }
.u-rate p { min-height: 1.4em; margin: 4px 0 0; }
</style>
<fieldset class="u-rate"><legend>How was Karim’s work?</legend><div></div><p role="status"></p></fieldset>
<script>
const words = ['Poor', 'Not great', 'Fine', 'Good', 'Excellent'], row = document.querySelector('.u-rate div'), text = document.querySelector('.u-rate p');
row.innerHTML = words.map((word, i) => `<label><input type="radio" name="stars" value="${i}" aria-label="${i + 1} star${i ? 's' : ''}, ${word.toLowerCase()}" ${i === 3 ? 'checked' : ''}><svg viewBox="0 0 24 24"><path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6l-5.8 3.1 1.1-6.5L2.6 9.6l6.5-.9z"/></svg></label>`).join('');
let chosen = 3;
const say = i => { text.textContent = i < 0 ? 'Not rated yet' : words[i]; };
row.addEventListener('click', ({ target }) => { if (target.type === 'radio' && +target.value === chosen) { target.checked = false; chosen = -1; say(-1); } else if (target.type === 'radio') chosen = +target.value; });
row.addEventListener('change', event => say(+event.target.value));
row.addEventListener('pointerover', event => { const label = event.target.closest('label'); if (label) say(+label.control.value); });
row.addEventListener('pointerleave', () => say(chosen));
say(chosen);
</script>
```

## Rating scale
Zero to ten with words at both ends.
> Build the question "How likely are you to recommend us?" on a one-question survey.
- Eleven equal buttons, zero to ten, in one row. On a phone they wrap into two.
- Both ends are described in words, and the ends mean the same on every question.
- After choosing, one follow-up question appears that fits the score.
- Skipping is allowed.
Avoid: colouring the numbers red to green, smiley faces, asking five more questions after this one.
Done: the colours don't hint at which answer you hope for.
Also: survey question, nps, likert, score
Stage: half 340
```html
<style>
/*field*/
.u-scale { display: grid; gap: 10px; width: min(34rem, 100%); margin: 0; padding: 0; border: 0; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-scale legend { margin-bottom: 12px; padding: 0; font-size: 1.1875rem; font-weight: 650; }
.u-scale [hidden] { display: none; }
.u-scale > div:first-of-type { display: grid; grid-template-columns: repeat(11, 1fr); gap: 4px; }
.u-scale div:first-of-type label { position: relative; display: grid; place-items: center; height: 48px; font-weight: 650; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-control); box-shadow: inset 0 -3px var(--u-line); cursor: pointer; }
.u-scale div:first-of-type label:has(:checked) { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: inset 0 3px var(--u-accent-press); }
.u-scale div:first-of-type label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-scale label input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-scale-why { display: grid; gap: 6px; font-weight: 600; }
.u-scale > p { display: flex; justify-content: space-between; margin: 0; color: var(--u-muted); }
@media (max-width: 480px) { .u-scale > div:first-of-type { grid-template-columns: repeat(6, 1fr); } }
</style>
<fieldset class="u-scale">
  <legend>How likely are you to tell a friend about us?</legend>
  <div></div><p><span>0, not at all</span><span>10, already have</span></p>
  <div class="u-scale-why" hidden><label for="why"></label><input class="u-input" id="why"></div>
</fieldset>
<script>
const [scale, more] = document.querySelectorAll('.u-scale > div');
scale.innerHTML = Array.from({ length: 11 }, (_, i) => `<label><input type="radio" name="score" value="${i}">${i}</label>`).join('');
scale.addEventListener('change', ({ target: { value } }) => { more.hidden = false; more.querySelector('label').textContent = value < 7 ? 'What got in your way?' : value < 9 ? 'What would make it a ten?' : 'What would you tell them?'; });
</script>
```

## Image choice
When a picture explains it better than a word.
> Build the question "Which kitchen is closest to yours?" with four pictures.
- Each picture is a radio button with a short name under it.
- The chosen one gets a thick frame and a tick in the corner. The picture isn't dimmed or tinted.
- Pictures share one shape and crop, so none looks more important.
- "None of these" is a real option.
Avoid: pictures with no names, a zoom effect on hover, a choice that moves to the next page by itself.
Done: you can describe your answer to someone on the phone using the names alone.
Also: picture choice, picture cards
Stage: half 380
```html
<style>
/*tick*/
.u-pics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; width: min(36rem, 100%); margin: 0; padding: 0; border: 0; font: 600 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-pics legend { margin-bottom: 12px; padding: 0; font-size: 1.1875rem; }
.u-pics label { position: relative; display: grid; gap: 8px; cursor: pointer; }
.u-pics img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: var(--u-r-control); }
.u-pics input { position: absolute; top: 8px; right: 8px; }
.u-pics label:has(:checked) img { outline: 4px solid var(--u-accent); outline-offset: 0; }
.u-pics label:has(:focus-visible) img { outline: 4px solid var(--u-accent); outline-offset: 3px; }
@media (max-width: 480px) { .u-pics { grid-template-columns: 1fr 1fr; } }
</style>
<fieldset class="u-pics"><legend>Where would you rather wake up?</legend></fieldset>
<script>
/*art-js*/
document.querySelector('.u-pics').insertAdjacentHTML('beforeend', [['Lake', 5], ['Mountains', 1], ['Old town', 3], ['Hills', 10]].map(([name, n], i) => `<label><img src="${art(n)}" alt=""><input class="u-tick" type="radio" name="place" ${i === 1 ? 'checked' : ''}>${name}</label>`).join(''));
</script>
```

## Permission matrix
Who can do what, in one grid.
> Build the table that sets what editors, reviewers and guests can do in a shared folder.
- Rows are actions, columns are roles, and each crossing is a checkbox.
- Each box has a full name for screen readers, such as "Reviewers can delete".
- Turning on a stronger right turns on the ones it needs.
- Owners have everything, and that's stated rather than shown as ticks nobody can change.
Avoid: green ticks and red crosses, rotated column headings, saving each tick with its own toast.
Done: giving guests "Edit" also gives them "View", and the table says so.
Also: permissions, roles, access table
Stage: half 400
```html
<style>
/*tick*/
.u-rights { width: min(32rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-rights table { width: 100%; border-collapse: collapse; }
.u-rights th { padding: 10px 6px; font-weight: 650; text-align: center; }
.u-rights th:first-child { padding-left: 0; text-align: left; }
.u-rights tbody tr { border-top: 1px solid var(--u-line); }
.u-rights thead { border-bottom: 1px solid var(--u-ink); }
.u-rights tbody th { font-weight: 400; }
.u-rights td { padding: 9px 0; }
.u-rights td input { margin: auto; }
.u-rights p { margin: 14px 0 0; color: var(--u-muted); }
@media (max-width: 420px) { .u-rights th { padding-inline: 3px; } }
</style>
<div class="u-rights">
  <table><thead><tr><th scope="col">In “Planning 2027”</th><th scope="col">Editors</th><th scope="col">Reviewers</th><th scope="col">Guests</th></tr></thead><tbody></tbody></table>
  <p role="status">Owners can do everything, including changing this table.</p>
</div>
<script>
const roles = ['Editors', 'Reviewers', 'Guests'], actions = ['View', 'Comment', 'Edit', 'Share with others', 'Delete'], has = [[1, 1, 1], [1, 1, 0], [1, 0, 0], [1, 0, 0], [0, 0, 0]];
const body = document.querySelector('.u-rights tbody'), note = document.querySelector('.u-rights p');
body.innerHTML = actions.map((action, y) => `<tr><th scope="row">${action}</th>${roles.map((role, x) => `<td><input class="u-tick" type="checkbox" aria-label="${role} can ${action.toLowerCase()}" data-x="${x}" data-y="${y}" ${has[y][x] ? 'checked' : ''}></td>`).join('')}</tr>`).join('');
body.addEventListener('change', ({ target: { dataset: { x, y }, checked } }) => {
  // Each right includes the ones above it, so turning one on or off carries the others along.
  const changed = [...body.querySelectorAll(`[data-x="${x}"]`)].filter(box => (checked ? +box.dataset.y < +y : +box.dataset.y > +y) && box.checked !== checked);
  changed.forEach(box => { box.checked = checked; });
  const list = new Intl.ListFormat('en-GB').format(changed.map(box => actions[box.dataset.y].toLowerCase()));
  note.textContent = changed.length ? `${roles[x]} also ${checked ? 'gained' : 'lost'}: ${list}` : 'Owners can do everything, including changing this table.';
});
</script>
```

## Include or exclude
Must have it, mustn't have it, or don't mind.
> Build the filters for a walks site where people care about two things and hate one.
- Press once for "with", again for "without", and again for "don't mind".
- With and without have different marks as well as different colours.
- The heading's the whole search as a sentence you could say.
- The walks change underneath while you press.
Avoid: two lists of the same tick boxes, "NOT", a tick that might mean either.
Done: a pub, no stiles, four walks.
Also: three-state filter, tri-state, negative filter, must have, without
Stage: half 560
```html
<style>
/*kit*/
.u-with { --w: 32rem; } .u-with h3 { font-size: 1.75rem; } .u-with .chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0; } .u-with .chips button { display: inline-flex; align-items: center; gap: 6px; min-height: 46px; padding: 0 11px 0 8px; font: 700 1rem/1 var(--u-font); color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-with .chips button:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 2px; } .u-with .chips svg { width: 20px; fill: none; stroke: #17191c; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .u-with .yes { background: #c8dc4b !important; } .u-with .no { background: #f2542d !important; } .u-with .no span { text-decoration: line-through; text-decoration-thickness: 2px; } .u-with li { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; border-top: 1px solid; } .u-with li b { font-weight: 750; } .u-with ul { min-height: 192px; } @media (max-width: 26rem) { .u-with h3 { min-height: 2.2em; } }
</style>
<section class="u-box u-with"><h3 role="status"></h3><div class="chips"></div><ul></ul></section>
<script>
const tags = ['a pub', 'a view', 'stiles', 'cows', 'mud'], state = [1, 0, -1, 0, 0], walks = [['Mill Road and back', 2.5, [0]], ['The long way to Ruth’s', 6, [0, 1, 4]], ['Over the top', 9, [1, 2, 3]], ['Round the reservoir', 4, [0, 1]], ['The churchyard', 1, []], ['Bill’s bottom field', 3, [2, 3, 4]], ['River to the bridge', 5, [0, 3, 4]]], root = document.querySelector('.u-with'), chips = root.querySelector('.chips'), and = (a, w) => a.length > 1 ? `${a.slice(0, -1).join(', ')} ${w} ${a.at(-1)}` : a[0], words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
chips.innerHTML = tags.map(t => `<button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg><span>${t[0].toUpperCase() + t.slice(1)}</span></button>`).join('');
const show = () => { const yes = tags.filter((_, i) => state[i] > 0), no = tags.filter((_, i) => state[i] < 0), hits = walks.filter(w => state.every((s, i) => !s || w[2].includes(i) === s > 0)); [...chips.children].forEach((b, i) => { b.className = ['no', '', 'yes'][state[i] + 1]; b.querySelector('path').setAttribute('d', ['M6 6l12 12M18 6L6 18', 'M12 12h.1', 'M4 13l5 6L20 5'][state[i] + 1]); b.ariaLabel = `${tags[i]}: ${['without', 'don’t mind', 'with'][state[i] + 1]}`; }); root.querySelector('h3').textContent = `${words[hits.length]} walk${hits.length === 1 ? '' : 's'}${yes.length ? ` with ${and(yes, 'and')}` : ''}${no.length ? `${yes.length ? ',' : ''} without ${and(no, 'or')}` : ''}`; root.querySelector('ul').innerHTML = hits.slice(0, 4).map(([name, miles]) => `<li><b>${name}</b><span>${miles} mile${miles === 1 ? '' : 's'}</span></li>`).join('') || '<li>Mind one thing less.</li>'; };
chips.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { const i = [...chips.children].indexOf(b); state[i] = { 0: 1, 1: -1, '-1': 0 }[state[i]]; show(); } }); show();
</script>
```

## Priority picker
How soon, and what that means for somebody.
> Build the "how urgent is it?" step on a parish council's repairs form.
- The four steps get taller, so you can see which way it goes without reading.
- They're named after when, not after how cross you are.
- Each one says who'd be told and by when.
- The top one asks you to ring instead, because nobody's reading forms at night.
Avoid: P1 to P4, everything set to high, four coloured flags.
Done: the bench is "whenever", and the wall isn't.
Also: urgency, severity, importance, level, ticket priority
Stage: 520
```html
<style>
/*kit*/
.u-priority h3 { font-size: 1.875rem; } .u-priority .steps { display: grid; grid-template-columns: repeat(4, 1fr); align-items: end; gap: 5px; height: 190px; margin: 16px 0 8px; } .u-priority label { position: relative; display: block; height: calc(25% + var(--i) * 25%); cursor: pointer; } .u-priority input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; appearance: none; background: #fff; border: 2px solid #17191c; border-radius: 8px; cursor: pointer; } .u-priority label:has(~ label :checked) input, .u-priority input:checked { background: var(--k); } .u-priority input:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 2px; } .u-priority .ends { display: flex; justify-content: space-between; font-weight: 650; } .u-priority .say { min-height: 6.6em; margin-top: 14px; padding-top: 12px; border-top: 1px solid; } .u-priority .say b { display: block; margin-bottom: 4px; font-size: 1.5rem; line-height: 1.1; font-weight: 850; letter-spacing: -.04em; }
</style>
<section class="u-box u-priority"><h3 id="u-priority">How soon does it need doing?</h3><div class="steps" role="radiogroup" aria-labelledby="u-priority"></div><div class="ends"><span>It can wait</span><span>It can’t</span></div><p class="say" role="status"></p></section>
<script>
const levels = [['Whenever', 'It goes on the list. Bill does the list on Fridays.'], ['This week', 'Bill gets told today, and it’s done by Sunday.'], ['Today', 'Bill gets a phone call, and he won’t enjoy it.'], ['Right now', 'Don’t send this. Ring 01632 960 411 and somebody’ll come.']], root = document.querySelector('.u-priority'), steps = root.querySelector('.steps');
const show = i => { steps.style.setProperty('--k', ['#c8dc4b', '#f8b62b', '#f39a2e', '#f2542d'][i]); root.querySelector('.say').innerHTML = `<b>${levels[i][0]}</b>${levels[i][1]}`; }; steps.innerHTML = levels.map(([name], i) => `<label style="--i: ${i}"><input type="radio" name="u-priority" value="${i}" aria-label="${name}" ${i === 1 ? 'checked' : ''}></label>`).join(''); steps.addEventListener('change', event => show(+event.target.value)); show(1);
</script>
```
