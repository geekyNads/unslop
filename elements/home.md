---
title: Home
order: 42
group: Home and devices
intro: Everything here already has a switch on the wall. A screen earns its place by showing the whole house at once, and by working for whoever's visiting.
ink: marigold
cover: house-plan 560
---

## Thermostat
Ask for a temperature, and see how long it takes.
> Build the heating control for a narrow terraced house.
- The number you're asking for is the big one. The room's own temperature is smaller.
- The dial turns by dragging, by the buttons or with the arrow keys.
- It says when the room will get there.
- Turning it up also says what that hour costs.
Avoid: a glowing ring, blue to red, making people guess which of two numbers is which.
Done: a guest can turn it down without a lesson.
Also: heating control, temperature control, climate
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-thermostat { text-align: center; } .u-thermostat .dial { position: relative; width: 250px; margin: 0 auto 14px; touch-action: none; cursor: grab; } .u-thermostat .face { position: absolute; inset: 0; display: grid; place-content: center; pointer-events: none; } .u-thermostat .u-big { margin-bottom: 8px; } .u-thermostat .acts { display: flex; justify-content: center; gap: 8px; margin-bottom: 12px; } .u-thermostat .acts .u-btn { --pad: 26px; font-size: 1.375rem; } .u-thermostat .dial:focus-visible { outline: 3px solid var(--u-ink); outline-offset: 6px; border-radius: 50%; }
</style>
<section class="u-box u-thermostat"><div class="dial" role="slider" tabindex="0" aria-label="Temperature wanted" aria-valuemin="10" aria-valuemax="26"><svg viewBox="0 0 250 250" aria-hidden="true"></svg><div class="face"><p class="u-big"></p><p>Room is 17°</p></div></div><div class="acts"><button type="button" class="u-btn" aria-label="Cooler">−</button><button type="button" class="u-btn" aria-label="Warmer">+</button></div><p role="status"></p></section>
<script>
/*drag-js*/
const heat = document.querySelector('.u-thermostat'), dial = heat.querySelector('.dial'), room = 17; let want = 19.5;
const spot = (t, r) => { const a = (t - 10) / 16 * 270 + 135; return `${125 + Math.cos(a * Math.PI / 180) * r} ${125 + Math.sin(a * Math.PI / 180) * r}`; };
const show = () => {
  dial.querySelector('svg').innerHTML = Array.from({ length: 65 }, (_, i) => { const t = 10 + i / 4, lit = t > Math.min(room, want) && t <= Math.max(room, want); return `<path stroke="${lit ? want > room ? '#f2542d' : '#2f55e0' : '#17191c'}" stroke-width="${lit ? 5 : 2}" stroke-linecap="round" d="M${spot(t, 118)}L${spot(t, i % 4 ? 104 : 96)}"/>`; }).join('') + `<circle cx="${spot(want, 82).split(' ')[0]}" cy="${spot(want, 82).split(' ')[1]}" r="11" fill="#17191c"/>`;
  heat.querySelector('.u-big').textContent = `${want}°`; dial.ariaValueNow = want; dial.ariaValueText = `${want} degrees`;
  heat.querySelector('[role=status]').textContent = want > room ? `There in ${Math.round((want - room) * 14)} minutes, for about ${Math.round((want - room) * 14)}p` : 'The heating is off';
};
const set = t => { want = Math.max(10, Math.min(26, Math.round(t * 2) / 2)); show(); };
drag(dial, event => { const box = dial.getBoundingClientRect(), a = Math.atan2(event.clientY - box.y - box.height / 2, event.clientX - box.x - box.width / 2) * 180 / Math.PI; set(10 + Math.min(270, ((a - 135) % 360 + 360) % 360) / 270 * 16); });
dial.addEventListener('keydown', event => { const by = { ArrowUp: .5, ArrowRight: .5, ArrowDown: -.5, ArrowLeft: -.5 }[event.key]; if (by) { event.preventDefault(); set(want + by); } });
heat.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => set(want + (i ? .5 : -.5)))); show();
</script>
```

## Dimmer
A light you turn down by pulling it down.
> Build the light control for a cinema's foyer.
- The whole panel is the control. Drag up for brighter and down for dimmer.
- The room in the picture gets lighter and darker with it.
- A press turns it off, and back on to where it was.
- It gives the brightness in words as well as in a number.
Avoid: a small slider under a bulb icon, a glow effect, going from off to full.
Done: somebody finds the right level without looking at the number.
Also: light control, brightness, lamp
Stage: 460
```html
<style>
/*kit*/
.u-dim { --w: 17rem; } .u-dim .panel { position: relative; height: 340px; overflow: hidden; border: 2px solid #17191c; border-radius: var(--u-r-panel); background: #17191c; touch-action: none; cursor: ns-resize; } .u-dim .panel::before { content: ""; position: absolute; inset: calc(100% - var(--on) * 100%) 0 0; background: #fff3c4; border-top: 2px solid #17191c; } .u-dim .panel svg { position: absolute; inset: 30px 0 auto; } .u-dim .panel p { position: absolute; left: 16px; bottom: 14px; font-weight: 700; color: #fff; mix-blend-mode: difference; } .u-dim h3 { margin-top: 12px; } .u-dim .panel:focus-visible { outline: 3px solid var(--u-ink); outline-offset: 3px; }
</style>
<section class="u-box u-dim"><div class="panel" role="slider" tabindex="0" aria-label="Foyer lights" aria-valuemin="0" aria-valuemax="100"><svg viewBox="0 0 270 150" aria-hidden="true"><path stroke="#8b9097" stroke-width="4" d="M135-30v70"/><path fill="#f2542d" stroke="#17191c" stroke-width="3" d="M85 92q0-52 50-52t50 52z"/><path class="bulb" stroke="#17191c" stroke-width="3" d="M115 94a20 20 0 0 0 40 0z"/></svg><p></p></div><h3 role="status"></h3></section>
<script>
/*drag-js*/
const panel = document.querySelector('.u-dim .panel'), says = document.querySelector('.u-dim h3'); let level = 62, last = 62, moved;
const show = () => { panel.style.setProperty('--on', level / 100); panel.querySelector('p').textContent = level ? `${level}%` : 'Off'; panel.ariaValueNow = level; panel.querySelector('.bulb').setAttribute('fill', level ? '#f8b62b' : '#54595f'); says.textContent = !level ? 'Lights off' : level < 25 ? 'Low, for the film' : level < 70 ? 'Soft, for arriving' : 'Bright, for sweeping up'; };
const set = n => { level = Math.max(0, Math.min(100, Math.round(n))); if (level) last = level; show(); };
drag(panel, (event, down) => { if (Math.abs(event.clientY - down.clientY) > 4) moved = true; if (moved) { const box = panel.getBoundingClientRect(); set((box.bottom - event.clientY) / box.height * 100); } }, () => { moved = false; }, () => { if (!moved) { level = level ? 0 : last; show(); } });
panel.addEventListener('keydown', event => { const by = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5 }[event.key]; if (by) { event.preventDefault(); set(level + by); } if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); level = level ? 0 : last; show(); } }); show();
</script>
```

## Scenes
Four lamps and the curtains, in one press.
> Build the scene buttons for a shared living room.
- Each button is a picture of the room the way it will look, not an icon.
- The names are what people do there: film, homework, dinner, bed.
- The one that's on stays marked until something changes.
- If you've altered a lamp since, it says so and offers to keep it.
Avoid: "Scene 1", icons of clapperboards, a settings screen to change one lamp.
Done: a teenager uses "film" without being shown.
Also: lighting presets, moods, presets, automation
Stage: half 440
```html
<style>
/*kit*/
.u-scenes { --w: 33rem; } .u-scenes div { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; } .u-scenes button { padding: 0; font: 750 1.25rem/1.2 var(--u-font); letter-spacing: -.02em; text-align: left; color: inherit; background: none; border: 0; cursor: pointer; } .u-scenes svg { margin-bottom: 7px; border: 2px solid #17191c; border-radius: 6px; } .u-scenes button[aria-pressed="true"] svg { box-shadow: 0 0 0 4px var(--u-tint), 0 0 0 8px #17191c; }
</style>
<section class="u-box u-scenes"><div role="group" aria-label="Scenes"></div><p role="status"></p></section>
<script>
const scenes = [['Film', '#122466', '#1c348f', 0, 0, 1], ['Homework', '#fff3c4', '#f8d47a', 1, 1, 0], ['Dinner', '#f2a26b', '#f2542d', 1, 0, 0], ['Bed', '#0a1540', '#122466', 0, 1, 0]], root = document.querySelector('.u-scenes'), grid = root.firstChild;
grid.innerHTML = scenes.map(([name, wall, floor, lamp, small, tv]) => `<button type="button"><svg viewBox="0 0 220 120" aria-hidden="true"><path fill="${wall}" d="M0 0h220v90H0z"/><path fill="${floor}" d="M0 90h220v30H0z"/><path stroke="#17191c" stroke-width="3" d="M50 0v22"/><path fill="${lamp ? '#fff' : '#54595f'}" stroke="#17191c" stroke-width="3" d="M28 44q0-24 22-24t22 24z"/><path fill="#7b1832" stroke="#17191c" stroke-width="3" d="M24 98V76q0-7 8-7h70q8 0 8 7v22z"/><path fill="${tv ? '#8ecbf5' : '#17191c'}" stroke="#17191c" stroke-width="3" d="M138 40h64v38h-64z"/><path stroke="#17191c" stroke-width="3" d="M122 98V66"/><path fill="${small ? '#f8b62b' : '#54595f'}" stroke="#17191c" stroke-width="3" d="m112 68 5-18h11l5 18z"/></svg>${name}</button>`).join('');
const show = n => { [...grid.children].forEach((b, i) => { b.ariaPressed = i === n; }); root.querySelector('p').textContent = ['Lamps off, curtains shut, sound to the big speaker.', 'Everything bright, and the television stays off.', 'One lamp over the table.', 'Hall light on low until eleven.'][n]; };
grid.addEventListener('click', event => { const b = event.target.closest('button'); if (b) show([...grid.children].indexOf(b)); }); show(2);
</script>
```

## Blinds
Pull the picture down.
> Build the control for the blinds in a yoga studio.
- Three windows are drawn, and each blind follows your finger.
- All of them move together from one handle, or one at a time.
- They click to half and to shut, where people want them.
- It says how much light is getting in.
Avoid: percentages open or closed that nobody agrees on, up and down arrows, a slider each.
Done: the sun's out of somebody's eyes before the class starts.
Also: curtains, shades, shutters, window covering
Stage: half 440
Needs: gradient
```html
<style>
/*kit*/
/*btn*/
.u-blinds { --w: 33rem; } .u-blinds .row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 14px 0; } .u-blinds .row div { position: relative; height: 230px; overflow: hidden; background: #8ecbf5; border: 5px solid #17191c; touch-action: none; cursor: ns-resize; } .u-blinds .row div::before { content: ""; position: absolute; inset: auto 0 0; height: 30%; background: #16794a; } .u-blinds .row i { position: absolute; inset: 0 0 auto; height: calc(var(--shut) * 100%); min-height: 16px; background: repeating-linear-gradient(#fff 0 18px, #17191c 18px 20px); border-bottom: 9px solid #17191c; transition: height .15s; } .u-blinds .row div:focus-visible { outline: 3px solid var(--u-ink); outline-offset: 3px; } .u-blinds .acts { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-blinds"><h3 role="status"></h3><div class="row"></div><div class="acts"><button type="button" class="u-btn" data-to="0">All up</button><button type="button" class="u-btn" data-to=".5">Half</button><button type="button" class="u-btn" data-to="1">All down</button></div></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-blinds'), row = root.querySelector('.row'), shut = [.3, .5, .72];
row.innerHTML = ['Left', 'Middle', 'Right'].map(name => `<div role="slider" tabindex="0" aria-label="${name} blind, how far down" aria-valuemin="0" aria-valuemax="100"><i></i></div>`).join('');
const show = () => { [...row.children].forEach((w, i) => { w.style.setProperty('--shut', shut[i]); w.ariaValueNow = Math.round(shut[i] * 100); }); const light = 1 - (shut[0] + shut[1] + shut[2]) / 3; root.querySelector('h3').textContent = light > .9 ? 'Full sun' : light < .1 ? 'Dark' : light > .5 ? 'Bright, with some shade' : 'Shady'; };
const set = (i, n) => { const near = [0, .5, 1].find(s => Math.abs(s - n) < .05); shut[i] = near ?? Math.max(0, Math.min(1, n)); show(); };
[...row.children].forEach((w, i) => { drag(w, event => { const box = w.getBoundingClientRect(); set(i, (event.clientY - box.y) / box.height); }); w.addEventListener('keydown', event => { const by = { ArrowDown: .1, ArrowUp: -.1 }[event.key]; if (by) { event.preventDefault(); set(i, shut[i] + by); } }); });
root.querySelector('.acts').addEventListener('click', event => { const { to } = event.target.dataset; if (to) { shut.fill(+to); show(); } }); show();
</script>
```

## Door lock
Is the front door locked? Yes or no.
> Build the lock screen for a house with a smart front door.
- The answer is one word, and the bolt in the picture agrees with it.
- Locking is one press. Unlocking takes a held press, because it matters more.
- It says who used the door last, and when.
- If the door is open it can't be locked, and says so.
Avoid: a padlock that could mean "press to lock" or "is locked", green for unlocked, a slide with no keyboard way.
Done: someone checks from bed and goes back to sleep.
Also: smart lock, front door, unlock
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-bolt svg { height: 220px; margin-bottom: 16px; } .u-bolt .slide { transition: translate .3s; translate: -34px 0; } .u-bolt.locked .slide { translate: 0 0; } .u-bolt h3 { font-size: 3rem; } .u-bolt p { margin: 6px 0 16px; } .u-bolt .u-btn { position: relative; width: 100%; min-height: 54px; overflow: hidden; touch-action: none; } .u-bolt .u-btn i { position: absolute; inset: 0; background: #f2542d; scale: 0 1; transform-origin: left; } .u-bolt .u-btn.held i { scale: 1 1; transition: scale 1.1s linear; } .u-bolt .u-btn span { position: relative; }
</style>
<section class="u-box u-bolt locked"><svg viewBox="0 0 320 220" aria-hidden="true"><g stroke="#17191c" stroke-width="4"><path fill="#16794a" d="M2 2h200v216H2z"/><path fill="none" d="M26 26h70v80H26zm0 104h70v90H26z"/><path fill="#fff" d="M214 2h104v216H214z"/><path fill="#dfe1e4" d="M120 70h82v72h-82z"/><path fill="#dfe1e4" d="M214 78h36v56h-36z"/><path class="slide" fill="#17191c" d="M134 96h108v20H134z"/><circle cx="156" cy="172" r="14" fill="#f8b62b"/></g></svg><h3 role="status"></h3><p>Tomasz came in at 18:42 and it locked behind him.</p><button type="button" class="u-btn"><i></i><span></span></button></section>
<script>
const bolt = document.querySelector('.u-bolt'), button = bolt.querySelector('button'); let locked = true, timer;
const show = () => { bolt.classList.toggle('locked', locked); bolt.querySelector('h3').textContent = locked ? 'Locked' : 'Unlocked'; button.querySelector('span').textContent = locked ? 'Hold to unlock' : 'Lock it'; };
const press = () => { if (!locked || timer) return; button.classList.add('held'); timer = setTimeout(() => { locked = false; let go; stop(); show(); button.dataset.just = 1; }, 1100); };
const stop = () => { clearTimeout(timer); timer = 0; button.classList.remove('held'); };
button.addEventListener('pointerdown', press); for (const type of ['pointerup', 'pointerleave', 'keyup', 'blur']) button.addEventListener(type, stop);
button.addEventListener('keydown', event => { if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) press(); });
button.addEventListener('click', () => { if (button.dataset.just) { delete button.dataset.just; return; } if (!locked) { locked = true; show(); } }); show();
</script>
```

## Doorbell
Somebody's at the door, and you're upstairs.
> Build the screen that opens when a video doorbell rings.
- The picture fills the space, with who it might be written on it.
- Three ready answers sit under your thumb, and get spoken at the door.
- Talking is one press, and you can see that they can hear you.
- Ignoring it is as easy as answering.
Avoid: a ringing animation, a menu, opening on a page of old recordings.
Done: the parcel goes behind the bin without anyone coming downstairs.
Also: intercom, video doorbell, entry phone
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-ding { --w: 32rem; } .u-ding .view { position: relative; overflow: hidden; border: 1px solid #17191c; border-radius: var(--u-r-panel); } .u-ding .view p { position: absolute; left: 14px; top: 14px; padding: 7px 12px 8px; font-size: 1.125rem; font-weight: 700; color: #fff; background: #17191c; border-radius: var(--u-r-control); } .u-ding .acts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; } .u-ding .main { grid-column: 1 / -1; }
</style>
<section class="u-box u-ding"><div class="view"><svg viewBox="0 0 480 250" role="img" aria-label="A courier holding a parcel at the front door"><path fill="#8ecbf5" d="M0 0h480v250H0z"/><path fill="#9fb8a5" d="M0 120h480v130H0z"/><path fill="#c8622a" d="M0 60h90v90H0zm370-20h110v110H370z"/><path fill="#fbe3c0" d="m150 250 50-130h80l50 130z"/><g stroke="#17191c" stroke-width="3"><path fill="#7b1832" d="M166 250q0-92 74-92t74 92z"/><circle cx="240" cy="112" r="42" fill="#c98a5b"/><path fill="#f8b62b" d="M197 104q0-46 43-46t43 46l22 6h-108z"/><path fill="#d6a56c" d="M168 192h122v66H168z"/><path d="M229 192v30"/></g><circle cx="226" cy="118" r="3.5"/><circle cx="256" cy="118" r="3.5"/></svg><p role="status">Somebody with a parcel</p></div><div class="acts"><button type="button" class="u-btn main">Talk to them</button><button type="button" class="u-btn" data-say="“Leave it behind the bin, please.”">Behind the bin</button><button type="button" class="u-btn" data-say="“I’ll be one minute.”">One minute</button><button type="button" class="u-btn" data-say="“Next door will take it. Number 9.”">Try number 9</button><button type="button" class="u-btn" data-say="They’ll hear nothing">Not now</button></div></section>
<script>
const ding = document.querySelector('.u-ding'), says = ding.querySelector('[role=status]'), talk = ding.querySelector('.main');
ding.addEventListener('click', event => {
  const b = event.target.closest('button'); if (!b) return;
  if (b === talk) { const on = talk.ariaPressed !== 'true'; talk.ariaPressed = on; talk.textContent = on ? 'They can hear you. Stop' : 'Talk to them'; says.textContent = on ? 'You’re live' : 'Somebody with a parcel'; }
  else { talk.ariaPressed = false; talk.textContent = 'Talk to them'; says.textContent = b.dataset.say; }
});
</script>
```

## Power now
What's using it, biggest first.
> Build the live electricity screen for a shared student house.
- Everything that's on is a block, and its size is what it uses.
- The kettle turns up the moment someone presses it, and goes when it clicks off.
- The total is in pence an hour, not kilowatts.
- Every block says what it is, and one is "the rest", because there always is some.
Avoid: a line chart for the last week, a leaf, guilt.
Done: they find out it was the heater in the spare room.
Also: energy monitor, electricity use, smart meter
Stage: half 440
```html
<style>
/*kit*/
/*btn*/
.u-power { --w: 33rem; } .u-power .blocks { display: flex; gap: 3px; height: 190px; margin: 14px 0; border: 1px solid #17191c; background: #17191c; } .u-power .blocks div { flex: var(--n) 0 0; min-width: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: 10px; overflow: hidden; font-weight: 700; line-height: 1.15; color: var(--c, #17191c); background: var(--k); transition: flex-grow .35s; } .u-power .blocks b { font-size: 1.5rem; letter-spacing: -.04em; } .u-power .u-big small { font-size: .36em; letter-spacing: -.03em; } .u-power .acts { display: flex; flex-wrap: wrap; gap: 8px; }
@media (max-width: 30rem) { .u-power .blocks { flex-direction: column; height: 260px; } .u-power .blocks div { flex-direction: row; align-items: center; justify-content: space-between; min-height: 34px; padding: 0 12px; } }
</style>
<section class="u-box u-power"><p>Right now the house costs</p><p class="u-big" role="status"></p><div class="blocks"></div><div class="acts"></div></section>
<script>
const items = [['Heater', 48, '#f2542d', 1], ['Kettle', 72, '#8ecbf5', 0], ['Fridge', 13, '#c8dc4b', 1], ['The rest', 21, '#fff', 1]], root = document.querySelector('.u-power'), blocks = root.querySelector('.blocks'), acts = root.querySelector('.acts');
blocks.innerHTML = items.map(([, , k]) => `<div style="--k: ${k}"></div>`).join(''); acts.innerHTML = items.slice(0, 2).map(([name]) => `<button type="button" class="u-btn">${name}</button>`).join('');
const show = () => { items.forEach(([name, n, , on], i) => { const el = blocks.children[i]; el.style.setProperty('--n', on ? n : 0); el.hidden = !on; el.innerHTML = `${name}<b>${n}p</b>`; }); [...acts.children].forEach((b, i) => { b.ariaPressed = Boolean(items[i][3]); }); root.querySelector('.u-big').innerHTML = `${items.reduce((sum, [, n, , on]) => sum + (on ? n : 0), 0)}p<small> an hour</small>`; };
acts.addEventListener('click', event => { const i = [...acts.children].indexOf(event.target); if (i >= 0) { items[i][3] = !items[i][3]; show(); } }); show();
</script>
```

## Cheap hours
When to put the washing on.
> Build the price-by-the-hour screen for a flexible electricity tariff.
- The day is a clock face, and the cheap hours are the short spokes.
- It picks the best slot for what you're running, and says when it would finish.
- A longer job looks for a longer cheap stretch.
- The price of doing it right now is there to compare.
Avoid: a bar chart with no advice, "off-peak", a notification every half hour.
Done: the dishwasher runs at two in the morning.
Also: time-of-use tariff, off-peak, energy prices
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-cheap { --w: 33rem; } .u-cheap > div:first-child { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 26px; } .u-cheap svg { flex: 0 0 270px; width: 270px; margin: 0 auto; } .u-cheap [role=status] { flex: 1 1 11rem; } .u-cheap h3 { font-size: 2rem; margin-bottom: 8px; } .u-cheap text { font: 700 15px var(--u-font); text-anchor: middle; } .u-cheap .pick { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
</style>
<section class="u-box u-cheap"><div><svg viewBox="0 0 270 270" aria-hidden="true"></svg><div role="status"><h3></h3><p></p></div></div><div class="pick" role="group" aria-label="What are you running?"></div></section>
<script>
const price = [14, 11, 9, 8, 9, 12, 19, 27, 30, 26, 22, 20, 18, 17, 19, 24, 36, 44, 42, 33, 28, 24, 20, 17], jobs = [['Washing', 2, 1.1], ['Dishwasher', 3, .8], ['Dryer', 1, 2.6], ['Car', 6, 7]], now = 18, root = document.querySelector('.u-cheap'), pick = root.querySelector('.pick'), two = h => `${String(h % 24).padStart(2, '0')}:00`, cost = (from, long, use) => Array.from({ length: long }, (_, i) => price[(from + i) % 24]).reduce((a, b) => a + b) / long * use;
pick.innerHTML = jobs.map(([name]) => `<button type="button" class="u-btn">${name}</button>`).join('');
const at = (h, r) => { const a = (h / 24 * 360 - 90) * Math.PI / 180; return `${135 + Math.cos(a) * r} ${135 + Math.sin(a) * r}`; };
const show = n => {
  const [, long, use] = jobs[n], best = price.map((_, h) => h).toSorted((a, b) => cost(a, long, use) - cost(b, long, use))[0], inside = h => (h - best + 24) % 24 < long;
  root.querySelector('svg').innerHTML = price.map((p, h) => `<path stroke="${inside(h) ? '#16794a' : '#fff'}" stroke-width="13" d="M${at(h + .5, 38)}L${at(h + .5, 38 + p * 1.55)}"/><path stroke="#17191c" stroke-width="1" d=""/>`).join('') + `<circle cx="135" cy="135" r="34" fill="#17191c"/><text x="135" y="141" fill="#fff">24h</text>` + [0, 6, 12, 18].map(h => { const [x, y] = at(h, 122).split(' '); return `<text x="${x}" y="${+y + 5}" fill="currentColor">${h}</text>`; }).join('');
  root.querySelector('h3').textContent = `Start at ${two(best)}`; root.querySelector('[role=status] p').textContent = `Finished by ${two(best + long)}, for ${Math.round(cost(best, long, use))}p. Starting now would be ${Math.round(cost(now, long, use))}p.`; [...pick.children].forEach((b, i) => { b.ariaPressed = i === n; });
};
pick.addEventListener('click', event => { const i = [...pick.children].indexOf(event.target); if (i >= 0) show(i); }); show(0);
</script>
```

## Solar flow
Where the sunshine is going.
> Build the screen for a house with panels and a battery.
- The roof, the battery, the house and the street are drawn where they are.
- Dashes run along the lines in the direction the power's going, faster for more.
- One sentence says whether you're buying or selling.
- Clouds, evening and night are there to try.
Avoid: four tiles with four numbers, arrows in both directions, a green glow.
Done: the children can explain it to their grandad.
Also: solar panels, battery, power flow, power grid
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-solar { --w: 33rem; } .u-solar svg { margin: 12px 0; border: 1px solid #17191c; background: var(--sky); transition: background-color .3s; } .u-solar .wire { fill: none; stroke: #17191c; stroke-width: 9; } .u-solar .run { fill: none; stroke: #f8b62b; stroke-width: 5; stroke-dasharray: 8 12; animation: u-run linear infinite; animation-duration: var(--s); animation-direction: var(--d, normal); } @keyframes u-run { to { stroke-dashoffset: -20; } } .u-solar text { font: 800 21px var(--u-font); text-anchor: middle; } .u-solar .pick { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-solar"><h3 role="status"></h3><svg viewBox="0 0 480 230" aria-hidden="true"></svg><div class="pick" role="group" aria-label="Try"><button type="button" class="u-btn">Noon</button><button type="button" class="u-btn">Cloudy</button><button type="button" class="u-btn">Evening</button></div></section>
<script>
const times = [['Running on sunshine, and selling the rest', '#8ecbf5', 3.4, .6, -1.1, -1.7], ['The sun’s covering half of it', '#cfd4da', .5, .9, .4, 0], ['Running on this afternoon’s sun', '#1c348f', 0, 1.3, 1.3, 0]], root = document.querySelector('.u-solar'), buttons = [...root.querySelectorAll('button')];
const wire = (d, n, back) => `<path class="wire" d="${d}"/>${n ? `<path class="run" style="--s: ${(1.1 / Math.abs(n)).toFixed(2)}s; --d: ${back ? 'reverse' : 'normal'}" d="${d}"/>` : ''}`;
const show = i => {
  const [line, sky, sun, house, cell, grid] = times[i]; root.querySelector('h3').textContent = line; root.querySelector('svg').style.setProperty('--sky', sky); buttons.forEach((b, n) => { b.ariaPressed = n === i; });
  root.querySelector('svg').innerHTML = `<path fill="#16794a" d="M0 200h480v30H0z"/><g stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#fff" d="M150 110h170v92H150z"/><path fill="#7b1832" d="m128 112 58-62h98l58 62z"/><path fill="#2f55e0" d="m178 98 28-36h62l28 36z"/><path d="M200 98l16-36M236 98V62M274 98l-16-36M190 81h92" fill="none"/><rect x="24" y="140" width="62" height="62" rx="5" fill="#fff"/><rect x="24" y="${202 - (i ? i === 2 ? 34 : 44 : 56)}" width="62" height="${i ? i === 2 ? 34 : 44 : 56}" fill="#c8dc4b"/><path fill="none" d="M430 202V70M404 84h52M410 104h40"/></g>${wire('M236 100V150', sun)}${wire('M86 172H226', cell, cell < 0)}${wire('M246 172H430V104', grid)}<circle cx="236" cy="162" r="21" fill="#f8b62b" stroke="#17191c" stroke-width="3"/><text x="236" y="169">${house}</text><text x="55" y="130" fill="${i === 2 ? '#fff' : '#17191c'}">Battery</text><text x="430" y="58" fill="${i === 2 ? '#fff' : '#17191c'}">Street</text>`;
};
buttons.forEach((b, i) => b.addEventListener('click', () => show(i))); show(0);
</script>
```

## Wash programme
Say what's in it, not what the symbols mean.
> Build the front panel of a launderette's washing machine.
- You choose what the clothes are, and it chooses the heat and the spin.
- The drum shows the colour of the load going round.
- How dirty it is adds time, and you can see how much.
- It says when it'll be done, as a time of day.
Avoid: "Cotton Eco 40-60", twelve programmes, a door that can't be opened with no reason given.
Done: nobody shrinks a jumper.
Also: washing machine, laundry, cycle, appliance
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-wash { --w: 33rem; } .u-wash .in { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: center; } .u-wash svg { overflow: visible; } .u-wash .load { transform-origin: 100px 100px; } .u-wash.on .load { animation: u-tumble 3s linear infinite; } @keyframes u-tumble { to { rotate: 1turn; } } .u-wash .pick { display: grid; gap: 8px; } .u-wash .foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 18px; } .u-wash .foot p { flex: 1 1 11rem; }
@media (max-width: 24rem) { .u-wash .in { grid-template-columns: 1fr; } .u-wash svg { width: 180px; margin: 0 auto; } }
</style>
<section class="u-box u-wash"><div class="in"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#17191c" stroke-width="4"/><circle cx="100" cy="100" r="74" fill="#cde9fc" stroke="#17191c" stroke-width="4"/><g class="load"></g></svg><div class="pick" role="group" aria-label="What’s going in?"></div></div><div class="foot"><p role="status"></p><button type="button" class="u-btn main">Start</button></div></section>
<script>
const loads = [['Everyday', 70, '40°, a good spin', ['#2745bd', '#f2542d', '#17191c']], ['Sheets and towels', 95, '60°, a fast spin', ['#fff', '#8ecbf5', '#fff']], ['Wool and silk', 40, 'Cold, and barely spun', ['#f78fb3', '#c8dc4b', '#7b1832']], ['Football kit', 110, 'A soak first, then 40°', ['#16794a', '#b9774a', '#16794a']]], root = document.querySelector('.u-wash'), pick = root.querySelector('.pick'), start = root.querySelector('.main');
pick.innerHTML = loads.map(([name]) => `<button type="button" class="u-btn">${name}</button>`).join('');
const show = n => { const [, min, how, inks] = loads[n], end = new Date(Date.now() + min * 6e4); [...pick.children].forEach((b, i) => { b.ariaPressed = i === n; }); root.querySelector('.load').innerHTML = inks.map((k, i) => `<path fill="${k}" stroke="#17191c" stroke-width="3" transform="rotate(${i * 120} 100 100)" d="M66 62q18-26 46-20t26 28-24 22-28 10-20-40z"/>`).join(''); root.querySelector('[role=status]').innerHTML = `<b>Done by ${end.toTimeString().slice(0, 5)}</b><br>${how}`; };
pick.addEventListener('click', event => { const i = [...pick.children].indexOf(event.target); if (i >= 0) show(i); }); start.addEventListener('click', () => { const on = root.classList.toggle('on'); start.textContent = on ? 'Stop' : 'Start'; }); show(0);
</script>
```

## House plan
Every light, where it is.
> Build the plan view for a holiday cottage's control panel.
- The house is drawn as you'd walk through it, and lit rooms are lit.
- Pressing a room turns its lights on or off.
- One line says what's still on, for the last person out.
- One press turns everything off, and can be undone.
Avoid: a list of twenty bulbs, a photo with dots on it, names like "Zone 2 downlights".
Done: a guest who arrived an hour ago can find the porch light.
Also: floor plan, smart home, rooms, light map
Stage: half 480
```html
<style>
/*kit*/
/*btn*/
.u-house-plan { --w: 34rem; } .u-house-plan svg { margin: 14px 0; overflow: visible; } .u-house-plan g[role] { cursor: pointer; } .u-house-plan rect { fill: #fff; stroke: #17191c; stroke-width: 5; transition: fill .2s; } .u-house-plan [aria-checked="false"] rect { fill: #4a4e55; } .u-house-plan [aria-checked="false"] text { fill: #fff; } .u-house-plan text { font: 750 20px var(--u-font); text-anchor: middle; } .u-house-plan g:focus-visible { outline: 3px solid transparent; } .u-house-plan g:focus-visible rect { stroke: #2745bd; stroke-width: 9; }
</style>
<section class="u-box u-house-plan"><h3 role="status"></h3><svg viewBox="0 0 480 290" role="group" aria-label="Rooms"></svg><button type="button" class="u-btn"></button></section>
<script>
const rooms = [['Kitchen', 5, 5, 200, 130, 1], ['Hall', 205, 5, 90, 200, 1], ['Bedroom', 295, 5, 180, 130, 0], ['Lounge', 5, 135, 200, 150, 1], ['Bath', 295, 135, 180, 70, 0], ['Porch', 205, 205, 270, 80, 0]], plan = document.querySelector('.u-house-plan'), svg = plan.querySelector('svg'), off = plan.querySelector('button'); let before;
svg.innerHTML = rooms.map(([name, x, y, w, h]) => `<g role="switch" tabindex="0" aria-label="${name}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/><text x="${x + w / 2}" y="${y + h / 2 + 7}">${name}</text></g>`).join('') + '<path stroke="var(--u-tint)" stroke-width="7" d="M205 60v40M205 170v34M295 40v40M295 156v34M240 205h30M230 285h44"/>';
const show = () => { const on = rooms.filter(r => r[5]).map(r => r[0].toLowerCase()); [...svg.querySelectorAll('g')].forEach((g, i) => { g.ariaChecked = Boolean(rooms[i][5]); }); plan.querySelector('h3').textContent = on.length ? `Lights on in the ${on.length > 1 ? `${on.slice(0, -1).join(', ')} and ${on.at(-1)}` : on[0]}` : 'Everything’s off'; off.textContent = on.length ? 'Turn it all off' : 'Put them back on'; };
const flip = g => { const i = [...svg.querySelectorAll('g')].indexOf(g); if (i >= 0) { rooms[i][5] = !rooms[i][5]; show(); } };
svg.addEventListener('click', event => flip(event.target.closest('g'))); svg.addEventListener('keydown', event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); flip(event.target); } });
off.addEventListener('click', () => { const any = rooms.some(r => r[5]); if (any) before = rooms.map(r => r[5]); rooms.forEach((r, i) => { r[5] = any ? 0 : before?.[i] ?? 1; }); show(); }); show();
</script>
```

## Robot vacuum
Where it's been, and where it's stuck.
> Build the map screen for a robot vacuum.
- The path it's taken fills the floor in, so missed corners are obvious.
- Furniture is drawn, and so is the dock.
- Drag across the floor to tell it where not to go.
- When it's stuck it says on what, in a sentence.
Avoid: a list of cleaning sessions, a robot with a smile, "Error 14".
Done: someone frees it from the lamp cable without hunting for it.
Also: cleaning map, robot hoover, no-go area
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-robot { --w: 33rem; } .u-robot svg { margin: 12px 0; background: #fff; border: 4px solid #17191c; touch-action: none; cursor: crosshair; } .u-robot .path { fill: none; stroke: #8ecbf5; stroke-width: 26; stroke-linejoin: round; stroke-linecap: round; } .u-robot .acts { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-robot"><h3 role="status">Cleaning the lounge</h3><svg viewBox="0 0 480 250" role="img" aria-label="Map of the lounge"><path class="path"/><g class="things" stroke="#17191c" stroke-width="3"><path fill="#7b1832" d="M160 6h170v44H160z"/><path fill="#b9774a" d="M190 104h110v56H190z"/><circle cx="440" cy="40" r="18" fill="#f8b62b"/><path fill="#17191c" d="M6 200h16v36H6z"/></g><g class="keep"></g><g class="bot" stroke="#17191c" stroke-width="3"><circle r="15" fill="#f2542d"/><path d="M0 0v-15"/></g></svg><div class="acts"><button type="button" class="u-btn main">Pause</button><button type="button" class="u-btn" id="clear">Allow everywhere</button></div></section>
<script>
/*drag-js*/
const robot = document.querySelector('.u-robot'), svg = robot.querySelector('svg'), pause = robot.querySelector('.main'), says = robot.querySelector('h3'), keep = [[392, 78, 74, 60]]; let going = true, at = 0;
const lane = [[34, 218], [34, 30], [62, 30], [62, 218], [90, 218], [90, 30], [118, 30], [118, 218], [146, 218], [146, 74], [174, 74], [174, 218], [214, 218], [214, 186], [300, 186], [300, 218], [330, 218], [330, 74], [358, 74], [358, 218], [386, 218], [386, 160], [440, 160], [440, 218]], steps = lane.flatMap(([x, y], i) => { const n = lane[i + 1]; if (!n) return [[x, y]]; const far = Math.hypot(n[0] - x, n[1] - y) / 3 | 0; return Array.from({ length: far }, (_, k) => [x + (n[0] - x) * k / far, y + (n[1] - y) * k / far]); });
const draw = () => { const [x, y] = steps[at], [px, py] = steps[Math.max(0, at - 1)]; svg.querySelector('.path').setAttribute('d', `M${steps.slice(0, at + 1).filter((_, i) => i % 4 === 0 || i === at).join('L')}`); svg.querySelector('.bot').setAttribute('transform', `translate(${x} ${y}) rotate(${Math.atan2(y - py, x - px) * 180 / Math.PI + 90})`); svg.querySelector('.keep').innerHTML = keep.map(([a, b, w, h]) => `<rect x="${a}" y="${b}" width="${w}" height="${h}" fill="#f2542d" fill-opacity=".35" stroke="#b0300c" stroke-width="3" stroke-dasharray="7 5"/>`).join(''); };
const spot = event => { const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
drag(svg, (event, down) => { const [a, b] = spot(down), [c, d] = spot(event); keep[keep.length - 1] = [Math.min(a, c), Math.min(b, d), Math.abs(c - a), Math.abs(d - b)]; draw(); }, () => { keep.push([0, 0, 0, 0]); });
pause.addEventListener('click', () => { going = !going; pause.textContent = going ? 'Pause' : 'Carry on'; says.textContent = going ? 'Cleaning the lounge' : 'Waiting by the table'; }); robot.querySelector('#clear').addEventListener('click', () => { keep.length = 0; draw(); });
at = 330; draw(); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => { if (!going || !robot.checkVisibility()) return; at = (at + 1) % steps.length; draw(); }, 60);
</script>
```

## TV remote
The buttons you use, big enough to find in the dark.
> Build the remote for a telly in a care home lounge.
- There are nine buttons, because nine is what gets used.
- Volume and channel are tall and have different shapes, so your thumb knows which.
- The screen above shows what the press did.
- Mute stays marked until you undo it.
Avoid: a picture of a plastic remote with fifty buttons, a trackpad, icons nobody knows.
Done: residents change the channel themselves.
Also: television, remote control, media remote
Stage: 520
```html
<style>
/*kit*/
.u-zap { --w: 17rem; padding: 18px; color: #fff; background: #17191c; border-radius: 22px; } .u-zap .screen { display: grid; place-content: center; height: 88px; margin-bottom: 16px; text-align: center; color: #17191c; background: #8ecbf5; border-radius: 6px; } .u-zap .screen b { font-size: 1.75rem; line-height: 1.1; letter-spacing: -.04em; } .u-zap .keys { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.u-zap button { display: grid; place-items: center; min-height: 56px; padding: 0 4px 4px; font: 700 1rem/1.1 var(--u-font); color: #17191c; background: #fff; border: 0; border-radius: 10px; box-shadow: inset 0 -4px #cfd4da; cursor: pointer; } .u-zap button:active { padding: 4px 4px 0; box-shadow: inset 0 4px #cfd4da; } .u-zap button:focus-visible { outline: 3px solid #f8b62b; outline-offset: 2px; } .u-zap .tall { grid-row: span 2; min-height: 122px; font-size: 1.25rem; } .u-zap .up { border-radius: 60px 60px 8px 8px; } .u-zap .down { border-radius: 8px 8px 60px 60px; } .u-zap .off { background: #f2542d; box-shadow: inset 0 -4px #b0300c; } .u-zap [aria-pressed="true"] { background: #f8b62b; box-shadow: inset 0 4px #b98312; }
</style>
<section class="u-box u-zap"><div class="screen" role="status"></div><div class="keys"><button type="button" class="off" data-do="power">On, off</button><button type="button" data-do="mute">Mute</button><button type="button" data-do="words">Words</button><button type="button" class="tall up" data-do="louder">Louder</button><button type="button" data-do="guide">Guide</button><button type="button" class="tall" data-do="next">Next</button><button type="button" data-do="back">Back</button><button type="button" class="tall down" data-do="softer">Softer</button><button type="button" data-do="news">News</button><button type="button" class="tall" data-do="last">Last</button><button type="button" data-do="music">Music</button></div></section>
<script>
const zap = document.querySelector('.u-zap'), screen = zap.querySelector('.screen'), channels = ['Bargain Attic', 'The Snooker', 'Coast at Six', 'Old Films']; let on = true, at = 1, loud = 12, mute = false, words = false;
const say = (big, small = '') => { screen.innerHTML = on ? `<b>${big}</b>${small}` : ''; screen.style.background = on ? '' : '#2b2e33'; zap.querySelector('[data-do=mute]').ariaPressed = mute; zap.querySelector('[data-do=words]').ariaPressed = words; };
zap.addEventListener('click', event => {
  const what = event.target.dataset.do; if (!what) return; if (what === 'power') { on = !on; return say(channels[at], `Channel ${at + 1}`); } if (!on) on = true;
  if (what === 'next' || what === 'last') { at = (at + (what === 'next' ? 1 : 3)) % 4; return say(channels[at], `Channel ${at + 1}`); }
  if (what === 'louder' || what === 'softer') { mute = false; loud = Math.max(0, Math.min(30, loud + (what === 'louder' ? 1 : -1))); return say(`Volume ${loud}`, '•'.repeat(Math.ceil(loud / 3))); }
  if (what === 'mute') { mute = !mute; return say(mute ? 'Quiet' : `Volume ${loud}`); } if (what === 'words') { words = !words; return say(words ? 'Words on' : 'Words off', 'along the bottom'); }
  say({ guide: 'Next: Coast at Six', news: 'The News', music: 'Afternoon Songs', back: channels[at] }[what], what === 'guide' ? 'in 20 minutes' : '');
}); say(channels[at], `Channel ${at + 1}`);
</script>
```

## Speaker groups
Which rooms are playing the same thing.
> Build the whole-house speaker screen for a family of six.
- Drag a room on to another and they play together.
- Joined rooms share one box, with one name for what's on.
- Each room keeps its own volume.
- Everything a drag does, a button does too.
Avoid: ticking boxes in a list, a "Group 1", every room jumping to full volume.
Done: the kitchen joins the garden for one song and leaves again.
Also: multi-room audio, party mode, speakers
Stage: half 460
```html
<style>
/*kit*/
/*range*/
/*btn*/
.u-speaker-groups { --w: 33rem; display: grid; gap: 10px; } .u-speaker-groups .set { padding: 14px 16px 6px; background: var(--u-ground); border: 1px solid #17191c; border-radius: var(--u-r-panel); } .u-speaker-groups .set.over { outline: 4px solid #2745bd; } .u-speaker-groups h3 { font-size: 1.375rem; } .u-speaker-groups .room { display: grid; grid-template-columns: 5.6rem 1fr auto; align-items: center; gap: 14px; padding: 4px 0; } .u-speaker-groups .room b { padding: 9px 0; cursor: grab; touch-action: none; } .u-speaker-groups .u-btn { --pad: 12px; min-height: 40px; } .u-speaker-groups .lift { position: relative; z-index: 2; pointer-events: none; }
</style>
<section class="u-box u-speaker-groups" aria-label="Speakers"></section>
<script>
/*drag-js*/
let sets = [{ song: 'The cricket', rooms: [['Kitchen', 40], ['Garden', 65]] }, { song: 'Songs for homework', rooms: [['Bedroom', 25]] }, { song: 'Nothing playing', rooms: [['Bathroom', 30]] }];
const root = document.querySelector('.u-speaker-groups'), move = (name, to) => { const from = sets.find(s => s.rooms.some(r => r[0] === name)), room = from.rooms.find(r => r[0] === name); if (from === to) return; from.rooms = from.rooms.filter(r => r !== room); to ? to.rooms.push(room) : sets.push({ song: from.song, rooms: [room] }); sets = sets.filter(s => s.rooms.length); show(); };
const show = () => {
  root.innerHTML = sets.map((s, i) => `<div class="set" data-i="${i}"><h3>${s.song}</h3>${s.rooms.map(([name, loud]) => `<div class="room"><b data-room="${name}">${name}</b><div class="u-range" style="--at: ${loud / 100}"><input type="range" value="${loud}" aria-label="${name} volume"></div><button type="button" class="u-btn" data-name="${name}">${s.rooms.length > 1 ? 'Leave' : 'Join'}</button></div>`).join('')}</div>`).join('');
  for (const b of root.querySelectorAll('[data-room]')) { const row = b.parentNode, under = event => document.elementsFromPoint(event.clientX, event.clientY).find(el => el.matches?.('.set')); drag(b, (event, down) => { row.classList.add('lift'); row.style.translate = `${event.clientX - down.clientX}px ${event.clientY - down.clientY}px`; const over = under(event); for (const s of root.children) s.classList.toggle('over', s === over && !s.contains(b)); }, null, event => { const over = under(event); row.style.translate = ''; row.classList.remove('lift'); for (const s of root.children) s.classList.remove('over'); if (over && !over.contains(b)) move(b.dataset.room, sets[over.dataset.i]); }); }
};
root.addEventListener('input', event => { event.target.parentNode.style.setProperty('--at', event.target.value / 100); sets.flatMap(s => s.rooms).find(r => `${r[0]} volume` === event.target.ariaLabel)[1] = +event.target.value; });
root.addEventListener('click', event => { const { name } = event.target.dataset; if (!name) return; const mine = sets.find(s => s.rooms.some(r => r[0] === name)); move(name, mine.rooms.length > 1 ? undefined : sets.find(s => s !== mine)); root.querySelector(`[data-name="${name}"]`)?.focus(); }); show();
</script>
```

## Meter reading
Copy five numbers off the meter in the cupboard.
> Build the meter reading form for a gas company.
- The boxes look like the meter: black, with the red ones you leave out.
- Rolling a digit up or down works with a thumb, the keys or by typing.
- It compares with last time and says if something looks wrong.
- A sensible number just goes through.
Avoid: a single text box, "Invalid reading", asking for the serial number first.
Done: nobody sends in the red numbers.
Also: gas meter, electricity meter, counter, odometer
Stage: 440
```html
<style>
/*kit*/
/*btn*/
.u-meter .dials { display: flex; gap: 4px; margin: 14px 0; padding: 14px 12px; background: #17191c; border-radius: var(--u-r-panel); } .u-meter .dials div { flex: 1; } .u-meter .dials button { display: block; width: 100%; height: 34px; padding: 0; background: none; border: 0; cursor: pointer; } .u-meter .dials button svg { width: 18px; margin: auto; fill: #fff; } .u-meter .dials button:focus-visible { outline-color: #f8b62b; } .u-meter .dials input { width: 100%; height: 62px; padding: 0; font: 800 2.25rem/1 var(--u-font); text-align: center; color: #fff; background: #54595f; border: 0; border-radius: 4px; } .u-meter .dials b { display: grid; place-items: center; height: 62px; margin-top: 34px; font-size: 2.25rem; color: #fff; background: #b0300c; border-radius: 4px; }
.u-meter p { min-height: 2.8em; } .u-meter .u-btn { width: 100%; margin-top: 12px; }
</style>
<form class="u-box u-meter"><h3>What does the meter say?</h3><div class="dials"></div><p role="status"></p><button class="u-btn main">Send the reading</button></form>
<script>
const meter = document.querySelector('.u-meter'), dials = meter.querySelector('.dials'), last = 41872, start = [4, 1, 9, 6, 3], arrow = d => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`;
dials.innerHTML = start.map((n, i) => `<div><button type="button" data-by="1" tabindex="-1" aria-label="Digit ${i + 1} up">${arrow('M10 5l8 10H2z')}</button><input inputmode="numeric" maxlength="1" value="${n}" aria-label="Digit ${i + 1} of 5"><button type="button" data-by="-1" tabindex="-1" aria-label="Digit ${i + 1} down">${arrow('M10 15 2 5h16z')}</button></div>`).join('') + '<div aria-hidden="true"><b>7</b></div>';
const fields = [...dials.querySelectorAll('input')];
const show = () => { const used = +fields.map(f => f.value || 0).join('') - last; meter.querySelector('p').textContent = used < 0 ? 'That’s lower than last time, 41872. Check the first two numbers.' : used > 900 ? `That’s ${used} units in three months. It’s usually about 100. Is a number wrong?` : `${used} units since October, about £${(used * 1.1).toFixed(0)}. Leave the red number out.`; };
const roll = (f, by) => { f.value = (+f.value + by + 10) % 10; show(); };
dials.addEventListener('click', event => { const b = event.target.closest('button'); if (b) roll(b.parentNode.querySelector('input'), +b.dataset.by); });
dials.addEventListener('keydown', event => { const by = { ArrowUp: 1, ArrowDown: -1 }[event.key]; if (by) { event.preventDefault(); roll(event.target, by); } });
dials.addEventListener('focusin', event => event.target.select?.()); dials.addEventListener('input', event => { event.target.value = event.target.value.replace(/\D/g, ''); if (event.target.value) fields[fields.indexOf(event.target) + 1]?.focus(); show(); }); meter.addEventListener('submit', event => event.preventDefault()); show();
</script>
```

## Bin day
Which bins, which night.
> Build the bin calendar for a council's website.
- The bins to put out are drawn in their real colours.
- It says tonight, tomorrow or a day of the week, never a date on its own.
- The week after is one press away.
- A bank holiday says how the day has moved.
Avoid: a PDF, "Week A" and "Week B", an address search every time.
Done: it's the green one, and you didn't look out of the window to copy next door.
Also: refuse collection, recycling, waste, council
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-bins h3 { font-size: 2.5rem; } .u-bins .out { display: flex; gap: 14px; height: 200px; margin: 18px 0 8px; border-bottom: 3px solid; } .u-bins svg { width: 112px; height: 197px; } .u-bins .lid { transform-origin: 14px 50px; transition: rotate .3s; } .u-bins .out:hover .lid { rotate: -14deg; } .u-bins p { min-height: 2.8em; margin-bottom: 10px; } .u-bins .acts { display: flex; gap: 8px; }
</style>
<section class="u-box u-bins"><h3 role="status"></h3><div class="out"></div><p></p><div class="acts"><button type="button" class="u-btn">This week</button><button type="button" class="u-btn">Next week</button></div></section>
<script>
const weeks = [['Tonight', [['#16794a', 'Garden'], ['#2f55e0', 'Paper']], 'Garden waste and paper. Lids shut, handles towards the road.'], ['Wednesday night', [['#4a4e55', 'Rubbish'], ['#f8b62b', 'Food']], 'A day later than usual, because Monday is a bank holiday.']], bins = document.querySelector('.u-bins'), buttons = [...bins.querySelectorAll('button')];
const show = n => { const [when, out, note] = weeks[n]; bins.querySelector('h3').textContent = when; bins.querySelector('p').textContent = note; bins.querySelector('.out').innerHTML = out.map(([k, name]) => `<svg viewBox="0 0 112 197" role="img" aria-label="${name} bin"><g stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="${k}" d="M16 56h80l-9 130H25z"/><circle cx="84" cy="184" r="12" fill="#17191c"/><path class="lid" fill="${k}" d="M8 56q0-16 16-16h64q18 0 18 16z"/></g><path fill="#fff" d="M30 96h52v30H30z"/><text x="56" y="116" text-anchor="middle" style="font: 700 14px var(--u-font)">${name}</text></svg>`).join(''); buttons.forEach((b, i) => { b.ariaPressed = i === n; }); };
buttons.forEach((b, i) => b.addEventListener('click', () => show(i))); show(0);
</script>
```

## Plant care
Who's thirsty.
> Build the windowsill page of a houseplant app.
- Each plant droops as its water runs out, so the one that needs you is obvious.
- Pressing it waters it, and it stands back up.
- The list is in order of need, not of when you bought them.
- One line about each: how much, and how you'd know you've overdone it.
Avoid: a watering-can badge, reminders for all of them on the same day, Latin names first.
Done: the fern lives.
Also: watering, houseplants, garden reminder
Stage: half 440
```html
<style>
/*kit*/
.u-plants { --w: 33rem; } .u-plants .sill { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; border-bottom: 6px solid #17191c; } .u-plants button { padding: 0; background: none; border: 0; cursor: pointer; } .u-plants svg { overflow: visible; } .u-plants .leaf { transition: rotate .7s, fill .7s; transform-origin: 60px 104px; } .u-plants [role=status] { min-height: 4.4em; padding-top: 12px; } .u-plants [role=status] b { font-size: 1.25rem; letter-spacing: -.02em; }
</style>
<section class="u-box u-plants"><h3></h3><div class="sill"></div><p role="status"></p></section>
<script>
const plants = [['Boston fern', .12, 'A cupful', 'It drops crisp little leaves on the carpet.'], ['Peace lily', .3, 'Half a cup', 'It sulks when dry and gets over it in an hour.'], ['Snake plant', .7, 'A splash', 'Soft at the bottom means you’ve overdone it.'], ['Aloe', .9, 'Nothing at all', 'Leave it until next month.']], root = document.querySelector('.u-plants'), sill = root.querySelector('.sill'), pots = ['#f2542d', '#fff', '#2f55e0', '#f78fb3'];
sill.innerHTML = plants.map(([name], i) => `<button type="button" aria-label="Water the ${name.toLowerCase()}"><svg viewBox="0 0 120 170"><g stroke="#17191c" stroke-width="3" stroke-linejoin="round">${[-54, -28, 0, 28, 54].map(a => `<path class="leaf" data-a="${a}" d="M60 106C${i > 1 ? '50 80 52 40 60 14 68 40 70 80 60 106' : '30 84 36 34 60 16 84 34 90 84 60 106'}z"/>`).join('')}<path fill="${pots[i]}" d="M30 106h60l-8 58H38z"/></g></svg></button>`).join('');
const show = n => {
  plants.forEach(([, wet], i) => { for (const leaf of sill.children[i].querySelectorAll('.leaf')) { leaf.style.rotate = `${leaf.dataset.a * (i > 1 ? .55 : .8) * (1 + (1 - wet) * .95)}deg`; leaf.style.fill = wet < .25 ? '#c8b04b' : wet < .5 ? '#8fb04b' : '#16794a'; } });
  const dry = plants.filter(p => p[1] < .5).length, [name, , much, tell] = plants[n]; root.querySelector('h3').textContent = dry ? `${['', 'One of them is', 'Two of them are'][dry]} thirsty` : 'All happy until Sunday'; root.querySelector('p').innerHTML = `<b>${name}</b><br>${much}. ${tell}`;
};
sill.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const i = [...sill.children].indexOf(b); if (i < 3) plants[i][1] = 1; show(i); }); show(0);
</script>
```

## Chores rota
Whose turn it is, and it's fair.
> Build the chores wheel for four people sharing a flat.
- The wheel turns one place each week, so nobody is stuck with the bathroom.
- This week's pairs are written out beside it.
- You can look ahead to next week, or swap two people.
- Finished jobs are ticked by the person who did them.
Avoid: points, reminders sent to everybody, "gamification".
Done: the argument about the bins stops.
Also: chore chart, housework, cleaning rota
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-chores { --w: 33rem; } .u-chores > div { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; } .u-chores svg { flex: 0 0 260px; width: 260px; margin: 0 auto; } .u-chores .names { transform-origin: 130px 130px; transition: rotate .6s cubic-bezier(.3, 1.4, .5, 1); } .u-chores text { font: 750 16px var(--u-font); text-anchor: middle; dominant-baseline: central; } .u-chores .side { flex: 1 1 12rem; } .u-chores ul { margin: 8px 0 14px; } .u-chores .u-rows > li { padding: 7px 0; } .u-chores .acts { display: flex; gap: 8px; }
</style>
<section class="u-box u-chores"><div><svg viewBox="0 0 260 260" aria-hidden="true"></svg><div class="side"><h3 role="status"></h3><ul class="u-rows"></ul><div class="acts"><button type="button" class="u-btn" data-by="-1">Back</button><button type="button" class="u-btn" data-by="1">Next week</button></div></div></div></section>
<script>
const people = ['Ife', 'Marta', 'Joel', 'Sam'], jobs = ['Bins', 'Kitchen', 'Bathroom', 'Hoover'], inks = ['#f2542d', '#8ecbf5', '#c8dc4b', '#f78fb3'], root = document.querySelector('.u-chores'); let week = 0;
const slice = (i, r, k, n) => { const a = (i - .5) * Math.PI / 2 - Math.PI / 2, b = a + Math.PI / 2, m = (a + b) / 2; return `<path fill="${k}" stroke="#17191c" stroke-width="3" d="M130 130L${130 + Math.cos(a) * r} ${130 + Math.sin(a) * r}A${r} ${r} 0 0 1 ${130 + Math.cos(b) * r} ${130 + Math.sin(b) * r}z"/><text transform="translate(${130 + Math.cos(m) * r * n} ${130 + Math.sin(m) * r * n})"><tspan>${''}</tspan></text>`; };
root.querySelector('svg').innerHTML = jobs.map((job, i) => { const a = i * Math.PI / 2 - Math.PI / 2; return slice(i, 126, '#fff', .8) + `<text x="${130 + Math.cos(a) * 100}" y="${130 + Math.sin(a) * 100}" ${i % 2 ? `transform="rotate(${i === 1 ? 90 : -90} ${130 + Math.cos(a) * 100} 130)"` : ''}>${job}</text>`; }).join('') + `<g class="names">${people.map((p, i) => { const a = i * Math.PI / 2 - Math.PI / 2, x = 130 + Math.cos(a) * 48, y = 130 + Math.sin(a) * 48; return slice(i, 74, inks[i], .6) + `<text x="${x}" y="${y}" transform="rotate(${[0, 90, 180, -90][i]} ${x} ${y})">${p}</text>`; }).join('')}</g>`;
const show = () => { root.querySelector('.names').style.rotate = `${week * 90}deg`; root.querySelector('h3').textContent = week ? week > 0 ? week > 1 ? `In ${week} weeks` : 'Next week' : 'Before now' : 'This week'; root.querySelector('ul').innerHTML = jobs.map((job, i) => `<li>${job}<b>${people[((i - week) % 4 + 4) % 4]}</b></li>`).join(''); };
root.addEventListener('click', event => { const { by } = event.target.dataset; if (by) { week += +by; show(); } }); show();
</script>
```

## Fuse box
Which switch turns off what.
> Build the fuse box page for a hall that gets rented out.
- The switches are drawn in the order they're in on the wall.
- Each one lists what it feeds, in words a stranger would use.
- The one that's tripped hangs down and says what usually causes it.
- Trying it again takes one press, and it can trip again.
Avoid: "Circuit 4, 32A", a photo of the real thing with the labels rubbed off, red for all of it.
Done: the band gets its lights back without ringing the caretaker.
Also: consumer unit, circuit breaker, electrics
Stage: half 420
```html
<style>
/*kit*/
.u-fuse { --w: 33rem; } .u-fuse .rail { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; margin: 14px 0; padding: 14px 12px; background: #dfe1e4; border: 2px solid #17191c; border-radius: 8px; } .u-fuse button { position: relative; height: 132px; padding: 0; background: #fff; border: 2px solid #17191c; border-radius: 4px; cursor: pointer; } .u-fuse button::before { content: ""; position: absolute; left: 22%; right: 22%; top: 12px; height: 54px; background: #17191c; border-radius: 4px; transition: translate .12s, background-color .12s; } .u-fuse button[aria-checked="false"]::before { translate: 0 50px; background: #f2542d; } .u-fuse button[aria-current="true"] { box-shadow: 0 0 0 4px #17191c; } .u-fuse [role=status] { min-height: 4.6em; }
</style>
<section class="u-box u-fuse"><h3></h3><div class="rail"></div><p role="status"></p></section>
<script>
const feeds = [['Main hall lights', 1], ['Stage sockets', 0, 'Usually too many amps on one lead. Unplug one, then try again.'], ['Kitchen and the urn', 1], ['Toilets and corridor', 1], ['Heating pump', 1], ['Car park lights', 1]], root = document.querySelector('.u-fuse'), rail = root.querySelector('.rail'); let tries = 0;
rail.innerHTML = feeds.map(([name]) => `<button type="button" role="switch" aria-label="${name}"></button>`).join('');
const show = n => { [...rail.children].forEach((b, i) => { b.ariaChecked = Boolean(feeds[i][1]); b.ariaCurrent = i === n; }); const down = feeds.filter(f => !f[1]).length, [name, on, why] = feeds[n]; root.querySelector('h3').textContent = down ? `${down > 1 ? `${down} switches are` : 'One switch is'} down` : 'All of them are on'; root.querySelector('p').innerHTML = `<b>${name}</b><br>${on ? 'On. Push it down to work on something safely.' : why ?? 'Off, because you turned it off.'}`; };
rail.addEventListener('click', event => { const i = [...rail.children].indexOf(event.target); if (i < 0) return; feeds[i][1] = !feeds[i][1]; show(i); if (i === 1 && feeds[1][1] && !tries++) setTimeout(() => { feeds[1][1] = 0; show(1); }, 700); }); show(1);
</script>
```

## Paint calculator
How many tins, for that wall.
> Build the paint calculator for a hardware shop.
- You drag the wall to size, and it fills with the colour you picked.
- Doors and windows come off the total when you tap to add one.
- The answer is in tins you can buy, not litres.
- It says how much will be left over, for the scuffs.
Avoid: a form with eight fields, square metres on their own, forgetting the second coat.
Done: nobody goes back for one more tin.
Also: area calculator, coverage, decorating, tile calculator
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-paint { --w: 33rem; } .u-paint svg { height: 190px; margin-bottom: 10px; } .u-paint svg text { font: 650 15px var(--u-font); } .u-paint .two { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 20px; } .u-paint label { display: flex; justify-content: space-between; font-weight: 650; } .u-paint .acts { display: flex; flex-wrap: wrap; gap: 8px; margin: 2px 0 14px; }
</style>
<section class="u-box u-paint"><svg viewBox="0 0 520 190" aria-hidden="true"></svg><div class="two"><div><label for="across">Across<output></output></label><div class="u-range"><input type="range" id="across" min="10" max="80" value="46"></div></div><div><label for="up">Up<output></output></label><div class="u-range"><input type="range" id="up" min="20" max="36" value="25"></div></div></div><div class="acts"><button type="button" class="u-btn">Add a door</button><button type="button" class="u-btn">Add a window</button><button type="button" class="u-btn">Start again</button></div><h3 role="status"></h3><p></p></section>
<script>
const paint = document.querySelector('.u-paint'), [across, up] = paint.querySelectorAll('input'); let holes = ['door'];
const show = () => {
  const w = across.value / 10, h = up.value / 10, k = 62, left = 260 - w * k / 2 * .98, full = w * h, gaps = holes.reduce((sum, t) => sum + (t === 'door' ? 1.6 : 1.2), 0), need = Math.max(.1, full - gaps) * 2 / 12, tins = Math.max(1, Math.ceil(need / 2.5)), over = tins * 2.5 - need;
  paint.querySelector('svg').innerHTML = `<rect x="${left}" y="${186 - h * 50}" width="${w * k * .98}" height="${h * 50}" fill="#16794a" stroke="#17191c" stroke-width="4"/>${holes.map((t, i) => { const x = left + 22 + i * 74; return x + 50 > left + w * k * .98 ? '' : t === 'door' ? `<path fill="#fff" stroke="#17191c" stroke-width="3" d="M${x} 186V86h46v100z"/><circle cx="${x + 37}" cy="138" r="3.5"/>` : `<path fill="#8ecbf5" stroke="#17191c" stroke-width="3" d="M${x} 92h54v46h-54zM${x + 27} 92v46M${x} 115h54"/>`; }).join('')}`;
  paint.querySelector('h3').textContent = `${tins} ${tins > 1 ? 'tins' : 'tin'} of 2.5 litres, for two coats`; paint.querySelector('p').textContent = over > .4 ? `You’ll have ${over.toFixed(1)} litres left for the scuffs.` : 'It’s close. Don’t leave the lid off.';
  for (const s of [across, up]) { s.parentNode.style.setProperty('--at', (s.value - s.min) / (s.max - s.min)); s.parentNode.previousElementSibling.querySelector('output').textContent = `${(s.value / 10).toFixed(1)} m`; }
};
paint.addEventListener('input', show); paint.addEventListener('click', event => { const what = event.target.textContent; if (!event.target.matches('button')) return; what === 'Start again' ? holes = [] : holes.length < 5 && holes.push(what.includes('door') ? 'door' : 'window'); show(); }); show();
</script>
```

## Camera footage
Ten hours of nothing, and a fox.
> Build the night's recording for the camera over somebody's back gate.
- The whole night is one strip, and only the bits where something happened are filled in.
- One press takes you to the next thing. Nobody watches eight hours of fence.
- It says what it saw and how sure it is, in words.
- People are tall blocks and animals are low ones, and you can hide either.
Avoid: a list of 140 clips called "Motion", red alerts for moths, a picture with no time on it.
Done: it was the fox. It's always the fox.
Also: CCTV, security camera, motion events, video timeline, playback, recording
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-night { --w: 33rem; } .u-night .view { position: relative; } .u-night .view svg { border: 2px solid #17191c; border-radius: 12px 12px 0 0; } .u-night .view b { position: absolute; left: 12px; top: 12px; padding: 3px 11px 4px; font-size: 1.125rem; font-weight: 750; color: #fff; background: #17191c; border-radius: 6px; } .u-night .strip { position: relative; height: 60px; background: #fff; border: solid #17191c; border-width: 0 2px 2px; border-radius: 0 0 12px 12px; cursor: ew-resize; touch-action: pan-y; } .u-night .strip:focus-visible { outline: 3px solid #2f55e0; outline-offset: 3px; } .u-night .strip i { position: absolute; bottom: 0; width: 12px; height: 26px; margin-left: -6px; background: #f8b62b; border: 2px solid #17191c; border-bottom: 0; border-radius: 6px 6px 0 0; } .u-night .strip i.person { height: 46px; background: #2f55e0; border-radius: 2px 2px 0 0; } .u-night .strip b { position: absolute; top: -8px; bottom: -8px; width: 6px; margin-left: -3px; background: #b0300c; border: 1px solid #fff; border-radius: 3px; } .u-night .hours { display: flex; justify-content: space-between; margin: 10px 0 12px; } .u-night .hours span { width: 0; white-space: nowrap; } .u-night .hours span:not(:first-child) { display: flex; justify-content: center; } .u-night .hours span:last-child { justify-content: flex-end; } .u-night > p:not(.hours) { margin-top: 3px; } .u-night .acts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
</style>
<section class="u-box u-night"><div class="view"><svg viewBox="0 0 480 236" role="img"></svg><b aria-hidden="true"></b></div><div class="strip" tabindex="0" role="slider" aria-label="Time" aria-valuemin="0" aria-valuemax="600"></div><p class="hours" aria-hidden="true"><span>8pm</span><span>10pm</span><span>12</span><span>2am</span><span>4am</span><span>6am</span></p><h3 role="status"></h3><p></p><div class="acts"><button type="button" class="u-btn" data-by="-1">Before that</button><button type="button" class="u-btn" data-by="1">Next thing</button><button type="button" class="u-btn" style="margin-left: auto" data-kind="person" aria-pressed="true">People</button><button type="button" class="u-btn" data-kind="animal" aria-pressed="true">Animals</button></div></section>
<script>
/*drag-js*/
const body = (x, coat, hat) => `<path fill="#17191c" d="M${x - 15} 212v-34h12v34zm18 0v-34h12v34z"/><path fill="${coat}" d="M${x - 22} 184q-4-66 22-68 26 2 22 68z"/><circle cx="${x}" cy="98" r="17" fill="#e3ad82"/><path fill="${hat}" d="M${x - 18} 94q0-19 18-19t18 19l6 3h-42z"/>`, fox = '<path fill="#f2542d" d="M154 206l4-24q-40 10-50-10 24 4 46-10 30-14 66-6l6-20 14 10q14-1 20 14l22 12-18 10-20 2 2 32h-10l-6-26-44 2-14 24z"/><path fill="#fff" d="M108 172q14 3 24-3-1 13-3 17-16-3-21-14zM258 168l24 4-18 10-12-2z"/><circle cx="248" cy="162" r="3" fill="#17191c"/>';
const seen = [[74, 'person', 'Sam, with the recycling', 'It knows Sam. Two minutes, by the bins.', body(196, '#f8b62b', '#7b1832') + '<path fill="#2f55e0" d="M168 146h56l-5 30h-46z"/><path fill="#fff" d="M176 130h10v18h-10zm18-8h12v26h-12z"/>'], [168, 'animal', 'Next door’s cat', 'Quite sure. It sat on the fence for eleven minutes.', '<path fill="#8f9197" d="M200 106q-4-34 16-42l-2-15 9 7h10l9-7-1 16q10 20 2 41 16 6 14-16 0-8 7-6 8 24-14 30z"/><path stroke="#8f9197" stroke-width="7" stroke-linecap="round" d="M206 106v24"/><circle cx="222" cy="68" r="2.5"/><circle cx="234" cy="68" r="2.5"/>'], [251, 'animal', 'Probably a moth', 'It’s very close and very fluffy.', '<path fill="#e6dabb" d="M240 118q-70-74-118-30 6 56 92 46-40 26-18 56 40-6 46-52 6 46 46 52 22-30-18-56 86 10 92-46-48-44-122 30z"/><path fill="#7a5a2e" d="M232 92h18l4 60-13 26-13-26z"/><path fill="none" stroke="#7a5a2e" stroke-width="4" d="M236 92q-6-26-28-30M246 92q6-26 28-30"/>'], [432, 'animal', 'A fox, almost certainly', 'Forty seconds, by the bins.', fox], [439, 'animal', 'The fox again, with a chicken bag', 'Same fox. It’s left the lid off.', `<g transform="matrix(-1 0 0 1 400 0)">${fox}<path fill="#fff" d="M276 170l20-6 6 26-22 6z"/><path fill="#b0300c" d="m282 176 12-3 2 9-12 3z"/></g>`], [548, 'person', 'Somebody with a crate', 'It thinks it’s the milk. A minute and a half.', body(150, '#fff', '#2f55e0') + '<path fill="#8ecbf5" d="M120 156h60v28h-60z"/><path fill="#fff" d="M126 138h9v20h-9zm14 0h9v20h-9zm14 0h9v20h-9zm14 0h9v20h-9z"/>']];
const root = document.querySelector('.u-night'), view = root.querySelector('svg'), strip = root.querySelector('.strip'), hide = new Set(); let now = 432;
const clock = t => { const m = 1200 + t, h = Math.floor(m / 60) % 24; return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; }, on = () => seen.filter(s => !hide.has(s[1])), long = m => m < 60 ? `${m} minutes` : `about ${Math.round(m / 60)} ${Math.round(m / 60) === 1 ? 'hour' : 'hours'}`;
const show = () => { const hit = on().find(s => Math.abs(s[0] - now) < 4), next = on().find(s => s[0] > now), light = now < 90 ? 0 : now > 510 ? 2 : 1, [sky, wall, grass, far] = [['#40548c', '#6a5a74', '#3d5a52', '#2c3b66'], ['#17204a', '#3c3d63', '#203a3d', '#111838'], ['#8093c4', '#8d7680', '#527264', '#566aa0']][light];
  view.innerHTML = `<path fill="${sky}" d="M0 0h480v236H0z"/>${light === 1 ? '<circle cx="410" cy="40" r="17" fill="#fff3c4"/>' : ''}<path fill="${far}" d="M0 100l60-40 50 36 80-52 74 50 60-26 70 34 86-20v60H0z"/><g fill="${wall}" stroke="#0b1026" stroke-width="2">${Array.from({ length: 15 }, (_, i) => i === 5 ? '' : `<path d="M${i * 34 - 10} 196v-82l15-12 15 12v82z"/>`).join('')}</g><path fill="${wall}" stroke="#0b1026" stroke-width="3" d="M160 196V96h34v100z"/><path fill="${grass}" d="M0 188h480v48H0z"/><g stroke="#0b1026" stroke-width="3" stroke-linejoin="round"><path fill="#16794a" d="M344 208l-6-78h50l-6 78z"/><path fill="#125f3a" d="M332 118h62v13h-62z"/><path fill="#54595f" d="M404 208l-6-78h50l-6 78z"/><path fill="#3c4045" d="${now > 439 && now < 548 ? 'M386 206l50-14 4 13-50 13z' : 'M392 118h62v13h-62z'}"/></g>${hit ? `<g stroke-linejoin="round">${hit[4]}</g>` : ''}`; root.querySelector('.view b').textContent = clock(now);
  view.ariaLabel = hit ? hit[2] : 'An empty back garden'; strip.innerHTML = on().map(s => `<i class="${s[1]}" style="left: ${s[0] / 6}%"></i>`).join('') + `<b style="left: ${now / 6}%"></b>`; strip.ariaValueNow = now; strip.setAttribute('aria-valuetext', `${clock(now)}, ${hit ? hit[2] : 'nothing'}`); root.querySelector('h3').textContent = hit ? hit[2] : 'Nothing'; root.querySelector('p:not(.hours)').textContent = hit ? hit[3] : next ? `The next thing’s in ${long(next[0] - now)}.` : 'And that’s it for the night.'; };
const go = t => { now = Math.max(0, Math.min(600, Math.round(t))); show(); }, jump = by => { const list = on(), to = by > 0 ? list.find(s => s[0] > now) : list.findLast(s => s[0] < now); if (to) go(to[0]); }, aim = event => { const b = strip.getBoundingClientRect(); go((event.clientX - b.x) / b.width * 600); };
drag(strip, aim, aim); strip.addEventListener('keydown', event => { const by = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[event.key]; if (by) { event.preventDefault(); go(now + by); } });
root.querySelector('.acts').addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.dataset.by) jump(+b.dataset.by); else { const { kind } = b.dataset; hide.has(kind) ? hide.delete(kind) : hide.add(kind); b.ariaPressed = !hide.has(kind); show(); } }); show();
</script>
```

## Veg patch
What goes where, and what won't get on.
> Build the raised-bed planner for people with one by the back door.
- The bed's in squares a foot across. Pick a vegetable, then press a square.
- It draws as many as really fit: sixteen carrots, or one cabbage.
- Neighbours that sulk are marked on the edge between them, and it says why.
- It adds up what you'll have, so you know what to buy.
Avoid: a farm, a satellite photo, Latin names, one tomato icon for everything.
Done: there's something to eat in July.
Also: garden planner, raised bed, allotment, square foot gardening, companion planting
Stage: half 660
```html
<style>
/*kit*/
/*btn*/
.u-veg { --w: 34rem; } .u-veg h3 + p { min-height: 2.8em; margin-top: 4px; } .u-veg .bed { position: relative; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); margin: 14px 0; background: #6b4423; border: 9px solid #c99a66; outline: 2px solid #17191c; border-radius: 4px; } .u-veg .bed button { position: relative; aspect-ratio: 1; padding: 0; background: none; border: 1px dashed #c99a66; cursor: pointer; } .u-veg .bed button:hover { background: #855a33; } .u-veg .bed button:focus-visible { z-index: 2; outline: 4px solid #8ecbf5; outline-offset: -3px; } .u-veg .bed button svg { position: absolute; inset: 0; height: 100%; } .u-veg .bed .sulk { position: absolute; z-index: 1; width: 26px; height: 26px; padding: 4px; background: #b0300c; border: 2px solid #17191c; border-radius: 7px; rotate: 45deg; translate: -50% -50%; pointer-events: none; } .u-veg .pick { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; } .u-veg .pick button { padding: 5px 0 7px; font: 650 .9375rem/1.1 var(--u-font); letter-spacing: -.03em; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-veg .pick button[aria-pressed="true"] { background: #17191c; color: #fff; } .u-veg .pick button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-veg .pick svg { width: 40px; margin: 0 auto 2px; } .u-veg > .u-btn { margin-top: 12px; } @media (max-width: 30rem) { .u-veg .pick { grid-template-columns: repeat(3, 1fr); } .u-veg h3 { min-height: 2.16em; } }
</style>
<section class="u-box u-veg"><h3 role="status"></h3><p></p><div class="bed" role="group" aria-label="The bed, three rows of six"></div><div class="pick" role="group" aria-label="Vegetables"></div><button type="button" class="u-btn">Dig it all up</button></section>
<script>
const veg = { carrot: ['Carrots', 'carrot', 16, '<path fill="#f2842d" d="M12 16q8-5 16 0l-8 23z"/><path fill="none" stroke="#7fc04c" stroke-width="3" d="M20 14V3M20 14 12 5M20 14l8-9"/>'], onion: ['Onions', 'onion', 9, '<path fill="#f0d9e2" d="M20 14q14 3 13 13-2 11-13 11T7 27q-1-10 13-13z"/><path fill="none" stroke="#7b1832" stroke-width="1.5" d="M20 15q-8 10 0 22M20 15q8 10 0 22"/><path fill="none" stroke="#7fc04c" stroke-width="3" d="M20 14V2M20 14l-6-9"/>'], bean: ['Beans', 'bean', 9, '<path stroke="#e6c08a" stroke-width="2.5" d="M20 39V3"/><path fill="#7fc04c" d="M20 12Q8 10 8 2q12 0 12 10zM20 20q12-2 12-10-12 0-12 10z"/><path fill="none" stroke="#b9e07f" stroke-width="4" d="M24 23q7 4 5 13M16 20q-7 4-5 13"/>'], lettuce: ['Lettuces', 'lettuce', 4, '<path fill="#7fc04c" d="M20 3q6-3 9 4 8 0 7 8 5 6-1 11-1 9-9 8-6 6-12 0-8 1-9-8-6-5-1-11-1-8 7-8 3-7 9-4z"/><path fill="#c8e88f" d="M20 12q8 1 7 8 0 8-7 8t-7-8q-1-7 7-8z"/>'], cabbage: ['Cabbages', 'cabbage', 1, '<path fill="#2f8f63" d="M20 2q9-1 11 6 8 2 6 10 4 9-4 13-3 8-13 7-10 1-13-7-8-4-4-13-2-8 6-10 2-7 11-6z"/><path fill="#8fcf9b" d="M20 9q11 1 10 11 0 10-10 10T10 20Q9 10 20 9z"/><path fill="none" stroke="#17191c" stroke-width="1" d="M20 30V12M20 24l-7-7M20 22l7-7"/>'], tomato: ['Tomatoes', 'tomato plant', 1, '<path fill="#2f7d32" d="M20 2q8 2 7 8 9 1 8 9 3 8-6 10 0 9-9 9t-9-9q-9-2-6-10-1-8 8-9-1-6 7-8z"/><g fill="#e8402a" stroke="#17191c" stroke-width="1"><circle cx="14" cy="14" r="5"/><circle cx="27" cy="19" r="5.5"/><circle cx="17" cy="28" r="5.5"/></g>'] };
const sulks = { 'bean onion': 'Beans and onions don’t get on, says everybody’s nan', 'cabbage tomato': 'Cabbages and tomatoes both want all the food' }, helps = { 'carrot onion': 'The onions should keep the carrot fly off', 'bean lettuce': 'The beans will keep the sun off the lettuces' }, root = document.querySelector('.u-veg'), bed = root.querySelector('.bed'), pick = root.querySelector('.pick'); let plot = ['carrot', 'onion', 'bean', '', 'lettuce', 'lettuce', 'carrot', '', 'bean', '', '', '', 'cabbage', '', '', '', 'tomato', ''], hand = 'cabbage';
const art = (k, n) => { const side = Math.sqrt(n), size = 40; return `<svg viewBox="0 0 ${side * size} ${side * size}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${Array.from({ length: n }, (_, i) => `<g transform="translate(${i % side * size} ${Math.floor(i / side) * size})">${veg[k][3]}</g>`).join('')}</svg>`; }, key = (a, b) => [a, b].sort().join(' ');
const show = focus => { const edges = plot.flatMap((k, i) => [[i + 1, i % 6 < 5, (i % 6 + 1) / 6, (Math.floor(i / 6) + .5) / 3], [i + 6, i < 12, (i % 6 + .5) / 6, (Math.floor(i / 6) + 1) / 3]].filter(([, fits]) => fits).map(([j, , x, y]) => ({ pair: key(k, plot[j]), x, y }))), bad = edges.filter(e => sulks[e.pair]), good = edges.find(e => helps[e.pair]), sum = Object.entries(veg).map(([k, [many, one, each]]) => { const n = plot.filter(p => p === k).length * each; return n && (n === 1 ? `a ${one}` : `${n} ${k === 'tomato' ? 'tomato plants' : many.toLowerCase()}`); }).filter(Boolean);
  bed.innerHTML = plot.map((k, i) => `<button type="button" data-i="${i}" aria-label="Row ${Math.floor(i / 6) + 1}, square ${i % 6 + 1}: ${k ? veg[k][0].toLowerCase() : 'empty'}">${k ? art(k, veg[k][2]) : ''}</button>`).join('') + bad.map(e => `<svg class="sulk" viewBox="0 0 20 20" style="left: ${e.x * 100}%; top: ${e.y * 100}%" aria-hidden="true"><path stroke="#fff" stroke-width="4" stroke-linecap="round" d="M3 10h14M10 3v14"/></svg>`).join('');
  const line = sum.length > 1 ? `${sum.slice(0, -1).join(', ')} and ${sum.at(-1)}` : sum[0]; root.querySelector('h3').textContent = bad.length ? sulks[bad[0].pair] : good ? helps[good.pair] : line ? 'Everybody’s getting on' : 'Bare earth'; root.querySelector('h3 + p').textContent = line ? `That’s ${line}.` : 'Pick something, then press a square.'; pick.querySelectorAll('button').forEach(b => { b.ariaPressed = b.dataset.k === hand; }); if (focus !== undefined) bed.querySelector(`[data-i="${focus}"]`).focus({ preventScroll: true }); };
