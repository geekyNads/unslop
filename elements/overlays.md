---
title: Overlays
order: 8
group: The basics
intro: Things that open on top of the page. Each one says why it opened, closes with Escape, and gives you back the spot you were in.
ink: maroon
cover: floating-window 640
---

## Dialog
A short form that has to be settled before you go on.
> Build the dialog for lending a book from someone's own shelves, plus the button that opens it.
- The native dialog element does the work: focus goes to the first field, stays inside, and returns to the button afterwards.
- The heading and the main button use the same verb, and Enter presses the main button.
- Escape, "Not now" and a press outside all close it. What was typed is still there next time.
- On a phone it sits near the top, clear of the keyboard, and long content scrolls inside it.
Avoid: a heading that says "Details", OK and Cancel, a cross as well as a cancel button, a dialog on top of a dialog.
Done: once it closes, the page behind says who has the book and until when.
Also: modal, modal window, popup form
Stage: half 460
Show: #lend
```html
<style>
/*btn*/
/*field*/
.u-lend-book { display: grid; justify-items: start; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-lend-book h3 { margin: 0; font-size: 1.625rem; line-height: 1.15; letter-spacing: -.035em; }
.u-lend-book p { margin: 2px 0 14px; }
.u-lend { box-sizing: border-box; width: min(33rem, calc(100vw - 32px)); max-height: calc(100dvh - 32px); padding: 0; overflow: auto; font: 1rem/1.45 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-lend[open] { display: grid; grid-template-columns: 11rem minmax(0, 1fr); }
.u-lend::backdrop { background: #17191c99; }
.u-lend > svg { width: 100%; height: 100%; background: var(--u-accent); }
.u-lend form { display: grid; gap: 14px; padding: 20px 22px 22px; }
.u-lend h2 { margin: 0; font-size: 1.625rem; line-height: 1.1; letter-spacing: -.035em; }
.u-lend label { display: grid; gap: 5px; font-weight: 600; }
.u-lend footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px; }
@media (max-width: 520px) { .u-lend { margin-top: 16px; } .u-lend[open] { grid-template-columns: 100%; } .u-lend > svg { height: 96px; } .u-lend footer .u-btn { flex: 1; } }
</style>
<div class="u-lend-book"><h3>The Kelp Road</h3><p role="status">On your shelf since 2019</p><button type="button" class="u-btn" id="open-lend">Lend it</button></div>
<dialog class="u-lend" id="lend" aria-labelledby="lend-title">
  <svg viewBox="0 0 176 290" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke="var(--u-tint)" stroke-width="12" stroke-linecap="round"><path d="M22 300c-16-20 16-40 0-60s16-40 0-60"/><path d="M55 300c16-20-16-40 0-60s-16-40 0-60 16-30 4-52"/><path d="M88 300c-16-20 16-40 0-60s16-40 0-60"/><path d="M121 300c16-20-16-40 0-60s-16-40 0-60 16-40 0-58"/><path d="M154 300c-16-20 16-40 0-60s16-40 0-60-12-30-4-44"/></g><g fill="var(--u-on-accent)" font-family="inherit" font-size="37" font-weight="850" letter-spacing="-2"><text x="14" y="42">The Kelp</text><text x="14" y="75">Road</text></g></svg>
  <form method="dialog">
    <h2 id="lend-title">Lend The Kelp Road</h2>
    <label>Who to<input class="u-input" name="who" value="Priya" autocomplete="off" required></label>
    <label>Back by<input class="u-input" name="back" type="date" required></label>
    <footer><button type="button" class="u-btn">Not now</button><button class="u-btn main">Lend it</button></footer>
  </form>
</dialog>
<script>
const box = document.getElementById('lend'), form = box.querySelector('form'), opener = document.getElementById('open-lend');
form.back.min = new Date().toISOString().slice(0, 10);
form.back.valueAsDate = new Date(Date.now() + 21 * 864e5);
opener.addEventListener('click', () => box.showModal());
form.querySelector('[type=button]').addEventListener('click', () => box.close());
// The form fills the box, so a press that lands on the dialog itself was outside it.
box.addEventListener('pointerdown', event => { if (event.target === box) box.close(); });
form.addEventListener('submit', () => {
  document.querySelector('.u-lend-book p').textContent = `With ${form.who.value.trim()} until ${form.back.valueAsDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })}`;
  opener.textContent = 'Change who has it';
});
</script>
```

## Drawer
More room for one thing, without leaving the list.
> Build the panel that opens from the right to edit a booking in a table plan.
- The list stays visible on the left, and the booking being edited stays marked in it.
- It has a title, one column of fields and its buttons fixed at the bottom.
- Closing with unsaved changes asks first.
- On a phone it covers the whole screen.
Avoid: a drawer over a drawer, using it for two fields, a shadow the size of the page.
Done: you can change the time for one table while still seeing the others.
Also: side panel, offcanvas, side sheet, flyout
Stage: half 460
Show: #booking
```html
<style>
/*btn*/
/*field*/
.u-bookings { width: 100%; align-self: start; margin: 0; padding: 0; list-style: none; font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-bookings button { display: grid; grid-template-columns: 3.5rem 1fr; width: 100%; padding: 13px 10px; font: inherit; text-align: left; color: inherit; background: none; border: 0; border-bottom: 1px solid var(--u-edge); cursor: pointer; }
.u-bookings b { font-weight: 750; }
.u-bookings [aria-current] { background: var(--u-ground); }
#booking { position: fixed; inset: 0 0 0 auto; box-sizing: border-box; display: none; grid-template-rows: 1fr auto; width: min(19.5rem, 100vw); height: 100%; max-height: none; margin: 0; padding: 0; color: var(--u-ink); background: var(--u-ground); border: 0; border-left: 1px solid var(--u-ink); }
#booking[open] { display: grid; transition: translate .25s ease-out; @starting-style { translate: 100%; } }
#booking::backdrop { background: #17191c80; }
#booking > div { padding: 22px; overflow: auto; }
#booking h3 { margin: 0 0 4px; font-size: 1.625rem; line-height: 1.1; letter-spacing: -.03em; }
#booking .u-field { gap: 14px; }
#booking label { display: grid; gap: 5px; }
#booking footer { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px 22px; border-top: 1px solid var(--u-ink); }
@media (prefers-reduced-motion: reduce) { #booking[open] { transition: none; } }
</style>
<ul class="u-bookings"><li><button type="button"><b>18:30</b>Adeyemi, 4</button></li><li><button type="button" aria-current="true"><b>19:00</b>Lindqvist, 2</button></li><li><button type="button"><b>19:15</b>Moretti, 6</button></li><li><button type="button"><b>20:00</b>Walk-ins, 8</button></li><li><button type="button"><b>20:30</b>Sato, 3</button></li></ul>
<dialog id="booking" aria-labelledby="who">
  <div><form method="dialog" id="edit" class="u-field"><h3 id="who">Lindqvist</h3><label>Time<input class="u-input" name="time" type="time" value="19:00"></label><label>People<input class="u-input" name="people" inputmode="numeric" value="2"></label><label>Note<textarea class="u-input" name="note" rows="3" style="padding-top: 10px">Birthday. Window table if there is one.</textarea></label></form></div>
  <footer><button type="button" class="u-btn">Close</button><button class="u-btn main" form="edit">Save</button></footer>
</dialog>
<script>
const drawer = document.getElementById('booking'), form = document.getElementById('edit'), rows = [...document.querySelectorAll('.u-bookings button')];
let before = JSON.stringify([...new FormData(form)]), row = rows[1];
rows.forEach(button => button.addEventListener('click', () => {
  row = button; rows.forEach(other => { other.ariaCurrent = other === row ? 'true' : null; });
  const [name, people] = row.lastChild.data.split(', ');
  document.getElementById('who').textContent = name; form.time.value = row.firstChild.textContent; form.people.value = people; form.note.value = '';
  before = JSON.stringify([...new FormData(form)]);
  drawer.showModal();
}));
const safe = () => JSON.stringify([...new FormData(form)]) === before || confirm('Close without saving your changes?');
form.addEventListener('submit', () => { row.firstChild.textContent = form.time.value; row.lastChild.data = `${document.getElementById('who').textContent}, ${form.people.value}`; before = JSON.stringify([...new FormData(form)]); });
// Enter presses a form's first submit button, so Close isn't one.
drawer.querySelector('footer [type=button]').addEventListener('click', () => { if (safe()) drawer.close(); });
drawer.addEventListener('cancel', event => { if (!safe()) event.preventDefault(); });
drawer.addEventListener('close', () => row.focus());
</script>
```

