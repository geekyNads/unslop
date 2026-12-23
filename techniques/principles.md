---
title: UX and animation
order: 4
intro: Twenty principles, each shown in one working control. The first twelve come from classic animation and the rest from how people use screens.
credit: Ideas from a reel by @charles.unemployed
ink: cobalt
cover: follow-through
tile: 3x2
stage: half 260
---

```html base
<style>
.demo { font: 1rem/1.5 var(--u-font); color: var(--u-ink); }
.demo p { margin: 0 0 16px; }
.demo button { min-height: 44px; padding: 0 18px; font: 600 1rem/1 var(--u-font); color: var(--u-on-accent); background: var(--u-ink); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); cursor: pointer; }
.demo button.quiet { color: var(--u-ink); background: none; border-color: var(--u-edge); }
.demo :focus-visible { outline: 3px solid var(--u-mark); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .demo *, .demo ::before, .demo ::after { transition: none !important; animation: none !important; } }
</style>
```

## Squash and stretch
A dropped ball flattens as it lands.
> Build a ball that drops and bounces, changing shape as it moves.
- It stretches slightly while moving fast and flattens on impact. Its area stays about the same.
- Each bounce is lower than the last and squashes less. It stops after three.
Avoid: squashing text or serious controls, distortion over 25%.
Done: it looks like rubber, not jelly.
```html
<style>
.court { position: relative; height: 170px; margin-bottom: 16px; border-bottom: 2px solid var(--u-ink); }
.ball { position: absolute; left: 24px; bottom: 0; width: 44px; height: 44px; background: var(--u-accent); border-radius: 50%; transform-origin: bottom; }
</style>
<div class="demo"><div class="court"><div class="ball"></div></div><button type="button">Drop the ball</button></div>
<script>
{
  const ball = document.querySelector('.ball'), still = matchMedia('(prefers-reduced-motion: reduce)');
  const at = (y, x, h, offset, easing) => ({ transform: `translateY(${-y}px) scale(${x}, ${h})`, offset, easing });
  document.querySelector('.demo button').addEventListener('click', () => {
    if (still.matches) return;
    ball.getAnimations().forEach(a => a.cancel());
    ball.animate([
      at(125, 1, 1, 0, 'ease-in'), at(4, .9, 1.12, .24), at(0, 1.22, .8, .29, 'ease-out'),
      at(66, 1, 1, .47, 'ease-in'), at(0, 1.12, .89, .65, 'ease-out'), at(24, 1, 1, .77, 'ease-in'),
      at(0, 1.05, .95, .89, 'ease-out'), at(0, 1, 1, 1),
    ], 1300);
  });
}
</script>
```

## Anticipation
A small pull back before the move.
> Build a Launch button whose rocket dips before it takes off.
- The rocket moves 6px down for about 180ms, then leaves upwards quickly.
- The wind-up is a quarter of the total time. The action itself starts at once, without waiting for the animation.
Avoid: delaying the result, winding up on things used all day.
Done: people see which way it will go before it goes.
```html
<style>
.launch { display: inline-flex; align-items: center; gap: 10px; overflow: hidden; }
.launch svg { width: 20px; height: 20px; }
.launch.go svg { animation: launch .7s forwards; }
@keyframes launch { 0% { transform: none; animation-timing-function: ease-out; } 26% { transform: translateY(6px); animation-timing-function: cubic-bezier(.7, 0, 1, .5); } 75%, 100% { transform: translateY(-44px); } }
</style>
<div class="demo"><button class="launch" type="button"><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1c3 2 4 5 4 8l3 4v3l-4-2H7l-4 2v-3l3-4c0-3 1-6 4-8zM8 16h4l-2 3z"/></svg><span role="status">Launch site</span></button></div>
<script>
{
  const button = document.querySelector('.launch'), label = button.querySelector('span');
  button.addEventListener('click', () => {
    if (button.classList.contains('go')) return;
    button.classList.add('go'); label.textContent = 'Site is live';
    setTimeout(() => { button.classList.remove('go'); label.textContent = 'Launch site'; }, 2200);
  });
}
</script>
```

