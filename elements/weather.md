---
title: Weather
order: 27
group: Everyday life
intro: Nobody wants the temperature. They want to know whether to take a coat, hang the washing out or move the picnic, so answer that first.
ink: sky
cover: sun-arc 480
---

## Hourly forecast
The shape of today, and where you are in it.
> Build the hourly forecast on a cyclist's weather page.
- One line for the temperature, with rain as bars under it, on the same hours.
- The next change is said in a sentence above.
- Night is a darker band, so you can find yourself without reading.
- Moving along it gives any hour in full.
Avoid: twenty-four little cards with twenty-four little clouds, a decimal point, percentages with no meaning.
Done: a glance says "leave before four".
Also: hour by hour, today’s weather, temperature chart
Stage: half 420
```html
<style>
/*chart*/
</style>
<figure class="u-chart" style="--wide: 34rem"><figcaption>Dry until four, then get your coat</figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const warm = [4, 4, 5, 7, 9, 11, 12, 13, 13, 12, 10, 8, 7, 6, 6, 5], wet = [0, 0, 0, 0, 0, 0, 0, 0, .1, .4, 1.6, 2.8, 2.1, .9, .3, 0], start = 6;
chart(document.querySelector('.u-chart'), 240, w => {
  const x = i => i / (warm.length - 1) * (w - 34) + 14, y = t => 150 - t * 9, step = x(1) - x(0), hour = i => `${String(i + start).padStart(2, '0')}:00`;
  return `<path fill="#17191c" opacity=".13" d="M${x(11)} 0H${w}V210H${x(11)}z"/>` + wet.map((r, i) => r ? `<rect x="${x(i) - step * .36}" y="${206 - r * 22}" width="${step * .72}" height="${r * 22}" rx="3" fill="#2745bd"/>` : '').join('') + `<path class="grid" d="M0 206H${w}"/><path fill="none" stroke="#f2542d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" d="M${warm.map((t, i) => `${x(i)} ${y(t)}`).join('L')}"/>` + [2, 7, 14].map(i => `<text x="${x(i)}" y="${y(warm[i]) - 14}" text-anchor="middle" style="font-weight: 750; font-size: 1.125rem">${warm[i]}°</text>`).join('') + [0, 4, 8, 12].map(i => `<text x="${x(i)}" y="230" text-anchor="middle">${hour(i)}</text>`).join('') + warm.map((t, i) => `<rect x="${x(i) - step / 2}" y="62" width="${step}" height="144" fill="#fff" opacity="0" data-tip="${hour(i)}, ${t}°, ${wet[i] ? `${wet[i]} mm of rain` : 'dry'}"/>`).join('');
}, 10);
</script>
```

## Week forecast
Seven days on one ruler.
> Build the week ahead for an allotment society.
- Every day's coldest and warmest sit on the same scale, so a mild day looks mild.
- The coldest and warmest points of the week are the only ones with big numbers.
- Frost is marked, because that's what kills beans.
- Each day has a drawn sky, and a word for it.
Avoid: seven identical columns, "partly cloudy", colours that change with nothing.
Done: they know which night to put the fleece on.
Also: seven-day forecast, weekly weather, temperature range
Stage: 480
```html
<style>
/*kit*/
.u-week-forecast li { display: grid; grid-template-columns: 2.8rem 34px 1fr; gap: 12px; padding: 7px 0; } .u-week-forecast li > :last-child { margin: 0; } .u-week-forecast li:first-child { border: 0; }
.u-week-forecast .run { position: relative; height: 30px; } .u-week-forecast .run::before { content: ""; position: absolute; inset: 14px 0 auto; border-top: 1px solid var(--u-edge); } .u-week-forecast .run i { color: #17191c; position: absolute; left: var(--a); right: calc(100% - var(--b)); top: 0; display: flex; align-items: center; justify-content: space-between; min-width: 4.4rem; height: 30px; padding: 0 7px; font: 750 1rem/1 var(--u-font); background: #f8b62b; border: 1px solid #17191c; border-radius: 4px; } .u-week-forecast .frost i { color: #fff; background: #2745bd; }
.u-week-forecast h3 { margin-bottom: 10px; }
</style>
<section class="u-box u-week-forecast"><h3>Frost on Friday night. Cover the beans.</h3><ul class="u-rows"></ul></section>
<script>
const sun = '<circle cx="17" cy="17" r="8" fill="#f8b62b" stroke="#17191c" stroke-width="2"/><path stroke="#17191c" stroke-width="2.5" stroke-linecap="round" d="M17 2v3M17 29v3M2 17h3M29 17h3M6 6l2 2M26 26l2 2M6 28l2-2M26 8l2-2"/>', cloud = k => `<path fill="${k}" stroke="#17191c" stroke-width="2" stroke-linejoin="round" d="M9 24a6 6 0 0 1 0-12 8 8 0 0 1 15-2 7 7 0 0 1 1 14z"/>`, rain = cloud('#8ecbf5') + '<path stroke="#2745bd" stroke-width="3" stroke-linecap="round" d="m11 27-2 5M18 27l-2 5M25 27l-2 5"/>';
const week = [['Mon', 8, 15, cloud('#fff'), 'Cloud'], ['Tue', 9, 13, rain, 'Rain'], ['Wed', 6, 14, rain, 'Rain'], ['Thu', 3, 12, sun, 'Sun'], ['Fri', -2, 9, sun, 'Clear and cold'], ['Sat', 1, 11, cloud('#fff'), 'Cloud'], ['Sun', 5, 16, sun, 'Sun']], place = t => `${(t + 3) / 20 * 100}%`;
document.querySelector('.u-week-forecast ul').innerHTML = week.map(([day, a, b, art, word]) => `<li><b>${day}</b><svg viewBox="0 0 34 34" role="img" aria-label="${word}">${art}</svg><div class="run ${a < 1 ? 'frost' : ''}"><i style="--a: ${place(a)}; --b: ${place(b)}"><span>${String(a).replace('-', '−')}°</span><span>${b}°</span></i></div></li>`).join('');
</script>
```

## Rain next hour
Can you get to the shop and back?
> Build the rain-in-the-next-hour panel for a dog walker's app.
- One hour, minute by minute, with now on the left.
- The answer is a sentence with a time in it.
- Heavier rain is taller drops, not another colour to look up.
- When it's dry it says for how long, and shows no chart at all.
Avoid: a radar map to interpret, "60% chance", a chart of nothing.
Done: the dog's walk is moved by twenty minutes.
Also: precipitation, minute forecast, nowcast
Stage: 420
```html
<style>
/*kit*/
/*btn*/
.u-shower h3 { min-height: 2.2em; font-size: 2rem; } .u-shower .fall { display: flex; align-items: flex-end; gap: 3px; height: 110px; margin: 14px 0 6px; border-bottom: 2px solid; }
.u-shower .fall i { flex: 1; height: calc(var(--n) * 100%); min-height: 2px; background: #2745bd; border-radius: 50% 50% 0 0 / 30px 30px 0 0; transition: height .3s; } .u-shower .when { display: flex; justify-content: space-between; margin-bottom: 14px; } .u-shower .pick { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-shower"><h3 role="status"></h3><div class="fall" aria-hidden="true"></div><p class="when"><span>Now</span><span>Half an hour</span><span>An hour</span></p><div class="pick" role="group" aria-label="Where"><button type="button" class="u-btn">Home</button><button type="button" class="u-btn">The park</button><button type="button" class="u-btn">The beach</button></div></section>
<script>
const places = [[2, 4, 7, 9, 8, 6, 3, 1, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 1, 0], [0, 0, 0, 0, 0, 0, 0, 2, 4, 6, 9, 10, 9, 8, 8, 6, 5, 5, 4, 3], Array(20).fill(0)], root = document.querySelector('.u-shower'), fall = root.querySelector('.fall'), buttons = [...root.querySelectorAll('button')];
fall.innerHTML = '<i></i>'.repeat(20);
const show = n => {
  const drops = places[n], dry = drops.indexOf(0) * 3, wet = drops.findIndex(Boolean) * 3; buttons.forEach((b, i) => { b.ariaPressed = i === n; }); drops.forEach((d, i) => fall.children[i].style.setProperty('--n', d / 10));
  root.querySelector('h3').textContent = !drops.some(Boolean) ? 'Dry for the next hour' : drops[0] ? `Wait ${dry} minutes and it stops` : `You’ve got ${wet} dry minutes`; fall.hidden = root.querySelector('.when').hidden = !drops.some(Boolean);
};
buttons.forEach((b, i) => b.addEventListener('click', () => show(i))); show(0);
</script>
```

