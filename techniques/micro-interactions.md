---
title: Micro-interactions
order: 1
intro: Eleven small responses to a pointer, a key press or a tap. Pick one or two for a page, not all of them.
credit: Ideas from a reel by @thedzianis
ink: pink
cover: lift-and-tilt
tile: 4x2
stage: 240
---

```html base
<style>
.btn { position: relative; display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 20px; font: 600 1rem/1 var(--u-font); color: var(--u-on-accent); background: var(--u-ink); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); text-decoration: none; cursor: pointer; }
:focus-visible { outline: 3px solid var(--u-mark); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { *, ::before, ::after { transition: none !important; animation: none !important; } }
</style>
```

## Arrow relay
One arrow leaves the button as the next one arrives.
> Build a link button whose arrow is replaced by an identical one on hover.
- The first arrow slides out to the right while a second enters from the left, both clipped to the arrow's own box.
- It takes about 350ms and runs once per hover. Keyboard focus triggers it too.
- The label and the button's size never move.
Avoid: looping the arrow, moving the whole button, arrows on every button on the page.
Done: at rest and at the end of the hover the button looks exactly the same.
```html
<style>
.relay { position: relative; width: 20px; height: 20px; overflow: hidden; }
.relay svg { position: absolute; inset: 0; transition: transform .35s cubic-bezier(.6, 0, .2, 1); }
.relay svg:first-child { transform: translateX(-110%); }
.btn:is(:hover, :focus-visible) .relay svg { transform: translateX(110%); }
.btn:is(:hover, :focus-visible) .relay svg:first-child { transform: none; }
</style>
<a class="btn" href="#roles">See open roles
  <span class="relay" aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10h13M11 5l5 5-5 5"/></svg>
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10h13M11 5l5 5-5 5"/></svg>
  </span>
</a>
```

## Letter roll
Each letter rolls up to reveal a copy of itself.
> Build a button whose label rolls upwards one letter at a time on hover.
- Every letter sits above a copy of itself in a clipped line. On hover the pair moves up by one line.
- Letters start 20ms apart, so the roll crosses the word from left to right.
- Screen readers hear the label once, as a whole word.
Avoid: rolling body text, delays that add up to more than half a second, letters that change spacing.
Done: the word is readable before, during and after the roll.
```html
<style>
.roll { display: inline-flex; height: 1.2em; line-height: 1.2; overflow: hidden; white-space: pre; }
.roll span { transition: transform .4s cubic-bezier(.6, 0, .2, 1) calc(var(--i) * 20ms); }
.roll span::after { content: attr(data-l); display: block; }
.btn:is(:hover, :focus-visible) .roll span { transform: translateY(-50%); }
</style>
<button class="btn" type="button" aria-label="Book a table"><span class="roll" aria-hidden="true">Book a table</span></button>
<script>
for (const el of document.querySelectorAll('.roll')) {
  el.replaceChildren(...[...el.textContent].map((letter, i) => {
    const span = document.createElement('span');
    span.textContent = span.dataset.l = letter;
    span.style.cssText = `--i:${i};height:2.4em`;
    return span;
  }));
}
</script>
```

## Square fill
Small squares fill the button in a scattered order.
> Build an outlined button that fills with small squares on hover.
- The button is covered by a grid of squares, invisible at rest. On hover each appears after its own random delay, up to 250ms.
- The label changes colour once enough squares are behind it, and stays readable throughout.
- Leaving reverses it.
Avoid: rounded or spinning squares, more than about 60 of them, a fill slower than half a second.
Done: the filled button is one flat colour with no visible gaps.
```html
<style>
.sq { overflow: hidden; color: var(--u-ink); background: var(--u-ground); transition: color .15s .12s; }
.sq i { position: absolute; inset: -1px; display: grid; grid-template-columns: repeat(12, 1fr); }
.sq i b { margin: -.5px; background: var(--u-accent); opacity: 0; transition: opacity .08s var(--d); }
.sq span { position: relative; }
.sq:is(:hover, :focus-visible) { color: var(--u-on-accent); }
.sq:is(:hover, :focus-visible) b { opacity: 1; }
</style>
<button class="btn sq" type="button"><i aria-hidden="true"></i><span>Reserve a desk</span></button>
<script>
for (const grid of document.querySelectorAll('.sq i')) {
  for (let n = 0; n < 48; n++) {
    const cell = document.createElement('b');
    cell.style.setProperty('--d', `${Math.random() * 250}ms`);
    grid.append(cell);
  }
}
</script>
```

