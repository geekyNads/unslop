---
title: Buttons
order: 1
group: The basics
intro: Things you press to make something happen. A raised edge means press here, and the label says what you will get.
ink: vermilion
cover: slide-to-confirm 400
---

## Icon button
An icon on its own, with a name you can see and hear.
> Build the four buttons above a photo in an editor: undo, redo, rotate and crop.
- Each button is at least 44px square and has an accessible name.
- The name appears above the button on hover and on keyboard focus, straight away.
- A button that can't be used yet stays in place and looks quieter. It never disappears.
- Icons share one stroke width and one size.
Avoid: icons whose meaning needs a guess, a name that shows only on hover, circular buttons for square icons, colour as the only sign of a disabled button.
Done: a person using only the keyboard can name all four buttons.
```html
<style>
/*btn*/
.u-icons { display: flex; gap: 8px; }
.u-icons .u-btn { --pad: 0; position: relative; width: 46px; }
.u-icons .u-btn[disabled] { color: var(--u-edge); background: none; border-style: dashed; box-shadow: inset 0 0 transparent; cursor: default; }
.u-icons .u-btn::after { content: attr(aria-label); position: absolute; bottom: calc(100% + 8px); padding: 4px 9px 5px; font-weight: 500; white-space: nowrap; color: var(--u-ground); background: var(--u-ink); border-radius: 4px; opacity: 0; pointer-events: none; }
.u-icons .u-btn:is(:hover, :focus-visible)::after { opacity: 1; }
</style>
<div class="u-icons">
  <button type="button" class="u-btn" aria-label="Undo"><svg viewBox="0 0 24 24"><path d="M8 5 4 9l4 4M4 9h10a5 5 0 0 1 0 10H9"/></svg></button>
  <button type="button" class="u-btn" aria-label="Redo" disabled><svg viewBox="0 0 24 24"><path d="m16 5 4 4-4 4M20 9H10a5 5 0 0 0 0 10h5"/></svg></button>
  <button type="button" class="u-btn" aria-label="Rotate"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-3-6.2M20 3v5h-5"/></svg></button>
  <button type="button" class="u-btn" aria-label="Crop"><svg viewBox="0 0 24 24"><path d="M7 2v15h15M2 7h15v15"/></svg></button>
</div>
```

## Button group
Related actions joined into one piece.
> Build the row of actions at the top of an invoice: download, print and email.
- The buttons share edges, so they read as one control with three parts.
- Each part presses in on its own.
- The focus ring sits above its neighbours and is never cut off.
- On a phone the group stays in one row. If it can't fit, it stacks.
Avoid: joining actions that have nothing to do with each other, a filled button in the middle of outlined ones, double borders where parts meet.
Done: you can tab through the parts and always see the whole focus ring.
Also: btn group, joined buttons
```html
<style>
/*btn*/
.u-group { display: flex; }
.u-group .u-btn { position: relative; margin-left: -1px; border-radius: 0; }
.u-group .u-btn:first-child { margin: 0; border-radius: var(--u-r-control) 0 0 var(--u-r-control); }
.u-group .u-btn:last-child { border-radius: 0 var(--u-r-control) var(--u-r-control) 0; }
.u-group .u-btn:focus-visible { z-index: 1; }
</style>
<div class="u-group" role="group" aria-label="Invoice 2043">
  <button type="button" class="u-btn">Download</button>
  <button type="button" class="u-btn">Print</button>
  <button type="button" class="u-btn">Email</button>
</div>
```

## Split button
One main action, with the other ways of doing it beside it.
> Build a send button for an email, with a small part at the end that offers other ways to send.
- The wide part runs the action. The narrow part opens a menu of alternatives.
- Choosing an alternative makes it the main action, and the label changes to match.
- The menu opens from the keyboard, moves with the arrow keys and closes with Escape.
- The narrow part has its own name, such as "More ways to send".
Avoid: hiding an unrelated action in the menu, a menu that repeats the main action, a narrow part under 40px wide.
Done: you can switch to "Send tomorrow at 8:00" and send it without touching the mouse.
Also: dropdown button, button with a menu
Stage: 320
Show: #ways
```html
<style>
/*btn*/
/*menu*/
.u-split { display: flex; }
.u-split .u-btn:first-child { border-radius: var(--u-r-control) 0 0 var(--u-r-control); }
.u-split .u-btn:nth-child(2) { --pad: 0; width: 44px; margin-left: 1px; border-radius: 0 var(--u-r-control) var(--u-r-control) 0; }
</style>
<div class="u-split">
  <button type="button" class="u-btn main">Send now</button>
  <button type="button" class="u-btn main" popovertarget="ways" aria-label="More ways to send"><svg viewBox="0 0 24 24"><path d="m6 10 6 6 6-6"/></svg></button>
  <div class="u-menu" id="ways" popover role="menu">
    <button type="button" role="menuitem">Send tomorrow at 8:00</button>
    <button type="button" role="menuitem">Send when they’re online</button>
    <button type="button" role="menuitem">Save as draft</button>
  </div>
</div>
<script>
/*menukeys-js*/
const ways = document.getElementById('ways'), send = document.querySelector('.u-split .main');
menuKeys(ways);
ways.addEventListener('click', event => {
  const item = event.target.closest('button');
  [send.textContent, item.textContent] = [item.textContent, send.textContent];
  ways.hidePopover();
  send.focus();
});
</script>
```

