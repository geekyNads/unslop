---
title: Play
order: 45
group: Games
intro: Parts for games and toys, and for anything that should feel like a thing you hold. They answer at once, and losing is never the software's fault.
ink: vermilion
cover: joystick 640
---

## Retro window
A window from an old computer, with fish in it.
> Build the windows for a desktop toy: a fish tank that sits on your screen.
- Drag a window by its title, or move it with the arrow keys once the title has the focus.
- The one you press comes to the front. The bar at the bottom brings back what you closed.
- Edges look raised only on what can be pressed.
- The fish come when they're fed.
Avoid: copying the old system's icons, buttons the size of a full stop, a fake hourglass.
Done: someone who never saw 1995 still knows how to move it.
Also: windows 95, old mac window, desktop window
Stage: wide 500
```html
<style>
.u-retro { position: relative; isolation: isolate; width: 100%; height: 440px; overflow: hidden; font: 1rem/1.35 var(--u-font); color: #17191c; background: #0e9b91; border-radius: var(--u-r-panel); }
.u-retro :is(article, footer), .u-retro .old { background: #dfe1e4; border: 1px solid #17191c; box-shadow: inset 2px 2px #fff, inset -2px -2px #8b9098; }
.u-retro [hidden] { display: none; }
.u-retro article { position: absolute; left: 0; top: 0; display: flex; flex-direction: column; box-sizing: border-box; width: var(--w); max-width: calc(100% - 14px); padding: 5px; }
.u-retro article.full { width: 100%; max-width: none; height: calc(100% - 46px); translate: none !important; }
.u-retro header { display: flex; align-items: center; gap: 3px; height: 34px; padding: 0 4px 0 10px; font-weight: 750; letter-spacing: -.02em; color: #fff; background: #5d636c; outline-color: #fff; outline-offset: -5px; touch-action: none; user-select: none; cursor: grab; }
.u-retro .front header { background: #b0300c; }
.u-retro header i { flex: 1; height: 10px; margin: 0 8px; border-block: 2px solid; border-image: none; opacity: .55; }
.u-retro header i::before { content: ""; display: block; margin-top: 2px; border-top: 2px solid; }
.u-retro .old { display: inline-flex; align-items: center; justify-content: center; min-height: 34px; padding: 0 14px 2px; font: 650 1rem/1 var(--u-font); color: #17191c; white-space: nowrap; border-radius: 0; cursor: pointer; }
.u-retro .old:active, .u-retro .old[aria-pressed="true"] { padding: 2px 13px 0 15px; box-shadow: inset 2px 2px #8b9098, inset -2px -2px #fff; }
.u-retro header .old { width: 28px; min-height: 26px; padding: 0; }
.u-retro header svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2.5; }
.u-retro .tank { display: block; flex: 1; width: 100%; min-height: 0; margin-top: 5px; border: 1px solid; }
.u-retro .full .tank { height: 0; }
.u-retro .row { display: flex; align-items: center; gap: 12px; padding: 7px 5px 3px; }
.u-retro .note { margin: 5px 0 0; padding: 12px 14px 16px; background: #fff; border: 1px solid; }
.u-retro .note b { display: block; font-size: 1.75rem; line-height: 1.1; font-weight: 850; letter-spacing: -.055em; }
.u-retro footer { position: absolute; z-index: 9; inset: auto 0 0; display: flex; align-items: center; gap: 5px; height: 46px; padding: 0 12px 0 6px; box-sizing: border-box; }
.u-retro footer time { margin-left: auto; font-weight: 650; }
</style>
<section class="u-retro" aria-label="Desktop"><article data-name="Kevin.txt" data-x=".62" data-y=".1" data-small=".58" style="--w: 16rem" aria-label="Kevin.txt"><header tabindex="0"><span>Kevin.txt</span><i></i></header><p class="note"><b>Kevin</b>The black one. He’s four. He likes peas and the left side of the tank.</p></article><article data-name="Fish" data-x=".1" data-y=".12" data-small=".03" style="--w: 30rem" aria-label="Fish"><header tabindex="0"><span>Fish</span><i></i></header><svg class="tank" viewBox="0 0 420 210" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Three fish in a tank"><path fill="#8ecbf5" d="M0-300h420v510H0z"/><path fill="#5aa5d8" d="M0 0h420v5H0z"/><path fill="#f8b62b" d="M0 184q60-14 130-4t150-6 140 4v32H0z"/><path fill="none" stroke="#16794a" stroke-width="7" stroke-linecap="round" d="M52 186q-14-30 2-56t-4-52m18 108q12-26 0-46t8-40M368 184q12-34-4-62t6-50"/><path fill="#7b1832" d="M286 180v-34h12v-12h12v12h14v-12h12v12h12v34z"/><path fill="#17191c" d="M311 180v-14a7 7 0 0 1 14 0v14z"/><g class="food"></g><g class="fish" fill="#f2542d"><path d="M26 0C18-15-4-19-20-3L-38-15q5 15 0 30L-20 3C-4 19 18 15 26 0z"/><circle cx="13" cy="-4" r="2.6" fill="#17191c"/></g><g class="fish" fill="#17191c"><path d="M30 0C20-20-6-22-22-4l-22-14q6 18 0 36L-22 4C-6 22 20 20 30 0z"/><circle cx="15" cy="-5" r="4" fill="#fff"/></g><g class="fish" fill="#fff"><path d="M20 0C14-11-3-14-14-2l-14-9q4 11 0 22L-14 2C-3 14 14 11 20 0z"/><circle cx="10" cy="-3" r="2.2" fill="#17191c"/></g></svg><div class="row"><button type="button" class="old feed">Feed them</button><span role="status">Three fish, all hungry</span></div></article><footer><time></time></footer></section>
<script>
/*drag-js*/
const desk = document.querySelector('.u-retro'), bar = desk.querySelector('footer'), tank = desk.querySelector('.tank'), say = desk.querySelector('[role=status]'); let order = [...desk.querySelectorAll('article')];
const front = el => { order = [...order.filter(one => one !== el), el]; order.forEach((one, i) => { one.style.zIndex = i; const on = one === el && !el.hidden; one.classList.toggle('front', on); one.tab.ariaPressed = on; }); };
for (const el of order) {
  const { name, x, y, small } = el.dataset, head = el.querySelector('header'), at = [x * desk.clientWidth, (desk.clientWidth < 600 ? small : y) * desk.clientHeight]; let start;
  el.tab = Object.assign(document.createElement('button'), { type: 'button', className: 'old', textContent: name }); bar.lastChild.before(el.tab); el.tab.addEventListener('click', () => { el.hidden = !el.hidden && el === order.at(-1); front(el); });
  const move = (left, top) => { at[0] = Math.max(6 - el.offsetWidth + 90, Math.min(desk.clientWidth - 90, left)); at[1] = Math.max(4, Math.min(desk.clientHeight - 90, top)); el.style.translate = `${at[0]}px ${at[1]}px`; };
  for (const [label, art, act] of [['Close', 'M2 2l10 10M12 2 2 12', () => { el.hidden = true; front(el); el.tab.focus(); }], ['Fill the screen', 'M2 2h10v10H2zM2 3h10', () => el.classList.toggle('full')]]) { const button = Object.assign(document.createElement('button'), { type: 'button', className: 'old', ariaLabel: `${label}: ${name}`, innerHTML: `<svg viewBox="0 0 14 14" aria-hidden="true"><path d="${art}"/></svg>` }); button.addEventListener('click', act); head.querySelector('i').after(button); }
  drag(head, (event, down) => move(start[0] + event.clientX - down.clientX, start[1] + event.clientY - down.clientY), down => { if (down.target.closest('button') || el.matches('.full')) return false; start = [...at]; });
  head.addEventListener('keydown', event => { const by = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[event.key]; if (by && event.target === head) { event.preventDefault(); move(at[0] + by[0], at[1] + by[1]); } });
  el.addEventListener('pointerdown', () => front(el)); el.addEventListener('focusin', () => front(el)); move(Math.min(at[0], Math.max(6, desk.clientWidth - el.offsetWidth - 8)), at[1]);
}
front(order.at(-1));
const tell = () => { bar.lastChild.textContent = new Date().toTimeString().slice(0, 5); }; tell(); setInterval(tell, 5000);
const fish = [...tank.querySelectorAll('.fish')].map((el, i) => ({ el, x: 120 + i * 90, y: [60, 118, 90][i], way: i % 2 ? -1 : 1 })), bowl = tank.querySelector('.food'); let food = [];
const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), show = () => { for (const { el, x, y, way } of fish) el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${way} 1)`); bowl.innerHTML = food.map(({ x, y }) => `<circle cx="${x}" cy="${y.toFixed(1)}" r="3.5" fill="#7a4a2c"/>`).join(''); };
const swim = () => {
  requestAnimationFrame(swim); if (tank.closest('article').hidden) return; for (const crumb of food) crumb.y = Math.min(178, crumb.y + .45);
  for (const one of fish) { const to = food.length ? food.reduce((a, b) => far(a, one) < far(b, one) ? a : b) : one.to ??= { x: 40 + Math.random() * 340, y: 40 + Math.random() * 110 }, gap = far(to, one), speed = food.length ? 2.2 : .5; if (gap < 9) { food = food.filter(crumb => crumb !== to); one.to = undefined; if (!food.length) say.textContent = 'Three fish, all full'; continue; } one.x += (to.x - one.x) / gap * speed; one.y += (to.y - one.y) / gap * speed; if (Math.abs(to.x - one.x) > 6) one.way = Math.sign(to.x - one.x); } show();
};
desk.querySelector('.feed').addEventListener('click', () => { say.textContent = 'Here they come'; food.push(...Array.from({ length: 7 }, () => ({ x: Math.round(60 + Math.random() * 300), y: 4 + Math.random() * 14 }))); if (still) { food = []; say.textContent = 'Three fish, all full'; } });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches; show(); if (!still) swim();
</script>
```

## Joystick
One stick for steering, with a thumb or the keys.
> Build the stick for steering a tugboat around a harbour on a phone.
- The further you push it, the faster the boat goes. Let go and it springs back.
- The whole circle listens, so your thumb doesn't have to find the middle.
- The arrow keys do the same, two at once for a diagonal.
- It counts what's left to pick up.
Avoid: four small arrows, a stick on top of the thing you're steering, a boat that turns on the spot.
Done: somebody picks up all four buoys with one thumb.
Also: gamepad, thumb stick, d-pad
Stage: half 580
```html
<style>
/*btn*/
.u-tug { width: min(34rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-tug > svg { display: block; width: 100%; border-radius: var(--u-r-panel); }
.u-tug > div { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 16px; }
.u-tug h3 { margin: 0 0 10px; font-size: clamp(1.75rem, 6vw, 2.75rem); line-height: .95; font-weight: 850; letter-spacing: -.06em; text-wrap: balance; }
.u-tug .stick { position: relative; flex: none; width: 148px; height: 148px; background: #17191c; border-radius: 50%; touch-action: none; cursor: grab; }
.u-tug .stick::before { content: ""; position: absolute; inset: 12px; border: 2px solid #5d636c; border-radius: 50%; }
.u-tug .stick i { position: absolute; inset: 37px; background: #f2542d; border-radius: 50%; box-shadow: inset 0 -8px #b0300c; translate: calc(var(--x, 0) * 38px) calc(var(--y, 0) * 38px); }
.u-tug .stick:not(.held) i { transition: translate .28s cubic-bezier(.3, 1.7, .5, 1); }
@media (prefers-reduced-motion: reduce) { .u-tug .stick i { transition: none; } }
</style>
<section class="u-tug"><svg viewBox="0 0 520 330" role="img" aria-label="A harbour with a tugboat"><path fill="#5aa5d8" d="M0 0h520v330H0z"/><path fill="none" stroke="#8ecbf5" stroke-width="4" stroke-linecap="round" d="M60 90h34m120-50h26m190 120h34M70 250h26m210 40h34m70-10h22M260 150h24"/><path fill="#dfe1e4" d="M0 0h150v34H40v70H0z"/><path fill="#17191c" d="M150 14h14v20h-14zM14 104h20v14H14z"/><path fill="#f8b62b" d="M340 92q34-28 74-6t26 58-60 34-62-32 22-54z"/><path fill="#16794a" d="M352 100q28-20 56-4t18 42-44 24-46-22 16-40z"/><path fill="#fff" d="M382 100h16l5 48h-26z"/><path fill="#f2542d" d="M380 118h20l2 14h-24zM380 88h20v13h-20z"/><path fill="#f8b62b" d="M150 226q24-18 46-4t10 34-40 14-30-22 14-22z"/><g class="buoys"></g><g class="boat"><path class="wake" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M-12 30q-6 16-16 24M12 30q6 16 16 24"/><path fill="#17191c" d="M0-34c14 10 18 26 17 44l-3 18h-28l-3-18C-18-8-14-24 0-34z"/><path fill="#b0300c" d="M0-25c9 8 11 20 10 34l-2 13H-8l-2-13C-11-5-9-17 0-25z"/><path fill="#fff" d="M-8-8H8V7H-8z"/><circle cy="14" r="5" fill="#f8b62b"/></g></svg><div><div><h3 role="status"></h3><button type="button" class="u-btn">Start again</button></div><div class="stick" tabindex="0" role="application" aria-label="Steering. Use the arrow keys"><i></i></div></div></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-tug'), boat = root.querySelector('.boat'), wake = root.querySelector('.wake'), stick = root.querySelector('.stick'), say = root.querySelector('h3'), rocks = [[380, 134, 62], [178, 246, 38], [20, 50, 46], [90, 8, 40]], keys = new Set();
let at, way, speed = 0, push = [0, 0], buoys, frame;
const words = ['None left. Home for tea', 'One buoy left', 'Two buoys left', 'Three buoys left', 'Four buoys to pick up'];
const show = () => {
  boat.setAttribute('transform', `translate(${at[0].toFixed(1)} ${at[1].toFixed(1)}) rotate(${way.toFixed(1)}) scale(.82)`); wake.style.opacity = Math.min(1, speed / 1.5);
  root.querySelector('.buoys').innerHTML = buoys.map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="13" fill="#17191c"/><circle r="10" fill="#f2542d"/><path d="M-10 0h20" stroke="#fff" stroke-width="6"/></g>`).join(''); if (say.textContent !== words[buoys.length]) say.textContent = words[buoys.length];
};
const sail = () => {
  const strength = Math.min(1, Math.hypot(...push)); speed += (strength * 3 - speed) * .06; if (strength) { const want = Math.atan2(push[0], -push[1]) * 180 / Math.PI, turn = ((want - way + 540) % 360) - 180; way += turn * .09; }
  at[0] += Math.sin(way * Math.PI / 180) * speed; at[1] -= Math.cos(way * Math.PI / 180) * speed; at = [Math.max(24, Math.min(496, at[0])), Math.max(24, Math.min(306, at[1]))];
  for (const [x, y, size] of rocks) { const gap = Math.hypot(at[0] - x, at[1] - y), least = size + 16; if (gap < least) { at = [x + (at[0] - x) / gap * least, y + (at[1] - y) / gap * least]; speed *= .8; } }
  buoys = buoys.filter(([x, y]) => Math.hypot(at[0] - x, at[1] - y) > 32); show(); frame = strength || speed > .03 ? requestAnimationFrame(sail) : 0;
};
const steer = (x, y) => { const size = Math.max(1, Math.hypot(x, y)); push = [x / size, y / size]; stick.style.setProperty('--x', push[0]); stick.style.setProperty('--y', push[1]); if (!frame) frame = requestAnimationFrame(sail); };
const from = event => { const box = stick.getBoundingClientRect(); steer((event.clientX - box.x - box.width / 2) / 58, (event.clientY - box.y - box.height / 2) / 58); };
drag(stick, from, down => { stick.classList.add('held'); from(down); }, () => { stick.classList.remove('held'); steer(0, 0); });
const press = () => steer(keys.has('ArrowRight') - keys.has('ArrowLeft'), keys.has('ArrowDown') - keys.has('ArrowUp'));
stick.addEventListener('keydown', event => { if (!event.key.startsWith('Arrow')) return; event.preventDefault(); keys.add(event.key); press(); }); stick.addEventListener('keyup', event => { if (keys.delete(event.key)) press(); }); stick.addEventListener('blur', () => { if (keys.size) { keys.clear(); press(); } });
const begin = () => { at = [250, 226]; way = 20; speed = 0; buoys = [[300, 60], [474, 220], [70, 180], [330, 262]]; show(); }; root.querySelector('button').addEventListener('click', begin); begin();
</script>
```

## Inventory grid
What's in the bag, and what goes with what.
> Build the bag for a game about a cave, a torch and no batteries. Then find the batteries.
- Drag a thing somewhere else. Dropping it on another one swaps them.
- Some things fit together. When they do, you see it at once.
- On the keyboard, Enter picks up, the arrows carry and Enter puts down.
- Choosing something says what it is and what it's good for.
Avoid: names that only show on hover, sixty empty squares, sorting the bag for the player.
Done: the player puts the batteries in the torch without being told.
Also: item slots, backpack
Stage: half 580
```html
<style>
.u-inventory { width: min(29rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-inventory .leather { position: relative; padding: 26px 18px 18px; background: #8a5a35; border: 1px solid #17191c; border-radius: 26px 26px 14px 14px; }
.u-inventory .leather::before { content: ""; position: absolute; inset: 8px; border: 2px dashed #e3b880; border-radius: 19px 19px 8px 8px; pointer-events: none; }
.u-inventory .leather::after { content: ""; position: absolute; left: 50%; bottom: calc(100% - 2px); width: 120px; height: 26px; border: 1px solid #17191c; border-width: 12px 12px 0; border-color: #6b4325; border-radius: 26px 26px 0 0; translate: -50%; }
.u-inventory .slots { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; }
.u-inventory button { position: relative; aspect-ratio: 1; padding: 0; background: #6b4325; border: 0; border-radius: 8px; box-shadow: inset 0 5px #533219; outline-color: #17191c; cursor: pointer; touch-action: none; }
.u-inventory button[aria-pressed="true"] { background: #f8b62b; box-shadow: none; }
.u-inventory button svg { position: absolute; inset: 11%; width: 78%; overflow: visible; stroke: #17191c; stroke-width: 2.5; stroke-linejoin: round; pointer-events: none; translate: var(--x, 0) var(--y, 0); }
.u-inventory .held { z-index: 1; } .u-inventory .held svg { scale: 1.15; }
.u-inventory button b { position: absolute; right: 5px; bottom: 4px; min-width: 1.3em; padding: 0 3px 1px; font: 750 .9375rem/1.3 var(--u-font); color: #17191c; background: #fff; border-radius: 4px; pointer-events: none; }
.u-inventory h3 { margin: 16px 0 2px; font-size: 1.875rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; }
.u-inventory p { min-height: 2.7em; margin: 0; }
</style>
<section class="u-inventory" style="padding-top: 24px"><div class="leather"><div class="slots" role="group" aria-label="The bag"></div></div><h3></h3><p role="status"></p></section>
<script>
/*drag-js*/
const beam = '<path fill="#ffe7a1" stroke="none" d="M16-2 48-2 62-30 2-30z"/>', torch = on => `<g transform="rotate(38 32 32)">${on ? beam : ''}<path fill="#2745bd" d="M25 26h14v34H25z"/><path fill="#dfe1e4" d="M17 6h30l-8 20H25z"/><path fill="${on ? '#f8b62b' : '#8b9098'}" d="M15-1h34v8H15z"/><path d="M32 36v8" stroke="#fff" stroke-width="5"/></g>`;
const things = {
  torch: ['Torch', 'Dead. It takes two batteries.', torch(false)], lit: ['Torch', 'That’s better. There’s a door over there.', torch(true)],
  batteries: ['Batteries', 'Two of them. They’d fit something.', '<path fill="#f8b62b" d="M8 16h20v40H8zm28 0h20v40H36z"/><path fill="#17191c" d="M8 16h20v13H8zm28 0h20v13H36zM14 9h8v7h-8zm28 0h8v7h-8z"/>'],
  rope: ['Rope', 'Nine metres. The hole is ten.', '<g fill="none"><ellipse cx="32" cy="34" rx="20" ry="18" stroke-width="15"/><ellipse cx="32" cy="34" rx="20" ry="18" stroke="#e3b880" stroke-width="10"/><path d="M16 24q-8 18 6 26m20-32q14 10 8 28" stroke="#a8743f"/></g>'],
  sandwich: ['Sandwich', 'Cheese. It’s been a long day.', '<path fill="#f2c88d" d="M4 46 32 10l28 36z"/><path fill="#c8dc4b" d="M4 46h56v6H4z"/><path fill="#f2542d" d="M6 52h52v4H6z"/><path fill="#f2c88d" d="M4 56h56v6H4z"/>'],
  key: ['Key', 'Rusty. It must open something down here.', '<path fill="none" stroke-width="13" d="M20 32a10 10 0 1 0 0-.1M30 32h28M48 32v12"/><path fill="none" stroke="#c8622a" stroke-width="8" d="M20 32a10 10 0 1 0 0-.1M30 32h28M48 32v12"/>'],
  stone: ['Stones', 'You keep picking these up.', '<path fill="#b9bfc7" d="M8 44q-2-18 14-26t28 6 8 24-26 8-24-12z"/><path fill="none" stroke="#fff" stroke-width="4" d="M20 32q4-8 12-8"/>', 3],
  map: ['Map', 'You are here. Probably.', '<path fill="#fbe3c0" d="m4 14 18-6 20 6 18-6v42l-18 6-20-6-18 6z"/><path d="M22 8v42m20-36v42" fill="none"/><path d="M12 40q8-18 18-10t14-4" fill="none" stroke-dasharray="4 5"/><path d="m46 20 8 8m0-8-8 8" stroke="#b0300c" stroke-width="4"/>'],
};
let bag = ['torch', , 'rope', 'stone', 'map', 'sandwich', , , , 'key', , 'batteries'], chosen = 0, held;
const root = document.querySelector('.u-inventory'), slots = root.querySelector('.slots'), title = root.querySelector('h3'), say = root.querySelector('p'); bag = Array.from({ length: 12 }, (_, i) => bag[i]);
slots.innerHTML = bag.map((_, i) => `<button type="button" data-i="${i}"></button>`).join('');
const show = focus => { bag.forEach((id, i) => { const button = slots.children[i], [name, , art, count] = things[id] ?? ['Empty']; button.innerHTML = art ? `<svg viewBox="0 0 64 64" aria-hidden="true">${art}</svg>${count ? `<b>${count}</b>` : ''}` : ''; button.ariaLabel = `${name}${count ? `, ${count}` : ''}`; button.ariaPressed = i === chosen && !!id; button.tabIndex = i === chosen ? 0 : -1; button.classList.toggle('held', i === held); }); const thing = things[bag[chosen]]; title.textContent = thing?.[0] ?? 'Nothing here'; say.textContent = held !== undefined ? 'Carrying it. Enter puts it down.' : thing?.[1] ?? 'Room for one more thing.'; if (focus) slots.children[chosen].focus(); };
const put = (from, to) => { const pair = [bag[from], bag[to]]; if (from !== to && pair.includes('torch') && pair.includes('batteries')) { bag[from] = undefined; bag[to] = 'lit'; } else [bag[from], bag[to]] = [bag[to], bag[from]]; chosen = to; held = undefined; };
for (const button of slots.children) { const i = +button.dataset.i; drag(button, (event, down) => { button.classList.add('held'); button.style.setProperty('--x', `${event.clientX - down.clientX}px`); button.style.setProperty('--y', `${event.clientY - down.clientY}px`); }, () => { held = undefined; if (!bag[i]) return; chosen = i; show(); }, event => { button.style.cssText = ''; const to = document.elementsFromPoint(event.clientX, event.clientY).find(one => one.matches('.slots button'))?.dataset.i; if (bag[i] && to !== undefined && +to !== i) put(i, +to); show(true); }); }
slots.addEventListener('keydown', event => {
  const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -4, ArrowDown: 4 }[event.key], to = chosen + by; if (by && to >= 0 && to < 12) { event.preventDefault(); chosen = to; show(true); if (held !== undefined) slots.children[held].classList.add('held'); }
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); if (held === undefined) { if (bag[chosen]) held = chosen; } else put(held, chosen); show(true); } if (event.key === 'Escape' && held !== undefined) { chosen = held; held = undefined; show(true); }
}); show();
</script>
```

## Health bar
How much is left, and how much that last one took.
> Build the health bar for a game about a knight who's afraid of geese.
- What was just lost stays pale for a moment, so you see how big it was.
- Under a quarter it changes colour and says so in words.
- The face changes too, for people who don't look at bars.
- Getting better is as clear as getting hurt.
Avoid: red and green as the only difference, flashing, a number that changes with no bar.
Done: the player knows whether one more goose would finish them.
Also: hit points, hp bar, lives
Stage: 440
```html
<style>
/*btn*/
.u-life { width: min(21rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-life .face { display: block; width: 150px; margin: 0 auto -8px; }
.u-life .trough { position: relative; display: flex; height: 44px; overflow: hidden; background: #fff; border: 4px solid #17191c; border-radius: 10px; }
.u-life .trough :is(b, u) { position: absolute; inset: 0; background: #16794a; transform-origin: left; scale: var(--at) 1; }
.u-life .trough u { background: #f8b62b; transition: scale .5s .45s; }
.u-life.low .trough b { background: #b0300c; }
.u-life .trough i { position: relative; flex: 1; border-right: 2px solid rgb(0 0 0 / .28); } .u-life .trough i:last-child { border: 0; }
.u-life p { display: flex; justify-content: space-between; gap: 12px; min-height: 1.35em; margin: 8px 0 14px; font-size: 1.125rem; font-weight: 650; }
.u-life > div:last-child { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.u-life .u-btn { --pad: 8px; }
@media (prefers-reduced-motion: reduce) { .u-life .trough u { transition: none; } }
</style>
<section class="u-life"><svg class="face" viewBox="0 0 150 140" aria-hidden="true"><path fill="#f2542d" stroke="#17191c" stroke-width="3" d="M74 34q-8-30 18-32 34-2 40 34-16-14-30-8-14 4-18 12z"/><path fill="#b9bfc7" stroke="#17191c" stroke-width="3" d="M26 140V84q0-52 49-52t49 52v56z"/><path fill="#f0c9a5" stroke="#17191c" stroke-width="3" d="M40 82h70v38q-35 20-70 0z"/><path fill="none" stroke="#17191c" stroke-width="3" d="M75 32v50M26 82h98"/><g class="look" fill="none" stroke="#17191c" stroke-width="5" stroke-linecap="round"></g></svg><div class="trough" role="meter" aria-label="Health" aria-valuemin="0" aria-valuemax="100"><u></u><b></b></div><p><span role="status"></span><span></span></p><div><button type="button" class="u-btn">Meet a goose</button><button type="button" class="u-btn">Eat a pie</button></div></section>
<script>
const root = document.querySelector('.u-life'), trough = root.querySelector('.trough'), [pale, full] = trough.children, say = root.querySelector('[role=status]'), look = root.querySelector('.look'), [goose, pie] = root.querySelectorAll('button'); let life = 74;
trough.insertAdjacentHTML('beforeend', '<i></i>'.repeat(10));
const faces = { good: '<path d="M58 96v1M92 96v1M62 111q13 9 26 0"/>', worried: '<path d="M58 98v1M92 98v1M50 90l12-3M100 90l-12-3M65 114q10-6 20 0"/>', bad: '<path d="M52 92l10 9m0-9-10 9M88 92l10 9m0-9-10 9M66 115h18"/>', out: '<path d="M52 97h11M87 97h11M68 114h14"/>' };
const show = text => {
  const mood = !life ? 'out' : life < 25 ? 'bad' : life < 60 ? 'worried' : 'good'; for (const bar of [pale, full]) bar.style.setProperty('--at', life / 100); root.classList.toggle('low', life < 25); trough.ariaValueNow = life; look.innerHTML = faces[mood];
  say.textContent = text ?? { out: 'That’s enough geese', bad: 'One more goose will do it', worried: 'Not enjoying this', good: 'Sir Colin feels fine' }[mood]; say.nextSibling.textContent = `${life} of 100`; goose.disabled = !life; pie.disabled = life === 100;
};
goose.addEventListener('click', () => { life = Math.max(0, life - 22); show(); if (!life) pie.focus(); }); pie.addEventListener('click', () => { life = Math.min(100, life + 30); show(life === 100 ? 'Full of pie' : undefined); if (life === 100) goose.focus(); }); show();
</script>
```

## Segment display
Numbers made of bars, like on a cooker.
> Build the display of an egg timer.
- The digits are drawn, so they look the same everywhere and never move sideways.
- Unlit bars are only just visible.
- It says what the egg will be like, because nobody knows what 6:30 means.
- A screen reader hears the minutes, not every second.
Avoid: a font that pretends to be a display, glowing, beeping that never stops.
Done: you can read it from the fridge, and the egg is right.
Also: seven segment, led display, digital display
Stage: 440
```html
<style>
/*btn*/
.u-egg { width: min(21rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-egg .screen { display: block; width: 100%; box-sizing: border-box; padding: 20px 22px; background: #17191c; border-radius: var(--u-r-panel); }
.u-egg .screen path { fill: #2c3037; } .u-egg .screen .on { fill: #f2542d; }
.u-egg .how { display: flex; align-items: center; gap: 14px; min-height: 84px; margin: 12px 0; font-size: 1.375rem; line-height: 1.1; font-weight: 800; letter-spacing: -.045em; }
.u-egg .how svg { flex: none; width: 66px; }
.u-egg .how circle { r: 17px; fill: var(--yolk); }
.u-egg > div:last-child { display: grid; grid-template-columns: 60px 1fr 60px; gap: 8px; }
</style>
<section class="u-egg"><svg class="screen" viewBox="0 0 268 106" role="timer"></svg><div class="how"><svg viewBox="0 0 66 80" aria-hidden="true"><path fill="#fff" stroke="#17191c" stroke-width="2.5" d="M33 3c16 0 30 24 30 43S50 77 33 77 3 65 3 46 17 3 33 3z"/><circle cx="33" cy="49" stroke="#17191c" stroke-width="2.5"/></svg><span role="status"></span></div><div><button type="button" class="u-btn" aria-label="Half a minute less"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><button type="button" class="u-btn main">Start</button><button type="button" class="u-btn" aria-label="Half a minute more"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button></div></section>
<script>
/*note-js*/
// The seven bars of a digit, in the order top, top right, bottom right, bottom, bottom left, top left, middle.
const bars = ['M9 3h38l-9 10H18z', 'M50 6v43l-5 3-5-6V15z', 'M50 57v43L40 91V60l5-6z', 'M9 103h38l-9-10H18z', 'M6 57v43l10-9V60l-5-6z', 'M6 6v43l5 3 5-6V15z', 'M18 48h20l6 5-6 5H18l-6-5z'], lit = ['012345', '12', '01346', '01236', '1256', '02356', '023456', '012', '0123456', '012356'];
const kinds = [[270, 'Runny. For soldiers', '#f2542d'], [420, 'Soft in the middle', '#f58a1f'], [570, 'Nearly set', '#f8b62b'], [Infinity, 'Hard. For sandwiches', '#f5d77a']];
const root = document.querySelector('.u-egg'), screen = root.querySelector('.screen'), how = root.querySelector('.how'), say = how.querySelector('span'), [less, go, more] = root.querySelectorAll('button'); let set = 390, left = set, end, tick;
const digit = (n, x) => `<g transform="translate(${x})">${bars.map((d, i) => `<path class="${lit[n]?.includes(i) ? 'on' : ''}" d="${d}"/>`).join('')}</g>`;
const show = () => { const minutes = Math.floor(left / 60), seconds = left % 60; screen.innerHTML = digit(minutes > 9 ? 1 : undefined, 0) + digit(minutes % 10, 60) + '<path class="on" d="M127 32h12v12h-12zM127 64h12v12h-12z"/>' + digit(Math.floor(seconds / 10), 150) + digit(seconds % 10, 210); screen.ariaLabel = `${minutes} minutes${seconds && !end ? ` ${seconds}` : ''} left`; go.textContent = end ? 'Stop' : left ? 'Start' : 'Again'; less.disabled = !!end || set <= 180; more.disabled = !!end || set >= 720; };
const kind = () => { const [, text, yolk] = kinds.find(([most]) => set < most); how.style.setProperty('--yolk', yolk); say.textContent = text; };
const change = by => { set = left = Math.max(180, Math.min(720, set + by)); kind(); show(); }; less.addEventListener('click', () => change(-30)); more.addEventListener('click', () => change(30));
const stop = () => { clearInterval(tick); end = undefined; show(); };
go.addEventListener('click', () => {
  if (end) return stop(); if (!left) return change(0); end = Date.now() + left * 1000; kind(); show();
  tick = setInterval(() => { const now = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (now === left) return; left = now; show(); if (left) return; stop(); say.textContent = 'Out, and into cold water'; const start = audio?.currentTime ?? 0; for (const i of [0, 1, 2]) note(880, { at: audio && start + i * .3, length: .2 }); }, 200);
}); change(0);
</script>
```

## Achievement
Something for having done it.
> Build the badges for a children's swimming club.
- The next badge is always in sight, with how far there is to go.
- A new one gets its moment: it's sewn on in front of you, and it says what it's for.
- Every badge has its own shape, like the ones on a real towel.
- Nothing is taken away for staying at home.
Avoid: confetti, a gold cup, rows of grey padlocks, a streak that ends on your birthday.
Done: a child asks to swim one more length.
Also: trophy, medal, award, unlocked
Stage: 440
```html
<style>
/*btn*/
.u-badge { width: min(21rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-badge ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 0; padding: 14px; list-style: none; background: #2745bd; border-radius: var(--u-r-panel); }
.u-badge li svg { display: block; width: 100%; overflow: visible; }
.u-badge .edge { fill: var(--k); stroke: color-mix(in srgb, var(--k), #17191c 30%); stroke-width: 5; }
.u-badge .sewn { fill: none; stroke: var(--on); stroke-width: 1.8; stroke-dasharray: 5 4; }
.u-badge text { font: 850 30px var(--u-font); letter-spacing: -.06em; text-anchor: middle; fill: var(--on); }
.u-badge li:not(.got) .edge { fill: none; stroke: #8ea2ee; stroke-width: 2.5; stroke-dasharray: 7 6; } .u-badge li:not(.got) .sewn { display: none; } .u-badge li:not(.got) text { fill: #c4cffa; }
.u-badge h3 { margin: 16px 0 10px; font-size: 1.5rem; line-height: 1.05; font-weight: 850; letter-spacing: -.05em; min-height: 2.1em; text-wrap: balance; }
.u-badge .way { height: 14px; margin-bottom: 14px; background: #fff; border: 1px solid; border-radius: 4px; } .u-badge .way i { display: block; width: 100%; height: 100%; background: #2745bd; transform-origin: left; scale: var(--at) 1; }
.u-badge .u-btn { width: 100%; }
@media (prefers-reduced-motion: no-preference) { .u-badge .way i { transition: scale .3s; } .u-badge .new svg { animation: u-sew .5s cubic-bezier(.2, 1.3, .4, 1); } @keyframes u-sew { 0% { scale: 1.9; rotate: -24deg; opacity: 0; } 55% { scale: .94; rotate: 5deg; opacity: 1; } } }
</style>
<section class="u-badge"><ul aria-label="Badges"></ul><h3 role="status"></h3><div class="way" role="meter" aria-label="To the next badge" aria-valuemin="0" aria-valuemax="1"><i></i></div><button type="button" class="u-btn main">Swim another length</button></section>
<script>
const badges = [
  [10, 'You swam across and didn’t hold on', '#f8b62b', '#17191c', 'M50 6a44 44 0 1 1-.1 0z', 'M50 15a35 35 0 1 1-.1 0z'], [25, 'A whole length, all the way', '#f78fb3', '#17191c', 'M50 4 92 18v36q0 28-42 42Q8 82 8 54V18z', 'M50 14 83 25v29q0 21-33 32Q17 75 17 54V25z'],
  [50, 'There and back again', '#fff', '#2745bd', 'M28 6h44l24 22v44L72 94H28L4 72V28z', 'M32 15h36l19 17v36L68 85H32L13 68V32z'], [100, 'A hundred metres. That’s a football pitch', '#f2542d', '#17191c', 'M50 2 97 50 50 98 3 50z', 'M50 15 84 50 50 85 16 50z'],
  [200, 'Longer than the ferry', '#16794a', '#fff', 'M8 8h84v64q-14 22-28 14t-28 6-28-12z', 'M17 17h66v52q-10 13-20 8t-26 5-20-8z'], [400, 'As far as an Olympic race', '#17191c', '#f8b62b', 'M50 3l14 12 18-2 4 18 14 12-9 16 2 19-18 4-13 14-12-10-18 4-7-17-17-9 7-16-5-18 17-6z', 'M50 18a32 32 0 1 1-.1 0z'],
];
const root = document.querySelector('.u-badge'), list = root.querySelector('ul'), say = root.querySelector('h3'), way = root.querySelector('.way'), swim = root.querySelector('button'); let metres = 75;
list.innerHTML = badges.map(([far, , k, on, edge, sewn]) => `<li style="--k: ${k}; --on: ${on}"><svg viewBox="0 0 100 100" role="img"><path class="edge" d="${edge}"/><path class="sewn" d="${sewn}"/><text x="49" y="60">${far}</text></svg></li>`).join('');
const show = () => {
  const next = badges.find(([far]) => far > metres), before = badges.findLast(([far]) => far <= metres)[0]; let fresh;
  badges.forEach(([far, text], i) => { const item = list.children[i], got = metres >= far; if (got && !item.matches('.got') && swim.used) fresh = text; item.classList.toggle('new', got && !item.matches('.got') && !!swim.used); item.classList.toggle('got', got); item.firstChild.ariaLabel = `${far} metres, ${got ? 'yours' : 'not yet'}`; });
  const at = next ? (metres - before) / (next[0] - before) : 1; way.firstChild.style.setProperty('--at', at); way.ariaValueNow = at.toFixed(2); say.textContent = fresh ?? (next ? `${metres} metres so far. ${next[0] - metres} more for the next one` : 'That’s all of them. Get dry'); swim.disabled = !next;
}; swim.addEventListener('click', () => { swim.used = true; metres += 25; show(); }); show();
</script>
```

## Game dialogue
Somebody talks, and you answer.
> Build the talking for a game where a ferryman wants two coins.
- Words appear about as fast as you read. A press or the space bar shows the rest at once.
- Answers come when the talking stops. The number keys choose them.
- Every answer leads somewhere different.
- Who's speaking has a name and a face.
Avoid: a blinking arrow, talking you can't hurry, three answers that mean the same.
Done: the player gets across the river with a bad joke.
Also: dialogue box, dialog box, visual novel, typewriter text
Stage: wide 540
```html
<style>
.u-talkie { position: relative; width: min(62rem, 100%); overflow: hidden; font: 1.125rem/1.4 var(--u-font); color: var(--u-ink); border: 1px solid; border-radius: var(--u-r-panel); }
.u-talkie > svg { display: block; width: 100%; height: 250px; }
@media (max-width: 700px) { .u-talkie > svg { width: 900px; margin-left: calc(50% - 335px); } }
.u-talkie .say { position: relative; padding: 26px clamp(16px, 4vw, 34px) 16px; background: var(--u-ground); border-top: 1px solid; }
.u-talkie h3 { position: absolute; left: clamp(16px, 4vw, 34px); bottom: calc(100% - 16px); margin: 0; padding: 5px 12px 7px; font-size: 1.125rem; line-height: 1; font-weight: 800; letter-spacing: -.03em; color: #fff; background: #b0300c; border-radius: var(--u-r-control); }
.u-talkie .words { min-height: 2.3em; margin: 0 0 12px; font-size: clamp(1.375rem, 3.4vw, 2rem); line-height: 1.15; font-weight: 750; letter-spacing: -.04em; }
.u-talkie .words span { visibility: hidden; }
.u-talkie ol { display: grid; align-content: start; min-height: 9.25rem; margin: 0; padding: 0; list-style: none; }
.u-talkie li button { display: grid; grid-template-columns: 30px 1fr; align-items: center; width: 100%; min-height: 48px; padding: 6px 10px 8px; font: inherit; color: inherit; text-align: left; background: none; border: 0; border-top: 1px solid var(--u-line); outline-offset: -3px; cursor: pointer; }
.u-talkie li button:hover { background: var(--u-tint, #ffd6c9); }
.u-talkie li b { font-weight: 850; color: #b0300c; }
</style>
<section class="u-talkie"><svg viewBox="0 0 900 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#f8b62b" d="M0 0h900v250H0z"/><circle cx="610" cy="128" r="62" fill="#f2542d"/><path fill="#7b1832" d="M0 120q120-50 260-10t300-6 340-10v60H0z"/><path fill="#40101f" d="M0 146h900v104H0z"/><path stroke="#f2542d" stroke-width="7" stroke-linecap="round" d="M560 164h100m-78 20h56m-40 20h24"/><g class="boat"><path fill="#17191c" d="M180 190h290q-14 44-52 44H236q-42 0-56-44z"/><path d="M398 40v176" stroke="#c8622a" stroke-width="8" stroke-linecap="round"/><path fill="#122466" d="M262 192q-6-78 34-96h40q40 18 34 96z"/><path fill="#122466" stroke="#122466" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" d="m352 120 42 4"/><circle cx="398" cy="124" r="11" fill="#f0c9a5"/><path fill="#f0c9a5" d="M290 62h52v34q-26 22-52 0z"/><path fill="#fff" d="M286 78q30 12 60 0-2 46-30 46t-30-46z"/><path fill="#17191c" d="M280 62h72l-8-30q-28-12-56 0z"/><path fill="#17191c" d="M340 56h34q2 8-6 8h-28z"/><path d="M306 74v1m20-1v1" stroke="#17191c" stroke-width="5" stroke-linecap="round"/><path class="mouth" d="M310 91h12" stroke="#17191c" stroke-width="4" stroke-linecap="round"/><path fill="#f8b62b" d="M206 158h22v26h-22z"/><path d="M206 158q11-16 22 0" fill="none" stroke="#f8b62b" stroke-width="4"/></g></svg><div class="say"><h3>The ferryman</h3><p class="words" aria-live="polite"></p><ol></ol></div></section>
<script>
const story = {
  start: ['Evening. It’s two coins to cross. I don’t take cards.', ['Here are two coins', 'button'], ['I’ve no money, but I know a joke', 'joke'], ['Isn’t there a bridge?', 'bridge']],
  button: ['One of these is a button.', ['It’s a very good button', 'good'], ['Take my coat as well, then', 'coat']], bridge: ['There was. Then I bought the ferry.', ['Here are two coins', 'button'], ['Do you like jokes?', 'joke']],
  joke: ['Go on. I’ve all night.', ['What’s brown and sticky? A stick', 'stick'], ['I’ve forgotten how it goes', 'forgot']], good: ['It is, as it happens. Get in.'], coat: ['It’d never fit me. Get in, it’s late.'], stick: ['My daughter tells that one. She’s six. Get in.'], forgot: ['That’s the first honest thing I’ve heard all week. Get in.'],
};
const root = document.querySelector('.u-talkie'), words = root.querySelector('.words'), list = root.querySelector('ol'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let timer, finish;
const go = (name, focus) => {
  const [text, ...answers] = story[name], choices = answers.length ? answers : [['Start again', 'start']]; list.replaceChildren(); clearInterval(timer); let at = 0; const shown = document.createTextNode(''), rest = document.createElement('span'); words.replaceChildren(shown, rest);
  const step = to => { at = to; shown.data = text.slice(0, at); rest.textContent = text.slice(at); }; finish = () => { finish = undefined; clearInterval(timer); step(text.length); list.innerHTML = choices.map(([answer], i) => `<li><button type="button"><b>${i + 1}</b>${answer}</button></li>`).join(''); [...list.children].forEach((item, i) => item.firstChild.addEventListener('click', event => { event.stopPropagation(); go(choices[i][1], true); })); if (focus) list.querySelector('button').focus(); };
  if (still) return finish(); step(0); timer = setInterval(() => { step(at + 1); if (at >= text.length) finish(); }, 32);
};
root.addEventListener('click', () => finish?.()); addEventListener('keydown', event => { if (event.key === ' ' && finish) { event.preventDefault(); finish(); } else if (!event.target.closest('input, textarea')) list.children[event.key - 1]?.firstChild.click(); }); go('start');
</script>
```

## Lock screen
The time first, everything else after.
> Build the lock screen for a tablet that lives in a kitchen.
- The time can be read from across the room.
- Drag up, press the bar or start typing to get the keypad.
- A wrong code says so in words. After three it waits, and it shows for how long.
- Messages say who they're from. What's in them waits until it's open.
Avoid: a hairline clock, whole messages for anyone to read, a keypad with keys for letters.
Done: someone with flour on their hands opens it with a knuckle.
Also: keypad, passcode, pin pad
Stage: half 660
```html
<style>
.u-lock { position: relative; display: flex; flex-direction: column; box-sizing: border-box; width: min(22rem, 100%); height: 590px; container-type: inline-size; padding: 26px 20px 14px; overflow: hidden; font: 1rem/1.3 var(--u-font); color: #fff; background: #17191c; border: 9px solid #17191c; border-radius: 26px; touch-action: none; user-select: none; }
.u-lock > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 70% 50%; pointer-events: none; }
.u-lock > div, .u-lock > button { position: relative; }
.u-lock [hidden] { display: none !important; }
.u-lock .time { font-size: min(7.25rem, 39cqi); line-height: .8; font-weight: 850; letter-spacing: -.065em; margin-left: -.05em; color: #17191c; }
.u-lock .day { margin-top: 14px; font-size: min(1.25rem, 8cqi); font-weight: 700; letter-spacing: -.03em; color: #17191c; }
.u-lock .news { display: grid; gap: 6px; margin-top: auto; }
.u-lock .news p { margin: 0; padding: 11px 14px 13px; color: #17191c; background: #fff; border-radius: var(--u-r-control); }
.u-lock .news b { display: block; }
.u-lock .lift { margin-top: 12px; padding: 14px 0 6px; font: 650 1rem/1.3 var(--u-font); color: #fff; background: none; border: 0; border-radius: var(--u-r-control); outline-color: #fff; cursor: pointer; }
.u-lock .lift::before { content: ""; position: absolute; left: 50%; top: 2px; width: 96px; height: 5px; margin-left: -48px; background: #fff; border-radius: 3px; }
.u-lock .pad { position: absolute; inset: auto 0 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; padding: 16px 16px 18px; background: #17191c; }
.u-lock .pad p { grid-column: 1 / -1; min-height: 1.3em; margin: 0; font-weight: 650; text-align: center; }
.u-lock .marks { grid-column: 1 / -1; display: flex; justify-content: center; gap: 10px; margin-bottom: 6px; }
.u-lock .marks i { width: 22px; height: 22px; border: 2px solid #fff; border-radius: 5px; } .u-lock .marks .on { background: #f2542d; border-color: #f2542d; }
.u-lock .pad button { height: 58px; padding: 0 0 4px; font: 800 1.625rem/1 var(--u-font); color: #17191c; background: #fff; border: 0; border-radius: var(--u-r-control); box-shadow: inset 0 -5px #c3c7cd; outline-color: #f8b62b; cursor: pointer; }
.u-lock .pad button:active { padding: 4px 0 0; box-shadow: inset 0 5px #c3c7cd; } .u-lock .pad button:disabled { opacity: .35; }
.u-lock .pad .word { font-size: 1rem; font-weight: 650; color: #fff; background: none; box-shadow: none; }
@media (prefers-reduced-motion: no-preference) { .u-lock .pad { animation: u-rise .25s cubic-bezier(.2, .9, .3, 1); } @keyframes u-rise { from { translate: 0 100%; } } .u-lock .marks.no { animation: u-no .3s; } @keyframes u-no { 25% { translate: -9px; } 60% { translate: 7px; } } }
</style>
<section class="u-lock" aria-label="Locked screen"><img alt=""><div class="time"></div><div class="day"></div><div class="news"></div><button type="button" class="lift">Drag up to open</button><div class="pad" hidden><p role="status"></p><div class="marks" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div></section>
<script>
/*drag-js*/
/*art-js*/
const code = '2580', news = [['Bea', 'I’ve got the yeast. Don’t start without me.'], ['The bins', 'Paper tomorrow. It’s your turn.']];
const root = document.querySelector('.u-lock'), pad = root.querySelector('.pad'), say = pad.querySelector('p'), marks = pad.querySelector('.marks'), lift = root.querySelector('.lift'), list = root.querySelector('.news'); let typed = '', wrong = 0, open = false, wait; root.querySelector('img').src = art(26, 900, 1300);
pad.insertAdjacentHTML('beforeend', ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Cancel', '0', 'Undo'].map(key => `<button type="button" class="${key.length > 1 ? 'word' : ''}">${key}</button>`).join('')); const keys = [...pad.querySelectorAll('button')];
const clock = () => { const now = new Date(); root.querySelector('.time').textContent = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`; root.querySelector('.day').textContent = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); setTimeout(clock, 60050 - now % 60000); };
const show = () => { list.innerHTML = news.map(([who, text]) => `<p><b>${who}</b>${open ? text : 'One message'}</p>`).join(''); lift.textContent = open ? 'Lock it again' : 'Drag up to open'; root.ariaLabel = open ? 'Open screen' : 'Locked screen'; };
const dots = () => [...marks.children].forEach((mark, i) => mark.classList.toggle('on', i < typed.length));
const ask = () => { if (open) { open = false; return show(); } pad.hidden = false; typed = ''; dots(); if (!wait) say.textContent = 'The code is 2580, straight down'; keys[1].focus({ preventScroll: true }); }, close = () => { pad.hidden = true; lift.focus({ preventScroll: true }); };
const press = key => {
  if (key === 'Cancel') return close(); if (key === 'Undo') typed = typed.slice(0, -1); else if (!wait && typed.length < 4) typed += key; dots(); if (typed.length < 4) return; if (typed === code) { wrong = 0; open = true; show(); return close(); }
  typed = ''; marks.classList.remove('no'); void marks.offsetWidth; marks.classList.add('no'); dots(); if (++wrong < 3) { say.textContent = 'That’s not it. Try again'; return; }
  let left = 10; wrong = 0; for (const one of keys) one.disabled = one.textContent !== 'Cancel'; keys[9].focus(); const count = () => { say.textContent = left ? `Three wrong ones. Wait ${left} seconds` : 'Try again'; if (left--) { wait = setTimeout(count, 1000); return; } wait = undefined; for (const one of keys) one.disabled = false; }; count();
};
pad.addEventListener('click', event => { const button = event.target.closest('button'); if (button) press(button.textContent); }); lift.addEventListener('click', ask);
root.addEventListener('keydown', event => { if (/^\d$/.test(event.key) && !open) { if (pad.hidden) ask(); press(event.key); } if (!pad.hidden && event.key === 'Backspace') press('Undo'); if (!pad.hidden && event.key === 'Escape') close(); });
let gone; drag(root, (event, down) => { if (!gone && down.clientY - event.clientY > 50) { gone = true; ask(); } }, down => { gone = false; return !open && pad.hidden && !down.target.closest('button'); }); clock(); show();
</script>
```

## Scoreboard
Two numbers that the whole hall can read.
> Build the scoreboard for table tennis in a village hall.
- Each side is one big button. Press it and the point counts.
- It knows who serves, and when a game is won: 11, and two ahead.
- A wrong press takes one button to put right.
- Players change ends, and so can the board.
Avoid: small plus and minus buttons, a question after every point, flags.
Done: nobody argues about whose serve it is.
Also: score, match score
Stage: half 660
```html
<style>
/*btn*/
.u-score { width: min(36rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-score .sides { display: grid; grid-template-columns: 1fr 1fr; overflow: hidden; border: 1px solid; border-radius: var(--u-r-panel); }
.u-score .sides button { display: grid; grid-template-rows: auto 1fr auto; justify-items: center; min-width: 0; height: 430px; padding: 18px 8px 20px; font: 750 1.375rem/1.1 var(--u-font); letter-spacing: -.035em; color: var(--on); background: var(--k); border: 0; outline-color: var(--on); outline-offset: -8px; cursor: pointer; touch-action: manipulation; user-select: none; }
.u-score .sides button:active b { translate: 0 6px; }
.u-score b { align-self: center; font-size: clamp(8rem, 34vw, 15rem); line-height: .8; font-weight: 850; letter-spacing: -.1em; margin-left: -.1em; }
.u-score .serve { display: flex; align-items: center; gap: 8px; min-height: 28px; font-size: 1.0625rem; }
.u-score .serve::before { content: ""; width: 20px; height: 20px; background: #fff; border: 2px solid #17191c; border-radius: 50%; }
.u-score .serve:empty { visibility: hidden; }
.u-score footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 12px; }
.u-score footer p { flex: 1 1 10rem; margin: 0; font-size: 1.125rem; font-weight: 650; }
@media (max-width: 480px) { .u-score footer p { flex-basis: 100%; } }
</style>
<section class="u-score"><div class="sides"></div><footer><p role="status"></p><button type="button" class="u-btn">Undo</button><button type="button" class="u-btn">Change ends</button></footer></section>
<script>
const root = document.querySelector('.u-score'), sides = root.querySelector('.sides'), say = root.querySelector('p'), [undo, swap] = root.querySelectorAll('footer button'), players = [['Winnie', '#2745bd', '#fff'], ['Stan', '#f2542d', '#17191c']]; let points = [...'0110010010110'].map(Number), order = [0, 1];
// The points are kept in order, so undo is taking the last one off.
const read = () => { let now = [0, 0], games = [0, 0], over; for (const who of points) { if (over !== undefined) { now = [0, 0]; over = undefined; } now[who]++; if (now[who] >= 11 && now[who] - now[1 - who] >= 2) { games[who]++; over = who; } } const total = now[0] + now[1], first = (games[0] + games[1] - (over === undefined ? 0 : 1)) % 2; return { now, games, over, serving: (first + (total >= 20 ? total : Math.floor(total / 2))) % 2 }; };
sides.innerHTML = '<button type="button"><span></span><b></b><span class="serve"></span></button>'.repeat(2);
const show = () => {
  const { now, games, over, serving } = read(); order.forEach((who, i) => { const button = sides.children[i], [name, k, on] = players[who]; button.style.cssText = `--k: ${k}; --on: ${on}`; button.children[0].textContent = name; button.children[1].textContent = now[who]; button.children[2].textContent = over === undefined && serving === who ? 'To serve' : ''; button.ariaLabel = `A point for ${name}. ${now[who]} now`; });
  const [a, b] = now, lead = a > b ? 0 : 1; say.textContent = over !== undefined ? `${players[over][0]} wins it. The next point starts a new game` : a >= 10 && b >= 10 && a === b ? 'Two ahead wins it' : Math.max(a, b) >= 10 && a !== b ? `Game point, ${players[lead][0]}` : games[0] + games[1] ? `Games: ${players[0][0]} ${games[0]}, ${players[1][0]} ${games[1]}` : 'First to eleven'; undo.disabled = !points.length;
};
sides.addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; points.push(order[[...sides.children].indexOf(button)]); show(); }); undo.addEventListener('click', () => { points.pop(); show(); }); swap.addEventListener('click', () => { order.reverse(); show(); }); show();
</script>
```

## Split-flap board
Letters that turn over until they're right.
> Build the board by the front door that shows where a family is going today.
- Each letter turns through others on its way, and the far ones settle last.
- Only what changes turns. Press again half way and it goes on from there.
- A screen reader gets the finished lines, not the turning.
- Without motion it's simply right, straight away.
Avoid: the whole row fading, a noise that starts by itself, grey letters on grey.
Done: people stop in the hall and watch it.
Also: departure board, flip board
Stage: wide 480
```html
<style>
/*btn*/
/*sr*/
.u-flaps { --w: clamp(1.25rem, 2.9vw, 2.25rem); display: grid; justify-items: center; gap: 16px; width: 100%; font-family: var(--u-font); }
.u-flaps ol { box-sizing: border-box; max-width: 100%; margin: 0; padding: clamp(14px, 2.4vw, 28px); overflow: hidden; list-style: none; color: #fff; background: #17191c; border-radius: var(--u-r-panel); }
.u-flaps li { display: flex; flex-wrap: wrap; gap: 6px calc(var(--w) * .7); }
.u-flaps li + li { margin-top: clamp(8px, 1.2vw, 14px); }
.u-flaps .word { display: flex; gap: 2px; font: 800 calc(var(--w) * 1.16)/1 var(--u-font); }
.u-flaps .note { color: #f8b62b; }
.u-flaps .tile { position: relative; width: var(--w); height: calc(var(--w) * 1.5); perspective: 260px; }
.u-flaps .tile b { position: absolute; inset: 0; display: grid; place-items: center; padding-bottom: 2px; font-weight: inherit; background: #30343b; border-radius: 4px; clip-path: inset(0 0 calc(50% + .5px)); }
.u-flaps .tile b:nth-child(2) { clip-path: inset(calc(50% + .5px) 0 0); }
.u-flaps .tile b:nth-child(3) { visibility: hidden; background: #3d424a; }
@media (max-width: 760px) { .u-flaps .place { order: 1; flex-basis: 100%; } .u-flaps li + li { margin-top: 16px; } }
</style>
<section class="u-flaps"><ol aria-live="polite"></ol><button type="button" class="u-btn main">Later today</button></section>
<script>
const days = [
  ['Later today', '07:50', 'SCHOOL', 'LATE 5', '08:15', 'WORK', 'ON TIME', '09:40', 'THE DENTIST', 'SORRY', '10:30', 'BACK TO BED', 'FULL'], ['And tonight?', '12:30', 'LUNCH', 'ON TIME', '15:20', 'SCHOOL GATE', 'RUNNING', '16:45', 'SWIMMING', 'TOWEL?', '18:00', 'NAN’S', 'BRING PIE'],
  ['Back to the morning', '20:00', 'BATH', 'LATE 40', '20:30', 'BED', 'LATE 90', '20:31', 'BED AGAIN', 'WATER', '23:55', 'THE KITCHEN', 'QUIETLY'],
], widths = [5, 11, 9], signs = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:?’';
const root = document.querySelector('.u-flaps'), list = root.querySelector('ol'), next = root.querySelector('button'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let day = 0;
list.innerHTML = `<li><span class="u-sr"></span>${widths.map((many, i) => `<span class="word ${['', 'place', 'note'][i]}" aria-hidden="true">${'<span class="tile"><b></b><b></b><b></b></span>'.repeat(many)}</span>`).join('')}</li>`.repeat(4);
const turn = async (tile, wait) => {
  if (tile.busy) return; tile.busy = true; await new Promise(done => setTimeout(done, wait)); const [top, bottom, leaf] = tile.children;
  while ((tile.now ?? ' ') !== tile.to) {
    const old = tile.now ?? ' ', at = signs.indexOf(old), far = (signs.indexOf(tile.to) - at + signs.length) % signs.length, now = far > 6 ? signs[(at + Math.ceil(far / 4)) % signs.length] : signs[(at + 1) % signs.length]; tile.now = now;
    // The top half of the old letter falls, then the bottom half of the new one lands.
    top.textContent = now; leaf.textContent = old; leaf.style.cssText = 'visibility: visible; clip-path: inset(0 0 50%)'; await leaf.animate({ transform: ['rotateX(0)', 'rotateX(-90deg)'] }, 45).finished;
    leaf.textContent = now; leaf.style.clipPath = 'inset(50% 0 0)'; await leaf.animate({ transform: ['rotateX(90deg)', 'rotateX(0)'] }, 45).finished; bottom.textContent = now; leaf.style.visibility = 'hidden';
  } tile.busy = false;
};
const show = () => { const [label, ...words] = days[day]; next.textContent = label; [...list.children].forEach((row, r) => { const line = words.slice(r * 3, r * 3 + 3); row.firstChild.textContent = line.join(', ').toLowerCase(); line.forEach((word, i) => [...row.children[i + 1].children].forEach((tile, k) => { tile.to = word[k] ?? ' '; if (still) { tile.now = tile.to; tile.children[0].textContent = tile.children[1].textContent = tile.to; } else turn(tile, r * 90 + (i * 5 + k) * 22); })); }); };
next.addEventListener('click', () => { day = (day + 1) % days.length; show(); }); show();
</script>
```

## Image hotspots
A picture with things to find out about.
> Build the picture of a shed for a page that sells what's in it.
- Every point is a button with a number and a name.
- What it says hangs next to the point and never on top of it. One at a time.
- The same things are in a list, for anyone who'd rather read.
- On a phone the tag is under the picture, so it hides nothing.
Avoid: pulsing rings, a plus sign with no name, twenty points.
Done: somebody buys the tandem.
Also: image map, annotated image
Stage: wide 600
```html
<style>
.u-shed { display: grid; grid-template-columns: minmax(0, 1fr) 17rem; align-items: start; gap: 26px; width: 100%; font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-shed .picture { position: relative; } .u-shed .picture > svg { display: block; width: 100%; border: 1px solid; border-radius: var(--u-r-panel); box-sizing: border-box; }
.u-shed .point { position: absolute; left: calc(var(--x) * 1%); top: calc(var(--y) * 1%); width: 40px; height: 40px; padding: 0 0 2px; font: 800 1.125rem/1 var(--u-font); color: #17191c; background: #fff; border: 3px solid #17191c; border-radius: 50%; translate: -50% -50%; cursor: pointer; }
.u-shed .point[aria-pressed="true"] { color: #fff; background: #17191c; }
.u-shed .tag { color: #17191c; position: absolute; left: calc(var(--x) * 1% + 14px); top: calc(var(--y) * 1%); box-sizing: border-box; width: 15.5rem; margin: 0; padding: 14px 16px 16px 46px; background: #fff; clip-path: polygon(26px 0, 100% 0, 100% 100%, 26px 100%, 0 50%); translate: 0 -50%; }
.u-shed .tag::before { content: ""; position: absolute; left: 20px; top: calc(50% - 6px); width: 12px; height: 12px; background: #17191c; border-radius: 50%; }
.u-shed .tag b { display: block; font-size: 1.75rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; margin-bottom: 4px; }
.u-shed .tag.left { left: auto; right: calc(100% - var(--x) * 1% + 14px); padding: 14px 46px 16px 16px; clip-path: polygon(0 0, calc(100% - 26px) 0, 100% 50%, calc(100% - 26px) 100%, 0 100%); } .u-shed .tag.left::before { left: auto; right: 20px; }
.u-shed ol { margin: 0; padding: 0; list-style: none; border-top: 1px solid; }
.u-shed li button { display: grid; grid-template-columns: 26px 1fr auto; align-items: center; width: 100%; min-height: 54px; padding: 0 12px; font: 650 1.125rem/1.2 var(--u-font); letter-spacing: -.02em; color: inherit; text-align: left; background: none; border: 0; border-bottom: 1px solid; outline-offset: -3px; cursor: pointer; }
.u-shed li button:hover { background: var(--u-ground); } .u-shed li [aria-pressed="true"] { color: #fff; background: #17191c; }
@media (max-width: 820px) { .u-shed { grid-template-columns: 100%; gap: 14px; } .u-shed .picture { margin-bottom: 118px; } .u-shed .tag, .u-shed .tag.left { inset: calc(100% + 10px) 0 auto; width: auto; min-height: 106px; padding: 14px 16px 16px 46px; clip-path: polygon(26px 0, 100% 0, 100% 100%, 26px 100%, 0 50%); translate: none; } .u-shed .tag.left::before { left: 20px; right: auto; } .u-shed .point { width: 34px; height: 34px; font-size: 1rem; } }
</style>
<section class="u-shed"><div class="picture"><svg viewBox="0 0 800 480" role="img" aria-label="The inside of a shed"><path fill="#dca873" d="M0 0h800v400H0z"/><path stroke="#c08a55" stroke-width="3" d="M80 0v400M160 0v400M240 0v400M320 0v400M400 0v400M480 0v400M560 0v400M640 0v400M720 0v400"/><path fill="#8a5a35" d="M0 396h800v84H0z"/><path fill="#8ecbf5" stroke="#fff" stroke-width="12" d="M58 52h170v128H58z"/><path fill="#16794a" d="M64 150q40-30 80-10t78-14v48H64z"/><path stroke="#fff" stroke-width="8" d="M143 52v128M58 116h170"/><path fill="#6b4325" d="M322 168h440v16H322zM350 184h14v26h-14zm370 0h14v26h-14z"/><g stroke="#17191c" stroke-width="3"><path fill="#f2542d" d="M346 104h62v64h-62z"/><path fill="#2745bd" d="M418 104h62v64h-62z"/><path fill="#f8b62b" d="M490 104h62v64h-62z"/><path fill="#dfe1e4" d="M342 94h70v12h-70zm72 0h70v12h-70zm72 0h70v12h-70z"/></g><path fill="#fff" d="M356 124h42v24h-42zm72 0h42v24h-42zm72 0h42v24h-42z"/><g stroke="#17191c" stroke-width="3"><path fill="#7a4a2c" d="M590 168V96q0-38 32-38t32 38v72z"/><path fill="#7a4a2c" d="m592 74-4-24 20 12zm60 0 4-24-20 12z"/><path fill="#e3b880" d="M604 168v-38q18-14 36 0v38z"/><circle cx="608" cy="90" r="13" fill="#fff"/><circle cx="636" cy="90" r="13" fill="#fff"/><path fill="#f8b62b" d="m622 98 7 14h-14z"/></g><circle cx="609" cy="91" r="5.5"/><circle cx="635" cy="91" r="5.5"/><g stroke="#17191c" stroke-width="3"><path fill="none" d="m744 112 26-52"/><path fill="#16794a" d="M676 112h80v56h-80z"/><circle cx="700" cy="140" r="16" fill="#fbe3c0"/></g><path stroke="#fbe3c0" stroke-width="5" d="M726 126h20m-20 12h20m-20 12h20"/><path fill="none" stroke="#f8b62b" stroke-width="13" d="m640 462 34-236m66 236-10-236"/><path stroke="#f8b62b" stroke-width="11" d="M671 258h62m-66 40h68m-74 40h76m-80 40h82m-88 42h90"/><g fill="none" stroke="#17191c"><g stroke-width="10"><circle cx="128" cy="372" r="70"/><circle cx="520" cy="372" r="70"/></g><path stroke-width="2" d="M58 372h140M128 302v140M79 323l98 98m0-98-98 98M450 372h140M520 302v140M471 323l98 98m0-98-98 98"/></g><path fill="none" stroke="#b0300c" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" d="m128 372 92-104h252M128 372h252m-160-104 26 104 118-104 16 104 92-96m-14-32 62 128"/><path fill="none" stroke="#17191c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" d="m220 268-8-24m152 24-8-24m102 0-8-26h30m-116 30 6-30h22M246 372l-14 26m148-26 14 26M222 398h20m142 0h20"/><path fill="#17191c" d="M186 234q28-8 54 0 4 12-12 12h-30q-14 0-12-12zm144 0q28-8 54 0 4 12-12 12h-30q-14 0-12-12z"/></svg></div><ol aria-label="What’s in the shed"></ol></section>
<script>
const things = [['Tandem', '£60', 'Two seats and one brake. Bring someone you trust.', 31, 82], ['Paint', '£4 a tin', 'Red, blue and yellow. All about half full.', 56, 28.5], ['Owl', 'Not for sale', 'He’s called Derek. He came with the shed.', 77.7, 7.5], ['Radio', '£12', 'It gets one station. It’s a good one.', 90, 38], ['Ladder', '£15', 'Five rungs. There used to be six.', 84, 78]];
const root = document.querySelector('.u-shed'), picture = root.querySelector('.picture'), list = root.querySelector('ol'), tag = Object.assign(document.createElement('p'), { className: 'tag' }); tag.role = 'status';
const pick = now => { const [name, price, text, x, y] = things[now]; tag.innerHTML = '<b></b><span></span>'; tag.firstChild.textContent = price; tag.lastChild.textContent = text; tag.classList.toggle('left', x > 50); tag.style.cssText = `--x: ${x}; --y: ${y < 14 ? 14 : y}`; root.querySelectorAll('button').forEach(button => { button.ariaPressed = +button.dataset.i === now; }); };
things.forEach(([name, price, , x, y], i) => { picture.insertAdjacentHTML('beforeend', `<button type="button" class="point" data-i="${i}" style="--x: ${x}; --y: ${y}" aria-label="${name}">${i + 1}</button>`); list.insertAdjacentHTML('beforeend', `<li><button type="button" data-i="${i}"><span>${i + 1}</span>${name}<span>${price}</span></button></li>`); });
picture.append(tag); root.addEventListener('click', event => { const button = event.target.closest('button'); if (button) pick(+button.dataset.i); }); pick(0);
</script>
```

## Globe
The world, on a stand, to push round.
> Build the globe for a page of postcards from an aunt who never stays home.
- It spins like a real one: push it, and it slows down by itself.
- Choosing a place turns it there the short way.
- A pin round the back is hidden, not see-through.
- The arrow keys turn it, and it says which place is in front.
Avoid: a dotted ball with glowing arcs, spinning by itself for ever, a map nobody can tell the countries on.
Done: a child finds out that Hobart is a long way down.
Also: 3d globe, spinning earth
Stage: wide 620
```html
<style>
/*btn*/
.u-globe { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 34rem); align-items: center; gap: 24px clamp(20px, 5vw, 64px); width: 100%; font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-globe .ball { display: block; width: 100%; border-radius: var(--u-r-panel); touch-action: pan-y; cursor: grab; }
.u-globe .card { color: #17191c; display: grid; grid-template-columns: 1fr 8.5rem; box-sizing: border-box; width: min(29rem, 100%); min-height: 17.5rem; padding: 20px; background: #fff; border: 1px solid; rotate: -2deg; }
.u-globe .card h3 { margin: 0 0 10px; font-size: clamp(2rem, 4vw, 3rem); line-height: .9; font-weight: 850; letter-spacing: -.065em; }
.u-globe .card p { margin: 0; padding-right: 16px; font-size: clamp(1.125rem, 1.8vw, 1.4375rem); line-height: 1.25; letter-spacing: -.015em; }
.u-globe .card div:last-child { padding-left: 16px; border-left: 1px solid; }
.u-globe .card img { display: block; width: 92px; height: 74px; margin: 0 0 26px auto; object-fit: cover; border: 5px solid #fff; outline: 2px dashed #8b9098; outline-offset: -2px; }
.u-globe .card span { display: block; padding: 6px 0 7px; border-bottom: 1px solid var(--u-edge); }
.u-globe .places { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 26px; }
.u-globe .places [aria-pressed="true"] { color: #fff; background: #17191c; border-color: #17191c; box-shadow: none; }
@media (max-width: 860px) { .u-globe { grid-template-columns: 100%; } .u-globe .ball { order: -1; } .u-globe .card { padding: 16px 14px; grid-template-columns: 1fr 7rem; } .u-globe .card p { padding-right: 12px; font-size: 1.0625rem; } .u-globe .card div:last-child { padding-left: 12px; } .u-globe .card img { width: 80px; } }
</style>
<section class="u-globe"><div><div class="card"><div><h3></h3><p role="status"></p></div><div aria-hidden="true"><img alt=""><span>The fridge</span><span>14 Pier Road</span><span>Orrin</span></div></div><div class="places" role="group" aria-label="Postcards"></div></div><svg class="ball" viewBox="0 0 560 520" role="slider" tabindex="0" aria-label="Globe" aria-valuemin="-180" aria-valuemax="180"><path fill="#17191c" d="M190 508q6-34 72-40v-34h44v34q66 6 72 40z"/><g transform="translate(284 232) rotate(20)"><path fill="none" stroke="#17191c" stroke-width="16" stroke-linecap="round" d="M0-212a212 212 0 0 1 0 424"/><path stroke="#17191c" stroke-width="10" d="M0-212V212"/><circle r="194" fill="#5aa5d8"/><path class="lines" fill="none" stroke="#8ecbf5" stroke-width="1.5"/><path class="land" fill="#fbe3c0" stroke="#17191c" stroke-width="2" stroke-linejoin="round"/><path class="lake" fill="#5aa5d8" stroke="#17191c" stroke-width="2" stroke-linejoin="round"/><g class="pins"></g><path fill="#17191c" opacity=".16" d="M55-186A194 194 0 1 1-137 137 194 194 0 0 0 55-186z" pointer-events="none"/><circle r="194" fill="none" stroke="#17191c" stroke-width="3" pointer-events="none"/></g></svg></section>
<script>
/*art-js*/
const places = [['Nairobi', 36.8, -1.3, 'A giraffe looked in at breakfast. It didn’t stay.', 13], ['Reykjavik', -21.9, 64.1, 'It got dark at three. I’ve bought another jumper.', 4], ['Cusco', -72, -13.5, 'Very high up. I had to sit down on every step.', 1], ['Kyoto', 135.8, 35, 'I’ve taken my shoes off eleven times today.', 26], ['Hobart', 147.3, -42.9, 'Just like home, but with wallabies in the bins.', 15]];
// Coastlines as longitude,latitude. About 400 points, enough to know where you are. Use real map data if you need borders.
const land = `-6,36 -2,35 3,37 10,37 11,34 15,32 20,31 23,33 29,31 32,31 34,28 37,22 39,16 43,12 45,10.5 51,12 48,5 44,1.5 40,-3 39,-7 40.5,-11 40.5,-15 36,-19 35.5,-24 32.5,-26 32,-29 28,-33 25,-34 20,-35 18,-33 15,-27 13,-21 12,-16 13.5,-12 12.5,-6 9,-1 9.5,4 7,4.5 4,6.3 -3,5 -8,4.5 -13,9 -17,14.7 -16.5,20 -14,26 -10,30
-9,37 -9,43 -2,43.5 -1,46 -4.5,48.5 2,51 4.5,53 8,54 8.5,57 10.5,57.5 10.5,54.5 14,54 19,54.5 21,57 24,57.5 24,59.3 30,60 25,60.2 21.5,61 21.5,63 25,65.5 22,65.8 17.5,62 18.5,60 16.5,57 14,55.5 12.5,56 11,59 7,58 5,60 5.5,62 11,64.5 14,68 20,70 27,71 33,69.5 41,67.5 35,66.5 38,64.5 41,65.5 44,66 44,68 54,68.5 60,69.5 68,68.5 67,72.5 73,71.5 81,73.5 87,75 98,76 104,77.7 113,74 127,73 131,71 140,72.5 152,71 160,69.7 170,69.5 180,68.8 190,66 186,64.5 177,62.5 170,60 163,59.5 163,56 157,51.5 156,57 163,61.5 156,61 152,59 142,59.3 135,54.8 141,53 140,48 135,43.5 131,43 128,39.5 129.3,36 126.5,34.5 126.5,37.5 122,40 121.5,39 118,39 122.3,37 119.3,35 122,30.5 120,26 115,22.7 110,21 106,19.5 109,13 106.5,10.3 105,9 103,11 101,13.2 99.5,12 99.5,10 103.5,4 104,1.4 101,3 98.5,8.2 98.3,14 97,17 94.3,16 92,21.5 88.5,21.8 85,19.5 80.3,15 80,12.5 79,9.5 77.5,8.2 74.7,13 72.8,19 72.5,21 70,21 69,22.5 67,25 61.5,25.2 57,26.8 54,26.6 50.5,30 48,30 50,27 51.5,24.5 54,24.2 56.3,26 59.7,22.5 57,19 52,15.6 43.5,12.7 42.7,16.5 39,21.5 35,28.2 34.3,31.3 36,35.8 33,36.2 30.5,36.6 27.3,37 26.2,40 29,41.2 35,42 41.5,41.5 37.5,44.7 39,47 35,46 36.5,45.2 33.7,44.5 32,46.3 28.7,44 28,41.5 26,40.8 23,40.3 24,38 22.5,36.6 19.5,41.5 13.5,45.5 12.3,44.5 16,41.8 18.4,40 16.5,38 15.7,40 12,42 9,44.3 3.3,43.2 0,39.5 -.5,38 -2,36.7 -5.6,36
-168,65.5 -165,61 -158,58.5 -162,55.5 -152,58.5 -150,60 -145,60.3 -138,59 -132,55 -127,50.5 -124,48 -124,42 -121,36 -117.3,33 -115,29.5 -112,26 -110,23 -112,28.5 -114.5,31.5 -112,29.5 -109,26 -105.5,20.5 -102,18 -96,15.8 -92,14.5 -87.5,12.8 -85.5,10 -83,8.3 -80,7.3 -77.5,7.8 -77,8.7 -79.5,9.5 -83,11 -83.5,15 -88,15.8 -88,21.5 -90.5,21 -91,18.6 -94.5,18.2 -97.5,22 -97.3,27.5 -94,29.5 -89.5,29.2 -84,30 -82.7,27.5 -81,25.2 -80,27 -81.3,31 -76,35 -75.5,38 -74,40.5 -70,41.8 -70,43.5 -66,44.5 -61,45.5 -65,48 -69,48 -65,50.2 -57,51.5 -56,53.5 -61.5,56.5 -64.5,60.3 -69.5,61 -78,62.5 -77,57.5 -79.5,54.5 -79,51.5 -82,53 -82.5,55.2 -88,56.5 -93,58.5 -94.5,61 -90,63.5 -87,64.5 -86,68 -82,69.5 -90,69 -96,68 -108,68 -115,68 -125,70 -135,69.3 -145,70 -156,71.3 -166,68.5 -162,66.5
-77.5,7.8 -75,10.8 -71.5,12.2 -68,11 -62,10.6 -57,6 -51,4 -50,0 -44,-2.7 -39,-3 -35,-5.5 -35,-9 -39,-13 -39.5,-18 -41,-22 -48,-25.5 -48.7,-28.5 -53.5,-34 -58,-34.5 -57,-37 -62,-39 -65,-41 -65.5,-45 -67.5,-46.5 -66,-48 -69,-51 -68.5,-53 -65.5,-55 -70,-55.3 -74,-52 -75.5,-47 -73,-42 -73.5,-37 -71.5,-30 -70.3,-18.5 -76,-14 -79.5,-7 -81.3,-4.5 -80,-2.5 -80,.5 -77.3,4
114,-22 113.5,-26 115.7,-32 115,-34.3 118,-35 124,-33 131,-31.5 135.5,-34.8 138,-33 138,-35.6 140.5,-38 144,-38.5 147,-39 150,-37.5 153,-31.5 153,-25.5 149,-21 146,-19 145.3,-15 142.6,-10.8 141.5,-14 140.5,-17.6 136,-15.5 136.5,-12 132,-11.3 129.5,-15 126,-14 122.5,-18 117,-20.7
-60,-63.5 -55,-63.3 -65,-68 -61,-74 -40,-78 -27,-76 -10,-71 10,-70 40,-69 55,-66.5 75,-69.5 90,-66.5 115,-66.5 135,-66 150,-68.5 170,-71.5 165,-78 200,-78 220,-75 250,-75 270,-73 285,-72 293,-67
145,-41 148,-41 147,-43.6|173,-34.7 175.5,-36.7 178.3,-37.7 177,-39.5 175.3,-41.6 175,-40 173.8,-39.3 174.7,-37.5|172.7,-40.6 174.2,-41.7 172.7,-43.8 170.6,-45.9 168.4,-46.6 166.5,-45.9 171,-42.5
-5.5,50.1 -3,50.6 1.3,51.2 1.7,52.7 0,53.5 -1.6,55 -2,57.5 -3.2,58.6 -5,58.5 -6,56.5 -5,54.7 -3,54 -4.5,53.2 -5,51.8 -3,51.3|-10,51.7 -6.3,52.2 -5.7,54.5 -7.3,55.3 -10,54.2|-24,65.5 -22,64 -19,63.4 -14,65 -16,66.4 -21,66
-73,78 -66,76 -58,75.5 -54,70 -53,66 -48,61 -43,60 -40,65 -32,68 -22,70.5 -19,76 -12,81.5 -33,83.5 -60,82|-62,66.5 -72,71 -80,73.7 -90,73 -85,70 -74,68 -73,64.5 -66,62|-78,76.5 -90,77 -92,81 -70,83 -62,82.3|-117,70 -115,73 -105,73 -102,69 -110,68.5|-59.3,47.6 -53,46.7 -53.5,49 -55.7,51.5
-85,21.8 -80,23.1 -74.3,20.2 -77.5,19.9|-74.4,18.4 -72.5,19.9 -68.4,18.6 -71,18|130,31.5 130,33.7 132.5,35.5 136,36 137.3,37.5 139.5,38.5 140,41 141.8,39.5 140.8,35.8 137,34.6 135.5,33.5 132,33|140,42 141.7,45.4 145.3,43.3 143.2,42|142,46 143,54.2 144.5,49|120.2,23 121.5,25.2 121,22
120.5,18.5 122.2,18.4 121.5,14 124,13 120.2,14.5|122,7 125.5,9.8 126.2,6.5|109,1.5 113,3.3 117,7 119,5 117.5,1 116,-4 111,-3.2|95.3,5.6 100.5,2 104,-2 106,-5.7 102,-4 98.5,1.5|105.3,-6.7 110.5,-6.5 114.4,-8 108,-7.8|119.5,-5.5 119.5,0 125,1.5 121,-1 122.5,-5|131,-.8 135,-3.3 138,-1.7 145,-4.5 148,-6 150.7,-10.5 146.5,-9 143,-9 138,-8 137,-5 133,-4
79.8,8 80.2,9.8 81.9,7 80.3,6|43.5,-22 44,-17 49.3,-12.2 50.3,-15.7 47,-25 45,-25.5|11,79 17,76.7 27,80 16,80|52,71 57,70.6 56,73.5 68,76.8 56,75.2`, caspian = '47,45 51,47 53,45 52.5,41 54,37 50,37.3 49.5,40.5 47,43';
const root = document.querySelector('.u-globe'), ball = root.querySelector('.ball'), pins = ball.querySelector('.pins'), list = root.querySelector('.places'), R = 194, rad = Math.PI / 180, still = matchMedia('(prefers-reduced-motion: reduce)').matches; let spin = 20, now = 0, speed = 0, frame;
// Long edges get points in between, so they bend with the ball.
const bend = text => { const points = text.split(' ').map(pair => pair.split(',').map(Number)); return points.flatMap(([x, y], i) => { let [a, b] = points[(i + 1) % points.length]; a += Math.round((x - a) / 360) * 360; const n = Math.ceil(Math.hypot(a - x, b - y) / 5); return Array.from({ length: n }, (_, k) => [x + (a - x) * k / n, y + (b - y) * k / n]); }); };
const shapes = land.split(/[\n|]/).map(bend), lake = bend(caspian), grid = [...Array.from({ length: 12 }, (_, i) => Array.from({ length: 33 }, (_, k) => [i * 30, k * 5 - 80])), ...[-60, -30, 0, 30, 60].map(lat => Array.from({ length: 73 }, (_, k) => [k * 5, lat]))];
const spot = ([lon, lat]) => { const a = (lon - spin) * rad, b = lat * rad; return [Math.cos(b) * Math.sin(a) * R, -Math.sin(b) * R, Math.cos(b) * Math.cos(a)]; };
// Points round the back are moved to the edge, so a coast ends where the ball does.
const outline = points => { let seen = false; const path = points.map(point => { let [x, y, z] = spot(point); if (z > 0) seen = true; else { const k = R / Math.hypot(x, y); x *= k; y *= k; } return `${x.toFixed(1)} ${y.toFixed(1)}`; }); return seen ? `M${path.join('L')}z` : ''; };
const line = points => { let pen = 'M'; return points.map(point => { const [x, y, z] = spot(point); if (z < 0) { pen = 'M'; return ''; } const step = `${pen}${x.toFixed(1)} ${y.toFixed(1)}`; pen = 'L'; return step; }).join(''); };
const draw = () => {
  ball.querySelector('.lines').setAttribute('d', grid.map(line).join('')); ball.querySelector('.land').setAttribute('d', shapes.map(outline).join('')); ball.querySelector('.lake').setAttribute('d', outline(lake));
  places.forEach(([, lon, lat], i) => { const [x, y, z] = spot([lon, lat]), pin = pins.children[i]; pin.style.display = z < .05 ? 'none' : ''; pin.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${i === now ? 1.5 : 1})`); });
  const at = ((spin + 540) % 360 + 360) % 360 - 180, [name] = [...places].sort((a, b) => Math.abs(((a[1] - at + 540) % 360) - 180) - Math.abs(((b[1] - at + 540) % 360) - 180))[0]; ball.ariaValueNow = Math.round(at); ball.setAttribute('aria-valuetext', `${name} is nearest the front`);
};
const turn = to => { cancelAnimationFrame(frame); const from = spin, by = ((to - from) % 360 + 540) % 360 - 180, start = performance.now(); if (still) { spin = to; return draw(); } const step = t => { const k = Math.min(1, (t - start) / 900); spin = from + by * (1 - (1 - k) ** 3); draw(); if (k < 1) frame = requestAnimationFrame(step); }; frame = requestAnimationFrame(step); };
const pick = i => { now = i; const [name, lon, , text, picture] = places[i]; root.querySelector('h3').textContent = name; root.querySelector('p').textContent = text; root.querySelector('img').src = art(picture); [...list.children].forEach((button, k) => { button.ariaPressed = k === i; }); turn(lon); };
pins.innerHTML = places.map((_, i) => `<g data-i="${i}" style="cursor: pointer"><circle r="18" fill="#fff" opacity="0"/><circle r="8" fill="#f2542d" stroke="#17191c" stroke-width="3"/></g>`).join(''); list.innerHTML = places.map(([name]) => `<button type="button" class="u-btn">${name}</button>`).join('');
list.addEventListener('click', event => { const button = event.target.closest('button'); if (button) pick([...list.children].indexOf(button)); });
const coast = () => { spin += speed; speed *= .955; draw(); if (Math.abs(speed) > .04) frame = requestAnimationFrame(coast); };
ball.addEventListener('pointerdown', down => {
  if (down.button) return; cancelAnimationFrame(frame); ball.setPointerCapture(down.pointerId); let x = down.clientX, moved = 0; speed = 0; const scale = 560 / ball.clientWidth / R / rad, pin = down.target.closest('[data-i]');
  const move = event => { const by = (x - event.clientX) * scale; x = event.clientX; moved += Math.abs(by); speed = by; spin += by; draw(); }; ball.addEventListener('pointermove', move);
  ball.addEventListener('lostpointercapture', () => { ball.removeEventListener('pointermove', move); if (pin && moved < 2) pick(+pin.dataset.i); else if (!still) coast(); }, { once: true });
});
ball.addEventListener('keydown', event => { const by = { ArrowLeft: -10, ArrowRight: 10 }[event.key]; if (by) { event.preventDefault(); turn(spin + by); } }); pick(0); spin = 36.8; draw();
</script>
```

## Typing test
One line, and how fast your fingers went.
> Build the warm-up for people who type up other people's meetings.
- The line is printed out, and each letter changes as you type over it.
- It starts when you do. There's no three, two, one.
- A wrong letter is marked where it happened, and you can go back for it or leave it.
- The keyboard underneath shows the next key, and the ones you keep missing go red.
- At the end it says how fast you were, and which key to blame.
Avoid: a leaderboard, a box that goes red all over, words nobody says.
Done: they find out it was always the "e".
Also: typing speed, words per minute, WPM, keyboard practice, touch typing
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
.u-typing { --w: 34rem; } .u-typing h3 { min-height: 1.1em; } .u-typing h3 + p { min-height: 1.4em; margin-top: 4px; } .u-typing .page { position: relative; display: block; margin: 16px 0; padding: 20px 22px 24px; background: #fff; border: 2px solid #17191c; border-radius: 10px; cursor: text; text-wrap: wrap; } .u-typing .page:has(:focus-visible) { outline: 4px solid #2f55e0; outline-offset: 2px; } .u-typing input { position: absolute; inset: 0; width: 100%; font-size: 1rem; opacity: 0; } .u-typing .line { display: block; font: 600 1.625rem/1.55 ui-monospace, Menlo, monospace; letter-spacing: -.03em; color: #54595f; } .u-typing .line span { padding: 2px 0; } .u-typing .line .word { padding: 0; white-space: nowrap; } .u-typing .ok { color: #17191c; background: #cfe6c0; } .u-typing .bad { color: #fff; background: #b0300c; text-decoration: line-through 2px; } .u-typing .now { color: #17191c; background: #f8b62b; } .u-typing .keys { display: grid; gap: 4px; margin-bottom: 16px; } .u-typing .keys div { display: flex; justify-content: center; gap: 4px; } .u-typing .keys i { display: grid; place-items: center; flex: 0 1 44px; min-width: 0; height: 38px; font: 700 1.0625rem/1 var(--u-font); font-style: normal; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 6px; box-shadow: inset 0 -3px #cfd4da; } .u-typing .keys i.space { flex-basis: 250px; } .u-typing .keys i.next { background: #f8b62b; box-shadow: inset 0 -3px #c98a12; } .u-typing .keys i.miss { color: #fff; background: #b0300c; box-shadow: inset 0 -3px #7b1832; text-decoration: underline 2px; } @media (max-width: 30rem) { .u-typing .line { font-size: 1.375rem; } .u-typing .page { padding: 14px 14px 18px; } .u-typing h3 + p { min-height: 2.8em; } .u-typing .keys, .u-typing .keys div { gap: 3px; } .u-typing .keys i { height: 34px; } }
</style>
<section class="u-box u-typing"><h3 role="status"></h3><p></p><label class="page"><span class="line" aria-hidden="true"></span><input autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label><div class="keys" aria-hidden="true"></div><button type="button" class="u-btn">Another line</button></section>
<script>
const lines = ['The ferry was late again, so we ate the sandwiches on the quay and watched a gull leave with a hat.', 'Nobody at number nine has ever explained the goose, and by now it feels rude to ask.', 'Put the kettle on, find the good biscuits and tell them the boiler man is running forty minutes behind.'];
const root = document.querySelector('.u-typing'), box = root.querySelector('.line'), field = root.querySelector('input'), title = root.querySelector('h3'), text = root.querySelector('h3 + p'); let at = 0, begun, missed, before, letters;
const fresh = () => { begun = 0; missed = {}; before = ''; field.value = ''; field.readOnly = false; field.maxLength = lines[at].length; field.ariaLabel = `Type this: ${lines[at]}`; title.textContent = 'Type the line'; text.textContent = 'It starts when you do.'; box.innerHTML = lines[at].split(/(?<= )(?=\S+ )/).map(word => `<span class="word">${[...word].map(c => `<span>${c}</span>`).join('')}</span>`).join('<wbr>'); letters = [...box.querySelectorAll('.word > span')]; mark(); light(); }, keys = root.querySelector('.keys');
keys.innerHTML = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm,.', ' '].map(row => `<div>${[...row].map(k => `<i data-k="${k}" ${k === ' ' ? 'class="space"' : ''}>${k}</i>`).join('')}</div>`).join('');
const mark = () => letters.forEach((s, i) => { const typed = field.value[i]; s.className = typed === undefined ? i === field.value.length ? 'now' : '' : typed === lines[at][i] ? 'ok' : 'bad'; }), light = () => { const next = lines[at][field.value.length]?.toLowerCase(); keys.querySelectorAll('i').forEach(k => { k.classList.toggle('next', k.dataset.k === next); k.classList.toggle('miss', (missed[k.dataset.k] ?? 0) > 1 && k.dataset.k !== next); }); };
field.addEventListener('input', () => { const line = lines[at], typed = field.value, n = typed.length; begun ||= performance.now(); for (let i = before.length; i < n; i++) if (typed[i] !== line[i]) { const key = line[i].toLowerCase(); missed[key] = (missed[key] ?? 0) + 1; } before = typed; mark(); light(); const right = [...typed].filter((c, i) => c === line[i]).length, minutes = (performance.now() - begun) / 60000, speed = Math.round(right / 5 / Math.max(minutes, .01));
  if (n < line.length) { if (n > 12) text.textContent = `About ${speed} words a minute so far.`; return; }
  const [worst] = Object.entries(missed).sort((a, b) => b[1] - a[1]), wrong = Object.values(missed).reduce((a, b) => a + b, 0); field.readOnly = true; title.textContent = `${speed} words a minute`; text.textContent = !wrong ? 'And not one of them wrong.' : `${wrong} ${wrong === 1 ? 'slip' : 'slips'}. ${worst[1] > 1 ? `The one you keep missing is ${worst[0] === ' ' ? 'the space bar' : `“${worst[0]}”`}.` : 'Nothing to worry about.'}`; });
root.querySelector('.u-btn').addEventListener('click', () => { at = (at + 1) % lines.length; fresh(); field.focus({ preventScroll: true }); }); fresh();
</script>
```

## Two-knob drawing
One knob goes across, the other goes up and down, and circles are nearly impossible.
> Build the drawing toy for the waiting room at a children's hospital.
- Turn the left knob and the line goes sideways. Turn the right one and it goes up or down.
- Both at once draws a slope, with two fingers or two arrow keys.
- It never lifts off the page, so you have to think where to go next.
- Somebody's started a house. Finish it, or shake the lot away.
Avoid: a palette, an undo button, a pen you can pick up.
Done: somebody spends ten minutes on a staircase and doesn't mind.
Also: line drawing toy, knob drawing, sketch pad, doodle, retro toy
Stage: 560
```html
<style>
/*kit*/
/*btn*/
/*sr*/
.u-knobs { --w: 21rem; } .u-knobs .toy { margin: 14px 0; padding: 22px 22px 14px; background: #2f55e0; border: 3px solid #17191c; border-radius: 26px; box-shadow: inset 0 -8px #1f3aa3; touch-action: none; } .u-knobs .toy.shake { animation: u-knobs-shake .5s; } .u-knobs .screen { height: auto; background: #cfd3cf; border: 3px solid #17191c; border-radius: 12px; } .u-knobs .screen path { fill: none; stroke: #33383f; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; } .u-knobs .screen circle { fill: #b0300c; } .u-knobs .turn { display: flex; justify-content: space-between; margin-top: 14px; } .u-knobs .knob { width: 86px; height: 86px; background: #f8b62b; border: 3px solid #17191c; border-radius: 50%; box-shadow: inset 0 0 0 9px #f8b62b, inset 0 0 0 11px #17191c59; cursor: grab; rotate: calc(var(--at, 0) * 1deg); touch-action: none; } .u-knobs .knob::before { content: ""; display: block; width: 7px; height: 22px; margin: 6px auto; background: #17191c; border-radius: 4px; } .u-knobs .knob:active { cursor: grabbing; } .u-knobs .knob:focus-visible { outline: 4px solid #fff; outline-offset: 3px; } @keyframes u-knobs-shake { 20%, 60% { transform: translate(-9px, 4px) rotate(-3deg); } 40%, 80% { transform: translate(9px, -4px) rotate(3deg); } }
</style>
<section class="u-box u-knobs"><h3>Somebody’s started a house</h3><p style="margin-top: 6px">Turn the knobs, or use the arrow keys.</p><div class="toy"><svg class="screen" viewBox="0 0 280 176" role="img" aria-label="A grey screen with one long line on it"><path/><circle r="2.6"/></svg><div class="turn"><div class="knob" role="slider" tabindex="0" aria-label="Left knob, draws across" aria-valuemin="0" aria-valuemax="280"></div><div class="knob" role="slider" tabindex="0" aria-label="Right knob, draws up and down" aria-valuemin="0" aria-valuemax="176"></div></div></div><button type="button" class="u-btn">Shake it</button></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-knobs'), head = root.querySelector('h3'), toy = root.querySelector('.toy'), line = root.querySelector('.screen path'), pen = root.querySelector('.screen circle'), knobs = root.querySelectorAll('.knob'), shake = root.querySelector('button'), size = [280, 176], at = [150, 142], turned = [0, 0], held = new Set(); let path = 'M34 142H92V96L63 70 34 96V142H56V116H70V142H150', loop;
const show = () => { line.setAttribute('d', path); pen.setAttribute('cx', at[0]); pen.setAttribute('cy', at[1]); knobs.forEach((k, i) => { k.style.setProperty('--at', turned[i]); k.ariaValueNow = Math.round(at[i]); }); };
const go = by => { const was = [...at]; by.forEach((d, i) => { at[i] = Math.max(6, Math.min(size[i] - 6, at[i] + d)); turned[i] += (i ? -d : d) * 3; }); if (was[0] === at[0] && was[1] === at[1]) return show(); path += `L${at.map(n => n.toFixed(1)).join(' ')}`; if (path.length > 40000) path = `M${path.slice(path.indexOf('L', 8000) + 1)}`; show(); };
const face = (k, event) => { const r = k.getBoundingClientRect(); return Math.atan2(event.clientY - r.y - r.height / 2, event.clientX - r.x - r.width / 2) * 180 / Math.PI; };
knobs.forEach((k, i) => { let last; drag(k, event => { const now = face(k, event), by = (now - last + 540) % 360 - 180; last = now; go(i ? [0, -by / 3] : [by / 3, 0]); }, event => { last = face(k, event); k.focus({ preventScroll: true }); }); });
const keys = { ArrowLeft: [-1.4, 0], ArrowRight: [1.4, 0], ArrowUp: [0, -1.4], ArrowDown: [0, 1.4] }, run = () => { if (!held.size) { loop = 0; return; } go([...held].reduce(([x, y], k) => [x + keys[k][0], y + keys[k][1]], [0, 0])); loop = requestAnimationFrame(run); };
toy.addEventListener('keydown', event => { if (!keys[event.key]) return; event.preventDefault(); held.add(event.key); if (!loop) run(); }); toy.addEventListener('keyup', event => held.delete(event.key)); toy.addEventListener('focusout', () => held.clear());
shake.addEventListener('click', () => { toy.classList.remove('shake'); toy.offsetWidth; toy.classList.add('shake'); setTimeout(() => { path = `M${at.map(n => n.toFixed(1)).join(' ')}`; head.textContent = 'All gone. Your turn'; show(); }, 260); }); toy.addEventListener('animationend', () => toy.classList.remove('shake')); show();
</script>
```