## Tracing line
A line draws itself around the button's edge.
> Build a quiet button whose border is traced by a single line on hover.
- At rest it has a pale border. On hover a darker line starts at one corner and travels round until it meets itself.
- The line follows the corner radius exactly. It takes about 600ms and retreats when the pointer leaves.
Avoid: a glowing or multicoloured line, a line that keeps circling.
Done: the finished outline sits precisely on the border, with no gap where it closes.
```html
<style>
.trace { color: var(--u-ink); background: none; border-color: var(--u-line); }
.trace svg { position: absolute; inset: -1px; width: calc(100% + 2px); height: calc(100% + 2px); overflow: visible; pointer-events: none; }
.trace rect { x: 1px; y: 1px; width: calc(100% - 2px); height: calc(100% - 2px); rx: 3px; fill: none; stroke: var(--u-accent); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; transition: stroke-dashoffset .6s ease-in-out, opacity .1s .5s; }
.trace:is(:hover, :focus-visible) rect { stroke-dashoffset: 0; opacity: 1; transition-delay: 0s; }
</style>
<button class="btn trace" type="button">View the floor plan<svg aria-hidden="true"><rect pathLength="1"/></svg></button>
```

## Lift and tilt
A card leans towards the pointer as if held.
> Build a ticket card that tilts in 3D to follow the pointer.
- The card rotates up to 8 degrees on each axis, depending on where the pointer is over it.
- Its shadow moves the opposite way. When the pointer leaves, it settles flat in about 300ms.
- Touch and reduced motion get the flat card.
Avoid: tilting a whole grid of cards, angles over 10 degrees, a shine sweeping across.
Done: text on the card stays sharp and readable at full tilt.
```html
<style>
.scene { perspective: 700px; width: min(18rem, 100%); padding: 8px 0 24px; }
.ticket { padding: 24px; font: 1rem/1.5 var(--u-font); color: var(--u-on-accent); background: var(--u-accent); border-radius: var(--u-r-panel); transform: rotateX(calc(var(--x, 0) * 1deg)) rotateY(calc(var(--y, 0) * 1deg)); box-shadow: calc(var(--y, 0) * -1px) calc(12px + var(--x, 0) * 1px) 24px rgb(22 24 29 / .25); transition: transform .3s ease-out, box-shadow .3s ease-out; }
.ticket.held { transition-duration: .06s; }
.ticket strong { display: block; margin-bottom: 40px; font-size: 1.5rem; line-height: 1.15; }
</style>
<div class="scene"><div class="ticket"><strong>Night train to Vienna</strong>Coach 12, seat 34<br>Departs 21:42</div></div>
<script>
{
  const card = document.querySelector('.ticket'), scene = card.parentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  scene.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || still.matches) return;
    const box = scene.getBoundingClientRect();
    card.classList.add('held');
    card.style.setProperty('--y', ((event.clientX - box.left) / box.width - .5) * 16);
    card.style.setProperty('--x', (.5 - (event.clientY - box.top) / box.height) * 16);
  });
  scene.addEventListener('pointerleave', () => {
    card.classList.remove('held');
    card.style.removeProperty('--x');
    card.style.removeProperty('--y');
  });
}
</script>
```

## Brackets
Corner brackets close in on the item you point at.
> Build a short list of links where corner brackets frame the one being pointed at.
- Four corner marks start 8px outside the item and close in to its edge on hover or focus.
- They take 200ms. Nothing else about the item changes.
Avoid: showing brackets on every item at rest, combining them with a background change.
Done: it is obvious which item is active, with no colour change at all.
```html
<style>
.frames { display: flex; flex-wrap: wrap; gap: 20px; font: 600 1.125rem/1 var(--u-font); }
.frames a { position: relative; padding: 16px 20px; color: var(--u-ink); text-decoration: none; }
.frames a::before { content: ""; position: absolute; inset: -8px; opacity: 0; transition: inset .2s ease-out, opacity .2s; --c: var(--u-accent) 0 0;
  background: linear-gradient(var(--c)) 0 0 / 12px 2px, linear-gradient(var(--c)) 0 0 / 2px 12px, linear-gradient(var(--c)) 100% 0 / 12px 2px, linear-gradient(var(--c)) 100% 0 / 2px 12px, linear-gradient(var(--c)) 0 100% / 12px 2px, linear-gradient(var(--c)) 0 100% / 2px 12px, linear-gradient(var(--c)) 100% 100% / 12px 2px, linear-gradient(var(--c)) 100% 100% / 2px 12px;
  background-repeat: no-repeat; }
.frames a:is(:hover, :focus-visible)::before { inset: 0; opacity: 1; }
</style>
<nav class="frames" aria-label="Studio"><a href="#work">Work</a><a href="#people">People</a><a href="#visit">Visit</a></nav>
```