## Staging
Everything else steps back while you work on one thing.
> Build a list of tasks where the one being edited has the reader's full attention.
- When a field in a row has focus, the other rows fade to 40%. They come back when it loses focus.
- The active row does not move or grow. Faded rows still respond to a click.
Avoid: covering the page with a dark layer, blurring the rest, fading on hover.
Done: at a glance you know which row is being changed.
```html
<style>
.rows { max-width: 30rem; margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--u-line); }
.rows li { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 10px 0; border-bottom: 1px solid var(--u-line); transition: opacity .2s; }
.rows:focus-within li:not(:focus-within) { opacity: .4; }
.rows input { width: 9rem; min-height: 40px; padding: 0 10px; font: inherit; color: inherit; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-control); }
</style>
<div class="demo"><ul class="rows">
  <li><label for="t1">Order the marquee</label><input id="t1" value="Friday"></li>
  <li><label for="t2">Confirm the band</label><input id="t2" value="Ask Rosa"></li>
  <li><label for="t3">Print the menus</label><input id="t3" value="200 copies"></li>
</ul></div>
```

## Pose to pose
Get the key positions right, then join them up.
> Build a parcel tracker that moves between three fixed positions.
- Design the three stages as still pictures first: packed, on the road, delivered. Each must make sense alone.
- Moving between them takes 400ms. If the stage changes midway, it turns towards the new one from where it is.
Avoid: a looping journey, movement that means nothing if paused.
Done: with motion switched off, all three stages are still clear.
```html
<style>
.route { position: relative; max-width: 26rem; height: 56px; margin-bottom: 20px; }
.route::before { content: ""; position: absolute; inset: auto 0 10px; height: 2px; background: var(--u-edge); }
.route i { position: absolute; left: 0; bottom: 12px; width: 40px; height: 32px; background: var(--u-accent); border-radius: 3px; transition: left .4s ease-in-out, rotate .4s ease-in-out; }
.route[data-stage="1"] i { left: calc(50% - 20px); rotate: -6deg; }
.route[data-stage="2"] i { left: calc(100% - 40px); }
</style>
<div class="demo"><div class="route" data-stage="0"><i></i></div><p role="status">Packed in Leeds</p><button type="button">Next stage</button></div>
<script>
{
  const route = document.querySelector('.route'), text = document.querySelector('.demo p');
  const stages = ['Packed in Leeds', 'On the road near Derby', 'Delivered to your porch'];
  document.querySelector('.demo button').addEventListener('click', () => {
    route.dataset.stage = (Number(route.dataset.stage) + 1) % 3;
    text.textContent = stages[route.dataset.stage];
  });
}
</script>
```

## Follow through
Loose parts keep moving after the main one stops.
> Build a shop sign that slides in, with a hanging board that swings before it settles.
- The rail arrives first. The board hangs from it and swings less each time, from its fixing point.
- The swing lasts under a second, and the words can be read throughout.
Avoid: everything swinging, endless sway, starting again on scroll.
Done: you can tell which part is fixed and which is hanging.
```html
<style>
.sign { width: 200px; height: 130px; margin-bottom: 12px; }
.sign::before { content: ""; display: block; height: 6px; background: var(--u-ink); }
.board { width: 140px; margin-left: 30px; padding-top: 22px; transform-origin: top center; background: linear-gradient(var(--u-ink) 0 0) 20px 0 / 2px 22px no-repeat, linear-gradient(var(--u-ink) 0 0) calc(100% - 20px) 0 / 2px 22px no-repeat; }
.board b { display: block; padding: 14px; text-align: center; font-size: 1.25rem; color: var(--u-on-accent); background: var(--u-accent); }
.sign.in { animation: rail .35s cubic-bezier(.2, 0, .3, 1); }
.sign.in .board { animation: swing 1s ease-in-out; }
@keyframes rail { from { transform: translateX(-120px); } }
@keyframes swing { 0%, 100% { transform: none; } 30% { transform: rotate(-13deg); } 52% { transform: rotate(8deg); } 72% { transform: rotate(-4deg); } 88% { transform: rotate(1.5deg); } }
</style>
<div class="demo"><div class="sign"><div class="board"><b>Open</b></div></div><button type="button">Open the shop</button></div>
<script>
{
  const sign = document.querySelector('.sign');
  document.querySelector('.demo button').addEventListener('click', () => { sign.classList.remove('in'); void sign.offsetWidth; sign.classList.add('in'); });
}
</script>
```

