---
title: Charts
order: 18
group: Data
intro: Each one starts with a sentence that says what you're looking at. The colours were tested for colour-blind readers, and every value can be reached with the arrow keys.
ink: cobalt
cover: heat-map 520
---

## Bar chart
Amounts side by side, with the ones that matter picked out.
> Build the chart of a farm's rain by month.
- The title says what the chart shows, and the units come under it.
- Bars start at nought and share one colour. Only the ones in the title are darker, and only those have a number.
- Pointing at a bar, or using the arrow keys, gives its exact amount.
- On a phone the months shrink to one letter and the bars stay readable.
Avoid: a colour for every bar, numbers on all of them, bars that don't start at nought.
Done: someone can repeat the title after looking for three seconds.
Also: column chart, grouped bars
Stage: half 400
```html
<style>
/*chart*/
.u-chart .bar { fill: color-mix(in srgb, var(--u-accent), var(--u-ground) 42%); }
.u-chart .bar.key { fill: var(--u-accent); }
.u-chart .bar.on { fill: var(--u-ink); }
.u-chart .key-text { font-weight: 800; }
</style>
<figure class="u-chart"><figcaption>Half the rain falls in three months<span>Rain at the farm in 2026, in millimetres</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const rain = { January: 268, February: 141, March: 96, April: 62, May: 58, June: 44, July: 51, August: 73, September: 89, October: 172, November: 291, December: 314 };
const names = Object.keys(rain), most = 340, third = Object.values(rain).sort((a, b) => b - a)[2];
chart(document.querySelector('.u-chart'), 240, w => {
  const left = 38, low = 210, band = (w - left) / names.length, thick = Math.min(24, band - 3), y = n => low - n / most * 200;
  return ticks(most, 3).map(n => `<path class="grid" d="M${left} ${y(n)}H${w}"/><text x="${left - 8}" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('')
    + names.map((name, i) => {
      const n = rain[name], x = left + i * band + (band - thick) / 2, key = n >= third;
      return `<path class="bar ${key ? 'key' : ''}" data-tip="${name}, ${n} mm" d="M${x} ${low}V${y(n) + 4}q0-4 4-4h${thick - 8}q4 0 4 4V${low}z"/><text x="${x + thick / 2}" y="${low + 22}" text-anchor="middle">${name.slice(0, band < 32 ? 1 : 3)}</text>${key && (band > 31 || n === Math.max(...Object.values(rain))) ? `<text class="key-text" x="${x + thick / 2}" y="${y(n) - 7}" text-anchor="middle">${n}</text>` : ''}`;
    }).join('');
});
</script>
```

## Stacked bar
How several wholes split into the same parts.
> Build the chart of how people get to work at four offices.
- Every bar is the same length, because it's shares that are compared.
- Three parts at most, always in the same order and colour.
- A share is written inside its part when there's room for it.
- The names of the parts sit above in the same order as the bars.
Avoid: seven thin slices, a legend in a different order, outlines round each part.
Done: you can see which office drives without reading a number.
Also: segmented bar, part to whole
Stage: half 380
```html
<style>
/*chart*/
.u-chart { --a: var(--u-accent); --b: #f2542d; --c: #0e9b91; }
.u-stacked-bar { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 10px 14px; outline-offset: 8px; }
.u-stacked-bar div { display: flex; gap: 2px; height: 40px; border-radius: 5px; overflow: hidden; }
.u-stacked-bar div span { display: grid; align-items: center; flex: var(--n) 1 0; min-width: 0; padding-left: 10px; font-weight: 700; color: #17191c; background: var(--c); }
.u-stacked-bar div span:nth-child(1) { color: var(--u-on-accent); background: var(--a); }
.u-stacked-bar div span:nth-child(2) { background: var(--b); }
.u-stacked-bar div .on { color: var(--u-ground) !important; background: var(--u-ink) !important; }
.u-names { display: flex; flex-wrap: wrap; gap: 4px 20px; margin: 0 0 14px; padding: 0; list-style: none; font-weight: 600; }
.u-names li { display: flex; align-items: center; gap: 8px; }
.u-names li::before { content: ""; width: 16px; height: 16px; background: var(--k); border-radius: 3px; }
</style>
<figure class="u-chart"><figcaption>Leeds cycles, Derby drives<span>How people travel to each office, in hundredths</span></figcaption><ul class="u-names"><li style="--k: var(--a)">Bike or on foot</li><li style="--k: var(--b)">Car</li><li style="--k: var(--c)">Bus or train</li></ul><div class="u-stacked-bar"></div></figure>
<script>
/*tips-js*/
const offices = { Leeds: [52, 17, 31], Hull: [38, 34, 28], York: [33, 21, 46], Derby: [9, 74, 17] }, parts = ['bike or on foot', 'car', 'bus or train'], plot = document.querySelector('.u-stacked-bar');
plot.innerHTML = Object.entries(offices).map(([name, shares]) => `<b>${name}</b><div>${shares.map((n, i) => `<span style="--n: ${n}" data-tip="${name}, ${n}% by ${parts[i]}">${n > 12 ? n : ''}</span>`).join('')}</div>`).join('');
tips(plot.closest('figure'), plot);
</script>
```

## Line chart
Change over time, with each line named where it ends.
> Build the chart of visits to three places in a small town.
- Each line's name is written at its end, so nobody matches colours to a key.
- Pointing anywhere shows a line down the chart and all three numbers for that year.
- Three lines at most. A fourth goes in its own chart.
- Gaps in the data are gaps in the line.
Avoid: a dot on every point, curves that bend past the real numbers, a second scale on the right.
Done: the year the lines cross is obvious.
Also: time series, trend, chart tooltip, chart legend
Stage: half 420
```html
<style>
/*chart*/
.u-chart { --k0: var(--u-accent); --k1: #f2542d; --k2: #0e9b91; }
.u-chart .line { fill: none; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }
.u-chart .name { font-weight: 700; }
.u-chart .year { opacity: 0; }
.u-chart .year.on { opacity: 1; }
.u-chart .year path { stroke: var(--u-ink); }
.u-chart .year circle { stroke: var(--u-tint); stroke-width: 2; }
</style>
<figure class="u-chart"><figcaption>The library passed the cinema in 2020<span>Visits a year, in thousands</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const visits = { Library: [31, 33, 32, 36, 41, 12, 38, 47, 52, 58, 61], Cinema: [64, 61, 62, 57, 55, 9, 29, 36, 40, 38, 41], Pool: [22, 24, 23, 25, 24, 6, 19, 21, 23, 24, 25] }, start = 2015, most = 70;
chart(document.querySelector('.u-chart'), 270, w => {
  const left = 30, right = w - 66, low = 236, last = visits.Library.length - 1, x = i => left + i / last * (right - left), y = n => low - n / most * 226;
  return ticks(most, 4).map(n => `<path class="grid" d="M${left} ${y(n)}H${right}"/><text x="${left - 8}" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('')
    + [0, 5, 10].map(i => `<text x="${x(i)}" y="${low + 24}" text-anchor="middle">${start + i}</text>`).join('')
    + Object.entries(visits).map(([name, all], k) => `<path class="line" stroke="var(--k${k})" d="M${all.map((n, i) => `${x(i)} ${y(n)}`).join('L')}"/><circle cx="${x(last)}" cy="${y(all[last])}" r="5" fill="var(--k${k})"/><text class="name" x="${right + 12}" y="${y(all[last]) + 5}">${name}</text>`).join('')
    + visits.Library.map((_, i) => `<g class="year" data-tip="${start + i}: ${Object.entries(visits).map(([name, all]) => `${name} ${all[i]}`).join(', ')}"><rect x="${x(i - .5)}" y="0" width="${x(1) - x(0)}" height="${low}" fill="transparent"/><path d="M${x(i)} 0V${low}"/>${Object.values(visits).map((all, k) => `<circle cx="${x(i)}" cy="${y(all[i])}" r="6" fill="var(--k${k})"/>`).join('')}</g>`).join('');
});
</script>
```

## Area chart
One amount rising and falling, where the fill means something.
> Build the tide for one day at a small harbour.
- The filled part is the sea, so the shape explains itself.
- A boat floats at the time you point to, with the time and depth written out.
- High water is labelled on the curve. The boat gives the depth now.
- When nobody is pointing, the boat sits at the present time.
Avoid: several filled shapes on top of each other, a fade to nothing at the bottom, a filled chart that doesn't start at nought.
Done: a sailor knows when there's enough water to leave.
Also: filled line chart
Stage: half 440
```html
<style>
/*chart*/
.u-chart .sea { fill: var(--u-accent); }
.u-chart .in { fill: var(--u-on-accent); font-weight: 700; }
.u-chart .hour .boat { opacity: 0; }
.u-chart .hour.on .boat { opacity: 1; }
.u-chart .deep { stroke: var(--u-on-accent); stroke-opacity: .35; }
</style>
<figure class="u-chart"><figcaption>High water at 9:10 and 21:35<span>Depth at the harbour steps today, in metres</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const depth = hour => 3 + 2.1 * Math.cos((hour - 9.17) / 12.42 * 2 * Math.PI), clock = hour => `${Math.floor(hour)}:${String(Math.round(hour % 1 * 60)).padStart(2, '0')}`;
const now = 29; // the half-hour we're in, counted from midnight
chart(document.querySelector('.u-chart'), 290, w => {
  const low = 256, x = hour => hour / 24 * w, y = n => low - n / 6 * 230, halves = Array.from({ length: 49 }, (_, i) => i / 2);
  return `<path class="sea" d="M0 ${low}L${halves.map(hour => `${x(hour)} ${y(depth(hour))}`).join('L')}L${w} ${low}z"/>`
    + [1, 2].map(n => `<path class="deep" d="M0 ${y(n)}H${w}"/><text class="in" x="${w - 8}" y="${y(n) - 6}" text-anchor="end">${n} m</text>`).join('')
    + [9.17, 21.59].map(hour => `<text class="in" x="${x(hour)}" y="${y(depth(hour)) + (w < 400 ? 44 : 26)}" text-anchor="middle">5.1 m</text>`).join('')
    + [0, 6, 12, 18, 24].map(hour => `<text x="${x(hour)}" y="${low + 24}" text-anchor="${hour ? hour === 24 ? 'end' : 'middle' : 'start'}">${hour}:00</text>`).join('')
    + halves.slice(0, -1).map(hour => { const slope = Math.atan2(y(depth(hour + .5)) - y(depth(hour - .5)), x(1)) * 20; return `<g class="hour" data-tip="${clock(hour)}, ${depth(hour).toFixed(1)} m"><rect x="${x(hour - .25)}" y="${y(depth(hour)) - 48}" width="${x(.5)}" height="${low - y(depth(hour)) + 48}" fill="transparent"/><g class="boat" transform="translate(${x(hour)} ${y(depth(hour)) + 3}) rotate(${slope})"><path fill="#17191c" d="M-24-9h48l-9 14h-30z"/><path fill="#f2542d" d="M-2-46v33h-19z"/><path fill="#fff" d="M2-40l17 27H2z"/></g></g>`; }).join('');
}, now);
</script>
```

## Sparkline
A tiny line beside a number, to show which way it's going.
> Build the table of eggs from four hens, with the last fortnight beside each total.
- The lines all share one scale, so they can be compared.
- The last point has a dot, and the number next to it is that point.
- There are no axes. The column's heading says what it covers.
- Screen readers get the first and last numbers.
Avoid: one in every cell of a big table, red and green lines, scaling each line to fill its box.
Done: you spot the hen that has stopped laying.
Also: mini chart, trend line
Stage: 320
```html
<style>
.u-hens { border-collapse: collapse; font: 1.0625rem/1.2 var(--u-font); color: var(--u-ink); }
.u-hens th { font-weight: 600; text-align: left; }
.u-hens thead th { padding-bottom: 8px; font-weight: 400; border-bottom: 2px solid var(--u-ink); }
.u-hens :is(th, td) { padding: 5px 16px 5px 0; }
.u-hens td:last-child, .u-hens th:last-child { padding-right: 0; text-align: right; font-weight: 700; }
.u-hens tbody tr { border-bottom: 1px solid var(--u-edge); }
.u-hens svg { display: block; width: 132px; height: 46px; overflow: visible; }
.u-hens path { fill: none; stroke: var(--u-accent); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
.u-hens circle { fill: var(--u-accent); stroke: var(--u-tint); stroke-width: 2; }
</style>
<table class="u-hens"><thead><tr><th scope="col">Hen</th><th scope="col">Last 14 weeks</th><th scope="col">Eggs</th></tr></thead><tbody></tbody></table>
<script>
const eggs = { Marge: [5, 6, 6, 5, 6, 5, 6, 6, 5, 6, 6, 5, 6, 6], Dot: [3, 4, 4, 5, 5, 4, 5, 6, 5, 6, 6, 7, 6, 7], Queenie: [6, 6, 5, 6, 5, 5, 4, 4, 3, 2, 2, 1, 1, 0], Pam: [4, 3, 5, 4, 2, 5, 4, 3, 5, 4, 5, 3, 4, 4] };
document.querySelector('.u-hens tbody').innerHTML = Object.entries(eggs).map(([name, all]) => {
  const x = i => i / (all.length - 1) * 126 + 2, y = n => 42 - n / 7 * 38;
  return `<tr><th scope="row">${name}</th><td><svg viewBox="0 0 132 46" role="img" aria-label="From ${all[0]} to ${all.at(-1)}"><path d="M${all.map((n, i) => `${x(i)} ${y(n)}`).join('L')}"/><circle cx="${x(all.length - 1)}" cy="${y(all.at(-1))}" r="5"/></svg></td><td>${all.at(-1)}</td></tr>`;
}).join('');
</script>
```

## Donut chart
Parts of one whole, when there are only a few.
> Build the chart of what a café throws away.
- Four parts at most, largest first, starting at the top.
- The part in the title has the strongest colour and its share in the middle.
- Names and shares are listed beside it, not in a key to decode.
- Pointing at a part marks its line in the list.
Avoid: comparing two donuts, slices under 5%, tilting it.
Done: you could draw it from memory.
Also: pie chart, doughnut chart
Stage: half 340
```html
<style>
/*chart*/
.u-bin { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 20px 32px; }
.u-bin > div { position: relative; width: 196px; }
.u-bin svg { rotate: -90deg; }
.u-bin circle { fill: none; stroke: var(--k); stroke-width: 8; transition: stroke-width .15s; }
.u-bin circle.on { stroke-width: 9.5; }
.u-bin b { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; font-size: 3rem; line-height: 1; font-weight: 850; letter-spacing: -.06em; pointer-events: none; }
.u-bin ul { margin: 0; padding: 0; list-style: none; }
.u-bin li { display: grid; grid-template-columns: 16px 1fr auto; align-items: center; gap: 10px; min-width: 11.5rem; padding: 7px 8px; border-radius: 4px; }
.u-bin li::before { content: ""; height: 16px; background: var(--k); border-radius: 3px; }
.u-bin li:first-child { font-weight: 800; }
.u-bin li.lit { background: var(--u-ground); }
</style>
<figure class="u-chart"><figcaption>Nearly half the bin is food</figcaption><div class="u-bin"><div><svg viewBox="0 0 42 42"></svg><b>46%</b></div><ul></ul></div></figure>
<script>
/*tips-js*/
const waste = [['Food', 46, '#f2542d'], ['Cups and lids', 27, 'var(--u-accent)'], ['Cardboard', 19, 'color-mix(in srgb, var(--u-accent), #fff 22%)'], ['All the rest', 8, 'color-mix(in srgb, var(--u-accent), #fff 42%)']];
const figure = document.querySelector('.u-chart'), svg = figure.querySelector('svg'), list = figure.querySelector('ul');
let from = 0;
svg.innerHTML = waste.map(([name, n, colour]) => { from += n; return `<circle cx="21" cy="21" r="15.9155" style="--k: ${colour}" stroke-dasharray="${n - .8} 100" stroke-dashoffset="${n - from}" data-tip="${name}, ${n}%"/>`; }).join('');
list.innerHTML = waste.map(([name, n, colour]) => `<li style="--k: ${colour}">${name}<span>${n}%</span></li>`).join('');
tips(figure, svg);
new MutationObserver(() => [...svg.children].forEach((part, i) => list.children[i].classList.toggle('lit', part.classList.contains('on')))).observe(svg, { subtree: true, attributeFilter: ['class'] });
</script>
```

## Scatter plot
Two measurements of the same things, to see if they go together.
> Build the chart of light against flowering time for 30 trays of seedlings.
- Both axes say what they measure, in words and with units.
- Dots have a thin ring, so they can be told apart where they overlap.
- The odd one out has its name written beside it.
- Each dot is easy to point at, even though it's small.
Avoid: a trend line with no reason given, dots sized by something nobody asked about, more than three colours.
Done: you see the slope and the exception in one look.
Also: scatter chart, bubble chart
Stage: half 420
```html
<style>
/*chart*/
.u-chart .dot { fill: var(--u-accent); stroke: var(--u-tint); stroke-width: 2; }
.u-chart .odd .dot { fill: #f2542d; }
.u-chart .on .dot { fill: var(--u-ink); }
.u-chart .odd text { font-weight: 750; }
</style>
<figure class="u-chart"><figcaption>More light, sooner flowers<span>Days until the first flower</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const chance = n => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
const trays = Array.from({ length: 30 }, (_, i) => { const light = 4 + chance(i + 1) * 10; return [light, Math.round(86 - light * 3.8 + (chance(i + 60) - .5) * 18), `Tray ${i + 1}`]; });
trays[8] = [11.4, 78, 'Tray 9, forgotten in the shed'];
chart(document.querySelector('.u-chart'), 290, w => {
  const left = 30, low = 232, x = n => left + 10 + (n - 4) / 10 * (w - left - 24), y = n => low - (n - 20) / 70 * 222;
  return [20, 40, 60, 80].map(n => `<path class="grid" d="M${left} ${y(n)}H${w}"/><text x="${left - 8}" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('')
    + [4, 6, 8, 10, 12, 14].map(n => `<text x="${x(n)}" y="${low + 24}" text-anchor="middle">${n}</text>`).join('') + `<text x="${w}" y="${low + 48}" text-anchor="end">hours of light a day</text>`
    + trays.map(([light, days, name], i) => `<g class="${i === 8 ? 'odd' : ''}" data-tip="${name}: ${light.toFixed(1)} hours, ${days} days"><circle cx="${x(light)}" cy="${y(days)}" r="13" fill="transparent"/><circle class="dot" cx="${x(light)}" cy="${y(days)}" r="7"/>${i === 8 ? `<text x="${x(light)}" y="${y(days) - 16}" text-anchor="middle">Tray 9</text>` : ''}</g>`).join('');
});
</script>
```

## Heat map
A grid where darker means more.
> Build the chart of how busy a gym is, by day and hour.
- One colour from light to dark, with words at both ends of the scale.
- The best time is marked on the grid and named in the title.
- Every square can be reached with the arrow keys and says its number.
- Rows and columns are labelled in full where they fit.
Avoid: a rainbow, red for busy, numbers in every square.
Done: you can plan your week from it without a single number.
Also: heatmap, contribution graph, calendar heatmap
Stage: half 480
```html
<style>
/*chart*/
.u-heat { display: grid; grid-template-columns: auto repeat(7, 1fr); gap: 3px; align-items: center; outline-offset: 8px; }
.u-heat i { height: 32px; border-radius: 4px; background: color-mix(in srgb, var(--u-accent) calc(var(--n) * 1%), var(--u-ground)); }
.u-heat i.best { box-shadow: inset 0 0 0 3px #f2542d; }
.u-heat i.on { outline: 3px solid var(--u-ink); }
.u-heat span { padding-right: 8px; }
.u-heat b { font-weight: 600; text-align: center; }
.u-heat-scale { display: flex; align-items: center; gap: 3px; margin: 14px 0 0; }
.u-heat-scale i { width: 26px; height: 14px; border-radius: 3px; background: color-mix(in srgb, var(--u-accent) calc(var(--n) * 1%), var(--u-ground)); }
.u-heat-scale span { margin: 0 8px; }
</style>
<figure class="u-chart" style="--wide: 28rem"><figcaption>Tuesday at two is the quiet one<span>People in the gym in a usual week</span></figcaption><div class="u-heat"></div><p class="u-heat-scale"><span style="margin-left: 0">Empty</span><i style="--n: 0"></i><i style="--n: 25"></i><i style="--n: 50"></i><i style="--n: 75"></i><i style="--n: 100"></i><span>Full</span></p></figure>
<script>
/*tips-js*/
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], hours = [6, 8, 10, 12, 14, 16, 18, 20], plot = document.querySelector('.u-heat');
const people = [[22, 25, 20, 24, 18, 4, 2], [31, 33, 30, 28, 24, 16, 9], [14, 12, 15, 13, 14, 38, 30], [26, 24, 27, 22, 25, 34, 26], [9, 3, 11, 10, 12, 21, 17], [19, 17, 21, 18, 16, 12, 10], [48, 46, 50, 41, 27, 8, 7], [30, 28, 29, 25, 11, 4, 5]], most = 50;
plot.innerHTML = `<span></span>${days.map(day => `<b>${day[0]}</b>`).join('')}${people.map((row, r) => `<span>${hours[r]}:00</span>${row.map((n, d) => `<i style="--n: ${n / most * 100}" class="${n === 3 ? 'best' : ''}" data-tip="${days[d]} at ${hours[r]}:00, ${n} people"></i>`).join('')}`).join('')}`;
tips(plot.closest('figure'), plot);
</script>
```

## Radar chart
A shape for the character of one thing.
> Build the taste of three cheeses as a shape.
- One cheese shows at a time, over a dashed line for the average.
- Five or six sides, all on the same scale from 0 to 5.
- Changing the cheese moves the same shape, so the difference is visible.
- The strongest taste is written in words underneath.
Avoid: three shapes on top of each other, axes with different units, using it for sales figures.
Done: people say "that one's the pointy one".
Also: spider chart, polar chart
Stage: half 460
```html
<style>
/*btn*/
/*chart*/
.u-chart svg { width: 300px; max-width: 100%; margin: 0 auto; }
.u-chart .shape { fill: var(--u-accent); fill-opacity: .25; stroke: var(--u-accent); stroke-width: 3; stroke-linejoin: round; transition: d .3s ease-out; }
.u-chart .usual { fill: none; stroke: var(--u-ink); stroke-width: 1.5; stroke-dasharray: 6 4; }
.u-chart .dot { fill: var(--u-accent); stroke: var(--u-tint); stroke-width: 2; }
.u-pick { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 14px; }
.u-pick [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: inset 0 3px var(--u-accent-press); }
</style>
<figure class="u-chart" style="--wide: 24rem"><figcaption>What does it taste of?<span></span></figcaption><svg viewBox="0 0 300 250"></svg><div class="u-pick"></div></figure>
<script>
/*tips-js*/
const tastes = ['Salty', 'Sharp', 'Creamy', 'Nutty', 'Smelly'], cheeses = { 'Old Winchester': [3, 4, 2, 5, 1], Stilton: [5, 4, 4, 1, 5], Brie: [2, 1, 5, 2, 3] }, usual = [3, 2.6, 3.2, 2.4, 2];
const figure = document.querySelector('.u-chart'), svg = figure.querySelector('svg'), pick = figure.querySelector('.u-pick'), note = figure.querySelector('span');
const at = (i, n) => { const turn = i / tastes.length * 2 * Math.PI - Math.PI / 2; return [150 + Math.cos(turn) * n * 19, 134 + Math.sin(turn) * n * 19]; }, path = all => `M${all.map((n, i) => at(i, n).join(' ')).join('L')}z`;
svg.innerHTML = [1, 2, 3, 4, 5].map(n => `<path class="grid" d="${path(tastes.map(() => n))}"/>`).join('') + tastes.map((name, i) => { const [x, y] = at(i, 6); return `<text x="${x}" y="${y + 5}" text-anchor="${x > 160 ? 'start' : x < 140 ? 'end' : 'middle'}">${name}</text>`; }).join('') + `<path class="usual" d="${path(usual)}"/><path class="shape"/>${tastes.map(() => '<circle class="dot" r="7"/>').join('')}`;
const show = name => {
  const all = cheeses[name], shape = svg.querySelector('.shape'), strong = tastes[all.indexOf(Math.max(...all))].toLowerCase();
  shape.setAttribute('d', path(all)); shape.style.d = `path("${path(all)}")`;
  svg.querySelectorAll('.dot').forEach((dot, i) => { const [x, y] = at(i, all[i]); dot.setAttribute('cx', x); dot.setAttribute('cy', y); dot.dataset.tip = `${tastes[i]}, ${all[i]} of 5`; });
  note.textContent = `${name} is mostly ${strong}. The dashed line is the average cheese.`;
  for (const button of pick.children) button.ariaPressed = button.textContent === name;
};
pick.innerHTML = Object.keys(cheeses).map(name => `<button type="button" class="u-btn">${name}</button>`).join('');
pick.addEventListener('click', event => { if (cheeses[event.target.textContent]) show(event.target.textContent); });
show('Stilton'); tips(figure, svg);
</script>
```

## Gauge
One reading on a dial, with the safe part marked.
> Build the pressure dial for a home boiler.
- The safe part is a thick band with its name on it.
- The needle and the number say the same thing.
- A line of words says what to do: "Too low. Let some water in".
- It moves the way a real needle does, once, and stops.
Avoid: a rainbow from green to red, a dial for something with no limits, numbers round the edge that nobody can read.
Done: someone standing at the boiler knows whether to touch it.
Also: dial, radial gauge, speedometer
Stage: 440
```html
<style>
/*btn*/
.u-gauge { display: grid; justify-items: center; gap: 14px; font: 1rem/1.35 var(--u-font); color: var(--u-ink); text-align: center; }
.u-gauge svg { width: 236px; height: 236px; }
.u-gauge text { font: 700 15px var(--u-font); fill: #17191c; text-anchor: middle; }
.u-gauge .n { font-size: 40px; font-weight: 850; letter-spacing: -.05em; }
.u-gauge .needle { rotate: calc((var(--bar) - 2) * 60deg); transform-origin: 118px 118px; transition: rotate .5s cubic-bezier(.3, 1.5, .6, 1); }
.u-gauge p { margin: 0; min-height: 2.7em; max-width: 15rem; }
.u-gauge div { display: flex; gap: 8px; }
</style>
<section class="u-gauge"><svg viewBox="0 0 236 236" role="img"></svg><p role="status"></p><div><button type="button" class="u-btn">Let water in</button><button type="button" class="u-btn">Let some out</button></div></section>
<script>
const root = document.querySelector('.u-gauge'), svg = root.querySelector('svg'), text = root.querySelector('p');
const at = (bar, r) => { const turn = (bar - 2) * Math.PI / 3 - Math.PI / 2; return `${118 + Math.cos(turn) * r} ${118 + Math.sin(turn) * r}`; }, middle = (bar, r) => { const [x, y] = at(bar, r).split(' ').map(Number); return `x="${x}" y="${y + 5}"`; };
svg.innerHTML = `<circle cx="118" cy="118" r="116" fill="#fff" stroke="#17191c" stroke-width="3"/><path d="M${at(1, 84)}A84 84 0 0 1 ${at(2, 84)}" fill="none" stroke="var(--u-accent)" stroke-width="20"/>${Array.from({ length: 21 }, (_, i) => `<path d="M${at(i / 5, 106)}L${at(i / 5, i % 5 ? 98 : 92)}" stroke="#17191c" stroke-width="${i % 5 ? 1.5 : 4}"/>`).join('')}${[0, 1, 2, 3, 4].map(n => `<text ${middle(n, n === 1 || n === 2 ? 62 : 78)}>${n}</text>`).join('')}<text x="118" y="196" class="n"></text><text x="118" y="214">bar</text><g class="needle"><path fill="#f2542d" stroke="#17191c" stroke-width="1.5" d="m112 140 4-116h4l4 116z"/></g><circle cx="118" cy="118" r="11" fill="#17191c"/>`;
let bar = 1.4;
const show = () => {
  root.style.setProperty('--bar', bar); svg.querySelector('.n').textContent = bar.toFixed(1); svg.ariaLabel = `Pressure ${bar.toFixed(1)} bar. Between 1 and 2 is right`;
  text.textContent = bar < 1 ? 'Too low, so the heating will stop. Let some water in.' : bar > 2 ? 'Too high. Let some out before it drips.' : 'Just right. Anything in the thick band is fine.';
};
root.addEventListener('click', event => { const step = { 'Let water in': .3, 'Let some out': -.3 }[event.target.textContent]; if (step) { bar = Math.min(4, Math.max(0, bar + step)); show(); } });
show();
</script>
```

## Funnel chart
How many get to each step, and where the rest leave.
> Build the chart of a plant shop's checkout, from basket to paid.
- Each step is as wide as the number of people who reached it.
- The step that loses most is picked out and named in the title.
- The count for each step is written beside its name.
- It says how many went, not only how many stayed.
Avoid: a cone in 3D, a different colour for each step, percentages of percentages.
Done: the team knows which page to fix first.
Also: conversion funnel
Stage: half 420
```html
<style>
/*chart*/
.u-steps { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 3px 18px; margin: 0; }
.u-steps dt b { display: block; font-size: 1.375rem; line-height: 1.1; font-weight: 800; letter-spacing: -.035em; }
.u-steps dd { height: 58px; margin: 0; background: var(--u-accent); clip-path: polygon(calc(50% - var(--from) * 50%) 0, calc(50% + var(--from) * 50%) 0, calc(50% + var(--to) * 50%) 100%, calc(50% - var(--to) * 50%) 100%); display: grid; place-items: center; font-weight: 700; color: var(--u-on-accent); }
.u-steps dd.worst { color: #17191c; background: #f2542d; }
</style>
<figure class="u-chart"><figcaption>Half give up when they see delivery<span>What 1,240 people did last week</span></figcaption><dl class="u-steps"></dl></figure>
<script>
const steps = [['filled a basket', 1240], ['gave an address', 903], ['chose delivery', 452], ['paid', 418]], all = steps[0][1], lost = steps.map(([, n], i) => n - (steps[i + 1]?.[1] ?? n)), worst = Math.max(...lost);
document.querySelector('.u-steps').innerHTML = steps.map(([name, n], i) => `<dt><b>${n.toLocaleString('en-GB')}</b>${name}</dt><dd class="${lost[i] === worst ? 'worst' : ''}" style="--from: ${n / all}; --to: ${(steps[i + 1]?.[1] ?? n) / all}">${lost[i] ? `${lost[i]} left` : ''}</dd>`).join('');
</script>
```

## Treemap
A whole cut into blocks, each as big as its share.
> Build the chart of where a village hall's money goes.
- Bigger blocks come first, from the top left.
- Names and amounts sit inside when they fit. The rest are read by pointing.
- One colour, with the block from the title picked out.
- It's cut again for a narrow screen, so blocks never turn into slivers.
Avoid: a border round every block, two levels at once on a phone, colours that mean nothing.
Done: you can say what costs most and roughly how much more.
Also: tree map
Stage: half 440
```html
<style>
/*chart*/
.u-treemap { position: relative; height: 300px; outline-offset: 6px; }
.u-treemap div { position: absolute; box-sizing: border-box; padding: 8px 10px; overflow: hidden; line-height: 1.2; white-space: nowrap; color: var(--u-on-accent); background: var(--u-accent); border-radius: 4px; }
.u-treemap div:first-child { color: #17191c; background: #f2542d; }
.u-treemap b { display: block; font-size: 1.0625rem; font-weight: 750; letter-spacing: -.02em; }
@media (max-width: 480px) { .u-treemap div { padding: 7px 8px; } .u-treemap b { font-size: 1rem; } }
.u-treemap .on { color: var(--u-ground) !important; background: var(--u-ink) !important; }
</style>
<figure class="u-chart"><figcaption>Heating costs more than the roof<span>Spending at the hall in 2026, £11,900 in all</span></figcaption><div class="u-treemap"></div></figure>
<script>
/*tips-js*/
const costs = [['Heating', 4100], ['Roof', 3200], ['Cleaning', 1900], ['Insurance', 1500], ['Piano', 600], ['Tea', 420], ['Bulbs', 180]], plot = document.querySelector('.u-treemap');
// Fills the short side with blocks as long as that keeps them close to square.
const cut = (items, x, y, w, h) => {
  if (!items.length) return [];
  const all = items.reduce((sum, [, n]) => sum + n, 0), side = Math.min(w, h), area = w * h / all;
  const shape = row => { const sum = row.reduce((s, [, n]) => s + n, 0) * area; return Math.max(...row.map(([, n]) => { const a = side ** 2 * n * area / sum ** 2; return Math.max(a, 1 / a); })); };
  let count = 1;
  while (count < items.length && shape(items.slice(0, count + 1)) <= shape(items.slice(0, count))) count++;
  const row = items.slice(0, count), sum = row.reduce((s, [, n]) => s + n, 0), deep = sum * area / side;
  let along = 0;
  const blocks = row.map(([name, n]) => { const size = n / sum * side, block = w >= h ? [name, n, x, y + along, deep, size] : [name, n, x + along, y, size, deep]; along += size; return block; });
  return [...blocks, ...(w >= h ? cut(items.slice(count), x + deep, y, w - deep, h) : cut(items.slice(count), x, y + deep, w, h - deep))];
};
const draw = () => {
  plot.innerHTML = cut(costs, 0, 0, plot.clientWidth, plot.clientHeight).map(([name, n, x, y, w, h]) => `<div data-tip="${name}, £${n.toLocaleString('en-GB')}" style="left:${x}px;top:${y}px;width:${w - 2}px;height:${h - 2}px"><b>${name}</b>£${n.toLocaleString('en-GB')}</div>`).join('');
  for (const block of plot.children) if (block.scrollWidth > block.clientWidth || block.scrollHeight > block.clientHeight) block.textContent = ''; // no half words
};
new ResizeObserver(draw).observe(plot);
tips(plot.closest('figure'), plot);
</script>
```

## Sankey diagram
Where something comes from and where it ends up.
> Build the chart of a house's water, from the pipe to where it's used.
- The bands are as thick as the amount that flows.
- The one in the title is picked out, and the rest are quiet.
- Every end is named, with its amount.
- Pointing at a band says from where, to where and how much.
Avoid: more than eight ends, bands that cross for no reason, loops.
Done: you find the leak.
Also: sankey chart, flow diagram
Stage: wide 440
```html
<style>
/*chart*/
.u-chart .flow { fill: none; stroke: var(--u-accent); stroke-opacity: .38; }
.u-chart .flow.key { stroke: #f2542d; stroke-opacity: .85; }
.u-chart .flow.on { stroke: var(--u-ink); stroke-opacity: .75; }
.u-chart .end { fill: var(--u-ink); }
.u-chart .name { font-weight: 700; }
</style>
<figure class="u-chart" style="--wide: 56rem"><figcaption>A fifth of the water never reaches a tap<span>Litres a day at 14 Mill Lane</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const flows = [['Mains', 'Washing', 118], ['Mains', 'Kitchen', 64], ['Mains', 'Toilet', 40], ['Mains', 'A leak', 79], ['Rain tank', 'Toilet', 52], ['Rain tank', 'Garden', 47]], key = 'A leak';
const ends = side => [...new Set(flows.map(flow => flow[side]))].map(name => ({ name, sum: flows.reduce((sum, flow) => sum + (flow[side] === name ? flow[2] : 0), 0) }));
chart(document.querySelector('.u-chart'), 300, w => {
  const all = flows.reduce((sum, flow) => sum + flow[2], 0), gap = 14;
  const place = list => { const scale = 236 / all; let y = (300 - all * scale - gap * (list.length - 1)) / 2; return Object.fromEntries(list.map(({ name, sum }) => { const spot = { y, next: y, tall: sum * scale, sum, scale }; y += sum * scale + gap; return [name, spot]; })); };
  const from = place(ends(0)), to = place(['Washing', 'Kitchen', 'A leak', 'Toilet', 'Garden'].map(name => ends(1).find(end => end.name === name)));
  const bands = [...flows].sort((a, b) => Object.keys(to).indexOf(a[1]) - Object.keys(to).indexOf(b[1])).map(([a, b, n]) => {
    const thick = n * from[a].scale, y1 = from[a].next + thick / 2, y2 = to[b].next + thick / 2;
    from[a].next += thick; to[b].next += thick;
    return `<path class="flow ${b === key ? 'key' : ''}" data-tip="${a} to ${b[0].toLowerCase()}${b.slice(1)}, ${n} litres" stroke-width="${thick}" d="M10 ${y1}C${w / 2} ${y1} ${w / 2} ${y2} ${w - 10} ${y2}"/>`;
  }).join('');
  const labels = (side, x, anchor) => Object.entries(side).map(([name, { y, tall, sum }]) => `<rect class="end" x="${anchor === 'end' ? w - 10 : 0}" y="${y}" width="10" height="${tall}" rx="2"/><text class="name" x="${x}" y="${y + tall / 2 + 5}" text-anchor="${anchor}">${name}, ${sum}</text>`).join('');
  return bands + labels(from, 20, 'start') + labels(to, w - 20, 'end');
});
</script>
```

## Candlestick chart
Where a price opened, where it closed and how far it wandered.
> Build the weekly price of cocoa for a chocolate maker.
- Weeks that rose are hollow and weeks that fell are filled, so it works without colour.
- The thin line is the highest and lowest price that week.
- Pointing at a week gives all four numbers.
- One line underneath explains how to read it.
Avoid: red and green as the only difference, a black background, more weeks than there are pixels for.
Done: someone who has never seen one can read it after the first week.
Also: ohlc, stock chart
Stage: half 440
```html
<style>
/*chart*/
.u-chart .week path { stroke: var(--u-accent); stroke-width: 2; }
.u-chart .week rect { fill: var(--u-accent); stroke: var(--u-accent); stroke-width: 2; }
.u-chart .week.up rect { fill: var(--u-ground); }
.u-chart .week.on :is(path, rect) { stroke: #f2542d; }
.u-chart p { margin: 12px 0 0; }
.u-chart p i { display: inline-block; width: 12px; height: 18px; margin: 0 4px -3px; box-sizing: border-box; border: 2px solid var(--u-accent); border-radius: 2px; }
</style>
<figure class="u-chart"><figcaption>Cocoa climbed until October, then fell back<span>Pounds a tonne, week by week since August</span></figcaption><svg></svg><p><i style="background: var(--u-ground)"></i>the price rose that week, <i style="background: var(--u-accent)"></i>it fell</p></figure>
<script>
/*tips-js*/
/*chart-js*/
let price = 5200;
const weeks = Array.from({ length: 20 }, (_, i) => { const open = price, close = price = Math.round((open + Math.sin(i / 3) * 230 + (i * 71 % 23 - 11) * 14) / 10) * 10; return { open, close, high: Math.max(open, close) + 60 + i * 31 % 90, low: Math.min(open, close) - 50 - i * 47 % 80 }; });
const least = Math.min(...weeks.map(week => week.low)), most = Math.max(...weeks.map(week => week.high)), pounds = n => `£${n.toLocaleString('en-GB')}`;
chart(document.querySelector('.u-chart'), 230, w => {
  const left = 52, band = (w - left) / weeks.length, thick = Math.min(16, band - 4), y = n => 218 - (n - least) / (most - least) * 206;
  return [5000, 5500, 6000].filter(n => n > least && n < most).map(n => `<path class="grid" d="M${left} ${y(n)}H${w}"/><text x="${left - 8}" y="${y(n) + 5}" text-anchor="end">${pounds(n)}</text>`).join('')
    + weeks.map(({ open, close, high, low }, i) => { const x = left + band * (i + .5); return `<g class="week ${close > open ? 'up' : ''}" data-tip="Week ${i + 1}: opened ${pounds(open)}, closed ${pounds(close)}, between ${pounds(low)} and ${pounds(high)}"><rect x="${x - band / 2}" y="0" width="${band}" height="230" style="fill: transparent; stroke: none"/><path d="M${x} ${y(high)}V${y(low)}"/><rect x="${x - thick / 2}" y="${y(Math.max(open, close))}" width="${thick}" height="${Math.max(2, Math.abs(y(open) - y(close)))}" rx="2"/></g>`; }).join('');
});
</script>
```

## Histogram
How often each amount turns up.
> Build the chart of how long 240 people waited at a clinic.
- Each bar covers the same number of minutes, and the bars touch.
- The middle person is marked with a dashed line and a sentence.
- You can change how many minutes one bar covers.
- The axis starts at nought and shows real minutes.
Avoid: naming the average when a few long waits distort it, uneven bars, gaps between them.
Done: you see the long tail that an average would hide.
Also: distribution
Stage: half 460
```html
<style>
/*btn*/
/*chart*/
.u-chart .bar { fill: var(--u-accent); }
.u-chart .bar.on { fill: var(--u-ink); }
.u-chart .half { stroke: #f2542d; stroke-width: 2.5; stroke-dasharray: 6 4; }
.u-chart .half-text { font-weight: 800; }
.u-bin-size { display: flex; align-items: center; gap: 8px; margin-top: 14px; }
.u-bin-size [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: inset 0 3px var(--u-accent-press); }
.u-bin-size .u-btn { --pad: 13px; }
</style>
<figure class="u-chart"><figcaption>Half were seen within 17 minutes<span>But one in ten waited over 40</span></figcaption><svg></svg><div class="u-bin-size" role="group" aria-label="Minutes in each bar"><button type="button" class="u-btn">2</button><button type="button" class="u-btn">5</button><button type="button" class="u-btn">10</button><span>minutes a bar</span></div></figure>
<script>
/*tips-js*/
/*chart-js*/
// 240 made-up waits: most are short, and a few are very long.
const waits = Array.from({ length: 240 }, (_, i) => { const share = .015 + .953 * (i + .5) / 240; return 17 * (share / (1 - share)) ** .44; }), half = waits[120], pick = document.querySelector('.u-bin-size');
let size = 5;
const draw = chart(document.querySelector('.u-chart'), 220, w => {
  const bars = Array.from({ length: Math.ceil(75 / size) }, (_, i) => waits.filter(wait => wait >= i * size && wait < (i + 1) * size).length), most = Math.max(...bars), low = 190, x = n => n / 75 * w, y = n => low - n / most * 168;
  return bars.map((n, i) => n ? `<path class="bar" data-tip="${n} people waited ${i * size} to ${(i + 1) * size} minutes" d="M${x(i * size)} ${low}V${y(n)}H${x((i + 1) * size) - 1.5}V${low}z"/>` : '').join('')
    + `<path class="grid" d="M0 ${low}H${w}"/>` + [0, 15, 30, 45, 60, 75].map(n => `<text x="${x(n)}" y="${low + 22}" text-anchor="${n ? n === 75 ? 'end' : 'middle' : 'start'}">${n}</text>`).join('')
    + `<path class="half" d="M${x(half)} 0V${low}"/><text class="half-text" x="${x(half) + 8}" y="13">17 minutes</text>`;
});
const mark = () => { for (const button of pick.querySelectorAll('button')) button.ariaPressed = +button.textContent === size; };
pick.addEventListener('click', event => { if (event.target.matches('button')) { size = +event.target.textContent; mark(); draw(); } });
mark();
</script>
```

## Bullet chart
A number against its target, in one thin row.
> Build the chart of money raised by four charity shops against what they aimed for.
- The bar is what they raised, and the upright line is the target.
- All rows share one scale.
- Whether they got there is also said in words.
- Rows are ordered by how far they are past the target.
Avoid: a dial for each shop, a bar in red because it's 2% short, three shades of grey behind the bar with no explanation.
Done: you see who made it without reading any numbers.
Also: target chart
Stage: half 380
```html
<style>
/*chart*/
.u-aim { display: grid; gap: 16px; margin: 0; padding: 0; list-style: none; }
.u-aim p { display: flex; justify-content: space-between; margin: 0 0 5px; }
.u-aim div { position: relative; height: 22px; background: var(--u-ground); border-radius: 4px; }
.u-aim div::before { content: ""; position: absolute; inset: 0 auto 0 0; width: calc(var(--got) * 1%); background: var(--u-accent); border-radius: 0 4px 4px 0; }
.u-aim div::after { content: ""; position: absolute; left: calc(var(--aim) * 1% - 2px); top: -5px; bottom: -5px; width: 4px; background: #f2542d; border-radius: 1px; }
.u-key { display: inline-block; width: 4px; height: 18px; margin: 0 6px -3px 2px; background: #f2542d; border-radius: 1px; }
</style>
<figure class="u-chart"><figcaption>Three of the four shops made it<span>Raised this year, with what they aimed for marked <i class="u-key"></i></span></figcaption><ul class="u-aim"></ul></figure>
<script>
const shops = [['Whitby', 41200, 33000], ['Hexham', 28700, 26000], ['Kendal', 36100, 35000], ['Ripon', 19400, 25000]], most = 44000, pounds = n => `£${n.toLocaleString('en-GB')}`;
document.querySelector('.u-aim').innerHTML = shops.map(([name, got, aim]) => `<li><p><b>${name}, ${pounds(got)}</b><span>${got >= aim ? `${pounds(got - aim)} over` : `${pounds(aim - got)} short`}</span></p><div style="--got: ${got / most * 100}; --aim: ${aim / most * 100}"></div></li>`).join('');
</script>
```

## Waterfall chart
How you get from one total to another, a step at a time.
> Build the chart of a payslip, from what was earned to what reaches the bank.
- It starts and ends with a full bar. Each step in between floats where the last one stopped.
- Money added and money taken off differ in colour, and in the plus or minus in front.
- Every step has its name and its amount.
- It runs down the page, so long names fit on a phone.
Avoid: hiding small steps in "other", gradients, steps in alphabetical order.
Done: someone on their first job can see where £640 went.
Also: bridge chart
Stage: half 440
```html
<style>
/*chart*/
.u-fall { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0 14px; margin: 0; padding: 0; list-style: none; }
.u-fall li { display: contents; }
.u-fall div { position: relative; height: 34px; border-left: 1px solid var(--u-ink); }
.u-fall div::before { content: ""; position: absolute; left: calc(var(--from) * 1%); width: calc(var(--size) * 1%); top: 5px; bottom: 5px; background: var(--k); border-radius: 3px; }
.u-fall div::after { content: ""; position: absolute; left: calc(var(--join) * 1% - 1px); top: 29px; height: 10px; border-left: 1px solid var(--u-ink); }
.u-fall li:last-child div::after { display: none; }
.u-fall .sum { font-weight: 800; }
.u-fall span:last-child { text-align: right; }
</style>
<figure class="u-chart"><figcaption>£2,850 earned, £2,210 in the bank<span>Your pay for November</span></figcaption><ul class="u-fall"></ul></figure>
<script>
const steps = [['Basic pay', 2600], ['Overtime', 250], ['Income tax', -297], ['National Insurance', -151], ['Pension', -130], ['Student loan', -62]], most = 2900, pounds = n => `£${Math.abs(n).toLocaleString('en-GB')}`;
let total = 0;
const row = (name, from, to, kind) => `<li><span class="${kind}">${name}</span><div style="--from: ${Math.min(from, to) / most * 100}; --size: ${Math.abs(to - from) / most * 100}; --join: ${to / most * 100}; --k: ${kind ? 'var(--u-accent)' : to > from ? '#0e9b91' : '#f2542d'}"></div><span class="${kind}">${kind ? '' : to > from ? '+' : '−'}${pounds(to - from)}</span></li>`;
document.querySelector('.u-fall').innerHTML = steps.map(([name, n], i) => { const from = total; total += n; return row(name, from, total, i ? '' : 'sum'); }).join('') + row('In the bank', 0, total, 'sum');
</script>
```

## Box plot
The usual range, and how far the rest strays.
> Build the chart of how late four bus routes run.
- The box holds the middle half of all journeys, and the line in it is the middle one.
- The arms reach the usual best and worst, and dots are the rare ones.
- A sentence says how to read the box, for people who've never seen one.
- Routes are sorted by their middle journey.
Avoid: showing it to the public with no explanation, colouring each route, bars of averages that hide the bad days.
Done: you'd pick the 47, and you can say why.
Also: box and whisker
Stage: half 460
```html
<style>
/*chart*/
.u-chart .arm { stroke: var(--u-ink); stroke-width: 2; }
.u-chart .box { fill: var(--u-accent); }
.u-chart .on .box { fill: var(--u-ink); }
.u-chart .mid { stroke: #fff; stroke-width: 4; }
.u-chart .rare { fill: none; stroke: var(--u-ink); stroke-width: 2; }
.u-chart .bus { font-size: 1.375rem; font-weight: 850; letter-spacing: -.04em; }
</style>
<figure class="u-chart"><figcaption>The 47 is the one to trust<span>Minutes late. A box holds half of all journeys, and its white line is the middle one</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
// Best, quarter, middle, three quarters, worst, then the rare ones.
const routes = { 47: [0, 1, 2, 4, 7, [11]], 12: [0, 2, 4, 8, 15, [21]], X3: [1, 4, 7, 12, 22, [28]], 60: [0, 3, 9, 17, 29, []] };
chart(document.querySelector('.u-chart'), 262, w => {
  const left = 48, x = n => left + n / 30 * (w - left - 10), low = 228;
  return [0, 10, 20, 30].map(n => `<path class="grid" d="M${x(n)} 0V${low}"/><text x="${x(n)}" y="${low + 24}" text-anchor="middle">${n}</text>`).join('')
    + Object.entries(routes).sort((a, b) => a[1][2] - b[1][2]).map(([name, [best, quarter, middle, most, worst, rare]], i) => { const y = 30 + i * 56; return `<text class="bus" x="0" y="${y + 7}">${name}</text><g data-tip="${name}: usually ${quarter} to ${most} minutes late, at worst ${worst}"><rect x="${x(best)}" y="${y - 20}" width="${x(worst) - x(best)}" height="40" fill="transparent"/><path class="arm" d="M${x(best)} ${y}H${x(worst)}M${x(worst)} ${y - 9}v18M${x(best)} ${y - 9}v18"/><rect class="box" x="${x(quarter)}" y="${y - 15}" width="${x(most) - x(quarter)}" height="30" rx="3"/><path class="mid" d="M${x(middle)} ${y - 15}v30"/>${rare.map(n => `<circle class="rare" cx="${x(n)}" cy="${y}" r="5"/>`).join('')}</g>`; }).join('');
});
</script>
```

## Live chart
Readings that keep coming, with a line they shouldn't cross.
> Build the sound level in a library's reading room, as it happens.
- The latest number is large and changes once a second, however fast the line moves.
- The limit is a dashed line with its name on it.
- It can be paused, and it pauses itself when the tab is hidden.
- With reduced motion it steps along once a second.
Avoid: a scale that jumps about, sixty numbers a second, a line that wobbles when nothing changes.
Done: a librarian sees it cross the line from across the room.
Also: real-time chart, streaming data
Stage: wide 400
```html
<style>
/*btn*/
/*chart*/
.u-chart figcaption { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 18px; }
.u-chart figcaption span { flex: 1; min-width: 6rem; }
.u-chart figcaption b { min-width: 1.25em; font-size: 4.5rem; line-height: .8; font-weight: 850; letter-spacing: -.07em; }
.u-chart figcaption .u-btn { margin-left: auto; letter-spacing: 0; }
.u-chart .line { fill: none; stroke: var(--u-accent); stroke-width: 3; stroke-linejoin: round; }
.u-chart .limit { stroke: var(--u-ink); stroke-width: 1.5; stroke-dasharray: 6 4; }
.u-chart.loud b { color: var(--u-danger); }
</style>
<figure class="u-chart" style="--wide: 56rem"><figcaption><b></b><span style="margin: 0">decibels in the reading room</span><button type="button" class="u-btn">Pause</button></figcaption><svg role="img" aria-label="Sound level over the last half minute"></svg></figure>
<script>
const root = document.querySelector('.u-chart'), svg = root.querySelector('svg'), big = root.querySelector('b'), button = root.querySelector('button'), limit = 55, tall = 210;
let t = 0, running = true, last = 0;
const sound = n => 38 + Math.sin(n / 9) * 3 + Math.sin(n / 2.3) * 2 + 24 * Math.max(0, Math.sin(n / 31)) ** 12; // stands in for a microphone
const levels = Array.from({ length: 180 }, () => sound(t += .35)), y = n => tall - (n - 25) / 45 * tall;
svg.style.height = `${tall}px`;
const draw = () => {
  const w = svg.clientWidth;
  svg.setAttribute('viewBox', `0 0 ${w} ${tall}`);
  svg.innerHTML = `${[30, 40, 50, 60].map(n => `<path class="grid" d="M0 ${y(n)}H${w}"/><text x="0" y="${y(n) - 5}">${n}</text>`).join('')}<path class="limit" d="M0 ${y(limit)}H${w}"/><path class="line" d="M${levels.map((n, i) => `${32 + i / (levels.length - 1) * (w - 32)} ${y(n)}`).join('L')}"/><text x="${w}" y="${y(limit) - 6}" text-anchor="end" style="font-weight: 700; paint-order: stroke; stroke: var(--u-tint); stroke-width: 6">Too loud, ${limit}</text>`; // 32 keeps the line off the numbers
};
const say = () => { const now = levels.at(-1); big.textContent = Math.round(now); root.classList.toggle('loud', now > limit); };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tick = time => {
  if (running && time - last > (still ? 1000 : 60)) { last = time; levels.push(sound(t += .35)); levels.shift(); draw(); }
  requestAnimationFrame(tick); // stops by itself while the tab is hidden
};
button.addEventListener('click', () => { running = !running; button.textContent = running ? 'Pause' : 'Carry on'; });
setInterval(() => { if (running) say(); }, 1000);
draw(); say(); requestAnimationFrame(tick);
</script>
```

## Uptime bar
One mark a day, and the bad days stand out.
> Build the record of a website's last 45 days.
- Each day is a bar. A day with trouble is shorter and in another colour.
- Pointing at a day gives its date and what went wrong.
- The sum is in words: "Down for 47 minutes in 45 days".
- Ordinary days all look the same.
Avoid: "99.98%" with no idea what that means, green bars, hiding the one bad week.
Done: you see at once when the trouble was.
Also: status page, tracker
Stage: half 300
```html
<style>
/*chart*/
.u-uptime { display: flex; align-items: flex-end; gap: 2px; height: 64px; outline-offset: 8px; }
.u-uptime i { flex: 1; height: calc(100% - var(--off, 0) * 1%); background: var(--u-accent); border-radius: 2px; }
.u-uptime i.bad { background: #f2542d; }
.u-uptime i.on { background: var(--u-ink); }
.u-uptime-ends { display: flex; justify-content: space-between; margin: 8px 0 0; }
</style>
<figure class="u-chart"><figcaption>Down for 47 minutes in 45 days<span>All of it was on two evenings in November</span></figcaption><div class="u-uptime"></div><p class="u-uptime-ends"><span>9 November</span><span>Today</span></p></figure>
<script>
/*tips-js*/
const plot = document.querySelector('.u-uptime'), trouble = { 11: ['38 minutes, the database was full', 68], 12: ['9 minutes, putting that right', 40] }, end = new Date(2026, 11, 23);
plot.innerHTML = Array.from({ length: 45 }, (_, i) => { const day = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 44 + i).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' }), [why, off] = trouble[i] ?? []; return `<i class="${why ? 'bad' : ''}" style="--off: ${off ?? 0}" data-tip="${day}: ${why ? `down for ${why}` : 'fine all day'}"></i>`; }).join('');
tips(plot.closest('figure'), plot);
</script>
```

## Region map
A map where every place is the same size.
> Build the map of where a jam maker's orders went.
- Each region is one tile, so small ones can be seen as easily as large ones.
- Tiles sit roughly where the places are.
- Darker means more, and each has its number.
- Pointing at a tile gives its full name.
Avoid: a real map where the emptiest place looks the most important, a globe, colours without numbers.
Done: people find their own region without a list.
Also: tile map, cartogram, equal area map, hexagon map
Stage: half 500
```html
<style>
/*chart*/
.u-tiles { position: relative; width: min(20rem, 100%); aspect-ratio: 1 / 1.02; margin: 0 auto; outline-offset: 4px; }
.u-tiles div { position: absolute; left: calc(var(--x) * 1%); top: calc(var(--y) * 1%); display: grid; place-content: center; width: 21.8%; aspect-ratio: 1 / 1.13; text-align: center; font-size: .9375rem; line-height: 1.15; color: var(--on); background: color-mix(in srgb, var(--u-accent) calc(var(--n) * 1%), var(--u-ground)); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
.u-tiles b { font-size: 1.1875rem; }
.u-tiles .on { color: var(--u-ground); background: var(--u-ink); }
</style>
<figure class="u-chart" style="--wide: 24rem"><figcaption>Scotland and Yorkshire ate half the jam<span>Orders by region this winter</span></figcaption><div class="u-tiles"></div></figure>
<script>
/*tips-js*/
const regions = [['Scotland', 'Sco', 412, 1.5, 0], ['Northern Ireland', 'NI', 38, 0, 1], ['North East', 'NE', 121, 2, 1], ['North West', 'NW', 144, 1.5, 2], ['Yorkshire', 'Yor', 368, 2.5, 2], ['Wales', 'Wal', 77, 1, 3], ['West Midlands', 'WM', 62, 2, 3], ['East Midlands', 'EM', 58, 3, 3], ['South West', 'SW', 95, .5, 4], ['South East', 'SE', 83, 1.5, 4], ['London', 'Lon', 101, 2.5, 4], ['East', 'East', 49, 3.5, 4]].map(([name, short, n, col, row]) => ({ name, short, n, x: col * 22.4, y: row * 18.5 }));
const plot = document.querySelector('.u-tiles'), most = Math.max(...regions.map(region => region.n));
plot.innerHTML = regions.map(({ name, short, n, x, y }) => { const deep = n / most * 100; return `<div data-tip="${name}, ${n} orders" style="--x: ${x}; --y: ${y}; --n: ${deep}; --on: ${deep > 55 ? 'var(--u-on-accent)' : 'var(--u-ink)'}">${short}<b>${n}</b></div>`; }).join('');
tips(plot.closest('figure'), plot);
</script>
```

## Network graph
Who's connected to whom.
> Build the chart of which characters share a scene in a village play.
- Things that are connected drift together, then it stops moving.
- Pointing at one lights up its connections and quietens the rest.
- Anything can be dragged and stays where you put it.
- Every name can be read. If they can't fit, there's a list instead.
Avoid: hundreds of dots, movement that never settles, arrows that mean nothing.
Done: you can see who holds the story together.
Also: node graph, relationships, force graph
Stage: wide 480
```html
<style>
/*chart*/
.u-chart .tie { stroke: var(--u-accent); stroke-opacity: .45; stroke-width: 2.5; }
.u-chart .who { cursor: grab; touch-action: none; }
.u-chart .who circle { fill: var(--u-accent); }
.u-chart .who circle:first-child { fill: transparent; }
.u-chart .who.big circle:last-of-type { fill: #f2542d; }
.u-chart .who text { font-weight: 700; text-anchor: middle; paint-order: stroke; stroke: var(--u-tint); stroke-width: 5; stroke-linejoin: round; }
.u-chart svg.lit :is(.tie, .who) { opacity: .22; }
.u-chart svg.lit :is(.tie, .who).near { opacity: 1; stroke-opacity: 1; }
</style>
<figure class="u-chart" style="--wide: 56rem"><figcaption>Without the postwoman there is no play<span>A line joins two people who share a scene</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*drag-js*/
const ties = ['Postwoman Baker', 'Postwoman Vicar', 'Postwoman Widow', 'Postwoman Doctor', 'Postwoman Twins', 'Postwoman Publican', 'Baker Vicar', 'Baker Son', 'Vicar Widow', 'Publican Sailor', 'Publican Doctor', 'Sailor Widow', 'Twins Teacher', 'Teacher Inspector'].map(tie => tie.split(' '));
const figure = document.querySelector('.u-chart'), svg = figure.querySelector('svg'), tall = 330, w = svg.clientWidth, people = [...new Set(ties.flat())].map((name, i, all) => ({ name, x: w / 2 + Math.cos(i / all.length * 6.28) * w * .3, y: tall / 2 + Math.sin(i / all.length * 6.28) * 110, dx: 0, dy: 0, count: ties.filter(tie => tie.includes(name)).length }));
const find = name => people.find(person => person.name === name), size = person => 8 + person.count * 3, stretch = Math.max(.75, w / 520), most = Math.max(...people.map(person => person.count));
svg.style.height = `${tall}px`; svg.setAttribute('viewBox', `0 0 ${w} ${tall}`);
svg.innerHTML = ties.map(([a, b]) => `<path class="tie" data-a="${a}" data-b="${b}"/>`).join('') + people.map(person => `<g class="who ${person.count === most ? 'big' : ''}" data-tip="${person.name} shares scenes with ${person.count}"><circle r="28"/><circle r="${size(person)}"/><text y="${size(person) + 17}">${person.name}</text></g>`).join('');
const lines = [...svg.querySelectorAll('.tie')], dots = [...svg.querySelectorAll('.who')];
const step = strength => {
  for (const a of people) for (const b of people) if (a !== b) { const x = (a.x - b.x) / stretch, y = a.y - b.y, far = Math.hypot(x, y) || 1, push = Math.min(6, 2600 / far ** 2) * strength; a.dx += x / far * push; a.dy += y / far * push; }
  // Keep each name off the dot below it, and off the name beside it.
  for (const a of people) for (const b of people) if (a !== b) {
    const right = b.x - a.x, down = b.y - a.y, level = Math.abs(down + size(b) - size(a)) < 18;
    if (down > 0 && down < size(a) + size(b) + 24 && Math.abs(right) < a.name.length * 4.5 + size(b)) { a.dy -= 3 * strength; b.dy += 3 * strength; }
    if (level && Math.abs(right) < (a.name.length + b.name.length) * 5.4) { const push = (Math.sign(right) || 1) * 1.5 * strength; a.dx -= push; b.dx += push; }
  }
  for (const [p, q] of ties) { const a = find(p), b = find(q), x = (b.x - a.x) / stretch, y = b.y - a.y, pull = (Math.hypot(x, y) - 96) * .02 * strength / (Math.hypot(x, y) || 1); a.dx += x * pull; a.dy += y * pull; b.dx -= x * pull; b.dy -= y * pull; }
  for (const person of people) {
    if (!person.held) { person.x += person.dx * stretch + (w / 2 - person.x) * .004; person.y += person.dy + (tall / 2 - person.y) * .008; }
    person.dx *= .8; person.dy *= .8;
    person.x = Math.min(w - 40, Math.max(40, person.x)); person.y = Math.min(tall - 44, Math.max(24, person.y));
  }
};
const draw = () => { dots.forEach((dot, i) => dot.setAttribute('transform', `translate(${people[i].x} ${people[i].y})`)); for (const line of lines) { const a = find(line.dataset.a), b = find(line.dataset.b); line.setAttribute('d', `M${a.x} ${a.y}L${b.x} ${b.y}`); } };
for (let i = 0; i < 260; i++) step(1 - i / 300); // settle first, so nothing moves on load
draw(); tips(figure, svg);
new MutationObserver(() => { const at = dots.findIndex(dot => dot.classList.contains('on')), name = people[at]?.name; svg.classList.toggle('lit', at >= 0); for (const line of lines) line.classList.toggle('near', line.dataset.a === name || line.dataset.b === name); dots.forEach((dot, i) => dot.classList.toggle('near', i === at || ties.some(tie => tie.includes(name) && tie.includes(people[i].name)))); }).observe(svg, { subtree: true, attributeFilter: ['class'], attributeOldValue: true });
dots.forEach((dot, i) => drag(dot, event => { const box = svg.getBoundingClientRect(); people[i].x = (event.clientX - box.x) / box.width * w; people[i].y = event.clientY - box.y; for (let n = 0; n < 4; n++) step(.5); draw(); }, () => { people[i].held = true; }));
</script>
```