## Wind compass
Which way it's blowing, and who that suits.
> Build the wind display for a paragliding club.
- The arrow flies the way the wind goes, and the letters say where it's come from.
- The number is the speed, with the gusts beside it.
- The directions that suit this hill are marked on the ring.
- It says yes or no for flying, and why.
Avoid: an arrow that could mean either way, knots for people who drive, a spinning toy.
Done: nobody drives to the wrong side of the hill.
Also: wind direction, wind speed, gusts, wind rose dial
Stage: 480
```html
<style>
/*kit*/
/*range*/
.u-wind { text-align: center; } .u-wind svg { width: 260px; margin: 0 auto 12px; } .u-wind text { font: 750 18px var(--u-font); text-anchor: middle; dominant-baseline: central; } .u-wind .fast { font: 850 46px var(--u-font); letter-spacing: -.05em; } .u-wind .arrow { transition: rotate .2s; transform-origin: 130px 130px; }
.u-wind h3 { margin-bottom: 2px; } .u-wind p { min-height: 1.4em; }
</style>
<section class="u-box u-wind"><svg viewBox="0 0 260 260" role="img" aria-label="Wind compass"><circle cx="130" cy="130" r="126" fill="#fff" stroke="#17191c" stroke-width="3"/><path fill="#c8dc4b" stroke="#17191c" stroke-width="2" d="M130 130 41 219A126 126 0 0 1 13 83z"/><g class="arrow"><path fill="#f2542d" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="m130 224-26-46h15V36h22v142h15z"/></g><circle cx="130" cy="130" r="47" fill="#17191c"/><text class="fast" x="130" y="126" fill="#fff">14</text><text x="130" y="154" fill="#fff" style="font: 600 15px var(--u-font)">mph</text><text x="130" y="20">N</text><text x="240" y="130">E</text><text x="130" y="241">S</text><text x="20" y="130">W</text></svg><h3 role="status"></h3><p></p><div class="u-range"><input type="range" min="0" max="359" value="252" aria-label="Wind from, in degrees"></div></section>
<script>
const wind = document.querySelector('.u-wind'), turn = wind.querySelector('input'), names = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
const show = () => { const from = +turn.value, good = from > 224 && from < 293, name = names[Math.round(from / 45) % 8]; wind.querySelector('.arrow').style.rotate = `${from}deg`; wind.querySelector('h3').textContent = good ? 'Good to fly' : 'Not from this hill'; wind.querySelector('p').textContent = `From the ${name}, gusting to 21 mph`; turn.parentNode.style.setProperty('--at', from / 359); turn.setAttribute('aria-valuetext', `from the ${name}`); };
turn.addEventListener('input', show); show();
</script>
```

## UV index
How long before you burn.
> Build the sun warning for a lido's website.
- It gives minutes until you burn, for your own skin, not a number out of eleven.
- The day is drawn as a curve, with the hours to stay under cover filled in.
- You choose your skin from real tones, once.
- It says what to do: hat, shade, cream, and when to put more on.
Avoid: "UV 7: High", a sun with sunglasses, advice for one skin only.
Done: people come out of the water to put more cream on.
Also: sun protection, sunburn, ultraviolet
Stage: 480
```html
<style>
/*kit*/
.u-burn .u-big { margin: 4px 0 10px -.04em; } .u-burn .u-big small { font-size: .36em; letter-spacing: -.03em; }
.u-burn svg { height: 120px; overflow: visible; margin: 14px 0 4px; } .u-burn .hours { display: flex; justify-content: space-between; margin-bottom: 16px; }
.u-burn fieldset { display: flex; gap: 8px; } .u-burn legend { font-size: 1rem; font-weight: 650; letter-spacing: 0; margin-bottom: 8px; } .u-burn label { width: 46px; height: 46px; background: var(--k); border: 1px solid #17191c; border-radius: 6px; cursor: pointer; } .u-burn label:has(:checked) { box-shadow: 0 0 0 3px var(--u-tint), 0 0 0 6px #17191c; } .u-burn label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 7px; } .u-burn input { opacity: 0; }
</style>
<section class="u-box u-burn"><p>You’d burn at noon in</p><p class="u-big" role="status"></p><p>Put more cream on every two hours, and after you swim.</p><svg viewBox="0 0 320 120" preserveAspectRatio="none" aria-hidden="true"></svg><p class="hours"><span>06:00</span><span>Noon</span><span>20:00</span></p><fieldset><legend>Your skin, out of the sun</legend></fieldset></section>
<script>
const skins = [['Very pale', '#f6dcc6', 11], ['Pale', '#eac09a', 16], ['Olive', '#c99467', 25], ['Brown', '#8d5a38', 37], ['Dark brown', '#54331f', 55]], burn = document.querySelector('.u-burn'), strong = h => 8 * Math.exp(-((h - 13) ** 2) / 11);
burn.querySelector('fieldset').insertAdjacentHTML('beforeend', skins.map(([name, k], i) => `<label style="--k: ${k}"><input type="radio" name="skin" value="${i}" aria-label="${name}" ${i === 1 ? 'checked' : ''}></label>`).join(''));
const x = h => (h - 6) / 14 * 320, y = u => 118 - u * 13, line = (a, b) => { const p = []; for (let h = a; h <= b + .01; h += .25) p.push(`${x(h)} ${y(strong(h))}`); return p.join('L'); };
const show = () => { const [, , min] = skins[burn.querySelector(':checked').value], hide = Math.sqrt(11 * Math.log(8 / (min > 30 ? 6 : 3))); burn.querySelector('.u-big').innerHTML = `${min}<small> minutes</small>`; burn.querySelector('svg').innerHTML = `<path fill="#fff" d="M0 118L${line(6, 20)}V118z"/><path fill="#f2542d" d="M${x(13 - hide)} 118L${line(13 - hide, 13 + hide)}V118z"/><path fill="none" stroke="#17191c" stroke-width="3" vector-effect="non-scaling-stroke" d="M${line(6, 20)}"/>`; };
burn.addEventListener('change', show); show();
</script>
```