## Slow in and slow out
Things speed up and slow down, as they do in life.
> Show the same movement with constant speed and with easing, side by side.
- Both squares cover the same distance in the same 700ms. Only the timing curve differs.
- Use ease-out for things arriving, ease-in for things leaving, and ease-in-out for things moving within view.
Avoid: constant speed for anything but progress bars and spinners, one curve for everything.
Done: people can say which one feels heavier.
```html
<style>
.race { max-width: 28rem; margin-bottom: 16px; }
.race div { margin-bottom: 12px; }
.race i { display: block; width: 40px; height: 40px; background: var(--u-accent); border-radius: 4px; translate: 0; transition: margin-left .7s linear; }
.race div + div i { transition-timing-function: cubic-bezier(.65, 0, .35, 1); }
.race.far i { margin-left: calc(100% - 40px); }
</style>
<div class="demo"><div class="race"><div>Constant speed<i></i></div><div>Eased<i></i></div></div><button type="button">Move both</button></div>
<script>document.querySelector('.demo button').addEventListener('click', () => document.querySelector('.race').classList.toggle('far'));</script>
```

## Moving in arcs
Thrown things curve.
> Build an "Add to basket" button that sends the item to the basket along a curve.
- The item rises, then drops into the basket, in about 500ms. The count goes up when it lands.
- The real update happens at once. The flight only shows where it went.
Avoid: straight diagonal flight, spinning, making people wait to add another.
Done: people look at the basket without being told to.
```html
<style>
.throw { position: relative; display: flex; justify-content: space-between; align-items: flex-end; max-width: 28rem; height: 130px; }
.basket { padding: 12px 16px; font-weight: 600; border: 1px solid var(--u-ink); border-radius: var(--u-r-control); }
.lemon { position: absolute; width: 26px; height: 26px; margin: -13px; background: #e2b52b; border-radius: 50%; pointer-events: none; }
</style>
<div class="demo throw"><button type="button">Add lemons, $3</button><div class="basket" role="status">Basket: <span>0</span></div></div>
<script>
{
  const area = document.querySelector('.throw'), button = area.querySelector('button'), basket = area.querySelector('.basket'), count = basket.querySelector('span');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const middle = el => { const a = area.getBoundingClientRect(), b = el.getBoundingClientRect(); return [b.left - a.left + b.width / 2, b.top - a.top + b.height / 2]; };
  button.addEventListener('click', () => {
    const land = () => { count.textContent = Number(count.textContent) + 1; };
    if (still.matches) return land();
    const [x1, y1] = middle(button), [x2, y2] = middle(basket), lemon = document.createElement('i');
    lemon.className = 'lemon';
    lemon.style.cssText = `left:0;top:0;offset-path:path("M${x1} ${y1}Q${(x1 + x2) / 2} ${y1 - 190} ${x2} ${y2}");offset-anchor:center;margin:0`;
    area.append(lemon);
    lemon.animate({ offsetDistance: ['0%', '100%'] }, { duration: 500, easing: 'cubic-bezier(.4, .1, .7, .9)' }).finished.then(() => { lemon.remove(); land(); });
  });
}
</script>
```

## Secondary action
A small reaction that supports the main one.
> Build a "Remind me" switch where the bell reacts as the setting changes.
- The main action is the label and state changing. The bell gives one short ring alongside.
- Take the bell away and the control is still complete.
Avoid: a reaction bigger than the action, ringing again later to get attention.
Done: people notice the setting first and the bell second.
```html
<style>
.remind { display: inline-flex; align-items: center; gap: 10px; min-width: 11rem; }
.remind svg { width: 20px; height: 20px; transform-origin: 50% 10%; }
.remind[aria-pressed="true"] { background: var(--u-accent) !important; }
.remind[aria-pressed="true"] svg { animation: ring .5s ease-in-out; }
@keyframes ring { 20% { rotate: 16deg; } 45% { rotate: -12deg; } 70% { rotate: 6deg; } }
</style>
<div class="demo"><button class="remind" type="button" aria-pressed="false"><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1a5 5 0 0 1 5 5c0 5 2 7 3 8H2c1-1 3-3 3-8a5 5 0 0 1 5-5zM8 16h4a2 2 0 0 1-4 0z"/></svg><span>Remind me</span></button></div>
<script>
document.querySelector('.remind').addEventListener('click', event => {
  const button = event.currentTarget, on = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', on);
  button.querySelector('span').textContent = on ? 'Reminder set' : 'Remind me';
});
</script>
```