## Toggle button
Stays pressed in while it's on.
> Build the follow button on an artist's page.
- On looks pressed in and off looks raised, so the difference doesn't rely on colour.
- The label says what is true now: "Follow" or "Following".
- It reports its state to screen readers with aria-pressed.
- The width stays the same in both states.
Avoid: a label that flips between a state and a command, a heart that bursts, a tick as the only difference.
Done: with colours turned off you can still tell whether it is on.
Also: toggle, pressed button
```html
<style>
/*btn*/
.u-toggle { display: inline-grid; min-width: 8rem; }
.u-toggle span { grid-area: 1 / 1; }
.u-toggle[aria-pressed="true"] { padding: 3px 16px 0; color: var(--u-accent); background: var(--u-tint); border-color: var(--u-accent); box-shadow: inset 0 3px color-mix(in srgb, var(--u-accent) 30%, var(--u-tint)); }
</style>
<button type="button" class="u-btn u-toggle" aria-pressed="false">Follow</button>
<script>
document.querySelector('.u-toggle').addEventListener('click', ({ currentTarget: button }) => {
  const on = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', on);
  button.textContent = on ? 'Following' : 'Follow';
});
</script>
```

## Toggle group
Several settings side by side, each on or off by itself.
> Build the bold, italic, underline and strikethrough controls for a caption.
- Each button switches one style and shows it straight away on the text.
- Any number can be on at once.
- Left and right arrows move between them, so the group is a single tab stop.
- Letters are drawn in the style they apply.
Avoid: using this where only one choice is allowed, tooltips instead of names, active states that differ only by a shade.
Done: turning on bold and strikethrough leaves both pressed in and both visible in the caption.
Also: toggle button group
Stage: 280
```html
<style>
/*btn*/
.u-format { display: grid; gap: 16px; font: 1.25rem/1.4 var(--u-font); color: var(--u-ink); }
.u-format div { display: flex; }
.u-format .u-btn { --pad: 0; width: 48px; margin-right: -1px; font-size: 1.125rem; border-radius: 0; }
.u-format .u-btn:first-child { border-radius: var(--u-r-control) 0 0 var(--u-r-control); }
.u-format .u-btn:last-child { border-radius: 0 var(--u-r-control) var(--u-r-control) 0; }
.u-format .u-btn[aria-pressed="true"] { z-index: 1; padding: 3px 0 0; color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: inset 0 3px var(--u-accent-press); }
.u-format p { margin: 0; }
</style>
<div class="u-format">
  <div role="toolbar" aria-label="Caption style">
    <button type="button" class="u-btn" aria-label="Bold" aria-pressed="true" data-css="fontWeight:800"><b style="font-weight:850">B</b></button>
    <button type="button" class="u-btn" aria-label="Italic" aria-pressed="false" data-css="fontStyle:italic"><i>I</i></button>
    <button type="button" class="u-btn" aria-label="Underline" aria-pressed="false" data-css="textDecoration:underline"><u>U</u></button>
    <button type="button" class="u-btn" aria-label="Strikethrough" aria-pressed="false" data-css="textDecoration:line-through"><s>S</s></button>
  </div>
  <p>Low tide at Holkham, 6:40</p>
</div>
<script>
const box = document.querySelector('.u-format'), keys = [...box.querySelectorAll('button')], line = box.querySelector('p');
const draw = () => {
  line.style = '';
  for (const key of keys) if (key.ariaPressed === 'true') { const [name, value] = key.dataset.css.split(':'); line.style[name] = `${name === 'textDecoration' ? line.style[name] : ''} ${value}`; }
};
keys.forEach((key, i) => {
  key.tabIndex = i ? -1 : 0;
  key.addEventListener('click', () => { key.ariaPressed = key.ariaPressed !== 'true'; draw(); });
  key.addEventListener('keydown', event => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = keys.at((i + step) % keys.length);
    key.tabIndex = -1; next.tabIndex = 0; next.focus();
  });
});
draw();
</script>
```

