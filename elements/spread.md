---
title: Comparing things
order: 19
group: Data
intro: Charts for who's bigger, what's normal and which two go together. They're for the shape of the answer, not only the average.
ink: vermilion
cover: ridgeline-plot 560
---

## Ridgeline plot
A range of hills, one behind the other.
> Build the dawn chorus chart for people who get up at four to listen to birds.
- One hill for each bird, and its top is when it's loudest.
- They overlap on purpose, so eight fit where three would.
- They're in the order they start, so the slope tells the story.
- Point at a hill and it says the time.
Avoid: a rainbow, see-through hills, a number up the side that nobody needs.
Done: you set your alarm for the wren.
Also: joy plot, density, overlapping distributions, mountain chart
Stage: half 540
```html
<style>
/*chart*/
.u-chart .hill { fill: var(--k); stroke: #17191c; stroke-width: 2.5; stroke-linejoin: round; } .u-chart svg:has(.on) .r:not(.on) .hill { fill: #fff; } .u-chart .r text { font-weight: 700; }
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>The blackbird’s up first. The sparrow lies in<span>When each bird’s loudest, on a morning in May</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const birds = [['Blackbird', 4.2, .3, '#17191c'], ['Robin', 4.5, .42, '#f2542d'], ['Song thrush', 4.75, .34, '#f8b62b'], ['Wren', 5.15, .3, '#8ecbf5'], ['Wood pigeon', 5.5, .5, '#f78fb3'], ['Chaffinch', 6, .42, '#c8dc4b'], ['House sparrow', 6.9, .55, '#fffaf0']], time = h => `${Math.floor(h)}:${String(Math.round(h % 1 * 60)).padStart(2, '0')}`;
chart(document.querySelector('.u-chart'), 330, w => { const left = 122, x = h => left + (h - 3.5) / 4.75 * (w - left); return birds.map(([name, at, wide, k], i) => { const low = 78 + i * 37, d = Array.from({ length: 96 }, (_, j) => { const h = 3.5 + j / 20, n = Math.exp(-(((h - at) / wide) ** 2)) + .22 * Math.exp(-(((h - at - wide * 2.4) / (wide * 1.3)) ** 2)); return `${x(h)} ${low - n * Math.min(1, (8.25 - h) * 2) * 72 * (.42 / (wide + .12))}`; }); return `<g class="r" style="--k: ${k}" data-tip="${name}: loudest at ${time(at)}"><path class="hill" d="M${d.join('L')}"/><text x="0" y="${low}">${name}</text></g>`; }).join('') + [4, 5, 6, 7, 8].map(h => `<text x="${x(h)}" y="325" text-anchor="middle">${h}${h === 4 ? ' am' : ''}</text>`).join(''); });
</script>
```

## Beeswarm
Everybody's a dot, and nobody's hidden.
> Build the results picture for a fell race with 86 finishers.
- One dot each, piled up where it's busy. You can count them.
- Yours is bigger, a different colour and has its name on.
- The first and the last are named as well, because everyone looks for them.
- Point at any dot and it says how long they took.
Avoid: a box and whiskers for people who ran up a hill, dots on top of each other, an average.
Done: they find themselves before they've read the heading.
Also: dot plot, distribution, strip plot, jitter, one dot per person
Stage: half 440
```html
<style>
/*chart*/
.u-chart .p { fill: #f2542d; stroke: #17191c; stroke-width: 1.5; } .u-chart .p.you { fill: #f8b62b; stroke-width: 3; } .u-chart .p.on { fill: #fff; stroke-width: 3; } .u-chart .tag { font-weight: 750; } .u-chart .to { stroke: #17191c; stroke-width: 1.5; } .u-chart .axis { stroke: #17191c; stroke-width: 1.5; }
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>Most took an hour. You took 52 minutes<span>Everyone who finished the fell race, a dot each</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const times = [41, 52, ...Array.from({ length: 83 }, (_, i) => { const u = (i + .5) / 83, v = Math.log(u / (1 - u)); return Math.round((61 + v * 5.2 + (v > 0 ? v * v * 1.1 : 0)) * 2) / 2; }).map(t => Math.max(44, Math.min(98, t))), 108];
chart(document.querySelector('.u-chart'), 230, w => { const r = w > 400 ? 6.5 : 4.6, x = t => 10 + (t - 40) / 70 * (w - 24), put = [], all = times.map((t, i) => [t, i]).sort((p, q) => p[0] - q[0]); for (const [t, i] of all) { const you = i === 1, cx = x(t), size = you ? r + 4 : r; let k = 0, cy; for (;; k++) { cy = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 1.5; if (put.every(p => Math.hypot(p.cx - cx, p.cy - cy) >= p.size + size + .8)) break; } put.push({ t, i, cx, cy, size }); } const mid = 112, at = i => put.find(p => p.i === i), tag = (i, text, y, side) => { const p = at(i); return `<path class="to" d="M${p.cx} ${mid + p.cy + (y < mid ? -p.size : p.size)}V${y + (y < mid ? 5 : -15)}"/><text class="tag" x="${p.cx}" y="${y}" text-anchor="${side}" dx="${side === 'start' ? -6 : side === 'end' ? 8 : 0}">${text}</text>`; }; return put.map(p => `<circle class="p ${p.i === 1 ? 'you' : ''}" data-tip="${p.t} minutes" cx="${p.cx}" cy="${mid + p.cy}" r="${p.size}"/>`).join('') + tag(1, 'You', at(1).cy > 0 ? 190 : 40, 'middle') + tag(0, 'Ruth', 74, 'start') + tag(85, 'Bill, and the dog', 74, 'end') + `<path class="axis" d="M${x(40)} 200H${x(110)}"/>` + [40, 60, 80, 100].map(t => `<path class="axis" d="M${x(t)} 200v6"/><text x="${x(t)}" y="224" text-anchor="${t === 40 ? 'start' : 'middle'}">${t}${t === 100 ? ' min' : ''}</text>`).join(''); });
</script>
```