## Sun arc
Where the sun is, and how much of it is left.
> Build the daylight page of a photographer's app.
- The sun sits on its real path for the day, above and below the horizon.
- Drag it to any time and the sky changes with it.
- It names the good light: the hour after sunrise and the hour before sunset.
- What's left of the day is written in hours and minutes.
Avoid: two little icons with times next to them, a gradient sky, a clock face.
Done: the photographer is on the hill at 15:50, not 16:30.
Also: sunrise, sunset, golden hour, daylight
Stage: half 440
```html
<style>
/*kit*/
/*range*/
.u-sun { --w: 32rem; } .u-sun h3 { font-size: 2rem; } .u-sun svg { margin: 14px 0 0; border: 1px solid var(--u-ink); } .u-sun .sky { transition: fill .3s; }
.u-sun .ends { display: flex; justify-content: space-between; margin-top: 8px; }
</style>
<section class="u-box u-sun"><h3 role="status"></h3><svg viewBox="0 0 480 220" role="img" aria-label="The sun’s path across the sky"></svg><div class="u-range"><input type="range" min="0" max="1439" step="5" value="935" aria-label="Time"></div><p class="ends"><span>Up at 08:04</span><span>Down at 15:54</span></p></section>
<script>
const sun = document.querySelector('.u-sun'), slider = sun.querySelector('input'), rise = 484, set = 954, noon = (rise + set) / 2, high = Math.cos((set - rise) / 1440 * Math.PI), y = m => 140 - (Math.cos((m - noon) / 1440 * 2 * Math.PI) - high) * 170, two = n => String(n).padStart(2, '0'), long = m => `${Math.floor(m / 60) ? `${Math.floor(m / 60)}h ` : ''}${m % 60} min`;
const path = Array.from({ length: 97 }, (_, i) => `${i * 5} ${y(i * 15)}`).join('L');
const show = () => {
  const m = +slider.value, up = m > rise && m < set, gold = up && (m - rise < 60 || set - m < 60), sky = gold ? '#f8b62b' : up ? '#8ecbf5' : Math.min(Math.abs(m - rise), Math.abs(m - set)) < 45 ? '#2f55e0' : '#0a1540', ink = up ? '#17191c' : '#fff';
  sun.querySelector('h3').textContent = `${two(Math.floor(m / 60))}:${two(m % 60)}. ${gold ? 'The good light' : up ? `${long(set - m)} of daylight left` : m < rise ? `Sunrise in ${long(rise - m)}` : 'Dark'}`;
  sun.querySelector('svg').innerHTML = `<path class="sky" fill="${sky}" d="M0 0h480v220H0z"/><path fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" d="M${path}"/><circle cx="${m / 3}" cy="${y(m)}" r="22" fill="${gold ? '#f2542d' : up ? '#fff3c4' : '#8ecbf5'}" stroke="#17191c" stroke-width="3"/><path fill="${up ? '#16794a' : '#0c4329'}" stroke="#17191c" stroke-width="3" d="M-3 140q80-14 160 0t170 0 156 0v83H-3z"/>`;
  slider.parentNode.style.setProperty('--at', m / 1439); slider.setAttribute('aria-valuetext', `${two(Math.floor(m / 60))}:${two(m % 60)}`);
};
slider.addEventListener('input', show); show();
</script>
```

## Moon phase
Tonight's moon, the right way up.
> Build the moon page for a sea-swimming group.
- The moon is worked out from the date and drawn with its true lit edge.
- Tomorrow and the day after are one press away.
- It says when the next full moon is, in nights.
- A switch turns it over for people south of the equator, where it's the other way round.
Avoid: eight fixed pictures, astrology, "waxing gibbous" with nothing to explain it.
Done: they pick the night for the midnight swim.
Also: lunar calendar, full moon, moon calendar
Stage: 480
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-moon { padding: 24px; text-align: center; color: #fff; background: #0a1540; border-radius: var(--u-r-panel); } .u-moon svg { width: 200px; margin: 0 auto 16px; } .u-moon.over svg { rotate: 180deg; } .u-moon p { margin-top: 4px; min-height: 2.8em; } .u-moon .acts { display: flex; justify-content: center; gap: 8px; margin: 12px 0 16px; } .u-moon label { display: inline-flex; align-items: center; gap: 10px; }
</style>
<section class="u-box u-moon"><svg viewBox="0 0 200 200" aria-hidden="true"></svg><h3 role="status"></h3><p></p><div class="acts"><button type="button" class="u-btn" data-by="-1">Earlier</button><button type="button" class="u-btn" data-by="1">Later</button></div><label><input class="u-switch" type="checkbox" role="switch">Seen from the south</label></section>
<script>
const moon = document.querySelector('.u-moon'), month = 29.530588, tonight = new Date(); let by = 0;
const show = () => {
  const day = new Date(tonight.getTime() + by * 864e5), age = ((day - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 % month + month) % month, part = age / month, lit = (1 - Math.cos(part * 2 * Math.PI)) / 2, bend = 90 * Math.cos(part * 2 * Math.PI), right = part < .5, full = Math.round((month * 1.5 - age) % month);
  moon.querySelector('svg').innerHTML = `<circle cx="100" cy="100" r="92" fill="#2745bd"/><path fill="#fff3c4" d="M100 10a90 90 0 0 ${right ? 1 : 0} 0 180A${Math.abs(bend)} 90 0 0 ${bend > 0 === right ? 0 : 1} 100 10z"/><g fill="#17191c" opacity=".13"><circle cx="72" cy="66" r="17"/><circle cx="122" cy="88" r="24"/><circle cx="84" cy="132" r="13"/><circle cx="136" cy="142" r="9"/></g>`;
  moon.querySelector('h3').textContent = lit < .03 ? 'No moon' : lit > .97 ? 'Full moon' : part < .5 ? lit < .5 ? 'A thin moon, growing' : 'Over half, growing' : lit < .5 ? 'A thin moon, shrinking' : 'Over half, shrinking';
  moon.querySelector('p').textContent = `${by ? day.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) : 'Tonight'}. ${Math.round(lit * 100)}% lit${full ? `, and full in ${full} ${full > 1 ? 'nights' : 'night'}` : ''}.`;
};
moon.addEventListener('click', event => { const n = event.target.dataset.by; if (n) { by += +n; show(); } }); moon.querySelector('input').addEventListener('change', event => moon.classList.toggle('over', event.target.checked)); show();
</script>
```

## Tide curve
Is there a beach?
> Build the tide page for a village with a causeway.
- The answer is whether you can cross, and until when.
- The curve is water: it fills the box from the bottom.
- The height at which the road goes under is a line, with its name.
- Drag to see any time today.
Avoid: a table of highs and lows only, metres above something unexplained, an icon of a wave.
Done: no more cars left on the causeway.
Also: tide times, high tide, low tide, sea level
Stage: half 440
```html
<style>
/*kit*/
/*range*/
.u-tide { --w: 32rem; } .u-tide h3 { font-size: 2rem; } .u-tide .plot { position: relative; margin: 14px 0 0; } .u-tide svg { height: 190px; background: #fff; border: 1px solid var(--u-ink); } .u-tide .plot p { position: absolute; left: 47%; top: 70px; font-weight: 650; } .u-tide .ends { display: flex; justify-content: space-between; }
</style>
<section class="u-box u-tide"><h3 role="status"></h3><div class="plot"><svg viewBox="0 0 480 190" preserveAspectRatio="none" aria-hidden="true"></svg><p>The road</p></div><div class="u-range"><input type="range" min="0" max="1439" step="5" value="610" aria-label="Time"></div><p class="ends"><span>Midnight</span><span>Noon</span><span>Midnight</span></p></section>
<script>
const tide = document.querySelector('.u-tide'), slider = tide.querySelector('input'), high = m => 3 + 2.3 * Math.cos((m - 252) / 745 * 2 * Math.PI), road = 2.9, y = h => 186 - h * 32, time = m => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, line = Array.from({ length: 145 }, (_, i) => `${i * 480 / 144} ${y(high(i * 10))}`).join('L');
const show = () => {
  const m = +slider.value, dry = high(m) < road; let next = m; while ((high(next) < road) === dry && next < m + 900) next += 5;
  tide.querySelector('h3').textContent = `${time(m)}. ${dry ? 'You can cross until' : 'Under water until'} ${time(next)}`;
  tide.querySelector('svg').innerHTML = `<path fill="#8ecbf5" d="M0 190L${line}V190z"/><path fill="none" stroke="#2745bd" stroke-width="4" vector-effect="non-scaling-stroke" d="M${line}"/><path stroke="#17191c" stroke-width="2" stroke-dasharray="7 6" d="M0 ${y(road)}h480"/><path stroke="${dry ? '#16794a' : '#f2542d'}" stroke-width="5" vector-effect="non-scaling-stroke" d="M${m / 3} 0v190"/>`;
  slider.parentNode.style.setProperty('--at', m / 1439); slider.setAttribute('aria-valuetext', time(m));
};
slider.addEventListener('input', show); show();
</script>
```