## Floating action button
The one thing people come to do, always within reach.
> Build a floating button that starts a new note above a scrolling list of notes.
- It has a text label. While the list scrolls down it shrinks to the icon, and scrolling up brings the label back.
- It never covers the last item, because the list has enough space at the end.
- It comes before the list in tab order.
Avoid: more than one on a screen, an unlabelled plus, a circle with a heavy shadow, hiding it completely while scrolling.
Done: you can scroll to the last note, read all of it, and start a new one with a thumb.
Also: fab, speed dial, float button
Stage: 340
```html
<style>
/*btn*/
.u-notebook { position: relative; width: min(20rem, 100%); height: 276px; overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-notebook ul { height: 100%; margin: 0; padding: 0 0 72px; overflow: auto; box-sizing: border-box; list-style: none; }
.u-notebook li { padding: 12px 16px; border-bottom: 1px solid var(--u-line); }
.u-notebook li span { display: block; color: var(--u-muted); }
.u-fab { position: absolute; right: 14px; bottom: 14px; min-height: 52px; gap: 0; }
.u-fab span { max-width: 6rem; margin-left: 8px; overflow: hidden; white-space: nowrap; transition: max-width .2s, margin .2s; }
.u-fab.small span { max-width: 0; margin: 0; }
</style>
<div class="u-notebook">
  <button type="button" class="u-btn main u-fab"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><span>New note</span></button>
  <ul tabindex="0" aria-label="Notes">
    <li>Shelf measurements<span>Alcove is 84.5 cm at the top</span></li>
    <li>Questions for the vet<span>Is the limp worse after stairs?</span></li>
    <li>Paint codes<span>Hall is Dove Tale, second coat</span></li>
    <li>Bus to the coast<span>The 36 leaves from stand C</span></li>
    <li>Soup that worked<span>Leek, white bean, too much dill</span></li>
    <li>Gift ideas for Mum<span>Secateurs, that map, tulips</span></li>
    <li>Boiler<span>Serial number is behind the flap</span></li>
  </ul>
</div>
<script>
const list = document.querySelector('.u-notebook ul'), fab = document.querySelector('.u-fab');
let last = 0;
list.addEventListener('scroll', () => {
  fab.classList.toggle('small', list.scrollTop > Math.max(last, 8));
  last = list.scrollTop;
});
</script>
```

## Copy button
Says it copied without moving anything.
> Build a copy button beside a booking reference.
- The label changes to "Copied" for two seconds, then goes back.
- The button is as wide as its longest label from the start.
- If the browser blocks copying, the text is selected and the button says which keys to press.
- The result is announced to screen readers.
Avoid: a toast for something this small, a tick that replaces the only label, a clipboard icon with no name.
Done: pasting straight after pressing it gives you exactly the reference, with no spaces around it.
Also: copy to clipboard, clipboard
```html
<style>
/*btn*/
/*sr*/
.u-copy { display: flex; align-items: center; gap: 14px; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-copy code { font: 700 1.5rem/1 var(--u-font); letter-spacing: .04em; }
.u-copy .u-btn { min-width: 6.5rem; }
</style>
<div class="u-copy">
  <code id="ref">KX4-92TD</code>
  <button type="button" class="u-btn">Copy</button>
  <span class="u-sr" role="status"></span>
</div>
<script>
const button = document.querySelector('.u-copy button'), say = document.querySelector('.u-copy [role=status]'), ref = document.getElementById('ref');
let timer;
button.addEventListener('click', async () => {
  let label = 'Copied';
  try { await navigator.clipboard.writeText(ref.textContent); }
  catch { getSelection().selectAllChildren(ref); label = navigator.platform.startsWith('Mac') ? 'Press ⌘C' : 'Press Ctrl+C'; }
  button.textContent = say.textContent = label;
  clearTimeout(timer);
  timer = setTimeout(() => { button.textContent = 'Copy'; say.textContent = ''; }, 2000);
});
</script>
```

## Progress button
Fills up as the work gets done.
> Build a download button for an 84 MB map that shows how far along it is.
- The button fills from the left while the label counts up in megabytes.
- Pressing it during the download cancels, and the label says so on hover and focus.
- When it's finished the button becomes "Open map".
- The text stays readable on both the filled and the empty part.
Avoid: a spinner when you know the real progress, a bar that jumps to 90% and waits, resetting without saying why.
Done: you can start, cancel, start again and open the map, and the button never changes size.
Also: loading button, submit button
```html
<style>
/*btn*/
.u-load { position: relative; min-width: 14rem; overflow: hidden; }
.u-load i { position: absolute; inset: 0; background: color-mix(in srgb, var(--u-mark) 45%, var(--u-ground)); transform: scaleX(var(--at, 0)); transform-origin: 0 50%; }
.u-load span { position: relative; font-variant-numeric: tabular-nums; }
.u-load.busy:is(:hover, :focus-visible) .now, .u-load:not(.busy:hover, .busy:focus-visible) .stop { display: none; }
</style>
<button type="button" class="u-btn u-load"><i></i><span class="now">Download 84 MB map</span><span class="stop">Cancel download</span></button>
<script>
const load = document.querySelector('.u-load'), now = load.querySelector('.now');
let timer, got = 0;
const show = (at, text) => { load.style.setProperty('--at', at / 84); now.textContent = text; };
load.addEventListener('click', () => {
  if (got === 84) return show(0, 'Opening…');
  if (load.classList.toggle('busy')) {
    load.blur(); // so the label shows progress, not "Cancel download"
    timer = setInterval(() => {
      got = Math.min(84, got + 1 + Math.random() * 3);
      show(got, `${Math.floor(got)} of 84 MB`);
      if (got === 84) { clearInterval(timer); load.classList.remove('busy'); show(84, 'Open map'); }
    }, 120);
  } else { clearInterval(timer); got = 0; show(0, 'Download 84 MB map'); }
});
</script>
```

