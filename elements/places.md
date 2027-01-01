---
title: Places
order: 26
group: Everyday life
intro: A map is only useful if it answers "where's that from here?" Say it in walking minutes, name the landmarks, and work without the map as well.
ink: lime
cover: route-options 700
---

## Directions
Left at the chip shop.
> Build the walking directions a hospital sends with an appointment.
- It opens with how long it takes and what the walk is like.
- Each turn is hung on something you'll see, not a distance in metres.
- One switch finds a way round without steps.
- It reads just as well printed on paper.
Avoid: "Head north-west", "150 m", a map you have to pinch.
Done: nobody rings reception to ask where the entrance is.
Also: turn by turn, walking route, how to get here
Stage: 540
```html
<style>
/*kit*/
/*switch*/
.u-walk > p { margin: 4px 0 14px; } .u-walk li { display: grid; grid-template-columns: 44px 1fr; align-items: center; gap: 14px; padding: 9px 0; border-top: 1px solid var(--u-line); } .u-walk li svg { padding: 9px; background: #17191c; border-radius: 8px; fill: none; stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; } .u-walk li b { display: block; line-height: 1.2; } .u-walk label { display: flex; justify-content: space-between; align-items: center; padding-top: 12px; font-weight: 650; border-top: 1px solid var(--u-line); }
</style>
<section class="u-box u-walk"><h3></h3><p>From Harbour Road bus stop</p><ol></ol><label>No steps, please<input type="checkbox" class="u-switch" role="switch"></label></section>
<script>
const signs = { ahead: 'M12 21V4M5 11l7-7 7 7', left: 'M18 21v-7q0-5-5-5H5M10 4 5 9l5 5', right: 'M6 21v-7q0-5 5-5h8M14 4l5 5-5 5', there: 'M4 21V9l8-6 8 6v12M9 21v-7h6v7' }, walk = document.querySelector('.u-walk'), flat = walk.querySelector('input');
const show = () => { const steps = [['ahead', 'Walk towards the clock tower', 'Two minutes, past the bakery'], ['left', 'Left at the chip shop', 'It has a big blue fish on it'], ...flat.checked ? [['right', 'Right through the car park', 'It’s a gentle slope all the way']] : [['ahead', 'Up the steps by the church', 'There are 34, with a rail']], ['there', 'You want the green door', 'Not the main entrance. Press the bell']]; walk.querySelector('h3').textContent = flat.checked ? '11 minutes, no steps' : '8 minutes, one hill'; walk.querySelector('ol').innerHTML = steps.map(([sign, what, note]) => `<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${signs[sign]}"/></svg><p><b>${what}</b>${note}</p></li>`).join(''); };
flat.addEventListener('change', show); show();
</script>
```

## Next turn
One arrow, one distance, the lane to be in.
> Build the driving view for a van with a cracked phone holder.
- It's one instruction at a time, readable in the corner of your eye.
- The distance counts down and says "now" when it means now.
- The lanes are drawn, and yours is the bright one.
- What comes straight after is there in small, so you're not caught out.
Avoid: a 3D map, three instructions at once, adverts for coffee.
Done: nobody crosses two lanes at the last second.
Also: turn by turn navigation, sat nav, lane guidance, driving directions
Stage: 420
```html
<style>
/*kit*/
.u-turn { padding: 20px 22px; color: #fff; background: #17191c; border-radius: var(--u-r-panel); } .u-turn .say { display: grid; grid-template-columns: minmax(80px, 110px) 1fr; align-items: center; gap: 18px; } .u-turn svg { fill: none; stroke: currentColor; stroke-width: 3.4; stroke-linejoin: round; } .u-turn b { display: block; white-space: nowrap; font-size: clamp(3rem, 15vw, 3.75rem); line-height: .9; font-weight: 850; letter-spacing: -.06em; } .u-turn .say p span { display: block; margin-top: 8px; font-size: 1.25rem; font-weight: 650; line-height: 1.15; } .u-turn .lanes { display: flex; justify-content: center; margin: 18px 0 14px; border-block: 1px solid #54595f; } .u-turn .lanes svg { width: 64px; padding: 10px 14px; color: #8b9097; border-left: 2px dashed #8b9097; } .u-turn .lanes svg:first-child { border: 0; } .u-turn .lanes .use { color: #c8dc4b; }
</style>
<section class="u-box u-turn"><div class="say"><svg viewBox="0 0 24 24" aria-hidden="true"></svg><p role="status"><b></b><span></span></p></div><div class="lanes" role="img"></div><p class="then"></p></section>
<script>
const left = 'M18 22v-9q0-4-4-4H4M9 4 4 9l5 5', ahead = 'M12 22V3M6 9l6-6 6 6', right = 'M6 22v-9q0-4 4-4h10M15 4l5 5-5 5', turns = [[left, 'Left into Mill Lane', [left, ahead, ahead], [0], 'left-hand lane'], [ahead, 'Straight over at the lights', [left, ahead, right], [1], 'middle lane'], [right, 'Right for the ferry', [ahead, right, right], [1, 2], 'either right-hand lane']], root = document.querySelector('.u-turn'); let at = 0, metres = 180;
const show = () => { const [arrow, what, lanes, use, said] = turns[at]; root.querySelector('.say svg').innerHTML = `<path d="${arrow}"/>`; root.querySelector('b').textContent = metres > 15 ? `${metres} m` : 'Now'; root.querySelector('.say span').textContent = what; const box = root.querySelector('.lanes'); box.ariaLabel = `Be in the ${said}`; box.innerHTML = lanes.map((d, i) => `<svg viewBox="0 0 24 24" class="${use.includes(i) ? 'use' : ''}"><path d="${d}"/></svg>`).join(''); root.querySelector('.then').textContent = `Then: ${turns[(at + 1) % 3][1].toLowerCase()}`; };
setInterval(() => { metres -= 10; if (metres < 0) { at = (at + 1) % 3; metres = 180; } show(); }, 700); show();
</script>
```

## Map layers
Switch on what you came for.
> Build the map for a city park, used by people with prams.
- Each layer is a button with the sign it puts on the map.
- Two or three on at once still reads, because each looks different.
- It says how many there are, and anything you'd want to know about them.
- What you had on last time is on when you come back.
Avoid: a list of forty layers, turning them all on at once, a legend in a corner.
Done: the nearest loo is found before it's urgent.
Also: map legend, overlays, map key, points of interest
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
/*map*/
.u-map-layers { --w: 32rem; } .u-map-layers .pick { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 8px; } .u-map-layers .pick svg { width: 24px; } .u-map-layers p { min-height: 1.4em; }
</style>
<section class="u-box u-map-layers"><svg class="u-map" viewBox="0 0 400 260" role="img"></svg><div class="pick" role="group" aria-label="Show on the map"></div><p role="status"></p></section>
<script>
/*town-js*/
const sign = (k, art, word = '') => `<rect x="-14" y="-14" width="28" height="28" rx="6" fill="${k}" stroke="#17191c" stroke-width="2"/><path fill="none" stroke="#17191c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="${art}"/>${word}`, layers = { Loos: { art: sign('#f8b62b', '', '<text y="6" text-anchor="middle" style="font: 800 17px var(--u-font); fill: #17191c">WC</text>'), at: [[108, 96], [300, 190], [330, 50]], note: 'Three loos. The one by the park is open all night.' }, Benches: { art: sign('#f7917a', 'M-8 1H8M-7-6H7M-6 1v6M6 1v6'), at: [[262, 60], [290, 88], [208, 210], [96, 210]], note: 'Four benches, two of them by the water.' }, Taps: { art: sign('#8ecbf5', 'M0-8Q-7 1-6 4a6 6 0 0 0 12 0Q7 1 0-8z'), at: [[64, 40], [246, 104]], note: 'Two taps. Both are off when it freezes.' }, 'Smooth paths': { art: '<path stroke="#16794a" stroke-width="7" d="M-12 0h24"/>', path: 'M64 268V96H232L270 130H300V268', note: 'No steps or cobbles along the green line.' } }, on = new Set(['Loos', 'Smooth paths']), root = document.querySelector('.u-map-layers'), pick = root.querySelector('.pick'), map = root.querySelector('.u-map');
pick.innerHTML = Object.entries(layers).map(([name, l]) => `<button type="button" class="u-btn" data-layer="${name}"><svg viewBox="-16 -16 32 32" aria-hidden="true">${l.art}</svg>${name}</button>`).join('');
const show = last => { for (const b of pick.children) b.ariaPressed = on.has(b.dataset.layer); map.innerHTML = town + [...on].map(name => layers[name].path ? `<path fill="none" stroke="#16794a" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" d="${layers[name].path}"/>` : '').join('') + [...on].flatMap(name => (layers[name].at ?? []).map(([x, y]) => `<g transform="translate(${x} ${y}) scale(1.2)">${layers[name].art}</g>`)).join(''); map.ariaLabel = `Map showing ${[...on].join(' and ').toLowerCase() || 'nothing extra'}`; root.querySelector('p').textContent = on.has(last) ? layers[last].note : ''; };
pick.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const name = b.dataset.layer; on.has(name) ? on.delete(name) : on.add(name); show(name); }); show('Loos');
</script>
```

## Scale bar
How far is an inch, on foot?
> Build the scale for a town's walking map.
- The bar always stands for a round number of metres.
- Under it is what that means in minutes, because nobody thinks in metres.
- It's redrawn as you zoom, and never jumps to an odd length.
- Pressing it swaps to miles for people who want them.
Avoid: "1:25,000", a bar that says 137 m, two scales at once.
Done: "it's only four minutes" gets people walking.
Also: map scale, zoom level, distance scale
Stage: 440
```html
<style>
/*kit*/
/*btn*/
/*map*/
.u-scale-bar { position: relative; } .u-scale-bar .zoom { position: absolute; right: 10px; top: 10px; display: grid; gap: 6px; } .u-scale-bar .bar { margin-top: 14px; padding: 0; font: 700 1.125rem/1.2 var(--u-font); text-align: left; color: inherit; background: none; border: 0; cursor: pointer; } .u-scale-bar .bar i { display: block; width: var(--n); height: 14px; margin-bottom: 6px; border: 3px solid; border-top: 0; transition: width .2s; } .u-scale-bar .bar span { display: block; font-weight: 400; }
</style>
<section class="u-box u-scale-bar"><svg class="u-map" role="img" aria-label="Town map"></svg><div class="zoom"><button type="button" class="u-btn" aria-label="Closer">+</button><button type="button" class="u-btn" aria-label="Further out">−</button></div><button type="button" class="bar"></button></section>
<script>
/*town-js*/
const root = document.querySelector('.u-scale-bar'), map = root.querySelector('.u-map'), bar = root.querySelector('.bar'), [closer, out] = root.querySelectorAll('.zoom button'), levels = [1, 1.5, 2.2, 3.3, 5]; let at = 1, miles = false;
map.innerHTML = town;
const show = () => {
  const z = levels[at], wide = 400 / z, metre = map.clientWidth / (wide * 4); map.setAttribute('viewBox', `${190 - wide / 2} ${140 - wide * .35} ${wide} ${wide * .7}`);
  const sizes = miles ? [.05, .1, .25, .5].map(m => [m * 1609, `${{ .05: '88 yards', .1: '176 yards', .25: 'A quarter of a mile', .5: 'Half a mile' }[m]}`]) : [25, 50, 100, 200, 500].map(m => [m, `${m} metres`]), [m, name] = sizes.findLast(([m]) => m * metre < 190) ?? sizes[0], min = m / 80;
  bar.style.setProperty('--n', `${m * metre}px`); bar.innerHTML = `<i></i>${name}<span>${min < .7 ? 'Half a minute' : min < 1.6 ? 'About a minute' : `About ${Math.round(min)} minutes`} on foot</span>`; closer.disabled = at === levels.length - 1; out.disabled = !at;
};
closer.addEventListener('click', () => { at++; show(); }); out.addEventListener('click', () => { at--; show(); }); bar.addEventListener('click', () => { miles = !miles; show(); }); new ResizeObserver(show).observe(map); show();
</script>
```

## Store finder
Which one's nearest, and is it open?
> Build the shop finder for a chain of four hardware shops.
- You say where you are in words, or let the phone say.
- The list is in order of distance and the numbers match the pins.
- Open or shut is the second thing you read.
- Pressing one lights it up on the map, and shows how to ring it.
Avoid: a world map to start with, a pin you can't tell apart, "Find a store near you!".
Done: they turn up while it's open.
Also: branch locator, shop finder, locations, nearest branch
Stage: half 560
```html
<style>
/*kit*/
/*field*/
/*map*/
.u-stores { --w: 33rem; } .u-stores label { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; font-size: 1.25rem; font-weight: 800; letter-spacing: -.03em; white-space: nowrap; } .u-stores select { font-size: 1rem; letter-spacing: 0; } .u-stores ol { margin-top: 8px; } .u-stores li button { display: grid; grid-template-columns: 30px 1fr auto; gap: 12px; align-items: center; width: 100%; min-height: 54px; padding: 6px 8px; font: inherit; text-align: left; color: inherit; background: none; border: 0; border-bottom: 1px solid var(--u-line); cursor: pointer; } .u-stores li button > b { display: grid; place-items: center; height: 30px; color: #fff; background: #17191c; border-radius: 50%; } .u-stores li strong { display: block; } .u-stores [aria-pressed="true"] { color: #17191c; background: #fff; } .u-stores [aria-pressed="true"] > b { color: #17191c; background: #f8b62b; }
</style>
<section class="u-box u-stores"><label>I’m near <select class="u-input"><option value="352,20">the park gates</option><option value="64,60" selected>the bus station</option><option value="300,220">the bridge</option></select></label><svg class="u-map" viewBox="0 0 400 230" role="img" aria-label="Map of the four shops"></svg><ol></ol></section>
<script>
/*town-js*/
const shops = [['Mill Lane', 64, 178, 'Open till 20:00', '01632 960110'], ['Station Road', 300, 172, 'Open till 22:00', '01632 960128'], ['Park View', 232, 96, 'Shut. Opens at 08:00', '01632 960143'], ['High Street', 168, 74, 'Open till 18:00', '01632 960177']], root = document.querySelector('.u-stores'), from = root.querySelector('select'), list = root.querySelector('ol'); let on = 0;
const show = () => { const [x, y] = from.value.split(',').map(Number), near = shops.map(s => [...s, Math.hypot(s[1] - x, s[2] - y) / 20]).sort((a, b) => a[5] - b[5]); root.querySelector('.u-map').innerHTML = `${town}<circle cx="${x}" cy="${y}" r="9" fill="#2f55e0" stroke="#fff" stroke-width="4"/>` + near.map(([, px, py], i) => `<g transform="translate(${px} ${py})"><path fill="${i === on ? '#f8b62b' : '#17191c'}" stroke="#17191c" stroke-width="2" d="M0 0l-9-16a18 18 0 1 1 18 0z"/><text y="-20" text-anchor="middle" style="fill: ${i === on ? '#17191c' : '#fff'}">${i + 1}</text></g>`).join(''); list.innerHTML = near.map(([name, , , open, ring, min], i) => `<li><button type="button" aria-pressed="${i === on}"><b>${i + 1}</b><span><strong>${name}</strong>${i === on ? ring : open}</span><span>${Math.max(1, Math.round(min))} min</span></button></li>`).join(''); };
from.addEventListener('change', () => { on = 0; show(); }); list.addEventListener('click', event => { on = [...list.children].indexOf(event.target.closest('li')); show(); list.children[on].firstChild.focus(); }); show();
</script>
```

## Distance radius
How far would you go?
> Build the "how far away" filter for a second-hand furniture site.
- You pull the edge of the circle, and the count changes as you pull.
- What's inside is filled in, and what's just outside you can still see.
- The slider below does the same, for keyboards and small screens.
- It's in minutes by car, because that's the real question.
Avoid: a dropdown of 1, 5, 10, 25 miles, a circle you can't see the edge of.
Done: they widen it by a bit and find the sofa.
Also: search radius, distance filter, nearby
Stage: half 460
```html
<style>
/*kit*/
/*range*/
/*map*/
.u-reach { --w: 32rem; } .u-reach h3 { margin-bottom: 12px; } .u-reach .u-map { touch-action: none; cursor: grab; } .u-reach .u-range { margin-top: 10px; }
</style>
<section class="u-box u-reach"><h3 role="status"></h3><svg class="u-map" viewBox="0 0 400 270" aria-hidden="true"></svg><div class="u-range"><input type="range" min="30" max="150" value="84" aria-label="How far"></div></section>
<script>
/*drag-js*/
/*town-js*/
const sofas = [[80, 60], [120, 96], [140, 40], [210, 140], [230, 60], [64, 150], [300, 180], [330, 110], [352, 40], [250, 240], [100, 250], [30, 240], [190, 90], [270, 130], [360, 240], [20, 40]], root = document.querySelector('.u-reach'), map = root.querySelector('.u-map'), slider = root.querySelector('input'), x0 = 168, y0 = 136;
const show = () => { const r = +slider.value, inside = ([x, y]) => Math.hypot(x - x0, y - y0) <= r, n = sofas.filter(inside).length; map.innerHTML = `${town}<path fill="#17191c" fill-opacity=".42" fill-rule="evenodd" d="M0 0h400v300H0zM${x0 - r} ${y0}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z"/><circle cx="${x0}" cy="${y0}" r="${r}" fill="none" stroke="#17191c" stroke-width="3"/>${sofas.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${inside(p) ? '#f2542d' : '#fff'}" stroke="#17191c" stroke-width="2"/>`).join('')}<path stroke="#17191c" stroke-width="4" d="M${x0 - 6} ${y0}h12M${x0} ${y0 - 6}v12"/><rect x="${x0 + r - 11}" y="${y0 - 16}" width="22" height="32" rx="6" fill="#fff" stroke="#17191c" stroke-width="2.5"/>`; root.querySelector('h3').textContent = `${n} ${n === 1 ? 'sofa' : 'sofas'} within ${Math.round(r / 5)} minutes`; slider.parentNode.style.setProperty('--at', (r - 30) / 120); slider.setAttribute('aria-valuetext', `${Math.round(r / 5)} minutes, ${n} sofas`); };
drag(map, event => { const b = map.getBoundingClientRect(); slider.value = Math.hypot((event.clientX - b.x) / b.width * 400 - x0, (event.clientY - b.y) / b.height * 270 - y0); show(); }); slider.addEventListener('input', show); show();
</script>
```