## Snappy timing
The same menu at 150ms and at 600ms.
> Build a menu that opens in 150ms, and show it next to a slow one.
- Small controls take 100 to 200ms, panels 200 to 300ms. Closing is faster than opening.
- The menu can be used straight away, even while it is still opening.
Avoid: anything over 400ms for a control, delays before the movement starts.
Done: open it ten times in a row without getting impatient.
```html
<style>
.menus { display: flex; flex-wrap: wrap; gap: 32px; min-height: 190px; }
.menus ul { width: 10rem; margin: 6px 0 0; padding: 6px 0; list-style: none; border: 1px solid var(--u-edge); border-radius: var(--u-r-control); transform-origin: top left; transform: scale(.96); opacity: 0; visibility: hidden; transition: all 0s; transition-property: transform, opacity, visibility; transition-duration: var(--t); }
.menus .open ul { transform: none; opacity: 1; visibility: visible; }
.menus li { padding: 6px 14px; }
</style>
<div class="demo menus">
  <div style="--t:.15s"><button type="button" aria-expanded="false">Quick, 150ms</button><ul><li>Rename</li><li>Duplicate</li><li>Archive</li></ul></div>
  <div style="--t:.6s"><button class="quiet" type="button" aria-expanded="false">Slow, 600ms</button><ul><li>Rename</li><li>Duplicate</li><li>Archive</li></ul></div>
</div>
<script>
for (const button of document.querySelectorAll('.menus button')) button.addEventListener('click', () => button.setAttribute('aria-expanded', button.parentElement.classList.toggle('open')));
</script>
```

## Exaggerated feedback
A wrong code shakes its head.
> Build a four-digit gate code field with a clear reaction to a wrong code.
- The field shakes sideways three times in 350ms, 8px at most, and a message says what to try.
- The digits stay, selected, ready to be typed over. The message is announced.
- Any code but 2468 is wrong in this demo.
Avoid: shaking the whole page, relying on motion or red alone, clearing what was typed.
Done: with the sound and motion off, it is still obvious the code was wrong.
```html
<style>
.gate { display: flex; gap: 8px; }
.gate input { width: 8rem; min-height: 44px; padding: 0 12px; box-sizing: border-box; font: 600 1.25rem/1 var(--u-font); letter-spacing: .2em; border: 1px solid var(--u-edge); border-radius: var(--u-r-control); }
.gate.wrong input { border: 2px solid var(--u-danger); animation: shake .35s; }
.demo .note { min-height: 1.5em; margin: 10px 0 0; }
@keyframes shake { 20%, 60% { transform: translateX(-8px); } 40%, 80% { transform: translateX(7px); } }
</style>
<div class="demo"><label for="code">Gate code</label><form class="gate"><input id="code" inputmode="numeric" maxlength="4" autocomplete="off" aria-describedby="gate-note"><button>Open gate</button></form><p class="note" id="gate-note" role="status">It’s in your booking email.</p></div>
<script>
{
  const form = document.querySelector('.gate'), input = form.querySelector('input'), note = document.querySelector('.note');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const right = input.value === '2468';
    form.classList.remove('wrong'); void form.offsetWidth;
    form.classList.toggle('wrong', !right);
    note.textContent = right ? 'Gate open. Close it behind you.' : 'That code is wrong. Check the email we sent today.';
    if (!right) input.select();
  });
}
</script>
```