## Hold to confirm
A pause built into the press, for things you can't undo.
> Build a button that ends a live auction only after it has been held down for a second and a half.
- The button fills while it is held. Letting go early empties it and nothing happens.
- Holding Enter or Space does the same as holding a finger.
- A tap shows a short hint, "Keep holding", so people learn how it works.
- When it completes, the label says what happened.
Avoid: using it for everyday actions, a hold longer than two seconds, a countdown in numbers, no way to do it with a keyboard.
Done: a quick click never ends the auction, and a full hold always does.
Also: long press, press and hold
```html
<style>
/*btn*/
.u-hold { position: relative; min-width: 15rem; min-height: 60px; overflow: hidden; font-size: 1.125rem; user-select: none; touch-action: none; }
.u-hold i { position: absolute; inset: 0; background: var(--u-accent-press); transform: scaleX(0); transform-origin: 0 50%; transition: transform .25s ease-out; }
.u-hold.held i { transform: scaleX(1); transition: transform 1.5s linear; }
.u-hold span { position: relative; }
</style>
<button type="button" class="u-btn main u-hold"><i></i><span role="status">Hold to end auction</span></button>
<script>
const hold = document.querySelector('.u-hold'), label = hold.querySelector('span');
let timer, done = false;
const start = event => {
  if (done || event.repeat || (event.key && !['Enter', ' '].includes(event.key))) return;
  if (event.key) event.preventDefault();
  hold.classList.add('held');
  timer = setTimeout(() => { done = true; label.textContent = 'Auction ended'; }, 1500);
};
const stop = () => {
  if (!done && hold.classList.contains('held')) { clearTimeout(timer); hold.classList.remove('held'); label.textContent = 'Keep holding'; setTimeout(() => { if (!done) label.textContent = 'Hold to end auction'; }, 1400); }
};
for (const type of ['pointerdown', 'keydown']) hold.addEventListener(type, start);
for (const type of ['pointerup', 'pointerleave', 'keyup', 'blur']) hold.addEventListener(type, stop);
</script>
```

## Slide to confirm
A drag instead of a tap, so a pocket can't press it.
> Build a slider that unlocks a rental bike when it's dragged all the way across.
- The handle follows the finger. Letting go before the end sends it back.
- It is a real range input, so arrow keys and screen readers work.
- Reaching the end locks it there and the text changes to "Unlocked".
- The instruction sits in the track and the handle never covers it before you start.
Avoid: a shimmering text effect, a track too short for a thumb, using it for something that is easy to undo.
Done: a half drag springs back and a full drag unlocks, by touch and by keyboard.
Also: slide to unlock, swipe button
```html
<style>
.u-slide { --u-grip: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 6 6 6-6 6m7-12 6 6-6 6'/%3E%3C/svg%3E"); position: relative; width: min(20rem, 100%); height: 64px; font: 600 1.0625rem/1 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-panel); box-shadow: inset 0 4px var(--u-panel); overflow: hidden; }
.u-slide output { position: absolute; inset: 4px 0 0 64px; display: grid; place-items: center; }
.u-slide i { position: absolute; inset: 0 auto 0 0; width: calc(64px + var(--at, 0) * (100% - 64px)); background: var(--u-tint); }
.u-slide.done i { background: var(--u-accent); }
.u-slide.done output { inset: 0; color: var(--u-on-accent); }
.u-slide input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; appearance: none; background: none; cursor: grab; }
.u-slide input::-webkit-slider-thumb { appearance: none; width: 56px; height: 54px; margin: 0 4px; background: var(--u-accent) var(--u-grip) center / 26px no-repeat; border-radius: var(--u-r-control); box-shadow: inset 0 -4px var(--u-accent-press); }
.u-slide input::-moz-range-thumb { width: 56px; height: 54px; background: var(--u-accent) var(--u-grip) center / 26px no-repeat; border: 0; border-radius: var(--u-r-control); }
.u-slide:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-slide.done input { visibility: hidden; }
</style>
<div class="u-slide"><i></i><output for="unlock">Slide to unlock bike 118</output><input type="range" id="unlock" min="0" max="100" value="0" aria-label="Slide to unlock bike 118"></div>
<script>
const slide = document.querySelector('.u-slide'), range = slide.querySelector('input');
const put = value => { range.value = value; slide.style.setProperty('--at', value / 100); };
range.addEventListener('input', () => {
  put(range.value);
  if (+range.value > 97) { slide.classList.add('done'); slide.querySelector('output').textContent = 'Unlocked. Have a good ride'; }
});
range.addEventListener('change', () => {
  if (slide.classList.contains('done')) return;
  const back = () => { put(Math.max(0, range.value - 6)); if (+range.value) requestAnimationFrame(back); };
  back();
});
</script>
```