## Draw an area
Circle the streets you'd live on.
> Build the area picker for a site that lists rooms to rent.
- You draw round what you want with a finger, as wobbly as you like.
- Letting go closes the shape and counts what's in it.
- The usual areas are there as buttons, for keyboards and for people in a hurry.
- Drawing again replaces it. There's no "polygon mode".
Avoid: clicking corner by corner, a rectangle, a toolbar.
Done: the wrong side of the railway is never in the results.
Also: lasso, polygon search, map selection, boundary
Stage: half 480
```html
<style>
/*kit*/
/*btn*/
/*map*/
.u-lasso { --w: 32rem; } .u-lasso .u-map { margin: 12px 0; touch-action: none; cursor: crosshair; } .u-lasso div { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-lasso"><h3 role="status"></h3><svg class="u-map" viewBox="0 0 400 270" aria-hidden="true"></svg><div role="group" aria-label="Or pick an area"></div></section>
<script>
/*drag-js*/
/*town-js*/
const rooms = [[80, 60], [120, 96], [140, 40], [210, 140], [230, 60], [64, 150], [300, 180], [330, 110], [352, 40], [250, 240], [100, 250], [30, 240], [190, 90], [270, 130], [360, 240], [20, 40], [150, 160], [280, 70]], areas = { 'Park side': [[210, 10], [340, 14], [366, 96], [282, 140], [214, 104]], Riverside: [[10, 160], [120, 160], [260, 186], [390, 150], [392, 240], [200, 262], [12, 250]], 'Old town': [[8, 8], [176, 10], [180, 110], [10, 116]] }, root = document.querySelector('.u-lasso'), map = root.querySelector('.u-map'), pick = root.querySelector('div'); let shape = areas['Old town'];
pick.innerHTML = Object.keys(areas).map(a => `<button type="button" class="u-btn">${a}</button>`).join('');
const inside = ([x, y]) => shape.reduce((odd, [ax, ay], i) => { const [bx, by] = shape.at(i - 1); return (ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax ? !odd : odd; }, false);
const show = open => { const n = rooms.filter(inside).length, line = `M${shape.map(p => p.join(' ')).join('L')}`; map.innerHTML = `${town}<path fill="${open ? 'none' : '#f2542d'}" fill-opacity=".28" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" d="${line}${open ? '' : 'z'}"/>${rooms.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${!open && inside(p) ? '#f2542d' : '#fff'}" stroke="#17191c" stroke-width="2"/>`).join('')}`; root.querySelector('h3').textContent = open ? 'Keep going…' : `${n} ${n === 1 ? 'room' : 'rooms'} in there`; for (const b of pick.children) b.ariaPressed = areas[b.textContent] === shape; };
const point = event => { const b = map.getBoundingClientRect(); return [(event.clientX - b.x) / b.width * 400, (event.clientY - b.y) / b.height * 270].map(Math.round); };
drag(map, event => { shape.push(point(event)); show(true); }, event => { shape = [point(event)]; }, () => { if (shape.length < 6) shape = areas['Old town']; show(); }); pick.addEventListener('click', event => { if (areas[event.target.textContent]) { shape = areas[event.target.textContent]; show(); } }); show();
</script>
```

## Pin clusters
Too many pins to see any.
> Build the map of every defibrillator in a county.
- Pins that would overlap become one circle with a number in it.
- Pressing a circle goes in until it comes apart.
- The circles are sized by how many they hold.
- One that's alone is a pin straight away, never a "1".
Avoid: a hundred overlapping pins, a cluster that needs six presses, a spinning count.
Done: you find the one on your street in two presses.
Also: marker cluster, grouped markers, map zoom
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
/*map*/
.u-groups { --w: 32rem; } .u-groups .u-map { margin: 12px 0; } .u-groups g[role] { cursor: pointer; } .u-groups g:focus-visible { outline: 3px solid transparent; } .u-groups g:focus-visible circle { stroke: #2745bd; stroke-width: 5; }
</style>
<section class="u-box u-groups"><h3 role="status"></h3><svg class="u-map" role="group" aria-label="Map"></svg><button type="button" class="u-btn">Whole town</button></section>
<script>
/*town-js*/
const pins = [[70, 60], [86, 74], [78, 88], [60, 82], [98, 58], [92, 96], [150, 44], [160, 60], [300, 60], [312, 74], [292, 80], [320, 52], [236, 170], [250, 182], [60, 236], [366, 240], [352, 226], [340, 246]], root = document.querySelector('.u-groups'), map = root.querySelector('.u-map'), out = root.querySelector('button'); let view = [0, 0, 1];
const groups = () => { const close = 52 / view[2], all = []; for (const p of pins) { const near = all.find(g => Math.hypot(g.x - p[0], g.y - p[1]) < close); if (near) { near.pins.push(p); near.x = near.pins.reduce((s, q) => s + q[0], 0) / near.pins.length; near.y = near.pins.reduce((s, q) => s + q[1], 0) / near.pins.length; } else all.push({ x: p[0], y: p[1], pins: [p] }); } return all; };
const show = () => {
  const [x, y, z] = view, all = groups(), seen = all.filter(g => g.x > x && g.x < x + 400 / z && g.y > y && g.y < y + 270 / z), n = seen.reduce((sum, g) => sum + g.pins.length, 0); map.setAttribute('viewBox', `${x} ${y} ${400 / z} ${270 / z}`);
  map.innerHTML = town + all.map((g, i) => { const many = g.pins.length, r = 13 + Math.sqrt(many) * 5; return `<g transform="translate(${g.x} ${g.y}) scale(${1 / z})" ${many > 1 ? `role="button" tabindex="0" data-i="${i}" aria-label="${many} together. Go closer"` : ''}>${many > 1 ? `<circle r="${r}" fill="#f8b62b" stroke="#17191c" stroke-width="3"/><text y="6" text-anchor="middle">${many}</text>` : '<path fill="#b0300c" stroke="#17191c" stroke-width="2" d="M0 4l-10-17a15 15 0 1 1 20 0z"/><path stroke="#fff" stroke-width="4" d="M0-28v12M-6-22H6"/>'}</g>`; }).join('');
  root.querySelector('h3').textContent = `${n} on the map${all.length > pins.length - 1 ? ', each on its own' : ''}`; out.disabled = z === 1;
};
const into = g => { if (!g) return; const { x, y } = groups()[g.dataset.i], z = Math.min(6, view[2] * 2.2); view = [Math.max(0, Math.min(400 - 400 / z, x - 200 / z)), Math.max(0, Math.min(300 - 270 / z, y - 135 / z)), z]; show(); };
map.addEventListener('click', event => into(event.target.closest('[data-i]'))); map.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); into(event.target.closest('[data-i]')); } }); out.addEventListener('click', () => { view = [0, 0, 1]; show(); }); show();
</script>
```

