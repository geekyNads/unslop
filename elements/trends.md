---
title: Change over time
order: 20
group: Data
intro: Charts for things that move. Prices, positions, seasons and what might happen next.
ink: cobalt
cover: bump-chart 560
---

## Bump chart
Who's been top, week by week.
> Build the chart of which jam sold best each week at a village market.
- It shows places, not amounts. First is at the top and there are only five.
- Each line's thick enough to follow with your eye, and outlined where they cross.
- The number's in a dot at both ends, and the name's at the end.
- Point at one and the others fade, and it says where it started and finished.
Avoid: a table of positions, thin lines in five blues, a key you have to look back at.
Done: "damson came from third", said out loud.
Also: ranking over time, position chart, league positions, standings
Stage: half 500
```html
<style>
/*chart*/
.u-chart .run { transition: opacity .15s; } .u-chart .run path { fill: none; stroke-linecap: round; stroke-linejoin: round; } .u-chart svg:has(.on) .run:not(.on) { opacity: .25; } .u-chart .run circle { stroke: #17191c; stroke-width: 2.5; } .u-chart .run .n { font-weight: 800; text-anchor: middle; fill: var(--on); } .u-chart .name { font-weight: 750; font-size: 1.0625rem; letter-spacing: -.02em; }
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>Damson came from third and stayed top<span>Best-selling jam, week by week since May</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const jams = { Damson: [[3, 3, 2, 2, 1, 1, 1, 1], '#f78fb3'], Strawberry: [[1, 1, 1, 1, 2, 2, 3, 3], '#f2542d'], Quince: [[5, 5, 5, 4, 3, 3, 2, 2], '#f8b62b'], Marmalade: [[2, 2, 3, 3, 4, 4, 4, 5], '#fff'], Fig: [[4, 4, 4, 5, 5, 5, 5, 4], '#c8dc4b'] }, place = ['', 'first', 'second', 'third', 'fourth', 'last'];
chart(document.querySelector('.u-chart'), 296, w => { const left = 18, right = w - 112, x = i => left + i / 7 * (right - left), y = r => 20 + (r - 1) * 58; return Object.entries(jams).reverse().map(([name, [at, k]]) => { const d = at.map((r, i) => i ? `C${x(i - .5)} ${y(at[i - 1])} ${x(i - .5)} ${y(r)} ${x(i)} ${y(r)}` : `M${x(0)} ${y(r)}`).join(''); return `<g class="run" data-tip="${name}: started ${place[at[0]]}, finished ${place[at[7]]}"><path stroke="#17191c" stroke-width="16" d="${d}"/><path stroke="${k}" stroke-width="11" d="${d}"/>${[0, 7].map(i => `<circle cx="${x(i)}" cy="${y(at[i])}" r="16" fill="${k}"/><text class="n" style="--on: #17191c" x="${x(i)}" y="${y(at[i]) + 5.5}">${at[i]}</text>`).join('')}<text class="name" x="${right + 26}" y="${y(at[7]) + 6}">${name}</text></g>`; }).join('') + [0, 7].map(i => `<text x="${x(i)}" y="290" text-anchor="${i ? 'middle' : 'start'}" ${i ? '' : 'dx="-16"'}>${i ? 'Now' : 'May'}</text>`).join(''); });
</script>
```

## Slope chart
Then and now, and which way each one went.
> Build the "what people order" comparison for a café's tenth birthday.
- Two columns of numbers and a line between them. Nothing in the middle to read.
- Up is one colour and down's another, and the steepness says how much.
- The names are on the line's own end, so there's no key.
- The one that changed most is thicker, and it's in the heading.
Avoid: ten years of points when only two matter, two bar charts side by side, a % on every line.
Done: "oat milk came from nowhere", in one look.
Also: before and after, comparison, change, two points in time
Stage: half 520
```html
<style>
/*chart*/
.u-chart .s path { fill: none; stroke: var(--k); stroke-width: var(--t, 4); stroke-linecap: round; } .u-chart .s circle { fill: var(--k); stroke: var(--u-tint); stroke-width: 2.5; } .u-chart .s text { font-size: 1.0625rem; } .u-chart .s .n { font-weight: 800; } .u-chart .s.on path { --t: 9; } .u-chart .when { font-weight: 750; }
</style>
<figure class="u-chart"><figcaption>Oat milk came from nowhere<span>Cups a day, in our first year and our tenth</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const cups = [['Tea', 61, 48], ['Coffee', 44, 57], ['Squash', 30, 12], ['Cocoa', 21, 25], ['Oat milk', 2, 39]];
chart(document.querySelector('.u-chart'), 330, w => { const left = 104, right = w - (w > 420 ? 108 : 34), y = n => 318 - n / 64 * 282; return `<text class="when" x="${left}" y="12" text-anchor="middle">2016</text><text class="when" x="${right}" y="12" text-anchor="middle">2026</text>` + cups.map(([name, a, b]) => { const by = b - a; return `<g class="s" style="--k: ${by > 0 ? 'var(--u-accent)' : '#f2542d'}; --t: ${by > 30 ? 9 : 4}" data-tip="${name}: ${by > 0 ? `up ${by}` : `down ${-by}`}"><path stroke-opacity="0" style="--t: 26" d="M${left} ${y(a)}L${right} ${y(b)}"/><path d="M${left} ${y(a)}L${right} ${y(b)}"/><circle cx="${left}" cy="${y(a)}" r="7"/><circle cx="${right}" cy="${y(b)}" r="7"/><text x="${left - 40}" y="${y(a) + 6}" text-anchor="end">${name}</text><text class="n" x="${left - 14}" y="${y(a) + 6}" text-anchor="end">${a}</text><text class="n" x="${right + 14}" y="${y(b) + 6}">${b}</text>${w > 420 ? `<text x="${right + 40}" y="${y(b) + 6}">${name}</text>` : ''}</g>`; }).join(''); });
</script>
```

## Stream graph
A river of what people borrowed.
> Build the history wall for a library that lends more than books now.
- Every band's a kind of thing, and its thickness is how many.
- The bands are named inside, where they're fattest.
- It's for the shape of the story, so there's no scale up the side.
- Point at a band and it says when it was at its biggest.
Avoid: ten bands, a baseline for a chart that hasn't got one, reading exact numbers off it.
Done: you can see tapes arrive, and you can see them go.
Also: theme river, stacked area, flow over time, layers
Stage: wide 480
```html
<style>
/*chart*/
.u-chart .band { stroke: #17191c; stroke-width: 2; transition: opacity .15s; } .u-chart svg:has(.on) .band:not(.on) { opacity: .35; } .u-chart .in { font-size: 1.125rem; font-weight: 800; letter-spacing: -.02em; text-anchor: middle; pointer-events: none; }
</style>
<figure class="u-chart" style="--wide: 52rem"><figcaption>First tapes, then discs, and now it’s ladders<span>What the library’s lent, 1990 to 2026</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const lent = [['Tapes', [10, 22, 30, 26, 12, 4, 1, 0, 0, 0], '#f8b62b'], ['E-books', [0, 0, 0, 0, 1, 4, 14, 24, 26, 22], '#f78fb3'], ['Books', [60, 58, 55, 52, 48, 44, 40, 38, 36, 38], '#fffaf0'], ['Discs', [0, 2, 8, 20, 34, 36, 26, 14, 6, 2], '#8ecbf5'], ['Tools', [0, 0, 0, 0, 0, 2, 8, 18, 30, 42], '#f2542d']];
chart(document.querySelector('.u-chart'), 290, w => { const x = i => i / 9 * w, all = lent[0][1].map((_, i) => lent.reduce((a, l) => a + l[1][i], 0)), k = 250 / Math.max(...all); let base = all.map(n => 128 - n * k / 2); const bend = (pts, start) => pts.map(([px, py], i) => { if (!i) return `${start}${px} ${py}`; const [qx, qy] = pts[i - 1], m = (px + qx) / 2; return `C${m} ${qy} ${m} ${py} ${px} ${py}`; }).join(''); return lent.map(([name, n, ink]) => { const up = base, down = base = base.map((b, i) => b + n[i] * k), most = Math.max(...n), best = n.indexOf(most), at = Math.max(1, Math.min(8, best)); return `<path class="band" fill="${ink}" data-tip="${name}: most in ${1990 + best * 4}" d="${bend(up.map((y, i) => [x(i), y]), 'M')}${bend(down.map((y, i) => [x(i), y]).reverse(), 'L')}z"/><text class="in" x="${Math.min(x(at), w - name.length * 5.6 - 8)}" y="${(up[at] + down[at]) / 2 + 6}" style="fill: #17191c">${name}</text>`; }).join('') + [0, 3, 6, 9].map(i => `<text x="${x(i)}" y="284" text-anchor="${i ? i === 9 ? 'end' : 'middle' : 'start'}">${1990 + i * 4}</text>`).join(''); });
</script>
```