## Like button
A count that goes up by one, and means it.
> Build a like button with a count for a recipe.
- Pressing it fills the heart and adds one. Pressing again takes it away.
- The number rolls up or down in the direction it changed.
- It changes straight away. If the save fails, it goes back and says why.
- Screen readers hear "Like, 128 likes" and whether it's pressed.
Avoid: confetti, a count that jumps layout when it gains a digit, a like that needs a page reload.
Done: pressing it twice leaves the count exactly where it started.
Also: favourite, favorite, heart, upvote
```html
<style>
/*btn*/
.u-like svg { width: 22px; height: 22px; transition: scale .15s; }
.u-like:active svg { scale: .8; }
.u-like[aria-pressed="true"] svg { fill: var(--u-accent); stroke: var(--u-accent); }
.u-like span { display: inline-grid; height: 1.2em; overflow: hidden; font-variant-numeric: tabular-nums; }
</style>
<button type="button" class="u-btn u-like" aria-pressed="false" aria-label="Like, 128 likes"><svg viewBox="0 0 24 24"><path d="M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2C20.5 15 12 20 12 20z"/></svg><span>128</span></button>
<script>
const like = document.querySelector('.u-like'), count = like.querySelector('span');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let total = 128;
like.addEventListener('click', () => {
  const on = like.getAttribute('aria-pressed') !== 'true', from = total;
  total += on ? 1 : -1;
  like.setAttribute('aria-pressed', on);
  like.setAttribute('aria-label', `Like, ${total} likes`);
  count.innerHTML = `<b style="grid-area:1/1">${from}</b><b style="grid-area:1/1">${total}</b>`;
  const [old, next] = count.children, way = on ? 1 : -1, timing = { duration: still.matches ? 0 : 220, easing: 'ease-out', fill: 'both' };
  old.animate({ translate: ['0 0', `0 ${-100 * way}%`] }, timing);
  next.animate({ translate: [`0 ${100 * way}%`, '0 0'] }, timing);
});
</script>
```

## Social sign-in
Three familiar names, all the same size.
> Build the buttons for signing in with Google, Apple or GitHub, above an email option.
- Every button is the same width and height, with its logo in the same place.
- Logos keep their own shapes and colours. Nothing else is coloured.
- If you know which one the person used last time, say so beside it.
- Pressing one shows that it's working and stops the others.
Avoid: buttons filled with each brand's colour, logos without names, five or more options, "Continue" with no name after it.
Done: someone coming back can pick the right one without trying two.
Also: social login, oauth buttons, google button
Stage: 320
```html
<style>
/*btn*/
.u-social { display: grid; grid-template-columns: 100%; gap: 10px; width: min(20rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-social .u-btn { --pad: 14px; flex-wrap: wrap; justify-content: start; gap: 0 8px; min-height: 50px; white-space: nowrap; }
.u-social .u-btn svg { width: 20px; height: 20px; margin-right: 2px; fill: currentColor; stroke: none; }
.u-social small { margin-left: auto; font-size: .875rem; font-weight: 400; color: var(--u-muted); }
.u-social [aria-disabled="true"] { color: var(--u-muted); }
</style>
<div class="u-social">
  <button type="button" class="u-btn"><svg viewBox="0 0 24 24"><path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>Continue with Google<small>Last used</small></button>
  <button type="button" class="u-btn"><svg viewBox="0 0 24 24"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.56-1.702z"/></svg>Continue with Apple</button>
  <button type="button" class="u-btn"><svg viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>Continue with GitHub</button>
</div>
<script>
const options = [...document.querySelectorAll('.u-social button')];
for (const option of options) option.addEventListener('click', () => {
  if (option.getAttribute('aria-disabled')) return;
  options.forEach(other => other.setAttribute('aria-disabled', 'true'));
  const [name] = option.textContent.match(/Google|Apple|GitHub/);
  option.querySelector('small')?.remove();
  option.lastChild.textContent = `Opening ${name}…`;
});
</script>
```