## Bottom sheet
Pulls up from the edge, as far as you need.
> Build the sheet over a map that shows the café you tapped.
- It rests at three heights: a peek, half, and nearly full.
- It follows your finger and settles at the nearest height.
- The map can still be moved while it's at a peek.
- The handle is a button too, so it works without dragging.
Avoid: a sheet that closes when you meant to scroll, dimming the map, hiding the name under the fold.
Done: a small flick shows the opening hours and another small flick puts it away.
Also: bottom drawer, half sheet
Stage: 440
```html
<style>
/*btn*/
.u-ground { position: relative; width: 18rem; max-width: 100%; height: 390px; overflow: hidden; border: 1px solid var(--u-ink); border-radius: 18px; }
.u-ground > svg { position: absolute; inset: 0; width: 100%; height: 100%; background: #e7ead9; }
.u-pull { position: absolute; left: 0; right: 0; top: 100%; height: 350px; box-sizing: border-box; padding: 0 20px; font: 1rem/1.45 var(--u-font); color: var(--u-ink); background: var(--u-ground); border-top: 1px solid var(--u-ink); border-radius: 14px 14px 0 0; translate: 0 calc(var(--up) * -1px); transition: translate .28s cubic-bezier(.2, .8, .2, 1); touch-action: none; }
.u-pull.held { transition: none; }
.u-pull > button:first-child { display: grid; place-items: center; width: 100%; height: 30px; padding: 0; background: none; border: 0; cursor: grab; }
.u-pull > button:first-child::before { content: ""; width: 44px; height: 6px; background: var(--u-edge); border-radius: 3px; }
.u-pull h3 { margin: 0; font-size: 1.5rem; line-height: 1.15; letter-spacing: -.03em; }
.u-pull p { margin: 2px 0 14px; }
.u-pull dl { display: grid; grid-template-columns: auto 1fr; gap: 6px 20px; margin: 0 0 16px; }
.u-pull dd { margin: 0; text-align: right; }
.u-pull .u-btn { width: 100%; margin-bottom: 16px; }
</style>
<div class="u-ground">
  <svg viewBox="0 0 288 390" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-10 250C60 230 90 170 300 190V120C190 100 100 130-10 90z" fill="#a9d4ee"/><path d="M40-10 90 400M-10 40l310 40M190-10l-30 410M-10 300l310-40M250-10l20 400" stroke="#fff" stroke-width="12"/><path d="M190-10l-30 410" stroke="#f8d47a" stroke-width="16"/><path d="M178 158s-24-22-24-40a24 24 0 0 1 48 0c0 18-24 40-24 40z" fill="#7b1832"/><circle cx="178" cy="118" r="8" fill="#fff"/></svg>
  <section class="u-pull" aria-label="Café Otter"><button type="button" aria-expanded="true" aria-label="Show more or less"></button><h3>Café Otter</h3><p>Open until 17:00, 4 minutes’ walk</p><button type="button" class="u-btn main">Walk there</button><dl><dt>Weekdays</dt><dd>7:30 to 17:00</dd><dt>Saturday</dt><dd>9:00 to 16:00</dd><dt>Sunday</dt><dd>Closed</dd><dt>Phone</dt><dd>01632 960204</dd></dl></section>
</div>
<script>
/*drag-js*/
const sheet = document.querySelector('.u-pull'), grip = sheet.querySelector('button'), stops = [98, 172, 330];
let up = stops[1], from, moved;
const put = to => { up = to; sheet.style.setProperty('--up', up); grip.ariaExpanded = up > stops[0]; };
drag(sheet, (event, down) => { moved = Math.abs(event.clientY - down.clientY) > 6; put(Math.min(340, Math.max(60, from - (event.clientY - down.clientY)))); }, event => {
  if (event.target.matches('.u-btn')) return false;
  from = up; moved = false; sheet.classList.add('held');
}, () => {
  sheet.classList.remove('held');
  if (!moved) return;
  const way = Math.sign(up - from), next = stops.filter(stop => way > 0 ? stop > from : stop < from);
  // A small flick is enough to reach the next height; a long pull goes wherever it was let go.
  put(Math.abs(up - from) < 70 && next.length ? (way > 0 ? next[0] : next.at(-1)) : stops.reduce((a, b) => Math.abs(b - up) < Math.abs(a - up) ? b : a));
});
grip.addEventListener('click', event => { if (!moved || !event.detail) put(stops[(stops.indexOf(up) + 1) % stops.length] ?? stops[1]); });
put(up);
</script>
```

