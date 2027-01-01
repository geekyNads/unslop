---
title: Travel
order: 25
group: Everyday life
intro: Someone reads these standing up, with a bag, in a crowd. Say where to go and by when, and keep working when the signal doesn't.
ink: sky
cover: boarding-pass 560
---

## Trip search
One sentence you fill in.
> Build the search form for a rail and ferry booking site.
- The whole search reads as a sentence, with the parts you can change underlined.
- One button turns the journey round.
- Returning is a tick, and the second date appears only then.
- It remembers the last place you left from.
Avoid: six boxes in a row, "Origin" and "Destination", asking for a title and nationality before showing a price.
Done: a first search takes four taps.
Also: flight search, journey planner, booking search
Stage: half 420
```html
<style>
/*kit*/
/*btn*/
.u-trip { --w: 34rem; }
.u-trip .say { font-size: clamp(1.75rem, 7vw, 2.75rem); line-height: 1.25; font-weight: 800; letter-spacing: -.045em; text-wrap: pretty; }
.u-trip :is(select, input[type="date"]) { max-width: 100%; min-height: 48px; padding: 0 4px; font: inherit; letter-spacing: inherit; color: var(--u-accent); background: none; border: 0; border-bottom: 3px solid; border-radius: 0; appearance: none; cursor: pointer; field-sizing: content; }
.u-trip .acts { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-top: 24px; }
</style>
<form class="u-box u-trip"><p class="say">Take <select aria-label="How many people"><option>one of us</option><option selected>two of us</option><option>three of us</option></select> from <select id="from" aria-label="From"><option>Leeds</option><option>Hull</option><option>York</option></select> to <select id="to" aria-label="To"><option>Rotterdam</option><option>Ghent</option><option>Bergen</option></select> on <select aria-label="Leaving"><option>Friday</option><option>Saturday</option><option>Sunday</option></select><span hidden> and back on <select aria-label="Coming back"><option>Monday</option><option>Tuesday</option></select></span>.</p><div class="acts"><button class="u-btn main">Find a way there</button><button type="button" class="u-btn" id="turn">Turn it round</button><button type="button" class="u-btn" id="back" aria-pressed="false">And back</button></div></form>
<script>
const from = document.querySelector('#from'), to = document.querySelector('#to'), back = document.querySelector('#back');
document.querySelector('#turn').addEventListener('click', () => { const [a, b, x, y] = [from.innerHTML, to.innerHTML, from.selectedIndex, to.selectedIndex]; from.innerHTML = b; to.innerHTML = a; from.selectedIndex = y; to.selectedIndex = x; });
back.addEventListener('click', () => { const on = back.ariaPressed !== 'true'; back.ariaPressed = on; document.querySelector('.say span').hidden = !on; });
document.querySelector('.u-trip').addEventListener('submit', event => event.preventDefault());
</script>
```