## Share button
Uses the phone's own share sheet, with a backup.
> Build a share button for an event page.
- Where the device has its own share sheet, open that.
- Anywhere else, open a small menu: copy the link, email it, or send it as a message.
- Copying confirms inside the menu, then closes it.
- The link is short and has no tracking codes in it.
Avoid: a row of social media logos, a dialog for three choices, share counts of zero.
Done: on a phone one tap reaches the contacts people really use.
Also: social share, share sheet, share menu
Stage: 320
Show: #share
```html
<style>
/*btn*/
/*menu*/
</style>
<button type="button" class="u-btn u-share" popovertarget="share"><svg viewBox="0 0 24 24"><path d="M12 15V3M7 8l5-5 5 5M5 13v7h14v-7"/></svg>Share</button>
<div class="u-menu" id="share" popover role="menu">
  <button type="button" role="menuitem" data-copy="https://harbourhall.example/e/214">Copy link</button>
  <a href="mailto:?subject=Quiz%20night&body=https://harbourhall.example/e/214" role="menuitem">Email</a>
  <a href="sms:?&body=https://harbourhall.example/e/214" role="menuitem">Message</a>
</div>
<script>
/*menukeys-js*/
const menu = document.getElementById('share'), opener = document.querySelector('.u-share'), copy = menu.querySelector('[data-copy]');
menuKeys(menu);
if (navigator.share && matchMedia('(pointer: coarse)').matches) {
  opener.removeAttribute('popovertarget');
  opener.addEventListener('click', () => navigator.share({ title: 'Quiz night', url: copy.dataset.copy }).catch(() => {}));
}
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copy.dataset.copy); copy.textContent = 'Link copied'; } catch { copy.textContent = copy.dataset.copy; return; }
  setTimeout(() => { menu.hidePopover(); copy.textContent = 'Copy link'; }, 900);
});
</script>
```

## Link
Underlined, because that's how people know.
> Style the links in a help article: inside text, to another site, and to a file.
- Links in text are underlined. The line gets thicker on hover.
- Links people have already opened look different.
- A link that leaves the site or downloads a file says so in words.
- The underline doesn't cut through letters such as g and y.
Avoid: coloured text with no underline, "click here", opening new tabs without saying so, an arrow after every link.
Done: someone who can't see colour can find every link in the paragraph.
Also: anchor, hyperlink, text link
Stage: 260
```html
<style>
.u-text { max-width: 23rem; margin: 0; font: 1.125rem/1.6 var(--u-font); color: var(--u-ink); }
.u-text a { color: var(--u-accent); text-decoration-thickness: 1px; text-underline-offset: .2em; }
.u-text a:hover { text-decoration-thickness: 3px; }
.u-text a:visited { color: color-mix(in srgb, var(--u-accent) 45%, var(--u-ink)); }
</style>
<p class="u-text">Permits last twelve months. You can <a href="#renew">renew yours online</a>, <a href="#form">download the paper form (PDF, 220 KB)</a>, or read <a href="https://www.gov.uk/parking">the parking rules on GOV.UK</a>.</p>
```

## Back to top
Appears once you've gone far enough to need it.
> Build a button that returns to the start of a long article.
- It appears after about two screens of scrolling, and leaves again near the top.
- It says "Back to top" in words.
- Pressing it also moves keyboard focus to the top.
- It jumps rather than glides when the reader prefers less motion.
Avoid: showing it on short pages, covering the last line of text, a progress ring around an arrow.
Done: after pressing it, the next Tab press lands on the first link in the article.
Also: scroll to top, backtop
Stage: 340
```html
<style>
/*btn*/
.u-long { position: relative; width: min(20rem, 100%); height: 276px; overflow: hidden; font: 1rem/1.55 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-long article { height: 100%; padding: 16px 18px 72px; overflow: auto; box-sizing: border-box; }
.u-long h3 { margin: 0 0 8px; font-size: 1.375rem; line-height: 1.2; }
.u-long p { margin: 0 0 12px; }
.u-top { position: absolute; right: 12px; bottom: 12px; visibility: hidden; opacity: 0; transition: opacity .15s, visibility .15s; }
.u-top.on { visibility: visible; opacity: 1; }
</style>
<div class="u-long">
  <article tabindex="0" aria-label="Article">
    <h3 tabindex="-1">How the tide tables are made</h3>
    <p>Every harbour has its own gauge, and most have been measured for decades. The one at Whitby has been running since 1980.</p>
    <p>A gauge records the height of the water every fifteen minutes. A year of readings is enough to pick out the pull of the moon and the sun.</p>
    <p>Those patterns repeat, so next year’s tides can be worked out from last year’s. Weather is the part nobody can print in advance.</p>
    <p>A strong onshore wind can add half a metre. Low pressure adds about a centimetre for every millibar it drops.</p>
    <p>That’s why the printed time is a prediction, and the board at the harbour office is the truth.</p>
    <p>If you’re crossing a causeway, use the board. If you’re planning a picnic, the table will do.</p>
    <p>Tables are published each October for the year ahead, and corrected once in spring.</p>
  </article>
  <button type="button" class="u-btn u-top">Back to top</button>
</div>
<script>
const page = document.querySelector('.u-long article'), top_ = document.querySelector('.u-top');
page.addEventListener('scroll', () => top_.classList.toggle('on', page.scrollTop > page.clientHeight));
top_.addEventListener('click', () => {
  page.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  page.querySelector('h3').focus({ preventScroll: true });
});
</script>
```