## Solid drawing in 3D
A box that keeps its shape as it turns.
> Build a parcel that can be turned to see its sides.
- Use real 3D faces, with perspective and one fixed light. Faces get darker as they turn away.
- A labelled slider turns it, so it works by mouse, touch and keyboard.
Avoid: spinning by itself, faces lit from different directions, a flat icon with a fake shadow.
Done: at every angle it looks like the same box.
```html
<style>
.view { height: 190px; display: grid; place-items: center; perspective: 700px; }
.cube { position: relative; width: 110px; height: 110px; transform-style: preserve-3d; transform: rotateX(-20deg) rotateY(calc(var(--turn) * 1deg)); }
.cube b { position: absolute; inset: 0; display: grid; place-items: center; color: #3a2a18; background: #c99a62; }
.cube b:nth-child(1) { transform: translateZ(55px); } .cube b:nth-child(2) { transform: rotateY(90deg) translateZ(55px); }
.cube b:nth-child(3) { transform: rotateY(180deg) translateZ(55px); } .cube b:nth-child(4) { transform: rotateY(270deg) translateZ(55px); }
.cube b:nth-child(5) { transform: rotateX(90deg) translateZ(55px); background: #dcb27c; }
.demo input[type=range] { width: 100%; max-width: 20rem; accent-color: var(--u-accent); }
</style>
<div class="demo"><div class="view"><div class="cube" aria-hidden="true"><b>To</b><b>Fragile</b><b>From</b><b>Top up</b><b></b></div></div><label>Turn the parcel<br><input type="range" min="0" max="360" value="35"></label></div>
<script>
{
  const cube = document.querySelector('.cube'), range = document.querySelector('.demo input');
  const turn = () => {
    cube.style.setProperty('--turn', range.value);
    // Light comes from the front left.
    [0, 90, 180, 270].forEach((side, i) => { cube.children[i].style.filter = `brightness(${.78 + .24 * Math.cos((side + Number(range.value) + 35) * Math.PI / 180)})`; });
  };
  range.addEventListener('input', turn);
  turn();
}
</script>
```

## Overall appeal
Small details that make a tick satisfying.
> Build a shopping list where ticking something off feels good every time.
- The tick draws itself in 180ms, and a line crosses the text just after.
- Weight, corners and timing match across the box, the tick and the line. Unticking is instant.
Avoid: confetti, sound, moving finished items away while someone is still looking.
Done: people tick a second one just because it's pleasant.
```html
<style>
.shop { margin: 0; padding: 0; list-style: none; }
.shop label { display: inline-flex; align-items: center; gap: 12px; min-height: 44px; cursor: pointer; }
.shop input { position: absolute; opacity: 0; }
.shop svg { width: 24px; height: 24px; fill: none; stroke: var(--u-ink); stroke-width: 2; }
.shop path { stroke: var(--u-on-accent); stroke-width: 2.5; stroke-dasharray: 1; stroke-dashoffset: 1; }
.shop span { background: linear-gradient(currentColor 0 0) 0 55% / 0 2px no-repeat; }
.shop :checked + svg rect { fill: var(--u-accent); stroke: var(--u-accent); }
.shop :checked + svg path { stroke-dashoffset: 0; transition: stroke-dashoffset .18s ease-out; }
.shop :checked ~ span { color: var(--u-muted); background-size: 100% 2px; transition: background-size .2s .1s ease-out; }
.shop :focus-visible + svg { outline: 3px solid var(--u-mark); outline-offset: 2px; }
</style>
<div class="demo"><ul class="shop">
  <li><label><input type="checkbox"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4"/><path pathLength="1" d="m7 12.5 3.5 3.5L17 8.5"/></svg><span>Two limes</span></label></li>
  <li><label><input type="checkbox"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4"/><path pathLength="1" d="m7 12.5 3.5 3.5L17 8.5"/></svg><span>Coriander</span></label></li>
  <li><label><input type="checkbox"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4"/><path pathLength="1" d="m7 12.5 3.5 3.5L17 8.5"/></svg><span>Rice noodles</span></label></li>
</ul></div>
```