## Flight result
One way to get there, drawn to scale.
> Build the rows of results on a flight search page.
- Every row shares one time scale, so a long wait looks long.
- Changes are drawn as gaps with the airport and how long you're there.
- The price is for everything you asked for, bags included.
- Rows can be put in order of price, time or fewest changes.
Avoid: "+1" with no explanation, a different layout per airline, "only 2 seats left" in red.
Done: you can tell which one ruins a night's sleep without reading a time.
Also: search result, flight card, itinerary option
Stage: wide 440
```html
<style>
/*kit*/
/*btn*/
.u-fly { --w: 54rem; }
.u-fly .sort { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.u-fly ol > li { display: grid; grid-template-columns: 6.5rem 1fr 5rem; align-items: center; gap: 4px 18px; padding: 14px 0; border-top: 1px solid; }
.u-fly svg { height: 54px; overflow: visible; } .u-fly text { font: 600 15px var(--u-font); fill: var(--u-ink); }
.u-fly .cost { font-size: 1.75rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; text-align: right; }
@container (max-width: 34rem) { .u-fly ol > li { grid-template-columns: 1fr auto; } .u-fly svg { grid-row: 2; grid-column: 1 / -1; } }
.u-fly { container-type: inline-size; }
</style>
<section class="u-box u-fly"><div class="sort" role="group" aria-label="Put first"><button type="button" class="u-btn">Cheapest</button><button type="button" class="u-btn">Quickest</button><button type="button" class="u-btn">Fewest changes</button></div><ol></ol></section>
<script>
const flights = [['Sola Air', 148, [[7.2, 9.4], [13.5, 16]], ['Oslo']], ['Norvind', 212, [[10.1, 14.3]], []], ['Kestrel', 119, [[5.5, 7], [9.2, 11.4], [18.8, 21.6]], ['Paris', 'Munich']]], box = document.querySelector('.u-fly'), keys = [f => f[1], f => f[2].at(-1)[1] - f[2][0][0], f => f[3].length];
const time = h => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round(h % 1 * 60)).padStart(2, '0')}`, long = h => `${Math.floor(h)}h ${Math.round(h % 1 * 60)}m`;
const show = by => {
  box.querySelectorAll('.sort button').forEach((b, i) => { b.ariaPressed = i === by; });
  box.querySelector('ol').innerHTML = flights.toSorted((a, b) => keys[by](a) - keys[by](b)).map(([name, cost, legs, stops]) => {
    const wide = Math.max(260, box.clientWidth > 540 ? box.clientWidth - 230 : box.clientWidth), x = h => (h - 5) / 17 * (wide - 8) + 4, [first, last] = [legs[0][0], legs.at(-1)[1]];
    return `<li><div><b>${name}</b><br>${long(last - first)}</div><svg viewBox="0 0 ${wide} 54" role="img" aria-label="Leaves ${time(first)}, arrives ${time(last)}, ${stops.length ? `changing at ${stops.join(' and ')}` : 'no changes'}"><path stroke="currentColor" stroke-opacity=".25" d="M0 27h${wide}"/>${legs.map(([a, b]) => `<rect x="${x(a)}" y="20" width="${x(b) - x(a)}" height="14" rx="3" fill="var(--u-accent)"/>`).join('')}${x(last) - x(first) < 100 ? `<text x="${(x(first) + x(last)) / 2 - 5}" y="12" text-anchor="end">${time(first)}</text><text x="${(x(first) + x(last)) / 2 + 5}" y="12">${time(last)}</text>` : `<text x="${x(first)}" y="12">${time(first)}</text><text x="${x(last)}" y="12" text-anchor="end">${time(last)}</text>`}${stops.map((s, i) => `<text x="${(x(legs[i][1]) + x(legs[i + 1][0])) / 2}" y="51" text-anchor="middle">${s}</text>`).join('')}</svg><p class="cost">£${cost}</p></li>`;
  }).join('');
};
box.querySelectorAll('.sort button').forEach((b, i) => b.addEventListener('click', () => show(i))); new ResizeObserver(() => show([...box.querySelectorAll('.sort button')].findIndex(b => b.ariaPressed === 'true') || 0)).observe(box); show(0);
</script>
```

## Fare calendar
Which day is the cheap one?
> Build the month of prices on a ferry company's site.
- The height of each bar is the price, so cheap days are gaps you can see.
- The cheapest day is named above the calendar.
- Pressing a day sets the date and says how it compares with the cheapest.
- Days with no sailing are empty, not zero.
Avoid: red and green squares, prices in tiny type, moving to another month by surprise.
Done: someone moves their holiday one day and saves £60.
Also: price calendar, low fare finder, flexible dates
Stage: half 440
```html
<style>
/*kit*/
.u-fares { --w: 34rem; }
.u-fares .days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin: 18px 0 12px; }
.u-fares .days span { text-align: center; }
.u-fares button { position: relative; height: 62px; padding: 0 0 4px; font: 650 clamp(.875rem, 3vw, 1rem)/1 var(--u-font); color: #17191c; background: #fff; border: 1px solid transparent; border-radius: 4px; overflow: hidden; cursor: pointer; }
.u-fares button::before { content: ""; position: absolute; inset: auto 0 0; height: var(--h); background: #9fd0f3; }
.u-fares button b { position: absolute; left: 6px; top: 6px; font-size: .875rem; font-weight: 500; } .u-fares button i { position: absolute; inset: auto 0 6px; font-style: normal; }
.u-fares button:hover { border-color: var(--u-ink); } .u-fares button.low::before { background: var(--u-mark, #f8b62b); background: #f8b62b; } .u-fares button[aria-pressed="true"] { border: 3px solid var(--u-ink); }
</style>
<section class="u-box u-fares"><h3></h3><div class="days"></div><p role="status">Prices are for two of you and a car.</p></section>
<script>
const fares = [142, 138, 121, 96, 158, 210, 188, 128, 119, null, 84, 149, 204, 176, 124, 109, 102, 58, 139, 198, 171, 117, 112, null, 91, 146, 214, 192], low = Math.min(...fares.filter(Boolean)), at = fares.indexOf(low), name = i => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i % 7], box = document.querySelector('.u-fares');
box.querySelector('h3').textContent = `Cheapest is ${name(at)} ${at + 1} February, £${low}`;
box.querySelector('.days').innerHTML = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<span aria-hidden="true">${d}</span>`).join('') + fares.map((n, i) => n ? `<button type="button" aria-pressed="false" class="${n === low ? 'low' : ''}" style="--h: ${n / 214 * 100}%" aria-label="${name(i)} ${i + 1} February, £${n}"><b>${i + 1}</b><i>£${n}</i></button>` : '<span></span>').join('');
box.addEventListener('click', event => { const day = event.target.closest('button'); if (!day) return; for (const b of box.querySelectorAll('button')) b.ariaPressed = b === day; const n = +day.querySelector('i').textContent.slice(1); box.querySelector('[role=status]').textContent = `${day.ariaLabel}. ${n === low ? 'You can’t do better this month.' : `That’s £${n - low} more than the ${at + 1}th.`}`; });
</script>
```

## Boarding pass
Three things, in the order you'll need them.
> Build the boarding pass on an airline's app.
- The gate, the time to be there and the seat are the largest things on it.
- The barcode sits on a white panel with nothing round it, so it scans from a bright phone.
- Turning it over gives the small print: name as on the passport, bags, booking code.
- If the gate changes, the old one stays, crossed out, beside the new one.
Avoid: airport codes with no names, departure time larger than boarding time, a picture of a plane behind the text.
Done: you can read it at arm's length while walking.
Also: ticket, mobile boarding pass, check-in
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-pass { --w: 31rem; display: grid; grid-template-columns: 1fr 8.5rem; color: #17191c; }
.u-pass > div { padding: 20px; background: #fff; }
.u-pass .main { color: #fff; background: #2745bd; border-radius: 14px 0 0 14px; } .u-pass .stub { display: grid; align-content: space-between; border-left: 3px dashed #2745bd; border-radius: 0 14px 14px 0; }
.u-pass h3 { font-size: 1.75rem; }
.u-pass dl { display: grid; grid-template-columns: auto auto; justify-content: space-between; gap: 16px 20px; margin-top: 24px; } .u-pass dd { font-size: clamp(2.25rem, 10vw, 3.5rem); line-height: .95; font-weight: 850; letter-spacing: -.06em; }
.u-pass dl div:first-child { grid-column: 1 / -1; } .u-pass dl div:first-child dd { font-size: clamp(3.5rem, 17vw, 5.5rem); } .u-pass s { margin-right: .15em; font-size: .5em; font-weight: 500; opacity: .75; letter-spacing: -.02em; }
.u-pass .stub b { font-size: 1.125rem; }
.u-pass button { padding: 0; font: 650 1rem/1.3 var(--u-font); text-align: left; color: inherit; background: none; border: 0; text-decoration: underline; text-underline-offset: 3px; min-height: 44px; cursor: pointer; }
@media (max-width: 30rem) { .u-pass { grid-template-columns: 1fr; } .u-pass .main { border-radius: 14px 14px 0 0; } .u-pass .stub { grid-template-columns: 6.5rem 1fr; align-items: center; gap: 0 16px; border: 0; border-top: 3px dashed #2745bd; border-radius: 0 0 14px 14px; } .u-pass .stub svg { grid-row: span 2; } }
</style>
<article class="u-box u-pass"><div class="main"><h3>Leeds to Bergen</h3><dl><div><dt>Go to gate</dt><dd><s>12</s>9</dd></div><div><dt>Be there by</dt><dd>14:05</dd></div><div><dt>Your seat</dt><dd>21F</dd></div></dl></div><div class="stub"><svg viewBox="0 0 21 21" role="img" aria-label="Code to scan at the gate" shape-rendering="crispEdges"></svg><p class="more"><b>Nadia Rahman</b><br>Norvind 418</p><button type="button" aria-expanded="false">Small print</button></div></article>
<script>
const pass = document.querySelector('.u-pass'), code = pass.querySelector('svg'); let seed = 7, cells = '';
const eye = (x, y) => x < 7 && y < 7 || x > 13 && y < 7 || x < 7 && y > 13;
for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) { seed = seed * 16807 % 2147483647; if (!eye(x, y) && seed % 2) cells += `M${x} ${y}h1v1h-1z`; }
code.innerHTML = `<path fill="#17191c" d="${cells}"/>` + [[0, 0], [14, 0], [0, 14]].map(([x, y]) => `<path fill="#17191c" fill-rule="evenodd" d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z"/>`).join('');
const more = pass.querySelector('button'), text = pass.querySelector('.more'), front = text.innerHTML;
more.addEventListener('click', () => { const open = more.ariaExpanded !== 'true'; more.ariaExpanded = open; text.innerHTML = open ? 'One cabin bag<br>Booking <b>K7QF2M</b><br>Doors shut 14:25' : front; more.textContent = open ? 'Who and what' : 'Small print'; });
</script>
```

## Itinerary
The day in order, with the gaps left in.
> Build the day plan for a coach tour of Galicia.
- The next thing is large, and what's finished shrinks out of the way.
- Gaps between things are shown as free time, with how long.
- Each stop says what to have in your hand.
- Moving through the day is a tap on any stop.
Avoid: equal cards for breakfast and a flight, a map that needs signal, "Activity 3".
Done: nobody on the coach asks what's next.
Also: day plan, trip plan, schedule
Stage: 520
```html
<style>
/*kit*/
.u-itinerary li { position: relative; padding: 0 0 0 5.25rem; }
.u-itinerary button { display: block; width: 100%; padding: 9px 0; font: inherit; text-align: left; color: inherit; background: none; border: 0; cursor: pointer; }
.u-itinerary time { position: absolute; left: 0; font-weight: 650; }
.u-itinerary li:not(.gap)::before { content: ""; position: absolute; left: 3.6rem; top: 14px; width: 13px; height: 13px; background: var(--u-ground); border: 2px solid; border-radius: 50%; } .u-itinerary li::after { content: ""; position: absolute; z-index: -1; left: calc(3.6rem + 5.5px); top: 14px; bottom: -14px; width: 2px; background: var(--u-ink); } .u-itinerary li:last-child::after { display: none; }
.u-itinerary ol { isolation: isolate; } .u-itinerary .gap { padding-block: 8px; color: var(--u-muted); } .u-itinerary .gap::after { background: none; border-left: 2px dashed; }
.u-itinerary .done { text-decoration: line-through; opacity: .7; } .u-itinerary .now::before { background: var(--u-accent) !important; }
.u-itinerary strong { display: block; font-weight: 650; } .u-itinerary .now strong { font-size: 2rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; } .u-itinerary small { display: none; margin-top: 6px; font-size: 1rem; } .u-itinerary .now small { display: block; }
</style>
<section class="u-box u-itinerary"><ol></ol></section>
<script>
const day = [['09:00', 'Coach leaves the hotel', 'Bring your big bag down with you'], ['10:30', 'Oyster boats at Cambados', 'Closed shoes, and the blue ticket'], 'Two hours free for lunch', ['14:00', 'Cathedral roof walk', '94 steps. Leave bags on the coach'], 'Free until dinner', ['20:30', 'Dinner at Casa Otero', 'Tell Uxía if you don’t eat fish']], list = document.querySelector('.u-itinerary ol'); let now = 1;
const show = () => { list.innerHTML = day.map((item, i) => typeof item === 'string' ? `<li class="gap">${item}</li>` : `<li class="${i < now ? 'done' : i === now ? 'now' : ''}" ${i === now ? 'aria-current="step"' : ''}><button type="button" data-i="${i}"><time>${item[0]}</time><strong>${item[1]}</strong><small>${item[2]}</small></button></li>`).join(''); };
list.addEventListener('click', event => { const i = event.target.closest('button')?.dataset.i; if (i) { now = +i; show(); list.querySelector(`[data-i="${i}"]`).focus(); } }); show();
</script>
```

## Carriage guide
Where to stand on the platform.
> Build the screen that tells passengers where on the platform their coach will stop.
- The train is drawn the way it will arrive, with the front marked.
- How full each coach is shows as people, not a percentage.
- Your own coach is marked, with the letter painted on the platform.
- Press any coach to see what's in it.
Avoid: red for busy, a seat map, "Zone 4" that isn't written anywhere on the platform.
Done: people spread out along the platform by themselves.
Also: train formation, coach layout, seat availability
Stage: wide 360
```html
<style>
/*kit*/
.u-coaches { --w: 56rem; }
.u-coaches .train { display: flex; gap: 4px; margin: 18px 0; padding-bottom: 8px; overflow-x: auto; }
.u-coaches li { flex: 1 0 6.5rem; } .u-coaches button { width: 100%; padding: 0; font: 700 1rem/1.3 var(--u-font); color: var(--u-ink); background: none; border: 0; cursor: pointer; }
.u-coaches svg { background: var(--u-ground); border: 2px solid var(--u-ink); border-radius: 5px; } .u-coaches .train li:first-child svg { border-radius: 34px 5px 5px 12px; }
.u-coaches button[aria-pressed="true"] svg { background: #f8b62b; } .u-coaches button span { display: block; padding-top: 6px; }
.u-coaches p { font-size: 1.125rem; }
</style>
<section class="u-box u-coaches"><h3>You’re in coach C. Stand by the letter F.</h3><ol class="train"></ol><p role="status"></p></section>
<script>
const coaches = [['A', 1, 'First class, and the quiet end'], ['B', 5, 'The café is here'], ['C', 3, 'Your seat, 24, is by the window'], ['D', 6, 'Busiest, because it stops by the stairs'], ['E', 2, 'Room for bikes and wheelchairs'], ['F', 1, 'Mostly empty, and worth the walk']], box = document.querySelector('.u-coaches'), row = box.querySelector('ol');
const person = (x, on) => `<g fill="${on ? '#17191c' : 'none'}" stroke="#17191c" stroke-width="1.6" transform="translate(${x} 16)"><circle cx="6" cy="6" r="4"/><path d="M0 26V18q0-5 6-5t6 5v8z"/></g>`;
row.innerHTML = coaches.map(([name, full]) => `<li><button type="button" aria-pressed="false" aria-label="Coach ${name}, ${full < 3 ? 'plenty of room' : full < 5 ? 'some seats' : 'nearly full'}"><svg viewBox="0 0 108 56" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map(i => person(8 + i * 16, i < full)).join('')}</svg><span>${name}</span></button></li>`).join('');
const pick = i => { row.querySelectorAll('button').forEach((b, k) => { b.ariaPressed = k === i; }); box.querySelector('[role=status]').textContent = `Coach ${coaches[i][0]}. ${coaches[i][2]}.`; };
row.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick([...row.querySelectorAll('button')].indexOf(b)); }); pick(2);
</script>
```

## Line diagram
Every stop on the way, and which is yours.
> Build the line map shown above the doors of a tram.
- Stops you've passed are hollow, and the tram sits where it really is.
- Stops where you can change carry the colours of the other lines.
- Your stop is marked from the moment you get on, with how many are left.
- A closed stop is crossed out, and the line runs on through it.
Avoid: names at an angle, a scrolling ticker, colour as the only mark of a line.
Done: a visitor gets off at the right stop without asking.
Also: route map, stops, transit line, strip map
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-line { --w: 27rem; }
.u-line ol { position: relative; margin: 14px 0 16px; }
.u-line li { display: flex; align-items: center; gap: 14px; min-height: 40px; }
.u-line li::before { content: ""; z-index: 1; flex: none; width: 20px; height: 20px; margin-left: 5px; background: #fff; border: 5px solid #f2542d; border-radius: 50%; }
.u-line li:not(:last-child)::after { content: ""; position: absolute; left: 11px; width: 8px; height: 40px; margin-top: 40px; background: #f2542d; }
.u-line .gone { color: var(--u-muted); } .u-line .gone::before { border-color: #f7a58e; } .u-line .gone::after { background: #f7a58e !important; }
.u-line .here::before { width: 30px; height: 30px; margin: 0 -5px 0 0; background: #17191c; border-color: #17191c; border-radius: 6px; } .u-line .here, .u-line .mine { font-size: 1.375rem; font-weight: 800; letter-spacing: -.03em; }
.u-line .shut { text-decoration: line-through; } .u-line .shut::before { background: #17191c; border-color: #17191c; scale: .6; }
.u-line i { display: inline-block; padding: 1px 8px; font: 700 .9375rem/1.5 var(--u-font); letter-spacing: 0; color: #fff; background: var(--k); border-radius: 4px; }
</style>
<section class="u-box u-line"><h3 role="status"></h3><ol></ol><button type="button" class="u-btn">Next stop</button></section>
<script>
const stops = [['Ferry Terminal'], ['Fish Market', [['4', '#2745bd']]], ['Rope Walk', , true], ['Town Hall', [['2', '#16794a'], ['7', '#7b1832']]], ['Museum'], ['Garden Suburb'], ['Reservoir']], mine = 5, box = document.querySelector('.u-line'); let at = 1;
const show = () => {
  box.querySelector('ol').innerHTML = stops.map(([name, others = [], shut], i) => `<li class="${i < at ? 'gone' : i === at ? 'here' : ''} ${i === mine ? 'mine' : ''} ${shut ? 'shut' : ''}" ${i === at ? 'aria-current="location"' : ''}>${name}${shut ? ' <span class="u-sr">closed</span>' : ''} ${others.map(([n, k]) => `<i style="--k: ${k}" aria-label="change for line ${n}">${n}</i>`).join('')}</li>`).join('');
  const left = stops.slice(at + 1, mine + 1).filter(s => !s[2]).length; box.querySelector('h3').textContent = at === mine ? 'This is your stop' : left === 1 ? 'Yours is next' : at > mine ? 'You’ve gone past it' : `Yours is ${left} stops away`;
};
box.querySelector('button').addEventListener('click', () => { do at = (at + 1) % stops.length; while (stops[at][2]); show(); }); show();
</script>
```

## Live train
Late, by how much, and what that does to you.
> Build the page for one train on a railway's site.
- It leads with what the delay means for you, not the number of the train.
- The time it was meant to come is crossed out next to the time it will.
- It says whether you'll still make your next train, and which one to take if not.
- It says when this was last checked.
Avoid: "Delayed" with no time, codes for the reason, a refresh button as the only way to know.
Done: someone decides to buy a sandwich instead of running.
Also: train status, live departures, delay, on time
Stage: 480
```html
<style>
/*kit*/
/*range*/
.u-late .u-big { margin: 8px 0 12px -.04em; font-size: 5.5rem; }
.u-late s { font-size: 1.75rem; font-weight: 600; letter-spacing: -.03em; opacity: .7; }
.u-late .next { margin: 18px 0; padding: 14px 16px; color: #17191c; background: #fff; border-left: 8px solid var(--k); } .u-late .next b { display: block; text-wrap: balance; font-size: 1.25rem; letter-spacing: -.02em; }
.u-late label { font-weight: 650; }
</style>
<section class="u-box u-late"><p>Your train to Crewe now leaves at</p><p class="u-big" role="status"></p><p>Platform 4. A lorry hit a bridge near Stoke, and trains are going slowly past it.</p><div class="next" role="status"></div><label for="delay">Try a longer delay</label><div class="u-range"><input type="range" id="delay" min="0" max="40" value="11"></div></section>
<script>
const slider = document.querySelector('#delay'), root = document.querySelector('.u-late'), time = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const show = () => {
  const late = +slider.value, wait = 26 - late, tone = wait >= 8 ? ['#16794a', `You’ll make the 17:20 to Chester`, `${wait} minutes to change`] : wait >= 4 ? ['#f8b62b', 'You’ll have to be quick', `${wait} minutes to reach the 17:20 to Chester`] : ['#f2542d', 'You’ll miss the 17:20 to Chester', 'Take the 17:50 instead. Your ticket works on it'];
  root.querySelector('.u-big').innerHTML = `${time(16 * 60 + 12 + late)} ${late ? '<s>16:12</s>' : ''}`; const next = root.querySelector('.next'); next.style.setProperty('--k', tone[0]); next.innerHTML = `<b>${tone[1]}</b>${tone[2]}`; slider.parentNode.style.setProperty('--at', late / 40);
};
slider.addEventListener('input', show); show();
</script>
```

## Bus stop times
When the next one comes, readable from the kerb.
> Build the live times for a bus stop.
- Minutes, not clock times, until it's more than half an hour.
- A bus that's really being tracked looks different from one that's only on the timetable.
- Choosing a route leaves only that one.
- The last bus of the night says that it is.
Avoid: "Due" for five minutes, a list of twenty, a time that counts down to a bus that never comes.
Done: people know whether to wait or walk.
Also: departures, arrivals, next bus, live times
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-bus { padding: 18px 20px; color: #fff; background: #17191c; border-radius: var(--u-r-panel); }
.u-bus .pick { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0 6px; } .u-bus .pick .u-btn { --pad: 14px; }
.u-bus li { display: grid; grid-template-columns: 3.4rem 1fr auto; align-items: center; gap: 12px; padding: 12px 0; border-top: 1px solid #54595f; }
.u-bus .no { padding: 4px 0; font-size: 1.25rem; font-weight: 800; text-align: center; color: #17191c; background: #f8b62b; border-radius: 4px; }
.u-bus .in { font-size: 2.25rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; } .u-bus .in small { font-size: 1rem; font-weight: 500; letter-spacing: 0; } .u-bus small { font-size: 1rem; } .u-bus .plan { font-weight: 400; }
</style>
<section class="u-box u-bus"><h3>Mill Road, stop B</h3><div class="pick" role="group" aria-label="Route"></div><ul></ul></section>
<script>
const buses = [['12', 'Hospital', 2, 'On Station Road now', 1], ['X7', 'Airport', 9, 'Seen two stops back', 1], ['12', 'Hospital', 17, 'Timetable only', 0], ['40', 'Lakeside', 24, 'Last one tonight', 1]], box = document.querySelector('.u-bus'), pick = box.querySelector('.pick'), routes = ['All', ...new Set(buses.map(b => b[0]))];
pick.innerHTML = routes.map(r => `<button type="button" class="u-btn">${r}</button>`).join('');
const show = route => { for (const b of pick.children) b.ariaPressed = b.textContent === route; box.querySelector('ul').innerHTML = buses.filter(b => route === 'All' || b[0] === route).map(([no, to, min, note, live]) => `<li><b class="no">${no}</b><span>${to}<br><small>${note}</small></span><span class="in ${live ? '' : 'plan'}">${min}<small> min</small></span></li>`).join(''); };
pick.addEventListener('click', event => { if (event.target.matches('button')) show(event.target.textContent); }); show('All');
</script>
```

## Baggage check
Will it fit, and what will it cost?
> Build the bag checker for a coach company.
- You set the size of your bag, and it's drawn beside the largest one allowed.
- The part that sticks out is a different colour.
- The answer comes first, and then what to do about it.
- It covers wheels and handles, which is where people get caught.
Avoid: a table of dimensions, inches and centimetres in one line, finding out at the gate.
Done: someone leaves the big case at home.
Also: luggage allowance, bag size, cabin bag
Stage: 500
```html
<style>
/*kit*/
/*range*/
.u-bag svg { height: 210px; margin-bottom: 8px; }
.u-bag label { display: flex; justify-content: space-between; font-weight: 650; } .u-bag h3 { margin-bottom: 4px; } .u-bag h3 + p { min-height: 2.8em; margin-bottom: 8px; }
</style>
<section class="u-box u-bag"><svg viewBox="0 0 300 210" aria-hidden="true"></svg><div role="status"><h3></h3><p></p></div><label for="tall">Height, with the wheels<output></output></label><div class="u-range"><input type="range" id="tall" min="35" max="80" value="61"></div><label for="wide">Width<output></output></label><div class="u-range"><input type="range" id="wide" min="25" max="60" value="38"></div></section>
<script>
const bag = document.querySelector('.u-bag'), [tall, wide] = bag.querySelectorAll('input'), most = [55, 40];
const show = () => {
  const h = +tall.value, w = +wide.value, k = 2.35, over = Math.max(h - most[0], w - most[1]), left = 150 - w * k / 2, top = 204 - h * k, box = (x, y, a, b, more) => `<rect x="${x}" y="${y}" width="${a}" height="${b}" ${more}/>`;
  bag.querySelector('svg').innerHTML = `<clipPath id="ok">${box(150 - 20 * k, 204 - 55 * k, 40 * k, 55 * k, '')}</clipPath>${box(left, top, w * k, h * k, 'rx="10" fill="#f2542d"')}${box(left, top, w * k, h * k, 'rx="10" fill="#16794a" clip-path="url(#ok)"')}${box(left, top, w * k, h * k, 'rx="10" fill="none" stroke="#17191c" stroke-width="3"')}<path stroke="#17191c" stroke-width="3" fill="none" d="M${150 - 14} ${top}v-4q0-4 4-4h20q4 0 4 4v4M${left + w * k * .3} ${top + 12}V${198}M${left + w * k * .7} ${top + 12}V198"/>${box(150 - 20 * k, 204 - 55 * k, 40 * k, 55 * k, 'fill="none" stroke="#17191c" stroke-width="2" stroke-dasharray="7 6"')}`;
  bag.querySelector('h3').textContent = over > 0 ? `${over} cm too big for the rack` : 'It fits on the rack'; bag.querySelector('h3 + p').textContent = over > 15 ? 'It has to go underneath, for £14.' : over > 0 ? 'Undo the front pocket and measure again, or put it underneath for £14.' : 'Free, and it stays with you.';
  [tall, wide].forEach(s => { s.previousElementSibling; s.parentNode.previousElementSibling.querySelector('output').textContent = `${s.value} cm`; s.parentNode.style.setProperty('--at', (s.value - s.min) / (s.max - s.min)); });
};
bag.addEventListener('input', show); show();
</script>
```

## Packing list
What you need for that weather and that many nights.
> Build a packing list for a walking holiday company.
- Change the nights and the number of socks changes with it.
- What's packed drops to the bottom, crossed out, so what's left is always on top.
- It says what's left to do, not what percentage is done.
- The things people forget are marked, with why.
Avoid: a hundred items, a tick for "clothes", a progress ring.
Done: the charger comes too.
Also: checklist, travel checklist, luggage list
Stage: 520
```html
<style>
/*kit*/
/*tick*/
/*btn*/
.u-packing-list header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; } .u-packing-list header div { display: flex; align-items: center; gap: 6px; } .u-packing-list header .u-btn { --pad: 15px; }
.u-packing-list output { min-width: 5.2rem; text-align: center; font-weight: 700; }
.u-packing-list label { display: flex; align-items: center; gap: 12px; width: 100%; cursor: pointer; } .u-packing-list label b { min-width: 1.6rem; font-size: 1.25rem; text-align: right; } .u-packing-list small { font-size: 1rem; color: var(--u-muted); }
.u-packing-list :checked ~ span { text-decoration: line-through; opacity: .65; } .u-packing-list li { padding: 9px 0; }
</style>
<section class="u-box u-packing-list"><header><h3 role="status"></h3><div><button type="button" class="u-btn" aria-label="One night fewer">−</button><output></output><button type="button" class="u-btn" aria-label="One night more">+</button></div></header><ul class="u-rows"></ul></section>
<script>
const things = [['Pairs of socks', n => n + 1], ['Tops', n => Math.ceil(n / 2) + 1], ['Waterproof trousers', () => 1, 'Rain on two of the days'], ['Charger', () => 1, 'The one everybody forgets'], ['Blister plasters', n => n * 2], ['Boots', () => 1]], packed = new Set([5]), root = document.querySelector('.u-packing-list'), list = root.querySelector('ul'); let nights = 4;
const show = focus => {
  root.querySelector('output').textContent = `${nights} ${nights > 1 ? 'nights' : 'night'}`; const left = things.length - packed.size; root.querySelector('h3').textContent = left ? `${left} to pack` : 'Zip it up';
  list.innerHTML = things.map((t, i) => [t, i]).sort((a, b) => packed.has(a[1]) - packed.has(b[1])).map(([[name, count, why], i]) => `<li><label><input class="u-tick" type="checkbox" data-i="${i}" ${packed.has(i) ? 'checked' : ''}><b>${count(nights)}</b><span>${name}${why ? `<br><small>${why}</small>` : ''}</span></label></li>`).join(''); if (focus) list.querySelector(`[data-i="${focus}"]`).focus();
};
root.querySelectorAll('header button').forEach((b, i) => b.addEventListener('click', () => { nights = Math.min(14, Math.max(1, nights + (i ? 1 : -1))); show(); }));
list.addEventListener('change', event => { const { i } = event.target.dataset; event.target.checked ? packed.add(+i) : packed.delete(+i); show(i); }); show();
</script>
```

## Guests and rooms
Who's coming, in people, not numbers.
> Build the picker for how many are staying at a youth hostel.
- Each guest is drawn, and grown-ups are taller than children.
- Adding a child asks their age straight away, because the price depends on it.
- It works out the beds as you go, and says so in a sentence.
- The buttons stop at what the hostel can really take.
Avoid: a popover hidden in the search bar, "2 Adults · 0 Children · 1 Room", three number boxes.
Done: a family of five books one room, not two.
Also: occupancy picker, guest selector, travellers, passengers
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-party .crowd { height: 128px; border-bottom: 2px solid; }
.u-party li { justify-content: space-between; } .u-party li:first-child { border: 0; } .u-party li div { display: flex; align-items: center; gap: 4px; } .u-party output { min-width: 2.2rem; font-size: 1.5rem; font-weight: 800; text-align: center; } .u-party .u-btn { --pad: 16px; }
.u-party p { margin-top: 8px; font-size: 1.125rem; font-weight: 650; }
</style>
<section class="u-box u-party"><svg class="crowd" viewBox="0 0 320 128" preserveAspectRatio="xMidYMax meet" aria-hidden="true"></svg><ul class="u-rows"></ul><p role="status"></p></section>
<script>
const kinds = [['Grown-ups', 2, 1, 6], ['Children, 3 to 12', 1, 0, 4], ['Babies in a cot', 0, 0, 2]], root = document.querySelector('.u-party'), inks = ['#2745bd', '#f2542d', '#16794a', '#7b1832', '#f8b62b'];
const body = (x, tall, k) => `<g transform="translate(${x} ${126 - tall})" stroke="#17191c" stroke-width="2.5"><circle cx="0" cy="${tall * .13}" r="${tall * .12}" fill="#f2c9a5"/><path fill="${k}" d="M${-tall * .2} ${tall}V${tall * .52}q0-${tall * .22} ${tall * .2}-${tall * .22}t${tall * .2} ${tall * .22}V${tall}z"/></g>`;
root.querySelector('ul').innerHTML = kinds.map(([name]) => `<li><span>${name}</span><div><button type="button" class="u-btn" aria-label="One fewer: ${name}">−</button><output></output><button type="button" class="u-btn" aria-label="One more: ${name}">+</button></div></li>`).join('');
const show = () => {
  const all = kinds.flatMap(([, n], k) => Array(n).fill([104, 70, 40][k])), step = Math.min(46, 300 / all.length); root.querySelector('svg').innerHTML = all.map((tall, i) => body(160 + (i - (all.length - 1) / 2) * step, tall, inks[i % 5])).join('');
  kinds.forEach(([, n, low, high], k) => { const row = root.querySelectorAll('li')[k], [less, more] = row.querySelectorAll('button'); row.querySelector('output').textContent = n; less.disabled = n <= low; more.disabled = n >= high; });
  const beds = kinds[0][1] + kinds[1][1], rooms = Math.ceil(beds / 6); root.querySelector('p').textContent = `${rooms > 1 ? `${rooms} rooms with` : 'One room with'} ${beds} beds${kinds[2][1] ? ` and ${kinds[2][1] > 1 ? 'two cots' : 'a cot'}` : ''}, £${beds * 19} a night`;
};
root.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const row = b.closest('li'); kinds[[...row.parentNode.children].indexOf(row)][1] += b.textContent === '+' ? 1 : -1; show(); }); show();
</script>
```

## Jet lag plan
When to sleep, one night at a time.
> Build a plan that gets a night nurse over jet lag.
- Each row is a day, and the dark block is when to be asleep.
- The block slides an hour or two a day until it matches where you're going.
- Light and coffee are on the same row, at the times that help.
- It starts before you fly, because that's when it works.
Avoid: a general article, pills first, times without saying whose clock.
Done: you can follow it half asleep.
Also: sleep plan, time zones, body clock
Stage: half 480
```html
<style>
/*kit*/
/*range*/
.u-lag { --w: 34rem; }
.u-lag svg { height: 226px; overflow: visible; margin: 16px 0 6px; } .u-lag text { font: 600 15px var(--u-font); fill: var(--u-ink); }
.u-lag .key { display: flex; flex-wrap: wrap; gap: 4px 18px; margin-bottom: 14px; } .u-lag .key span::before { content: ""; display: inline-block; width: 16px; height: 16px; margin-right: 7px; vertical-align: -2px; background: var(--k); border-radius: 3px; }
.u-lag label { display: flex; justify-content: space-between; font-weight: 650; }
</style>
<section class="u-box u-lag"><h3></h3><svg role="img"></svg><p class="key"><span style="--k: #17191c">Asleep</span><span style="--k: #f8b62b">Get outside</span><span style="--k: #b9774a">Last coffee</span></p><label for="shift">Flying<output></output></label><div class="u-range"><input type="range" id="shift" min="-9" max="9" value="-7"></div></section>
<script>
const shift = document.querySelector('#shift'), lag = document.querySelector('.u-lag');
const show = () => {
  const by = +shift.value, step = Math.abs(by) > 6 ? 1.5 : 1, days = Math.max(1, Math.ceil(Math.abs(by) / step)), wide = lag.clientWidth, x = h => 52 + ((h % 24) + 24) % 24 / 24 * (wide - 56), tall = 200 / 7, sun = by < 0 ? 20 : 32;
  lag.querySelector('h3').textContent = by ? `${days} days to get your nights back` : 'No jet lag at all'; lag.querySelector('output').textContent = by ? `${Math.abs(by)} hours ${by < 0 ? 'west' : 'east'}` : 'Same time zone';
  const span = (from, to, y, k) => { const a = x(from), b = x(to); return (b > a ? [[a, b]] : [[a, wide - 4], [52, b]]).map(([p, q]) => `<rect x="${p}" y="${y}" width="${Math.max(0, q - p)}" height="${tall - 6}" fill="${k}" rx="3"/>`).join(''); };
  lag.querySelector('svg').innerHTML = [0, 6, 12, 18].map(h => `<text x="${x(h)}" y="14">${String(h).padStart(2, '0')}${wide > 420 ? ':00' : ''}</text><path stroke="#17191c" stroke-opacity=".25" d="M${x(h)} 20v200"/>`).join('') + Array.from({ length: 7 }, (_, d) => { const left = Math.sign(by) * Math.max(0, Math.abs(by) - d * step), y = 24 + d * tall; return `<text x="0" y="${y + 16}">Day ${d + 1}</text>${span(23 + left, 31 + left, y, 'var(--u-ink)')}${span(sun + left, sun + 2 + left, y, '#f8b62b')}${span(14 + left, 14.6 + left, y, '#b9774a')}`; }).join('');
  lag.querySelector('svg').setAttribute('aria-label', `Sleep moves by about ${step} hours a day until it is 23:00 to 07:00 where you are`); shift.parentNode.style.setProperty('--at', (by + 9) / 18);
};
shift.addEventListener('input', show); new ResizeObserver(show).observe(lag.querySelector('svg'));
</script>
```

## Parking session
Time left on the meter, and more of it from where you are.
> Build the running screen of a parking app.
- The dial shows the time that's left, the way an old meter did.
- Turning it on adds time, and says what it costs before you pay.
- It stops at the longest stay allowed and says why.
- It tells you when to start walking back.
Avoid: a countdown in seconds, a fee you find out about later, asking for the number plate again.
Done: nobody runs out of the cinema.
Also: parking meter, parking timer, pay and display
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-park { text-align: center; }
.u-park svg { width: 250px; margin: 0 auto; } .u-park text { font: 850 52px var(--u-font); letter-spacing: -.05em; text-anchor: middle; } .u-park .sub { font: 600 16px var(--u-font); letter-spacing: 0; }
.u-park p { min-height: 2.8em; margin: 6px 0 12px; } .u-park .acts { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
</style>
<section class="u-box u-park"><svg viewBox="0 0 250 196"></svg><p role="status"></p><div class="acts"><button type="button" class="u-btn" data-m="15">15 more</button><button type="button" class="u-btn" data-m="30">30 more</button><button type="button" class="u-btn main" hidden>Pay</button></div></section>
<script>
const park = document.querySelector('.u-park'), dial = park.querySelector('svg'), pay = park.querySelector('.main'), most = 120; let left = 22, extra = 0;
const at = (m, r) => { const a = Math.PI * (1 - m / most); return `${125 + Math.cos(a) * r} ${150 - Math.sin(a) * r}`; };
const wedge = (from, to, k) => from === to ? '' : `<path fill="${k}" d="M125 150 ${at(from, 104)}A104 104 0 0 1 ${at(to, 104)}z"/>`;
const show = () => {
  const total = left + extra; dial.innerHTML = `<path fill="#fff" stroke="#17191c" stroke-width="4" d="M10 150a115 115 0 0 1 230 0v32q0 12-12 12H22q-12 0-12-12z"/>${wedge(0, left, '#f2542d')}${wedge(left, total, '#f8b62b')}${[0, 30, 60, 90, 120].map(m => `<path stroke="#17191c" stroke-width="3" d="M${at(m, 104)} ${at(m, 92)}"/>`).join('')}<path stroke="#17191c" stroke-width="6" stroke-linecap="round" d="M125 150 ${at(total, 88)}"/><rect x="60" y="118" width="130" height="70" rx="8" fill="#17191c"/><text x="125" y="162" fill="#fff">${total}</text><text class="sub" x="125" y="181" fill="#fff">minutes</text>`;
  park.querySelector('p').textContent = extra ? `${extra} more minutes for £${(extra * .04).toFixed(2)}. ${total === most ? 'Two hours is the most you can stay here.' : ''}` : `Start walking back in ${Math.max(0, left - 9)} minutes. You’re nine minutes away.`;
  for (const b of park.querySelectorAll('[data-m]')) b.disabled = total + +b.dataset.m > most; pay.hidden = !extra; pay.textContent = `Pay £${(extra * .04).toFixed(2)}`;
};
park.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b === pay) { left += extra; extra = 0; } else extra += +b.dataset.m; show(); }); show();
</script>
```

## Charging session
How far you'll get if you leave now.
> Build the screen a driver watches while their car charges.
- The number is miles, because that's the question.
- Drag along the curve to see what another ten minutes would give you.
- The curve bends, and it says so: the last part is slow and hardly worth waiting for.
- It marks how much you need to get home.
Avoid: a battery icon filling up, kilowatts as the headline, "Charging..." and nothing else.
Done: the driver leaves at 80% and the next car gets a turn.
Also: ev charging, battery, charge point
Stage: half 440
```html
<style>
/*kit*/
/*range*/
.u-volt { --w: 32rem; }
.u-volt .top { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; } .u-volt .top p:last-child { text-align: right; }
.u-volt .u-big { font-size: clamp(3.5rem, 15vw, 4.5rem); white-space: nowrap; } .u-volt .plot { position: relative; margin-top: 18px; } .u-volt .plot p { position: absolute; right: 8px; top: 50%; font-weight: 600; }
</style>
<section class="u-box u-volt"><div class="top" role="status"><div><p>If you leave at <b></b></p><p class="u-big"></p></div><p></p></div><div class="plot"><svg viewBox="0 0 500 170" preserveAspectRatio="none" aria-hidden="true" height="170"></svg><p>Enough to get home</p></div><div class="u-range"><input type="range" min="0" max="60" value="18" aria-label="Minutes from now"></div></section>
<script>
const volt = document.querySelector('.u-volt'), slider = volt.querySelector('input'), charge = m => 100 - 76 * Math.exp(-m / 22), home = 52;
const show = () => {
  const m = +slider.value, have = charge(m), y = c => 160 - c * 1.5, x = t => t / 60 * 500, line = Array.from({ length: 61 }, (_, t) => `${x(t)} ${y(charge(t))}`), miles = Math.round(have * 2.4), clock = 14 * 60 + 40 + m;
  volt.querySelector('b').textContent = `${Math.floor(clock / 60)}:${String(clock % 60).padStart(2, '0')}`; volt.querySelector('.u-big').innerHTML = `${miles}<small style="font-size: .36em; letter-spacing: -.03em"> miles</small>`;
  volt.querySelector('.top > p').innerHTML = `<b>${Math.round(have)}% full</b><br>${have < home ? 'Not enough to get home' : have > 85 ? 'It’s slow from here on' : 'Enough to get home'}`;
  volt.querySelector('svg').innerHTML = `<path fill="#fff" d="M0 160V${y(24)}L${line.join('L')}V160z"/><path fill="#16794a" d="M0 160V${y(24)}L${line.slice(0, m + 1).join('L')}V160z"/><path stroke="#17191c" stroke-width="3" fill="none" d="M${line.join('L')}"/><path stroke="#17191c" stroke-width="2" stroke-dasharray="6 6" d="M0 ${y(home)}h500"/>`;
  slider.parentNode.style.setProperty('--at', m / 60); slider.setAttribute('aria-valuetext', `${m} minutes, ${miles} miles`);
};
slider.addEventListener('input', show); show();
</script>
```

## Ride options
Same journey, four ways of making it.
> Build the choice of rides in a town's transport app.
- Walking and the bus are on the list, not only the cars that cost money.
- Each one says when you'd arrive, since that's what you're choosing.
- The vehicles are drawn, so you know what to look for.
- The button names the one you've picked and its price.
Avoid: surge prices as a lightning bolt, the dearest one first, "economy" and "premium".
Done: people take the bus when the bus is better.
Also: taxi, ride hailing, transport choice
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-rides label { display: grid; grid-template-columns: 74px 1fr auto; align-items: center; gap: 14px; padding: 9px 14px 9px 10px; border: 2px solid transparent; border-radius: var(--u-r-panel); cursor: pointer; } .u-rides label:has(:checked) { background: var(--u-ground); border-color: var(--u-ink); } .u-rides label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-rides input { position: absolute; opacity: 0; } .u-rides b { font-size: 1.125rem; } .u-rides label > span:last-child { font-size: 1.25rem; font-weight: 800; letter-spacing: -.03em; } .u-rides h3 { margin-bottom: 10px; } .u-rides .main { width: 100%; margin-top: 12px; min-height: 52px; }
</style>
<form class="u-box u-rides"><h3>To the hospital</h3><div role="radiogroup" aria-label="How"></div><button class="u-btn main"></button></form>
<script>
const wheel = x => `<circle cx="${x}" cy="40" r="7" fill="#17191c"/><circle cx="${x}" cy="40" r="2.5" fill="#fff"/>`, rides = [['Walk', 34, 0, '<circle cx="40" cy="9" r="6" fill="#17191c"/><path fill="none" stroke="#17191c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M39 19 37 32l8 6 2 9M37 32l-7 7-4 8M39 20l-9 6M39 20l8 7 6-1"/>'], ['Bus 12', 19, 1.75, `<path fill="#f2542d" d="M3 8q0-4 4-4h62q4 0 4 4v32H3z"/><path fill="#cde9fc" d="M9 10h13v11H9zm17 0h13v11H26zm17 0h13v11H43zm17 0h9v17h-9z"/>${wheel(18)}${wheel(57)}`], ['Shared taxi', 14, 4.2, `<path fill="#f8b62b" d="M3 40V28q1-4 7-5l9-11q2-3 6-3h21q4 0 6 3l8 11q9 1 11 6v11z"/><path fill="#cde9fc" d="m17 23 7-9h10v9zm21 0v-9h8l7 9z"/>${wheel(18)}${wheel(56)}`], ['Taxi, just you', 11, 9.5, `<path fill="#17191c" d="M3 40V28q1-4 7-5l9-11q2-3 6-3h21q4 0 6 3l8 11q9 1 11 6v11z"/><path fill="#cde9fc" d="m17 23 7-9h10v9zm21 0v-9h8l7 9z"/><path fill="#f8b62b" d="M28 4h16v5H28z"/>${wheel(18)}${wheel(56)}`]], form = document.querySelector('.u-rides');
const when = m => { const t = 9 * 60 + 5 + m; return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
form.querySelector('div').innerHTML = rides.map(([name, m, cost, art], i) => `<label><input type="radio" name="ride" value="${i}" ${i === 1 ? 'checked' : ''}><svg viewBox="0 0 76 50" aria-hidden="true">${art}</svg><span><b>${name}</b><br>There by ${when(m)}</span><span>${cost ? `£${cost.toFixed(2)}` : 'Free'}</span></label>`).join('');
const show = () => { const [name, , cost] = rides[form.ride.value]; form.querySelector('.main').textContent = cost ? `${name.split(',')[0]} for £${cost.toFixed(2)}` : 'Show me the way'; };
form.addEventListener('change', show); form.addEventListener('submit', event => event.preventDefault()); show();
</script>
```

## Phrasebook
Say it, show it, or point.
> Build the phrasebook for people picking up a hire car in Portugal.
- Each phrase is in your words, in theirs, and in how it sounds.
- Pressing one fills the screen with their words, to hold up to somebody.
- It reads the words aloud if the phone can.
- The phrases are the ones you need at that desk.
Avoid: "Hello" and "Goodbye", phonetic symbols, a search box before anything useful.
Done: the scratch on the door gets written down before you drive off.
Also: translation, useful phrases, language guide
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-phrases button:not(.u-btn) { display: block; width: 100%; padding: 12px 0; font: inherit; text-align: left; color: inherit; background: none; border: 0; border-top: 1px solid; cursor: pointer; } .u-phrases li b { display: block; font-size: 1.375rem; line-height: 1.15; letter-spacing: -.03em; } .u-phrases li button:hover b { text-decoration: underline; text-decoration-thickness: 2px; } .u-phrases em { font-style: normal; color: var(--u-muted); }
.u-phrases .shown { display: grid; align-content: space-between; gap: 20px; min-height: 380px; padding: 22px; color: #17191c; background: #f8b62b; border-radius: var(--u-r-panel); } .u-phrases .shown p { font-size: 3rem; line-height: .98; font-weight: 850; letter-spacing: -.055em; text-wrap: balance; } .u-phrases .shown div { display: flex; flex-wrap: wrap; gap: 8px; } .u-phrases [hidden] { display: none; }
</style>
<section class="u-box u-phrases"><ul></ul><div class="shown" hidden><p lang="pt-PT"></p><div><button type="button" class="u-btn" id="aloud">Say it</button><button type="button" class="u-btn" id="shut">Back to the list</button></div></div></section>
<script>
const lines = [['There’s a scratch here already', 'Já há um risco aqui', 'zhah ah oom REESH-koo ah-KEE'], ['Does it take diesel or petrol?', 'É a gasóleo ou a gasolina?', 'eh ah gah-ZOH-lyoo oh ah gah-zoo-LEE-nah'], ['Where do I bring it back?', 'Onde é que o devolvo?', 'ON-deh eh keh oo deh-VOL-voo'], ['Could you write that down?', 'Pode escrever isso?', 'POD shkreh-VEHR EE-soo']], root = document.querySelector('.u-phrases'), [list, shown] = root.children; let last;
list.innerHTML = lines.map(([mine, theirs, sound]) => `<li><button type="button">${mine}<b lang="pt-PT">${theirs}</b><em>${sound}</em></button></li>`).join('');
list.addEventListener('click', event => { last = event.target.closest('button'); if (!last) return; shown.querySelector('p').textContent = last.querySelector('b').textContent; list.hidden = true; shown.hidden = false; root.querySelector('#aloud').focus(); });
root.querySelector('#shut').addEventListener('click', () => { list.hidden = false; shown.hidden = true; last.focus(); });
root.querySelector('#aloud').addEventListener('click', () => { const say = new SpeechSynthesisUtterance(shown.querySelector('p').textContent); say.lang = 'pt-PT'; say.rate = .8; speechSynthesis.speak(say); });
</script>
```

## Passport stamps
Proof you were there.
> Build the page of places visited in a train traveller's diary.
- Every stamp is drawn from the place's own name, date and way in, so no two match.
- They land at slightly different angles, and overlap a little, the way real ones do.
- Pressing an empty space stamps the next place.
- Each one reads out as a place and a date.
Avoid: a map with pins, a count of countries as a score, badges to unlock.
Done: people turn back through it for the memory, not the total.
Also: visited places, travel log
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-stamps { --w: 33rem; }
.u-stamps ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(8.25rem, 1fr)); align-content: start; gap: 2px; min-height: 330px; padding: 14px; background: #fbf6e6; border: 1px solid var(--u-ink); border-radius: 4px; }
.u-stamps svg { overflow: visible; rotate: var(--r); mix-blend-mode: multiply; } .u-stamps text { font: 800 15px var(--u-font); text-anchor: middle; fill: currentColor; } .u-stamps .big { font-size: 21px; letter-spacing: -.03em; }
.u-stamps li:last-child.new svg { animation: u-thump .25s cubic-bezier(.3, 1.6, .6, 1); } @keyframes u-thump { from { scale: 1.6; opacity: 0; } }
.u-stamps .u-btn { margin-top: 12px; }
</style>
<section class="u-box u-stamps"><ul></ul><button type="button" class="u-btn">Stamp the next one</button></section>
<script>
const been = [['Basel', '4 MAR', 'by train'], ['Trieste', '9 MAR', 'by train'], ['Ljubljana', '11 MAR', 'by bus'], ['Split', '2 JUN', 'by ferry']], next = [['Bari', '3 JUN', 'by ferry'], ['Porto', '19 SEP', 'by train']], root = document.querySelector('.u-stamps'), list = root.querySelector('ul'), inks = ['#2745bd', '#b0300c', '#125f3a', '#7b1832'];
const edges = ['<circle cx="70" cy="70" r="62" stroke-width="4"/><circle cx="70" cy="70" r="54" stroke-width="1.5"/>', '<rect x="8" y="26" width="124" height="88" rx="8" stroke-width="4"/><rect x="14" y="32" width="112" height="76" rx="4" stroke-width="1.5"/>', '<path stroke-width="4" d="m70 4 57 33v66l-57 33-57-33V37z"/>', '<ellipse cx="70" cy="70" rx="66" ry="48" stroke-width="4"/>'];
const stamp = ([place, date, how], i, fresh) => { const n = [...place + date].reduce((sum, c) => sum + c.charCodeAt(0) * 7, 0); return `<li class="${fresh ? 'new' : ''}" style="--r: ${n % 25 - 12}deg; color: ${inks[n % 4]}"><svg viewBox="0 0 140 140" role="img" aria-label="${place}, ${date}, ${how}"><g fill="none" stroke="currentColor">${edges[(n >> 2) % 4]}</g><text x="70" y="52">${date}</text><text class="big" x="70" y="77">${place}</text><text x="70" y="98">${how}</text></svg></li>`; };
list.innerHTML = been.map((b, i) => stamp(b, i)).join('');
root.querySelector('button').addEventListener('click', event => { const now = next.shift(); if (now) list.insertAdjacentHTML('beforeend', stamp(now, list.children.length, true)); if (!next.length) { event.target.disabled = true; event.target.textContent = 'That’s all of them, so far'; } });
</script>
```

## Bike dock
Is there a bike, and will there be somewhere to leave it?
> Build the docking station card for a city's hire bikes.
- Every slot is drawn, so you can see the bikes and the spaces in one look.
- Say whether you're taking one or leaving one, and the number changes to the one you need.
- Broken bikes aren't counted, and it says so.
- Say how far off you are, and it tells you what'll be left when you get there.
Avoid: one number with no word next to it, "limited availability", a pin on a map.
Done: nobody pushes a bike round town looking for a hole to put it in.
Also: bike share, cycle hire, docking station, availability, rental
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-bike-dock { --w: 33rem; } .u-bike-dock .way { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 18px; } .u-bike-dock h3 { font-size: 1.875rem; } .u-bike-dock h3 + p { min-height: 2.8em; margin-top: 5px; } .u-bike-dock .slots { display: grid; grid-template-columns: repeat(12, 1fr); margin: 10px 0 18px; } .u-bike-dock .slots li { border-bottom: 5px solid #17191c; } .u-bike-dock .slots li.dim svg { opacity: .3; } .u-bike-dock fieldset { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; border: 0; } .u-bike-dock legend { margin-bottom: 8px; font-size: 1rem; font-weight: 650; letter-spacing: 0; } @media (max-width: 30rem) { .u-bike-dock .slots { grid-template-columns: repeat(6, 1fr); row-gap: 8px; } }
</style>
<section class="u-box u-bike-dock"><div class="way"><button type="button" class="u-btn" data-way="take">I need a bike</button><button type="button" class="u-btn" data-way="leave">I’ve got one to leave</button></div><h3 role="status"></h3><p></p><ul class="slots" aria-hidden="true"></ul><fieldset><legend>How far away are you?</legend><button type="button" class="u-btn" data-off="0">I’m here</button><button type="button" class="u-btn" data-off="5">5 minutes</button><button type="button" class="u-btn" data-off="15">15 minutes</button></fieldset></section>
<script>
const root = document.querySelector('.u-bike-dock'), slots = ['bike', 'bike', 'power', '', '', 'bike', 'broken', '', 'power', '', '', '']; let way = 'take', off = 0;
const bike = kind => { const k = { bike: '#f2542d', power: '#2f55e0', broken: '#cfd4da' }[kind]; return `<g stroke="#17191c" stroke-linejoin="round" stroke-linecap="round"><path fill="none" stroke-width="3.5" d="M4 24q2-9 10-9h20q8 0 10 9"/><path stroke-width="6" d="M4 24v3M44 24v3"/><path stroke-width="5" d="M24 34v18"/><path fill="#17191c" stroke-width="2" d="M13 30q11-11 22 0l-3 5H16z"/><rect x="19" y="62" width="10" height="46" rx="5" fill="#17191c" stroke="none"/><path fill="${k}" stroke-width="2.5" d="M14 86V62q0-13 10-13t10 13v24h-5V67q0-4-5-4t-5 4v19z"/></g>${kind === 'power' ? '<path fill="#fff" stroke="#17191c" stroke-width="1.5" stroke-linejoin="round" d="m27 46-9 10h5l-3 8 10-10h-5z"/>' : kind === 'broken' ? '<path stroke="#b0300c" stroke-width="5" stroke-linecap="round" d="m13 50 22 26M35 50 13 76"/>' : '<circle cx="24" cy="55" r="3" fill="#fff"/>'}`; };
const draw = kind => `<svg viewBox="0 0 48 110"><path fill="${kind ? '#8f9197' : '#fff'}" stroke="#17191c" stroke-width="2.5" ${kind ? '' : 'stroke-dasharray="5 4"'} stroke-linejoin="round" d="M6 112V82q0-6 6-6h24q6 0 6 6v30z"/>${kind ? bike(kind) : '<path fill="#17191c" d="M20 86h8v24h-8z"/>'}</svg>`;
const few = (n, one, many) => `${n} ${n === 1 ? one : many}`, said = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'], count = kinds => slots.filter(s => kinds.includes(s)).length;
const show = () => { const take = way === 'take', bikes = count(['bike', 'power']), power = count(['power']), spaces = count(['']), gone = { 0: 0, 5: 2, 15: 5 }[off], then = take ? Math.max(0, bikes - gone) : Math.min(11, spaces + gone);
  root.querySelector('.slots').innerHTML = slots.map(s => `<li class="${(take ? ['bike', 'power'] : ['']).includes(s) ? '' : 'dim'}">${draw(s)}</li>`).join(''); root.querySelector('h3').textContent = take ? !off ? `${few(bikes, 'bike', 'bikes')} to take` : then ? `${bikes} now, about ${then} by then` : `${bikes} now, but they’ll have gone` : off ? `${few(spaces, 'space', 'spaces')}, about ${then} by then` : `${few(spaces, 'space', 'spaces')} to leave it in`;
  root.querySelector('h3 + p').textContent = take ? then || !off ? `${said[power]} ${power === 1 ? 'is' : 'are'} electric. ${count(['broken']) ? 'One’s broken, so it isn’t counted.' : ''}` : 'Everyone’s going home. Fish Market is three minutes further and has 14.' : off ? 'It fills up again after eight, so don’t hang about.' : 'Push the front wheel in till it clunks.'; for (const b of root.querySelectorAll('button')) b.ariaPressed = b.dataset.way ? b.dataset.way === way : +b.dataset.off === off; };
root.addEventListener('click', event => { const { way: w, off: o } = event.target.dataset; if (w) way = w; else if (o) off = +o; else return; show(); }); show();
</script>
```

## Bag scanner
Your cabin bag, the way they'll see it.
> Build the "can I take this?" page for an airport, for people packing the night before.
- It's the picture on the scanner. Food and liquids are orange, metal's blue, and the rest is green, as on the real ones.
- Whatever they'd stop you for has a box round it before you press anything.
- Press something to see whether it can go, and what to do if it can't.
- Take it out and it's gone from the bag, and the count at the top goes down.
- It says when an airport might be different, because some of them are.
Avoid: an alphabetical list of four hundred items, legal wording, a red cross with no advice.
Done: nobody loses their sun cream.
Also: x-ray, airport security, hand luggage, prohibited items, packing, liquids
Stage: half 660
```html
<style>
/*kit*/
/*btn*/
.u-xray { --w: 33rem; } .u-xray svg { margin: 14px 0; background: #f6f8f4; border: 12px solid #33383f; border-radius: 16px; } .u-xray g[role] { cursor: pointer; outline-color: transparent; } .u-xray g[role] > g { mix-blend-mode: multiply; } .u-xray g[role] .box { fill: transparent; stroke: transparent; stroke-width: 4; } .u-xray g[role].stop .box { stroke: #d1391b; stroke-dasharray: 14 8; } .u-xray g[role][aria-pressed="true"] .box { stroke: #17191c; stroke-dasharray: none; } .u-xray g[role].stop[aria-pressed="true"] .box { stroke: #d1391b; stroke-width: 7; } .u-xray g[role]:focus-visible .box { stroke: #2f55e0; stroke-width: 6; stroke-dasharray: none; } .u-xray .say { display: grid; grid-template-columns: 1fr auto; gap: 6px 18px; align-content: start; min-height: 6.4rem; } .u-xray .say b { font-size: 1.25rem; font-weight: 850; letter-spacing: -.03em; } .u-xray .say p { grid-column: 1; } .u-xray .say .u-btn { grid-column: 2; grid-row: 1 / span 2; align-self: center; } @media (max-width: 440px) { .u-xray svg { border-width: 8px; } .u-xray .say { grid-template-columns: 1fr; } .u-xray .say .u-btn { grid-column: 1; grid-row: auto; justify-self: start; margin-top: 6px; } }
</style>
<section class="u-box u-xray"><h3 role="status"></h3><svg viewBox="0 0 480 300" role="group" aria-label="Your bag on the scanner"></svg><div class="say"><b></b><p></p><button type="button" class="u-btn main"></button></div></section>
<script>
const root = document.querySelector('.u-xray'), svg = root.querySelector('svg'), head = root.querySelector('h3'), [name, text, out] = root.querySelector('.say').children, food = '#f28a2d', metal = '#3557c9', other = '#5fae7b';
// name, does it stop you, what to do, the box round it, and the picture
const things = [['Laptop', 0, 'Fine to bring. Put it in a tray by itself, unless they say you needn’t.', [66, 112, 190, 132], `<rect x="74" y="120" width="174" height="116" rx="8" fill="${other}" fill-opacity=".34"/><rect x="86" y="132" width="150" height="62" fill="${metal}" fill-opacity=".3"/><path d="M96 206h130M96 216h130M96 226h130" stroke="${metal}" stroke-opacity=".5" stroke-width="5" stroke-dasharray="9 4"/><rect x="146" y="140" width="38" height="38" fill="${metal}" fill-opacity=".5"/>`], ['Water, 500 ml', 1, 'Drink it or tip it out, and fill it up on the other side. Most airports stop anything over 100 ml.', [270, 82, 62, 158], `<path d="M290 92h22v18q12 8 12 22v90q0 10-10 10h-26q-10 0-10-10v-90q0-14 12-22z" fill="${food}" fill-opacity=".62"/><path d="M288 88h26v12h-26z" fill="${other}" fill-opacity=".6"/><path d="M278 148h46M278 190h46" stroke="${food}" stroke-width="3"/>`], ['Kitchen scissors', 1, 'These go in the hold. The blades are over 6 cm.', [170, 54, 108, 86], `<path d="m178 122 72-42-6-8-60 34zM178 72l72 42-6 8-60-34z" fill="${metal}" fill-opacity=".85"/><circle cx="257" cy="74" r="12" fill="none" stroke="${food}" stroke-width="8" stroke-opacity=".85"/><circle cx="257" cy="120" r="12" fill="none" stroke="${food}" stroke-width="8" stroke-opacity=".85"/><circle cx="216" cy="97" r="4" fill="#fff"/>`], ['Power bank', 0, 'You’ve got it in the right place. They’re not allowed in the hold.', [342, 176, 82, 62], `<rect x="350" y="184" width="66" height="46" rx="7" fill="${other}" fill-opacity=".5"/><rect x="357" y="190" width="24" height="34" rx="3" fill="${metal}" fill-opacity=".62"/><rect x="385" y="190" width="24" height="34" rx="3" fill="${metal}" fill-opacity=".62"/>`], ['Sun cream, 200 ml', 1, 'Too big for the cabin. Put it in the hold, or take a small one.', [340, 84, 86, 82], `<path d="M352 98q0-6 6-6h34q6 0 6 6l-6 50h-34z" fill="${food}" fill-opacity=".6" transform="rotate(18 375 120)"/><path d="M362 148h26v11h-26z" fill="${other}" fill-opacity=".7" transform="rotate(18 375 120)"/>`], ['Cheese sandwich', 0, 'Fine. Nobody’s going to take your sandwich.', [80, 60, 86, 56], `<path d="M88 108h70L88 68z" fill="${food}" fill-opacity=".34"/><path d="M92 100h52l-52-30z" fill="${food}" fill-opacity=".34"/><path d="M90 104h62" stroke="${food}" stroke-width="4"/>`], ['Keys', 0, 'Fine, but leave them in the bag and not in your pocket.', [336, 40, 84, 42], `<circle cx="360" cy="60" r="13" fill="none" stroke="${metal}" stroke-width="5"/><path d="M372 60h38M396 60v9M405 60v9M369 68l20 9" stroke="${metal}" stroke-width="6" stroke-linecap="round"/>`]];
svg.innerHTML = `<g><path d="M190 34V14h100v20" fill="none" stroke="${metal}" stroke-opacity=".55" stroke-width="9"/><rect x="46" y="32" width="388" height="222" rx="34" fill="${other}" fill-opacity=".13" stroke="${other}" stroke-opacity=".6" stroke-width="7"/><circle cx="104" cy="264" r="15" fill="${metal}" fill-opacity=".55"/><circle cx="376" cy="264" r="15" fill="${metal}" fill-opacity=".55"/><path d="M0 284h480" stroke="#33383f" stroke-opacity=".35" stroke-width="7"/></g>${things.map(([n, stop, , [x, y, w, h], art], i) => `<g role="button" tabindex="0" data-i="${i}" class="${stop ? 'stop' : ''}" aria-label="${n}${stop ? ', won’t get through' : ''}"><g>${art}</g><rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></g>`).join('')}`;
const bits = [...svg.querySelectorAll('g[role]')], gone = new Set(); let at = 1; const show = () => { const left = things.filter((t, i) => t[1] && !gone.has(i)).length; head.textContent = left ? `${['', 'One thing', 'Two things', 'Three things'][left]} won’t get through` : 'That’ll go straight through'; bits.forEach((g, i) => { g.style.display = gone.has(i) ? 'none' : ''; g.ariaPressed = i === at; }); const it = things[at]; name.textContent = it ? it[0] : 'Nothing left to take out'; text.textContent = it ? it[2] : 'You could have a lie-in.'; out.hidden = it ? !it[1] : !gone.size; out.textContent = it ? 'Take it out' : 'Put it all back'; };
const pick = g => { at = +g.dataset.i; show(); }; svg.addEventListener('click', event => { const g = event.target.closest('g[role]'); if (g) pick(g); }); svg.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && event.target.dataset.i) { event.preventDefault(); pick(event.target); } });
out.addEventListener('click', () => { if (at < 0) { gone.clear(); at = 1; return show(); } gone.add(at); at = things.findIndex((t, i) => t[1] && !gone.has(i)); show(); }); show();
</script>
```