## Toolbar
A strip of tools you can cross with the arrow keys.
> Build the toolbar for a drawing app: select, pen, shape, text, then colour and zoom.
- One tool is active at a time and looks pressed in.
- The whole bar is one tab stop. Arrow keys move inside it, and Home and End jump to the ends.
- Groups are separated by a gap or a line, not by extra boxes.
- Zoom shows its value, and pressing it resets to 100%.
Avoid: a floating pill, tools hidden behind a "more" button when there is room, icons without names.
Done: you can pick the pen, zoom in twice and reset the zoom using only the keyboard.
Also: action bar
Stage: wide 220
```html
<style>
/*btn*/
.u-tools { display: flex; flex-wrap: wrap; gap: 4px; padding: 6px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-tools .u-btn { --pad: 12px; border-color: transparent; box-shadow: inset 0 0 transparent; }
.u-tools .u-btn[aria-checked="true"] { padding: 3px 12px 0; color: var(--u-on-accent); background: var(--u-accent); box-shadow: inset 0 3px var(--u-accent-press); }
.u-tools hr { width: 1px; margin: 4px 6px; border: 0; background: var(--u-line); }
.u-tools output { display: inline-block; min-width: 3.2em; font-variant-numeric: tabular-nums; }
@media (max-width: 480px) { .u-tools { display: grid; grid-template-columns: repeat(12, 1fr); box-sizing: border-box; width: 100%; } .u-tools .u-btn { --pad: 0; grid-column: span 3; flex-direction: column; gap: 3px; min-height: 60px; } .u-tools .u-btn[aria-checked="true"] { padding: 3px 0 0; } .u-tools hr { grid-column: 1 / -1; width: auto; height: 1px; margin: 2px 0; } .u-tools [data-zoom] { grid-column: span 4; min-height: 44px; } }
</style>
<div class="u-tools" role="toolbar" aria-label="Drawing tools">
  <button type="button" class="u-btn" role="radio" aria-checked="true"><svg viewBox="0 0 24 24"><path d="m5 3 14 9-6 1.5L10 20z"/></svg>Select</button>
  <button type="button" class="u-btn" role="radio" aria-checked="false"><svg viewBox="0 0 24 24"><path d="m4 20 1-5L16 4l4 4L9 19zM14 6l4 4"/></svg>Pen</button>
  <button type="button" class="u-btn" role="radio" aria-checked="false"><svg viewBox="0 0 24 24"><path d="M4 4h11v11H4zM10 15v5h10V10h-5"/></svg>Shape</button>
  <button type="button" class="u-btn" role="radio" aria-checked="false"><svg viewBox="0 0 24 24"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>Text</button>
  <hr>
  <button type="button" class="u-btn" data-zoom="-25" aria-label="Zoom out"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>
  <button type="button" class="u-btn" data-zoom="0" aria-label="Reset zoom"><output>100%</output></button>
  <button type="button" class="u-btn" data-zoom="25" aria-label="Zoom in"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
</div>
<script>
const bar = document.querySelector('.u-tools'), all = [...bar.querySelectorAll('button')], zoom = bar.querySelector('output');
all.forEach((button, i) => { button.tabIndex = i ? -1 : 0; });
const focus = button => { all.forEach(other => { other.tabIndex = other === button ? 0 : -1; }); button.focus(); };
bar.addEventListener('keydown', event => {
  const at = all.indexOf(document.activeElement);
  const next = { ArrowRight: all[(at + 1) % all.length], ArrowLeft: all.at(at - 1), Home: all[0], End: all.at(-1) }[event.key];
  if (next) { event.preventDefault(); focus(next); }
});
bar.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  focus(button);
  const { zoom: step } = button.dataset;
  if (step) zoom.textContent = `${+step ? Math.min(400, Math.max(25, parseInt(zoom.textContent) + +step)) : 100}%`;
  else all.forEach(other => { if (!other.dataset.zoom) other.setAttribute('aria-checked', other === button); });
});
</script>
```