## Fitts's law
Big and near is faster than small and far.
> Build a quick test comparing a small distant button with a large near one.
- Pressing Start shows a target. Time how long it takes to hit, first small and far, then large and near.
- Show both times in plain words.
- In the product, put the main action close to where people finish, and make it at least 44px high.
Avoid: a tiny close mark in a far corner, links as the main action.
Done: the second time is usually shorter, and people can see why.
```html
<style>
.reach { position: relative; max-width: 32rem; height: 150px; }
.reach .target { position: absolute; background: var(--u-accent); border-color: var(--u-accent); }
.reach .small { right: 0; bottom: 0; min-height: 24px; height: 24px; padding: 0 6px; font-size: .75rem; }
.reach .large { left: 104px; top: 0; height: 64px; width: 10rem; }
</style>
<div class="demo"><div class="reach"><button type="button">Start</button></div><p role="status">Press Start, then the blue button.</p></div>
<script>
{
  const area = document.querySelector('.reach'), start = area.querySelector('button'), text = document.querySelector('.demo p');
  let small = 0;
  start.addEventListener('click', () => {
    area.querySelector('.target')?.remove();
    const target = document.createElement('button'), from = performance.now();
    target.type = 'button'; target.textContent = 'Here';
    target.className = `target ${small ? 'large' : 'small'}`;
    area.append(target);
    target.addEventListener('click', () => {
      const took = Math.round(performance.now() - from);
      target.remove(); start.focus();
      text.textContent = small ? `Small and far took ${small}ms. Large and near took ${took}ms.` : `Small and far took ${took}ms. Press Start again for the large one.`;
      small = small ? 0 : took;
    });
  });
}
</script>
```

## Bigger hit areas
The target is larger than the icon.
> Build a row of small icon buttons that are easy to press.
- Icons stay 20px. The area that responds is at least 44px square, and neighbouring areas don't overlap.
- A checkbox in this demo shows the hidden areas.
Avoid: making only the icon itself clickable, areas that overlap, icons without names.
Done: pressing slightly beside an icon still works.
```html
<style>
.icons { display: flex; margin: 0 0 12px -12px; }
.demo .icons button { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; color: var(--u-ink); background: none; border: 1px dashed transparent; }
.icons svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; }
.demo:has(:checked) .icons button { background: var(--u-panel); border-color: var(--u-accent); }
.demo label { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; }
</style>
<div class="demo">
  <div class="icons">
    <button type="button" aria-label="Edit"><svg viewBox="0 0 20 20"><path d="m3 17 1-4L14 3l3 3L7 16z"/></svg></button>
    <button type="button" aria-label="Copy"><svg viewBox="0 0 20 20"><path d="M7 7h10v10H7zM13 7V3H3v10h4"/></svg></button>
    <button type="button" aria-label="Delete"><svg viewBox="0 0 20 20"><path d="M3 5h14M8 5V3h4v2M5 5l1 12h8l1-12"/></svg></button>
  </div>
  <p role="status">Nothing pressed yet.</p>
  <label><input type="checkbox">Show the hit areas</label>
</div>
<script>
document.querySelector('.icons').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) document.querySelector('.demo p').textContent = `${button.ariaLabel} pressed.`;
});
</script>
```

## Hick's law
Fewer choices first, the rest one step away.
> Build a "What went wrong?" question that shows three common answers and keeps the rest behind one button.
- Show the three answers most people need. "Something else" reveals the others in the same list.
- Nothing already on screen moves when the list grows.
Avoid: hiding the common answer, a second page for the rest, twelve equal buttons.
Done: most people answer without opening the full list.
```html
<style>
.demo fieldset { margin: 0; padding: 0; border: 0; }
.demo legend { margin-bottom: 8px; font-size: 1.125rem; font-weight: 600; }
.demo label { display: flex; align-items: center; gap: 10px; min-height: 40px; }
.demo input { width: 18px; height: 18px; accent-color: var(--u-accent); }
.demo button { margin-top: 8px; }
</style>
<div class="demo"><fieldset><legend>What went wrong?</legend>
  <label><input type="radio" name="why">It arrived late</label><label><input type="radio" name="why">Something was missing</label><label><input type="radio" name="why">It was damaged</label>
  <div hidden tabindex="-1"><label><input type="radio" name="why">Wrong size</label><label><input type="radio" name="why">Charged twice</label><label><input type="radio" name="why">Left at the wrong address</label></div>
</fieldset><button class="quiet" type="button">Something else</button></div>
<script>
document.querySelector('.demo button').addEventListener('click', event => {
  const more = document.querySelector('.demo fieldset div');
  more.hidden = false; more.querySelector('input').focus();
  event.currentTarget.remove();
});
</script>
```

