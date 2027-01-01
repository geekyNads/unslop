---
title: Health
order: 28
group: Everyday life
intro: People read these worried, tired or in pain. Use the words they'd use, say what's normal, and always say what to do next.
ink: pink
cover: body-map 520
---

## Pill organiser
Seven days of little lids.
> Build the medicine tracker for someone who has filled a plastic pill box every Sunday for years.
- It's the box they know: a row for mornings, a row for evenings, a lid for each.
- Opening a lid means you've taken it. An empty one is empty.
- A missed one stays shut and says what to do about it.
- Today's column is marked, so nobody opens Thursday's on a Wednesday.
Avoid: a streak, a badge for taking your tablets, an alarm that can't be told to wait.
Done: their daughter can tell from her own phone that tonight's are taken.
Also: medicine schedule, medication reminder, tablets, pill reminder, dose tracker
Stage: half 420
```html
<style>
/*kit*/
.u-pills { --w: 34rem; } .u-pills table { width: 100%; margin: 14px 0 10px; border-spacing: 4px; background: #17191c; border: 4px solid #17191c; border-radius: 8px; table-layout: fixed; } .u-pills th { padding: 5px 0; font-weight: 700; color: #fff; } .u-pills th.now { color: #17191c; background: #f8b62b; border-radius: 4px; } .u-pills td { padding: 0; }
.u-pills button { position: relative; display: block; width: 100%; height: 72px; padding: 0; overflow: hidden; background: #fff; border: 0; border-radius: 4px; cursor: pointer; } .u-pills svg { position: absolute; inset: 0; width: 100%; height: 100%; } .u-pills button::after { content: ""; position: absolute; inset: 0; background: #8ecbf5cc; border-bottom: 6px solid #2f55e0; border-radius: 4px; transform-origin: top; transition: scale .2s; } .u-pills [aria-pressed="true"]::after { scale: 1 .12; } .u-pills [aria-pressed="true"] svg { opacity: 0; } .u-pills .missed::after { background: #f7917acc; border-color: #b0300c; } .u-pills p { min-height: 2.8em; }
</style>
<section class="u-box u-pills"><h3></h3><table><thead></thead><tbody></tbody></table><p role="status"></p></section>
<script>
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], now = 3, taken = new Set(['0-0', '0-1', '1-0', '2-0', '2-1', '3-0']), box = document.querySelector('.u-pills'), pill = (x, y, k) => `<rect x="${x}" y="${y}" width="17" height="9" rx="4.5" fill="${k}" stroke="#17191c" stroke-width="1.5"/>`;
box.querySelector('thead').innerHTML = `<tr>${days.map((d, i) => `<th scope="col" class="${i === now ? 'now' : ''}"><abbr title="${d}">${d[0]}</abbr></th>`).join('')}</tr>`;
box.querySelector('tbody').innerHTML = ['morning', 'evening'].map((part, r) => `<tr>${days.map((d, c) => `<td><button type="button" data-k="${c}-${r}" aria-label="${d} ${part}"><svg viewBox="0 0 50 72" aria-hidden="true">${pill(8, 20, '#f2542d')}${pill(24, 38, '#fff')}${r ? '' : pill(9, 48, '#f8b62b')}</svg></button></td>`).join('')}</tr>`).join('');
const show = text => { for (const b of box.querySelectorAll('button')) { const [c, r] = b.dataset.k.split('-'); b.ariaPressed = taken.has(b.dataset.k); b.classList.toggle('missed', !taken.has(b.dataset.k) && +c < now); } box.querySelector('h3').textContent = taken.has('3-1') ? 'That’s today done' : 'Two to take this evening'; box.querySelector('p').textContent = text ?? 'Tuesday evening’s were missed. Don’t double up. Carry on as normal.'; };
box.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const [c] = b.dataset.k.split('-'); if (+c > now) return show(`That’s for ${b.ariaLabel}. It isn’t time yet.`); taken.has(b.dataset.k) ? taken.delete(b.dataset.k) : taken.add(b.dataset.k); show(taken.has(b.dataset.k) ? `Taken, ${b.ariaLabel}.` : 'Put back. The lid’s shut again.'); }); show();
</script>
```