## Send to sent
The paper plane leaves and the label confirms it.
> Build a Send button that turns into Sent.
- On press the plane flies out to the top right. "Send" becomes "Sent" and a tick is drawn where the plane was.
- The button keeps its width. The result is announced to screen readers.
- After two seconds it returns to "Send". Presses in between do nothing.
Avoid: confetti, a separate success message, showing "Sent" before the request has worked.
Done: someone glancing back at the button knows whether the message went.
```html
<style>
.send { min-width: 7.5rem; overflow: hidden; }
.send svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; overflow: visible; }
.send .plane { transition: transform .45s cubic-bezier(.5, -.3, .8, .5), opacity .1s .35s; }
.send .tick { stroke-dasharray: 1; stroke-dashoffset: 1; }
.send.sent .plane { transform: translate(60px, -40px); opacity: 0; }
.send.sent .tick { stroke-dashoffset: 0; transition: stroke-dashoffset .25s .4s; }
</style>
<button class="btn send" type="button">
  <svg viewBox="0 0 20 20" aria-hidden="true"><path class="plane" d="M2 9 18 2l-5 16-3-7z"/><path class="tick" pathLength="1" d="m3 11 5 5 9-11"/></svg>
  <span role="status">Send</span>
</button>
<script>
{
  const button = document.querySelector('.send'), label = button.querySelector('span');
  button.addEventListener('click', () => {
    if (button.classList.contains('sent')) return;
    // Send your request first, then run this when it succeeds.
    button.classList.add('sent');
    label.textContent = 'Sent';
    setTimeout(() => { button.classList.remove('sent'); label.textContent = 'Send'; }, 2000);
  });
}
</script>
```

## Selection hop
The marker hops to the option you choose.
> Build a three-option picker whose marker jumps from one option to the next.
- Use real radio buttons, so arrow keys work.
- The marker travels to the new option in a low arc, 300ms from start to landing, and stretches to its width.
- The chosen label changes weight without shifting its neighbours.
Avoid: a bounce after landing, a marker that lags behind quick key presses.
Done: pressing the arrow keys quickly always leaves the marker on the right option.
```html
<style>
.hop { position: relative; display: inline-flex; margin: 0; padding: 14px 0 12px; border: 0; font: 1.0625rem/1 var(--u-font); }
.hop label { position: relative; padding: 12px 18px; cursor: pointer; }
.hop label:has(:checked) { color: var(--u-accent); }
.hop label:has(:focus-visible) { outline: 3px solid var(--u-mark); }
.hop input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.hop i { position: absolute; left: 0; bottom: 6px; width: 8px; height: 8px; background: var(--u-accent); }
.hop legend { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
</style>
<fieldset class="hop"><legend>Delivery day</legend>
  <label><input type="radio" name="day" checked>Today</label>
  <label><input type="radio" name="day">Tomorrow</label>
  <label><input type="radio" name="day">Saturday</label>
  <i aria-hidden="true"></i>
</fieldset>
<script>
{
  const group = document.querySelector('.hop'), marker = group.querySelector('i');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let at = 0;
  const move = animate => {
    const label = group.querySelector(':checked').parentElement;
    const to = label.offsetLeft + label.offsetWidth / 2 - 4;
    marker.getAnimations().forEach(a => a.cancel());
    marker.style.transform = `translateX(${to}px)`;
    if (animate && !still.matches) marker.animate([
      { transform: `translate(${at}px, 0)`, easing: 'ease-out' },
      { transform: `translate(${(at + to) / 2}px, -44px)`, easing: 'ease-in' },
      { transform: `translate(${to}px, 0)` },
    ], 300);
    at = to;
  };
  group.addEventListener('change', () => move(true));
  move(false);
}
</script>
```