## Miller's law
Long codes are easier in small groups.
> Build a booking reference field that groups digits as they are typed.
- Twelve digits appear in groups of four. Spaces are added while typing and removed before saving.
- Pasting works with or without spaces. The cursor stays where the person is editing.
Avoid: three separate boxes, rejecting spaces, a mask of underscores.
Done: someone can read the number back over the phone without losing their place.
```html
<style>
.ref { display: block; width: 15rem; max-width: 100%; min-height: 48px; margin-top: 6px; padding: 0 12px; box-sizing: border-box; font: 600 1.25rem/1 var(--u-font); font-variant-numeric: tabular-nums; border: 1px solid var(--u-edge); border-radius: var(--u-r-control); }
</style>
<div class="demo"><label>Booking reference<input class="ref" inputmode="numeric" autocomplete="off" value="4071 2288 9310"></label></div>
<script>
document.querySelector('.ref').addEventListener('input', event => {
  const field = event.target, before = field.value.slice(0, field.selectionStart).replace(/\D/g, '').length;
  field.value = field.value.replace(/\D/g, '').slice(0, 12).replace(/(\d{4})(?=\d)/g, '$1 ');
  // Put the cursor back after the same digit.
  let at = 0;
  for (let seen = 0; seen < before && at < field.value.length; at++) if (field.value[at] !== ' ') seen++;
  field.setSelectionRange(at, at);
});
</script>
```

## Doherty threshold
Respond within 400ms, even if the work takes longer.
> Build a Save button that responds at once while the server takes two seconds.
- The state changes on press. The save finishes quietly in the background.
- If it fails, the button goes back and says so, with a way to try again.
- The checkbox in this demo makes the save fail.
Avoid: blocking the page with a spinner, claiming success for payments before they succeed.
Done: it feels instant, and it never lies for more than a moment.
```html
<style>
.keep { min-width: 8.5rem; }
.demo label { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; }
</style>
<div class="demo"><button class="keep" type="button" aria-pressed="false">Save recipe</button><p role="status" style="min-height:1.5em;margin:12px 0 4px"></p><label><input type="checkbox">Make the save fail</label></div>
<script>
{
  const button = document.querySelector('.keep'), text = document.querySelector('.demo p'), fail = document.querySelector('.demo input');
  const show = saved => { button.setAttribute('aria-pressed', saved); button.textContent = saved ? 'Saved' : 'Save recipe'; };
  let latest = 0;
  // Replace with your request.
  const send = () => new Promise((done, stop) => setTimeout(fail.checked ? stop : done, 2000));
  button.addEventListener('click', async () => {
    const saved = button.getAttribute('aria-pressed') !== 'true', turn = ++latest;
    show(saved); text.textContent = '';
    try { await send(); } catch {
      if (turn !== latest) return;
      show(!saved); text.textContent = 'That didn’t save. Check your connection and press it again.';
    }
  });
}
</script>
```