## Popover
A note that points at what it's about.
> Build the note that explains one line on an electricity bill.
- It opens on a click and points to the line it explains.
- It stays inside the screen, and flips above when there's no room below.
- It can hold a link or a button, and Tab reaches them.
- Clicking elsewhere or pressing Escape closes it.
Avoid: opening on hover when it holds a link, a title that repeats the button, putting essential terms in here.
Done: the arrow still points at the line when the note flips.
Also: popup, popper, toggletip
Stage: 360
Show: #why
```html
<style>
.u-bill { display: grid; grid-template-columns: 1fr auto; width: min(18rem, 100%); font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); border-bottom: 2px solid var(--u-ink); }
.u-bill > * { margin: 0; padding: 10px 0; border-top: 1px solid var(--u-edge); }
.u-bill button { padding: 0; font: inherit; color: inherit; text-decoration: underline dotted; text-underline-offset: 5px; background: none; border: 0; cursor: help; }
#why { position-area: bottom span-right; position-try-fallbacks: flip-block; box-sizing: border-box; width: 17rem; margin: 14px 0 14px -14px; padding: 14px 16px; overflow: visible; font: 1rem/1.45 var(--u-font); color: var(--u-ground); background: var(--u-ink); border: 0; border-radius: var(--u-r-panel); }
#why::before { content: ""; position: absolute; left: 46px; top: -8px; width: 18px; height: 18px; background: var(--u-ink); rotate: 45deg; z-index: -1; }
#why.above::before { top: auto; bottom: -8px; }
#why p { margin: 0 0 8px; }
#why a { color: inherit; text-underline-offset: 4px; }
</style>
<div class="u-bill"><span>212 units</span><span>£57.24</span><span><button type="button" popovertarget="why">Standing charge</button></span><span>£18.30</span></div>
<div id="why" popover><p>What it costs to keep you connected, even if you use nothing. Yours is 61p a day.</p><a href="/charges">How it’s set</a></div>
<script>
// Move the arrow when the note has flipped above its line.
const why = document.getElementById('why'), line = document.querySelector('.u-bill button');
why.addEventListener('toggle', () => why.classList.toggle('above', why.getBoundingClientRect().top < line.getBoundingClientRect().top));
</script>
```

## Tooltip
The name of a button that has no words.
> Build the names for four icon buttons in a photo editor.
- It shows after half a second under the mouse, and at once on keyboard focus.
- Once one is showing, the next shows with no wait.
- It says the name and the shortcut, and nothing else.
- Escape hides it, and the button has the same name for screen readers.
Avoid: tooltips on words that already explain themselves, anything clickable inside, a tooltip as the only place for a rule.
Done: moving along the row names every button in turn.
Also: tip, balloon, hint
Show: #tip
```html
<style>
/*btn*/
.u-photo-tools { display: flex; margin-top: 40px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); }
.u-photo-tools button { display: grid; place-items: center; width: 56px; height: 52px; padding: 0; color: var(--u-ink); background: none; border: 0; cursor: pointer; }
.u-photo-tools button + button { border-left: 1px solid var(--u-line); }
.u-photo-tools button:hover { background: var(--u-tint); }
.u-photo-tools svg { width: 24px; height: 24px; }
#tip { position-area: top; margin: 0 0 10px; padding: 8px 12px; overflow: visible; font: 600 1rem/1.2 var(--u-font); color: var(--u-ground); background: var(--u-ink); border: 0; border-radius: 4px; pointer-events: none; }
#tip::after { content: ""; position: absolute; left: calc(50% - 6px); bottom: -5px; width: 12px; height: 12px; background: var(--u-ink); rotate: 45deg; }
#tip kbd { margin-left: 8px; font: inherit; font-weight: 400; opacity: .8; }
</style>
<div class="u-photo-tools" role="toolbar" aria-label="Photo">
  <button type="button" aria-label="Crop" data-key="C"><svg class="u-icon" viewBox="0 0 24 24"><path d="M7 3v14h14M3 7h14v14"/></svg></button>
  <button type="button" aria-label="Turn left" data-key="L" popovertarget="tip" popovertargetaction="show"><svg class="u-icon" viewBox="0 0 24 24"><path d="M4 4v6h6M4.5 10a8 8 0 1 1-.5 5"/></svg></button>
  <button type="button" aria-label="Brighter" data-key="B"><svg class="u-icon" viewBox="0 0 24 24"><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg></button>
  <button type="button" aria-label="Compare" data-key="Space"><svg class="u-icon" viewBox="0 0 24 24"><path d="M4 5h16v14H4zM12 3v18M7 9h2M7 13h2"/></svg></button>
</div>
<div id="tip" popover="manual" role="presentation">Turn left<kbd>L</kbd></div>
<script>
const bar = document.querySelector('.u-photo-tools'), tip = document.getElementById('tip');
let wait, warm = 0;
const show = button => { clearTimeout(wait); tip.innerHTML = `${button.ariaLabel}<kbd>${button.dataset.key}</kbd>`; if (tip.matches(':popover-open')) tip.hidePopover(); tip.showPopover({ source: button }); };
const hide = () => { clearTimeout(wait); if (tip.matches(':popover-open')) { tip.hidePopover(); warm = Date.now(); } };
for (const button of bar.children) {
  button.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') wait = setTimeout(show, Date.now() - warm < 400 ? 0 : 500, button); });
  button.addEventListener('focus', () => { if (button.matches(':focus-visible')) show(button); });
  for (const type of ['pointerleave', 'blur']) button.addEventListener(type, hide);
}
document.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
</script>
```