## Pollen count
What's in the air, and whether it's yours.
> Build the pollen page for people with hay fever.
- You say which ones set you off, and the rest fade back.
- The amount is drawn as dots in the air, so more is more.
- It says when in the day it'll be worst.
- It starts with yesterday, because that's why your eyes itch now.
Avoid: "High" for everything, a map of the country, a face mask on a yellow face.
Done: the window gets shut before bed.
Also: hay fever, allergies, air quality
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-pollen svg { height: 150px; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); } .u-pollen h3 { margin: 14px 0 4px; } .u-pollen .pick { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; } .u-pollen .pick i { width: 14px; height: 14px; background: var(--k); border: 1px solid #17191c; border-radius: 50%; }
</style>
<section class="u-box u-pollen"><svg viewBox="0 0 350 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg><h3 role="status"></h3><p></p><div class="pick" role="group" aria-label="What sets you off"></div></section>
<script>
const kinds = [['Birch', 46, '#f8b62b', 'Worst until 11:00'], ['Grass', 9, '#16794a', 'Worst around teatime'], ['Mugwort', 2, '#f78fb3', 'Hardly any about'], ['Mould', 17, '#7b1832', 'Worst after the rain']], mine = new Set([0]), root = document.querySelector('.u-pollen'), pick = root.querySelector('.pick');
pick.innerHTML = kinds.map(([name, , k]) => `<button type="button" class="u-btn"><i style="--k: ${k}"></i>${name}</button>`).join('');
const show = () => {
  let seed = 11; const roll = () => (seed = seed * 16807 % 2147483647) / 2147483647, set = kinds.filter((_, i) => mine.has(i)), worst = set.toSorted((a, b) => b[1] - a[1])[0];
  root.querySelector('svg').innerHTML = kinds.map(([, n, k], i) => Array.from({ length: n }, () => { const [x, y, r] = [roll() * 350, roll() * 150, 3 + roll() * 4]; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}" opacity="${mine.has(i) ? 1 : .12}"/>`; }).join('')).join('');
  root.querySelector('h3').textContent = !worst ? 'Nothing to sneeze at' : worst[1] > 30 ? `A lot of ${worst[0].toLowerCase()} today` : worst[1] > 8 ? `Some ${worst[0].toLowerCase()} today` : 'A good day for you'; root.querySelector('p').textContent = worst ? worst[3] + '.' : 'Pick the ones that bother you.'; [...pick.children].forEach((b, i) => { b.ariaPressed = mine.has(i); });
};
pick.addEventListener('click', event => { const i = [...pick.children].indexOf(event.target.closest('button')); if (i < 0) return; mine.has(i) ? mine.delete(i) : mine.add(i); show(); }); show();
</script>
```

## Barometer
Rising or falling matters more than the number.
> Build the pressure dial for a fishing harbour's home page.
- One hand shows now, and a second, thinner one shows this time yesterday.
- The words round the edge are the old ones: stormy, rain, change, fair, very dry.
- The sentence is about the direction it's moving in.
- It works as a real dial, with the number for those who want it.
Avoid: a digital gauge with red and green zones, millibars alone, a shine on the glass.
Done: a skipper decides from across the room.
Also: air pressure, weather glass, dial
Stage: 480
```html
<style>
/*kit*/
/*range*/
.u-baro { text-align: center; } .u-baro svg { width: 270px; margin: 0 auto 12px; } .u-baro text { font: 700 17px var(--u-font); } .u-baro .hand { transform-origin: 135px 135px; transition: rotate .3s; } .u-baro .hour text { font-size: 15px; }
</style>
<section class="u-box u-baro"><svg viewBox="0 0 270 270" aria-hidden="true"><circle cx="135" cy="135" r="130" fill="#b9774a" stroke="#17191c" stroke-width="3"/><circle cx="135" cy="135" r="114" fill="#fff" stroke="#17191c" stroke-width="3"/><path id="round" fill="none" d="M52.2 217.8A117 117 0 1 1 217.8 217.8" transform="translate(135 135) scale(.72) translate(-135 -135)"/><g class="marks" stroke="#17191c" stroke-width="2"></g><g class="hour"></g><path class="hand" id="then" stroke="#54595f" stroke-width="4" stroke-linecap="round" d="M135 135V50"/><path class="hand" id="now" fill="#f2542d" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="m128 160 7-124 7 124z"/><circle cx="135" cy="135" r="9" fill="#17191c"/></svg><h3 role="status"></h3><p></p><div class="u-range"><input type="range" min="960" max="1050" value="994" aria-label="Pressure now, in millibars"></div></section>
<script>
const baro = document.querySelector('.u-baro'), slider = baro.querySelector('input'), before = 1012, turn = p => (p - 1005) / 45 * 135, at = (p, r) => { const a = (turn(p) - 90) * Math.PI / 180; return [135 + Math.cos(a) * r, 135 + Math.sin(a) * r]; };
baro.querySelector('.marks').innerHTML = Array.from({ length: 19 }, (_, i) => `<path d="M${at(960 + i * 5, 113)}L${at(960 + i * 5, i % 3 ? 106 : 99)}"/>`).join('');
baro.querySelector('.hour').innerHTML = [['Stormy', 968], ['Rain', 986], ['Change', 1005], ['Fair', 1024], ['Very dry', 1042]].map(([word, p]) => { const [x, y] = at(p, p === 1005 ? 84 : 72); return `<text x="${x}" y="${y + 5}" text-anchor="middle">${word}</text>`; }).join('');
baro.querySelector('#then').style.rotate = `${turn(before)}deg`;
const show = () => { const p = +slider.value, by = p - before; baro.querySelector('#now').style.rotate = `${turn(p)}deg`; baro.querySelector('h3').textContent = by < -12 ? 'Dropping fast. Stay in' : by < -3 ? 'On its way down' : by > 12 ? 'Rising fast. Windy, then fine' : by > 3 ? 'Getting better' : 'No change coming'; baro.querySelector('p').textContent = `${p} millibars, ${by ? `${Math.abs(by)} ${by > 0 ? 'up' : 'down'} on yesterday` : 'the same as yesterday'}`; slider.parentNode.style.setProperty('--at', (p - 960) / 90); };
slider.addEventListener('input', show); show();
</script>
```

## Snow depth
How deep it is, next to somebody your size.
> Build the snow report for a village school's closure page.
- The depth is drawn against a boot, a child and a gate, not on an axis.
- The number is in the snow, at the height it means.
- One line says what it means for today: open, late or shut.
- Moving the slider buries the boot.
Avoid: a snowflake icon, falling snow over the whole page, inches in one place and centimetres in another.
Done: parents know before they've found their gloves.
Also: snow report, snowfall
Stage: half 440
```html
<style>
/*kit*/
/*range*/
.u-snow { --w: 32rem; } .u-snow svg { margin: 14px 0 0; background: #2745bd; border: 1px solid var(--u-ink); } .u-snow .deep { transition: translate .3s; } .u-snow h3 { font-size: 2rem; }
</style>
<section class="u-box u-snow"><h3 role="status"></h3><svg viewBox="0 0 480 220" aria-hidden="true"><g stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#b9774a" d="M300 60h12v160h-12zM440 60h12v160h-12zM312 84h128v14H312zm0 40h128v14H312zm0 40h128v14H312z"/><path fill="#f2542d" d="M40 160h34v26l30 10q12 5 12 24H40z"/><path fill="#17191c" d="M38 212h80v8H38z"/><circle cx="205" cy="70" r="22" fill="#f2c9a5"/><path fill="#f8b62b" d="M180 66q0-28 25-28t25 28z"/><circle cx="205" cy="34" r="8" fill="#fff"/><path fill="#16794a" d="M174 170v-46q0-28 31-28t31 28v46z"/><path fill="#17191c" d="M184 170h18v50h-18zm24 0h18v50h-18z"/></g><g class="deep"><path fill="#fff" stroke="#17191c" stroke-width="3" d="M-4 220q50-10 100 0t120 0 110-2 160 2v230H-4z"/><text x="396" y="250" style="font: 850 30px var(--u-font); letter-spacing: -.04em"></text></g></svg><div class="u-range"><input type="range" min="0" max="60" value="12" aria-label="Depth in centimetres"></div></section>
<script>
const snow = document.querySelector('.u-snow'), deep = snow.querySelector('input');
const show = () => { const cm = +deep.value; snow.querySelector('.deep').style.translate = `0 ${-cm * 1.55 + 2}px`; snow.querySelector('text').textContent = cm > 13 ? `${cm} cm` : ''; snow.querySelector('h3').textContent = cm < 4 ? 'School’s open as usual' : cm < 18 ? `${cm} cm. We’ll open at ten` : cm < 35 ? `${cm} cm. School’s shut` : `${cm} cm. Shut, and stay off the hill road`; deep.parentNode.style.setProperty('--at', cm / 60); };
deep.addEventListener('input', show); show();
</script>
```

## Lightning distance
Count from the flash, press at the bang.
> Build the storm timer for a mountain hut's page.
- One large button: press at the flash, press again at the thunder.
- It turns seconds into miles for you, and says whether to go in.
- Earlier strikes stay on the rings, so you can see it coming closer.
- It works without signal, since that's where storms are.
Avoid: a map that needs signal, a formula, flashing the screen.
Done: people on the ridge turn round in time.
Also: thunderstorm, storm tracker, lightning
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-storm { text-align: center; } .u-storm svg { width: 260px; margin: 0 auto 10px; } .u-storm text { font: 650 15px var(--u-font); } .u-storm p { min-height: 2.8em; margin: 4px 0 12px; } .u-storm .u-btn { min-height: 60px; font-size: 1.25rem; --pad: 28px; }
</style>
<section class="u-box u-storm"><svg viewBox="0 0 260 200" aria-hidden="true"></svg><h3 role="status"></h3><p></p><button type="button" class="u-btn main"></button></section>
<script>
const storm = document.querySelector('.u-storm'), button = storm.querySelector('button'), strikes = [4.4, 3.1]; let from, timer;
const draw = () => { storm.querySelector('svg').innerHTML = [5, 3, 1].map((m, i) => `<path fill="${['#fff', '#ffd98a', '#f7a58e'][i]}" stroke="#17191c" stroke-width="2" d="M${130 - m * 25} 190a${m * 25} ${m * 25 * 1.35} 0 0 1 ${m * 50} 0z"/>`).join('') + [5, 3, 1].map(m => `<text x="${130 + m * 25 - 6}" y="184" text-anchor="end">${m}</text>`).join('') + strikes.map((m, i) => { const a = (i * 47 + 200) % 100 - 50, d = Math.min(m, 5.1) * 30, x = 130 + Math.sin(a * Math.PI / 180) * d * .8, y = 176 - Math.cos(a * Math.PI / 180) * d; return `<path fill="${i === strikes.length - 1 ? '#17191c' : '#54595f'}" opacity="${i === strikes.length - 1 ? 1 : .6}" d="M${x + 4} ${y - 18}l-13 20h9l-5 16 15-21h-9z"/>`; }).join('') + '<circle cx="130" cy="190" r="7" fill="#17191c"/>'; };
const show = () => { const m = strikes.at(-1), closer = strikes.length > 1 && m < strikes.at(-2); storm.querySelector('h3').textContent = `${m.toFixed(1)} miles away`; storm.querySelector('p').textContent = m < 6 ? `${closer ? 'Closer than the last one. ' : ''}Go inside, and wait half an hour after the last bang.` : 'Far enough for now. Keep counting.'; button.textContent = 'I saw a flash'; draw(); };
button.addEventListener('click', () => {
  if (from) { clearInterval(timer); strikes.push(Math.max(.1, (performance.now() - from) / 4700)); if (strikes.length > 6) strikes.shift(); from = 0; return show(); }
  from = performance.now(); button.textContent = 'Now the thunder'; storm.querySelector('p').textContent = 'Press again when you hear it.'; const count = () => { storm.querySelector('h3').textContent = `${Math.floor((performance.now() - from) / 1000)} seconds`; }; count(); timer = setInterval(count, 200);
});
show();
</script>
```

## Weather warning
What's coming, when, and what to do about it.
> Build the warning a county council shows on every page.
- It opens with what to do. The name of the storm can wait.
- The hours it covers are drawn on a strip, with now marked.
- How serious it is shows in a word and a shape as well as a colour.
- When it's over it goes away by itself.
Avoid: a triangle on everything, "Yellow warning" with no meaning, a banner that's still there on Thursday.
Done: bins and trampolines are tied down on Tuesday night.
Also: severe weather, storm alert, alert banner
Stage: half 440
```html
<style>
/*kit*/
/*btn*/
.u-warned { --w: 34rem; } .u-warned article { padding: 20px 22px 22px; color: #17191c; background: var(--k); border: 1px solid #17191c; border-radius: var(--u-r-panel); } .u-warned .lead { display: grid; grid-template-columns: 58px 1fr; gap: 16px; align-items: start; } .u-warned h3 { font-size: 2rem; } .u-warned .lead p { margin-top: 6px; }
.u-warned .strip { position: relative; height: 34px; margin: 20px 0 6px; background: #fff; border: 1px solid #17191c; } .u-warned .strip i { position: absolute; inset: 0 calc(100% - var(--b)) 0 var(--a); background: #17191c; } .u-warned .strip::after { content: ""; position: absolute; left: 18%; top: -7px; bottom: -7px; border-left: 4px solid #2745bd; } .u-warned .hours { display: flex; justify-content: space-between; } .u-warned .pick { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
</style>
<section class="u-box u-warned"><article role="status"></article><div class="pick" role="group" aria-label="Try each level"></div></section>
<script>
const levels = [['Take care', '#ffe08a', 'Bring the bins in tonight', 'Gusts to 50 mph along the coast. Bridges may shut to high vehicles.', 35, 70, '<circle cx="29" cy="29" r="26"/>'], ['Get ready', '#f8b62b', 'Move your car off Quay Street', 'The tide and the wind arrive together at about 03:00.', 45, 80, '<path d="M29 3l27 50H2z"/>'], ['Danger to life', '#f7917a', 'Stay indoors until morning', 'Gusts to 90 mph. Don’t go to look at the sea.', 40, 92, '<path d="M18 2h22l16 16v22L40 56H18L2 40V18z"/>']], root = document.querySelector('.u-warned'), pick = root.querySelector('.pick');
pick.innerHTML = levels.map(([name]) => `<button type="button" class="u-btn">${name}</button>`).join('');
const show = n => { const [name, k, todo, why, a, b, shape] = levels[n]; root.style.setProperty('--k', k); root.querySelector('article').innerHTML = `<div class="lead"><svg viewBox="0 0 58 58" fill="#17191c" aria-hidden="true">${shape}<path fill="${k}" d="M26 17h7l-1 17h-5zm-.5 21h8v7h-8z"/></svg><div><h3>${todo}</h3><p><b>${name}.</b> ${why}</p></div></div><div class="strip" role="img" aria-label="From tonight until tomorrow morning"><i style="--a: ${a}%; --b: ${b}%"></i></div><p class="hours"><span>Noon</span><span>Midnight</span><span>Noon</span></p>`; [...pick.children].forEach((el, i) => { el.ariaPressed = i === n; }); };
pick.addEventListener('click', event => { const i = [...pick.children].indexOf(event.target); if (i >= 0) show(i); }); show(1);
</script>
```

## Night sky
What you're looking at when you look up.
> Build the star map for a campsite's evening walk.
- It shows the sky from this field, facing the way you choose.
- Constellations are joined up only when you press one.
- Each one says how to find it from something you already know.
- It's dark, and the lines are dim red, so your eyes stay used to the night.
Avoid: a planet for a cursor, a thousand labelled stars, a white page at midnight.
Done: children find the Plough and work out the rest.
Also: star map, constellations, stargazing
Stage: half 460
```html
<style>
/*kit*/
.u-stars { --w: 32rem; padding: 18px; color: #fff; background: #0a1540; border-radius: var(--u-r-panel); } .u-stars svg { overflow: visible; } .u-stars .lines path { fill: none; stroke: #f7917a; stroke-width: 2; opacity: 0; transition: opacity .2s; } .u-stars .lines path.on { opacity: 1; }
.u-stars .pick { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 10px; } .u-stars button { min-height: 44px; padding: 0 14px; font: 600 1rem/1 var(--u-font); color: #fff; background: none; border: 1px solid #8ea6f5; border-radius: var(--u-r-control); cursor: pointer; } .u-stars button[aria-pressed="true"] { color: #0a1540; background: #fff3c4; } .u-stars p { min-height: 2.8em; }
</style>
<section class="u-box u-stars"><svg viewBox="0 0 460 210" aria-hidden="true"><g class="sky"></g><g class="lines"></g><path fill="#040a22" d="M0 210v-18q60-20 110-8t90-14 120 14 140-6v32z"/></svg><div class="pick" role="group" aria-label="Constellations"></div><p role="status"></p></section>
<script>
const shapes = [['The Plough', [[70, 90], [104, 76], [130, 80], [160, 88], [168, 118], [208, 116], [206, 82]], '0 1 2 3 4 5 6 3', 'Seven bright stars, like a saucepan. It’s up all year.'], ['Pole Star', [[262, 34], [208, 116], [206, 82]], '1 2 0', 'Follow the pan’s front edge upwards, five times its own length. That way is north.'], ['Cassiopeia', [[330, 60], [352, 86], [378, 70], [400, 96], [428, 78]], '0 1 2 3 4', 'A wobbly W, on the far side of the Pole Star from the Plough.']], root = document.querySelector('.u-stars'), pick = root.querySelector('.pick'); let seed = 5;
const roll = () => (seed = seed * 16807 % 2147483647) / 2147483647;
root.querySelector('.sky').innerHTML = Array.from({ length: 120 }, () => `<circle cx="${roll() * 460}" cy="${roll() * 190}" r="${.4 + roll() * 1}" fill="#cde9fc"/>`).join('') + shapes.flatMap(s => s[1]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#fff3c4"/>`).join('');
root.querySelector('.lines').innerHTML = shapes.map(([, stars, order]) => `<path d="M${order.split(' ').map(i => stars[i]).join('L')}"/>`).join(''); pick.innerHTML = shapes.map(([name]) => `<button type="button">${name}</button>`).join('');
const show = n => { [...pick.children].forEach((b, i) => { b.ariaPressed = i === n; }); root.querySelectorAll('.lines path').forEach((p, i) => p.classList.toggle('on', i === n || n === 1 && i === 0)); root.querySelector('p').textContent = shapes[n][3]; };
pick.addEventListener('click', event => { const i = [...pick.children].indexOf(event.target); if (i >= 0) show(i); }); show(0);
</script>
```

## Thermometer
A temperature you can read like a height.
> Build the thermometer for a greenhouse monitor.
- The glass fills to the reading, with marks you can count.
- The range the tomatoes like is painted on the wall behind it.
- Today's highest and lowest stay marked, like the pegs on a real one.
- Out of range says what to do: open a vent, or close up.
Avoid: a semicircle gauge, a colour that slides from blue to red, one decimal too many.
Done: someone who's never grown anything opens the right window.
Also: temperature gauge, temperature sensor, greenhouse
Stage: 480
```html
<style>
/*kit*/
/*range*/
.u-glass > div { display: grid; grid-template-columns: 130px 1fr; gap: 20px; align-items: center; } .u-glass svg { height: 330px; } .u-glass text { font: 600 15px var(--u-font); } .u-glass .red { transition: y .3s, height .3s; } .u-glass .u-big { margin-bottom: 14px; } .u-glass h3 { margin-bottom: 6px; }
</style>
<section class="u-box u-glass"><div><svg viewBox="0 0 130 330" aria-hidden="true"></svg><div role="status"><p class="u-big"></p><h3></h3><p></p></div></div><div class="u-range"><input type="range" min="0" max="45" value="33" aria-label="Temperature in the greenhouse"></div></section>
<script>
const glass = document.querySelector('.u-glass'), slider = glass.querySelector('input'), y = t => 268 - t * 5.4; let most = 34, least = 9;
const show = () => {
  const t = +slider.value; most = Math.max(most, t); least = Math.min(least, t);
  glass.querySelector('svg').innerHTML = `<rect x="38" y="${y(27)}" width="92" height="${y(18) - y(27)}" fill="#c8dc4b"/><text x="124" y="${y(22)}" text-anchor="end" fill="#17191c">Just right</text><rect x="18" y="8" width="22" height="280" rx="11" fill="#fff" stroke="#17191c" stroke-width="3"/><circle cx="29" cy="298" r="24" fill="#f2542d" stroke="#17191c" stroke-width="3"/><rect class="red" x="24" y="${y(t)}" width="10" height="${290 - y(t)}" fill="#f2542d"/>${[0, 10, 20, 30, 40].map(n => `<path stroke="currentColor" stroke-width="2" d="M40 ${y(n)}h10"/>${n === 20 ? '' : `<text x="54" y="${y(n) + 5}" fill="currentColor">${n}°</text>`}`).join('')}<path fill="#2745bd" d="m16 ${y(least)}-12-7v14z"/><path fill="#f2542d" stroke="#17191c" d="m16 ${y(most)}-12-7v14z"/>`;
  glass.querySelector('.u-big').textContent = `${t}°`; glass.querySelector('h3').textContent = t > 30 ? 'Open the roof vent' : t > 27 ? 'Getting warm' : t < 10 ? 'Close it all up' : t < 18 ? 'A bit cool' : 'Leave it alone'; glass.querySelector('h3 + p').textContent = `Between ${least}° and ${most}° since midnight`; slider.parentNode.style.setProperty('--at', t / 45);
};
slider.addEventListener('input', show); show();
</script>
```

## River level
Will it reach the house?
> Build the river gauge for a street that floods.
- The street is drawn in section, with the bank, the path and the doorstep.
- The water stands at its real height against them.
- An arrow says whether it's coming up or going down, and how fast.
- Each step up has one thing to do.
Avoid: a chart in metres above sea level, "Flood alert" as a badge, blue for everything.
Done: number 9 lifts their carpet two hours early.
Also: flood warning, flood gauge, water level
Stage: half 440
```html
<style>
/*kit*/
/*range*/
.u-river { --w: 32rem; } .u-river h3 { font-size: 2rem; } .u-river h3 + p { min-height: 1.4em; margin: 4px 0 14px; } .u-river svg { background: var(--u-ground); border: 1px solid var(--u-ink); } .u-river .water { transition: translate .3s; }
</style>
<section class="u-box u-river"><h3 role="status"></h3><p></p><svg viewBox="0 0 480 200" aria-hidden="true"><path class="water" fill="#2f55e0" d="M0 200q30-7 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0v200H0z"/><path fill="#16794a" stroke="#17191c" stroke-width="3" d="M-3 203v-12h110q30-2 44-34t44-32h60v-14h228v95z"/><path fill="#dfe1e4" stroke="#17191c" stroke-width="3" d="M196 125h60v8h-60z"/><g stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#f2542d" d="M330 40h130v72H330z"/><path fill="#7b1832" d="m320 42 75-36 75 36z"/><path fill="#f8b62b" d="M350 66h28v46h-28z"/><path fill="#fff" d="M404 62h34v26h-34z"/><path fill="#dfe1e4" d="M342 104h44v8h-44z"/></g></svg><div class="u-range"><input type="range" min="0" max="100" value="48" aria-label="River level"></div></section>
<script>
const river = document.querySelector('.u-river'), slider = river.querySelector('input'), stages = [[36, 'In its banks', 'Nothing to do.'], [66, 'Up to the grass', 'Rising a hand’s width an hour. Move the bikes.'], [84, 'Over the path', 'Go round by Mill Lane, and get the boards out.'], [101, 'At the doorstep', 'Turn off the electricity and go upstairs.']];
const show = () => { const n = +slider.value, [, what, todo] = stages.find(s => n < s[0]); river.querySelector('.water').style.translate = `0 ${-14 - n * .84}px`; river.querySelector('h3').textContent = what; river.querySelector('h3 + p').textContent = todo; slider.parentNode.style.setProperty('--at', n / 100); };
slider.addEventListener('input', show); show();
</script>
```

## What to wear
The forecast, as clothes.
> Build the morning screen for a nursery's cloakroom.
- The weather is shown as what goes on: coat, hat, wellies, or nothing much.
- The clothes are drawn on a child, so the children can read it too.
- It covers going home as well as arriving, since they're often different.
- Changing the weather changes the outfit.
Avoid: degrees, "Light rain showers", a cartoon sun with a face.
Done: a four-year-old fetches the right coat.
Also: outfit, clothing suggestion, dress for the weather
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-wear > div:first-child { display: grid; grid-template-columns: 150px 1fr; align-items: center; gap: 18px; margin-bottom: 16px; } .u-wear svg { height: 260px; } .u-wear li { padding: 5px 0; font-size: 1.375rem; line-height: 1.15; font-weight: 750; letter-spacing: -.03em; } .u-wear .pick { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-wear"><div><svg viewBox="0 0 150 260" aria-hidden="true"></svg><ul role="status"></ul></div><div class="pick" role="group" aria-label="Weather"><button type="button" class="u-btn">Wet</button><button type="button" class="u-btn">Cold</button><button type="button" class="u-btn">Hot</button></div></section>
<script>
const parts = { body: '<path fill="#8d5a38" d="M52 176h16v54H52zm30 0h16v54H82zM30 116h14v52H30zm76 0h14v52h-14z"/><circle cx="75" cy="64" r="30" fill="#8d5a38"/><path fill="#17191c" d="M44 62q0-36 31-36t31 36q-12-14-31-14T44 62z"/><circle cx="65" cy="66" r="3" fill="#17191c"/><circle cx="86" cy="66" r="3" fill="#17191c"/><path d="M66 78q9 7 19 0" fill="none"/>', top: '<path fill="#fff" d="M46 100h58l16 20-12 12v52H42v-52l-12-12z"/>', shorts: '<path fill="#2f55e0" d="M46 172h58v34H80v-16H70v16H46z"/>', trousers: '<path fill="#2f55e0" d="M46 172h58v58H80v-40H70v40H46z"/>', coat: '<path fill="#f8b62b" d="M44 98h62l24 74-16 6-6-20v44H42v-44l-6 20-16-6z"/><path d="M75 100v100"/>', hood: '<path fill="#f8b62b" d="M38 70q0-46 37-46t37 46q0 20-10 32H48q-10-12-10-32zm14 2q0 16 9 22h28q9-6 9-22t-23-18-23 18z" fill-rule="evenodd"/>', wellies: '<path fill="#f2542d" d="M48 206h22v46H38v-12l10-4zm32 0h22v30l10 4v12H80z"/>', shoes: '<path fill="#f2542d" d="M50 230h20v18H40v-8zm30 0h20l10 10v8H80z"/>', wool: '<path fill="#7b1832" d="M42 56q0-36 33-36t33 36z"/><circle cx="75" cy="16" r="9" fill="#fff"/><path fill="#7b1832" d="M46 92h58v16H46zm42 14h16v40H88z"/>', mitts: '<circle cx="28" cy="180" r="11" fill="#7b1832"/><circle cx="122" cy="180" r="11" fill="#7b1832"/>', brim: '<path fill="#f8b62b" d="M28 50q47-16 94 0l4 8H24zM50 46q0-26 25-26t25 26z"/>' };
const days = [[['top', 'trousers', 'body', 'coat', 'hood', 'wellies'], ['Raincoat, hood up', 'Wellies', 'Spare socks for home time']], [['body', 'top', 'trousers', 'coat', 'wool', 'mitts', 'shoes'], ['Coat', 'Hat and scarf', 'Mittens, both of them']], [['body', 'top', 'shorts', 'brim', 'shoes'], ['T-shirt and shorts', 'Sun hat', 'Coat in the bag for home time']]], root = document.querySelector('.u-wear'), buttons = [...root.querySelectorAll('button')];
const show = n => { const [art, list] = days[n]; root.querySelector('svg').innerHTML = `<g stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${['body', ...art.filter(a => a !== 'body')].map(a => parts[a]).join('')}</g>`; root.querySelector('ul').innerHTML = list.map(t => `<li>${t}</li>`).join(''); buttons.forEach((b, i) => { b.ariaPressed = i === n; }); };
buttons.forEach((b, i) => b.addEventListener('click', () => show(i))); show(0);
</script>
```

## In season
What's worth eating this month.
> Build the seasonal chart for a farm shop.
- The year is a ring, and each vegetable is an arc over the months it's good.
- This month is a slice across all of them, so you read one line.
- Turning the ring to another month changes the list.
- It names two things to do with what's in.
Avoid: a table of ticks, stock photographs, everything available all year.
Done: people buy leeks in January and wait for asparagus.
Also: seasonal calendar, seasonal food, year wheel
Stage: half 460
```html
<style>
/*kit*/
/*range*/
.u-season { --w: 33rem; } .u-season > div:first-child { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 26px; } .u-season svg { flex: 0 0 270px; width: 270px; margin: 0 auto; } .u-season [role=status] { flex: 1 1 11rem; } .u-season h3 { margin-bottom: 8px; font-size: 2rem; } .u-season li { padding: 3px 0; } .u-season li::before { content: ""; display: inline-block; width: 14px; height: 14px; margin-right: 8px; vertical-align: -1px; background: var(--k); border: 1px solid #17191c; border-radius: 3px; } .u-season text { fill: currentColor; font: 700 15px var(--u-font); text-anchor: middle; dominant-baseline: central; }
</style>
<section class="u-box u-season"><div><svg viewBox="0 0 270 270" aria-hidden="true"></svg><div role="status"><h3></h3><ul></ul></div></div><div class="u-range"><input type="range" min="0" max="11" value="0" aria-label="Month"></div></section>
<script>
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], crops = [['Leeks', 8, 15, '#16794a'], ['Asparagus', 3.6, 5.8, '#c8dc4b'], ['Strawberries', 5, 8, '#f2542d'], ['Sweetcorn', 7, 9.6, '#f8b62b'], ['Squash', 8.6, 14, '#b9774a'], ['Rhubarb', .5, 6, '#f78fb3']], root = document.querySelector('.u-season'), slider = root.querySelector('input');
const at = (m, r) => { const a = (m / 12 * 360 - 90) * Math.PI / 180; return `${135 + Math.cos(a) * r} ${135 + Math.sin(a) * r}`; }, good = ([, a, b], m) => [m, m + 12].some(n => n + .9 > a && n + .1 < b);
const show = () => {
  const m = +slider.value, now = crops.filter(c => good(c, m));
  root.querySelector('svg').innerHTML = `<path fill="#fff" stroke="#17191c" stroke-width="2" d="M135 135L${at(m, 118)}A118 118 0 0 1 ${at(m + 1, 118)}z"/>` + crops.map((c, i) => { const r = 106 - i * 13; return `<path fill="none" stroke="${c[3]}" stroke-width="11" opacity="${good(c, m) ? 1 : .4}" d="M${at(c[1], r)}A${r} ${r} 0 ${c[2] - c[1] > 6 ? 1 : 0} 1 ${at(c[2], r)}"/>`; }).join('') + months.map((name, i) => { const [x, y] = at(i + .5, 127).split(' '); return `<text x="${x}" y="${y}" ${i === m ? '' : 'opacity=".75"'}>${name[0]}</text>`; }).join('');
  root.querySelector('h3').textContent = months[m]; root.querySelector('ul').innerHTML = now.map(([name, , , k]) => `<li style="--k: ${k}">${name}</li>`).join('') || '<li style="--k: #fff">What’s in the freezer</li>'; slider.parentNode.style.setProperty('--at', m / 11); slider.setAttribute('aria-valuetext', months[m]);
};
slider.addEventListener('input', show); show();
</script>
```

## Avalanche rose
Which slopes to stay off, by the way they face and how high they are.
> Build the daily snow report for people skiing away from the pistes.
- Think of it as the mountain from above. The middle's the top, the edge is down in the trees.
- The line at the top says where not to go, before anybody's learned to read the picture.
- Press the slope you've got in mind and it says how bad it is, why, and what to do about it.
- Every colour has its number on it, using the scale you'd find on a mountain in Europe.
Avoid: one number for the whole mountain, colour on its own, "exercise caution".
Done: they choose the other valley.
Also: avalanche danger, snow report, backcountry, ski touring, aspect and elevation
Stage: half 640
```html
<style>
/*kit*/
.u-slab { --w: 34rem; } .u-slab p { margin-top: 6px; } .u-slab .pair { display: grid; grid-template-columns: minmax(0, 20rem) minmax(0, 1fr); gap: 20px 24px; align-items: center; margin-top: 14px; } .u-slab .rose { overflow: visible; } .u-slab .rose g { cursor: pointer; outline-color: transparent; } .u-slab .rose g path { stroke: #17191c; stroke-width: 2.5; stroke-linejoin: round; } .u-slab .rose text { font: 800 19px var(--u-font); text-anchor: middle; } .u-slab .rose .compass { font-size: 20px; fill: var(--u-ink); } .u-slab .rose .ring { fill: none; stroke: #17191c; stroke-width: 8; stroke-linejoin: round; pointer-events: none; } .u-slab .rose .ring.in { stroke: #fff; stroke-width: 3; } .u-slab .rose:focus-within .ring.in { stroke: #8ecbf5; stroke-width: 5; } .u-slab .hill { max-width: 9rem; } .u-slab .hill path { stroke: #17191c; stroke-width: 3; stroke-linejoin: round; } .u-slab b { display: block; margin: 10px 0 4px; font-size: 1.25rem; line-height: 1.15; font-weight: 850; letter-spacing: -.03em; } .u-slab .say { min-height: 10.5rem; } @media (max-width: 500px) { .u-slab .pair { grid-template-columns: minmax(0, 1fr); } .u-slab .hill { display: none; } .u-slab .say { min-height: 6rem; } }
</style>
<section class="u-box u-slab"><h3>Stay off slopes facing north and north&#8209;east, above the trees</h3><p>The middle is the top of the mountain. The edge is down in the trees.</p><div class="pair"><svg class="rose" viewBox="-210 -210 420 420" role="group" aria-label="Danger by slope. Left and right go round, up and down climb."></svg><div><svg class="hill" viewBox="0 0 150 96" aria-hidden="true"></svg><div class="say" role="status"></div></div></div></section>
<script>
const root = document.querySelector('.u-slab'), rose = root.querySelector('.rose'), hill = root.querySelector('.hill'), say = root.querySelector('.say'), ways = ['North', 'North-east', 'East', 'South-east', 'South', 'South-west', 'West', 'North-west'], heights = ['up high', 'at the tree line', 'in the trees'], fills = ['', '#8fc98b', '#f8d13c', '#f28a2d', '#d1391b', '#17191c'], words = ['', 'low', 'moderate', 'considerable', 'high', 'very high'];
const danger = [[4, 4, 3, 2, 2, 2, 3, 3], [3, 4, 3, 2, 1, 1, 2, 3], [2, 2, 2, 1, 1, 1, 1, 2]], why = { 4: ['Wind’s blown the new snow over the ridge, and it hasn’t stuck to what’s underneath.', 'Don’t go. Don’t stand below it either.'], 3: ['There’s a weak layer about 40 cm down.', 'One skier could set it off. Keep to slopes under 30 degrees.'], 2: ['Mostly settled, apart from the steep bits near the ridge.', 'Go one at a time, and watch each other.'], 1: ['Frozen hard overnight, and not much new snow.', 'Go early. It softens by noon.'] };
const spot = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)].map(n => n.toFixed(1)).join(' '), wedge = (h, w) => { const [i, o] = [[0, 70], [70, 128], [128, 180]][h], a = w * 45 - 22.5, b = a + 45; return `M${spot(o, a)}A${o} ${o} 0 0 1 ${spot(o, b)}L${spot(i, b)}${i ? `A${i} ${i} 0 0 0 ${spot(i, a)}` : ''}z`; };
rose.innerHTML = danger.map((row, h) => row.map((d, w) => { const [x, y] = spot([48, 100, 154][h], w * 45).split(' '); return `<g role="button" tabindex="-1" data-h="${h}" data-w="${w}" aria-label="${ways[w]}, ${heights[h]}: ${d}, ${words[d]}"><path d="${wedge(h, w)}" fill="${fills[d]}"/><text x="${x}" y="${+y + 7}" fill="${d > 3 ? '#fff' : '#17191c'}">${d}</text></g>`; }).join('')).join('') + ['N', 'E', 'S', 'W'].map((c, i) => { const [x, y] = spot(196, i * 90).split(' '); return `<text class="compass" x="${x}" y="${+y + 7}">${c}</text>`; }).join('') + '<path class="ring"/><path class="ring in"/>';
const slopes = [...rose.querySelectorAll('g')]; let h = 0, w = 1; const show = focus => { const d = danger[h][w]; for (const r of rose.querySelectorAll('.ring')) r.setAttribute('d', wedge(h, w)); slopes.forEach((g, i) => { const on = i === h * 8 + w; g.setAttribute('tabindex', on ? 0 : -1); g.ariaPressed = on; }); if (focus) slopes[h * 8 + w].focus({ preventScroll: true });
  say.innerHTML = `<b>${ways[w]}, ${heights[h]}</b>It’s a ${d}, which is ${words[d]}. ${why[d][0]} ${why[d][1]}`; hill.innerHTML = ['M75 6 103 36H47z', 'M47 36h56l25 28H22z', 'M22 64h106l20 28H2z'].map((p, i) => `<path d="${p}" fill="${i === h ? '#f8b62b' : i === 2 ? '#8fc98b' : '#fff'}"/>`).join(''); };
rose.addEventListener('click', event => { const g = event.target.closest('g'); if (g) { h = +g.dataset.h; w = +g.dataset.w; show(true); } }); rose.addEventListener('keydown', event => { const [dw, dh] = { ArrowRight: [1, 0], ArrowLeft: [7, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key] ?? []; if (dw === undefined) return; event.preventDefault(); w = (w + dw) % 8; h = Math.max(0, Math.min(2, h + dh)); show(true); }); show();
</script>
```