## Download button
What you're getting, how big it is, and then a way to open it.
> Build the button that downloads a walking map from a page people open on bad hotel Wi-Fi.
- It says how big it is before you press it.
- It fills up as it comes down, and counts the megabytes.
- Press it halfway and it stops. Press it again and it carries on from there.
- When it's all there, the same button opens it.
Avoid: a button that says "Download" and nothing else, a new tab, starting from nought after a pause.
Done: nobody presses it four times.
Also: get file, save file, pause, resume, install
Stage: 380
```html
<style>
/*kit*/
.u-get .go { position: relative; display: grid; grid-template-columns: 36px 1fr; align-items: center; gap: 14px; width: 100%; height: 84px; padding: 0 18px; overflow: hidden; font: inherit; text-align: left; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; box-shadow: 0 6px #17191c; cursor: pointer; } .u-get .go::before { content: ""; position: absolute; inset: 0; background: #f8b62b; transform-origin: 0 0; scale: var(--at, 0) 1; } .u-get .go:active { translate: 0 4px; box-shadow: 0 2px #17191c; } .u-get .go:focus-visible { outline: 3px solid #2f55e0; outline-offset: 3px; } .u-get .go > * { position: relative; } .u-get .go svg { fill: none; stroke: #17191c; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; } .u-get .go b { display: block; font-size: 1.375rem; line-height: 1.15; font-weight: 850; letter-spacing: -.04em; } .u-get p { margin-top: 20px; } .u-get p button { padding: 4px 0; font: inherit; font-weight: 700; color: inherit; text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; } .u-get p button:focus-visible { outline: 3px solid #2f55e0; }
</style>
<div class="u-box u-get"><button type="button" class="go"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg><span role="status"><b></b><i style="font-style: normal"></i></span></button><p>Not on a Mac? Get it for <button type="button">Windows</button> or <button type="button">a phone</button>.</p></div>
<script>
const root = document.querySelector('.u-get'), go = root.querySelector('.go'), [big, small] = root.querySelectorAll('.go b, .go i'), draw = { get: 'M12 3v12M6 10l6 6 6-6M4 21h16', stop: 'M8 5v14M16 5v14', on: 'M7 4l12 8-12 8z', open: 'M3 19V6h6l2 3h10v10z' }; let size = 48, kind = 'for a Mac', got = 0, state = 'get', timer;
const show = () => { const n = Math.floor(got); go.style.setProperty('--at', got / size); go.querySelector('path').setAttribute('d', draw[state]); [big.textContent, small.textContent] = { get: ['Get the map', `${size} MB, ${kind}`], stop: [`${n} of ${size} MB`, 'Press to pause it'], on: [`Paused at ${n} MB`, 'Press to carry on'], open: ['Open the map', 'It’s in your downloads'] }[state]; };
go.addEventListener('click', () => { clearInterval(timer); if (state === 'open') { got = 0; state = 'get'; } else if (state === 'stop') state = 'on'; else { state = 'stop'; timer = setInterval(() => { got = Math.min(size, got + .9); if (got === size) { clearInterval(timer); state = 'open'; } show(); }, 90); } show(); });
root.querySelector('p').addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; clearInterval(timer); [size, kind] = b.textContent === 'Windows' ? [52, 'for Windows'] : [31, 'for a phone']; got = 0; state = 'get'; show(); }); show();
</script>
```

## Add and count
Add one, and the button turns into how many.
> Build the buttons down the side of a feed shop's price list.
- It says Add till there's one in the basket. Then it's a minus, a number and a plus in the same place.
- Taking the last one out turns it back into Add.
- When you've got all there is, plus goes quiet and it says so.
- The total under the list keeps up.
Avoid: a trip to the basket to change a number, a drop-down of 1 to 10, a pop-up saying it's been added.
Done: two bags and a salt lick, without leaving the list.
Also: add to cart, quantity, quantity stepper, add to basket, grocery
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-add-count li { display: grid; grid-template-columns: 1fr 132px; align-items: center; gap: 12px; min-height: 74px; border-top: 1px solid; } .u-add-count li b { display: block; font-size: 1.125rem; line-height: 1.2; font-weight: 800; letter-spacing: -.02em; } .u-add-count .count { display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; } .u-add-count .count .u-btn { --pad: 0; } .u-add-count .count .add { grid-column: 1 / -1; } .u-add-count output { font-size: 1.25rem; font-weight: 850; text-align: center; } .u-add-count > p { padding-top: 14px; font-size: 1.375rem; font-weight: 850; letter-spacing: -.03em; border-top: 5px solid; }
</style>
<section class="u-box u-add-count"><ul></ul><p role="status"></p></section>
<script>
const goods = [['Goat nuts', 4.5, 2, 9], ['Hoof oil', 6.2, 0, 9], ['Salt lick', 3, 1, 3]], root = document.querySelector('.u-add-count'), list = root.querySelector('ul'), pounds = n => `£${n.toFixed(2)}`;
const show = () => { list.innerHTML = goods.map(([name, price, n, most]) => `<li><span><b>${name}</b>${n === most ? 'That’s all we’ve got' : pounds(price)}</span><div class="count">${n ? `<button type="button" class="u-btn" value="-1" aria-label="${n > 1 ? `One fewer ${name}` : `Take out ${name}`}">−</button><output>${n}</output><button type="button" class="u-btn" value="1" aria-label="One more ${name}" ${n === most ? 'disabled' : ''}>+</button>` : `<button type="button" class="u-btn main add" value="1" aria-label="Add ${name}">Add</button>`}</div></li>`).join(''); const many = goods.reduce((a, g) => a + g[2], 0); root.querySelector('p').textContent = many ? `${many} thing${many > 1 ? 's' : ''}, ${pounds(goods.reduce((a, g) => a + g[1] * g[2], 0))}` : 'Nothing in the basket yet'; };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const li = b.closest('li'), i = [...list.children].indexOf(li); goods[i][2] += +b.value; show(); const all = [...list.children[i].querySelectorAll('button:not(:disabled)')]; (all.find(x => x.value === b.value) ?? all[0]).focus({ preventScroll: true }); }); show();
</script>
```