## Hover card
Who that is, without leaving the sentence.
> Build the card that appears over a person's name in the minutes of a meeting.
- It waits a moment before opening, and stays while the pointer is on it.
- Keyboard focus on the name opens it too.
- It answers the likely question: what they do and how to reach them.
- The name is still a normal link to their page.
Avoid: opening the moment the pointer passes, follower counts, anything you can only get from the card.
Done: moving the pointer from the name onto the card doesn't close it.
Also: preview card, link preview, profile card
Stage: 340
Show: #card
```html
<style>
/*btn*/
.u-hover-card { margin: 0; width: min(18rem, 100%); font: 1.125rem/1.6 var(--u-font); color: var(--u-ink); }
.u-hover-card a { white-space: nowrap; font-weight: 650; color: var(--u-accent); text-underline-offset: 4px; anchor-name: --who; }
#card { position-anchor: --who; position-area: bottom; position-try-fallbacks: flip-block; box-sizing: border-box; width: 17.5rem; margin: 10px 16px; padding: 0; overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
#card:popover-open { display: grid; grid-template-columns: 92px 1fr; }
#card img { width: 92px; height: 100%; object-fit: cover; }
#card div { padding: 14px 16px; }
#card b { display: block; font-size: 1.1875rem; letter-spacing: -.01em; }
#card p { margin: 0; }
#card a { grid-column: 1 / -1; padding: 12px 16px; font-weight: 600; color: var(--u-accent); border-top: 1px solid var(--u-ink); }
</style>
<p class="u-hover-card">The drain in the yard is still blocked. The council will hear about it from <a href="/people/tomasz">Tomasz Wrona</a>.</p>
<div id="card" popover="manual"><img alt=""><div><b>Tomasz Wrona</b><p>Looks after the building. In on Mondays and Thursdays.</p></div><a href="tel:+441632960118">Call 01632 960118</a></div>
<script>
/*face-js*/
const link = document.querySelector('.u-hover-card a'), card = document.getElementById('card');
card.querySelector('img').src = face(5);
let wait;
const show = () => { if (!card.matches(':popover-open')) card.showPopover(); }, hide = () => { if (card.matches(':popover-open')) card.hidePopover(); };
for (const el of [link, card]) {
  el.addEventListener('pointerenter', event => { clearTimeout(wait); if (event.pointerType === 'mouse') wait = setTimeout(show, 350); });
  el.addEventListener('pointerleave', () => { clearTimeout(wait); wait = setTimeout(hide, 250); });
}
link.addEventListener('focus', () => { if (link.matches(':focus-visible')) show(); });
document.addEventListener('focusin', event => { if (event.target !== link && !card.contains(event.target)) hide(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
</script>
```

## Lightbox
The picture as big as it goes, and the next one.
> Build the viewer for the photos of a cottage to rent.
- Clicking a small picture opens it large. Arrow keys and swipes move on.
- The caption and "3 of 6" stay readable over any photo.
- Closing it puts focus back on the picture you ended with.
- The next photo is loaded before it's asked for.
Avoid: a strip of thumbnails that covers the photo, opening a photo that isn't any bigger, zoom that can't be undone.
Done: you can go through all six and close it without touching the mouse.
Also: image viewer, image zoom, photo viewer
Stage: half 440
Show: #big
```html
<style>
/*btn*/
.u-thumbs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: min(26rem, 100%); }
.u-thumbs button { padding: 0; line-height: 0; background: none; border: 0; border-radius: var(--u-r-control); overflow: hidden; cursor: zoom-in; }
.u-thumbs img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
#big { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; color: #fff; background: #17191c; border: 0; font: 1.0625rem/1.4 var(--u-font); }
#big[open] { display: grid; grid-template-rows: 1fr auto; }
#big img { width: 100%; height: 100%; min-height: 0; object-fit: cover; touch-action: pan-y; }
#big footer { display: flex; align-items: center; gap: 8px; padding: 12px 16px; }
#big p { flex: 1; margin: 0; }
#big p b { display: block; }
#big footer .u-btn { --pad: 12px; }
@media (max-width: 480px) { #big footer { flex-wrap: wrap; } #big p { flex: 1 0 100%; } #big footer .u-btn:last-child { margin-left: auto; } }
</style>
<div class="u-thumbs"></div>
<dialog id="big" aria-label="Photos of the cottage"><img alt=""><footer><p aria-live="polite"></p><button type="button" class="u-btn" aria-label="Photo before"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" class="u-btn" aria-label="Next photo"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button><button type="button" class="u-btn">Close</button></footer></dialog>
<script>
/*art-js*/
const thumbs = document.querySelector('.u-thumbs'), big = document.getElementById('big'), photo = big.querySelector('img'), [back, on, shut] = big.querySelectorAll('button');
const photos = [[0, 'The view from the kitchen'], [2, 'The landing stage, two minutes’ walk'], [3, 'The street, on market day'], [5, 'From the top bedroom'], [1, 'Up the valley'], [7, 'Looking back from the ridge']];
thumbs.innerHTML = photos.map(([n, text]) => `<button type="button" aria-label="${text}"><img alt="" src="${art(n, 400, 300)}"></button>`).join('');
let at = 1;
const show = next => { at = (next + photos.length) % photos.length; photo.src = art(photos[at][0], 1200, 800); photo.alt = photos[at][1]; big.querySelector('p').innerHTML = `<b>${photos[at][1]}</b>${at + 1} of ${photos.length}`; new Image().src = art(photos[(at + 1) % photos.length][0], 1200, 800); };
[...thumbs.children].forEach((button, i) => button.addEventListener('click', () => { show(i); big.showModal(); }));
back.addEventListener('click', () => show(at - 1)); on.addEventListener('click', () => show(at + 1)); shut.addEventListener('click', () => big.close());
big.addEventListener('keydown', event => { const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]; if (step) show(at + step); });
big.addEventListener('close', () => thumbs.children[at].focus());
photo.addEventListener('pointerdown', down => { photo.setPointerCapture(down.pointerId); photo.addEventListener('pointerup', event => { const far = event.clientX - down.clientX; if (Math.abs(far) > 40) show(at - Math.sign(far)); }, { once: true }); });
photo.draggable = false;
show(at);
</script>
```