## Measure distance
Press here, then there.
> Build the measuring tool for a running club's route planner.
- Every press adds a point and the total grows.
- Each leg has its own length written on it.
- The last point can be taken back, as many times as you like.
- Arrow keys move the cross and Enter drops a point.
Avoid: a ruler icon with no words, a double-click to finish, metres with decimals.
Done: they know it's 5 km before they've put their shoes on.
Also: ruler, route length, distance tool, path
Stage: half 480
```html
<style>
/*kit*/
/*btn*/
/*map*/
.u-measure { --w: 32rem; } .u-measure .u-map { margin: 12px 0; cursor: crosshair; } .u-measure .u-map text { paint-order: stroke; stroke: #fff; stroke-width: 5px; stroke-linejoin: round; } .u-measure div { display: flex; gap: 8px; }
</style>
<section class="u-box u-measure"><h3 role="status"></h3><svg class="u-map" viewBox="0 0 400 270" tabindex="0" role="application" aria-label="Map. Arrow keys move the cross, Enter adds a point"></svg><div><button type="button" class="u-btn">Take back one</button><button type="button" class="u-btn">Start again</button></div></section>
<script>
/*town-js*/
let points = [[64, 30], [64, 96], [168, 96], [168, 220]], cross = [232, 96]; const root = document.querySelector('.u-measure'), map = root.querySelector('.u-map'), [back, again] = root.querySelectorAll('button'), long = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) * 10, say = m => m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`;
const show = () => { const legs = points.slice(1).map((p, i) => long(points[i], p)), all = legs.reduce((a, b) => a + b, 0); map.innerHTML = `${town}<path fill="none" stroke="#b0300c" stroke-width="5" stroke-linejoin="round" d="M${points.map(p => p.join(' ')).join('L')}"/>${points.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${i ? '#fff' : '#b0300c'}" stroke="#17191c" stroke-width="2.5"/>`).join('')}${legs.map((m, i) => { const [a, b] = [points[i], points[i + 1]], flat = Math.abs(a[0] - b[0]) > Math.abs(a[1] - b[1]); return `<text x="${(a[0] + b[0]) / 2 + (flat ? 0 : -12)}" y="${(a[1] + b[1]) / 2 + (flat ? -12 : 6)}" text-anchor="${flat ? 'middle' : 'end'}">${say(m)}</text>`; }).join('')}<path stroke="#17191c" stroke-width="2" d="M${cross[0] - 9} ${cross[1]}h18M${cross[0]} ${cross[1] - 9}v18"/>`; root.querySelector('h3').textContent = points.length < 2 ? 'Press where you start' : `${say(all)}, about ${Math.max(1, Math.round(all / 180))} minutes’ run`; back.disabled = again.disabled = !points.length; };
map.addEventListener('click', event => { const b = map.getBoundingClientRect(); cross = [(event.clientX - b.x) / b.width * 400, (event.clientY - b.y) / b.height * 270].map(Math.round); points.push(cross); show(); });
map.addEventListener('keydown', event => { const move = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[event.key]; if (move) { event.preventDefault(); cross = [Math.max(0, Math.min(400, cross[0] + move[0])), Math.max(0, Math.min(270, cross[1] + move[1]))]; show(); } else if (event.key === 'Enter') { points.push(cross); show(); } });
back.addEventListener('click', () => { points.pop(); show(); }); again.addEventListener('click', () => { points = []; show(); }); show();
</script>
```