## Postel's law
Accept what people type and tidy it yourself.
> Build a time field that understands the ways people write times.
- Accept "9", "930", "9.30", "9:30 pm" and "21:30". When they leave the field, show it as "9:30 pm".
- If it can't be read, keep what they typed and give an example that works.
- A number on its own means morning from 7 to 11, and afternoon otherwise. Say how it was read.
Avoid: a format rule printed beside the field, refusing over a full stop or a space.
Done: five people type the time five ways and all of them work.
```html
<style>
.time { display: block; width: 11rem; min-height: 48px; margin-top: 6px; padding: 0 12px; box-sizing: border-box; font: inherit; border: 1px solid var(--u-edge); border-radius: var(--u-r-control); }
.demo p { margin: 8px 0 0; color: var(--u-muted); }
</style>
<div class="demo"><label>Pick-up time<input class="time" autocomplete="off"></label><p role="status">Write it any way you like.</p></div>
<script>
{
  const read = text => {
    const m = text.trim().toLowerCase().match(/^(\d{1,2})[:. h]?(\d{2})?\s*([ap])?\.?m?\.?$/);
    if (!m) return null;
    let hour = Number(m[1]); const minute = Number(m[2] ?? 0);
    if (hour > 23 || minute > 59 || (m[3] && (hour > 12 || !hour))) return null;
    if (m[3]) hour = hour % 12 + (m[3] === 'p' ? 12 : 0);
    else if (hour >= 1 && hour < 7) hour += 12;
    return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`;
  };
  const field = document.querySelector('.time'), text = document.querySelector('.demo p');
  field.addEventListener('change', () => {
    const time = read(field.value);
    if (time) field.value = time;
    text.textContent = time ? `We’ll have it ready at ${time}.` : 'We couldn’t read that. Try something like 9:30 pm.';
  });
}
</script>
```

## Jakob's law
People expect your site to work like the others they use.
> Build a shop header with everything where people already look for it.
- Name on the left and it links home. Search in the middle. Account and basket on the right, basket last.
- Use the usual words: "Search", "Sign in", "Basket". On a phone, search moves to its own full-width row.
Avoid: inventive names, a menu button on a wide screen, search hidden behind an icon.
Done: a first-time visitor finds the basket without reading.
```html
<style>
.shopbar { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; padding-bottom: 16px; border-bottom: 1px solid var(--u-line); }
.shopbar a { padding: 10px 0; color: inherit; text-decoration: none; }
.shopbar a:hover { text-decoration: underline; text-underline-offset: 4px; }
.shopbar .home { font-size: 1.25rem; font-weight: 700; }
.shopbar form { display: flex; flex: 1 1 14rem; }
.shopbar input { flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; box-sizing: border-box; font: inherit; border: 1px solid var(--u-edge); border-right: 0; border-radius: 4px 0 0 4px; }
.shopbar form button { border-radius: 0 4px 4px 0; }
@media (max-width: 560px) { .shopbar form { order: 1; flex-basis: 100%; } .shopbar .home { margin-right: auto; } }
</style>
<div class="demo"><header class="shopbar"><a class="home" href="#home">Hobbs Hardware</a><form role="search" onsubmit="return false"><input type="search" aria-label="Search the shop" placeholder="Hinges, paint, rope"><button>Search</button></form><a href="#account">Sign in</a><a href="#basket">Basket (2)</a></header></div>
```

## Frequency of use
The more often it's used, the less it should move.
> Build a command list used many times a day, with no animation on its highlight.
- Arrow keys move the highlight instantly, with no slide or fade, and wrap at the ends. Enter runs the command.
- Hovering highlights as well. There is only ever one highlight.
- Keep animation for things people see once a week.
Avoid: a sliding highlight, fading results in as people type.
Done: hold the down arrow and the highlight keeps up.
```html
<style>
.commands { width: 16rem; max-width: 100%; margin: 0 0 12px; padding: 6px; box-sizing: border-box; list-style: none; border: 1px solid var(--u-edge); border-radius: var(--u-r-panel); }
.commands li { padding: 9px 10px; border-radius: 3px; cursor: pointer; }
.commands [aria-selected="true"] { color: var(--u-on-accent); background: var(--u-accent); }
</style>
<div class="demo"><ul class="commands" role="listbox" tabindex="0" aria-label="Commands" aria-activedescendant="c0">
  <li role="option" id="c0" aria-selected="true">New file</li><li role="option" id="c1">Open recent</li><li role="option" id="c2">Search docs</li><li role="option" id="c3">Settings</li>
</ul><p role="status">Press the arrow keys, then Enter.</p></div>
<script>
{
  const list = document.querySelector('.commands'), items = [...list.children], text = document.querySelector('.demo p');
  let at = 0;
  const pick = i => {
    items[at].setAttribute('aria-selected', false);
    at = (i + items.length) % items.length;
    items[at].setAttribute('aria-selected', true);
    list.setAttribute('aria-activedescendant', items[at].id);
  };
  const run = () => { text.textContent = `${items[at].textContent} chosen.`; };
  list.addEventListener('keydown', event => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) { event.preventDefault(); pick(at + step); }
    if (event.key === 'Enter') run();
  });
  items.forEach((item, i) => item.addEventListener('pointermove', () => { if (i !== at) pick(i); }));
  list.addEventListener('click', event => { if (event.target !== list) run(); });
}
</script>
```