## Tour
Points at the real thing, one step at a time.
> Build a three-step tour of a new timetable screen for a gym.
- The thing being explained stays bright and the rest goes dark.
- Each note is one or two sentences, with "2 of 3" and a way out.
- The highlighted button can be used, and using it moves on.
- It never comes back once it's been closed.
Avoid: starting a tour before someone has looked around, ten steps, notes that point at nothing.
Done: someone can leave at any step, and can find it again in the help menu.
Also: walkthrough, coach marks, product tour
Stage: half 440
```html
<style>
/*btn*/
.u-screen { position: relative; box-sizing: border-box; width: min(30rem, 100%); height: 370px; padding: 18px; overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-screen > header { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 14px; }
.u-screen h3 { margin: 0; font-size: 1.375rem; letter-spacing: -.02em; }
.u-screen ul { margin: 0; padding: 0; list-style: none; }
.u-screen li { display: grid; grid-template-columns: 3.75rem 1fr auto; align-items: center; min-height: 54px; border-top: 1px solid var(--u-line); }
.u-screen .lit { position: relative; z-index: 2; border-radius: var(--u-r-control); outline: 6px solid var(--u-ground); }
.u-screen.on::after { content: ""; position: absolute; inset: 0; z-index: 1; background: #17191cb3; }
.u-tour { position: absolute; z-index: 3; left: var(--x); top: var(--y); box-sizing: border-box; width: 16rem; padding: 16px; color: var(--u-on-accent); background: var(--u-accent); border-radius: var(--u-r-panel); transition: left .25s, top .25s; }
.u-tour::before { content: ""; position: absolute; left: var(--tip); top: var(--edge, -8px); width: 18px; height: 18px; background: inherit; rotate: 45deg; }
.u-tour p { margin: 0 0 14px; }
.u-tour footer { display: flex; align-items: center; gap: 8px; }
.u-tour footer span { margin-right: auto; }
.u-tour footer button:first-of-type { min-height: 44px; padding: 0 8px; font: inherit; color: inherit; text-decoration: underline; text-underline-offset: 4px; background: none; border: 0; cursor: pointer; outline-color: #fff; }
@media (prefers-reduced-motion: reduce) { .u-tour { transition: none; } }
</style>
<div class="u-screen on">
  <header><h3>Thursday</h3><button type="button" class="u-btn" id="day">Another day</button></header>
  <ul><li><b>07:00</b>Rowing<button type="button" class="u-btn">Book</button></li><li><b>12:15</b>Slow yoga<button type="button" class="u-btn" id="wait">Join the queue</button></li><li><b>18:30</b>Boxing, ring 2<button type="button" class="u-btn">Book</button></li><li><b>19:30</b>Swim club<button type="button" class="u-btn">Book</button></li></ul>
  <div class="u-tour" role="dialog" aria-label="What’s new"><p aria-live="polite"></p><footer><span></span><button type="button">Stop</button><button type="button" class="u-btn">Next</button></footer></div>
</div>
<script>
const root = document.querySelector('.u-screen'), note = root.querySelector('.u-tour'), [stop, next] = note.querySelectorAll('button');
const steps = [['#day', 'Days now have their own page. Go two weeks ahead from here.'], ['#wait', 'Full class? Join the queue and we’ll text you if a place comes up.'], ['li .u-btn', 'Booking takes one tap. Tap again to give up your place.']];
let at = 1;
const finish = () => { root.classList.remove('on'); root.querySelector('.lit')?.classList.remove('lit'); note.remove(); };
const show = () => {
  root.querySelector('.lit')?.classList.remove('lit');
  const target = root.querySelector(steps[at][0]), box = target.getBoundingClientRect(), page = root.getBoundingClientRect();
  target.classList.add('lit');
  note.querySelector('p').textContent = steps[at][1]; note.querySelector('span').textContent = `${at + 1} of ${steps.length}`; next.textContent = at === steps.length - 1 ? 'Done' : 'Next';
  const x = Math.max(10, Math.min(page.width - note.offsetWidth - 12, box.left - page.left + box.width / 2 - note.offsetWidth / 2));
  note.style.setProperty('--x', `${x}px`); note.style.setProperty('--y', `${box.bottom - page.top + 18}px`); note.style.setProperty('--tip', `${box.left - page.left + box.width / 2 - x - 9}px`);
};
const go = () => { if (++at < steps.length) show(); else finish(); };
next.addEventListener('click', go); stop.addEventListener('click', finish);
root.addEventListener('click', event => { if (event.target.closest('.lit')) go(); });
note.addEventListener('keydown', event => { if (event.key === 'Escape') finish(); });
addEventListener('resize', () => { if (note.isConnected) show(); });
show();
</script>
```

## Popconfirm
"Sure?", right next to the button.
> Build the check before removing someone from a rota.
- It opens beside the button and names the person.
- The answer that changes nothing comes first and has the focus.
- The other button repeats the action: "Remove Ravi".
- Clicking outside means no.
Avoid: "Are you sure?" with Yes and No, using it for something that can be undone, stacking it on a dialog.
Done: pressing the button and then Enter by mistake removes nobody.
Also: confirm popover, inline confirm
Stage: 320
Show: #sure
```html
<style>
/*btn*/
.u-shift { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: min(18rem, 100%); font: 1.0625rem/1.3 var(--u-font); color: var(--u-ink); }
.u-shift b { display: block; }
#sure { position-area: bottom span-left; position-try-fallbacks: flip-block; box-sizing: border-box; width: 17rem; margin: 12px 0; padding: 16px; overflow: visible; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
#sure::before { content: ""; position: absolute; right: 34px; top: -9px; width: 16px; height: 16px; background: var(--u-ground); border: solid var(--u-ink); border-width: 1px 0 0 1px; rotate: 45deg; }
#sure p { margin: 0 0 14px; }
#sure div { display: flex; gap: 8px; }
#sure .u-btn { flex: 1; --pad: 7px; white-space: nowrap; }
</style>
<div class="u-shift"><span><b>Ravi Menon</b>Friday, 16:00 to 22:00</span><button type="button" class="u-btn" popovertarget="sure">Remove</button></div>
<div id="sure" popover role="alertdialog" aria-label="Remove Ravi?" aria-describedby="sure-text"><p id="sure-text">Nobody else is on that night. Take Ravi off anyway?</p><div><button type="button" class="u-btn" autofocus popovertarget="sure" popovertargetaction="hide">Keep Ravi on</button><button type="button" class="u-btn main">Remove Ravi</button></div></div>
<script>
const sure = document.getElementById('sure'), row = document.querySelector('.u-shift');
sure.querySelector('.main').addEventListener('click', () => { sure.hidePopover(); row.innerHTML = '<span><b>Nobody yet</b>Friday, 16:00 to 22:00</span><button type="button" class="u-btn">Find someone</button>'; row.querySelector('button').focus(); });
</script>
```