## Dumbbell chart
What they said, what they did, and the gap.
> Build the toothbrushing survey for a school nurse with a stopwatch.
- Two dots on a line. The length of the line is the fib.
- The biggest gap's at the top, and that's where the two dots are named.
- A hollow dot's what really happened, so it works in black and white.
- Point at a row for the two numbers.
Avoid: paired bars, two colours and a key, putting them in alphabetical order.
Done: Joss goes quiet.
Also: gap, before and after dots, connected dots, range dot plot, two values
Stage: half 500
```html
<style>
/*chart*/
.u-chart .bar { stroke: #f2542d; stroke-width: 11; } .u-chart .edge { stroke: #17191c; stroke-width: 15; } .u-chart .r circle { fill: #f8b62b; stroke: #17191c; stroke-width: 2.5; } .u-chart .r .did { fill: #fff; } .u-chart .r.on .bar { stroke: #17191c; } .u-chart .r text { font-size: 1.0625rem; font-weight: 700; } .u-chart .key { font-weight: 750; text-anchor: middle; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>Joss says two minutes. It’s 40 seconds<span>How long they brush for, in seconds</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const kids = [['Joss', 120, 40], ['Tom', 150, 78], ['Bill', 120, 65], ['Mei', 170, 130], ['Ola', 120, 108], ['Ruth', 120, 126]];
chart(document.querySelector('.u-chart'), 316, w => { const left = 56, x = s => left + 12 + s / 180 * (w - left - 28); return [0, 60, 120, 180].map(s => `<path class="grid" d="M${x(s)} 26V290"/><text x="${x(s)}" y="312" text-anchor="middle">${s}</text>`).join('') + kids.map(([name, said, did], i) => { const y = 48 + i * 45; return `<g class="r" data-tip="${name}: says ${said}, does ${did}"><rect x="0" y="${y - 22}" width="${w}" height="44" fill="transparent"/><path class="edge" d="M${x(did)} ${y}H${x(said)}"/><path class="bar" d="M${x(did)} ${y}H${x(said)}"/><circle class="did" cx="${x(did)}" cy="${y}" r="12"/><circle cx="${x(said)}" cy="${y}" r="12"/><text x="0" y="${y + 6}">${name}</text></g>`; }).join('') + `<text class="key" x="${x(40)}" y="22">did</text><text class="key" x="${x(120)}" y="22">said</text>`; });
</script>
```

## Lollipop chart
A bar chart that's been on a diet.
> Build the "how far would you walk for it?" chart for a parish deciding where to put things.
- A thin stick and a round end, with the number inside it.
- The longest is a different colour, and it's the one in the heading.
- They're in order. The names are on the left, the right way up.
- There's no scale, because every number's already there.
Avoid: sticks so thin you lose them, a number at both ends, sorting by name.
Done: the pie shop gets the corner plot.
Also: bar chart alternative, dot chart, ranking, stick chart
Stage: half 500
```html
<style>
/*chart*/
.u-chart .r path { stroke: var(--u-ink); stroke-width: 6; stroke-linecap: round; } .u-chart .r circle { fill: #f2542d; stroke: #17191c; stroke-width: 2.5; } .u-chart .r:first-child circle { fill: #f8b62b; } .u-chart .r.on circle { fill: #fff; } .u-chart .r .n { fill: #17191c; font-size: 1.0625rem; font-weight: 850; text-anchor: middle; } .u-chart .r text { font-size: 1.0625rem; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>They’d walk 22 minutes for a pie<span>How far people say they’d go, one way</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const walk = [['A pie', 22], ['The library', 15], ['A pint', 12], ['Coffee', 9], ['Bread', 8], ['The bus', 4], ['A meeting', 1]];
chart(document.querySelector('.u-chart'), 308, w => { const left = 96, x = m => left + 8 + m / 22 * (w - left - 30); return walk.map(([name, m], i) => { const y = 24 + i * 43; return `<g class="r" data-tip="${name}: ${m} minute${m > 1 ? 's' : ''}"><rect x="0" y="${y - 21}" width="${w}" height="42" fill="transparent"/><path d="M${left} ${y}H${x(m)}"/><circle cx="${x(m) + (m < 3 ? 12 : 0)}" cy="${y}" r="17"/><text class="n" x="${x(m) + (m < 3 ? 12 : 0)}" y="${y + 6}">${m}</text><text x="0" y="${y + 6}">${name}</text></g>`; }).join(''); });
</script>
```

## Diverging bars
For on the right, against on the left.
> Build the results of a parish vote on six ideas for the green.
- Every bar starts from the middle, so you can see which way it leans.
- The one everybody likes is at the top. The one nobody likes is at the bottom.
- Both numbers are written down. The rest didn't mind, and it says so.
- The two sides are different colours and different directions.
Avoid: a stacked bar where only the ends line up, red for no, a pie for each.
Done: the bench goes in, and Bill's statue doesn't.
Also: likert, for and against, positive and negative, butterfly, survey results
Stage: half 560
```html
<style>
/*chart*/
.u-chart .bar { stroke: #17191c; stroke-width: 2; } .u-chart .yes { fill: #8ecbf5; } .u-chart .no { fill: #f2542d; } .u-chart .mid { stroke: #17191c; stroke-width: 3; } .u-chart .n { font-weight: 850; } .u-chart .side { font-weight: 750; } .u-chart .r.on .bar { stroke-width: 4; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>Everyone wants a bench. Nobody wants a statue<span>What 212 people said, out of every 100</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const ideas = [['A bench', 4, 88], ['A zebra crossing', 21, 64], ['More bins', 18, 57], ['A skate ramp', 40, 47], ['Parking charges', 71, 9], ['A statue of Bill', 83, 6]];
chart(document.querySelector('.u-chart'), 352, w => { const mid = w / 2, k = (mid - 34) / 90; return `<text class="side" x="${mid - 12}" y="14" text-anchor="end">Against</text><text class="side" x="${mid + 12}" y="14">For</text>` + ideas.map(([name, no, yes], i) => { const y = 48 + i * 52, left = yes > no; return `<g class="r" data-tip="${100 - yes - no} in 100 didn’t mind"><rect x="0" y="${y - 20}" width="${w}" height="50" fill="transparent"/><rect class="bar no" x="${mid - no * k}" y="${y}" width="${no * k}" height="24"/><rect class="bar yes" x="${mid}" y="${y}" width="${yes * k}" height="24"/><text class="n" x="${mid - no * k - 7}" y="${y + 18}" text-anchor="end">${no}</text><text class="n" x="${mid + yes * k + 7}" y="${y + 18}">${yes}</text><text x="${mid + (left ? 10 : -10)}" y="${y - 6}" text-anchor="${left ? 'start' : 'end'}">${name}</text></g>`; }).join('') + `<path class="mid" d="M${mid} 0V352"/>`; });
</script>
```