## Step chart
It stays the same, then it jumps.
> Build the "what a loaf's cost" chart for a baker who doesn't like putting it up.
- The line's flat until the day it changed. It never slopes.
- Every price is written where it starts, so there's no scale to read.
- Point at a step and it says how long it lasted.
- The heading's about the longest one.
Avoid: a sloping line that says it was £1.93 one Tuesday, dots, a scale in tens of pence.
Done: "she's only put it up five times", and that's the point.
Also: stair chart, price history, staircase, rate changes
Stage: half 460
```html
<style>
/*chart*/
.u-chart .line { fill: none; stroke: var(--u-accent); stroke-width: 5; stroke-linejoin: round; stroke-linecap: round; } .u-chart .under { fill: var(--u-accent); fill-opacity: .16; } .u-chart .hit { fill: transparent; } .u-chart .hit.on { fill: #f8b62b; } .u-chart .p { font-size: 1.0625rem; font-weight: 800; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>It was £1.60 for seven years<span>A large white from Ruth’s, since 1994</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const loaf = [[1994, .6], [1999, .75], [2004, 1.1], [2010, 1.6], [2017, 2.2], [2023, 3.1]], end = 2027, say = n => n < 1 ? `${Math.round(n * 100)}p` : `£${n.toFixed(2)}`, years = { 5: 'five years', 6: 'six years', 7: 'seven years' };
chart(document.querySelector('.u-chart'), 264, w => { const x = t => 3 + (t - 1994) / (end - 1994) * (w - 6), y = n => 236 - n / 3.3 * 206, till = i => loaf[i + 1]?.[0] ?? end, d = loaf.map(([t, n], i) => `${i ? 'V' : `M${x(t)} `}${y(n)}H${x(till(i))}`).join(''); return loaf.map(([t, n], i) => `<path class="hit" data-tip="${say(n)}, ${loaf[i + 1] ? `for ${years[till(i) - t]}` : 'so far'}" d="M${x(t)} ${y(n)}H${x(till(i))}V236H${x(t)}z"/>`).join('') + `<path class="under" pointer-events="none" d="${d}V236H${x(1994)}z"/><path class="line" pointer-events="none" d="${d}"/>` + loaf.map(([t, n], i) => `<text class="p" x="${loaf[i + 1] ? x(t) : w}" y="${y(n) - 11}" ${loaf[i + 1] ? '' : 'text-anchor="end"'}>${say(n)}</text>`).join('') + [1994, 2010, 2026].map((t, i) => `<text x="${x(t)}" y="258" text-anchor="${['start', 'middle', 'end'][i]}">${t}</text>`).join(''); });
</script>
```

## Horizon chart
Six charts in the space of two.
> Build the flood board for a valley with six gauges on one river.
- Each row's one gauge. When it gets too tall it folds down, and gets darker.
- Dark is high. You find the flood by looking for the dark bit.
- They share one clock, so you can watch it come down the valley.
- Point at a row and it says when it was highest, and how high.
Avoid: six lines in one box, six scales, folding it with no explanation underneath.
Done: "it took nine hours to get to the mill".
Also: folded area, dense time series, monitoring, many rows
Stage: half 540
```html
<style>
/*chart*/
.u-chart .b0 { fill: #b6c5f8; } .u-chart .b1 { fill: #6483ee; } .u-chart .b2 { fill: #14246b; } .u-chart .back { fill: #fff; } .u-chart .row { fill: none; stroke: #17191c; stroke-width: 1.5; } .u-chart .on .row { stroke-width: 4; } .u-chart p { display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 12px 0 0; } .u-chart p i { display: inline-block; width: 18px; height: 18px; margin: 0 6px -3px 0; border: 1.5px solid #17191c; border-radius: 4px; }
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>It took nine hours to get to the mill<span>The river at six gauges, Friday and Saturday</span></figcaption><svg></svg><p><span><i style="background: #b6c5f8"></i>normal</span><span><i style="background: #6483ee"></i>high</span><span><i style="background: #14246b"></i>over the bank</span></p></figure>
<script>
/*tips-js*/
/*chart-js*/
const gauges = ['Top weir', 'Ford', 'Church', 'Bridge', 'School', 'Old mill'].map((name, g) => ({ name, all: Array.from({ length: 97 }, (_, i) => { const t = i / 2, peak = 13 + g * 1.8; return .34 + .06 * Math.sin(t / 3 + g) + (.98 - g * .05) * Math.exp(-(((t - peak) / (t < peak ? 2.6 : 6.5)) ** 2)); }) }));
chart(document.querySelector('.u-chart'), 292, w => { const left = 76, x = i => left + i / 96 * (w - left - 1), high = 38; return gauges.map(({ name, all }, g) => { const top = g * 44 + 1, most = Math.max(...all), at = all.indexOf(most) / 2; return `<g data-tip="${name}: ${(most * 1.7).toFixed(1)} m, at ${Math.floor(at % 24)}:${at % 1 ? '30' : '00'}"><rect class="back" x="${left}" y="${top}" width="${w - left - 1}" height="${high}"/>${[0, 1, 2].map(b => `<path class="b${b}" d="M${left} ${top + high}${all.map((v, i) => `L${x(i)} ${top + high - Math.max(0, Math.min(1, v / .46 - b)) * high}`).join('')}L${x(96)} ${top + high}z"/>`).join('')}<rect class="row" x="${left}" y="${top}" width="${w - left - 1}" height="${high}"/><text x="0" y="${top + 25}">${name}</text></g>`; }).join('') + ['Friday', 'Saturday'].map((d, i) => `<text x="${x(i * 48)}" y="286">${d}</text>`).join(''); });
</script>
```