## Floating window
Stays open, moves aside, and lets you keep working.
> Build the notes window that floats over a recording of a lecture.
- The title bar moves it and the corner resizes it. Arrow keys do both.
- The page behind can still be used.
- It can't be lost off the edge.
- It opens where it was left, at the size it was left.
Avoid: more than two at once, a window that dims the page, using it where a side panel would do.
Done: you can drag it to any corner, shrink the browser, and still reach its title bar.
Also: floating panel, draggable window
Stage: half 420
```html
<style>
.u-desk { position: relative; width: 100%; height: 360px; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-desk > img { width: 100%; height: 100%; object-fit: cover; border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); box-sizing: border-box; }
.u-win { position: absolute; left: var(--x); top: var(--y); display: grid; grid-template-rows: auto 1fr; width: var(--w); height: var(--h); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); overflow: hidden; }
.u-win header { display: flex; align-items: center; justify-content: space-between; padding: 0 4px 0 14px; height: 40px; font-weight: 700; color: var(--u-on-accent); background: var(--u-accent); cursor: grab; touch-action: none; user-select: none; outline-color: #fff; outline-offset: -4px; }
.u-win header button { width: 32px; height: 32px; padding: 0; color: inherit; background: none; border: 0; border-radius: 4px; cursor: pointer; outline-color: #fff; }
.u-win header button:hover { background: #ffffff33; }
.u-win header svg { width: 18px; height: 18px; stroke: currentColor; stroke-width: 2.2; }
.u-win textarea { padding: 12px 14px; font: inherit; color: inherit; background: none; border: 0; resize: none; outline-offset: -4px; }
.u-win i { position: absolute; right: 0; bottom: 0; width: 26px; height: 26px; cursor: nwse-resize; touch-action: none; background: var(--u-ink); clip-path: polygon(100% 25%, 100% 100%, 25% 100%); outline-offset: -8px; }
</style>
<div class="u-desk"><img alt="Lecture recording"><section class="u-win" role="dialog" aria-label="Notes"><header tabindex="0" role="group" aria-label="Move the notes with the arrow keys">Notes<button type="button" aria-label="Close the notes"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header><textarea aria-label="Your notes">12:40 Glaciers carve a U, rivers carve a V.

Ask: what about both?</textarea><i role="separator" tabindex="0" aria-label="Resize the notes with the arrow keys"></i></section></div>
<script>
/*drag-js*/
/*art-js*/
const desk = document.querySelector('.u-desk'), win = desk.querySelector('.u-win'), [bar, , corner] = win.children;
desk.querySelector('img').src = art(27, 900, 500);
let at = { x: 36, y: 60, w: 250, h: 210 }, from;
try { at = JSON.parse(localStorage.getItem('notes')) ?? at; } catch {}
const put = next => {
  at.w = Math.min(desk.clientWidth, Math.max(180, next.w)); at.h = Math.min(desk.clientHeight, Math.max(120, next.h));
  at.x = Math.min(desk.clientWidth - at.w, Math.max(0, next.x)); at.y = Math.min(desk.clientHeight - at.h, Math.max(0, next.y));
  for (const key in at) win.style.setProperty(`--${key}`, `${at[key]}px`);
};
const save = () => { try { localStorage.setItem('notes', JSON.stringify(at)); } catch {} };
const start = event => { if (event.target.closest('button')) return false; from = { ...at }; };
drag(bar, (event, down) => put({ ...at, x: from.x + event.clientX - down.clientX, y: from.y + event.clientY - down.clientY }), start, save);
drag(corner, (event, down) => put({ ...at, w: from.w + event.clientX - down.clientX, h: from.h + event.clientY - down.clientY }), start, save);
for (const [el, a, b] of [[bar, 'x', 'y'], [corner, 'w', 'h']]) el.addEventListener('keydown', event => { const [x, y] = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[event.key] ?? []; if (x === undefined || event.target !== el) return; event.preventDefault(); put({ ...at, [a]: at[a] + x, [b]: at[b] + y }); save(); });
bar.querySelector('button').addEventListener('click', () => win.remove());
new ResizeObserver(() => put(at)).observe(desk);
</script>
```

## Cookie notice
Saying no is as easy as saying yes.
> Build the cookie question for a museum's website.
- Two buttons of the same size and weight: allow, or don't.
- One sentence says what they're for.
- It doesn't cover the page or stop anyone reading.
- The choice can be changed later from the footer.
Avoid: a grey "Manage options" link instead of a no, boxes ticked in advance, "We value your privacy".
Done: refusing takes one tap, and nothing is stored before then.
Also: cookie banner, consent, gdpr
Stage: half 300
```html
<style>
/*btn*/
.u-cookie { box-sizing: border-box; width: min(30rem, 100%); padding: 20px; font: 1.0625rem/1.45 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-cookie h3 { margin: 0 0 4px; font-size: 1.375rem; line-height: 1.2; letter-spacing: -.02em; }
.u-cookie p { margin: 0 0 16px; }
.u-cookie div { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.u-cookie .u-btn { border-color: var(--u-ink); }
@media (max-width: 420px) { .u-cookie div { grid-template-columns: 1fr; } }
</style>
<section class="u-cookie" aria-label="Cookies"><h3>May we count your visit?</h3><p>It tells us which rooms people read about. We don’t sell it or follow you anywhere else.</p><div><button type="button" class="u-btn" value="no">Don’t count me</button><button type="button" class="u-btn" value="yes">Count me</button></div></section>
<script>
const box = document.querySelector('.u-cookie');
box.addEventListener('click', event => {
  const { value } = event.target;
  if (!value) return;
  // Store the answer here, and load the counter only for "yes".
  box.innerHTML = `<p role="status" style="margin: 0">${value === 'yes' ? 'Thank you.' : 'Nothing is being counted.'} You can change this at the bottom of any page.</p>`;
});
</script>
```