## Travel time area
Everywhere you can be in 15 minutes.
> Build the "what's near this flat" map for a letting agent.
- The shape follows the streets, so it isn't a circle.
- Walk, bike and bus each have their own shape.
- It names what's inside it: the school yes, the swimming pool no.
- The minutes are a slider, and the shape grows as you drag.
Avoid: "0.4 miles from the station", a perfect circle, a score.
Done: someone picks the flat they can walk to work from.
Also: isochrone, commute, reachable area, walkability
Stage: half 540
```html
<style>
/*kit*/
/*btn*/
/*range*/
/*map*/
.u-span { --w: 32rem; } .u-span h3 { margin-bottom: 12px; } .u-span .pick { display: flex; gap: 8px; margin-top: 12px; }
</style>
<section class="u-box u-span"><h3 role="status"></h3><svg class="u-map" viewBox="0 0 400 270" aria-hidden="true"></svg><div class="pick" role="group" aria-label="How"><button type="button" class="u-btn">Walk</button><button type="button" class="u-btn">Bike</button><button type="button" class="u-btn">Bus</button></div><div class="u-range"><input type="range" min="5" max="30" step="5" value="15" aria-label="Minutes"></div></section>
<script>
/*town-js*/
const places = [['the school', 118, 62], ['the station', 300, 212], ['the pool', 372, 60], ['the baker', 190, 100], ['work', 40, 240]], ways = [[5.2, [1, .8, 1, .74, .62, .7, 1, .82, 1, .8, 1, .78]], [9.5, [1, .85, .9, .8, .6, .72, 1, .85, 1, .85, .95, .8]], [11, [1.25, .5, .5, .48, .5, .5, 1.2, .5, .42, .42, .4, .55]]], root = document.querySelector('.u-span'), buttons = [...root.querySelectorAll('button')], slider = root.querySelector('input'), x0 = 168, y0 = 120; let way = 0;
const show = () => {
  const [speed, shape] = ways[way], min = +slider.value, far = shape.map(r => r * speed * min), at = (i, r = 1) => { const a = i / 12 * 2 * Math.PI; return [x0 + Math.cos(a) * far[i % 12] * r, y0 + Math.sin(a) * far[i % 12] * r]; }, reach = (x, y) => { const a = (Math.atan2(y - y0, x - x0) / Math.PI * 6 + 12) % 12, i = Math.floor(a); return Math.hypot(x - x0, y - y0) < far[i] + (far[(i + 1) % 12] - far[i]) * (a - i); };
  const pts = far.map((_, i) => at(i)), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], line = `M${mid(pts[11], pts[0]).join(' ')}${pts.map((p, i) => `Q${p.join(' ')} ${mid(p, pts[(i + 1) % 12]).join(' ')}`).join('')}z`, near = places.filter(p => reach(p[1], p[2]));
  root.querySelector('.u-map').innerHTML = `${town}<path fill="#c8dc4b" fill-opacity=".55" stroke="#17191c" stroke-width="3" d="${line}"/>${places.map(([, x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${reach(x, y) ? '#f2542d' : '#fff'}" stroke="#17191c" stroke-width="2.5"/>`).join('')}<path fill="#17191c" d="M${x0 - 13} ${y0}l13-12 13 12h-4v11h-18v-11z"/>`;
  root.querySelector('h3').textContent = near.length ? `${min} minutes gets you to ${new Intl.ListFormat('en-GB').format(near.map(p => p[0]))}` : `Nothing much in ${min} minutes`; slider.parentNode.style.setProperty('--at', (min - 5) / 25); slider.setAttribute('aria-valuetext', `${min} minutes`); buttons.forEach((b, i) => { b.ariaPressed = i === way; });
};
buttons.forEach((b, i) => b.addEventListener('click', () => { way = i; show(); })); slider.addEventListener('input', show); show();
</script>
```

## Floor switcher
The building, sliced like a cake.
> Build the floor picker for a museum with a basement and a tower.
- The floors are drawn stacked, the way the building is.
- Yours is marked, so you know which way the lift should go.
- Each floor says what's worth going there for.
- Pressing a floor slides it out and shows its rooms.
Avoid: "L", "LG", "-1", a dropdown, a tab row that puts the ground floor first.
Done: people find the dinosaurs without asking.
Also: indoor map, level picker, building map, storey
Stage: 520
```html
<style>
/*kit*/
.u-floors { padding: 40px 18px 0 0; } .u-floors li { position: relative; } .u-floors button { display: grid; grid-template-columns: 46px 1fr auto; align-items: center; width: 100%; min-height: 58px; padding: 8px 14px 8px 6px; font: inherit; line-height: 1.2; text-align: left; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-top-width: 0; cursor: pointer; transition: margin-left .2s, background-color .2s; } .u-floors li:first-child button { border-top-width: 2px; } .u-floors li:first-child::before { content: ""; position: absolute; inset: -34px 0 100%; background: #b0300c; clip-path: polygon(0 100%, 12% 0, 88% 0, 100% 100%); } .u-floors li:last-child button { background: #cfc4a4; } .u-floors b:first-child { font-size: 1.75rem; font-weight: 850; text-align: center; letter-spacing: -.05em; } .u-floors strong { display: block; } .u-floors .here button::after { content: "You’re here"; padding: 2px 7px; font-weight: 650; background: #8ecbf5; border: 1px solid; border-radius: 4px; } .u-floors [aria-expanded="true"] { margin-left: 18px; background: #f8b62b; } .u-floors .u-rooms { display: flex; gap: 6px; margin: 0 0 0 18px; padding: 8px; background: #17191c; } .u-rooms span { flex: 1; padding: 10px 4px; line-height: 1.15; text-align: center; color: #17191c; background: #fff; border-radius: 3px; }
</style>
<section class="u-box u-floors" aria-label="Floors"><ol></ol></section>
<script>
const floors = [[3, 'The view', 'And the café', ['Café', 'Balcony']], [2, 'Dinosaurs', 'Three of them', ['Big one', 'Eggs', 'Dig pit']], [1, 'Clocks', 'They all chime at noon', ['Pocket', 'Tower', 'Workshop']], [0, 'Way in', 'Tickets, coats and loos', ['Tickets', 'Coats', 'Shop']], ['B', 'The vault', 'Mind your head', ['Coins', 'Bones']]], list = document.querySelector('.u-floors ol'); let on = 1;
const show = focus => { list.innerHTML = floors.map(([n, name, note, rooms], i) => `<li class="${n === 0 ? 'here' : ''}"><button type="button" aria-expanded="${i === on}"><b>${n}</b><span><strong>${name}</strong>${note}</span></button>${i === on ? `<div class="u-rooms">${rooms.map(r => `<span>${r}</span>`).join('')}</div>` : ''}</li>`).join(''); if (focus) list.children[on < 0 ? focus - 1 : on].firstChild.focus(); };
list.addEventListener('click', event => { const li = event.target.closest('button')?.parentNode; if (!li) return; const i = [...list.children].indexOf(li); on = on === i ? -1 : i; show(i + 1); }); show();
</script>
```

## Move the pin
The door is round the back.
> Build the address fixer for a delivery company whose drivers can't find the flats.
- The map has put the pin roughly right, and you pull it to the real door.
- The address stays the same. Only the door moves.
- It says in words where the pin is now, so you know it understood.
- Arrow keys nudge it a step at a time.
Avoid: latitude and longitude, a crosshair you move the map under, "Invalid address".
Done: the driver stops ringing.
Also: drag marker, pin location, adjust address, drop a pin
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
/*map*/
.u-move-pin { --w: 32rem; } .u-move-pin .u-map { margin: 12px 0; touch-action: none; } .u-move-pin g[role] { cursor: grab; } .u-move-pin g:focus-visible { outline: 3px solid transparent; } .u-move-pin g:focus-visible path { stroke: #2745bd; stroke-width: 5; } .u-move-pin p { min-height: 2.8em; margin-bottom: 10px; }
</style>
<section class="u-box u-move-pin"><h3>Where’s your front door?</h3><svg class="u-map" viewBox="60 70 220 140"></svg><p role="status"></p><button type="button" class="u-btn main">That’s the door</button></section>
<script>
/*drag-js*/
/*town-js*/
const root = document.querySelector('.u-move-pin'), map = root.querySelector('.u-map'), said = root.querySelector('p'); let at = [212, 112];
map.innerHTML = `${town}<path fill="#f7917a" stroke="#17191c" stroke-width="1.5" d="M184 112h56v64h-56z"/><path stroke="#17191c" stroke-width="1.5" d="M184 144h56"/><text x="212" y="133" text-anchor="middle" style="font: 700 9.5px var(--u-font)">Flats 1–8</text><g role="slider" tabindex="0" aria-label="Your door. Use the arrow keys to move it"><path fill="#17191c" stroke="#17191c" d="M0 0l-6-10a11 11 0 1 1 12 0z"/><circle cy="-17" r="4" fill="#fff"/></g>`; const pin = map.querySelector('g');
const show = () => { const [x, y] = at, side = y < 118 ? 'on the street, by the front steps' : y > 170 ? 'round the back, by the river' : x < 190 ? 'down the side, off the lane' : x > 234 ? 'on the far side, by the bins' : 'inside the building. Pull it to the edge'; pin.setAttribute('transform', `translate(${x} ${y})`); said.textContent = `The pin is ${side}.`; pin.setAttribute('aria-valuetext', side); };
const move = (x, y) => { at = [Math.max(70, Math.min(272, x)), Math.max(92, Math.min(204, y))]; show(); };
drag(pin, event => { const b = map.getBoundingClientRect(); move((event.clientX - b.x) / b.width * 220 + 60, (event.clientY - b.y) / b.height * 140 + 80); });
pin.addEventListener('keydown', event => { const [x, y] = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[event.key] ?? []; if (x === undefined) return; event.preventDefault(); move(at[0] + x, at[1] + y); });
root.querySelector('button').addEventListener('click', () => { said.textContent = 'Saved. Every driver from now on will be sent there.'; }); show();
</script>
```

## Price pins
The price is the pin.
> Build the map for a site that rents out cabins by the night.
- Each cabin is its price, in a tag that points at the spot.
- Ones you've looked at go pale, so you don't look twice.
- The one you've pressed comes to the front and shows itself underneath.
- Taken ones are left off. They're no use to you.
Avoid: identical red pins, a popup that covers the other prices, "From £".
Done: they can see that the lake side costs more.
Also: price marker, property map, map listings
Stage: half 520
```html
<style>
/*kit*/
/*map*/
.u-price-pins { --w: 32rem; } .u-price-pins g { cursor: pointer; } .u-price-pins g path { fill: #fff; stroke: #17191c; stroke-width: 2; } .u-price-pins g.seen path { fill: #dfe1d0; } .u-price-pins g.on path { fill: #f2542d; } .u-price-pins g:focus-visible { outline: 3px solid transparent; } .u-price-pins g:focus-visible path { stroke: #2745bd; stroke-width: 5; } .u-price-pins article { display: grid; grid-template-columns: 110px 1fr; gap: 16px; align-items: center; margin-top: 14px; } .u-price-pins article svg { border: 1px solid #17191c; border-radius: 6px; } .u-price-pins h3 { margin-bottom: 4px; }
</style>
<section class="u-box u-price-pins"><svg class="u-map" viewBox="0 0 400 260" role="group" aria-label="Cabins"></svg><article role="status"></article></section>
<script>
/*town-js*/
const cabins = [['Otter Lodge', 118, 214, 128, 'Two beds, on the water', '#8ecbf5'], ['The Hide', 88, 292, 84, 'One bed, in the trees', '#bfdc8c'], ['Clock Cottage', 74, 96, 66, 'Sleeps four, noisy at noon', '#f8b62b'], ['Bridge End', 135, 330, 176, 'Three beds and a boat', '#f78fb3'], ['Potting Shed', 52, 208, 38, 'A bed and a stove. That’s it', '#f7917a']], seen = new Set([2]), root = document.querySelector('.u-price-pins'), map = root.querySelector('.u-map'); let on = 0;
const show = focus => { map.innerHTML = town + cabins.map((c, i) => [c, i]).sort((a, b) => (a[1] === on) - (b[1] === on)).map(([[name, cost, x, y], i]) => `<g role="button" tabindex="0" data-i="${i}" aria-label="${name}, £${cost} a night" class="${i === on ? 'on' : seen.has(i) ? 'seen' : ''}" transform="translate(${x} ${y})"><path d="M0 0l-7-9h-20q-4 0-4-4v-19q0-4 4-4h54q4 0 4 4v19q0 4-4 4H7z"/><text y="-16" text-anchor="middle">£${cost}</text></g>`).join(''); const [name, cost, , , note, k] = cabins[on]; root.querySelector('article').innerHTML = `<svg viewBox="0 0 110 80" aria-hidden="true"><path fill="${k}" d="M0 0h110v80H0z"/><path fill="#fff" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" d="M28 40h54v28H28zM20 42l35-26 35 26zM48 68V50h14v18"/></svg><div><h3>${name}</h3><p>${note}<br><b>£${cost} a night</b></p></div>`; if (focus) map.querySelector(`[data-i="${on}"]`).focus(); };
const pick = g => { if (!g) return; seen.add(on); on = +g.dataset.i; show(true); }; map.addEventListener('click', event => pick(event.target.closest('g[role]'))); map.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pick(event.target.closest('g[role]')); } }); show();
</script>
```

## Place card
Should I go now, or later?
> Build the card for a place, in an app about one town's cafés and shops.
- It answers "is it worth going now?" before anything else.
- How busy it gets is one bar an hour, with now filled in.
- Any hour can be pressed, and the answer changes.
- The three things people do next are there: go, ring, save.
Avoid: 4.3 stars, a photo strip, a paragraph written by the owner.
Done: they go at three and get a table.
Also: business card, popular times, venue, point of interest
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-place > h3 { font-size: 2rem; } .u-place > p { margin: 4px 0 16px; } .u-place .hours { display: flex; align-items: end; gap: 3px; height: 128px; border-bottom: 2px solid; } .u-place .hours button { flex: 1; min-width: 0; height: 100%; padding: 0; background: none; border: 0; cursor: pointer; } .u-place .hours i { display: block; height: var(--n); margin-top: calc(128px - var(--n)); background: #fff; border: 1px solid; border-bottom: 0; } .u-place .hours button:hover i { background: #ffe7a1; } .u-place .hours [aria-pressed="true"] i { background: #f2542d; } .u-place .ends { display: flex; justify-content: space-between; margin: 4px 0 12px; } .u-place strong { display: block; text-wrap: balance; min-height: 2.5em; font-size: 1.25rem; line-height: 1.2; letter-spacing: -.02em; } .u-place .acts { display: flex; gap: 8px; }
</style>
<article class="u-box u-place"><h3>The Net Loft</h3><p>Fish, chips and a view of the boats. Open till 21:00.</p><div class="hours" role="group" aria-label="How busy, hour by hour"></div><p class="ends"><span>11:00</span><span>21:00</span></p><strong role="status"></strong><div class="acts"><button type="button" class="u-btn main">Take me there</button><button type="button" class="u-btn">Ring</button><button type="button" class="u-btn">Save</button></div></article>
<script>
const busy = [18, 62, 96, 70, 34, 26, 58, 100, 84, 40], place = document.querySelector('.u-place'), hours = place.querySelector('.hours'); let at = 2;
hours.innerHTML = busy.map((n, i) => `<button type="button" aria-label="${11 + i}:00"><i style="--n: ${n * 1.2}px"></i></button>`).join('');
const show = () => { [...hours.children].forEach((b, i) => { b.ariaPressed = i === at; }); const n = busy[at], next = busy.findIndex((m, i) => i > at && m < 40); place.querySelector('strong').textContent = `${at === 2 ? 'Now' : `At ${11 + at}:00`}: ${n > 80 ? `a queue out of the door.${next > 0 ? ` Try ${11 + next}:00` : ''}` : n > 50 ? 'you’ll wait ten minutes or so' : 'you’ll walk straight in'}`; };
hours.addEventListener('click', event => { const i = [...hours.children].indexOf(event.target.closest('button')); if (i >= 0) { at = i; show(); } }); place.querySelector('.acts :last-child').addEventListener('click', event => { event.target.ariaPressed = event.target.ariaPressed !== 'true'; event.target.textContent = event.target.ariaPressed === 'true' ? 'Saved' : 'Save'; }); show();
</script>
```

## Offline area
Take this bit of the map with you.
> Build the "save for offline" screen for a hill-walking map.
- You frame the bit you want and it says how big it is in megabytes.
- It compares that with the space you have.
- It fills in square by square, so you can see it arriving.
- It says when it'll go out of date.
Avoid: a list of counties, "Download failed", a map that's half there.
Done: it still works in the valley with no signal.
Also: download map, offline maps, save region
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
/*range*/
/*map*/
.u-offline { --w: 32rem; } .u-offline .u-map { margin: 12px 0 6px; touch-action: none; cursor: move; } .u-offline p { min-height: 1.4em; margin-bottom: 10px; }
</style>
<section class="u-box u-offline"><h3 role="status"></h3><svg class="u-map" viewBox="0 0 400 260" aria-hidden="true"></svg><div class="u-range"><input type="range" min="1" max="5" value="3" aria-label="How much of the map"></div><p></p><button type="button" class="u-btn main"></button></section>
<script>
/*drag-js*/
/*town-js*/
const root = document.querySelector('.u-offline'), map = root.querySelector('.u-map'), slider = root.querySelector('input'), button = root.querySelector('button'); let x = 120, y = 50, got = 0, timer;
const show = () => {
  const cols = +slider.value + 1, rows = Math.min(6, Math.max(2, Math.round(cols * .75))), w = cols * 40, h = rows * 40, all = cols * rows, mb = Math.round(all * 11.4); x = Math.max(4, Math.min(396 - w, x)); y = Math.max(4, Math.min(256 - h, y));
  map.innerHTML = `${town}<path fill="#17191c" fill-opacity=".5" fill-rule="evenodd" d="M0 0h400v300H0zM${x} ${y}v${h}h${w}v${-h}z"/>${got ? Array.from({ length: all - Math.min(got, all) }, (_, i) => { const n = all - 1 - i; return `<rect x="${x + n % cols * 40}" y="${y + Math.floor(n / cols) * 40}" width="40" height="40" fill="#fff" fill-opacity=".85" stroke="#17191c" stroke-opacity=".3"/>`; }).join('') : ''}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#17191c" stroke-width="4"/>`;
  const done = got >= all; root.querySelector('h3').textContent = done ? 'It’s on your phone' : got ? `Saving, ${got} of ${all}` : `${mb} MB of map`; root.querySelector('p').textContent = done ? 'Works without signal. Fresh until the end of May.' : `You’ve room for it, with ${(6.2 - mb / 1000).toFixed(1)} GB to spare.`; button.textContent = done ? 'Save another bit' : got ? 'Stop' : 'Save this bit'; slider.disabled = got > 0; slider.parentNode.style.setProperty('--at', (slider.value - 1) / 4); if (done) clearInterval(timer);
};
drag(map, (event, down) => { if (got) return; const k = 400 / map.clientWidth; x = from[0] + (event.clientX - down.clientX) * k; y = from[1] + (event.clientY - down.clientY) * k; show(); }, () => { from = [x, y]; }); let from; slider.addEventListener('input', show);
button.addEventListener('click', () => { clearInterval(timer); if (got) got = 0; else { got = 1; timer = setInterval(() => { got++; show(); }, 180); } show(); }); show();
</script>
```

## Then and now map
Hold a hole over the past.
> Build the old map viewer for a town archive.
- Today's map fills the screen, and a round lens shows 1904 through it.
- The lens follows your finger, and the two maps never slip apart.
- The year is written on the edge of the lens.
- Arrow keys move the lens too.
Avoid: a fade between the two, two maps side by side, sepia everywhere.
Done: people find their own street, and what was there before it.
Also: historic map, map compare, old maps, lens
Stage: half 480
```html
<style>
/*kit*/
/*map*/
.u-past { --w: 33rem; } .u-past .u-map { margin: 12px 0; touch-action: none; cursor: none; } .u-past .u-map:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 3px; } .u-past p { min-height: 2.8em; }
</style>
<section class="u-box u-past"><h3>Drag the lens over your street</h3><svg class="u-map" viewBox="0 0 400 270" tabindex="0" role="application" aria-label="Map of today with a lens onto 1904. Arrow keys move the lens"></svg><p role="status"></p></section>
<script>
/*drag-js*/
/*town-js*/
const old = `<path fill="#ead9ae" d="M0 0h400v300H0z"/><path fill="none" stroke="#5f8f9c" stroke-width="44" d="M-20 208Q70 170 130 206T270 228 420 186"/><path fill="none" stroke="#7a5a2c" stroke-width="7" d="M-10 96H232L270 130H410M168-10V300"/><path fill="none" stroke="#ead9ae" stroke-width="4" d="M-10 96H232L270 130H410M168-10V300"/><g fill="none" stroke="#7a5a2c" stroke-width="1.5"><path d="M12 30l130-14M20 60l130-14M190 20l50 60M200 14l50 60M300 150l80 14M296 166l80 14"/><path fill="#7a5a2c" d="M186 112h52v44h-52zM80 112h26v26H80zM120 108h30v16h-30z"/></g><path stroke="#17191c" stroke-width="3" stroke-dasharray="7 4" d="M240 270 400 30"/>`, spots = [[212, 134, 'The flats were a rope works. The street’s still called Ropewalk.'], [290, 62, 'The park was all orchard, right up to the railway.'], [100, 50, 'Fields. The first house here went up in 1911.'], [320, 150, 'The railway ran through here until 1964.'], [100, 200, 'The river was wider. They walled it in after the 1953 flood.']], root = document.querySelector('.u-past'), map = root.querySelector('.u-map'); let at = [226, 120];
const show = () => { const [x, y] = at; map.innerHTML = `${town}<clipPath id="lens"><circle cx="${x}" cy="${y}" r="62"/></clipPath><g clip-path="url(#lens)">${old}</g><circle cx="${x}" cy="${y}" r="64" fill="none" stroke="#17191c" stroke-width="7"/><path id="rim" fill="none" d="M${x - 50} ${y + 34}A62 62 0 0 0 ${x + 50} ${y + 34}"/><rect x="${x - 27}" y="${y + 50}" width="54" height="25" rx="4" fill="#17191c"/><text x="${x}" y="${y + 68}" text-anchor="middle" style="fill: #fff">1904</text>`; root.querySelector('p').textContent = spots.toSorted((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y))[0][2]; };
const move = (x, y) => { at = [Math.max(30, Math.min(370, x)), Math.max(30, Math.min(220, y))]; show(); }, follow = event => { const b = map.getBoundingClientRect(); move((event.clientX - b.x) / b.width * 400, (event.clientY - b.y) / b.height * 270); };
drag(map, follow, follow); map.addEventListener('keydown', event => { const [x, y] = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[event.key] ?? []; if (x === undefined) return; event.preventDefault(); move(at[0] + x, at[1] + y); }); show();
</script>
```

## Route options
Fastest, quietest or flattest.
> Build the route chooser for a city's cycling map.
- Three ways, each named for why you'd pick it.
- All three stay on the map, and the one you've chosen is thick.
- Each says the thing people worry about: lorries, hills, cobbles.
- The difference is in minutes, not in distance.
Avoid: "Route 1, Route 2, Route 3", a list with no map, the fastest one always chosen for you.
Done: someone nervous takes the river path and does it again tomorrow.
Also: alternative routes, route comparison, cycling directions
Stage: half 540
```html
<style>
/*kit*/
/*map*/
.u-routes { --w: 33rem; padding: 0; border: 0; } .u-routes legend { margin-bottom: 12px; } .u-routes label { position: relative; display: grid; grid-template-columns: 30px 1fr auto; gap: 14px; align-items: center; min-height: 56px; border-bottom: 1px solid var(--u-line); cursor: pointer; } .u-routes label i { height: 8px; background: var(--k); border: 1px solid #17191c; border-radius: 3px; transition: height .15s; } .u-routes label strong { display: block; font-size: 1.125rem; } .u-routes label > b { font-size: 1.5rem; letter-spacing: -.04em; } .u-routes input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; } .u-routes label:has(:checked) i { height: 26px; } .u-routes label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
</style>
<fieldset class="u-box u-routes"><legend>Home to work</legend><svg class="u-map" viewBox="0 0 400 270" aria-hidden="true"></svg><div></div></fieldset>
<script>
/*town-js*/
const ways = [['Fastest', 11, 'Lorries on Station Road', '#f2542d', 'M64 40V96H232L270 130H300V268H372'], ['Quietest', 15, 'River path. Muddy after rain', '#2f55e0', 'M64 40V178Q100 178 130 196T262 215Q330 212 350 230T372 268'], ['Flattest', 13, 'Cobbles for two minutes', '#f8b62b', 'M64 40V30H168V268H372']], root = document.querySelector('.u-routes'), box = root.querySelector('div');
box.innerHTML = ways.map(([name, min, note, k], i) => `<label style="--k: ${k}"><i></i><span><strong>${name}</strong>${note}</span><b>${min} min</b><input type="radio" name="way" aria-label="${name}, ${min} minutes. ${note}" ${i === 1 ? 'checked' : ''}></label>`).join('');
const show = () => { const on = [...box.querySelectorAll('input')].findIndex(r => r.checked), line = (i, wide) => `<path fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="#17191c" stroke-width="${wide + 4}" d="${ways[i][4]}"/><path fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="${ways[i][3]}" stroke-width="${wide}" d="${ways[i][4]}"/>`; root.querySelector('.u-map').innerHTML = `${town}${ways.map((_, i) => i === on ? '' : line(i, 3)).join('')}${line(on, 10)}<circle cx="64" cy="40" r="11" fill="#fff" stroke="#17191c" stroke-width="4"/><path fill="#17191c" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="M372 268V228l22 9-22 9"/>`; };
box.addEventListener('change', show); show();
</script>
```

## Around me
Which way, not where.
> Build the "what's near" view for people who can't read maps.
- You're at the bottom, and things sit in the direction they really are.
- Turning round turns the view, so "ahead" is always up.
- The nearest thing you're facing is named in big letters.
- Everything has a distance in steps or minutes.
Avoid: north at the top, a list with compass points, a camera view with floating labels.
Done: they just start walking.
Also: nearby, compass, orientation, points of interest
Stage: 520
```html
<style>
/*kit*/
/*range*/
.u-facing svg { touch-action: none; cursor: grab; } .u-facing svg text { font: 650 16px var(--u-font); text-anchor: middle; } .u-facing h3 { font-size: 2rem; } .u-facing p { margin: 2px 0 6px; }
</style>
<section class="u-box u-facing"><div role="status"><h3></h3><p></p></div><svg viewBox="0 0 352 250" aria-hidden="true"></svg><div class="u-range"><input type="range" min="-180" max="180" value="-20" aria-label="Turn round"></div></section>
<script>
/*drag-js*/
const things = [['Water tap', 0, 60], ['Loos', 52, 130], ['Bus stop', 118, 210], ['Way out', -62, 170], ['Bench', -110, 40], ['First aid', 175, 120]], root = document.querySelector('.u-facing'), svg = root.querySelector('svg'), slider = root.querySelector('input'), wrap = a => ((a + 540) % 360 + 360) % 360 - 180;
const show = () => {
  const turn = +slider.value, seen = things.map(([name, a, far]) => [name, wrap(a - turn), far]).filter(t => Math.abs(t[1]) < 80), front = seen.toSorted((a, b) => Math.abs(a[1]) - Math.abs(b[1]))[0], at = (a, r) => [176 + Math.sin(a * Math.PI / 180) * r, 226 - Math.cos(a * Math.PI / 180) * r];
  svg.innerHTML = `<path fill="#fffaf0" stroke="#17191c" stroke-width="2" d="M176 226 26 108A192 192 0 0 1 326 108z"/><path fill="#f8b62b" d="M176 226 146 38A190 190 0 0 1 206 38z"/>${[70, 130].map(r => `<path fill="none" stroke="#17191c" stroke-opacity=".3" stroke-dasharray="4 5" d="M${at(-52, r).join(' ')}A${r} ${r} 0 0 1 ${at(52, r).join(' ')}"/>`).join('')}${seen.map(([name, a, far]) => { const [x, y] = at(a, 46 + far * .62); return Math.abs(a) < 62 ? `<circle cx="${x}" cy="${y}" r="8" fill="${name === front?.[0] ? '#f2542d' : '#fff'}" stroke="#17191c" stroke-width="2.5"/><text x="${Math.max(44, Math.min(308, x))}" y="${y - 15}">${name}</text>` : ''; }).join('')}<path fill="#17191c" d="m176 206 13 32-13-8-13 8z"/>`;
  const [name, a, far] = front ?? []; root.querySelector('h3').textContent = front ? name : 'Nothing this way'; root.querySelector('p').textContent = front ? `${Math.abs(a) < 14 ? 'Straight ahead' : `A bit to your ${a < 0 ? 'left' : 'right'}`}, about ${Math.round(far * 1.3 / 10) * 10} steps` : 'Turn round a bit'; slider.parentNode.style.setProperty('--at', (turn + 180) / 360); slider.setAttribute('aria-valuetext', front ? `${name} ahead` : 'nothing ahead');
};
let from; drag(svg, (event, down) => { slider.value = wrap(from - (event.clientX - down.clientX) / 2); show(); }, () => { from = +slider.value; }); slider.addEventListener('input', show); show();
</script>
```

## Street section
Thirteen metres, and everybody wants some.
> Build the street planner a council brings to a public meeting.
- The street's drawn end on, and everything in it is as wide as it really is.
- To widen one thing you have to take it from another. The houses don't move.
- When something's too narrow it says who for: "Two pushchairs can't pass".
- One button shows the street as it is now.
Avoid: a map from above, percentages, asking for a vote before anybody's had a go.
Done: the man who came to shout is moving a tree.
Also: street designer, cross-section, road layout, lane widths, cycle lane, town planning
Stage: wide 640
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-street { --w: 60rem; } .u-street h3 + p { min-height: 1.4em; margin-top: 4px; } .u-street .view { display: flex; aspect-ratio: 13.8 / 5; margin-top: 14px; overflow: hidden; background: #cde9fc; border: 2px solid #17191c; border-radius: 12px 12px 0 0; } .u-street .view > i { flex: .4 0 0; min-width: 0; background: var(--k); border: solid #17191c; border-width: 0 0 0 2px; } .u-street .view > i:first-child { border-width: 0 2px 0 0; } .u-street .bit { position: relative; flex: var(--m) 0 0; min-width: 0; padding: 0; background: none; border: 0; cursor: pointer; } .u-street .bit::after { content: ""; position: absolute; inset: 86% 0 0; background: var(--k); border-top: 3px solid #17191c; } .u-street .bit + .bit::after { border-left: 2px dashed #fff; } .u-street .bit[aria-pressed="true"] { background: #fff3c4; } .u-street .bit[aria-pressed="true"]::after { border-top: 6px solid #2f55e0; } .u-street .bit:focus-visible { outline: 4px solid #2f55e0; outline-offset: -4px; } .u-street .bit svg { position: absolute; z-index: 1; bottom: 13.6%; left: 50%; width: calc(var(--fig) / var(--m) * 100%); translate: -50% 0; overflow: visible; pointer-events: none; } .u-street .wide { display: flex; padding: 6px 0 8px; font-weight: 750; text-align: center; color: #17191c; background: #fff; border: solid #17191c; border-width: 0 2px 2px; border-radius: 0 0 12px 12px; } .u-street .wide span { flex: var(--m) 0 0; min-width: 0; } .u-street .wide .bad { color: #b0300c; text-decoration: underline 3px; text-underline-offset: 4px; } .u-street .wide i { flex: .4 0 0; } .u-street .acts { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; } .u-street .acts select { width: auto; } .u-street .size { display: flex; align-items: center; } .u-street .acts output { min-width: 4.2rem; font-size: 1.25rem; font-weight: 800; text-align: center; } .u-street .acts .sq { --pad: 0; width: 46px; font-size: 1.375rem; }
</style>
<section class="u-box u-street"><h3 role="status"></h3><p></p><div class="view" role="group" aria-label="The street, seen from one end"></div><div class="wide" aria-hidden="true"></div><div class="acts"><select class="u-input" aria-label="What’s here"></select><span class="size"><button type="button" class="u-btn sq" data-by="-.25" aria-label="Narrower">−</button><output></output><button type="button" class="u-btn sq" data-by=".25" aria-label="Wider">+</button></span><button type="button" class="u-btn" data-do="out">Take it out</button><button type="button" class="u-btn" data-do="add">Add something</button><button type="button" class="u-btn" data-do="now" style="margin-left: auto">As it is now</button></div></section>
<script>
const art = (w, h, d) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" stroke="#17191c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${d}</svg>`, car = k => art(72, 60, `<path fill="#17191c" d="M6 44h13v14H6zM53 44h13v14H53z"/><path fill="${k}" d="M4 50V32q0-5 6-7l7-18q1-4 6-4h26q5 0 6 4l7 18q6 2 6 7v18z"/><path fill="#cde9fc" d="m16 24 6-14h28l6 14z"/><path fill="#fff" d="M9 32h11v7H9zM52 32h11v7H52z"/>`);
const kinds = { pavement: ['Pavement', '#cfd4da', 1.45, 2, 'Two pushchairs can’t pass on that pavement.', art(58, 72, '<path fill="#17191c" d="M9 48h6v22H9zM19 48h6v22h-6zM39 56h5v14h-5zM48 56h5v14h-5z"/><path fill="#f2542d" d="M5 50q-2-30 12-30t12 30z"/><circle cx="17" cy="11" r="8" fill="#c98a5b"/><path fill="#2f55e0" d="M36 58q-1-20 10-20t10 20z"/><circle cx="46" cy="31" r="6.5" fill="#f2c9a5"/>')], tree: ['Trees', '#a9c77a', 2.3, 1.5, 'Tree roots need a metre and a half.', art(108, 184, '<path fill="#7a5a2e" d="M48 184l3-84h8l3 84z"/><path fill="#16794a" d="M54 4q30 0 34 30 22 12 14 40-8 32-48 32T6 74q-8-28 14-40Q24 4 54 4z"/>')], bikes: ['Bikes', '#d98a72', .72, 1.5, 'The bikes will be brushing the cars.', art(30, 74, '<path fill="#17191c" d="M12 44h6v29h-6z"/><path d="M2 40h26M8 46l-1 14M22 46l1 14"/><path fill="#f8b62b" d="M6 42q-2-22 9-22t9 22z"/><circle cx="15" cy="12" r="7.5" fill="#7d4a2a"/><path fill="#fff" d="M6 10q1-9 9-9t9 9z"/>')], cars: ['Cars', '#7c828a', 1.8, 2.75, 'A fire engine won’t get down there.', car('#2f55e0')], bus: ['Buses', '#7c828a', 2.55, 3, 'The bus is scraping both sides.', art(102, 124, '<path fill="#17191c" d="M12 104h18v19H12zM72 104h18v19H72z"/><path fill="#f2542d" d="M3 114V10q0-7 8-7h80q8 0 8 7v104z"/><path fill="#cde9fc" d="M11 28h80v42H11z"/><path fill="#17191c" d="M24 9h54v12H24z"/><path fill="#fff" d="M10 88h15v11H10zM77 88h15v11H77z"/>')], parking: ['Parking', '#54595f', 1.8, 2, 'Car doors will open into whatever’s next door.', car('#cfd4da')], tables: ['Café tables', '#e6dabb', 1.5, 1.5, 'There’s room for the table but not for a waiter.', art(60, 92, '<path fill="none" d="M30 20v70M14 90h32"/><path fill="#f78fb3" d="M2 30Q8 4 30 4t28 26z"/><path fill="#fff" d="M12 58h36v6H12z"/>')] };
const today = [['pavement', 1.5], ['parking', 2], ['cars', 3], ['cars', 3], ['parking', 2], ['pavement', 1.5]], root = document.querySelector('.u-street'), [view, wide, choose, out] = ['.view', '.wide', 'select', 'output'].map(q => root.querySelector(q)); let plan = [['pavement', 2], ['tree', 1.5], ['bikes', 1.5], ['cars', 2.75], ['bus', 3.25], ['pavement', 2]], picked = 1, now = false;
choose.innerHTML = Object.entries(kinds).map(([k, [name]]) => `<option value="${k}">${name}</option>`).join(''); const long = m => `${m} m`, sum = list => list.reduce((n, [, m]) => n + m, 0);
const show = focus => { const list = now ? today : plan, spare = 13 - sum(list), bad = list.filter(([k, m]) => m < kinds[k][3]), [kind, m] = list[picked] ?? []; view.innerHTML = `<i style="--k: #c8622a"></i>${list.map(([k, m], i) => `<button type="button" class="bit" data-i="${i}" aria-pressed="${!now && i === picked}" aria-label="${kinds[k][0]}, ${long(m)}" style="--m: ${m}; --fig: ${kinds[k][2]}; --k: ${kinds[k][1]}">${kinds[k][5]}</button>`).join('')}${spare ? `<i style="flex-grow: ${spare}; --k: #fff"></i>` : ''}<i style="--k: #9fb8a5"></i>`; wide.innerHTML = `<i></i>${list.map(([k, m]) => `<span class="${m < kinds[k][3] ? 'bad' : ''}" style="--m: ${m}">${m}</span>`).join('')}${spare ? `<span style="--m: ${spare}"></span>` : ''}<i></i>`;
  root.querySelector('h3').textContent = now ? 'The street as it is now' : spare ? `${long(spare)} to spare` : bad.length ? 'It’s all used up, and something’s tight' : 'It all fits'; root.querySelector('h3 + p').textContent = bad.length ? kinds[bad[0][0]][4] : now ? '' : spare ? 'Widen something, or add something new.' : 'To widen anything, make something else narrower first.'; choose.value = kind; choose.disabled = now || !kind; out.textContent = kind ? long(m) : ''; const [less, more] = root.querySelectorAll('.sq'), [gone, add, back] = root.querySelectorAll('[data-do]'); less.disabled = now || !kind || m <= 1; more.disabled = now || !kind || !spare; gone.disabled = now || !kind; add.disabled = now || spare < 1; back.ariaPressed = now; if (focus !== undefined) view.querySelector(`[data-i="${focus}"]`)?.focus(); };
view.addEventListener('click', event => { const i = event.target.closest('.bit')?.dataset.i; if (i !== undefined) { now = false; picked = Math.min(+i, plan.length - 1); show(picked); } }); choose.addEventListener('change', () => { plan[picked][0] = choose.value; show(); });
root.querySelector('.acts').addEventListener('click', event => { const { by, do: what } = event.target.dataset; if (by) plan[picked][1] += +by; else if (what === 'out') { plan.splice(picked, 1); picked = Math.max(0, picked - 1); } else if (what === 'add') { const spare = 13 - sum(plan); plan.splice(picked + 1, 0, ['tables', Math.min(1.5, spare)]); picked = Math.min(picked + 1, plan.length - 1); } else if (what === 'now') now = !now; else return; show(); }); show();
</script>
```

## Where I parked
Level 3, the green one, and it's next to a van with a dog in it.
> Build the page for remembering where you left the car in a multi-storey.
- It's the car park with the front taken off. Press the space you're in, and that's it saved.
- Each level has its own colour, because that's what people remember.
- It tells you how to get back from the lift, in turns and spaces.
- There's room for the one thing you noticed on the way out.
- Found it? It wishes you a safe journey and forgets.
Avoid: a pin on a street map, "Zone C", asking for a photo and then losing it.
Done: nobody walks round level 4 pressing the key.
Also: find my car, parking spot, multi-storey, car park, parked car, remember
Stage: 680
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-spot { --w: 22rem; } .u-spot p { margin-top: 6px; min-height: 2.8em; } .u-spot svg { margin: 10px 0 14px; } .u-spot g[role] { cursor: pointer; outline-color: transparent; } .u-spot g[role] .bay { fill: transparent; } .u-spot g[role]:hover .bay { fill: #17191c; fill-opacity: .12; } .u-spot g[role]:focus-visible .bay { stroke: #2f55e0; stroke-width: 4; } .u-spot text { font: 850 30px var(--u-font); letter-spacing: -.05em; fill: #17191c; } .u-spot .mine { transition: translate .3s; } .u-spot .lift { transition: translate .4s; } .u-spot .u-field { width: auto; margin-bottom: 12px; }
</style>
<section class="u-box u-spot"><h3 role="status"></h3><p></p><svg viewBox="0 0 352 330" role="group" aria-label="The car park, five levels with six spaces on each. Arrow keys move between spaces."></svg><div class="u-field"><label for="u-spot-note">Anything you noticed</label><input class="u-input" id="u-spot-note" autocomplete="off" value="Next to a van with a dog in it"></div><button type="button" class="u-btn main"></button></section>
<script>
const root = document.querySelector('.u-spot'), svg = root.querySelector('svg'), head = root.querySelector('h3'), how = root.querySelector('p'), note = root.querySelector('input'), found = root.querySelector('button'), levels = [['orange', '#f2542d'], ['yellow', '#f8b62b'], ['green', '#6fbf8f'], ['blue', '#8ecbf5'], ['pink', '#f78fb3']], x = b => 43 + b * 41, y = l => 262 - l * 62;
const car = fill => `<path d="M3 34q0-9 8-10l4-9q2-4 7-4h9q5 0 7 4l3 9q5 1 5 7v5q0 2-2 2H5q-2 0-2-2z" fill="${fill}" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round"/><path d="m15 24 3-7q1-2 3-2h3v9zM27 24v-9h4q2 0 3 2l2 7z" fill="#fff"/><circle cx="12" cy="38" r="4.5" fill="#17191c"/><circle cx="35" cy="38" r="4.5" fill="#17191c"/>`, others = [[0, 1, 2, 4, 5], [0, 2, 3, 5], [0, 1, 4], [1, 2], [3]]; let level = 2, bay = 2, saved = true;
svg.innerHTML = `<path d="M6 8h340v316H6z" fill="#fffaf0" stroke="#17191c" stroke-width="4"/>${levels.map(([, c], l) => `<path d="M8 ${y(l) - 10}h286v60H8z" fill="${c}"/><path d="M6 ${y(l) + 51}h288" stroke="#17191c" stroke-width="7"/><text x="25" y="${y(l) + 32}" text-anchor="middle">${l + 1}</text><path d="${[1, 2, 3, 4, 5].map(b => `M${x(b) - 1} ${y(l) + 34}v13`).join('')}" stroke="#17191c" stroke-width="2"/>${others[l].map(b => `<g transform="translate(${x(b) - 3} ${y(l) + 4})" opacity=".55">${car('#fff')}</g>`).join('')}`).join('')}<path d="M294 8v316" stroke="#17191c" stroke-width="4"/><svg x="296" y="10" width="48" height="312" viewBox="296 10 48 312"><g class="lift"><path d="M320 -320V4" stroke="#17191c" stroke-width="2"/><rect x="302" y="4" width="36" height="42" fill="#17191c"/><path d="M320 6v38M311 22v7M329 22v7" stroke="#fffaf0" stroke-width="2.5"/></g></svg>${levels.map(([n], l) => Array.from({ length: 6 }, (_, b) => `<g role="button" tabindex="-1" data-l="${l}" data-b="${b}" aria-label="Level ${l + 1}, ${n}, space ${b + 1}"><rect class="bay" x="${x(b)}" y="${y(l) - 8}" width="40" height="54" rx="4"/></g>`).join('')).join('')}<g class="mine" style="pointer-events: none"><g transform="scale(1.08)">${car('#b0300c')}<path d="M20 4h14v5H20z" fill="#17191c"/></g></g>`;
const bays = [...svg.querySelectorAll('g[role]')], nth = ['right next to the lift', 'second along', 'third along', 'fourth along', 'fifth along', 'right at the end'];
const show = focus => { const [colour] = levels[level]; head.textContent = saved ? `Level ${level + 1}, the ${colour} one` : 'Safe journey'; how.textContent = saved ? `Out of the lift, turn left. It’s ${nth[5 - bay]}, space ${bay + 1}.` : 'That’s forgotten. Press a space next time you park.'; svg.querySelector('.mine').style.translate = `${x(bay) - 4}px ${y(level)}px`; svg.querySelector('.mine').style.opacity = saved ? 1 : 0; svg.querySelector('.lift').style.translate = `0 ${y(level)}px`; bays.forEach((g, i) => { const on = i === level * 6 + bay; g.setAttribute('tabindex', on ? 0 : -1); g.ariaPressed = saved && on; }); found.textContent = saved ? 'Found it' : 'Put it back'; note.parentElement.hidden = !saved; if (focus) bays[level * 6 + bay].focus({ preventScroll: true }); };
svg.addEventListener('click', event => { const g = event.target.closest('g[role]'); if (g) { level = +g.dataset.l; bay = +g.dataset.b; saved = true; show(true); } }); svg.addEventListener('keydown', event => { const [db, dl] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key] ?? []; if (db === undefined) return; event.preventDefault(); bay = Math.max(0, Math.min(5, bay + db)); level = Math.max(0, Math.min(4, level + dl)); saved = true; show(true); });
found.addEventListener('click', () => { saved = !saved; show(); }); show();
</script>
```