## Body map
Show me where it hurts.
> Build the form a physiotherapist sends before a first visit.
- You press the place on a drawn body, front or back.
- Each place you press gets a number, and a line to say what it's like.
- Pressing it again takes it off.
- The places have everyday names: calf, not gastrocnemius.
Avoid: a skeleton, a list of forty body parts, a grey figure that only looks like one kind of person.
Done: the physio knows it's the left knee before you've limped in.
Also: pain map, body diagram, injury location
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-body { --w: 31rem; } .u-body > div { display: grid; grid-template-columns: 190px 1fr; gap: 22px; } .u-body svg { height: 400px; } .u-body .part { fill: #fff; stroke: #17191c; stroke-width: 2.5; cursor: pointer; } .u-body .part:hover { fill: #ffe7a1; } .u-body .part.on { fill: #f2542d; } .u-body .part:focus-visible { outline: 3px solid transparent; stroke: #2745bd; stroke-width: 6; } .u-body text { font: 800 15px var(--u-font); fill: #fff; text-anchor: middle; pointer-events: none; } .u-body .pick { display: flex; gap: 8px; margin: 12px 0; } .u-body li { padding: 6px 0; } .u-body li label { display: block; font-weight: 650; }
@media (max-width: 26rem) { .u-body > div { grid-template-columns: 1fr; } .u-body svg { height: 440px; } }
</style>
<section class="u-box u-body"><div><svg viewBox="0 0 190 400" role="group" aria-label="Body"></svg><div><h3>Where does it hurt?</h3><div class="pick"><button type="button" class="u-btn">Front</button><button type="button" class="u-btn">Back</button></div><ul></ul></div></div></section>
<script>
const shapes = [['Head', 'M95 6q26 0 26 31 0 33-26 33T69 37q0-31 26-31z', 95, 42], ['Neck', 'M83 70h24v18H83z', 95, 84], ['Left shoulder', 'M107 88q36 0 42 32l-26 8-16-18z', 128, 112], ['Right shoulder', 'M83 88q-36 0-42 32l26 8 16-18z', 62, 112], ['Chest', 'M83 88h24v22l16 18-2 36H69l-2-36 16-18z', 95, 138], ['Stomach', 'M69 164h52l4 48H65z', 95, 194], ['Left arm', 'M149 120l12 62 8 54-16 4-14-50-10-60z', 149, 176], ['Right arm', 'M41 120l-12 62-8 54 16 4 14-50 10-60z', 41, 176], ['Left thigh', 'M96 212h29l2 74h-26z', 112, 252], ['Right thigh', 'M94 212H65l-2 74h26z', 78, 252], ['Left knee', 'M101 286h26l-2 26h-22z', 114, 304], ['Right knee', 'M89 286H63l2 26h22z', 76, 304], ['Left calf', 'M103 312h22l-4 76h-16z', 113, 350], ['Right calf', 'M87 312H65l4 76h16z', 77, 350]], back = { Chest: 'Upper back', Stomach: 'Lower back', Head: 'Back of the head' }, body = document.querySelector('.u-body'), svg = body.querySelector('svg'), views = [...body.querySelectorAll('.pick button')], sore = [['Left knee', 0]]; let side = 0;
const show = focus => {
  svg.innerHTML = shapes.map(([name, d, x, y]) => { const called = side && back[name] || name, n = sore.findIndex(s => s[0] === called && s[1] === side); return `<path class="part ${n < 0 ? '' : 'on'}" tabindex="0" role="button" aria-pressed="${n >= 0}" aria-label="${called}" d="${d}"/>${n < 0 ? '' : `<text x="${x}" y="${y}">${n + 1}</text>`}`; }).join(''); views.forEach((v, i) => { v.ariaPressed = i === side; });
  body.querySelector('ul').innerHTML = sore.map(([name, s], i) => `<li><label for="s${i}">${i + 1}. ${name}</label><input class="u-input" id="s${i}" placeholder="${i ? 'Aching, sharp, numb?' : 'Sore on the stairs'}"></li>`).join('') || '<li>Press the place on the picture.</li>'; if (focus) [...svg.children].find(p => p.ariaLabel === focus)?.focus();
};
const flip = p => { if (!p?.matches('.part')) return; const n = sore.findIndex(s => s[0] === p.ariaLabel && s[1] === side); n < 0 ? sore.length < 4 && sore.push([p.ariaLabel, side]) : sore.splice(n, 1); show(p.ariaLabel); };
svg.addEventListener('click', event => flip(event.target)); svg.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); flip(event.target); } }); views.forEach((v, i) => v.addEventListener('click', () => { side = i; show(); })); show();
</script>
```

## Pain scale
How bad, in things it stops you doing.
> Build the pain question on a hospital's bedside tablet.
- The numbers mean something: each one says what you couldn't do.
- The line gets rougher as the pain goes up, so you can answer without reading.
- It's a slider, but the ends and the middle can be pressed.
- Last night's answer is marked, because the change is what matters.
Avoid: crying yellow faces, "0 to 10" with nothing else, a red ten.
Done: "six, I can't sleep" tells the nurse what to do.
Also: pain rating, severity, visual analogue scale
Stage: half 400
```html
<style>
/*kit*/
/*range*/
.u-pain { --w: 32rem; } .u-pain .top { display: flex; align-items: center; gap: 18px; min-height: 90px; } .u-pain .u-big { font-size: 6rem; min-width: 1.05em; } .u-pain h3 { font-size: 1.875rem; } .u-pain svg { height: 90px; margin: 10px 0 0; } .u-pain .ends { display: flex; justify-content: space-between; }
</style>
<section class="u-box u-pain"><div class="top" role="status"><p class="u-big"></p><h3></h3></div><svg viewBox="0 0 500 90" preserveAspectRatio="none" aria-hidden="true"></svg><div class="u-range"><input type="range" min="0" max="10" value="4" aria-label="How bad is the pain?"></div><p class="ends"><span>None</span><span>As bad as it gets</span></p></section>
<script>
const words = ['No pain at all', 'I forget about it', 'It’s there if I think about it', 'It nags', 'I can still read a book', 'I can’t settle to anything', 'I can’t sleep', 'I can’t follow what you’re saying', 'I can’t get out of bed', 'I can’t talk', 'I can’t think about anything else'], pain = document.querySelector('.u-pain'), slider = pain.querySelector('input');
const x = i => 14 / 500 * 500 + i / 100 * 472, wave = Array.from({ length: 101 }, (_, i) => `${x(i)} ${45 + (i % 2 ? 1 : -1) * (i / 100) ** 1.7 * 40}`);
const show = () => { const n = +slider.value; pain.querySelector('.u-big').textContent = n; pain.querySelector('h3').textContent = words[n]; pain.querySelector('svg').innerHTML = `<path fill="none" stroke="#17191c" stroke-opacity=".3" stroke-width="3" vector-effect="non-scaling-stroke" d="M${wave.join('L')}"/><path fill="none" stroke="#ab1c55" stroke-width="5" stroke-linejoin="round" vector-effect="non-scaling-stroke" d="M${wave.slice(0, n * 10 + 1).join('L')}"/><path fill="#17191c" d="M${x(60)} 78l-7 12h14z"/>`; slider.parentNode.style.setProperty('--at', n / 10); slider.setAttribute('aria-valuetext', `${n}. ${words[n]}`); };
slider.addEventListener('input', show); show();
</script>
```

## Mood log
A year of days, in five colours of your own.
> Build the mood tracker for a young people's charity.
- A day is one press, on a word you'd use yourself.
- The month shows as a block of colour, with no line going up or down.
- You can say what helped, in a few words, and find it again later.
- After a run of hard days it offers a person to talk to.
Avoid: smiley faces, a score out of 100, congratulating people for feeling well.
Done: somebody notices that Sundays are hard, and plans something.
Also: mood tracker, feelings diary, journal
Stage: half 460
```html
<style>
/*kit*/
.u-mood { --w: 33rem; } .u-mood .pick { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin: 14px 0 18px; } .u-mood .pick button { min-height: 56px; padding: 0 2px; font: 650 1rem/1.1 var(--u-font); color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 6px; cursor: pointer; } .u-mood .pick [aria-pressed="true"] { box-shadow: 0 0 0 3px var(--u-tint), 0 0 0 6px #17191c; } .u-mood .days { display: grid; grid-template-columns: repeat(10, 1fr); gap: 4px; } .u-mood .days i { aspect-ratio: 1; background: var(--k, #fff); border-radius: 4px; } .u-mood .days i:last-child { outline: 3px solid #17191c; } .u-mood p { min-height: 2.8em; margin-top: 14px; }
@media (max-width: 26rem) { .u-mood .pick { grid-template-columns: repeat(3, 1fr); } }
</style>
<section class="u-box u-mood"><h3>How was today, mostly?</h3><div class="pick" role="group" aria-label="Today"></div><div class="days" role="img"></div><p role="status"></p></section>
<script>
const moods = [['Heavy', '#7f8fd6'], ['Flat', '#cfd4da'], ['Fine', '#8ecbf5'], ['Good', '#c8dc4b'], ['Bright', '#f8b62b']], past = [2, 3, 2, 1, 0, 2, 3, 3, 4, 3, 2, 0, 0, 1, 2, 3, 2, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 0, 0], mood = document.querySelector('.u-mood'), pick = mood.querySelector('.pick'); let today;
pick.innerHTML = moods.map(([name, k]) => `<button type="button" style="--k: ${k}">${name}</button>`).join('');
const show = () => { const all = [...past, today], grid = mood.querySelector('.days'); grid.innerHTML = all.map(m => `<i ${m === undefined ? '' : `style="--k: ${moods[m][1]}"`}></i>`).join(''); grid.ariaLabel = `The last 30 days: ${moods.map(([name], i) => `${all.filter(m => m === i).length} ${name.toLowerCase()}`).join(', ')}`; [...pick.children].forEach((b, i) => { b.ariaPressed = i === today; }); mood.querySelector('p').textContent = today === undefined ? 'Sundays have been hard this month. Is there something small you could plan?' : today === 0 ? 'Three heavy days in a row. Text us on 85258 and a person will answer.' : 'Got it. Last time you felt like this, you wrote “walked to the reservoir”.'; };
pick.addEventListener('click', event => { const i = [...pick.children].indexOf(event.target); if (i >= 0) { today = i; show(); } }); show();
</script>
```

## Blood pressure log
Two numbers, and whether they're all right.
> Build the blood pressure diary a surgery asks patients to keep.
- Each reading is one stick, from the bottom number up to the top one.
- The band you want to be inside is drawn behind them all.
- The sentence is about the last fortnight, not the last reading.
- A very high one says who to ring today.
Avoid: a traffic light for every reading, "hypertension stage 1", panic over one bad morning.
Done: the nurse reads two weeks at a glance.
Also: hypertension, systolic, diastolic, home monitoring
Stage: half 440
```html
<style>
/*chart*/
</style>
<figure class="u-chart" style="--wide: 33rem"><figcaption>Coming down, slowly<span>Aim to keep each stick inside the white band.</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const readings = [[158, 96], [161, 98], [152, 92], [155, 94], [149, 90], [166, 99], [148, 91], [144, 88], [147, 87], [141, 86], [138, 84], [143, 88], [136, 83], [134, 82]];
chart(document.querySelector('.u-chart'), 270, w => {
  const y = n => 236 - (n - 60) * 2, step = (w - 34) / readings.length, x = i => 34 + step * (i + .5);
  return `<rect x="34" y="${y(140)}" width="${w - 34}" height="${y(80) - y(140)}" fill="#fff"/>` + [80, 100, 120, 140, 160].map(n => `<path class="grid" d="M34 ${y(n)}H${w}"/><text x="26" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('') + readings.map(([a, b], i) => `<path stroke="${a > 140 || b > 90 ? '#ab1c55' : '#16794a'}" stroke-width="${Math.min(16, step * .6)}" d="M${x(i)} ${y(a)}V${y(b)}"/><rect x="${x(i) - step / 2}" y="${y(a) - 4}" width="${step}" height="${y(b) - y(a) + 8}" fill="#fff" opacity="0" data-tip="${i + 1} March: ${a} over ${b}"/>`).join('') + `<text x="34" y="264">1 March</text><text x="${w}" y="264" text-anchor="end">14 March</text>`;
}, 13);
</script>
```

## Glucose day
Sugar, food and insulin on the same clock.
> Build the day view for someone with type 1 diabetes.
- The line is only coloured where it left the range.
- What you ate and what you injected sit under it at the time it happened.
- It says how much of the day was in range, in hours.
- Pressing a meal shows what it did.
Avoid: an average as the headline, red for eating, a chart with no meals on it.
Done: they can see it was the toast, not the pasta.
Also: diabetes, blood sugar, cgm, insulin log
Stage: half 460
```html
<style>
/*chart*/
</style>
<figure class="u-chart" style="--wide: 34rem"><figcaption>19 hours in range<span>High after breakfast, and once low at four</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const at = [[0, 6.2], [2, 5.6], [4, 5.9], [6, 6.6], [7.5, 7], [8.5, 11.8], [9.5, 13.4], [10.5, 10.8], [12, 7.4], [13.5, 9.1], [15, 6], [16, 3.3], [16.6, 3.5], [17.5, 6.4], [19, 8], [20.5, 9.4], [22, 7.7], [24, 6.6]], meals = [[7.6, 'Toast and jam, 48 g', 5], [12.8, 'Soup and a roll, 40 g', 6], [16.4, 'Juice, 15 g', 0], [19.2, 'Pasta, 75 g', 9]];
const level = h => { const i = Math.max(1, at.findIndex(p => p[0] >= h)), [a, b] = [at[i - 1], at[i]], t = (h - a[0]) / (b[0] - a[0]), s = t * t * (3 - 2 * t); return a[1] + (b[1] - a[1]) * s; };
chart(document.querySelector('.u-chart'), 300, w => {
  const x = h => 26 + h / 24 * (w - 28), y = n => 214 - (n - 2) * 17, all = Array.from({ length: 145 }, (_, i) => i / 6), line = `M${all.map(h => `${x(h)} ${y(level(h))}`).join('L')}`;
  return `<rect x="26" y="${y(10)}" width="${w - 28}" height="${y(4) - y(10)}" fill="#fff"/><clipPath id="out"><path d="M0 0H${w}V${y(10)}H0zM0 ${y(4)}H${w}V300H0z"/></clipPath>` + [4, 10].map(n => `<path class="grid" d="M26 ${y(n)}H${w}"/><text x="18" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('') + `<path fill="none" stroke="#17191c" stroke-width="4" d="${line}"/><path fill="none" stroke="#f2542d" stroke-width="6" clip-path="url(#out)" d="${line}"/>` + meals.map(([h, what, units]) => `<path class="grid" d="M${x(h)} ${y(level(h)) + 6}V236"/><g data-tip="${what}${units ? `, ${units} units` : ', for the low'}"><circle cx="${x(h)}" cy="250" r="15" fill="${units ? '#f8b62b' : '#8ecbf5'}" stroke="#17191c" stroke-width="2"/><text x="${x(h)}" y="255" text-anchor="middle" style="font-weight: 750; fill: #17191c">${units || '+'}</text></g>`).join('') + [0, 6, 12, 18].map(h => `<text x="${x(h)}" y="292">${String(h).padStart(2, '0')}:00</text>`).join('');
}, 0);
</script>
```

## Heart-rate zones
How long you spent working hard.
> Build the after-run page for a running club.
- The run is drawn as one trace, and each effort level is a band behind it.
- The time in each band is a sentence, not a doughnut.
- Pressing a band shows only the stretches spent there.
- The bands are named for how they feel: easy, steady, can't chat.
Avoid: "Zone 4 Threshold", a flashing heart, five shades of red.
Done: a runner sees they went off too fast.
Also: heart rate, pulse, training zones, workout summary
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-pulse { --w: 33rem; } .u-pulse svg { height: 210px; margin: 14px 0; border: 1px solid #17191c; } .u-pulse .pick { display: flex; flex-wrap: wrap; gap: 8px; } .u-pulse .pick i { width: 14px; height: 14px; background: var(--k); border: 1px solid #17191c; border-radius: 3px; }
</style>
<section class="u-box u-pulse"><h3 role="status"></h3><svg viewBox="0 0 360 210" preserveAspectRatio="none" aria-hidden="true"></svg><div class="pick" role="group" aria-label="How it felt"></div></section>
<script>
const zones = [['Easy', 100, 134, '#c9e8d5'], ['Steady', 134, 152, '#ffe7a1'], ['Hard', 152, 168, '#ffbfa8'], ['Can’t chat', 168, 190, '#f7917a']], root = document.querySelector('.u-pulse'), pick = root.querySelector('.pick'), y = n => 210 - (n - 100) / 90 * 210; let on = 3;
const beat = Array.from({ length: 181 }, (_, i) => { const t = i / 180; return 108 + 62 * (1 - Math.exp(-t * 14)) + 9 * Math.sin(t * 23) + 4 * Math.sin(t * 61) - (t > .45 && t < .62 ? 26 * Math.sin((t - .45) / .17 * Math.PI) : 0) + (t > .9 ? 12 * (t - .9) * 10 : 0); });
pick.innerHTML = zones.map(([name, , , k]) => `<button type="button" class="u-btn"><i style="--k: ${k}"></i>${name}</button>`).join('');
const show = () => {
  const [name, low, high] = zones[on], line = `M${beat.map((b, i) => `${i * 2} ${y(b)}`).join('L')}`, min = Math.round(beat.filter(b => b >= low && b < high).length / 181 * 42);
  root.querySelector('svg').innerHTML = zones.map(([, a, b, k], i) => `<rect y="${y(b)}" width="360" height="${y(a) - y(b)}" fill="${i === on ? k : '#fff'}"/>`).join('') + `<clipPath id="zone"><rect y="${y(high)}" width="360" height="${y(low) - y(high)}"/></clipPath><path fill="none" stroke="#17191c" stroke-opacity=".28" stroke-width="3" vector-effect="non-scaling-stroke" d="${line}"/><path fill="none" stroke="#17191c" stroke-width="5" stroke-linejoin="round" vector-effect="non-scaling-stroke" clip-path="url(#zone)" d="${line}"/>`;
  root.querySelector('h3').textContent = `${min} of 42 minutes ${['nice and easy', 'at a steady pace', 'working hard', 'too hard to chat'][on]}`; [...pick.children].forEach((b, i) => { b.ariaPressed = i === on; });
};
pick.addEventListener('click', event => { const i = [...pick.children].indexOf(event.target.closest('button')); if (i >= 0) { on = i; show(); } }); show();
</script>
```

## Sleep stages
A night, as a shape.
> Build the morning screen for a sleep clinic's take-home band.
- The night is one stepped line: awake at the top, deep at the bottom.
- It answers the question people have: did I sleep enough?
- Times you woke are named, with how long for.
- Any part of the night can be read off by pointing at it.
Avoid: a sleep score, a moon and stars, comparing you with everyone else.
Done: "awake from three till four" starts the conversation with the doctor.
Also: sleep tracker, hypnogram, rem, deep sleep
Stage: half 440
```html
<style>
/*chart*/
</style>
<figure class="u-chart" style="--wide: 34rem"><figcaption>6 hours 50, with a gap at three</figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const night = [[0, 12], [2, 30], [3, 55], [2, 20], [1, 25], [2, 40], [3, 35], [1, 18], [0, 48], [2, 40], [1, 40], [2, 50], [1, 30], [2, 27], [0, 10]], kinds = ['Awake', 'Dreaming', 'Light', 'Deep'], inks = ['#f2542d', '#f8b62b', '#8ecbf5', '#2745bd'], total = night.reduce((sum, n) => sum + n[1], 0), start = 23 * 60 + 5, time = m => `${String(Math.floor((start + m) / 60) % 24).padStart(2, '0')}:${String((start + m) % 60).padStart(2, '0')}`;
chart(document.querySelector('.u-chart'), 266, w => {
  let m = 0, line = ''; const y = k => 32 + k * 48, x = n => 78 + n / total * (w - 78);
  const bars = night.map(([k, long], i) => { const from = m; m += long; line += `${i ? 'L' : 'M'}${x(from)} ${y(k) + 18}L${x(m)} ${y(k) + 18}`; return `<rect x="${x(from)}" y="${y(k)}" width="${x(m) - x(from)}" height="36" fill="${inks[k]}" stroke="#17191c" data-tip="${kinds[k]}, ${time(from)} for ${long} minutes"/>`; }).join('');
  return kinds.map((name, k) => `<path class="grid" d="M78 ${y(k) + 18}H${w}"/><text x="0" y="${y(k) + 23}">${name}</text>`).join('') + `<path fill="none" stroke="#17191c" stroke-width="1.5" d="${line}"/>` + bars + `<text x="78" y="252">${time(0)}</text><text x="${w}" y="252" text-anchor="end">${time(total)}</text>`;
}, 8);
</script>
```

## Water intake
Glasses, not millilitres.
> Build the drinks counter for a care home.
- A row of glasses fills as they're drunk, one press each.
- Tea counts, and so does soup. You say what it was.
- It says where you should be by this time of day.
- Undoing a wrong press is pressing the last glass again.
Avoid: a big blue wave, a target of two litres for everybody, cheering.
Done: the night staff can see she's only had two.
Also: hydration, drink tracker, fluid intake
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-drinks .shelf { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 16px 0; } .u-drinks .shelf button { padding: 0; background: none; border: 0; cursor: pointer; } .u-drinks rect { transition: y .3s; } .u-drinks .pick { display: flex; flex-wrap: wrap; gap: 8px; } .u-drinks p { min-height: 2.8em; margin-bottom: 10px; }
</style>
<section class="u-box u-drinks"><h3 role="status"></h3><div class="shelf"></div><p></p><div class="pick" role="group" aria-label="What was it?"></div></section>
<script>
const kinds = [['Water', '#8ecbf5'], ['Tea', '#b9774a'], ['Squash', '#f8b62b'], ['Soup', '#f2542d']], had = [1, 0, 1], root = document.querySelector('.u-drinks'), shelf = root.querySelector('.shelf'), pick = root.querySelector('.pick'); let kind = 0;
pick.innerHTML = kinds.map(([name]) => `<button type="button" class="u-btn">${name}</button>`).join('');
shelf.innerHTML = Array.from({ length: 8 }, (_, i) => `<button type="button"><svg viewBox="0 0 60 84" aria-hidden="true"><clipPath id="g${i}"><path d="M7 6h46l-6 72H13z"/></clipPath><path fill="#fff" d="M7 6h46l-6 72H13z"/><rect width="60" height="70" clip-path="url(#g${i})"/><path fill="none" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="M7 6h46l-6 72H13z"/></svg></button>`).join('');
const show = () => { [...shelf.children].forEach((g, i) => { const r = g.querySelector('rect'), k = had[i]; r.setAttribute('y', k === undefined ? 84 : 20); if (k !== undefined) r.setAttribute('fill', kinds[k][1]); g.ariaLabel = k === undefined ? `Glass ${i + 1}, empty` : `Glass ${i + 1}, ${kinds[k][0].toLowerCase()}`; }); [...pick.children].forEach((b, i) => { b.ariaPressed = i === kind; }); root.querySelector('h3').textContent = `${had.length} ${had.length === 1 ? 'drink' : 'drinks'} so far`; root.querySelector('p').textContent = had.length < 5 ? `By teatime we’d like to see five. ${5 - had.length} to go.` : 'That’s plenty for this time of day.'; };
shelf.addEventListener('click', event => { const i = [...shelf.children].indexOf(event.target.closest('button')); if (i < 0) return; i === had.length - 1 ? had.pop() : i >= had.length && had.push(kind); show(); }); pick.addEventListener('click', event => { const i = [...pick.children].indexOf(event.target); if (i >= 0) { kind = i; show(); } }); show();
</script>
```

## Blood test
Normal or not, before the number.
> Build the blood test page in a surgery's app.
- It opens with what the doctor thinks, in a sentence, and what happens next.
- Each result sits on a line with the usual range drawn on it.
- The ones outside the range come first. The rest are folded away as fine.
- Every name has a plain one next to it.
Avoid: a table of abbreviations, red text with nothing to do about it, results that appear at midnight with no note.
Done: nobody searches the web for "ferritin" in a panic.
Also: lab results, test result, reference range
Stage: half 460
```html
<style>
/*kit*/
.u-lab { --w: 33rem; } .u-lab h3 { font-size: 2rem; } .u-lab h3 + p { margin: 8px 0 18px; font-size: 1.125rem; } .u-lab .one { padding: 12px 0; border-top: 1px solid; } .u-lab .one div { display: flex; justify-content: space-between; gap: 12px; } .u-lab .line { position: relative; height: 26px; margin-top: 8px; } .u-lab .line::before { content: ""; position: absolute; inset: 12px 0 auto; border-top: 2px solid; } .u-lab .line i { position: absolute; left: 34%; width: 38%; top: 4px; height: 18px; background: #c9e8d5; border: 2px solid; border-radius: 4px; } .u-lab .line b { position: absolute; left: calc(var(--at) * 100%); top: 0; width: 26px; height: 26px; margin-left: -13px; background: var(--k); border: 3px solid var(--u-ink); border-radius: 50%; } .u-lab summary { padding: 12px 0; font-weight: 700; border-top: 1px solid; cursor: pointer; }
</style>
<section class="u-box u-lab"><h3>Your iron is low</h3><p>Dr Osei isn’t worried. There’s a prescription waiting for you, and another test in eight weeks.</p></section>
<script>
const lab = document.querySelector('.u-lab'), results = [['Iron stores', 'ferritin', '9', .12], ['Red blood cells', 'haemoglobin', '112', .27], ['Thyroid', 'TSH', '2.1', .5], ['Kidneys', 'eGFR', '94', .58], ['Vitamin D', '', '61', .42]];
const row = ([name, formal, n, at]) => { const out = at < .34 || at > .72; return `<div class="one"><div><span><b>${name}</b>${formal ? ` (${formal})` : ''}</span><b>${n}${out ? ', low' : ''}</b></div><p class="line" role="img" aria-label="${out ? 'Below' : 'Inside'} the usual range" style="--at: ${at}; --k: ${out ? '#f2542d' : '#fff'}"><i></i><b></b></p></div>`; };
lab.insertAdjacentHTML('beforeend', results.slice(0, 2).map(row).join('') + `<details><summary>Three more, all where they should be</summary>${results.slice(2).map(row).join('')}</details>`);
</script>
```

## Growth chart
Is my baby all right?
> Build the page a health visitor shows new parents.
- The question is answered in words above the lines.
- The curves are unlabelled bands, with one line through the child's own dots.
- Pressing a dot shows the date, the weight and what was going on.
- Adding today's weight draws it in, and changes the sentence.
Avoid: "91st centile" as a headline, comparing brothers and sisters, a jagged line that looks like an alarm.
Done: the parents stop worrying about one light week.
Also: baby weight, percentiles, centile chart
Stage: half 460
```html
<style>
/*kit*/
/*chart*/
/*btn*/
</style>
<div class="u-box" style="--w: 33rem"><figure class="u-chart" style="--wide: 33rem"><figcaption>Growing just as she should<span>Weight in kilos, over her first six months</span></figcaption><svg></svg></figure><button type="button" class="u-btn" style="margin-top: 14px">Add today, 7.1 kg</button></div>
<script>
/*tips-js*/
/*chart-js*/
const weights = [[0, 3.1, 'Born'], [.4, 2.95, 'A normal dip'], [1, 3.8, 'Feeding well'], [2, 4.7, ''], [3, 5.4, ''], [4, 5.8, 'Had a cold'], [5, 6.5, '']], curve = (m, k) => 3.35 + k * .42 + (4.6 + k * .55) * (1 - Math.exp(-m / 3.6));
const paint = chart(document.querySelector('.u-chart'), 270, w => {
  const x = m => 26 + m / 6.3 * (w - 34), y = kg => 236 - (kg - 2) * 32, all = Array.from({ length: 64 }, (_, i) => i / 10), band = (a, b, k) => `<path fill="${k}" d="M${all.map(m => `${x(m)} ${y(curve(m, a))}`).join('L')}L${all.toReversed().map(m => `${x(m)} ${y(curve(m, b))}`).join('L')}z"/>`;
  return band(-2, 2, '#fff') + band(-1, 1, '#f9b9cf') + [3, 5, 7].map(n => `<path class="grid" d="M26 ${y(n)}H${w}"/><text x="16" y="${y(n) + 5}" text-anchor="end">${n}</text>`).join('') + `<path fill="none" stroke="#17191c" stroke-width="4" stroke-linejoin="round" d="M${weights.map(([m, kg]) => `${x(m)} ${y(kg)}`).join('L')}"/>` + weights.map(([m, kg, note]) => `<circle cx="${x(m)}" cy="${y(kg)}" r="8" fill="#ab1c55" stroke="#17191c" stroke-width="2" data-tip="${m < 1 ? m ? 'Ten days' : 'Birth' : `${m} ${m > 1 ? 'months' : 'month'}`}, ${kg} kg${note ? `. ${note}` : ''}"/>`).join('') + [0, 2, 4, 6].map(m => `<text x="${x(m)}" y="262" text-anchor="middle">${m || 'Birth'}</text>`).join('');
}, 5);
document.querySelector('button').addEventListener('click', event => { weights.push([6, 7.1, 'Just added']); paint(); event.target.disabled = true; event.target.textContent = 'Added. Half a kilo since last month'; });
</script>
```

## Medical ID
For the stranger who finds you.
> Build the lock-screen card that a paramedic reads.
- The thing that could kill you is first and largest: allergies, then conditions.
- It fits on one screen, in large type, with no scrolling.
- Someone to ring is a button that rings them.
- It opens without a password, and says so to the owner.
Avoid: a photo at the top, medical abbreviations, hiding blood type behind a tab.
Done: the penicillin allergy is read in the first two seconds.
Also: emergency information, ice, medical alert
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-sos { padding: 22px; color: #fff; background: #7b1832; border-radius: var(--u-r-panel); } .u-sos h3 { font-size: 3.25rem; line-height: .92; letter-spacing: -.055em; } .u-sos > p { margin: 10px 0 18px; font-size: 1.125rem; } .u-sos dl { display: grid; grid-template-columns: auto 1fr; gap: 8px 16px; padding: 14px 0; border-block: 1px solid #ffffff80; } .u-sos dd { font-size: 1.125rem; font-weight: 700; } .u-sos .u-btn { width: 100%; min-height: 56px; margin-top: 18px; font-size: 1.125rem; }
</style>
<article class="u-box u-sos"><h3>Allergic to penicillin</h3><p>Also has type 1 diabetes. If confused or sleepy, give sugar.</p><dl><dt>Name</dt><dd>Rosa Lindqvist, 34</dd><dt>Blood</dt><dd>O negative</dd><dt>Takes</dt><dd>Insulin</dd><dt>Speaks</dt><dd>Swedish and English</dd></dl><a class="u-btn" href="tel:+441632960144">Ring Matteo, her husband</a></article>
```

## Breathing guide
Follow the shape.
> Build the breathing exercise for a dentist's waiting room.
- One shape grows and shrinks, slowly enough to follow.
- The word in the middle says in, hold or out, and counts it down.
- It keeps going until you stop it, and stopping is one press.
- With motion turned off it still works, as words and a count.
Avoid: a sunset video, a chime you can't turn off, "You did it".
Done: somebody's shoulders come down.
Also: breathwork, box breathing, calm, meditation timer
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-breathe { text-align: center; } .u-breathe .air { position: relative; display: grid; place-items: center; width: 280px; height: 280px; margin: 0 auto 18px; border: 2px dashed; border-radius: 50%; } .u-breathe .air::before { content: ""; position: absolute; inset: 0; background: #ab1c55; border-radius: 50%; scale: var(--size, .42); transition: scale var(--s, .4s) cubic-bezier(.4, 0, .4, 1); } .u-breathe .air p { position: relative; color: #fff; font-size: 1.5rem; font-weight: 800; line-height: 1.05; letter-spacing: -.03em; } .u-breathe .air b { display: block; font-size: 2.5rem; }
</style>
<section class="u-box u-breathe"><div class="air"><p role="status">Ready</p></div><button type="button" class="u-btn">Start</button></section>
<script>
const breathe = document.querySelector('.u-breathe'), air = breathe.querySelector('.air'), word = air.querySelector('p'), button = breathe.querySelector('button'), steps = [['In', 4, 1], ['Hold', 3, 1], ['Out', 6, .42]]; let timer, step, left;
const tick = () => { if (!left) { step = (step + 1) % 3; left = steps[step][1]; air.style.setProperty('--s', `${left}s`); air.style.setProperty('--size', steps[step][2]); } word.innerHTML = `${steps[step][0]}<b aria-hidden="true">${left}</b>`; left--; };
button.addEventListener('click', () => { if (timer) { clearInterval(timer); timer = 0; air.style.setProperty('--s', '.6s'); air.style.setProperty('--size', .42); word.textContent = 'Ready'; button.textContent = 'Start'; return; } step = -1; left = 0; tick(); timer = setInterval(tick, 1000); button.textContent = 'Stop'; });
</script>
```

## Cycle calendar
Where you are, and what's likely next.
> Build the period tracker for a doctor's own patients.
- The month is a ring, and today is the hand on it.
- What's a guess is hatched, and what happened is solid.
- It says "about", with a range of days, because that's the truth.
- Nothing is pink because it's for women. It's pink because this section is.
Avoid: flowers, euphemisms, a pregnancy chance as a bold percentage, sharing it with anyone.
Done: "late" means something, because it knows your usual range.
Also: period tracker, menstrual cycle, fertility
Stage: half 460
```html
<style>
/*kit*/
/*range*/
.u-cycle { --w: 33rem; } .u-cycle > div:first-child { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 28px; } .u-cycle svg { flex: 0 0 270px; width: 270px; margin: 0 auto; } .u-cycle .side { flex: 1 1 12rem; } .u-cycle h3 { margin-bottom: 8px; font-size: 1.875rem; } .u-cycle text { fill: currentColor; font: 850 50px var(--u-font); letter-spacing: -.05em; text-anchor: middle; } .u-cycle .small { font: 600 16px var(--u-font); letter-spacing: 0; }
</style>
<section class="u-box u-cycle"><div><svg viewBox="0 0 270 270" aria-hidden="true"></svg><div class="side" role="status"><h3></h3><p></p></div></div><div class="u-range"><input type="range" min="1" max="32" value="19" aria-label="Day"></div></section>
<script>
const cycle = document.querySelector('.u-cycle'), slider = cycle.querySelector('input'), whole = 32, at = (d, r) => { const a = (d / whole * 360 - 90) * Math.PI / 180; return `${135 + Math.cos(a) * r} ${135 + Math.sin(a) * r}`; }, arc = (a, b, k, wide = 34) => `<path fill="none" stroke="${k}" stroke-width="${wide}" d="M${at(a, 108)}A108 108 0 ${b - a > whole / 2 ? 1 : 0} 1 ${at(b, 108)}"/>`;
const show = () => {
  const day = +slider.value, [title, text] = day < 6 ? [`Day ${day}`, 'Your period started on Monday. Yours usually lasts five days.'] : day < 11 ? ['A quieter week', 'Nothing much expected.'] : day < 18 ? ['Probably fertile', 'Around now is when you’re likeliest to get pregnant.'] : day < 26 ? [`Due in about ${28 - day} days`, 'It’s come anywhere between day 26 and day 31 this year.'] : day < 32 ? ['Any day now', 'Still inside your usual range.'] : ['A bit late', 'It’s been this late once before. If it’s unusual for you, take a test or ring us.'];
  cycle.querySelector('svg').innerHTML = `<defs><pattern id="maybe" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path fill="#fff" d="M0 0h9v9H0z"/><path fill="#ab1c55" d="M0 0h4v9H0z"/></pattern></defs><circle cx="135" cy="135" r="108" fill="none" stroke="#17191c" stroke-width="38"/>${arc(0, 31.99, '#fff')}${arc(0, 5, '#ab1c55')}${arc(10, 17, '#f8b62b')}${arc(25, 31, 'url(#maybe)')}<path stroke="#17191c" stroke-width="7" stroke-linecap="round" d="M${at(day - .5, 82)}L${at(day - .5, 130)}"/><text x="135" y="146">${day}</text><text class="small" x="135" y="170">day of cycle</text>`;
  cycle.querySelector('h3').textContent = title; cycle.querySelector('.side p').textContent = text; slider.parentNode.style.setProperty('--at', (day - 1) / 31);
};
slider.addEventListener('input', show); show();
</script>
```

## Eye test
Which way does it point?
> Build the eyesight check an optician puts on their website.
- One shape at a time, each smaller than the last, pointing a random way.
- You answer with four big arrows or the arrow keys, so no reading is needed.
- First it asks you to hold a bank card to the screen, to get the size right.
- It ends with what to do, not with a diagnosis.
Avoid: a poster of letters shrunk to fit, a score out of 20, selling glasses on the result.
Done: somebody who can't read English gets a fair test.
Also: vision test, eye chart, optician
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-eyes { text-align: center; } .u-eyes .view { color: #17191c; display: grid; place-items: center; height: 230px; margin-bottom: 14px; background: #fff; border: 1px solid #17191c; border-radius: var(--u-r-panel); } .u-eyes .view svg { width: var(--n); height: var(--n); } .u-eyes .keys { display: grid; grid-template-columns: repeat(3, 60px); justify-content: center; gap: 6px; } .u-eyes .keys .u-btn { --pad: 0px; min-height: 52px; } .u-eyes .keys :first-child { grid-column: 2; } .u-eyes .keys :nth-child(2) { grid-column: 1; } .u-eyes h3 { margin-bottom: 12px; }
</style>
<section class="u-box u-eyes" tabindex="-1"><h3 role="status">Which way does it open?</h3><div class="view"></div><div class="keys"></div></section>
<script>
const eyes = document.querySelector('.u-eyes'), view = eyes.querySelector('.view'), names = ['Up', 'Left', 'Down', 'Right'], sizes = [120, 76, 48, 30, 19, 12, 8]; let row = 0, way = 3, wrong = 0;
eyes.querySelector('.keys').innerHTML = names.map((name, i) => `<button type="button" class="u-btn" aria-label="${name}"><svg viewBox="0 0 24 24" style="rotate: ${-90 * i}deg"><path d="M12 20V4M5 11l7-7 7 7"/></svg></button>`).join('');
const show = () => { view.style.setProperty('--n', `${sizes[row]}px`); view.innerHTML = `<svg viewBox="0 0 100 100" role="img" aria-label="A ring with a gap"><path fill="none" stroke="#17191c" stroke-width="20" d="M89 40A40 40 0 1 0 89 60" transform="rotate(${[-90, 180, 90, 0][way]} 50 50)"/></svg>`; };
const answer = i => { if (row >= sizes.length) return; const right = i === way; if (!right) wrong++; else wrong = 0; if (right) row++; if (wrong > 1 || row >= sizes.length) { view.innerHTML = `<p style="padding: 20px; font-size: 1.125rem">${row > 4 ? 'You’re seeing small things well. Have a proper test every two years.' : 'It’s worth booking an eye test. It’s free if you’re over 60.'}</p>`; eyes.querySelector('h3').textContent = row > 4 ? 'That’s fine' : 'Time for a check'; row = 99; return; } way = (way + 1 + Math.floor(Math.random() * 3)) % 4; eyes.querySelector('h3').textContent = right ? 'And this one?' : 'Try another that size'; show(); };
eyes.querySelectorAll('.keys button').forEach((b, i) => b.addEventListener('click', () => answer(i)));
eyes.addEventListener('keydown', event => { const i = ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'].indexOf(event.key); if (i >= 0) { event.preventDefault(); answer(i); } }); show();
</script>
```

## Tooth chart
Which tooth, and what's been done to it.
> Build the chart a dentist fills in while they call out numbers.
- The teeth are laid out as they are in an open mouth, facing you.
- Pressing a tooth cycles through well, watch, filled and gone.
- Each state has a mark as well as a colour.
- The list underneath reads it back in words.
Avoid: a photo of teeth, a form with thirty-two dropdowns, codes the patient can't follow.
Done: the patient can see which one is the trouble.
Also: dental chart, odontogram, dentist
Stage: half 500
```html
<style>
/*kit*/
.u-teeth { --w: 32rem; } .u-teeth svg { width: min(360px, 100%); margin: 0 auto; } .u-teeth .t { fill: #fff; stroke: #17191c; stroke-width: 2.5; cursor: pointer; } .u-teeth .t:hover { fill: #ffe7a1; } .u-teeth [data-s="1"] .t { fill: #f8b62b; } .u-teeth [data-s="2"] .t { fill: #8ecbf5; } .u-teeth [data-s="3"] .t { fill: none; stroke: currentColor; stroke-dasharray: 4 4; } .u-teeth g[role] path { stroke: #17191c; stroke-width: 3; pointer-events: none; } .u-teeth g[data-s="3"] path { stroke: currentColor; } .u-teeth g:focus-visible { outline: 3px solid transparent; } .u-teeth g:focus-visible .t { stroke: #2745bd; stroke-width: 6; } .u-teeth p { min-height: 2.8em; margin-top: 10px; text-align: center; }
</style>
<section class="u-box u-teeth"><svg viewBox="22 14 316 352" role="group" aria-label="Teeth"></svg><p role="status"></p></section>
<script>
const states = ['well', 'one to watch', 'filled', 'gone'], half = ['front tooth', 'second front tooth', 'eye tooth', 'first premolar', 'second premolar', 'first big molar', 'second big molar', 'wisdom tooth'], size = [17, 15, 16, 17, 18, 23, 23, 20], marks = { '0-1-5': 2, '0-0-7': 3, '1-1-3': 1, '1-0-7': 3 }, svg = document.querySelector('.u-teeth svg');
const draw = () => { let out = ''; for (const jaw of [0, 1]) for (const side of [0, 1]) { let a = 5.4; half.forEach((name, i) => { const r = size[i], turn = a * Math.PI / 180, x = 180 + (side ? 1 : -1) * Math.sin(turn) * 134, y = 190 + (jaw ? 1 : -1) * (22 + Math.cos(turn) * 134); a += i > 4 ? 13.4 : 11.4; const k = `${jaw}-${side}-${i}`, s = marks[k] ?? 0, label = `${jaw ? 'Lower' : 'Upper'} ${side ? 'left' : 'right'} ${name}`; out += `<g role="button" tabindex="0" data-k="${k}" data-s="${s}" aria-label="${label}, ${states[s]}"><circle cx="${x}" cy="${y}" r="14.5" fill-opacity="0"/><circle class="t" cx="${x}" cy="${y}" r="${r * .74}"/>${s === 1 ? `<path d="M${x} ${y - 6}v6M${x} ${y + 5}v1"/>` : s === 2 ? `<path d="M${x - 5} ${y}h10"/>` : s === 3 ? `<path d="m${x - 5} ${y - 5} 10 10m0-10-10 10"/>` : ''}</g>`; }); } svg.innerHTML = out + '<text x="180" y="196" text-anchor="middle" style="font: 600 15px var(--u-font); fill: currentColor">Looking at you</text>'; const list = Object.entries(marks).filter(([, s]) => s && s < 3).map(([k, s]) => svg.querySelector(`[data-k="${k}"]`).ariaLabel); document.querySelector('.u-teeth p').textContent = list.length ? `${list.join('. ')}.` : 'All well.'; };
const next = g => { if (!g) return; const { k } = g.dataset; marks[k] = ((marks[k] ?? 0) + 1) % 4; draw(); svg.querySelector(`[data-k="${k}"]`).focus(); };
svg.addEventListener('click', event => next(event.target.closest('g'))); svg.addEventListener('keydown', event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); next(event.target.closest('g')); } }); draw();
</script>
```

## Habit tracker
Did I, today?
> Build a habit tracker that forgives you.
- Each habit is a row of the last few weeks, and today is the one you can press.
- It counts how often, not how many in a row, so one missed day costs nothing.
- You can fill in yesterday, because you forgot to write it down.
- Rest days are part of the plan and look like it.
Avoid: a flame, a streak, "Don't break the chain", sad messages.
Done: missing Tuesday doesn't end it.
Also: daily habits, routine, streak, daily goals
Stage: half 420
```html
<style>
/*kit*/
.u-habits { --w: 34rem; } .u-habits li { padding: 14px 0; border-top: 1px solid; } .u-habits li:first-child { border: 0; padding-top: 0; } .u-habits header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 8px; } .u-habits header b { text-wrap: balance; font-size: 1.25rem; letter-spacing: -.03em; } .u-habits .days { display: grid; grid-template-columns: repeat(14, 1fr); gap: 4px; } .u-habits i, .u-habits button { aspect-ratio: 1 / 1.35; padding: 0; background: #fff; border: 1px solid #17191c; border-radius: 4px; } .u-habits .on { background: var(--k); } .u-habits .rest { border: 1px dashed; background: none; } .u-habits button { min-width: 0; cursor: pointer; } .u-habits button:last-child { outline: 3px solid #17191c; outline-offset: 1px; }
@media (max-width: 30rem) { .u-habits .days { grid-template-columns: repeat(10, 1fr); } .u-habits i:nth-child(-n+4) { display: none; } }
</style>
<section class="u-box u-habits"><ul></ul></section>
<script>
const habits = [['Walk before work', '#f2542d', '1101-110110-10', 4], ['Ring Dad', '#2f55e0', '01000001000000', 1], ['Practise the cello', '#16794a', '10110-1011-110', 5]].map(([name, k, days, goal]) => ({ name, k, goal, days: [...days] })), list = document.querySelector('.u-habits ul');
const show = () => { list.innerHTML = habits.map((h, i) => { const week = h.days.slice(-7).filter(d => d === '1').length; return `<li style="--k: ${h.k}"><header><b>${h.name}</b><span>${week >= h.goal ? 'Enough this week' : `${week} of ${h.goal} this week`}</span></header><div class="days">${h.days.map((d, n) => n < 12 ? `<i class="${d === '1' ? 'on' : d === '-' ? 'rest' : ''}"></i>` : `<button type="button" class="${d === '1' ? 'on' : ''}" data-i="${i}" data-n="${n}" aria-pressed="${d === '1'}" aria-label="${h.name}, ${n > 12 ? 'today' : 'yesterday'}"></button>`).join('')}</div></li>`; }).join(''); };
list.addEventListener('click', event => { const { i, n } = event.target.dataset; if (!i) return; habits[i].days[n] = habits[i].days[n] === '1' ? '0' : '1'; show(); list.querySelector(`[data-i="${i}"][data-n="${n}"]`).focus(); }); show();
</script>
```

## First aid steps
One step at a time, with your hands full.
> Build the choking instructions for a school kitchen.
- One instruction fills the screen, in a few words you can shout.
- The picture shows where your hands go.
- The next step is a press anywhere, or it reads itself out.
- The number to ring is on every step.
Avoid: a page of text, a video that has to load, a warning before the first step.
Done: someone who's never read it does the right thing.
Also: emergency instructions, cpr, choking
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-aid .step { display: block; width: 100%; padding: 18px 20px 22px; font: inherit; text-align: left; color: #17191c; background: #fff; border: 1px solid; border-radius: var(--u-r-panel); cursor: pointer; } .u-aid .step svg { margin-bottom: 14px; } .u-aid .step b { display: block; min-height: 2.05em; font-size: 2.25rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; text-wrap: balance; } .u-aid .step span { display: block; margin-top: 8px; } .u-aid .acts { display: flex; gap: 8px; margin-top: 12px; } .u-aid .acts > * { flex: 1; } .u-aid .call { color: #fff; background: #b0300c; border-color: #7a1f05; box-shadow: inset 0 -3px #7a1f05; } .u-aid .call:hover { background: #8f2508; }
</style>
<section class="u-box u-aid"><button type="button" class="step"></button><div class="acts"><button type="button" class="u-btn">Back one</button><a class="u-btn call" href="tel:999">Ring 999</a></div></section>
<script>
const person = (x, lean, k) => `<g transform="rotate(${lean} ${x} 196)"><circle cx="${x}" cy="52" r="22" fill="#e3ad82"/><path fill="${k}" d="M${x - 26} 196V112q0-32 26-32t26 32v84z"/></g>`, arm = d => `<path fill="none" stroke="#17191c" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" d="${d}"/><path fill="none" stroke="#e3ad82" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const steps = [['Tell them to cough', 'If they can cough or speak, let them.', person(150, 0, '#2f55e0') + person(250, 0, '#f2542d')], ['Five hits between the shoulders', 'Lean them forward. Use the heel of your hand.', person(210, 24, '#2f55e0') + person(110, 4, '#f2542d') + arm('M122 104 176 84 226 108')], ['Five pulls under the ribs', 'Stand behind. Fist above the belly button. Pull in and up.', person(158, 6, '#f2542d') + person(196, 10, '#2f55e0') + arm('M150 106 212 148 232 136')], ['Ring 999, and start again', 'Five hits, five pulls, until help comes.', '<rect x="150" y="30" width="96" height="160" rx="12" fill="#17191c"/><rect x="160" y="46" width="76" height="118" fill="#c9e8d5"/><text x="198" y="116" text-anchor="middle" style="font: 850 34px var(--u-font)">999</text>']], aid = document.querySelector('.u-aid'), card = aid.querySelector('.step'), back = aid.querySelector('.acts button'); let at = 0;
const show = () => { const [big, small, art] = steps[at]; card.innerHTML = `<svg viewBox="0 0 400 200" aria-hidden="true"><path fill="#ffe7a1" d="M0 0h400v200H0z"/><g stroke="#17191c" stroke-width="3" stroke-linejoin="round">${art}</g></svg><b>${at + 1}. ${big}</b><span>${small}</span>`; back.disabled = !at; };
card.addEventListener('click', () => { at = (at + 1) % steps.length; show(); }); back.addEventListener('click', () => { at--; show(); }); show();
</script>
```

## Contraction timer
One big button, for somebody whose hands are being squeezed.
> Build the timer a couple uses at home in early labour.
- Press when it starts, press when it stops. That's all it asks.
- It works out how far apart they are and how long they last, and says so in a sentence.
- It says when it's time to ring, and before that it says what to wait for. Being worried is enough.
- The numbers are the NHS's, for the UK. Have a midwife check them before anybody relies on it.
- A press by mistake comes off again.
- What can't wait is on the screen the whole time.
Avoid: a table to fill in, two small buttons side by side, cheerfulness.
Done: whoever's holding the phone never has to work anything out.
Also: labour timer, birth app, contractions apart, pregnancy, interval log
Stage: 700
```html
<style>
/*kit*/
/*btn*/
.u-labour { --w: 22rem; } .u-labour h3 { font-size: 2rem; } .u-labour .trace { height: 84px; margin: 12px 0 4px; overflow: visible; } .u-labour .trace path { fill: #7b1832; } .u-labour .trace path.now { fill: #f2542d; } .u-labour .trace line { stroke: var(--u-ink); stroke-width: 3; } .u-labour .ends { display: flex; justify-content: space-between; margin-bottom: 14px; color: var(--u-muted); } .u-labour .press { display: grid; place-content: center; gap: 4px; width: 100%; height: 168px; padding: 0 14px; font: inherit; color: #fff; text-align: center; background: #7b1832; border: 0; border-radius: 18px; box-shadow: inset 0 -8px #4d0c1d; cursor: pointer; } .u-labour .press:active { padding-top: 8px; box-shadow: inset 0 8px #4d0c1d; } .u-labour .press:focus-visible { outline: 4px solid var(--u-ink); outline-offset: 3px; } .u-labour .press b { font-size: 2.125rem; line-height: 1; font-weight: 850; letter-spacing: -.045em; font-variant-numeric: tabular-nums; } .u-labour .press.on { color: #17191c; background: #f2542d; box-shadow: inset 0 -8px #b0300c; } .u-labour .press.on b { font-size: 4.25rem; } .u-labour .press span { font-weight: 600; } .u-labour .tell { margin: 14px 0; padding: 14px; color: #17191c; background: #fff; border-radius: 10px; } .u-labour .tell.ring { background: #f8b62b; } .u-labour .tell b { display: block; font-size: 1.125rem; } .u-labour .do { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .u-labour .do .u-btn { --pad: 8px; } .u-labour .now-if { margin-top: 14px; font-weight: 600; }
</style>
<section class="u-box u-labour"><h3></h3><p></p><svg class="trace" aria-hidden="true"></svg><div class="ends"><span>30 minutes ago</span><span>Now</span></div><button type="button" class="press"><b></b><span></span></button><div class="tell" role="status"></div><div class="do"><a class="u-btn main" href="tel:01632960142">Ring the ward</a><button type="button" class="u-btn">Take one off</button></div><p class="now-if">Ring straight away if the waters break, there’s bleeding, the baby’s moving less, or it’s before 37 weeks. If you need to push, ring 999.</p></section>
<script>
const root = document.querySelector('.u-labour'), [head, sub] = [root.querySelector('h3'), root.querySelector('p')], trace = root.querySelector('svg'), press = root.querySelector('.press'), tell = root.querySelector('.tell'), off = root.querySelector('.do button'), min = 60000;
let list = [[29, 38], [22, 42], [14.6, 40], [7.4, 47]].map(([ago, s]) => [Date.now() - ago * min, Date.now() - ago * min + s * 1000]), from = 0;
const avg = a => a.reduce((x, y) => x + y, 0) / a.length, few = n => ({ 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine' })[n] ?? n;
const show = () => { const now = Date.now(), last = list.filter(c => now - c[0] < 60 * min).slice(-5), gaps = last.slice(1).map((c, i) => c[0] - last[i][0]), gap = gaps.length ? Math.round(avg(gaps) / min) : 0, long = last.length ? Math.round(avg(last.map(c => c[1] - c[0])) / 5000) * 5 : 0, ten = list.filter(c => now - c[0] < 10 * min).length + (from ? 1 : 0), over = (from ? now - from : last.length ? last.at(-1)[1] - last.at(-1)[0] : 0) > 2 * min, soon = over || ten >= 6, ring = soon || (gaps.length >= 2 && avg(gaps) <= 5.5 * min);
  head.textContent = gap ? `About ${gap} minute${gap === 1 ? '' : 's'} apart` : gaps.length ? 'Less than a minute apart' : last.length ? 'That’s the first one' : 'Nothing timed yet'; sub.textContent = last.length < 2 ? `Press the button when ${last.length ? 'the next one' : 'one'} starts.` : long ? `They last about ${long} seconds.` : 'They only last a few seconds.';
  press.classList.toggle('on', !!from); press.firstChild.textContent = from ? `0:${String(Math.min(599, Math.floor((now - from) / 1000)) % 60).padStart(2, '0')}`.replace(/^0/, Math.floor((now - from) / min)) : 'It’s starting'; press.lastChild.textContent = from ? 'Press when it stops' : 'Press when you feel it begin'; off.disabled = !from && !list.length; off.textContent = from ? 'Not a real one' : 'Take one off';
  const say = soon ? `<b>Ring now</b>${over ? 'That one’s gone on for more than two minutes.' : `That’s ${few(ten)} in ten minutes.`} Don’t wait for the next.` : ring ? '<b>Time to ring</b>They’re regular, and five minutes apart or closer.' : '<b>Ring when they’re five minutes apart</b>Ring before that if you’re worried, or just not sure.'; if (tell.innerHTML !== say) { tell.innerHTML = say; tell.classList.toggle('ring', ring); }
  const w = trace.clientWidth || 336, x = t => w - (now - t) / (30 * min) * w; trace.setAttribute('viewBox', `0 0 ${w} 84`); trace.innerHTML = [...list, ...from ? [[from, now]] : []].filter(c => now - c[1] < 30 * min).map(([a, b], i, all) => { const l = x(a), d = Math.max(5, x(b) - l), h = 26 + Math.min(52, (b - a) / 1000); return `<path class="${from && i === all.length - 1 ? 'now' : ''}" d="M${l - d * .5} 82C${l + d * .1} 82 ${l + d * .1} ${82 - h} ${l + d / 2} ${82 - h}S${l + d * .9} 82 ${l + d * 1.5} 82z"/>`; }).join('') + `<line x1="0" x2="${w}" y1="82" y2="82"/>`; };
press.addEventListener('click', () => { if (from) { list.push([from, Date.now()]); from = 0; } else from = Date.now(); show(); }); off.addEventListener('click', () => { if (from) from = 0; else list.pop(); show(); }); root.querySelector('a').addEventListener('click', event => event.preventDefault());
show(); setInterval(show, 1000);
</script>
```