## Plus to cross
The plus turns into a cross when the answer opens.
> Build a question that opens to show its answer, with a plus that turns into a cross.
- Use the native details element.
- The plus rotates 45 degrees in 200ms, so the same mark means "open" and then "close".
- The whole row is the target, not only the mark.
Avoid: swapping between two icons, a slow height animation, opening one answer by closing another.
Done: the state is clear from the mark alone.
```html
<style>
.ask { max-width: 32rem; font: 1rem/1.5 var(--u-font); color: var(--u-ink); border-block: 1px solid var(--u-line); }
.ask summary { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 16px 0; font-weight: 600; list-style: none; cursor: pointer; }
.ask summary::-webkit-details-marker { display: none; }
.ask summary::after { content: ""; flex: none; width: 16px; height: 16px; background: linear-gradient(currentColor 0 0) center / 100% 2px no-repeat, linear-gradient(currentColor 0 0) center / 2px 100% no-repeat; transition: rotate .2s ease-out; }
.ask[open] summary::after { rotate: 45deg; }
.ask p { margin: 0 0 18px; color: var(--u-muted); }
</style>
<details class="ask"><summary>Can I bring my bike on the ferry?</summary><p>Yes. Bikes travel free, but book a space in summer because each crossing takes 20.</p></details>
```

## Pen underline
A pen stroke draws itself under the link.
> Build a text link with an underline that looks drawn by hand.
- A slightly uneven stroke draws from left to right on hover or focus, in about 400ms.
- A plain thin underline is always there, so the link is recognisable without hovering.
- The stroke stretches to fit any length of text without getting thicker.
Avoid: a wobbling or looping line, using it on every link in a paragraph.
Done: it reads as one confident stroke, not a wavy decoration.
```html
<style>
.pen { position: relative; font: 600 1.375rem/1.4 var(--u-font); color: var(--u-ink); text-decoration: underline 1px var(--u-edge); text-underline-offset: 6px; }
.pen svg { position: absolute; left: 0; bottom: -8px; width: 100%; height: 12px; overflow: visible; pointer-events: none; }
.pen path { fill: none; stroke: var(--u-accent); stroke-width: 3; stroke-linecap: round; vector-effect: non-scaling-stroke; clip-path: inset(-6px 100% -6px -4px); transition: clip-path .4s ease-in-out; }
.pen:is(:hover, :focus-visible) path { clip-path: inset(-6px -4px); }
</style>
<a class="pen" href="#letters">Read letters from the workshop<svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7C20 3 45 4 62 5s28 0 38-2C82 6 60 8 38 10"/></svg></a>
```

## Cursor ring
A ring follows the pointer and opens around buttons.
> Build a ring that trails the pointer and opens up to frame a button.
- The normal cursor stays visible. A thin ring follows it with a slight lag.
- Over a button the ring grows into the button's own outline, and shrinks back when the pointer leaves.
- It appears only for a mouse, and never blocks clicks.
Avoid: hiding the real cursor, blend modes, a filled blob, using it on text.
Done: with the ring switched off, nothing on the page is harder to use.
```html
<style>
.ringed { position: relative; display: grid; place-items: center; min-height: 220px; background: var(--u-panel); border-radius: var(--u-r-panel); overflow: hidden; }
.ring { position: absolute; left: 0; top: 0; width: 36px; height: 36px; border: 2px solid var(--u-accent); border-radius: 18px; opacity: 0; pointer-events: none; transition: width .25s, height .25s, border-radius .25s, opacity .2s; }
</style>
<div class="ringed"><button class="btn" type="button">Open the archive</button><div class="ring" aria-hidden="true"></div></div>
<script>
{
  const area = document.querySelector('.ringed'), ring = area.querySelector('.ring');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let goal = { x: 0, y: 0, w: 36, h: 36 }, x = 0, y = 0, running = false;
  const step = () => {
    const pull = still.matches ? 1 : .22;
    x += (goal.x - x) * pull; y += (goal.y - y) * pull;
    ring.style.transform = `translate(${x}px, ${y}px)`;
    running = Math.hypot(goal.x - x, goal.y - y) > .1;
    if (running) requestAnimationFrame(step);
  };
  area.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const box = area.getBoundingClientRect(), button = event.target.closest('button');
    if (button) {
      const b = button.getBoundingClientRect();
      goal = { x: b.left - box.left - 7, y: b.top - box.top - 7, w: b.width + 14, h: b.height + 14 };
    } else goal = { x: event.clientX - box.left - 18, y: event.clientY - box.top - 18, w: 36, h: 36 };
    ring.style.width = `${goal.w}px`; ring.style.height = `${goal.h}px`;
    ring.style.borderRadius = button ? '9px' : '18px';
    ring.style.opacity = 1;
    if (!running) { running = true; requestAnimationFrame(step); }
  });
  area.addEventListener('pointerleave', () => { ring.style.opacity = 0; });
}
</script>
```