## Forecast fan
What's happened, then what might.
> Build the "how many ices will we sell?" chart for a van by a lake.
- What's happened is one line. What hasn't is a fan that gets wider.
- Dark is likely, pale is possible, and the words say so.
- There's a line at today, so nobody mixes the two up.
- The heading gives a range, not one number pretending to be sure.
Avoid: a dotted line that looks like a promise, "95% confidence interval", a fan with hard edges.
Done: they order for 90 and don't panic at 50.
Also: prediction, uncertainty, projection, confidence band, estimate
Stage: half 480
```html
<style>
/*chart*/
.u-chart .was { fill: none; stroke: var(--u-accent); stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; } .u-chart .fan { fill: var(--u-accent); } .u-chart .today { stroke: var(--u-ink); stroke-width: 2; stroke-dasharray: 2 5; stroke-linecap: round; } .u-chart .bold { font-weight: 750; } .u-chart .day { opacity: 0; } .u-chart .day.on { opacity: 1; } .u-chart .day path { stroke: var(--u-ink); stroke-width: 2; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>Somewhere from 50 to 90 a day next week<span>Ices sold a day</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const was = [22, 26, 24, 31, 28, 35, 46, 38, 41, 37, 44, 52, 61, 55], next = [58, 60, 63, 65, 68, 70, 72], wide = [6, 9, 12, 15, 17, 19, 21], days = 21;
chart(document.querySelector('.u-chart'), 280, w => { const left = 34, x = i => left + i / (days - 1) * (w - left - 4), y = n => 250 - n / 120 * 232, now = was.length - 1, fan = k => `<path class="fan" fill-opacity="${[.18, .28, .5][k]}" d="M${x(now)} ${y(was[now])}${next.map((n, i) => `L${x(now + 1 + i)} ${y(n + wide[i] * [2.1, 1.4, .7][k])}`).join('')}${next.map((n, i) => `L${x(now + 1 + i)} ${y(n - wide[i] * [2.1, 1.4, .7][k])}`).reverse().join('')}z"/>`; return [0, 40, 80, 120].map(n => `<path class="grid" d="M${left} ${y(n)}H${w}"/><text x="${left - 8}" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('') + [0, 1, 2].map(fan).join('') + `<path class="was" d="M${was.map((n, i) => `${x(i)} ${y(n)}`).join('L')}"/><path class="today" d="M${x(now)} 6V250"/><text class="bold" x="${x(now) - 8}" y="18" text-anchor="end">So far</text><text class="bold" x="${x(now) + 8}" y="18">Maybe</text><text x="${left}" y="274">Two weeks ago</text><text x="${w}" y="274" text-anchor="end">Next Sunday</text>` + Array.from({ length: days }, (_, i) => { const ahead = i - now - 1, n = ahead < 0 ? was[i] : next[ahead]; return `<g class="day" data-tip="${ahead < 0 ? `${n} sold` : `Probably ${Math.round(n - wide[ahead])} to ${Math.round(n + wide[ahead])}`}"><rect x="${x(i - .5)}" y="28" width="${x(1) - x(0)}" height="222" fill="transparent"/><path d="M${x(i)} ${y(n)}V250"/><circle cx="${x(i)}" cy="${y(n)}" r="6" fill="${ahead < 0 ? '#f2542d' : '#fff'}" stroke="#17191c" stroke-width="2"/></g>`; }).join(''); });
</script>
```

## Connected scatter
Two things at once, joined up in the order they happened.
> Build the price-and-sales story for a pie shop's tenth year.
- Across is the price, up is how many. The line's the years going by.
- The years are written on the turns, where something happened.
- It starts with a hollow dot and ends with a big one, so you know which way to read.
- Point at a dot for that year's two numbers.
Avoid: two scales on one line chart, a dot with no year, more than about a dozen points.
Done: "we got greedy in 2023", and the chart goes sideways.
Also: path chart, trajectory, two variables, time path
Stage: half 520
```html
<style>
/*chart*/
.u-chart .way { fill: none; stroke: var(--u-accent); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; } .u-chart .yr circle { fill: var(--u-accent); stroke: var(--u-tint); stroke-width: 2.5; } .u-chart .yr.on circle:last-of-type { fill: #f2542d; } .u-chart .yr .hit { fill: transparent; stroke: none; } .u-chart .yr text { font-weight: 800; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>We got greedy in 2023, and it showed<span>Pies sold a week, against what a pie cost</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const pies = [[2.2, 304, 0, 1.6], [2.4, 318], [2.6, 312], [2.9, 334, 0, -1], [2.95, 142, 0, 1.6], [3.1, 236], [3.4, 306, 0, -1], [3.9, 262, -1, .9], [4.35, 206, 0, 1.6], [4.3, 242], [3.95, 322, 1, 0]];
chart(document.querySelector('.u-chart'), 316, w => { const left = 38, x = p => left + (p - 2) / 2.6 * (w - left - 26), y = n => 276 - (n - 100) / 260 * 256, at = pies.map(([p, n]) => [x(p), y(n)]), d = at.map(([a, b], i) => { if (!i) return `M${a} ${b}`; const p0 = at[i - 2] ?? at[i - 1], p1 = at[i - 1], p3 = at[i + 1] ?? at[i], c = 6; return `C${p1[0] + (a - p0[0]) / c} ${p1[1] + (b - p0[1]) / c} ${a - (p3[0] - p1[0]) / c} ${b - (p3[1] - p1[1]) / c} ${a} ${b}`; }).join(''); return [100, 200, 300].map(n => `<path class="grid" d="M${left} ${y(n)}H${w}"/><text x="${left - 8}" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('') + [2, 3, 4].map(p => `<text x="${x(p)}" y="300" text-anchor="middle">£${p}</text>`).join('') + `<path class="way" d="${d}"/>` + pies.map(([p, n, dx, dy], i) => { const last = i === pies.length - 1; return `<g class="yr" data-tip="${2016 + i}: £${p.toFixed(2)}, ${n} a week"><circle class="hit" cx="${at[i][0]}" cy="${at[i][1]}" r="16"/><circle cx="${at[i][0]}" cy="${at[i][1]}" r="${last ? 11 : 6.5}" ${i ? '' : 'style="fill: var(--u-ground); stroke: var(--u-accent); stroke-width: 4"'}/>${dx === undefined ? '' : `<text x="${at[i][0] + dx * 14}" y="${at[i][1] + 5 + dy * 17}" text-anchor="${['end', 'middle', 'start'][dx + 1]}">${2016 + i}</text>`}</g>`; }).join(''); });
</script>
```

## Small multiples
Nine little charts, all to the same scale.
> Build the tomato results for nine people on one allotment.
- One chart each, and they're all the same size and the same scale.
- So you can compare any two without reading a number.
- The odd one out is a different colour, and the heading says why.
- Point at one for that person's best week.
Avoid: nine lines in one box, a different scale in each, a legend with nine names.
Done: you spot Joss's slugs before you've read a word.
Also: trellis, panel chart, grid of charts, facets, lattice
Stage: half 560
```html
<style>
/*chart*/
.u-chart .mini .fill { fill: var(--k); fill-opacity: .3; } .u-chart .mini .top { fill: none; stroke: var(--k); stroke-width: 3; stroke-linejoin: round; } .u-chart .mini .low { stroke: var(--u-ink); stroke-width: 1.5; } .u-chart .mini text { font-weight: 750; } .u-chart .mini circle { fill: #f8b62b; stroke: #17191c; stroke-width: 2; opacity: 0; } .u-chart .mini.on circle { opacity: 1; }
</style>
<figure class="u-chart" style="--wide: 31rem"><figcaption>Everybody’s came in August. Joss had slugs<span>Kilos of tomatoes a week, June to September</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const plots = [['Ola', 10, 9], ['Bill', 11, 13], ['Ruth', 10, 7], ['Mei', 11, 11], ['Tom', 12, 6], ['Joss', 3, 2.6], ['Ines', 10, 10], ['Priya', 11, 8.5], ['Marnie', 10, 12]].map(([name, peak, most], g) => ({ name, all: Array.from({ length: 18 }, (_, i) => Math.max(0, most * Math.exp(-(((i - peak) / (name === 'Joss' ? 1.6 : 2.9)) ** 2)) * (.88 + .12 * Math.sin(i * 2.3 + g)))) }));
chart(document.querySelector('.u-chart'), 330, w => { const gap = 16, wide = (w - gap * 2) / 3, high = 74; return plots.map(({ name, all }, g) => { const left = g % 3 * (wide + gap), low = Math.floor(g / 3) * 114 + 24 + high, x = i => left + i / 17 * wide, y = n => low - n / 13 * high, most = Math.max(...all), at = all.indexOf(most), d = all.map((n, i) => `${x(i)} ${y(n)}`).join('L'); return `<g class="mini" style="--k: ${name === 'Joss' ? '#f2542d' : 'var(--u-accent)'}" data-tip="${name}: ${most.toFixed(1)} kg, in ${['June', 'July', 'August', 'September'][Math.floor(at * 7 / 30.5)]}"><rect x="${left}" y="${low - high - 22}" width="${wide}" height="${high + 24}" fill="transparent"/><path class="fill" d="M${left} ${low}L${d}L${left + wide} ${low}z"/><path class="top" d="M${d}"/><path class="low" d="M${left} ${low}h${wide}"/><circle cx="${x(at)}" cy="${y(most)}" r="6"/><text x="${left}" y="${low - high - 8}">${name}</text></g>`; }).join(''); });
</script>
```

## Annotated chart
The line, and what was going on at the time.
> Build the visitor chart for a wool museum's trustees, who always ask "what happened there?"
- Three numbers sit on the line where something happened. The answers are underneath.
- Press either one and the other lights up.
- The notes are written by a person. They say why, not "a 38% increase".
- Three or four at most. The rest of the line is left alone.
Avoid: a note on every bump, arrows all over it, notes you only see if you hover.
Done: nobody asks what happened there.
Also: chart notes, event markers, callouts, story chart
Stage: half 640
```html
<style>
/*chart*/
.u-chart .line { fill: none; stroke: var(--u-accent); stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; } .u-chart .n circle { fill: #f8b62b; stroke: #17191c; stroke-width: 2.5; } .u-chart .n text { font-weight: 850; font-size: 1rem; text-anchor: middle; fill: #17191c; } .u-chart .n path { stroke: #17191c; stroke-width: 2; stroke-dasharray: 1 5; stroke-linecap: round; } .u-chart .n.now circle { fill: #f2542d; } .u-chart .n.now path { stroke-width: 3; stroke-dasharray: none; } .u-chart .n { cursor: pointer; } .u-chart ol { margin: 14px 0 0; padding: 0; list-style: none; } .u-chart li { border-top: 1px solid; } .u-chart li button { display: flex; gap: 12px; align-items: center; width: 100%; min-height: 58px; padding: 8px 4px; font: inherit; text-align: left; color: inherit; background: none; border: 0; cursor: pointer; } .u-chart li i { display: grid; place-items: center; flex: none; width: 30px; height: 30px; font-style: normal; font-weight: 850; color: #17191c; background: #f8b62b; border: 2px solid #17191c; border-radius: 50%; } .u-chart li [aria-pressed="true"] i { background: #f2542d; } .u-chart li b { display: block; font-weight: 750; } .u-chart li button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -2px; }
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>A goat got in, and visits doubled<span>People through the museum’s door, week by week</span></figcaption><svg></svg><ol></ol></figure>
<script>
/*tips-js*/
/*chart-js*/
const weeks = [64, 58, 71, 80, 76, 88, 204, 122, 96, 104, 98, 112, 118, 109, 121, 128, 119, 262, 318, 276, 241, 226, 214, 232, 219, 208, 226, 218, 262, 288, 301, 294, 312, 306, 320, 331], notes = [[6, 'Half-term', 'Every child in Dent came, twice.'], [18, 'The goat got in', 'It was on the news on the Tuesday.'], [28, 'The new café opened', 'They come for scones. They stay for the looms.']], figure = document.querySelector('.u-chart'), list = figure.querySelector('ol'); let on = 1;
list.innerHTML = notes.map(([, what, why], i) => `<li><button type="button"><i>${i + 1}</i><span><b>${what}</b>${why}</span></button></li>`).join('');
const paint = chart(figure, 250, w => { const left = 34, x = i => left + i / 35 * (w - left - 4), y = n => 238 - n / 380 * 226; return [0, 100, 200, 300].map(n => `<path class="grid" d="M${left} ${y(n)}H${w}"/><text x="${left - 8}" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('') + `<path class="line" d="M${weeks.map((n, i) => `${x(i)} ${y(n)}`).join('L')}"/>` + notes.map(([i], k) => `<g class="n ${k === on ? 'now' : ''}" data-k="${k}" data-tip="${weeks[i]} that week"><path d="M${x(i)} ${y(weeks[i])}V${y(0)}"/><circle cx="${x(i)}" cy="${y(weeks[i])}" r="14"/><text x="${x(i)}" y="${y(weeks[i]) + 5.5}">${k + 1}</text></g>`).join(''); }), pick = k => { on = k; [...list.children].forEach((li, i) => { li.firstChild.ariaPressed = i === on; }); paint(); };
list.addEventListener('click', event => { const li = event.target.closest('li'); if (li) pick([...list.children].indexOf(li)); }); figure.querySelector('svg').addEventListener('click', event => { const g = event.target.closest('.n'); if (g) pick(+g.dataset.k); }); pick(1);
</script>
```

## Zoomable chart
The whole year underneath. Whatever you're looking at on top.
> Build the car park counts for a village that floods with walkers.
- The little chart's the whole year, and the box on it is what you can see.
- Drag either edge, or drag the box along. The arrow keys work too.
- The heading's about the bit you're looking at, so it changes as you move.
- One press goes to the summer holidays, and one goes back to everything.
Avoid: pinching with nothing to say you can, zooming when they meant to scroll, losing your place.
Done: they find the day the wedding and the fell race clashed.
Also: brush, range selector, overview and detail, time range, pan and zoom chart
Stage: wide 560
```html
<style>
/*chart*/
/*btn*/
@media (max-width: 40rem) { .u-chart figcaption { min-height: 3.4em; } } .u-chart .bar { fill: var(--u-accent); } .u-chart .bar.top { fill: #f2542d; } .u-chart .bar.on { fill: #17191c; } .mini { position: relative; height: 64px; margin: 14px 0; touch-action: pan-y; cursor: grab; } .mini > svg { height: 64px; background: #fff; border: 2px solid #17191c; border-radius: 8px; } .mini .box { position: absolute; inset: 0 auto 0 calc(var(--a) * 100%); width: calc((var(--b) - var(--a)) * 100%); background: #f8b62b66; border: solid #17191c; border-width: 3px 0; } .mini button { position: absolute; top: 9px; left: calc(var(--at) * 100% - 14px); width: 28px; height: 46px; background: #f8b62b; border: 2px solid #17191c; border-radius: 7px; cursor: ew-resize; touch-action: none; } .mini button::before { content: ""; position: absolute; inset: 12px 8px; border: solid #17191c; border-width: 0 2px; } .mini button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .jump { display: flex; gap: 8px; }
</style>
<figure class="u-chart" style="--wide: 52rem"><figcaption></figcaption><svg></svg><div class="mini"><svg preserveAspectRatio="none" viewBox="0 0 365 100" aria-hidden="true"></svg><div class="box"></div><button type="button" role="slider" aria-label="From"></button><button type="button" role="slider" aria-label="To"></button></div><div class="jump"><button type="button" class="u-btn" data-to="201,245">Summer holidays</button><button type="button" class="u-btn" data-to="0,365">All of it</button></div></figure>
<script>
/*drag-js*/
/*tips-js*/
/*chart-js*/
const first = Date.UTC(2026, 0, 1), day = i => new Date(first + i * 864e5), say = (i, long) => day(i).toLocaleDateString('en-GB', { timeZone: 'UTC', day: 'numeric', month: long ? 'long' : 'short', ...long && { weekday: 'long' } }), cars = Array.from({ length: 365 }, (_, i) => { const d = day(i).getUTCDay(), end = d === 0 || d === 6; return i === 220 ? 312 : Math.round((22 + 62 * Math.exp(-(((i - 212) / 62) ** 2))) * (end ? 2.1 : 1) * (.8 + (i * 37 % 11) / 26)); }), figure = document.querySelector('.u-chart'), mini = figure.querySelector('.mini'), [from, to] = mini.querySelectorAll('button'); let a = 184, b = 236;
mini.firstChild.innerHTML = `<path fill="#2f55e0" d="${cars.map((n, i) => `M${i} 100V${100 - n / 3.3}h1V100z`).join('')}"/>`; figure.querySelector('figcaption').innerHTML = 'Cars<span></span>';
const paint = chart(figure, 220, w => { const left = 34, seen = cars.slice(a, b), most = Math.max(...seen), all = ticks(most, 4), band = (w - left) / seen.length, y = n => 192 - n / most * 180; return all.map(n => `<path class="grid" d="M${left} ${y(n)}H${w}"/><text x="${left - 8}" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('') + seen.map((n, i) => `<rect class="bar ${n === most ? 'top' : ''}" data-tip="${say(a + i)}: ${n}" x="${left + i * band}" y="${y(n)}" width="${Math.max(1, band - Math.min(3, band * .25))}" height="${192 - y(n)}" rx="${band > 9 ? 2 : 0}"/>`).join('') + `<text x="${left}" y="214">${say(a)}</text><text x="${w}" y="214" text-anchor="end">${say(b - 1)}</text>`; });
const show = () => { mini.style.setProperty('--a', a / 365); mini.style.setProperty('--b', b / 365); [[from, a, 0, b - 7], [to, b, a + 7, 365]].forEach(([el, v, min, max], i) => { el.style.setProperty('--at', v / 365); Object.assign(el, { ariaValueNow: v, ariaValueMin: min, ariaValueMax: max, ariaValueText: say(v - i, true) }); }); const seen = cars.slice(a, b), most = Math.max(...seen), h = figure.querySelector('figcaption'); h.firstChild.data = `${most} cars on ${say(a + seen.indexOf(most), true)}`; h.lastChild.textContent = `The busiest day from ${say(a)} to ${say(b - 1)}`; paint(); }, set = (p, q) => { a = Math.round(p); b = Math.round(q); show(); }, keep = (v, lo, hi) => Math.max(lo, Math.min(hi, v)); let was;
drag(mini, (event, down) => { const by = (event.clientX - down.clientX) / mini.clientWidth * 365; if (down.target === from) set(keep(was[0] + by, 0, b - 7), b); else if (down.target === to) set(a, keep(was[1] + by, a + 7, 365)); else { const p = keep(was[0] + by, 0, 365 - was[1] + was[0]); set(p, p + was[1] - was[0]); } }, () => { was = [a, b]; });
mini.addEventListener('keydown', event => { const by = { ArrowRight: 7, ArrowUp: 7, ArrowLeft: -7, ArrowDown: -7 }[event.key]; if (!by) return; event.preventDefault(); event.target === from ? set(keep(a + by, 0, b - 7), b) : set(a, keep(b + by, a + 7, 365)); }); figure.querySelector('.jump').addEventListener('click', event => { const t = event.target.dataset.to; if (t) set(...t.split(',')); }); show();
</script>
```

## Burn-down chart
How much is left, and whether you'll make it.
> Build the "will the hall be ready for the fair?" chart for nine volunteers.
- It counts jobs left, so good news goes down.
- What's happened is solid. What's likely is dotted, and it lands on a day.
- Move the slider to see what an extra pair of hands would do.
- The heading says early or late, and by how many days.
Avoid: a straight "ideal" line that shames everybody, story points, a chart that only a manager can read.
Done: someone texts their brother-in-law.
Also: sprint, remaining work, project progress, countdown to done
Stage: half 560
```html
<style>
/*chart*/
/*range*/
.u-chart .line { fill: none; stroke: var(--u-accent); stroke-width: 5; stroke-linejoin: round; stroke-linecap: round; } .u-chart .likely { stroke: var(--k); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 1 11; } .u-chart .fair { fill: #f8b62b; } .u-chart .land { fill: var(--k); stroke: #17191c; stroke-width: 2.5; } .u-chart .bold { font-weight: 800; } .u-chart .hit { fill: transparent; } .u-chart label { display: block; margin-top: 12px; font-weight: 650; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>Days<span>Jobs left before the fair on the 20th</span></figcaption><svg></svg><label></label><div class="u-range"><input type="range" min="1" max="6" step=".5" value="2.5" aria-label="Jobs a day from here"></div></figure>
<script>
/*tips-js*/
/*chart-js*/
const left = [46, 44, 44, 40, 37, 37, 31, 29, 28, 24], figure = document.querySelector('.u-chart'), pace = figure.querySelector('input'), days = 24, fair = 20;
const paint = chart(figure, 250, w => { const l = 30, x = d => l + (d - 1) / (days - 1) * (w - l - 10), y = n => 220 - n / 50 * 206, now = left.length, done = now + left.at(-1) / pace.value, ok = Math.ceil(done) < fair, end = Math.min(days, done), rest = left.at(-1) - (end - now) * pace.value; return `<rect class="fair" x="${x(fair) - (x(2) - x(1)) / 2}" y="6" width="${x(2) - x(1)}" height="214"/>` + [0, 20, 40].map(n => `<path class="grid" d="M${l} ${y(n)}H${w}"/><text x="${l - 8}" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('') + `<path class="likely" style="--k: ${ok ? '#16794a' : '#d13f1b'}" d="M${x(now)} ${y(left.at(-1))}L${x(end)} ${y(rest)}"/><path class="line" d="M${left.map((n, i) => `${x(i + 1)} ${y(n)}`).join('L')}"/>${done <= days ? `<circle class="land" style="--k: ${ok ? '#c8dc4b' : '#f2542d'}" cx="${x(done)}" cy="${y(0)}" r="9"/>` : ''}${left.map((n, i) => `<rect class="hit" data-tip="The ${i + 1}${['st', 'nd', 'rd'][i] ?? 'th'}: ${n} left" x="${x(i + .5)}" y="${y(n) - 14}" width="${x(2) - x(1)}" height="${234 - y(n)}"/>`).join('')}<text x="${x(1)}" y="244">1st</text><text class="bold" x="${x(now)}" y="244" text-anchor="middle">Today</text><text class="bold" x="${x(fair)}" y="244" text-anchor="middle">Fair</text>`; });
const show = () => { pace.parentNode.style.setProperty('--at', (pace.value - 1) / 5); const done = Math.ceil(left.length + left.at(-1) / pace.value), by = fair - 1 - done, n = Math.abs(by), days = n === 1 ? 'a day' : `${n} days`; figure.querySelector('figcaption').firstChild.data = by === 0 ? 'Done the day before. Just' : by > 0 ? `Done with ${days} to spare` : `You’ll be ${days} late`; figure.querySelector('label').textContent = `If you do ${pace.value.replace('.5', '½')} a day from here`; paint(); }; pace.addEventListener('input', show); show();
</script>
```

## Control chart
Which wobbles matter, and which are just Tuesday.
> Build the loaf-weight log for a bakery that has to be fair to everyone.
- The band's normal. Anything inside it is nobody's fault.
- Only what's outside is marked, and it's a different shape as well as colour.
- Press one and it says what went wrong, because someone wrote it down.
- The dashed line's the middle, so you'd see it if it started to creep.
Avoid: an alarm every morning, "UCL" and "LCL", red and green dots.
Done: they stop fiddling with the scales.
Also: quality, limits, process, out of range, variation, SPC
Stage: half 540
```html
<style>
/*chart*/
.u-chart .ok { fill: #fff; } .u-chart .mid { stroke: #17191c; stroke-width: 1.5; stroke-dasharray: 5 5; } .u-chart .edge { stroke: #17191c; stroke-width: 1.5; } .u-chart .line { fill: none; stroke: var(--u-accent); stroke-width: 2.5; } .u-chart .d .dot { fill: var(--u-accent); } .u-chart .d.odd { cursor: pointer; } .u-chart .d.odd .dot { fill: #f2542d; stroke: #17191c; stroke-width: 2.5; } .u-chart .d.now .dot { stroke-width: 5; } .u-chart .d .hit { fill: transparent; } .u-chart p { margin: 14px 0 0; padding: 12px 14px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 10px; } .u-chart p b { display: block; } @media (max-width: 30rem) { .u-chart p { min-height: 4.2em; } }
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>Only two were odd. The rest is just baking<span>One loaf weighed each morning, in grams</span></figcaption><svg></svg><p role="status"></p></figure>
<script>
/*tips-js*/
/*chart-js*/
const loaves = [803, 796, 811, 799, 792, 806, 814, 798, 836, 801, 795, 808, 790, 802, 809, 797, 762, 794, 805, 799, 812, 803, 796, 807], mid = 801, give = 24, why = { 8: ['836 g on the 9th', 'Tom was talking about the football.'], 16: ['762 g on the 17th', 'The dough divider was jammed. Mended by ten.'] }, figure = document.querySelector('.u-chart'); let on = 16;
const paint = chart(figure, 240, w => { const left = 38, right = w - 6, x = i => left + 8 + i / 23 * (right - left - 16), y = g => 14 + (850 - g) / 100 * 200; return `<rect class="ok" x="${left}" y="${y(mid + give)}" width="${right - left}" height="${give * 4}"/>` + [mid + give, mid - give].map(g => `<path class="edge" d="M${left} ${y(g)}H${right}"/><text x="${left - 7}" y="${y(g) + 5}" text-anchor="end">${g}</text>`).join('') + `<path class="mid" d="M${left} ${y(mid)}H${right}"/><path class="line" d="M${loaves.map((g, i) => `${x(i)} ${y(g)}`).join('L')}"/>` + loaves.map((g, i) => { const odd = Math.abs(g - mid) > give, cx = x(i), cy = y(g); return `<g class="d ${odd ? 'odd' : ''} ${i === on ? 'now' : ''}" data-i="${i}" data-tip="${g} g"><rect class="hit" x="${cx - 13}" y="${cy - 16}" width="26" height="32"/>${odd ? `<path class="dot" d="M${cx} ${cy - 13}l13 13-13 13-13-13z"/>` : `<circle class="dot" cx="${cx}" cy="${cy}" r="4.5"/>`}</g>`; }).join('') + `<text x="${left}" y="234">The 1st</text><text x="${right}" y="234" text-anchor="end">The 24th</text>`; });
const show = () => { figure.querySelector('p').innerHTML = `<b>${why[on][0]}</b>${why[on][1]}`; paint(); }, svg = figure.querySelector('svg'); svg.addEventListener('click', event => { const i = event.target.closest('.odd')?.dataset.i; if (i) { on = +i; show(); } }); svg.addEventListener('keydown', event => { if (event.key === 'Enter') { on = on === 8 ? 16 : 8; show(); } }); show();
</script>
```

## Difference chart
Who was ahead, and by how much.
> Build the "us and the café over the road" chart for a tearoom.
- Two lines, and the gap between them is filled in.
- The gap's in the colour of whoever was winning.
- Where they cross is where you look, so there's a dot on it.
- Point at a month and it says who was ahead, and by what.
Avoid: a separate chart of the difference, a legend for two lines, filling right down to nought.
Done: the thing that matters has a shape, not a number.
Also: gap chart, two lines, comparison over time, ahead and behind
Stage: half 480
```html
<style>
/*chart*/
.u-chart .us { --k: var(--u-accent); } .u-chart .them { --k: #f2542d; } .u-chart .gap { fill: var(--k); fill-opacity: .4; } .u-chart .line { fill: none; stroke: var(--k); stroke-width: 4.5; stroke-linejoin: round; stroke-linecap: round; } .u-chart .name { font-size: 1.0625rem; font-weight: 800; } .u-chart .cross { fill: #f8b62b; stroke: #17191c; stroke-width: 2.5; } .u-chart .m { opacity: 0; } .u-chart .m.on { opacity: 1; } .u-chart .m path { stroke: #17191c; stroke-width: 3; }
</style>
<figure class="u-chart" style="--wide: 32rem"><figcaption>We’ve been ahead since May<span>Pots of tea a day, us and them over the road</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const us = [38, 36, 41, 44, 52, 61, 70, 78, 69, 64, 60, 66], them = [52, 55, 53, 51, 49, 46, 52, 55, 50, 44, 41, 46], months = 'JFMAMJJASOND', names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
chart(document.querySelector('.u-chart'), 272, w => { const left = 30, right = w - 48, x = i => left + i / 11 * (right - left), y = n => 238 - (n - 20) / 65 * 226, fill = ['', '']; let cross = ''; us.slice(1).forEach((_, i) => { const d = us[i] - them[i], e = us[i + 1] - them[i + 1], p = [[x(i), y(us[i])], [x(i), y(them[i])]], q = [[x(i + 1), y(us[i + 1])], [x(i + 1), y(them[i + 1])]]; if (d * e < 0) { const t = d / (d - e), m = [x(i + t), y(us[i] + (us[i + 1] - us[i]) * t)]; fill[+(d < 0)] += `M${p[0]}L${m}L${p[1]}z`; fill[+(e < 0)] += `M${q[0]}L${m}L${q[1]}z`; cross += `<circle class="cross" cx="${m[0]}" cy="${m[1]}" r="8"/>`; } else fill[+(d + e < 0)] += `M${p[0]}L${q[0]}L${q[1]}L${p[1]}z`; }); return [20, 40, 60, 80].map(n => `<path class="grid" d="M${left} ${y(n)}H${right}"/><text x="${left - 7}" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('') + [['us', us, 'Us', 0], ['them', them, 'Them', 1]].map(([k, all, name, i]) => `<g class="${k}"><path class="gap" d="${fill[i]}"/><path class="line" d="M${all.map((n, j) => `${x(j)} ${y(n)}`).join('L')}"/><text class="name" x="${right + 8}" y="${y(all[11]) + 6}">${name}</text></g>`).join('') + cross + us.map((n, i) => `<g class="m" data-tip="${names[i]}: ${n > them[i] ? `us, by ${n - them[i]}` : `them, by ${them[i] - n}`}"><rect x="${x(i - .5)}" y="10" width="${x(1) - x(0)}" height="228" fill="transparent"/><path d="M${x(i)} ${y(n)}V${y(them[i])}"/></g>`).join('') + [...months].map((m, i) => `<text x="${x(i)}" y="264" text-anchor="middle">${m}</text>`).join(''); });
</script>
```

## Bar race
Bars that overtake each other while you watch.
> Build the "what we've called our goats" chart for a rescue farm's open day.
- Press play and the years go by. The bars grow, and they swap places.
- The year's enormous, because that's what's moving.
- Drag the slider to stop on any year. It goes backwards too.
- Five bars, no more, and each keeps its colour as it moves.
Avoid: starting on its own, twenty bars, music, a new colour every time one moves.
Done: a small crowd shouts for Doris.
Also: animated ranking, racing bars, leaders over time, play chart
Stage: half 580
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-race { --w: 32rem; } .u-race h3 { font-size: 1.75rem; } @media (max-width: 30rem) { .u-race h3 { min-height: 2.2em; } } .u-race ul { position: relative; height: 270px; margin: 12px 0 6px; } .u-race li { position: absolute; top: 0; left: 0; display: flex; align-items: center; width: 100%; height: 48px; font-size: 1.125rem; font-weight: 800; letter-spacing: -.02em; translate: 0 calc(var(--at) * 54px); transition: translate .5s; } .u-race li span { flex: none; width: 4.4rem; } .u-race li i { flex: none; width: calc(5px + var(--n) * (100% - 7.2rem)); height: 100%; margin-right: 10px; background: var(--k); border: 2px solid #17191c; border-radius: 3px 8px 8px 3px; transition: width .5s linear; } .u-race .u-big { position: absolute; right: 0; bottom: 6px; font-size: 4rem; } .u-race footer { display: grid; grid-template-columns: auto 1fr; gap: 14px; } .u-race footer .u-btn { width: 5.6rem; } @media (prefers-reduced-motion: reduce) { .u-race li, .u-race li i { transition: none; } }
</style>
<section class="u-box u-race"><h3 role="status"></h3><ul><li class="u-big" aria-hidden="true" style="display: block; width: auto; height: auto; translate: none; top: auto; left: auto"></li></ul><footer><button type="button" class="u-btn main">Play</button><div class="u-range"><input type="range" min="0" max="16" aria-label="Year"></div></footer></section>
<script>
const names = { Gerald: [1, 1, 2, 2, 3, 4, 4, 6, 7, 9, 11, 12, 12, 13, 13, 14, 14], Doris: [2, 3, 3, 4, 4, 5, 5, 5, 6, 7, 8, 9, 11, 12, 14, 16, 19], Billy: [6, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8], Nan: [4, 4, 5, 6, 7, 7, 8, 9, 9, 9, 9, 10, 10, 10, 10, 11, 11], Elvis: [0, 0, 0, 0, 1, 1, 3, 3, 3, 4, 4, 5, 6, 6, 7, 7, 9] }, inks = ['#8ecbf5', '#f78fb3', '#fff', '#f8b62b', '#c8dc4b'], root = document.querySelector('.u-race'), list = root.querySelector('ul'), year = list.firstChild, slide = root.querySelector('input'), play = root.querySelector('button'), order = Object.keys(names); let timer;
list.insertAdjacentHTML('beforeend', order.map((name, i) => `<li style="--k: ${inks[i]}"><span>${name}</span><i></i><b></b></li>`).join('')); slide.value = 8;
const show = () => { const t = +slide.value, rank = [...order].sort((p, q) => names[q][t] - names[p][t]), [top, next] = rank; order.forEach((name, i) => { const li = list.children[i + 1]; li.style.setProperty('--at', rank.indexOf(name)); li.style.setProperty('--n', names[name][t] / 19); li.lastChild.textContent = names[name][t]; }); year.textContent = 2010 + t; slide.ariaValueText = 2010 + t; slide.parentNode.style.setProperty('--at', t / 16); const by = names[top][t] - names[next][t]; root.querySelector('h3').textContent = `In ${2010 + t}, ${by ? `the favourite was ${top}` : `${top} and ${next} were level`}`; }, stop = () => { clearInterval(timer); timer = 0; play.textContent = 'Play'; };
play.addEventListener('click', () => { if (timer) return stop(); if (+slide.value === 16) slide.value = 0; show(); play.textContent = 'Stop'; timer = setInterval(() => { slide.value++; show(); if (+slide.value === 16) stop(); }, 700); }); slide.addEventListener('input', () => { stop(); show(); }); show();
</script>
```

## Index chart
Everything starts level, from wherever you say.
> Build the "what's gone up most?" chart for a café working out its prices.
- Drag the line to a year. Everything's nought there, and moves from that.
- So tea at 2p and butter at £2 can sit on one chart, honestly.
- The names at the end carry the number that matters.
- The arrow keys move the line a year at a time.
Avoid: two scales, hiding which year it starts from, ten lines.
Done: it was butter. It was always butter.
Also: percent change, rebased, relative growth, compare since
Stage: half 540
```html
<style>
/*chart*/
@media (max-width: 30rem) { .u-chart figcaption { min-height: 3.5em; } } .u-chart .line { fill: none; stroke: var(--k); stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; } .u-chart .name { font-weight: 750; } .u-chart .zero { stroke: #17191c; stroke-width: 2; } .u-chart .from path { stroke: #17191c; stroke-width: 3; } .u-chart .from rect { fill: #f8b62b; stroke: #17191c; stroke-width: 2.5; } .u-chart .from text { font-weight: 800; text-anchor: middle; fill: #17191c; } .u-chart > svg { touch-action: pan-y; cursor: ew-resize; outline-offset: 2px; } .u-chart > svg:focus-visible { outline: 3px solid #2f55e0; }
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>Since<span>Drag the line to start from another year</span></figcaption><svg tabindex="0" role="slider" aria-label="Start from" aria-valuemin="2016" aria-valuemax="2025"></svg></figure>
<script>
/*drag-js*/
const paid = { Butter: [100, 122, 131, 128, 126, 133, 181, 172, 214, 226, 231], Sugar: [100, 104, 93, 90, 96, 102, 118, 161, 150, 139, 136], Milk: [100, 106, 108, 107, 106, 109, 141, 146, 143, 149, 152], Tea: [100, 101, 99, 100, 104, 103, 109, 118, 121, 124, 126] }, inks = { Butter: 'light-dark(#d13f1b, #ff8f66)', Sugar: 'light-dark(#ab1c55, #f78fb3)', Milk: 'var(--u-accent)', Tea: 'light-dark(#16794a, #6fd3a0)' }, figure = document.querySelector('.u-chart'), svg = figure.querySelector('svg'), tall = 290; let from = 4; svg.style.height = `${tall}px`;
const show = () => { const w = svg.clientWidth, left = 44, right = w - 104, x = i => left + i / 10 * (right - left), rel = Object.fromEntries(Object.entries(paid).map(([k, all]) => [k, all.map(n => (n / all[from] - 1) * 100)])), every = Object.values(rel).flat(), low = Math.min(-20, ...every), high = Math.max(20, ...every), y = n => 254 - (n - low) / (high - low) * 236, step = high - low > 160 ? 50 : 25, marks = []; for (let n = Math.ceil(low / step) * step; n <= high; n += step) marks.push(n); const last = Object.entries(rel).map(([k, all]) => ({ k, n: all[10], at: y(all[10]) })).sort((p, q) => p.at - q.at); last.forEach((l, i) => { if (i) l.at = Math.max(l.at, last[i - 1].at + 22); }); const over = Math.max(0, last.at(-1).at - 254); last.forEach(l => { l.at -= over; }); svg.setAttribute('viewBox', `0 0 ${w} ${tall}`); svg.innerHTML = marks.map(n => `<path class="${n ? 'grid' : 'zero'}" d="M${left} ${y(n)}H${right}"/><text x="${left - 7}" y="${y(n) + 5}" text-anchor="end">${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}</text>`).join('') + Object.entries(rel).map(([k, all]) => `<path class="line" style="--k: ${inks[k]}" d="M${all.map((n, i) => `${x(i)} ${y(n)}`).join('L')}"/>`).join('') + last.map(({ k, n, at }) => `<text class="name" x="${right + 9}" y="${at + 5}" style="fill: ${inks[k]}">${k} ${n < 0 ? '−' : '+'}${Math.abs(Math.round(n))}%</text>`).join('') + `<g class="from"><path d="M${x(from)} 8V262"/><rect x="${x(from) - 27}" y="261" width="54" height="27" rx="7"/><text x="${x(from)}" y="280">${2016 + from}</text></g>`; svg.ariaValueNow = 2016 + from; const [best] = last; figure.querySelector('figcaption').firstChild.data = `Since ${2016 + from}, ${best.k.toLowerCase()}’s gone up the most`; };
const move = event => { const box = svg.getBoundingClientRect(), i = Math.max(0, Math.min(9, Math.round((event.clientX - box.x - 44) / (box.width - 148) * 10))); if (i !== from) { from = i; show(); } }; drag(svg, move, down => move(down)); svg.addEventListener('keydown', event => { const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]; if (by) { event.preventDefault(); from = Math.max(0, Math.min(9, from + by)); show(); } }); new ResizeObserver(show).observe(figure); show();
</script>
```

## Cohort table
Who joined when, and who's still coming.
> Build the "do they come back?" table for a village choir.
- A row for everyone who joined in the same month. It reads left to right.
- Darker means more of them are still here. The number's in the square.
- The first square's always all of them, so you can see where they go.
- Press a square and it says it in a sentence, with real people in it.
Avoid: "M0, M1, M2", rainbow colours, percentages of six people.
Done: "they leave after the first concert", and now they know when to ring.
Also: retention, churn, returning users, triangle table
Stage: half 560
```html
<style>
/*kit*/
.u-cohort { --w: 31rem; } .u-cohort h3 { font-size: 1.75rem; } .u-cohort table { width: calc(100% + 8px); margin: 14px -4px; border-collapse: separate; border-spacing: 4px; table-layout: fixed; } .u-cohort th { font-weight: 650; } .u-cohort tbody th { width: 3.6rem; text-align: left; } .u-cohort thead th { font-weight: 500; } .u-cohort td { padding: 0; } .u-cohort td button { display: block; width: 100%; height: 46px; padding: 0; font: 750 1.0625rem/1 var(--u-font); color: var(--c); background: var(--k); border: 2px solid transparent; border-radius: 7px; cursor: pointer; } .u-cohort td [aria-pressed="true"] { border-color: #17191c; outline: 2px solid #17191c; } .u-cohort td button:focus-visible { outline: 3px solid #17191c; outline-offset: 2px; } .u-cohort > p { min-height: 2.8em; padding-top: 10px; border-top: 1px solid; }
</style>
<section class="u-box u-cohort"><h3>Most who leave go after the first concert</h3><table><thead><tr><td style="width: 3.6rem"></td></tr></thead><tbody></tbody></table><p role="status"></p></section>
<script>
const rows = [['Jan', [24, 22, 21, 12, 12, 11]], ['Feb', [9, 9, 5, 5, 5]], ['Mar', [14, 8, 8, 7]], ['Apr', [11, 10, 10]], ['May', [16, 15]], ['June', [12]]], long = ['January', 'February', 'March', 'April', 'May', 'June'], inks = [['#eaf0ff', '#17191c'], ['#b6c5f8', '#17191c'], ['#809af2', '#17191c'], ['#2f55e0', '#fff'], ['#14246b', '#fff']], root = document.querySelector('.u-cohort'), body = root.querySelector('tbody'), say = root.querySelector('p');
root.querySelector('thead tr').insertAdjacentHTML('beforeend', ['Start', '1', '2', '3', '4', '5'].map(t => `<th scope="col">${t}</th>`).join('')); body.innerHTML = rows.map(([m, all], r) => `<tr><th scope="row">${m}</th>${all.map((n, c) => { const f = n / all[0], [k, ink] = inks[f > .95 ? 4 : f > .8 ? 3 : f > .6 ? 2 : f > .45 ? 1 : 0]; return `<td><button type="button" data-r="${r}" data-c="${c}" style="--k: ${k}; --c: ${ink}" aria-label="${long[r]}, after ${c} months: ${n}">${n}</button></td>`; }).join('')}</tr>`).join('');
const pick = b => { body.querySelectorAll('button').forEach(x => { x.ariaPressed = x === b; }); const { r, c } = b.dataset, all = rows[r][1], now = long[+r + +c]; say.textContent = +c ? `${all[0]} joined in ${long[r]}. ${all[c]} were still singing in ${now}${all[c - 1] - all[c] > 3 ? ', after the concert in March' : ''}.` : `${all[0]} joined in ${long[r]}. They’re all here, by definition.`; }; body.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick(b); }); pick(body.querySelector('[data-r="0"][data-c="3"]'));
</script>
```

## Lifespans
Who could have met whom.
> Build the timeline for a museum wall about people who changed things.
- Everybody's a bar from the year they were born to the year they died, all on one scale.
- Slide the line to a year and it says who was alive, and about how old they were.
- Pick two people and it says how long they were both here.
- If they just missed each other, it says by how much.
Avoid: a zig-zag timeline, a list of dates, portraits with no scale.
Done: somebody says "hang on, she could have met Darwin".
Also: lifelines, biography timeline, contemporaries, history chart, who lived when
Stage: half 700
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-lives { --w: 34rem; } .u-lives h3 + p { min-height: 1.4em; margin-top: 5px; } .u-lives .plot { position: relative; margin: 14px 0 0; background: #fff; border: 2px solid #17191c; border-radius: 10px; } .u-lives .plot button { position: relative; display: block; width: 100%; height: 50px; padding: 0; font: 700 1rem/1.2 var(--u-font); color: #17191c; background: none; border: 0; border-top: 1px solid var(--u-line); cursor: pointer; } .u-lives .plot button:first-child { border: 0; } .u-lives .plot button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -4px; } .u-lives .plot b { position: absolute; z-index: 2; top: 4px; padding: 0 3px; white-space: nowrap; background: #fff; } .u-lives .plot i { position: absolute; bottom: 6px; left: calc(var(--from) * 1%); width: calc(var(--long) * 1%); height: 18px; background: #cfd4da; border: 2px solid #17191c; border-radius: 3px; } .u-lives .on i { background: var(--k); } .u-lives .plot button[aria-pressed="true"] i { background: #f8b62b; } .u-lives .age { position: absolute; bottom: 5px; left: calc(var(--at) * 1%); z-index: 2; padding: 0 5px; font-weight: 800; line-height: 20px; color: #fff; background: #17191c; border-radius: 3px; translate: -50%; } .u-lives .line { position: absolute; z-index: 1; top: -2px; bottom: -14px; left: calc(var(--at) * 1%); width: 4px; margin-left: -2px; background: #17191c; pointer-events: none; } .u-lives .both { position: absolute; top: 0; bottom: 0; left: calc(var(--from) * 1%); width: calc(var(--long) * 1%); background: #f8b62b; opacity: .3; pointer-events: none; } .u-lives .u-range { margin-top: 8px; } .u-lives .ends { display: flex; justify-content: space-between; font-weight: 600; } @media (max-width: 30rem) { .u-lives h3 { min-height: 2.16em; } }
</style>
<section class="u-box u-lives"><h3 role="status"></h3><p></p><div class="plot"></div><div class="u-range"><input type="range" min="1775" max="1940" value="1851" aria-label="Year"></div><p class="ends" aria-hidden="true"><span>1775</span><span>1940</span></p></section>
<script>
const lives = [['Jane Austen', 1775, 1817], ['Mary Anning', 1799, 1847], ['Mary Seacole', 1805, 1881], ['Charles Darwin', 1809, 1882], ['Ada Lovelace', 1815, 1852], ['Florence Nightingale', 1820, 1910], ['Emmeline Pankhurst', 1858, 1928], ['Beatrix Potter', 1866, 1943]], inks = ['#8ecbf5', '#c8dc4b', '#f78fb3', '#a9d6b8'], from = 1770, to = 1948, root = document.querySelector('.u-lives'), plot = root.querySelector('.plot'), slide = root.querySelector('input'); let year = 1851, picked = [];
const at = y => (y - from) / (to - from) * 100, years = n => `${n} ${n === 1 ? 'year' : 'years'}`, words = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const show = focus => { const here = lives.filter(([, b, d]) => b <= year && year <= d), pair = picked.map(i => lives[i]).sort((a, b) => a[1] - b[1]), start = pair[1]?.[1], end = pair[1] && Math.min(pair[0][2], pair[1][2]);
  plot.innerHTML = lives.map(([name, b, d], i) => { const late = at(b) > 48, alive = here.includes(lives[i]) && picked.length < 2; return `<button type="button" data-i="${i}" aria-pressed="${picked.includes(i)}" aria-label="${name}, ${b} to ${d}" class="${alive ? 'on' : ''}" style="--from: ${at(b)}; --long: ${at(d) - at(b)}; --k: ${inks[i % 4]}"><b style="${late ? `right: ${Math.max(1.5, 100 - at(d))}%` : `left: ${Math.max(1.5, at(b))}%`}">${name}</b><i></i>${alive ? `<span class="age" style="--at: ${at(year)}">${year - b}</span>` : ''}</button>`; }).join('') + (pair[1] ? end >= start ? `<span class="both" style="--from: ${at(start)}; --long: ${at(end) - at(start)}"></span>` : '' : `<span class="line" style="--at: ${at(year)}"></span>`); slide.parentElement.style.setProperty('--at', (year - 1775) / 165);
  root.querySelector('h3').textContent = pair[1] ? end >= start ? `They were both alive for ${years(end - start)}` : `They missed each other by ${years(start - end)}` : `In ${year}, ${words[here.length]} of these eight ${here.length === 1 ? 'was' : 'were'} alive`; root.querySelector('h3 + p').textContent = pair[1] ? end >= start ? `${pair[0][0]} was about ${start - pair[0][1]} when ${pair[1][0]} was born.` : `${pair[0][0]} died in ${pair[0][2]}. ${pair[1][0]} was born in ${start}.` : pair[0] ? `${pair[0][0]}, and who else?` : 'Press two people to see if they could have met.'; if (focus !== undefined) plot.querySelector(`[data-i="${focus}"]`).focus({ preventScroll: true }); };
plot.addEventListener('click', event => { const i = event.target.closest('button')?.dataset.i; if (i === undefined) return; const n = +i; picked = picked.includes(n) ? picked.filter(p => p !== n) : [...picked.slice(-1), n]; show(n); }); slide.addEventListener('input', () => { year = +slide.value; if (picked.length > 1) picked = []; show(); }); show();
</script>
```

## Train graph
Time goes across, the line goes down, and every train is a slope.
> Build the timetable planner for a single-track railway, where trains can only pass each other at a station.
- Steep lines are fast trains. Flat bits are trains standing at a station.
- If two lines cross between stations, two trains are nose to nose. It marks the spot and says when.
- Slide a train earlier or later, or use the arrow keys, and the crossings move as you do.
- It says in words who meets whom, so nobody has to read the graph to know there's a problem.
Avoid: a table of departure times, a crossing you have to spot for yourself, colour as the only way to tell the directions apart.
Done: someone who's never seen one gets everybody home.
Also: stringline, time-distance diagram, Marey chart, railway timetable, space-time chart
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-trains { --w: 34rem; } .u-trains h3 { min-height: 2.2em; } .u-trains p { margin: 6px 0 14px; } .u-trains svg { height: 330px; margin-bottom: 14px; overflow: visible; touch-action: pan-y; user-select: none; -webkit-user-select: none; } .u-trains text { font: 600 .9375rem var(--u-font); fill: var(--u-ink); } .u-trains .way { stroke: var(--u-ink); stroke-opacity: .28; stroke-width: 2; } .u-trains .hour { stroke: var(--u-ink); stroke-opacity: .14; } .u-trains g[role] { outline-color: transparent; cursor: ew-resize; } .u-trains g[role] path { fill: none; stroke-linejoin: round; stroke-linecap: round; } .u-trains .grab { stroke: transparent; stroke-width: 26; } .u-trains .run { stroke: var(--u-ink); stroke-width: 5; } .u-trains .back .run { stroke: #f2542d; } .u-trains .slow .run { stroke-width: 9; } .u-trains g[role]:hover .run { stroke-width: 9; } .u-trains g[role]:focus-visible .grab { stroke: var(--u-mark); } .u-trains .cab rect { fill: var(--u-ink); } .u-trains .back .cab rect { fill: #f2542d; } .u-trains g[role] .cab path { fill: #fff; } .u-trains .bang circle { fill: #b0300c; stroke: #fff; stroke-width: 3; } .u-trains .bang path { stroke: #fff; stroke-width: 4; stroke-linecap: round; }
</style>
<section class="u-box u-trains"><h3 role="status"></h3><p>There’s one track, so they can only pass at a station. Slide a train to change when it leaves.</p><svg></svg><button type="button" class="u-btn">Put them back</button></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-trains'), svg = root.querySelector('svg'), say = root.querySelector('h3'), stops = [['Harbour', 0], ['Saltby', 9], ['Fell End', 21], ['Topley', 34], ['Kirk', 46]], left = 82, y = km => 34 + km * 6.1, clock = m => `${8 + Math.floor(Math.round(m) / 60)}:${String(Math.round(m) % 60).padStart(2, '0')}`;
const trains = [{ leave: 5, pace: 1.1 }, { leave: 15, pace: 1.1, back: true }, { leave: 60, pace: 1.7, slow: true }, { leave: 80, pace: 1.1, back: true }].map(t => ({ ...t, first: t.leave, most: Math.floor((162 - 46 * t.pace) / 5) * 5 }));
const route = t => { const list = t.back ? [...stops].reverse() : stops, out = []; let at = t.leave; list.forEach(([, km], i) => { if (i) at += Math.abs(km - list[i - 1][1]) * t.pace; out.push([at, km]); if (i && i < 4) out.push([at += 6, km]); }); return out; };
const on = ([a, b], t) => a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]), legs = r => r.slice(1).map((b, i) => [r[i], b]);
const meet = (p, q) => { for (const a of legs(p)) for (const b of legs(q)) { const t0 = Math.max(a[0][0], b[0][0]), t1 = Math.min(a[1][0], b[1][0]); if (t1 < t0) continue; const d0 = on(a, t0) - on(b, t0), d1 = on(a, t1) - on(b, t1); if (d0 * d1 > 0 || d0 === d1) continue; const t = t0 + (t1 - t0) * d0 / (d0 - d1), km = on(a, t); if (!stops.some(s => Math.abs(s[1] - km) < .05)) return [t, km]; } };
let wide = 400;
svg.innerHTML = `<g class="back-drop"></g>${trains.map((t, i) => `<g role="slider" tabindex="0" data-i="${i}" class="${t.back ? 'back' : ''} ${t.slow ? 'slow' : ''}" aria-label="${t.slow ? 'Goods train' : 'Train'} from ${t.back ? 'Kirk to Harbour' : 'Harbour to Kirk'}" aria-valuemin="0" aria-valuemax="${t.most}"><path class="grab"/><path class="run"/><g class="cab"><rect x="-13" y="-9" width="26" height="18" rx="5"/><path d="${t.back ? 'M-8-5h8v7h-8z' : 'M0-5h8v7H0z'}"/></g></g>`).join('')}<g class="bang"></g>`; const groups = [...svg.querySelectorAll('[role=slider]')];
const x = m => left + m * (wide - left - 8) / 180, line = r => 'M' + r.map(([m, km]) => `${x(m).toFixed(1)} ${y(km).toFixed(1)}`).join('L');
const show = () => { const runs = trains.map(route), bangs = []; runs.forEach((r, i) => { const g = groups[i], d = line(r); g.children[0].setAttribute('d', d); g.children[1].setAttribute('d', d); g.children[2].setAttribute('transform', `translate(${x(r[0][0])} ${y(r[0][1])})`); g.ariaValueNow = trains[i].leave; g.ariaValueText = `Leaves at ${clock(trains[i].leave)}`; for (let j = 0; j < i; j++) { const m = meet(runs[j], r); if (m) bangs.push([...m, j, i]); } });
  svg.querySelector('.bang').innerHTML = bangs.map(([m, km]) => `<g transform="translate(${x(m)} ${y(km)})"><circle r="13"/><path d="m-5-5 10 10M5-5-5 5"/></g>`).join(''); const [b] = bangs.sort((p, q) => p[0] - q[0]); if (b) { const k = stops.findIndex(s => s[1] > b[1]), [p, q] = [b[2], b[3]].map(i => clock(trains[i].leave)); say.textContent = `${p === q ? `The two ${p}s` : `The ${p} and the ${q}`} meet at ${clock(b[0])}, between ${stops[k - 1][0]} and ${stops[k][0]}`; } else say.textContent = 'Everyone gets there, and nobody meets on the way'; };
const move = (i, to) => { trains[i].leave = Math.max(0, Math.min(trains[i].most, to)); show(); };
groups.forEach((g, i) => { let was; drag(g, (now, down) => move(i, was + Math.round((now.clientX - down.clientX) / (wide - left - 8) * 36) * 5), () => { was = trains[i].leave; }); g.addEventListener('keydown', event => { const by = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[event.key]; if (by) { event.preventDefault(); move(i, trains[i].leave + by); } }); });
root.querySelector('button').addEventListener('click', () => { for (const t of trains) t.leave = t.first; show(); });
new ResizeObserver(() => { wide = svg.clientWidth; svg.setAttribute('viewBox', `0 0 ${wide} 330`); svg.firstChild.innerHTML = [0, 60, 120, 180].map((m, i) => `<path class="hour" d="M${x(m)} 22V318"/><text x="${x(m)}" y="14" text-anchor="${i === 3 ? 'end' : 'middle'}">${clock(m)}</text>`).join('') + stops.map(([n, km]) => `<path class="way" d="M${left} ${y(km)}H${wide}"/><text x="0" y="${y(km) + 5}">${n}</text>`).join(''); show(); }).observe(svg);
</script>
```
