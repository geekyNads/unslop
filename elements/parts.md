---
title: Shares and links
order: 21
group: Data
intro: Charts for what something's made of, and what's joined to what. There are a few maps as well.
ink: green
cover: parliament-chart 520
---

## Parliament chart
Who's got the seats, and who'd need whom.
> Build the results page for a parish council election nobody won outright.
- One dot's one seat, in the shape of the room.
- Press a party and its seats light up. The big number adds them together.
- The heading says whether that's enough, or how many short you are.
- The seats stay where they are. Only the colour changes.
Avoid: a pie chart of a parliament, real parties' colours, a line at 50% with no words.
Done: people sit there working out who'd have to talk to Bill.
Also: hemicycle, seats, election, coalition, majority
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-parliament { --w: 32rem; } .u-parliament h3 { font-size: 1.75rem; } @media (max-width: 30rem) { .u-parliament h3 { min-height: 3.3em; } } .u-parliament svg { margin: 14px 0 10px; overflow: visible; } .u-parliament circle { stroke: var(--u-ink); stroke-width: 2.5; cursor: pointer; } .u-parliament circle:not(.in) { opacity: .38; } .u-parliament svg text { font: 850 68px/1 var(--u-font); letter-spacing: -.06em; text-anchor: middle; fill: var(--u-ink); } .u-parliament .who { display: flex; flex-wrap: wrap; gap: 6px; } .u-parliament .who .u-btn { --pad: 8px; flex: 1 1 auto; } .u-parliament .who i { width: 16px; height: 16px; background: var(--k); border: 2px solid #17191c; border-radius: 50%; } .u-box.u-parliament .who [aria-pressed="true"] { color: #fff; background: #17191c; border-color: #17191c; box-shadow: none; } .u-parliament .who [aria-pressed="true"] i { border-color: #fff; }
</style>
<section class="u-box u-parliament"><h3 role="status"></h3><svg viewBox="0 0 400 200" aria-hidden="true"></svg><div class="who" role="group" aria-label="Parties"></div></section>
<script>
const parties = [['Tea', 19, '#f2542d'], ['Cake', 8, '#f78fb3'], ['Walkers', 9, '#f8b62b'], ['Bells', 7, '#8ecbf5'], ['Bill', 4, '#fff']], win = 24, inside = new Set([0, 1]), root = document.querySelector('.u-parliament'), svg = root.querySelector('svg'), who = root.querySelector('.who'), seats = [[82, 8], [115, 10], [148, 13], [181, 16]].flatMap(([r, n]) => Array.from({ length: n }, (_, i) => ({ a: Math.PI * i / (n - 1), r }))).sort((p, q) => p.a - q.a || p.r - q.r); let at = 0; parties.forEach(([, n], p) => { for (let i = 0; i < n; i++) seats[at++].p = p; });
who.innerHTML = parties.map(([name, n, k], p) => `<button type="button" class="u-btn" data-p="${p}" style="--k: ${k}"><i></i>${name} ${n}</button>`).join('');
const and = all => all.length < 2 ? all.join('') : `${all.slice(0, -1).join(', ')} and ${all.at(-1)}`, show = () => { const sum = [...inside].reduce((a, p) => a + parties[p][1], 0), names = parties.filter((_, p) => inside.has(p)).map(([n]) => n), more = win - sum; svg.innerHTML = `${seats.map(s => `<circle data-p="${s.p}" class="${inside.has(s.p) ? 'in' : ''}" fill="${parties[s.p][2]}" cx="${200 - Math.cos(s.a) * s.r}" cy="${188 - Math.sin(s.a) * s.r}" r="12"/>`).join('')}<text x="200" y="190">${sum}</text>`; for (const b of who.children) b.ariaPressed = inside.has(+b.dataset.p); root.querySelector('h3').textContent = !sum ? 'It takes 24 seats out of 47 to run the place' : more > 0 ? `${and(names)} would need ${more} more` : `${and(names)} could run the place`; };
root.addEventListener('click', event => { const p = event.target.closest('[data-p]')?.dataset.p; if (p) { if (!inside.delete(+p)) inside.add(+p); show(); } }); show();
</script>
```

## Waffle chart
A hundred of something, coloured in.
> Build the "where your pound goes" picture for a pie shop's wall.
- A hundred pennies, because everybody knows what a penny is.
- Each part's a block of its own colour, in order, starting at the top.
- Press a part and its pennies stay bright. The heading says it in a sentence.
- Every part has its number of pence, so you can check it adds up.
Avoid: a pie chart (yes, we know), percentages with decimals, part of a penny.
Done: people stop asking why it's £4.
Also: square pie, hundred squares, parts of a whole, proportion, breakdown
Stage: half 600
```html
<style>
/*kit*/
.u-pound { --w: 32rem; display: grid; grid-template-columns: 1.15fr 1fr; gap: 14px 24px; align-items: center; } .u-pound h3 { grid-column: 1 / -1; font-size: 1.75rem; } .u-pound circle { stroke: #17191c; stroke-width: 2; } .u-pound .rim { fill: none; stroke-width: 1; stroke-opacity: .5; } .u-pound .dim { opacity: .36; } .u-pound button { display: flex; align-items: center; gap: 10px; width: 100%; height: 48px; padding: 0 4px; font: 650 1.0625rem/1 var(--u-font); color: inherit; background: none; border: 0; border-bottom: 1px solid; cursor: pointer; } .u-pound button i { width: 20px; height: 20px; background: var(--k); border: 2px solid #17191c; border-radius: 50%; } .u-pound button b { margin-left: auto; font-size: 1.25rem; font-weight: 850; } .u-pound [aria-pressed="true"] { font-weight: 850; } .u-pound button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 1px; } @media (max-width: 30rem) { .u-pound { grid-template-columns: 1fr; } .u-pound h3 { min-height: 2.2em; } .u-pound svg { width: 84%; } .u-pound button { height: 44px; } }
</style>
<section class="u-box u-pound"><h3 role="status"></h3><svg viewBox="0 0 280 280" aria-hidden="true"></svg><ul></ul></section>
<script>
const parts = [['Filling', 31, '#f2542d', 'of every pound is the filling'], ['Pastry', 22, '#f8b62b', 'of every pound is pastry'], ['Wages', 21, '#8ecbf5', 'of every pound is Mei and Tom’s'], ['Rent', 18, '#f78fb3', 'of every pound goes on the rent'], ['Us', 8, '#c8dc4b', 'of every pound is ours']], root = document.querySelector('.u-pound'), svg = root.querySelector('svg'), list = root.querySelector('ul');
list.innerHTML = parts.map(([name, n, k]) => `<li><button type="button" style="--k: ${k}"><i></i>${name}<b>${n}p</b></button></li>`).join(''); let at = 0; svg.innerHTML = parts.map(([, n, k]) => `<g>${Array.from({ length: n }, () => { const x = at % 10 * 28 + 14, y = Math.floor(at++ / 10) * 28 + 14; return `<circle cx="${x}" cy="${y}" r="12" fill="${k}"/><circle class="rim" cx="${x}" cy="${y}" r="8"/>`; }).join('')}</g>`).join(''); const rows = [...list.querySelectorAll('button')];
const pick = k => { rows.forEach((b, i) => { b.ariaPressed = i === k; svg.children[i].classList.toggle('dim', i !== k); }); root.querySelector('h3').textContent = `${parts[k][1]}p ${parts[k][3]}`; }; list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick(rows.indexOf(b)); }); pick(4);
</script>
```

## Pictogram
Count the cups.
> Build the "who drinks the tea?" chart for an office kitchen door.
- One drawing's one cup. Half a cup is half a drawing.
- They line up on the left, so a longer row's a bigger number.
- The number's at the end, for people who'd rather not count.
- Everybody's cup is the same size. Only how many changes.
Avoid: one giant cup for the biggest, little people icons, a cup that means 250.
Done: nobody needs to ask whose turn it is.
Also: isotype, icon chart, picture chart, unit chart, icon array
Stage: half 500
```html
<style>
/*chart*/
.u-chart .cup path { stroke: #17191c; stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round; } .u-chart .r text { font-size: 1.0625rem; font-weight: 750; } .u-chart .r .n { font-weight: 850; } .u-chart .r.on .body { fill: #f8b62b; } .u-chart .line { stroke: #17191c; stroke-opacity: .3; }
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>Bill drinks as much as Ruth, Ola and Mei<span>Cups of tea a day, and Joss</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const cups = [['Bill', 7, '#f2542d', 'Has made two of them'], ['Ruth', 3, '#fff', 'Makes all three'], ['Ola', 2.5, '#fff', 'One of them’s herbal'], ['Mei', 1.5, '#fff', 'Forgets the second one'], ['Joss', .5, '#fff', 'Was only being polite']], cup = ink => `<path fill="none" d="M29 9h4.5a6 6 0 0 1 0 12H28"/><path class="body" fill="${ink}" d="M3 5h26v14a8 8 0 0 1-8 8H11a8 8 0 0 1-8-8z"/><path fill="none" d="M2 32h29"/>`;
chart(document.querySelector('.u-chart'), 290, w => { const left = 50, step = Math.min(56, (w - left - 26) / 7), k = (step - 4) / 41; return `<clipPath id="u-half"><rect width="16" height="40"/></clipPath>` + cups.map(([name, n, ink, tip], i) => { const y = 6 + i * 57, x = j => left + j * step; return `<g class="r" data-tip="${tip}"><rect x="0" y="${y - 4}" width="${w}" height="54" fill="transparent"/><text x="0" y="${y + 27}">${name}</text>${Array.from({ length: Math.ceil(n) }, (_, j) => { return `<g class="cup" transform="translate(${x(j)} ${y + 22 - 18 * k}) scale(${k})" ${n - j < 1 ? 'clip-path="url(#u-half)"' : ''}>${cup(ink)}</g>`; }).join('')}<text class="n" x="${x(n) + 6}" y="${y + 27}">${n === .5 ? '½' : String(n).replace('.5', '½')}</text>${i < 4 ? `<path class="line" d="M0 ${y + 50}H${w}"/>` : ''}</g>`; }).join(''); });
</script>
```

## Sunburst
Rings of parts, and the parts of those parts.
> Build the "what's on the farm?" chart for a school visit.
- The middle's all of it. The first ring splits it, and the next ring splits that.
- Each piece's as wide as the ground it takes up.
- Names go inside the big pieces. The small ones say theirs when you point.
- Each family keeps one colour, a bit lighter as it goes out.
Avoid: five rings, slivers, names written round a curve.
Done: "it's mostly grass", which is correct.
Also: ring chart, multi-level pie, hierarchy, radial treemap, nested donut
Stage: half 600
```html
<style>
/*chart*/
.u-chart .bit { stroke: #17191c; stroke-width: 2; stroke-linejoin: round; } .u-chart .bit.on { stroke-width: 5; } .u-chart .in { font-weight: 750; text-anchor: middle; pointer-events: none; fill: #17191c; } .u-chart .all { font-size: 2.25rem; font-weight: 850; letter-spacing: -.05em; text-anchor: middle; } .u-chart .unit { text-anchor: middle; }
</style>
<figure class="u-chart" style="--wide: 28rem"><figcaption>It’s mostly grass, and it’s mostly for sheep<span>What 120 acres are used for</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const farm = [['Grass', ['#7fae3a', '#c8dc4b'], [['Sheep', 34], ['Cows', 18], ['Hay', 10]]], ['Crops', ['#f8b62b', '#fcd98a'], [['Barley', 20], ['Potatoes', 9], ['Kale', 5]]], ['Trees', ['#f2542d', '#ffb7a0'], [['Oaks', 9], ['Apples', 7]]], ['The rest', ['#8ecbf5', '#cfe8fb'], [['Nettles', 4], ['Pond', 3], ['House', 1]]]];
chart(document.querySelector('.u-chart'), 340, w => { const R = Math.min(166, w / 2 - 2), cx = w / 2, cy = 170, rings = [R * .32, R * .66, R], at = (a, r) => [cx + Math.sin(a) * r, cy - Math.cos(a) * r], arc = (a, b, r0, r1) => `M${at(a, r0)}L${at(a, r1)}A${r1} ${r1} 0 ${b - a > Math.PI ? 1 : 0} 1 ${at(b, r1)}L${at(b, r0)}A${r0} ${r0} 0 ${b - a > Math.PI ? 1 : 0} 0 ${at(a, r0)}z`, bit = (name, n, a, b, r0, r1, k) => { const mid = (r0 + r1) / 2, [x, y] = at((a + b) / 2, mid), turn = (a + b) / 2, s = Math.abs(Math.sin(turn)), c = Math.abs(Math.cos(turn)), wide = name.length * 8, fits = s * wide + c * 14 < r1 - r0 && c * wide + s * 14 < (b - a) * mid; return `<path class="bit" fill="${k}" data-tip="${name}: ${n} acre${n > 1 ? 's' : ''}" d="${arc(a, b, r0, r1)}"/>${fits ? `<text class="in" x="${x}" y="${y + 5}">${name}</text>` : ''}`; }; let a = 0; return farm.map(([name, [k, pale], kids]) => { const n = kids.reduce((s, c) => s + c[1], 0), from = a; const outer = kids.map(([kid, m]) => { const start = a; a += m / 120 * Math.PI * 2; return bit(kid, m, start, a, rings[1], rings[2], pale); }).join(''); return bit(name, n, from, a, rings[0], rings[1], k) + outer; }).join('') + `<text class="all" x="${cx}" y="${cy + 8}">120</text><text class="unit" x="${cx}" y="${cy + 27}">acres</text>`; });
</script>
```

## Circle packing
Everything in the shed, by how much of it there is.
> Build the shed inventory for somebody who's been told to have a clear-out.
- Each circle's a kind of thing. Its area's how many there are.
- They're gathered into groups, and each group's got a colour and a ring round it.
- Names go in the ones that are big enough. Point at the others.
- They're packed tight on their own, so there's no arranging to do.
Avoid: sizing by width (it lies), bubbles floating about, forty tiny ones.
Done: the cables go first.
Also: bubble chart, nested circles, packed bubbles, hierarchy, proportions
Stage: half 640
```html
<style>
/*chart*/
.u-chart .ring { fill: #fff; fill-opacity: .55; stroke: #17191c; stroke-width: 1.5; } .u-chart .c circle { fill: var(--k); stroke: #17191c; stroke-width: 2; } .u-chart .c.on circle { stroke-width: 5; } .u-chart .c text { font-weight: 750; text-anchor: middle; fill: #17191c; } .u-chart p { display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 14px 0 0; } .u-chart p i { display: inline-block; box-sizing: border-box; width: 18px; height: 18px; margin: 0 6px -3px 0; background: var(--k); border: 2px solid #17191c; border-radius: 50%; }
</style>
<figure class="u-chart" style="--wide: 30rem"><figcaption>It’s flowerpots and cables, mostly<span>What’s in the shed, counted on Sunday</span></figcaption><svg></svg><p></p></figure>
<script>
/*tips-js*/
/*chart-js*/
const shed = [['Garden', '#c8dc4b', [['Pots', 64], ['Canes', 41], ['Gnomes', 7], ['Forks', 3]]], ['Electrical', '#f8b62b', [['Cables', 52], ['Plugs', 17], ['Kettles', 4]]], ['Paint', '#f78fb3', [['Set solid', 26], ['Magnolia', 14], ['Blue', 6]]], ['Bikes', '#8ecbf5', [['Wheels', 11], ['Bells', 5], ['A whole bike', 1]]]], figure = document.querySelector('.u-chart');
const pack = all => { const put = []; for (const c of [...all].sort((p, q) => q.r - p.r)) { let best = put.length ? null : [0, 0]; if (put.length === 1) best = [put[0].r + c.r, 0]; for (const p of put) for (const q of put) { if (p === q || put.length < 2) continue; const d = Math.hypot(q.x - p.x, q.y - p.y), a = p.r + c.r, b = q.r + c.r, t = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(a * a - t * t); if (!(h >= 0)) continue; const x = p.x + ((q.x - p.x) * t - (q.y - p.y) * h) / d, y = p.y + ((q.y - p.y) * t + (q.x - p.x) * h) / d; if (put.every(o => Math.hypot(o.x - x, o.y - y) > o.r + c.r - .01) && (!best || Math.hypot(x, y) < Math.hypot(...best))) best = [x, y]; } put.push(Object.assign(c, { x: best[0], y: best[1] })); } let X = 0, Y = 0; const far = () => put.reduce((m, c) => Math.max(m, Math.hypot(c.x - X, c.y - Y) + c.r), 0); for (let k = .5; k > .001; k *= .97) { const f = put.find(c => Math.hypot(c.x - X, c.y - Y) + c.r >= far() - 1e-9); X += (f.x - X) * k; Y += (f.y - Y) * k; } const r = far(); for (const c of put) { c.x -= X; c.y -= Y; } return r; };
const groups = shed.map(([name, k, things]) => { const kids = things.map(([what, n]) => ({ what, n, r: Math.sqrt(n) + .35 })); return { name, k, kids, r: pack(kids) + .6 }; }), all = pack(groups.map(g => Object.assign(g, { r: g.r + .4 }))), box = groups.reduce((b, g) => [Math.min(b[0], g.x - g.r), Math.min(b[1], g.y - g.r), Math.max(b[2], g.x + g.r), Math.max(b[3], g.y + g.r)], [99, 99, -99, -99]);
figure.querySelector('p').innerHTML = shed.map(([name, k]) => `<span><i style="--k: ${k}"></i>${name}</span>`).join(''); chart(figure, 340, w => { const s = Math.min((w - 6) / (box[2] - box[0]), 334 / (box[3] - box[1])), X = x => w / 2 + (x - (box[0] + box[2]) / 2) * s, Y = y => 170 + (y - (box[1] + box[3]) / 2) * s; return groups.map(g => `<circle class="ring" cx="${X(g.x)}" cy="${Y(g.y)}" r="${(g.r - .4) * s}"/>${g.kids.map(c => { const r = (c.r - .35) * s; return `<g class="c" style="--k: ${g.k}" data-tip="${c.what}: ${c.n}"><circle cx="${X(g.x + c.x)}" cy="${Y(g.y + c.y)}" r="${r}"/>${r * 2 > c.what.length * 8.4 + 6 ? `<text x="${X(g.x + c.x)}" y="${Y(g.y + c.y) + 5}">${c.what}</text>` : ''}</g>`; }).join('')}`).join(''); });
</script>
```

## Chord wheel
Who does what for whom, all the way round.
> Build the "who makes the tea?" wheel for an office that keeps count.
- Everybody's got a slice of the edge. The ribbons are cups of tea.
- A ribbon's the colour of whoever made it, and as wide as how many.
- Pick somebody and only their ribbons stay lit.
- The heading says how many they've made, and how many they've had.
Avoid: nine people, ribbons that change width and don't say why, a rainbow.
Done: Bill gets up and puts the kettle on.
Also: chord chart, flows, relationships, circular, who with whom
Stage: half 660
```html
<style>
/*kit*/
/*btn*/
.u-chord-wheel { --w: 28rem; } .u-chord-wheel h3 { font-size: 1.75rem; } @media (max-width: 30rem) { .u-chord-wheel h3 { min-height: 2.2em; } } .u-chord-wheel svg { margin: 10px 0; } .u-chord-wheel .rib { stroke: #17191c; stroke-width: 1.5; stroke-linejoin: round; } .u-chord-wheel .rib.off { fill: #fff; fill-opacity: .4; stroke-opacity: .15; } .u-chord-wheel .edge { stroke: #17191c; stroke-width: 2.5; stroke-linejoin: round; } .u-chord-wheel text { font: 800 19px/1 var(--u-font); letter-spacing: -.02em; fill: var(--u-ink); } .u-chord-wheel .who { display: flex; gap: 6px; } .u-chord-wheel .who .u-btn { --pad: 4px; flex: 1; }
</style>
<section class="u-box u-chord-wheel"><h3 role="status"></h3><svg viewBox="0 0 400 360" aria-hidden="true"></svg><div class="who" role="group" aria-label="Whose tea?"></div></section>
<script>
const people = [['Ruth', '#f2542d'], ['Bill', '#2f55e0'], ['Ola', '#f8b62b'], ['Mei', '#f78fb3'], ['Joss', '#c8dc4b']], made = [[0, 9, 5, 4, 3], [1, 0, 0, 1, 0], [4, 5, 0, 3, 2], [3, 3, 4, 0, 1], [1, 2, 1, 1, 0]], root = document.querySelector('.u-chord-wheel'), svg = root.querySelector('svg'), who = root.querySelector('.who'), out = i => made[i].reduce((a, n) => a + n, 0), got = i => made.reduce((a, row) => a + row[i], 0), all = people.reduce((a, _, i) => a + out(i) + got(i), 0), k = (Math.PI * 2 - .3) / all, at = (a, r) => `${200 + Math.sin(a) * r} ${180 - Math.cos(a) * r}`; let on = 1, a = -.6; const ends = {}, edges = [];
people.forEach((_, i) => { const from = a; for (let s = 1; s < 5; s++) { const j = (i + 5 - s) % 5; for (const [key, n] of [[`${i}${j}a`, made[i][j]], [`${j}${i}b`, made[j][i]]]) { ends[key] = [a, a += n * k]; } } edges.push([from, a]); a += .06; }); who.innerHTML = people.map(([name], i) => `<button type="button" class="u-btn" data-i="${i}">${name}</button>`).join('');
const show = () => { const R = 128; let ribs = ['', '']; made.forEach((row, i) => row.forEach((n, j) => { if (!n) return; const [p, q] = ends[`${i}${j}a`], [s, t] = ends[`${i}${j}b`], lit = i === on || j === on; ribs[+lit] += `<path class="rib ${lit ? '' : 'off'}" fill="${people[i][1]}" d="M${at(p, R)}A${R} ${R} 0 0 1 ${at(q, R)}Q200 180 ${at(s, R)}A${R} ${R} 0 0 1 ${at(t, R)}Q200 180 ${at(p, R)}z"/>`; })); svg.innerHTML = ribs[0] + ribs[1] + edges.map(([p, q], i) => { const m = (p + q) / 2, big = q - p > Math.PI ? 1 : 0, [x, y] = at(m, 160).split(' '), side = Math.sin(m); return `<path class="edge" data-i="${i}" fill="${people[i][1]}" d="M${at(p, 132)}A132 132 0 ${big} 1 ${at(q, 132)}L${at(q, 148)}A148 148 0 ${big} 0 ${at(p, 148)}z"/><text x="${x}" y="${+y + 6 - Math.cos(m) * 5}" text-anchor="${side > .3 ? 'start' : side < -.3 ? 'end' : 'middle'}">${people[i][0]}</text>`; }).join(''); for (const b of who.children) b.ariaPressed = +b.dataset.i === on; const m = out(on); root.querySelector('h3').textContent = `${people[on][0]}’s had ${got(on)} cups and made ${m === 2 ? 'two' : m}`; };
root.addEventListener('click', event => { const i = event.target.closest('[data-i]')?.dataset.i; if (i) { on = +i; show(); } }); show();
</script>
```

## Venn diagram
Three circles, and who's in the middle.
> Build the "who can take the choir to Leeds?" picker for a minibus rota.
- Three questions, three circles. Where they cross, both are true.
- Every part's got a number in it. Press it and it says who they are.
- The part you've pressed is filled in, exactly its own shape.
- It starts on the middle, because that's what everybody came for.
Avoid: four circles, see-through colours that go brown, names squashed in the overlaps.
Done: it's Ruth. It's always Ruth.
Also: overlap, sets, intersection, in common, euler
Stage: half 600
```html
<style>
/*kit*/
.u-venn { --w: 27rem; } .u-venn h3 { font-size: 1.75rem; } @media (max-width: 30rem) { .u-venn h3 { min-height: 2.2em; } } .u-venn .rings { position: relative; margin-top: 12px; } .u-venn svg text { font: 750 19px/1 var(--u-font); fill: var(--u-ink); } .u-venn button { position: absolute; left: var(--x); top: var(--y); translate: -50% -50%; width: 48px; height: 48px; padding: 0; font: 850 1.5rem/1 var(--u-font); color: #17191c; background: none; border: 0; border-radius: 50%; cursor: pointer; } .u-venn button:focus-visible { outline: 3px solid #2f55e0; }
</style>
<section class="u-box u-venn"><h3 role="status"></h3><div class="rings"><svg viewBox="0 0 400 356" aria-hidden="true"><defs></defs><g class="fill"></g><g class="line" fill="none" stroke="#17191c" stroke-width="3"></g><text x="16" y="20">Drives</text><text x="384" y="20" text-anchor="end">Sings</text><text x="200" y="352" text-anchor="middle">Free on Friday</text></svg></div></section>
<script>
const rings = { a: [146, 128], b: [254, 128], c: [200, 222] }, r = 102, is = { a: 'drive', b: 'sing', c: 'come' }, parts = { a: [['Tom', 'Bill'], 98, 96], b: [['Mei', 'Joss', 'Ines'], 302, 96], c: [['Ola', 'Priya'], 200, 278], ab: [['Sam'], 200, 84], ac: [['Marnie'], 136, 196], bc: [['Pat', 'Lou'], 264, 196], abc: [['Ruth'], 200, 156] }, root = document.querySelector('.u-venn'), svg = root.querySelector('svg'), box = root.querySelector('.rings'), ring = (k, more = '') => `<circle cx="${rings[k][0]}" cy="${rings[k][1]}" r="${r}" ${more}/>`;
svg.querySelector('defs').innerHTML = 'abc'.split('').map(k => `<clipPath id="u-venn-${k}">${ring(k)}</clipPath>`).join('') + Object.keys(parts).map(key => `<mask id="u-venn-not-${key}"><rect width="400" height="356" fill="#fff"/>${'abc'.split('').filter(k => !key.includes(k)).map(k => ring(k, 'fill="#000"')).join('')}</mask>`).join(''); svg.querySelector('.line').innerHTML = 'abc'.split('').map(k => ring(k)).join('');
box.insertAdjacentHTML('beforeend', Object.entries(parts).map(([key, [who, x, y]]) => `<button type="button" data-k="${key}" style="--x: ${x / 4}%; --y: ${y / 3.56}%" aria-label="${[...key].map(k => is[k]).join(', ')}: ${who.length}">${who.length}</button>`).join('')); const and = all => all.length < 2 ? all.join('') : `${all.slice(0, -1).join(', ')} and ${all.at(-1)}`;
const pick = key => { const shape = [...key].reduce((inner, k) => `<g clip-path="url(#u-venn-${k})">${inner}</g>`, `<rect width="400" height="356" fill="#f8b62b" mask="url(#u-venn-not-${key})"/>`); svg.querySelector('.fill').innerHTML = 'abc'.split('').map(k => ring(k, 'fill="#fff"')).join('') + shape; box.querySelectorAll('button').forEach(b => { b.ariaPressed = b.dataset.k === key; }); const who = parts[key][0], can = and([...key].filter(k => k !== 'c').map(k => is[k])); root.querySelector('h3').textContent = key === 'abc' ? 'Only Ruth can do all three' : key === 'c' ? `${and(who)} are free, and that’s all` : `${and(who)} can ${can}${key.includes('c') ? ' and come' : ', but not on Friday'}`; }; box.addEventListener('click', event => { const k = event.target.dataset.k; if (k) pick(k); }); pick('abc');
</script>
```

## Polar area
Twelve slices, all the same width. The long ones are the bad ones.
> Build the "when do umbrellas break?" chart for a station's lost property office.
- Every month's the same slice of the circle, so it reads like a clock.
- How far out it goes is how many. It's worked out by area, so it doesn't boast.
- The worst month's a different colour, and it's in the heading.
- Point at a month and it says the number.
Avoid: calling it a pie, slices sized by width as well, twelve colours.
Done: they order the big bin for November.
Also: rose chart, coxcomb, Nightingale, circular bar, months of the year
Stage: half 600
```html
<style>
/*chart*/
.u-chart .m path { fill: #fff; stroke: #17191c; stroke-width: 2.5; stroke-linejoin: round; } .u-chart .m.top path { fill: #f8b62b; } .u-chart .m.on path { fill: #f2542d; } .u-chart .m text { font-size: 1.0625rem; font-weight: 800; text-anchor: middle; } .u-chart .rim { fill: none; stroke: var(--u-ink); stroke-opacity: .25; }
</style>
<figure class="u-chart" style="--wide: 28rem"><figcaption>November eats umbrellas<span>Broken ones, in the bin outside the station</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const bin = [38, 31, 27, 19, 8, 5, 6, 11, 17, 34, 61, 42], months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], most = Math.max(...bin);
chart(document.querySelector('.u-chart'), 350, w => { const R = Math.min(150, w / 2 - 22), cx = w / 2, cy = 175, at = (a, r) => [cx + Math.sin(a) * r, cy - Math.cos(a) * r]; return [20, 60].map(n => `<circle class="rim" cx="${cx}" cy="${cy}" r="${Math.sqrt(n / most) * R}"/><text x="${cx}" y="${cy + Math.sqrt(n / most) * R - 6}" text-anchor="middle">${n}</text>`).join('') + bin.map((n, i) => { const a = i * Math.PI / 6, b = a + Math.PI / 6, r = Math.sqrt(n / most) * R, [x, y] = at((a + b) / 2, R + 13); return `<g class="m ${n === most ? 'top' : ''}" data-tip="${months[i]}: ${n}"><path style="fill: transparent; stroke: none" d="M${cx} ${cy}L${at(a, R)}A${R} ${R} 0 0 1 ${at(b, R)}z"/><path d="M${cx} ${cy}L${at(a, r)}A${r} ${r} 0 0 1 ${at(b, r)}z"/><text x="${x}" y="${y + 6}">${months[i][0]}</text></g>`; }).join(''); });
</script>
```

## Marimekko chart
Wide for how much, tall for what kind.
> Build the "how do people pay?" chart for a cheesemonger with a stall and a website.
- Each column's as wide as that place's share of everything sold.
- Each is cut up by how they paid, so a bigger block really is more money.
- The names of the pieces are in the first column. The rest only need numbers.
- Point at a block and it says how much of the whole lot it is.
Avoid: gaps between the columns, more than about a dozen blocks, a legend.
Done: they keep the cash tin for the market and nowhere else.
Also: mosaic plot, mekko, stacked shares, variable width bars, two-way split
Stage: half 560
```html
<style>
/*chart*/
.u-chart .b rect { stroke: #17191c; stroke-width: 2; } .u-chart .b.on rect { stroke-width: 5; } .u-chart .b text { font-weight: 750; fill: #17191c; pointer-events: none; } .u-chart .top { font-size: 1.0625rem; font-weight: 850; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>Cash is only alive at the market<span>How people paid this year, by where they were</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const where = [['Shop', 45, { Card: 62, Phone: 28, Cash: 10 }], ['Market', 30, { Card: 19, Phone: 20, Cash: 61 }], ['Online', 25, { Card: 71, Phone: 29 }]], inks = { Card: '#8ecbf5', Phone: '#f78fb3', Cash: '#f8b62b' };
chart(document.querySelector('.u-chart'), 330, w => { let x = 1; return where.map(([name, share, ways], i) => { const wide = share / 100 * (w - 2), left = x; x += wide; let y = 42; return `<text class="top" x="${left + (i ? 6 : 0)}" y="13">${name}</text><text x="${left + (i ? 6 : 0)}" y="33">${share}%</text>` + Object.entries(ways).map(([way, n]) => { const high = n / 100 * 286, at = y; y += high; return `<g class="b" data-tip="${name}, ${way.toLowerCase()}: ${Math.round(share * n / 100)}% of all of it"><rect x="${left}" y="${at}" width="${wide}" height="${high}" fill="${inks[way]}"/><text x="${left + 10}" y="${at + 20}">${i ? '' : `${way} `}${n}%</text></g>`; }).join(''); }).join(''); });
</script>
```

## Dendrogram
What's like what, and how alike is alike.
> Build the family tree of eight cheeses for a counter that sorts them on shelves.
- The ones that join first are the most alike. The last join is the biggest difference.
- Slide the line, and everything to the right of it falls into groups.
- Each group gets a colour, all the way out to its leaves.
- The heading counts them and says what the split is.
Avoid: a tree lying on its back with sideways names, a distance scale, picking the number of groups for them.
Done: three shelves, and nobody argues.
Also: cluster tree, hierarchy, similarity, taxonomy, grouping
Stage: half 620
```html
<style>
/*chart*/
/*range*/
.u-chart .t { fill: none; stroke: #17191c; stroke-width: 2.5; stroke-linecap: square; } .u-chart .t.g { stroke: var(--k); stroke-width: 7; stroke-linejoin: round; stroke-linecap: round; } .u-chart .cut { stroke: #17191c; stroke-width: 2; stroke-dasharray: 2 6; stroke-linecap: round; } .u-chart .leaf { font-size: 1.0625rem; font-weight: 700; } .u-chart .u-range { width: calc(100% - 118px); margin-top: 4px; } @media (max-width: 30rem) { .u-chart figcaption { min-height: 4.6em; } }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>Three<span>Slide the line. Whatever joins to the right of it is one kind</span></figcaption><svg></svg><div class="u-range"><input type="range" min="2" max="96" value="46" aria-label="How alike they have to be"></div></figure>
<script>
/*tips-js*/
/*chart-js*/
const tree = [100, [70, [10, 'Brie', 'Camembert'], [24, 'Stilton', 'Roquefort']], [38, [14, 'Cheddar', 'Red Leicester'], [20, 'Cheshire', 'Wensleydale']]], inks = ['#f2542d', '#2f55e0', '#7b1832', '#b57a00', '#16794a', '#ab1c55', '#17191c', '#0d588e'], says = { 2: 'Two kinds: the soft ones and the hard ones', 3: 'Three kinds: creamy, blue and hard', 4: 'Four kinds, now crumbly’s on its own', 5: 'Five. Stilton and Roquefort have fallen out', 6: 'Six, and it’s getting silly', 7: 'Seven. Only Brie’s got a friend', 8: 'Eight cheeses. Eight kinds' }, figure = document.querySelector('.u-chart'), slide = figure.querySelector('input'); let groups;
const paint = chart(figure, 312, w => { const cut = 100 - slide.value, right = w - 132, x = h => right - h / 100 * (right - 14); let row = 0, out = ''; groups = 0; const walk = (node, up, ink) => { const leaf = typeof node === 'string', h = leaf ? 0 : node[0]; if (!ink && h <= cut && up > cut) ink = inks[groups++]; const kind = h2 => ink && h2 <= cut ? `class="t g" style="--k: ${ink}"` : 'class="t"'; let y; if (leaf) { y = 20 + row++ * 38; out += `<text class="leaf" x="${right + 14}" y="${y + 6}">${node}</text>`; } else { const a = walk(node[1], h, ink), b = walk(node[2], h, ink); y = (a + b) / 2; out += `<path ${kind(h)} d="M${x(h)} ${a}V${b}"/>`; } out += `<path ${kind(h)} d="M${x(h)} ${y}H${x(Math.min(up, ink ? cut : up))}"/>`; if (ink && up > cut) out += `<path class="t" d="M${x(cut)} ${y}H${x(up)}"/>`; return y; }; walk(tree, 100); return out + `<path class="cut" d="M${x(cut)} 0V312"/>`; });
const show = () => { slide.parentNode.style.setProperty('--at', (slide.value - 2) / 94); paint(); figure.querySelector('figcaption').firstChild.data = says[groups]; }; slide.addEventListener('input', show); show();
</script>
```

## Arc diagram
Who's in a scene with whom.
> Build the rehearsal planner for a village panto with eight parts.
- Everybody's in a list down the side. An arc joins two who share a scene.
- The thicker the arc, the more scenes they've got together.
- Press a name and only their arcs stay dark.
- The heading says who has to turn up when that person rehearses.
Avoid: a hairball, names at an angle, arcs on both sides.
Done: the goat comes to everything.
Also: links on a line, connections, relationships, network, who with whom
Stage: half 600
```html
<style>
/*kit*/
.u-arcs { --w: 26rem; } .u-arcs h3 { min-height: 2.2em; font-size: 1.75rem; } @media (max-width: 30rem) { .u-arcs h3 { min-height: 3.3em; } } .u-arcs .cast { display: grid; grid-template-columns: auto 1fr; margin-top: 12px; } .u-arcs li button { display: flex; align-items: center; justify-content: flex-end; gap: 10px; width: 100%; height: 44px; padding: 0; font: 600 1.125rem/1 var(--u-font); color: inherit; background: none; border: 0; cursor: pointer; } .u-arcs li button::after { content: ""; width: 14px; height: 14px; background: #fff; border: 2.5px solid #17191c; border-radius: 50%; } .u-arcs li button.with { font-weight: 800; } .u-arcs li button.with::after { background: #f8b62b; } .u-arcs li [aria-pressed="true"] { font-weight: 850; } .u-arcs li [aria-pressed="true"]::after { background: #f2542d; } .u-arcs li button:focus-visible { outline: 3px solid #2f55e0; } .u-arcs svg { width: 176px; height: 352px; fill: none; stroke: #17191c; } .u-arcs .off { stroke-opacity: .16; }
</style>
<section class="u-box u-arcs"><h3 role="status"></h3><div class="cast"><ul></ul><svg viewBox="0 0 176 352" aria-hidden="true"></svg></div></section>
<script>
const cast = ['Goat', 'Baker', 'Widow', 'Vicar', 'Bobby', 'Twins', 'Ghost', 'Cow'], links = [[0, 1, 5], [0, 2, 3], [0, 3, 4], [0, 4, 6], [0, 5, 2], [0, 6, 1], [0, 7, 2], [1, 2, 3], [2, 3, 5], [3, 4, 1], [4, 5, 4], [5, 7, 6], [1, 6, 2], [2, 6, 4]], root = document.querySelector('.u-arcs'), list = root.querySelector('ul'), and = all => all.length < 2 ? all.join('') : `${all.slice(0, -1).join(', ')} and ${all.at(-1)}`;
list.innerHTML = cast.map(name => `<li><button type="button">${name}</button></li>`).join(''); const rows = [...list.querySelectorAll('button')];
const pick = k => { const mine = links.filter(l => l[0] === k || l[1] === k), others = mine.map(([a, b]) => a === k ? b : a).sort((a, b) => a - b); rows.forEach((b, i) => { b.ariaPressed = i === k; b.className = others.includes(i) ? 'with' : ''; }); root.querySelector('svg').innerHTML = [...links].sort((p, q) => mine.includes(p) - mine.includes(q)).map(l => { const [a, b, n] = l, r = (b - a) * 22; return `<path class="${mine.includes(l) ? '' : 'off'}" stroke-width="${1 + n * 1.3}" d="M4 ${22 + a * 44}A${r} ${r} 0 0 1 4 ${22 + b * 44}"/>`; }).join(''); root.querySelector('h3').textContent = others.length === 7 ? `The ${cast[k].toLowerCase()} needs everybody` : `The ${cast[k].toLowerCase()} needs the ${and(others.map(i => cast[i].toLowerCase()))}`; }; list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick(rows.indexOf(b)); }); pick(0);
</script>
```

## Radial bars
How near each one got, going round.
> Build the end-of-season chart for an allotment that had plans.
- One ring each. They all start at the top and they'd all finish in the same place.
- The pale track's what they'd hoped for, so you can see what's missing.
- The name and the percentage are where the ring starts.
- Point at a ring for the real kilos.
Avoid: comparing rings by how long they look (the outside's always longer), eight rings, a hole with nothing in it.
Done: someone apologises to the marrows.
Also: circular bars, activity rings, concentric progress
Stage: half 600
```html
<style>
/*chart*/
.u-chart .r path { fill: none; stroke-linecap: round; } .u-chart .r .track { stroke: #fff; stroke-opacity: .7; } .u-chart .r .edge { stroke: #17191c; } .u-chart .r .bar { stroke: var(--k); } .u-chart .r.on .bar { stroke: #fff; } .u-chart .r text { font-size: 1rem; font-weight: 750; text-anchor: end; } .u-chart .end { stroke: #17191c; stroke-width: 2; } .u-chart .middle { font-weight: 850; font-size: 1.75rem; letter-spacing: -.05em; text-anchor: middle; }
</style>
<figure class="u-chart" style="--wide: 28rem"><figcaption>The marrows haven’t bothered<span>What we picked, against what we’d hoped for</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const crops = [['Kale', 22, 22, '#16794a'], ['Beans', 46, 50, '#f8b62b'], ['Leeks', 27, 38, '#8ecbf5'], ['Carrots', 16, 25, '#f2542d'], ['Marrows', 2, 12, '#f78fb3']];
chart(document.querySelector('.u-chart'), 316, w => { const R = Math.min(146, w / 2 - 12), cx = w / 2, cy = 158, at = (a, r) => `${cx + Math.sin(a) * r} ${cy - Math.cos(a) * r}`, arc = (f, r) => { const a = f * Math.PI * 1.5; return `M${at(0, r)}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${at(a, r)}`; }; return crops.map(([name, got, hoped, k], i) => { const r = R - i * 26, f = got / hoped; return `<g class="r" style="--k: ${k}" data-tip="${name}: ${got} kg of ${hoped}"><path class="track" stroke-width="20" d="${arc(1, r)}"/><path class="edge" stroke-width="20" d="${arc(f, r)}"/><path class="bar" stroke-width="15" d="${arc(f, r)}"/><text x="${cx - 17}" y="${cy - r + 6}">${name} ${Math.round(f * 100)}%</text></g>`; }).join('') + `<path class="end" d="M${cx - R - 12} ${cy + 1}H${cx - R + 4 * 26 + 12}"/>`; });
</script>
```

## UpSet plot
Which combinations, when three circles won't do.
> Build the "what goes on toast?" survey for a café that wants to shorten its menu.
- Each column's a combination. The dots say what's in it, and the bar says how many.
- The most popular's on the left, so the menu's the first four.
- Press a column and it says it like a person ordering.
- It works for five things, where a Venn diagram would be a cobweb.
Avoid: five overlapping circles, every possible combination, sideways labels.
Done: they take jam-on-its-own off the board.
Also: set intersections, combinations, overlap, matrix, venn alternative
Stage: half 600
```html
<style>
/*kit*/
.u-sets { --w: 30rem; } .u-sets h3 { min-height: 2.2em; font-size: 1.75rem; } .u-sets .plot { display: grid; grid-template-columns: auto repeat(7, 1fr); margin-top: 18px; } .u-sets .names { display: grid; grid-template-rows: 156px repeat(5, 34px); align-items: center; padding-right: 10px; font-weight: 650; } .u-sets .names p { grid-column: 1; } .u-sets button { position: relative; display: grid; grid-template-rows: 156px repeat(5, 34px); justify-items: center; align-items: center; padding: 0; font: 800 1.125rem/1 var(--u-font); color: inherit; background: none; border: 0; border-radius: 8px; cursor: pointer; } .u-sets button:focus-visible { outline: 3px solid #2f55e0; } .u-sets .bar { align-self: end; display: grid; justify-items: center; gap: 5px; width: 100%; padding-bottom: 8px; } .u-sets .bar i { width: min(36px, 78%); height: calc(var(--n) * 2.8px); background: #fff; border: 2px solid #17191c; border-radius: 4px 4px 0 0; } .u-sets [aria-pressed="true"] .bar i { background: #f8b62b; } .u-sets .dot { z-index: 1; width: 18px; height: 18px; background: #17191c; border-radius: 50%; } .u-sets .dot.no { width: 14px; height: 14px; background: #17191c26; } .u-sets [aria-pressed="true"] .dot:not(.no) { background: #f2542d; border: 2.5px solid #17191c; } .u-sets .join { position: absolute; top: calc(173px + var(--a) * 34px); bottom: calc(17px + (4 - var(--b)) * 34px); width: 4px; background: #17191c; }
</style>
<section class="u-box u-sets"><h3 role="status"></h3><div class="plot"><div class="names"><span></span></div></div></section>
<script>
const things = ['Butter', 'Jam', 'Beans', 'Cheese', 'Honey'], mixes = [[[0, 1], 44, 'Butter and jam. 44 of you, every morning'], [[0], 31, 'Only butter, thanks. 31 of you'], [[0, 4], 26, 'Butter and honey. 26 people, all sticky'], [[2, 3], 19, 'Beans and cheese, hold the butter. 19'], [[0, 2], 15, 'Beans on buttered toast. 15, all correct'], [[0, 2, 3], 9, 'Butter, beans and cheese. Nine heroes'], [[1], 4, 'Jam on dry toast. Four people, no reason given']], root = document.querySelector('.u-sets'), plot = root.querySelector('.plot');
plot.querySelector('.names').insertAdjacentHTML('beforeend', things.map(t => `<p>${t}</p>`).join('')); plot.insertAdjacentHTML('beforeend', mixes.map(([has, n]) => `<button type="button" aria-label="${has.map(i => things[i]).join(', ')}: ${n}"><span class="bar" style="--n: ${n}">${n}<i></i></span>${things.map((_, i) => `<span class="dot ${has.includes(i) ? '' : 'no'}"></span>`).join('')}<span class="join" style="--a: ${has[0]}; --b: ${has.at(-1)}"></span></button>`).join('')); const cols = [...plot.querySelectorAll('button')];
const pick = k => { cols.forEach((b, i) => { b.ariaPressed = i === k; }); root.querySelector('h3').textContent = mixes[k][2]; }; plot.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick(cols.indexOf(b)); }); pick(0);
</script>
```

## Choropleth map
Real shapes, shaded by how crowded they are, not how big.
> Build the "where are the sheep?" map of a farm with nine fields.
- Every field's its real shape and size. Darker means more sheep.
- You can shade it by how many there are, or by how many to the acre. The answer's a different field.
- Five shades and no more, with the numbers they stand for underneath.
- The number's written in the field too, so it isn't only the colour.
- Point at a field and it says how many sheep, on how many acres.
Avoid: only ever shading by the total, which just shows you the big fields. A rainbow. A key with decimals.
Done: the Paddock's gate's open, and nobody had to walk round counting.
Also: shaded map, density map, thematic map, map by area
Stage: half 640
```html
<style>
/*chart*/
/*btn*/
.u-chart figcaption { font-size: 1.75rem; } .u-chart path { fill: var(--k); stroke: #17191c; stroke-width: 3; stroke-linejoin: round; } .u-chart .on path { stroke-width: 6; } .u-chart svg text { font: 650 17px var(--u-font); fill: var(--t); text-anchor: middle; } .u-chart svg .n { font-size: 24px; font-weight: 850; } .u-chart ul { display: grid; grid-template-columns: repeat(5, 1fr); margin: 10px 0 14px; padding: 0; list-style: none; text-align: center; font-weight: 600; } .u-chart li::before { content: ""; display: block; height: 18px; margin: 0 -1px 4px; background: var(--k); border: 2px solid #17191c; } .u-chart .pick { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .u-chart .pick .u-btn { --pad: 6px; } @media (max-width: 26rem) { .u-chart figcaption { min-height: 6.9rem; } }
</style>
<figure class="u-chart" style="--wide: 28rem"><figcaption aria-live="polite"></figcaption><svg viewBox="0 0 400 300" role="group" aria-label="Nine fields"></svg><ul></ul><div class="pick"><button type="button" class="u-btn">Sheep</button><button type="button" class="u-btn">Sheep per acre</button></div></figure>
<script>
/*tips-js*/
const shades = ['#fffaf0', '#fcd9b0', '#f79a6b', '#f2542d', '#8f2408'], fields = [['Top Moor', 44, '20,36 150,14 226,40 214,128 116,150 12,140'], ['The Nook', 32, '226,40 310,16 300,112 214,128'], ['Far End', 12, '310,16 388,52 394,140 300,112'], ['Long Acre', 34, '12,140 116,150 128,284 36,276'], ['The Paddock', 33, '116,150 214,128 208,196 122,206'], ['The Chapel', 24, '122,206 208,196 222,290 128,284'], ['The Bank', 9, '214,128 300,112 306,206 208,196'], ['The Meadow', 17, '300,112 394,140 384,222 306,206'], ['Bottom Croft', 38, '208,196 306,206 384,222 352,286 222,290']].map(([name, sheep, shape]) => {
  // A thousand little squares of the drawing make an acre, so the sizes are the real ones.
  const at = shape.split(' ').map(p => p.split(',').map(Number)), acres = Math.abs(at.reduce((sum, [x, y], i) => { const [a, b] = at[(i + 1) % at.length]; return sum + x * b - a * y; }, 0)) / 2000, mid = i => at.reduce((sum, p) => sum + p[i], 0) / at.length; return { name, sheep, shape, acres, x: mid(0), y: mid(1) }; });
const ways = { Sheep: ['Top Moor’s got the most', 'Sheep in each field. It’s the biggest field, too.', f => f.sheep, n => Math.floor(n / 10), ['1–9', '10–19', '20–29', '30–39', '40 up']], 'Sheep per acre': ['It’s the Paddock that’s crowded', 'Sheep per acre. It should be three.', f => Math.round(f.sheep / f.acres), n => n - 1, ['1', '2', '3', '4', '5 up']] };
const root = document.querySelector('.u-chart'), svg = root.querySelector('svg'), pick = root.querySelector('.pick'); svg.innerHTML = fields.map(f => `<g data-tip="${f.name}: ${f.sheep} on ${Math.round(f.acres)} acres"><path d="M${f.shape}z"/><text x="${f.x}" y="${f.y - 6}">${f.name.replace('The ', '')}</text><text class="n" x="${f.x}" y="${f.y + 18}"></text></g>`).join('');
const show = way => { const [title, small, count, shade, key] = ways[way]; root.querySelector('figcaption').innerHTML = `${title}<span>${small}</span>`; fields.forEach((f, i) => { const n = count(f), k = Math.min(4, shade(n)), g = svg.children[i]; g.style.setProperty('--k', shades[k]); g.style.setProperty('--t', k > 3 ? '#fff' : '#17191c'); g.lastChild.textContent = n; }); root.querySelector('ul').innerHTML = key.map((k, i) => `<li style="--k: ${shades[i]}">${k}</li>`).join(''); for (const b of pick.children) { b.ariaPressed = b.textContent === way; b.classList.toggle('main', b.textContent === way); } };
pick.addEventListener('click', event => { if (event.target.matches('button')) show(event.target.textContent); }); show('Sheep per acre'); tips(root, svg)();
</script>
```

## Symbol map
Circles on a map, bigger where there's more.
> Build the puffin count for a small island with a ferry and a warden.
- A circle sits where they are, and its area's how many.
- The big ones have the number inside. The names are next to them.
- There's a key with two sizes, so you can judge the rest.
- Point at a circle and it says exactly.
Avoid: colouring in the whole island, circles sized by width, a pin for every puffin.
Done: the ferry goes to the north end.
Also: bubble map, proportional symbols, graduated circles, count by place
Stage: half 560
```html
<style>
/*chart*/
/*map*/
.u-chart .u-map { background: #8ecbf5; overflow: hidden; } .u-chart .land { fill: #fffaf0; stroke: #17191c; stroke-width: 2.5; stroke-linejoin: round; } .u-chart .hill { fill: none; stroke: #17191c; stroke-opacity: .25; stroke-width: 2; stroke-linecap: round; } .u-chart .c circle { fill: #f2542d; fill-opacity: .9; stroke: #17191c; stroke-width: 2.5; } .u-chart .c.on circle { fill: #f8b62b; } .u-chart .u-map text { font: 700 17px var(--u-font); fill: #17191c; } .u-chart .u-map .n { font-size: 20px; font-weight: 850; text-anchor: middle; } .u-chart .key circle { fill: none; stroke: #17191c; stroke-width: 2; }
</style>
<figure class="u-chart" style="--wide: 31rem"><figcaption>Half of them live on the North Stack<span>Puffins, counted from a boat in June</span></figcaption><svg class="u-map" viewBox="0 0 400 300"><path class="land" d="M112 94l16-24 30-8 18-24 40-4 20 18 28-2 22 16 34 8 26 26-10 28-20 12 18 20-38 14 40 14-6 18-28 10-24-4-12 20-32 14-28 4-20-16-28 2-22-14-14-18 6-18-22-18-10-28 12-20z"/><path class="hill" d="M150 160l22-24 50-8 34 20-4 34-40 18-44-8zM178 164l18-14 30 4 8 16-24 14-24-4z"/></svg></figure>
<script>
/*tips-js*/
const spots = [['North Stack', 4100, 206, 58, 'n'], ['The Gut', 1900, 294, 172, 'right'], ['Goat Ness', 1250, 328, 92, 'top'], ['Lighthouse', 620, 196, 236, 'n'], ['Long Geo', 300, 106, 118, 'left'], ['Harbour', 80, 118, 206, 'left']], figure = document.querySelector('.u-chart'), svg = figure.querySelector('svg'), size = n => Math.sqrt(n / 4100) * 44, commas = n => n.toLocaleString('en-GB');
svg.insertAdjacentHTML('beforeend', spots.map(([name, n, x, y, side]) => { const r = size(n), [tx, ty, anchor] = { n: [x, y + r + 18, 'middle'], top: [x, y - r - 8, 'middle'], right: [x + r + 7, y + 6, 'start'], left: [x - r - 7, y + 6, 'end'] }[side]; return `<g class="c" data-tip="${name}: ${commas(n)}"><circle cx="${x}" cy="${y}" r="${r}"/>${r > 28 ? `<text class="n" x="${x}" y="${y + 7}">${commas(n)}</text>` : ''}<text x="${tx}" y="${ty}" text-anchor="${anchor}">${name}</text></g>`; }).join('') + `<g class="key">${[2000, 500].map(n => `<circle cx="42" cy="${290 - size(n)}" r="${size(n)}"/>`).join('')}<text x="80" y="246">2,000</text><text x="80" y="284">500</text></g>`); tips(figure, svg)();
</script>
```

## Flow map
Where it goes, and how much of it.
> Build the milk round for a dairy with six customers and one van.
- Every line starts at the dairy. The thicker it is, the more crates are on it.
- The number's at the far end, where they get off.
- Press the other day and the lines swell and shrink to match.
- The heading says who's getting most of it.
Avoid: straight lines all through the same point, moving dots, arrows every inch.
Done: they load the van in the right order.
Also: movement map, origin and destination, spider map, routes, distribution
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*map*/
.u-flow { --w: 30rem; } .u-flow h3 { font-size: 1.75rem; } @media (max-width: 30rem) { .u-flow h3 { min-height: 2.2em; } } .u-flow .u-map { margin: 12px 0; } .u-flow .go { fill: none; stroke-linecap: round; transition: stroke-width .4s; } .u-flow .stop circle { fill: #fff; stroke: #17191c; stroke-width: 2.5; } .u-flow .stop .n { font-weight: 850; text-anchor: middle; } .u-flow .name { paint-order: stroke; stroke: #fffaf0; stroke-width: 5px; stroke-linejoin: round; } .u-flow .when { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } @media (prefers-reduced-motion: reduce) { .u-flow .go { transition: none; } }
</style>
<section class="u-box u-flow"><h3 role="status"></h3><svg class="u-map" viewBox="0 0 400 300" role="img" aria-label="The milk round"></svg><div class="when"><button type="button" class="u-btn">Monday</button><button type="button" class="u-btn">Saturday</button></div></section>
<script>
/*town-js*/
const days = { Monday: ['On a Monday, it’s mostly the school', [14, 6, 2, 1, 4, 5]], Saturday: ['On Saturday, it’s the café and the fête', [0, 12, 4, 10, 3, 5]] }, stops = [['School', 122, 138, 30], ['Café', 206, 60, -26], ['Pub', 218, 150, -20], ['Church', 350, 150, -46], ['Station', 112, 244, 44], ['Ruth’s', 250, 248, 30]], root = document.querySelector('.u-flow'), svg = root.querySelector('svg'), when = root.querySelector('.when'), from = [34, 62];
const lines = stops.map(([, x, y, bend], i) => { const dx = x - from[0], dy = y - from[1], d = Math.hypot(dx, dy); return `M${from}Q${(from[0] + x) / 2 + dy / d * bend * -1} ${(from[1] + y) / 2 + dx / d * bend} ${x} ${y}`; }); svg.innerHTML = town + ['#17191c', '#2f55e0'].map((k, layer) => lines.map((d, i) => `<path class="go" data-i="${i}" data-more="${layer ? 0 : 5}" stroke="${k}" d="${d}"/>`).join('')).join('') + stops.map(([name, x, y]) => `<g class="stop"><circle cx="${x}" cy="${y}" r="17"/><text class="n" x="${x}" y="${y + 6}"></text><text class="name" x="${x}" y="${y + 36}" text-anchor="middle">${name}</text></g>`).join('') + `<rect x="8" y="44" width="52" height="36" rx="7" fill="#f8b62b" stroke="#17191c" stroke-width="2.5"/><path d="M27 72V60l3-6v-3h8v3l3 6v12z" fill="#fff" stroke="#17191c" stroke-width="2.2" stroke-linejoin="round"/><text class="name" x="10" y="100">Dairy</text>`;
const show = day => { const [says, crates] = days[day]; root.querySelector('h3').textContent = says; svg.querySelectorAll('.go').forEach(p => { const n = crates[p.dataset.i]; p.style.strokeWidth = n ? n * 1.4 + +p.dataset.more : 0; }); svg.querySelectorAll('.n').forEach((t, i) => { t.textContent = crates[i]; }); for (const b of when.children) b.ariaPressed = b.textContent === day; }; when.addEventListener('click', event => { if (event.target.matches('button')) show(event.target.textContent); }); show('Monday');
</script>
```