pick.innerHTML = Object.entries(veg).map(([k, [many, , , d]]) => `<button type="button" data-k="${k}"><svg viewBox="0 0 40 40" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${d}</svg>${many}</button>`).join('');
bed.addEventListener('click', event => { const i = event.target.closest('button')?.dataset.i; if (i !== undefined) { plot[i] = plot[i] === hand ? '' : hand; show(i); } }); pick.addEventListener('click', event => { const k = event.target.closest('button')?.dataset.k; if (k) { hand = k; show(); } });
bed.addEventListener('keydown', event => { const by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 6, ArrowUp: -6 }[event.key], i = +event.target.dataset.i + by; if (by && plot[i] !== undefined) { event.preventDefault(); bed.querySelector(`[data-i="${i}"]`).focus(); } }); root.querySelector(':scope > .u-btn').addEventListener('click', () => { plot = plot.map(() => ''); show(); }); show();
</script>
```

## Picture hanging
Where the nail goes, so there's only one hole.
> Build the page for a framing shop's customers, standing at home with a hammer.
- It's your wall, with the pictures on it, and a red dot for every nail.
- Say how many, how big, and how far down the wire sits. The nails move and the measurements follow.
- The middle of each picture ends up at eye level, which galleries take as 145 cm.
- The answer's a sentence you can read out to whoever's holding the tape.
Avoid: a table of sums, asking for the wall in inches, a frame with no wire.
Done: it's up, it's level, and nobody's filling in the first hole.
Also: hang a picture, nail height, gallery wall, frame spacing, wall layout, DIY
Stage: half 760
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-nails { --w: 33rem; } .u-nails svg { margin: 14px 0; border: 3px solid #17191c; border-radius: 6px; } .u-nails svg text { font-family: var(--u-font); font-weight: 750; fill: #17191c; } .u-nails .set { display: grid; grid-template-columns: auto auto 1fr; gap: 14px 24px; align-items: end; } .u-nails legend, .u-nails label { display: block; margin-bottom: 6px; font-size: 1rem; line-height: 1.3; font-weight: 600; letter-spacing: 0; } .u-nails fieldset div { display: flex; gap: 6px; } .u-nails fieldset .u-btn { --pad: 13px; } .u-nails .frame { transition: translate .25s; } @media (max-width: 520px) { .u-nails .set { grid-template-columns: 1fr; } }
</style>
<section class="u-box u-nails"><h3 role="status"></h3><svg viewBox="0 0 300 210" role="img"></svg><div class="set"><fieldset><legend>Pictures</legend><div></div></fieldset><fieldset><legend>Size</legend><div></div></fieldset><div><label for="u-nails-drop"></label><div class="u-range"><input id="u-nails-drop" type="range" min="0" max="15" value="6"></div></div></div></section>
<script>
const root = document.querySelector('.u-nails'), svg = root.querySelector('svg'), head = root.querySelector('h3'), [many, big] = root.querySelectorAll('fieldset div'), drop = root.querySelector('input'), label = root.querySelector('label'), sizes = { Small: [30, 40], Medium: [50, 70], Large: [70, 100] }, eye = 145, wall = 300; let count = 1, size = 'Medium';
const art = [['#8ecbf5', '<circle cx="34" cy="20" r="9" fill="#f8b62b"/><path d="M0 44q14-16 28-4t22-6v36H0z" fill="#16794a"/><path d="M0 56q20-12 50 2v12H0z" fill="#c8dc4b"/>'], ['#f78fb3', '<path d="M17 38h16l5 24q0 4-4 4H16q-4 0-4-4z" fill="#2f55e0"/><path d="M25 38V20M20 38l-6-14M30 38l7-12" stroke="#16794a" stroke-width="2.5"/><circle cx="25" cy="16" r="7" fill="#f2542d"/><circle cx="13" cy="21" r="6" fill="#f8b62b"/><circle cx="38" cy="23" r="6" fill="#fff"/>'], ['#fffaf0', '<path d="M8 36q16-18 30 0-14 18-30 0z" fill="#f2542d"/><path d="m36 36 9-9v18z" fill="#f2542d"/><circle cx="16" cy="33" r="2.5" fill="#17191c"/><path d="M4 58q5-5 10 0t10 0 10 0 10 0" fill="none" stroke="#2f55e0" stroke-width="3"/>']], words = ['', 'One nail', 'Two nails', 'Three nails'];
many.innerHTML = [1, 2, 3].map(n => `<button type="button" class="u-btn">${n}</button>`).join(''); big.innerHTML = Object.keys(sizes).map(s => `<button type="button" class="u-btn">${s}</button>`).join('');
const show = () => { const [w, h] = sizes[size], d = +drop.value, gap = count === 2 ? 20 : 15, first = (wall - count * w - (count - 1) * gap) / 2, nails = Array.from({ length: count }, (_, i) => first + i * (w + gap) + w / 2), up = eye + h / 2 - d, y = cm => 210 - cm, k = (svg.clientWidth || 500) / 300, f = 15 / k, r = n => +n.toFixed(1), left = nails[0], at = nails.map(n => r(n));
  head.textContent = `${words[count]}, ${r(up)} cm up. ${count === 1 ? `It’s ${at[0]} cm from the corner` : `They’re ${at.slice(0, -1).join(', ')} and ${at.at(-1)} cm from the corner`}`; svg.ariaLabel = head.textContent; label.textContent = d ? `Wire sits ${d} cm below the top` : 'It hangs from the very top';
  svg.innerHTML = `<path fill="#f8d778" d="M0 0h300v210H0z"/><path fill="#fff" d="M0 199h300v11H0z"/><path d="M0 199h300" stroke="#17191c" stroke-width="1"/><g stroke="#17191c" stroke-width="1.4" stroke-linejoin="round"><path d="M70 204v-9h8v9zM222 204v-9h8v9z" fill="#17191c"/><rect x="78" y="132" width="144" height="44" rx="9" fill="#16794a"/><rect x="60" y="150" width="28" height="48" rx="9" fill="#1c8d57"/><rect x="212" y="150" width="28" height="48" rx="9" fill="#1c8d57"/><rect x="87" y="164" width="63" height="20" rx="5" fill="#1c8d57"/><rect x="150" y="164" width="63" height="20" rx="5" fill="#1c8d57"/><path d="M168 164q-2-16 12-17l2-6 4 5h5l4-5 1 9q3 5-2 9l-2 5z" fill="#17191c"/></g><path d="M0 ${y(eye)}H300" stroke="#17191c" stroke-width=".9" stroke-dasharray="3 3" stroke-opacity=".6"/>
  ${nails.map((n, i) => { const [c, p] = art[i], t = y(eye + h / 2); return `<g><path d="M${n - w * .32} ${t + Math.max(d, .5) + 3}L${n} ${t + d} ${n + w * .32} ${t + Math.max(d, .5) + 3}" fill="none" stroke="#17191c" stroke-width=".8" stroke-opacity=".5"/><rect x="${n - w / 2}" y="${t}" width="${w}" height="${h}" fill="#17191c"/><svg x="${n - w / 2 + 2.5}" y="${t + 2.5}" width="${w - 5}" height="${h - 5}" viewBox="0 0 50 70" preserveAspectRatio="none"><path fill="${c}" d="M0 0h50v70H0z"/>${p}</svg></g>`; }).join('')}
  ${nails.map(n => `<circle cx="${n}" cy="${y(up)}" r="${5.5 / k}" fill="#d1391b" stroke="#fff" stroke-width="${2 / k}"/>`).join('')}<g stroke="#17191c" stroke-width="${2 / k}"><path d="M14 ${y(up)}V199M10 ${y(up)}h8M10 199h8"/></g><path d="M18 ${y(up)}H${left - w / 2}" stroke="#17191c" stroke-width="${1.5 / k}" stroke-dasharray="${5 / k} ${4 / k}"/><text x="${20}" y="${y(up / 2)}" font-size="${f}">${r(up)} cm</text>`; for (const b of many.children) b.ariaPressed = +b.textContent === count; for (const b of big.children) b.ariaPressed = b.textContent === size; drop.parentElement.style.setProperty('--at', d / 15); };
many.addEventListener('click', event => { if (event.target.matches('button')) { count = +event.target.textContent; show(); } }); big.addEventListener('click', event => { if (event.target.matches('button')) { size = event.target.textContent; show(); } }); drop.addEventListener('input', show); new ResizeObserver(() => requestAnimationFrame(show)).observe(svg); show();
</script>
```