## Population pyramid
Who lives here, from the babies up.
> Build the "how the village has changed" page for a history society.
- The youngest are at the bottom and the oldest are at the top.
- Press a year and every bar slides to its new size.
- The heading says what changed, so nobody has to read eighteen bars.
- Men one side and women the other, with the ages down the middle.
Avoid: pink and blue, a pyramid drawn as an actual pyramid, ages written twice.
Done: "it's upside down now", says somebody who was at the bottom of the first one.
Also: age structure, demographic chart, tornado chart, back-to-back bars
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-ages { --w: 31rem; } .u-ages h3 { font-size: 1.75rem; } @media (max-width: 30rem) { .u-ages h3 { min-height: 2.2em; } } .u-ages .when { display: flex; gap: 8px; margin: 12px 0; } .u-ages .when .u-btn { flex: 1; } .u-ages li { display: grid; grid-template-columns: 1fr 3.6rem 1fr; align-items: center; height: 36px; font-weight: 650; text-align: center; } .u-ages li span { display: flex; align-items: center; gap: 7px; height: 32px; font-weight: 500; } .u-ages li span:first-child { flex-direction: row-reverse; } .u-ages i { width: calc(var(--n) * (100% - 2.2rem)); height: 100%; background: var(--k); border: 2px solid #17191c; border-radius: 4px; transition: width .5s; } .u-ages .side { display: flex; justify-content: space-between; font-weight: 750; } @media (prefers-reduced-motion: reduce) { .u-ages i { transition: none; } }
</style>
<section class="u-box u-ages"><h3 role="status"></h3><div class="when" role="group" aria-label="Year"></div><p class="side"><span>Men</span><span>Women</span></p><ul></ul></section>
<script>
const years = { 1961: ['In 1961, half of Dent was under thirty', [62, 55, 40, 38, 36, 31, 24, 15, 6], [58, 54, 44, 40, 35, 33, 28, 19, 10]], 1994: ['In 1994, they’d all got jobs in Leeds', [38, 33, 19, 29, 46, 42, 35, 24, 11], [35, 31, 17, 32, 45, 44, 37, 29, 18]], 2026: ['Now, six in ten are over fifty', [22, 24, 18, 20, 28, 41, 48, 44, 26], [20, 23, 17, 22, 31, 43, 52, 47, 34]] }, ages = ['0 to 9', '10s', '20s', '30s', '40s', '50s', '60s', '70s', '80 up'], root = document.querySelector('.u-ages'), list = root.querySelector('ul'), when = root.querySelector('.when'); let on = '2026';
when.innerHTML = Object.keys(years).map(y => `<button type="button" class="u-btn">${y}</button>`).join(''); list.innerHTML = ages.map(() => '<li><span style="--k: #f8b62b"><i></i><b></b></span><em style="font-style: normal"></em><span style="--k: #f2542d"><i></i><b></b></span></li>').join('');
const show = () => { const [says, men, women] = years[on]; root.querySelector('h3').textContent = says; for (const b of when.children) b.ariaPressed = b.textContent === on; [...list.children].forEach((li, row) => { const i = 8 - row; li.children[1].textContent = ages[i]; [men, women].forEach((all, k) => { const s = li.children[k * 2]; s.style.setProperty('--n', all[i] / 62); s.lastChild.textContent = all[i]; }); }); }; when.addEventListener('click', event => { if (event.target.matches('button')) { on = event.target.textContent; show(); } }); show();
</script>
```

## Violin plot
What's usual, and how far it wanders.
> Build the "when should I go?" chart for a bakery with a queue.
- Fat where it usually is, thin where it hardly ever is.
- A dot marks the middle, and the bar inside is half of all visits.
- You can see Friday's got two humps. An average would've hidden it.
- Point at a day and it says what to expect in words.
Avoid: calling anything a kernel, five colours for five days, a violin for nine visits.
Done: people start going on Wednesdays.
Also: distribution, density, box plot alternative, spread, shape
Stage: half 500
```html
<style>
/*chart*/
.u-chart .v .body { fill: var(--k, #f78fb3); stroke: #17191c; stroke-width: 2.5; stroke-linejoin: round; } .u-chart .v .half { stroke: #17191c; stroke-width: 7; stroke-linecap: round; } .u-chart .v circle { fill: #fff; stroke: #17191c; stroke-width: 2.5; } .u-chart .v.on .body { fill: #fff; } .u-chart .v text { font-weight: 700; text-anchor: middle; }
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>Go on a Wednesday. Saturday could be anything<span>Minutes in the queue, from every visit this year</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const bell = (m, s, k = 1) => t => k / s * Math.exp(-(((t - m) / s) ** 2) / 2), days = [['Tue', [bell(5, 1.6)], 'about five minutes'], ['Wed', [bell(3, 1.1)], 'about three minutes'], ['Thu', [bell(6, 2)], 'about six minutes'], ['Fri', [bell(5, 1.7, .55), bell(16, 2.6, .45)], 'five minutes, or sixteen if it’s payday'], ['Sat', [bell(14, 6)], 'anything from two to 28']], long = { Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' };
chart(document.querySelector('.u-chart'), 300, w => { const left = 30, band = (w - left) / 5, y = m => 266 - m / 31 * 254; return [0, 10, 20, 30].map(m => `<path class="grid" d="M${left} ${y(m)}H${w}"/><text x="${left - 8}" y="${y(m) + 5}" text-anchor="end">${m}</text>`).join('') + days.map(([name, parts, say], i) => { const cx = left + (i + .5) * band, at = Array.from({ length: 125 }, (_, j) => j / 4), n = at.map(t => parts.reduce((a, f) => a + f(t), 0)), all = n.reduce((a, b) => a + b, 0), q = f => { let sum = 0; return at[n.findIndex(v => (sum += v) >= all * f)]; }, most = Math.max(...n), wide = band * .46 * (most / .91) ** .6 / most, show = at.map((t, j) => [t, n[j] * wide]).filter(([, v]) => v > .5); return `<g class="v" style="--k: ${i === 1 ? '#c8dc4b' : '#f78fb3'}" data-tip="${long[name]}: ${say}"><rect x="${cx - band / 2}" y="8" width="${band}" height="258" fill="transparent"/><path class="body" d="M${show.map(([t, v]) => `${cx - v} ${y(t)}`).join('L')}L${show.map(([t, v]) => `${cx + v} ${y(t)}`).reverse().join('L')}z"/><path class="half" d="M${cx} ${y(q(.25))}V${y(q(.75))}"/><circle cx="${cx}" cy="${y(q(.5))}" r="6.5"/><text x="${cx}" y="293">${name}</text></g>`; }).join(''); });
</script>
```

## Hexbin plot
Hundreds of dots, without hundreds of dots.
> Build the "where do they actually land?" map for a pub darts player.
- The darts are gathered into hexagons. Darker means more of them.
- The board's drawn over the top, so you know what you're looking at.
- The bit he's aiming for is yellow. You can see how far off he is.
- Point at a hexagon and it says how many went in.
Avoid: a blurry cloud, hexagons so big they lose the shape, green to red.
Done: he moves his foot, and it all shifts right.
Also: density map, binned scatter, honeycomb, heat, many points
Stage: half 560
```html
<style>
/*chart*/
.u-chart .hex { stroke: #17191c; stroke-width: 1; } .u-chart .hex.on { stroke-width: 4; } .u-chart .board { fill: none; stroke: #17191c; stroke-opacity: .55; stroke-width: 1.5; pointer-events: none; } .u-chart .face { fill: #fffaf0; stroke: #17191c; stroke-width: 2.5; } .u-chart .aim { fill: #f8b62b; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; pointer-events: none; } .u-chart .tag { font-size: 1.0625rem; font-weight: 850; text-anchor: middle; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>He aims for the twenty. It goes left<span>Where Bill’s darts landed this winter</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647, bell = () => Math.sqrt(-2 * Math.log(rand())) * Math.cos(6.2832 * rand()), darts = Array.from({ length: 600 }, (_, i) => i % 6 ? [-.22 + bell() * .17, -.44 + bell() * .19] : [bell() * .36, -.1 + bell() * .36]).filter(([x, y]) => Math.hypot(x, y) < .98), inks = ['#ffe3da', '#ffc0ab', '#ff9a7b', '#f2542d', '#b0300c', '#5e1604'];
chart(document.querySelector('.u-chart'), 330, w => { const cx = w / 2, cy = 184, R = Math.min(140, w / 2 - 8), s = R / 8, dx = s * Math.sqrt(3), bins = {}; for (const [px, py] of darts) { const X = px * R, Y = py * R, r = Math.round(Y / (s * 1.5)); let best, near = 1e9; for (const j of [r - 1, r, r + 1]) { const off = j & 1 ? dx / 2 : 0, c = Math.round((X - off) / dx), hx = c * dx + off, hy = j * s * 1.5, d = (hx - X) ** 2 + (hy - Y) ** 2; if (d < near) { near = d; best = `${hx.toFixed(1)},${hy.toFixed(1)}`; } } bins[best] = (bins[best] ?? 0) + 1; } const six = (x, y, k = s) => [0, 1, 2, 3, 4, 5].map(i => `${x + k * Math.sin(i * Math.PI / 3)} ${y - k * Math.cos(i * Math.PI / 3)}`).join('L'), arc = (r, a, b) => [[a, r[0]], [b, r[0]], [b, r[1]], [a, r[1]]].map(([t, q]) => `${cx + Math.sin(t) * q * R} ${cy - Math.cos(t) * q * R}`).join('L'); return `<circle class="face" cx="${cx}" cy="${cy}" r="${R}"/><text class="tag" x="${cx}" y="${cy - R - 10}">20</text>` + Object.entries(bins).map(([key, n]) => { const [x, y] = key.split(',').map(Number); return `<path class="hex" fill="${inks[n < 3 ? 0 : n < 6 ? 1 : n < 11 ? 2 : n < 17 ? 3 : n < 23 ? 4 : 5]}" data-tip="${n} dart${n > 1 ? 's' : ''}" d="M${six(cx + x, cy + y)}z"/>`; }).join('') + `<g class="board">${[1, .92, .62, .54, .1].map(r => `<circle cx="${cx}" cy="${cy}" r="${r * R}"/>`).join('')}${Array.from({ length: 20 }, (_, i) => { const a = (i + .5) * Math.PI / 10; return `<path d="M${cx + Math.sin(a) * R * .1} ${cy - Math.cos(a) * R * .1}L${cx + Math.sin(a) * R} ${cy - Math.cos(a) * R}"/>`; }).join('')}</g><path class="aim" d="M${arc([.54, .62], -.157, .157)}z"/>`; });
</script>
```

## Stem and leaf
A chart you could do with a typewriter.
> Build the "how old is lunch club?" display for a day centre's noticeboard.
- The big number's the tens. Each little one's a person.
- The rows make the shape, so it's a chart as well as a list.
- Nothing's rounded off. Everybody's real age is still in there.
- Press a row and it says who's in it, in words.
Avoid: explaining it for a page, decimals, more than about sixty people.
Done: somebody finds their own number and points at it.
Also: stemplot, text chart, plain distribution, digits
Stage: half 540
```html
<style>
/*kit*/
.u-stem { --w: 30rem; } .u-stem h3 { min-height: 2.2em; font-size: 1.75rem; } @media (max-width: 30rem) { .u-stem h3 { min-height: 3.3em; } } .u-stem ul { margin: 10px 0 12px; border-top: 2px solid; } .u-stem button { display: grid; grid-template-columns: 3.4rem 1fr; align-items: center; width: 100%; height: 50px; padding: 0; font: 500 1.375rem/1 ui-monospace, Menlo, monospace; text-align: left; color: inherit; background: none; border: 0; border-bottom: 2px solid; cursor: pointer; } .u-stem button b { display: grid; place-items: center; height: 100%; font: 850 1.75rem/1 var(--u-font); border-right: 2px solid; } .u-stem button span { padding-left: 12px; letter-spacing: .34em; } .u-stem [aria-pressed="true"] { color: #17191c; background: #f8b62b; } .u-stem button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -4px; } @media (max-width: 30rem) { .u-stem button { font-size: 1.25rem; } .u-stem button span { letter-spacing: .12em; } }
</style>
<section class="u-box u-stem"><h3 role="status"></h3><ul></ul><p>So 7 and 4 is somebody who’s 74.</p></section>
<script>
const ages = { 4: '8', 5: '279', 6: '145589', 7: '01134467889', 8: '0223568', 9: '14' }, tens = { 4: 'forties', 5: 'fifties', 6: 'sixties', 7: 'seventies', 8: 'eighties', 9: 'nineties' }, words = ['', 'One’s', 'Two are', 'Three are', '', '', 'Six are', 'Seven are', '', '', '', 'Eleven are'], root = document.querySelector('.u-stem'), list = root.querySelector('ul');
list.innerHTML = Object.entries(ages).map(([t, all]) => `<li><button type="button" data-t="${t}" aria-label="${tens[t]}: ${all.length} people"><b>${t}</b><span>${all}</span></button></li>`).join('');
const pick = t => { list.querySelectorAll('button').forEach(b => { b.ariaPressed = b.dataset.t === t; }); const n = ages[t].length; root.querySelector('h3').textContent = t === '4' ? 'One’s 48. She does the washing up' : `${words[n]} in their ${tens[t]}, out of thirty`; }; list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick(b.dataset.t); }); pick('7');
</script>
```

## Pareto chart
The few things that cause most of the trouble.
> Build the "what do they complain about?" chart for a bed and breakfast with a cockerel.
- Each bar starts where the last one stopped, so the ends climb to all of it.
- The biggest is at the top. The first three do nearly all the work.
- Press a row to pretend you've fixed everything down to there.
- The heading says how much of the moaning that gets rid of.
Avoid: two scales, bars in the order they were reported, a curve with no words.
Done: the cockerel goes to live with Ruth.
Also: 80/20, causes, cumulative, priorities, root cause
Stage: half 560
```html
<style>
/*kit*/
.u-pareto { --w: 32rem; } .u-pareto h3 { font-size: 1.75rem; } @media (max-width: 30rem) { .u-pareto h3 { min-height: 2.2em; } } .u-pareto ul { position: relative; margin: 14px 0 0; border: solid; border-width: 0 2px; } .u-pareto button { position: relative; display: block; width: 100%; height: 45px; padding: 0; font: 650 1.0625rem/1 var(--u-font); color: inherit; background: none; border: 0; cursor: pointer; } .u-pareto button i { position: absolute; inset: 0 auto 0 calc(var(--a) * 100%); width: calc(var(--n) * 100%); background: #fff; border: 2px solid #17191c; } .u-pareto button.in i { background: #f2542d; } .u-pareto button span { position: absolute; top: 14px; left: calc((var(--a) + var(--n)) * 100% + 10px); white-space: nowrap; } .u-pareto button.far span { left: auto; right: calc((1 - var(--a)) * 100% + 10px); } .u-pareto button b { font-weight: 850; } .u-pareto button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 1px; } .u-pareto > p { margin-top: 12px; }
</style>
<section class="u-box u-pareto"><h3 role="status"></h3><p>Press a row to fix everything down to it.</p><ul></ul></section>
<script>
const moans = [['The Wi-Fi', 41], ['Pillows', 28], ['The cockerel', 22], ['Cold toast', 8], ['Parking', 6], ['The stairs', 4], ['The cat', 3]], all = moans.reduce((a, m) => a + m[1], 0), root = document.querySelector('.u-pareto'), list = root.querySelector('ul'); let sum = 0;
list.innerHTML = moans.map(([name, n]) => { const a = sum / all; sum += n; return `<li><button type="button" class="${a > .45 ? 'far' : ''}" style="--a: ${a}; --n: ${n / all}"><i></i><span>${name} <b>${n}</b></span></button></li>`; }).join(''); const rows = [...list.querySelectorAll('button')], count = ['', '', 'two', 'three', 'four', 'five', 'six'];
const pick = k => { const share = moans.slice(0, k + 1).reduce((a, m) => a + m[1], 0) / all; rows.forEach((b, i) => { b.classList.toggle('in', i <= k); b.ariaPressed = i === k; }); root.querySelector('h3').textContent = k === 6 ? 'Fix all seven and nobody’d write in' : `Fix ${k ? count[k + 1] + ' things' : 'the Wi-Fi'} and ${Math.round(share * 100)}% of it stops`; }; list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick(rows.indexOf(b)); }); pick(2);
</script>
```

## Error bars
How sure you are, drawn on.
> Build the seed trial results for an allotment society that argues.
- A dot for the answer, and a bar for how wrong it might be.
- Press one and its band goes through all the others.
- Anything the band touches says "can't tell". Anything it misses is really different.
- It says so in words, so nobody has to know what a bar means.
Avoid: bars with no explanation, "p < 0.05", a winner when there isn't one.
Done: the argument about peas stops.
Also: confidence interval, uncertainty, whiskers, margin of error, significance
Stage: half 560
```html
<style>
/*kit*/
.u-sure { --w: 32rem; } .u-sure h3 { font-size: 1.75rem; } @media (max-width: 30rem) { .u-sure h3 { min-height: 3.3em; } } .u-sure > p { margin: 6px 0 12px; } .u-sure ul { position: relative; } .u-sure li button { position: relative; display: grid; grid-template-columns: 6.6rem 1fr; align-items: center; width: 100%; height: 64px; padding: 0; font: 1rem/1.25 var(--u-font); text-align: left; color: inherit; background: none; border: 0; border-top: 1px solid; cursor: pointer; } .u-sure li b { display: block; font-size: 1.125rem; font-weight: 800; letter-spacing: -.02em; } .u-sure svg { overflow: visible; height: 40px; } .u-sure li button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -3px; } .u-sure .band { position: absolute; top: 0; bottom: 0; left: calc(6.6rem + (100% - 6.6rem) * var(--a)); width: calc((100% - 6.6rem) * var(--n)); background: #f8b62b; } .u-sure .d { fill: #fff; stroke: #17191c; } .u-sure .not .d { fill: #f2542d; } .u-sure [aria-pressed="true"] .d { fill: #17191c; }
</style>
<section class="u-box u-sure"><h3 role="status"></h3><p>How many seeds came up, out of 100. Press one to compare it.</p><ul></ul></section>
<script>
const seeds = [['Beans', 84, 5], ['Peas', 75, 8], ['Carrots', 70, 12], ['Leeks', 56, 7], ['Parsnips', 38, 13]], root = document.querySelector('.u-sure'), list = root.querySelector('ul'); let on = 0;
list.innerHTML = `<li class="band" aria-hidden="true"></li>${seeds.map(([name, m, e]) => `<li><button type="button"><span><b>${name}</b><em style="font-style: normal"></em></span><svg preserveAspectRatio="none" aria-hidden="true"><g stroke="#17191c" stroke-width="3"><line x1="${m - e}%" x2="${m + e}%" y1="20" y2="20"/><line x1="${m - e}%" x2="${m - e}%" y1="11" y2="29"/><line x1="${m + e}%" x2="${m + e}%" y1="11" y2="29"/></g><circle class="d" cx="${m}%" cy="20" r="9" stroke-width="3"/></svg></button></li>`).join('')}`; const rows = [...list.querySelectorAll('button')];
const and = all => all.length < 2 ? all.join('') : `${all.slice(0, -1).join(', ')} and ${all.at(-1)}`, show = () => { const [name, m, e] = seeds[on], same = []; list.firstChild.style.setProperty('--a', (m - e) / 100); list.firstChild.style.setProperty('--n', e / 50); rows.forEach((b, i) => { const [other, n, f] = seeds[i], far = Math.abs(n - m) > e + f, me = i === on; b.ariaPressed = me; b.parentNode.className = far ? 'not' : ''; b.querySelector('em').textContent = me ? `about ${m}` : far ? n > m ? 'better' : 'worse' : 'can’t tell'; if (!me && !far) same.push(other.toLowerCase()); }); root.querySelector('h3').textContent = same.length ? `${name} might be no different from ${and(same)}` : `${name} are different from all the rest`; }; list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { on = rows.indexOf(b); show(); } }); show();
</script>
```

## Quadrant chart
Four corners, and each one's got a name.
> Build the biscuit report for an office manager with £12 a week.
- Cheap to dear along the bottom, ignored to gone up the side.
- Each quarter says what to do about it, so it's advice and not a graph.
- The names are under the dots. There's nothing to look up.
- Point at one for its price and how long a packet lasts.
Avoid: "stars, cash cows and dogs", numbers on the axes, dots piled in the middle.
Done: no more pink wafers.
Also: matrix, two by two, magic quadrant, priorities, positioning
Stage: half 580
```html
<style>
/*chart*/
.u-chart .q { stroke: #17191c; stroke-width: 2; } .u-chart .corner { fill: #17191c; font-size: 1.125rem; font-weight: 850; letter-spacing: -.02em; } .u-chart .b circle { fill: #17191c; stroke: #17191c; } .u-chart .b.on circle { fill: #fff; stroke-width: 4; } .u-chart .b text { fill: #17191c; font-weight: 600; } .u-chart .ax { font-weight: 500; }
</style>
<figure class="u-chart" style="--wide: 31rem"><figcaption>Buy more custard creams. Stop buying wafers<span>What biscuits cost, and how fast they go</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const tins = [['Custard creams', 12, 84, '90p, gone by ten'], ['Digestives', 30, 65, '£1.10, gone by lunch'], ['Rich tea', 9, 41, '75p, a day and a half'], ['Fig rolls', 38, 22, '£1.40, still there on Friday'], ['Shortbread', 62, 65, '£2.20, gone by eleven'], ['Florentines', 86, 84, '£3.50, gone by quarter past nine'], ['Pink wafers', 64, 22, '£2, nobody’s owned up'], ['Oatcakes', 82, 41, '£2.90, a week']];
chart(document.querySelector('.u-chart'), 366, w => { const tall = 336, x = v => 1 + v / 100 * (w - 2), y = v => 1 + (100 - v) / 100 * (tall - 2), mx = x(50), my = y(50); return [[1, 1, '#c8dc4b', 'Buy more', 12, 26, 'start'], [mx, 1, '#8ecbf5', 'Now and then', w - 12, 26, 'end'], [1, my, '#fff', 'Leave them', 12, tall - 14, 'start'], [mx, my, '#f2542d', 'Stop it', w - 12, tall - 14, 'end']].map(([a, b, k, name, tx, ty, side]) => `<rect class="q" x="${a}" y="${b}" width="${w / 2 - 1}" height="${tall / 2 - 1}" fill="${k}"/><text class="corner" x="${tx}" y="${ty}" text-anchor="${side}">${name}</text>`).join('') + tins.map(([name, c, f, tip]) => { const from = c < 50 ? 0 : w / 2, half = name.length * 3.9 + 8, tx = Math.max(from + half, Math.min(from + w / 2 - half, x(c))); return `<g class="b" data-tip="${tip}"><rect x="${tx - half}" y="${y(f) - 14}" width="${half * 2}" height="46" fill="transparent"/><circle cx="${x(c)}" cy="${y(f)}" r="8"/><text x="${tx}" y="${y(f) + 27}" text-anchor="middle">${name}</text></g>`; }).join('') + `<text class="ax" x="0" y="360">Cheap</text><text class="ax" x="${w}" y="360" text-anchor="end">Dear</text>`; });
</script>
```

## Correlation matrix
What goes up with what, and what goes down.
> Build the "does the rain matter?" grid for a seaside café.
- A big dot means they nearly always go together. A small one means hardly.
- Blue goes up together. Red goes the other way.
- Press a dot and it says it in a sentence you could say out loud.
- The names run down the slope, so each pair's only there once.
Avoid: 0.73 in every square, the same pair twice, saying that one causes the other.
Done: soup on the menu whenever it rains.
Also: relationships, pairs, correlogram, statistics
Stage: half 600
```html
<style>
/*kit*/
.u-correlation { --w: 27rem; } .u-correlation h3 { font-size: 1.75rem; } @media (max-width: 30rem) { .u-correlation h3 { min-height: 2.2em; } } .u-correlation .grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; margin: 14px 0; } .u-correlation .grid > * { display: grid; place-items: center; aspect-ratio: 1; padding: 0; border-radius: 9px; } .u-correlation .grid button { background: #fff; border: 2px solid #17191c; cursor: pointer; } .u-correlation .grid i { width: calc(var(--n) * 88%); aspect-ratio: 1; background: var(--k); border: 2px solid #17191c; border-radius: 50%; } .u-correlation [aria-pressed="true"] { background: #f8b62b; } .u-correlation .grid button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-correlation b { font-size: 1.0625rem; font-weight: 800; letter-spacing: -.02em; }
</style>
<section class="u-box u-correlation"><h3 role="status"></h3><div class="grid"></div><p>From 400 days of tills and weather.</p></section>
<script>
const things = ['Rain', 'Soup', 'Ices', 'Queue', 'Tips'], pairs = { '1,0': [.85, 'When it rains, they want soup'], '2,0': [-.9, 'When it rains, forget the ices'], '2,1': [-.7, 'Good soup day, bad ice day'], '3,0': [-.25, 'Rain hardly touches the queue'], '3,1': [.2, 'Soup doesn’t make a queue'], '3,2': [.7, 'More ices, longer queue'], '4,0': [-.5, 'They tip less in the rain'], '4,1': [-.2, 'Nobody tips for soup'], '4,2': [.6, 'They tip well for an ice'], '4,3': [-.45, 'Long queue, mean tips'] }, root = document.querySelector('.u-correlation'), grid = root.querySelector('.grid');
grid.innerHTML = things.map((name, r) => things.map((other, c) => { const p = pairs[`${r},${c}`]; return p ? `<button type="button" data-p="${r},${c}" style="--n: ${Math.sqrt(Math.abs(p[0]))}; --k: ${p[0] > 0 ? '#2f55e0' : '#f2542d'}" aria-label="${name} and ${other.toLowerCase()}"><i></i></button>` : r === c ? `<b>${name}</b>` : '<span></span>'; }).join('')).join('');
const pick = key => { grid.querySelectorAll('button').forEach(b => { b.ariaPressed = b.dataset.p === key; }); root.querySelector('h3').textContent = pairs[key][1]; }; grid.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick(b.dataset.p); }); pick('1,0');
</script>
```

## Confusion matrix
What it was, what it said, and where it goes wrong.
> Build the report card for an app that tells you which black bird that is.
- What it really was runs down. What the app said runs across.
- The slope down the middle is where it's right, and that's a different colour.
- The worst mistake's already picked out, and the heading says what it is.
- Press any square to hear it in words.
Avoid: "precision 0.71", a rainbow, hiding the mistakes under a single score.
Done: they teach it about jackdaws and leave the rest alone.
Also: classifier, accuracy, false positives, mistakes, model evaluation
Stage: half 580
```html
<style>
/*kit*/
.u-mixup { --w: 29rem; } .u-mixup h3 { font-size: 1.75rem; } .u-mixup p { text-wrap: balance; } @media (max-width: 30rem) { .u-mixup h3 { min-height: 2.2em; } } .u-mixup table { width: calc(100% + 10px); margin: 10px -5px 8px; border-collapse: separate; border-spacing: 5px; table-layout: fixed; } .u-mixup th { font-weight: 650; } .u-mixup tbody th { text-align: left; } .u-mixup thead tr:first-child th { font-weight: 500; text-align: left; } .u-mixup tr > :first-child { width: 5.2rem; } .u-mixup td { padding: 0; } .u-mixup td button { display: block; width: 100%; height: 58px; padding: 0; font: 800 1.25rem/1 var(--u-font); color: var(--c, #17191c); background: var(--k); border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-mixup td [aria-pressed="true"] { outline: 3px solid #17191c; outline-offset: 1px; } .u-mixup td button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; }
</style>
<section class="u-box u-mixup"><h3 role="status"></h3><table><thead><tr><td></td><th colspan="4" scope="colgroup">It said</th></tr><tr><td>It was</td></tr></thead><tbody></tbody></table><p>200 birds. It was right three times in four.</p></section>
<script>
const birds = ['Crow', 'Jackdaw', 'Rook', 'Raven'], got = [[41, 3, 5, 1], [19, 28, 2, 1], [6, 1, 42, 1], [9, 0, 2, 39]], many = { Crow: 'crows', Jackdaw: 'jackdaws', Rook: 'rooks', Raven: 'ravens' }, root = document.querySelector('.u-mixup'), body = root.querySelector('tbody'), head = root.querySelectorAll('thead tr')[1];
head.insertAdjacentHTML('beforeend', ['Crow', 'Jack', 'Rook', 'Raven'].map(b => `<th scope="col">${b}</th>`).join('')); body.innerHTML = got.map((row, r) => `<tr><th scope="row">${birds[r]}</th>${row.map((n, c) => { const k = r === c ? '#c8dc4b' : n > 12 ? '#f2542d' : n > 4 ? '#ffb7a0' : '#fff'; return `<td><button type="button" data-at="${r},${c}" style="--k: ${k}" aria-label="Was a ${birds[r].toLowerCase()}, said ${birds[c].toLowerCase()}: ${n}">${n}</button></td>`; }).join('')}</tr>`).join('');
const pick = key => { const [r, c] = key.split(',').map(Number), n = got[r][c]; body.querySelectorAll('button').forEach(b => { b.ariaPressed = b.dataset.at === key; }); root.querySelector('h3').textContent = r === c ? `It got ${n} of 50 ${many[birds[r]]} right` : n ? `It called ${n} ${n > 1 ? many[birds[r]] : birds[r].toLowerCase()} ${n > 1 ? many[birds[c]] : `a ${birds[c].toLowerCase()}`}` : `It’s never called a ${birds[r].toLowerCase()} a ${birds[c].toLowerCase()}`; }; body.addEventListener('click', event => { const k = event.target.dataset.at; if (k) pick(k); }); pick('1,0');
</script>
```

## Punch card
Which hour of which day, in dots.
> Build the "when's it quiet?" chart for a chip shop with one fryer.
- Days down, hours across. A bigger dot's a longer queue.
- The dots are sized by area, so twice as big looks twice as big.
- The best time's yellow and the worst time's red, and the heading has both.
- Point at a dot and it says how many people.
Avoid: 168 coloured squares, a 24-hour clock for chips, three shades of the same grey.
Done: Tuesdays at five get busier.
Also: week by hour, busy times, activity, popular times, bubble grid
Stage: half 540
```html
<style>
/*chart*/
.u-chart .d circle { fill: #17191c; } .u-chart .d.best circle { fill: #f8b62b; stroke: #17191c; stroke-width: 2.5; } .u-chart .d.worst circle { fill: #f2542d; stroke: #17191c; stroke-width: 2.5; } .u-chart .d.on rect { fill: #fff; } .u-chart .row { stroke: #17191c; stroke-opacity: .25; }
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>Go at five on a Tuesday. Not at six on a Friday<span>People in the chip shop, hour by hour</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const hours = ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9'], days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], long = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], shape = [30, 34, 14, 6, 9, 24, 44, 38, 20, 9], pull = [.5, .6, .7, .8, 1.9, 1.5, .6];
chart(document.querySelector('.u-chart'), 306, w => { const left = 42, dx = (w - left) / 10, dy = 38, size = Math.min(dx, dy) / 2 + .5; return days.map((day, r) => `<text x="0" y="${r * dy + 24}">${day}</text><path class="row" d="M${left} ${(r + 1) * dy}H${w}"/>` + hours.map((h, c) => { const n = r === 1 && c === 5 ? 5 : Math.round(shape[c] * pull[r] * (1 + ((r * 7 + c * 5) % 5 - 2) * .06)), kind = r === 1 && c === 5 ? 'best' : r === 4 && c === 6 ? 'worst' : '', cx = left + (c + .5) * dx, cy = r * dy + dy / 2; return `<g class="d ${kind}" data-tip="${long[r]} at ${h}: ${n}"><rect x="${cx - dx / 2}" y="${cy - dy / 2}" width="${dx}" height="${dy}" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="${Math.max(kind ? 6 : 2, Math.sqrt(n / 86) * size)}"/></g>`; }).join('')).join('') + hours.map((h, c) => `<text x="${left + (c + .5) * dx}" y="294" text-anchor="middle">${h}</text>`).join(''); });
</script>
```

## Wind rose
Which way it blows, and how hard.
> Build the wind picture for somebody deciding where to put a washing line.
- The petals point to where the wind comes from. A longer one's more days.
- Each petal's split into a breeze, a proper wind and hold your hat.
- North's at the top, like a map, and only the four big directions are written.
- Point at a petal and it says how many days in a hundred.
Avoid: a radar chart that joins the directions up, degrees, ten strengths.
Done: the washing line goes behind the shed.
Also: compass chart, wind direction, polar bars, weather, radial histogram
Stage: half 600
```html
<style>
/*chart*/
.u-chart .ring { fill: none; stroke: #17191c; stroke-opacity: .25; } .u-chart .petal path { stroke: #17191c; stroke-width: 1.5; stroke-linejoin: round; } .u-chart .petal.on path { stroke-width: 3.5; } .u-chart .dir { font-size: 1.125rem; font-weight: 850; text-anchor: middle; } .u-chart p { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 16px; margin: 12px 0 0; } .u-chart p i { display: inline-block; width: 18px; height: 18px; margin: 0 6px -3px 0; box-sizing: border-box; border: 1.5px solid #17191c; border-radius: 4px; }
</style>
<figure class="u-chart" style="--wide: 28rem"><figcaption>It’s nearly always from the south-west<span>Where the wind came from, every day for a year</span></figcaption><svg></svg><p><span><i style="background: #fff"></i>a breeze</span><span><i style="background: #f8b62b"></i>windy</span><span><i style="background: #f2542d"></i>hold your hat</span></p></figure>
<script>
/*tips-js*/
/*chart-js*/
const wind = [[3, 1, 0], [2, 1, 0], [3, 1, 0], [2, 0, 0], [3, 0, 0], [2, 1, 0], [2, 1, 0], [3, 1, 0], [3, 2, 1], [4, 5, 3], [6, 9, 7], [4, 6, 3], [3, 3, 1], [2, 2, 1], [2, 1, 0], [2, 1, 0]], names = ['North', 'North by east', 'North-east', 'East by north', 'East', 'East by south', 'South-east', 'South by east', 'South', 'South by west', 'South-west', 'West by south', 'West', 'West by north', 'North-west', 'North by west'], inks = ['#fff', '#f8b62b', '#f2542d'];
chart(document.querySelector('.u-chart'), 320, w => { const cx = w / 2, cy = 160, R = 132, k = R / 22.5, at = (a, r) => `${cx + Math.sin(a) * r} ${cy - Math.cos(a) * r}`; return [8, 15, 22].map(n => `<circle class="ring" cx="${cx}" cy="${cy}" r="${n * k}"/>`).join('') + wind.map((parts, i) => { const a = i * Math.PI / 8 - .17, b = a + .34; let from = 1.2; return `<g class="petal" data-tip="${names[i]}: ${parts[0] + parts[1] + parts[2]} days in 100">${parts.map((n, j) => { if (!n) return ''; const r0 = from * k, r1 = (from += n * .92) * k; return `<path fill="${inks[j]}" d="M${at(a, r0)}L${at(a, r1)}A${r1} ${r1} 0 0 1 ${at(b, r1)}L${at(b, r0)}A${r0} ${r0} 0 0 0 ${at(a, r0)}z"/>`; }).join('')}</g>`; }).join('') + [['N', 0], ['E', 1], ['S', 2], ['W', 3]].map(([d, q]) => { const [x, y] = at(q * Math.PI / 2, R + 14).split(' ').map(Number); return `<text class="dir" x="${x}" y="${y + 6}">${d}</text>`; }).join(''); });
</script>
```

## Parallel coordinates
Five things about five places, and one line each.
> Build the campsite chooser for people who can't agree on what matters.
- One upright for each thing that matters, and the best is always at the top.
- So a good one's a high line, and a dip's what you'd be putting up with.
- Pick a place and its line stands out. The heading says what the catch is.
- The best and worst are written at each end, in real words.
Avoid: thirty lines at once, a scale where up's sometimes bad, colours for all of them.
Done: they pick the dip they can live with.
Also: comparison, multi-criteria, profile chart, trade-offs, many dimensions
Stage: half 640
```html
<style>
/*chart*/
/*btn*/
@media (max-width: 30rem) { .u-chart figcaption { min-height: 3.5em; } } .u-chart .up { stroke: #17191c; stroke-width: 2; } .u-chart .way { fill: none; stroke: #17191c; stroke-opacity: .28; stroke-width: 3; stroke-linejoin: round; } .u-chart .best .way { stroke: #17191c; stroke-opacity: 1; stroke-width: 11; } .u-chart .best .way + .way { stroke: #f8b62b; stroke-width: 6; } .u-chart .best circle { fill: #f8b62b; stroke: #17191c; stroke-width: 2.5; } .u-chart .what { font-weight: 800; } .u-chart .pick { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; } .u-chart .pick .u-btn { --pad: 12px; } .u-chart .pick [aria-pressed="true"] { color: #17191c; background: #f8b62b; border-color: #17191c; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>Low<span>The nearer the top, the better</span></figcaption><svg></svg><div class="pick" role="group" aria-label="Campsite"></div></figure>
<script>
/*tips-js*/
/*chart-js*/
const about = [['Price', '£9', '£32'], ['Quiet', 'owls', 'lorries'], ['Pub', '2 min', '40 min'], ['Loos', '8', '1'], ['Midges', 'none', 'clouds']], sites = { 'Low Hall': [[1, .9, .4, 0, .6], 'It’s cheap and it’s quiet. It’s got one loo'], Riverside: [[.6, .55, .92, .45, .04], 'Lovely spot, if you don’t mind midges'], 'The Barn': [[0, .3, 1, 1, .95], 'Next to the pub, and you’ll pay for it'], 'High Trees': [[.35, .72, .74, .7, .82], 'Nothing wrong with it, for £24'], 'Long Meadow': [[.78, 1, 0, .3, .7], 'A long way from a pint. That’s the idea'] }, figure = document.querySelector('.u-chart'), row = figure.querySelector('.pick'); let on = 'Low Hall';
row.innerHTML = Object.keys(sites).map(s => `<button type="button" class="u-btn">${s}</button>`).join('');
const paint = chart(figure, 262, w => { const x = i => 26 + i / 4 * (w - 52), y = v => 214 - v * 166, line = v => `<path class="way" d="M${v.map((n, i) => `${x(i)} ${y(n)}`).join('L')}"/>`; return about.map(([what, top, low], i) => `<path class="up" d="M${x(i)} 42V220"/><text class="what" x="${x(i)}" y="14" text-anchor="middle">${what}</text><text x="${x(i)}" y="34" text-anchor="middle">${top}</text><text x="${x(i)}" y="238" text-anchor="middle">${low}</text>`).join('') + Object.entries(sites).filter(([s]) => s !== on).map(([, [v]]) => line(v)).join('') + `<g class="best">${line(sites[on][0])}${line(sites[on][0])}${sites[on][0].map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="8"/>`).join('')}</g>`; });
const show = () => { for (const b of row.children) b.ariaPressed = b.textContent === on; figure.querySelector('figcaption').firstChild.data = sites[on][1]; paint(); }; row.addEventListener('click', event => { if (event.target.matches('button')) { on = event.target.textContent; show(); } }); show();
</script>
```