## Leave page warning
What you'd lose, before you lose it.
> Build the box that stops somebody leaving halfway through a complaint to a bus company.
- It says how much you'd lose, and shows you the last thing you wrote.
- Staying's the big button. Keeping it for later is the next one.
- It only turns up if there's something to lose.
- Keep it for later and the page says it's kept, and gives it back whole.
Avoid: "Changes you made may not be saved", OK and Cancel, asking when they've not typed a word.
Done: eleven minutes of fury, not wasted.
Also: unsaved changes, discard changes, beforeunload, exit prompt, before you go
Stage: half 560
Show: #going
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-moan { --w: 30rem; } .u-moan h3 { margin: 12px 0; } .u-moan textarea { height: 190px; padding-top: 10px; resize: none; } .u-moan .foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 10px; } .u-going { box-sizing: border-box; width: min(25rem, calc(100vw - 32px)); padding: 20px; font: 1rem/1.4 var(--u-font); color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 14px; } .u-going::backdrop { background: #17191c99; } .u-going h2 { margin: 0; font-size: 1.75rem; line-height: 1.08; font-weight: 850; letter-spacing: -.045em; } .u-going q { display: block; text-wrap: balance; margin: 14px 0; padding: 12px 14px; font-weight: 600; background: #fff; border: 1.5px dashed #17191c; quotes: none; } .u-going .u-btn { width: 100%; margin-top: 8px; }
</style>
<section class="u-box u-moan"><button type="button" class="u-btn"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>Bus times</button><h3>What happened?</h3><textarea class="u-input" aria-label="What happened">The 14:10 went past me on Thursday. It didn’t slow down. I’d got one arm out, and a cake in the other one. The driver waved. I don’t think he was being unkind. I think he thought I was waving. My aunt turned seventy that day, and she’s had no cake.</textarea><div class="foot"><span role="status"></span><button type="button" class="u-btn main">Send it</button></div></section>
<dialog class="u-going" id="going" aria-labelledby="u-going"><h2 id="u-going"></h2><q></q><form method="dialog"><button class="u-btn main" value="stay">Stay and finish it</button><button class="u-btn" value="keep">Keep it for later</button><button class="u-btn" value="bin">Throw it away</button></form></dialog>
<script>
const root = document.querySelector('.u-moan'), box = document.querySelector('.u-going'), text = root.querySelector('textarea'), say = root.querySelector('.foot span'), [leave, send] = root.querySelectorAll('.u-btn'); let kept = '';
const count = () => text.value.trim().split(/\s+/).filter(Boolean).length, show = note => { const n = count(); say.textContent = note ?? `${n} word${n === 1 ? '' : 's'}`; box.querySelector('h2').textContent = `You’d lose ${n} word${n === 1 ? '' : 's'}`; box.querySelector('q').textContent = `… ${text.value.trim().split(/(?<=[.!?])\s+/).at(-1)}`; send.textContent = kept ? 'Get it back' : 'Send it'; send.disabled = !kept && !n; };
// On a real page, listen for beforeunload as well, for people who shut the whole tab.
leave.addEventListener('click', () => { if (count()) { show(); box.returnValue = ''; box.showModal(); } else say.textContent = 'You’d be on the bus times by now.'; }); box.addEventListener('close', () => { if (box.returnValue === 'keep') { kept = text.value; text.value = ''; show('We’ve kept it for you.'); } else if (box.returnValue === 'bin') { text.value = ''; show('It’s gone. Have some cake.'); } });
send.addEventListener('click', () => { if (kept) { text.value = kept; kept = ''; show(); text.focus({ preventScroll: true }); } else { text.value = ''; show('Sent. They’ll be mortified.'); } }); text.addEventListener('input', () => show()); show();
</script>
```

## Stacked sheets
Each step on top of the last, with the last one still showing.
> Build the booking for a harbour boat trip on a phone, in three short steps.
- Each sheet comes up over the one before and leaves its edge showing.
- The edge says what you picked. Press it and you're back there.
- Going back doesn't lose what you'd put in after it.
- Escape goes back one, not all the way out.
- Three's the most. If it needs a fourth, it's a page.
Avoid: sheets that all look the same, a cross that shuts the lot, steps you can't see behind you.
Done: four of you turned into five, and it was still the two o'clock.
Also: nested sheets, sheet stack, layered modals, nested drawer, multi-step sheet
Stage: 620
```html
<style>
/*kit*/
/*btn*/
.u-sheet-stack { --w: 20rem; position: relative; height: 520px; overflow: hidden; color: #17191c; background: #8ecbf5; border: 3px solid #17191c; border-radius: 26px; } .u-sheet-stack > img { display: block; width: 100%; height: 236px; object-fit: cover; } .u-sheet-stack > .u-btn { position: absolute; left: 16px; right: 16px; bottom: 16px; min-height: 52px; } .u-sheet-stack .sheet { position: absolute; left: 0; right: 0; bottom: 0; top: calc(188px + var(--i) * 58px); background: var(--k); border: 3px solid #17191c; border-width: 3px 0 0; border-radius: 22px 22px 0 0; translate: 0 104%; visibility: hidden; transition: translate .35s cubic-bezier(.2, .9, .3, 1), visibility 0s .35s; } .u-sheet-stack .sheet.up { translate: 0 0; visibility: visible; transition-delay: 0s; } .u-sheet-stack .edge { display: flex; align-items: center; justify-content: space-between; width: 100%; height: 58px; padding: 0 18px; font: 850 1.375rem/1 var(--u-font); letter-spacing: -.04em; text-align: left; color: inherit; background: none; border: 0; border-radius: 22px 22px 0 0; cursor: pointer; } .u-sheet-stack .edge span { font-size: 1rem; font-weight: 650; letter-spacing: 0; text-decoration: underline; text-underline-offset: 3px; } .u-sheet-stack .edge:focus-visible { outline: 3px solid #17191c; outline-offset: -7px; } .u-sheet-stack .in { padding: 4px 16px 16px; } .u-sheet-stack .in .u-btn { width: 100%; } .u-sheet-stack .many { display: grid; grid-template-columns: 56px 1fr 56px; align-items: center; margin-bottom: 14px; text-align: center; } .u-sheet-stack .times { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .u-sheet-stack .times .u-btn { min-height: 60px; } .u-sheet-stack .in p { margin-bottom: 14px; } @media (prefers-reduced-motion: reduce) { .u-sheet-stack .sheet { transition: none; } }
</style>
<section class="u-box u-sheet-stack"><img alt="The harbour"><button type="button" class="u-btn main">Go round the harbour</button><div class="sheet" style="--i: 0; --k: #f8b62b"><button type="button" class="edge"></button><div class="in"><div class="many"><button type="button" class="u-btn" value="-1" aria-label="One fewer">−</button><output class="u-big"></output><button type="button" class="u-btn" value="1" aria-label="One more">+</button></div><button type="button" class="u-btn main next">Which boat?</button></div></div><div class="sheet" style="--i: 1; --k: #fffaf0"><button type="button" class="edge"></button><div class="in"><div class="times"></div></div></div><div class="sheet" style="--i: 2; --k: #c8dc4b"><button type="button" class="edge"></button><div class="in"><p></p><button type="button" class="u-btn main book">Book it</button></div></div></section>
<script>
/*art-js*/
const root = document.querySelector('.u-sheet-stack'), sheets = [...root.querySelectorAll('.sheet')], start = root.querySelector(':scope > .u-btn'), times = ['eleven o’clock', 'half past twelve', 'two o’clock', 'four o’clock'], words = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'], cap = t => t[0].toUpperCase() + t.slice(1); let deep = 2, many = 4, time = -1;
root.querySelector('img').src = art(18, 320, 236); root.querySelector('.times').innerHTML = times.map((t, i) => `<button type="button" class="u-btn" value="${i}">${cap(t)}</button>`).join('');
const show = () => { const edge = [['How many of you?', `${words[many]} of you`], ['Which boat?', time < 0 ? '' : `The ${times[time]}`], ['That’s everything', '']]; sheets.forEach((s, i) => { const top = i === deep - 1; s.classList.toggle('up', i < deep); s.querySelector('.in').inert = !top; const b = s.querySelector('.edge'); b.innerHTML = top ? edge[i][0] : `${edge[i][1]}<span>Change</span>`; b.disabled = top; }); root.querySelector('output').textContent = many; root.querySelectorAll('.times button').forEach((b, i) => { b.ariaPressed = i === time; }); root.querySelectorAll('.many button').forEach(b => { b.disabled = many + +b.value < 1 || many + +b.value > 8; }); root.querySelector('.in p').textContent = `£${many * 12}. It takes an hour, and there’s a seal if you’re lucky.`; start.inert = deep > 0; };
root.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b === start) { deep = 1; start.textContent = 'Go round the harbour'; } else if (b.className === 'edge') deep = sheets.indexOf(b.parentNode) + 1; else if (b.classList.contains('next')) deep = 2; else if (b.closest('.many')) many += +b.value; else if (b.closest('.times')) { time = +b.value; deep = 3; } else { deep = 0; start.textContent = 'Booked. Bring a coat'; } show(); }); root.addEventListener('keydown', event => { if (event.key === 'Escape' && deep) { deep--; show(); (deep ? sheets[deep - 1].querySelector('.in button') : start).focus({ preventScroll: true }); } }); show();
</script>
```

## Peek preview
Hold it to read it, without opening it.
> Build the messages for people with an aunt who can see when they've been read.
- Hold one and it lifts off the list, so you can read the lot. It isn't opened.
- Let go and it stays up. Press anywhere else and it goes back.
- There are three things you can do from there without opening it.
- With a keyboard, Space holds it and Escape puts it back.
- The rest of the list goes quiet, but stays where it was.
Avoid: lifting when they only meant to scroll, a preview that's cut off as well, telling the aunt.
Done: Marnie doesn't know you've seen it.
Also: long press, quick look, context preview, press and hold, hold to preview
Stage: 600
```html
<style>
/*kit*/
/*btn*/
.u-peek { position: relative; } .u-peek h3 { margin-bottom: 12px; } .u-peek li { border-top: 1px solid; } .u-peek ul { transition: opacity .2s; } .u-peek .held { opacity: .28; } .u-peek .one { display: grid; grid-template-columns: 46px minmax(0, 1fr); align-items: center; gap: 12px; width: 100%; min-height: 72px; padding: 8px 0; font: inherit; text-align: left; color: inherit; background: none; border: 0; cursor: pointer; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; } .u-peek img { width: 46px; height: 46px; border: 1.5px solid #17191c; border-radius: 50%; } .u-peek b { display: block; font-size: 1.125rem; line-height: 1.25; font-weight: 800; } .u-peek .seen b { font-weight: 500; } .u-peek .one span span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .u-peek .one:focus-visible { outline: 3px solid var(--u-accent); } .u-peek .lift { position: absolute; left: -8px; right: -8px; z-index: 1; padding: 14px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 14px; box-shadow: 0 8px #17191c; } .u-peek .lift header { display: flex; align-items: center; gap: 12px; } .u-peek .lift p { margin: 10px 0 14px; } .u-peek .lift div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-peek .lift .u-btn { --pad: 4px; } .u-peek .say { min-height: 2.8em; padding-top: 12px; border-top: 1px solid; }
</style>
<section class="u-box u-peek"><h3></h3><ul></ul><p class="say" role="status"></p><div class="lift" role="dialog" aria-label="A look at it" hidden></div></section>
<script>
/*face-js*/
let all = [['Marnie', 4, 'Don’t say anything to Bill, but the goat’s been in his car. I’ve wiped the seat. I couldn’t do anything about the steering wheel.'], ['Aunt Ines', 5, 'I can see you’ve read my last one. I’m not cross. I’d only like to know if it’s a yes or a no to the trifle.'], ['Tom', 6, 'It isn’t the battery. It was never the battery. I’m so sorry about the battery.'], ['Priya', 7, 'Can you bring the long ladder? And somebody to hold it?']].map(m => [...m, false]);
const root = document.querySelector('.u-peek'), list = root.querySelector('ul'), lift = root.querySelector('.lift'), say = root.querySelector('.say'), words = ['None', 'One', 'Two', 'Three', 'Four']; let up = null, timer, held = false;
const show = () => { const n = all.filter(m => !m[3]).length; root.querySelector('h3').textContent = `${words[n]} you haven’t opened`; list.innerHTML = all.map(([name, n, text, seen]) => `<li class="${seen ? 'seen' : ''}"><button type="button" class="one"><img src="${face(n)}" alt=""><span><b>${name}</b><span>${text}</span></span></button></li>`).join(''); }, rows = () => [...list.querySelectorAll('.one')];
const raise = (i, keys) => { up = i; const [name, n, text] = all[i]; lift.innerHTML = `<header><img src="${face(n)}" alt=""><b>${name}</b></header><p>${text}</p><div><button type="button" class="u-btn main" value="0">Open it</button><button type="button" class="u-btn" value="1">Tonight</button><button type="button" class="u-btn" value="2">Bin it</button></div>`; lift.hidden = false; lift.style.top = `${Math.min(rows()[i].offsetTop - 8, list.offsetTop + 90)}px`; list.classList.add('held'); list.inert = true; say.textContent = `${name.split(' ').at(-1)} doesn’t know you’re looking.`; if (keys) lift.querySelector('button').focus({ preventScroll: true }); }, drop = (note = 'Hold one to have a look at it.') => { const back = up; up = null; lift.hidden = true; list.inert = false; list.classList.remove('held'); say.textContent = note; if (lift.contains(document.activeElement)) rows()[back]?.focus({ preventScroll: true }); }, read = i => { all[i][3] = true; const [name] = all[i]; show(); drop(`It’s open, and ${name.split(' ').at(-1)} can tell.`); };
list.addEventListener('pointerdown', event => { const i = rows().indexOf(event.target.closest('.one')); if (i < 0) return; held = false; timer = setTimeout(() => { held = true; raise(i); }, 380); }); for (const type of ['pointerup', 'pointercancel', 'pointerleave']) list.addEventListener(type, () => clearTimeout(timer)); list.addEventListener('click', event => { const i = rows().indexOf(event.target.closest('.one')); if (i >= 0 && !held) read(i); }); list.addEventListener('contextmenu', event => event.preventDefault());
root.addEventListener('keydown', event => { const i = rows().indexOf(event.target); if (event.key === ' ' && i >= 0) { event.preventDefault(); raise(i, true); } if (event.key === 'Escape' && up !== null) drop(); }); document.addEventListener('pointerdown', event => { if (up !== null && !lift.contains(event.target)) drop(); }); lift.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const i = up; if (b.value === '0') read(i); else if (b.value === '1') drop('It’ll be back at eight, looking new.'); else { all.splice(i, 1); show(); drop('It’s in the bin. Nobody saw.'); } }); show(); raise(0);
</script>
```
