---
title: Pictures
order: 41
group: Reading and media
intro: Tools for photos and film. The picture is always the biggest thing, and every control says what it does to it.
ink: ink
cover: focal-point 520
---

## Photo adjustments
Four things to turn, and one slider.
> Build the photo editor for an app that prints family albums.
- One slider does all four jobs. You pick the job, then slide.
- Each job shows how far you've moved it, so you can put it back.
- The words are ones people use: light, punch, colour, warmth.
- Holding the picture shows what it was like before.
Avoid: a panel of fourteen sliders, "exposure compensation", an auto button with a magic wand.
Done: people stop before the sky goes orange.
Also: brightness, contrast, saturation, image editor, tune photo
Stage: half 540
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-adjust { --w: 28rem; } .u-adjust img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border: 1px solid #17191c; border-radius: 6px; touch-action: none; cursor: pointer; -webkit-user-select: none; user-select: none; } .u-adjust nav { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 12px 0 4px; } .u-adjust nav button { --pad: 2px; flex-direction: column; gap: 1px; min-height: 58px; } .u-adjust nav small { font: 500 1rem/1 var(--u-font); }
</style>
<section class="u-box u-adjust"><img alt="Hills under a big sun" draggable="false"><nav aria-label="What to change"></nav><div class="u-range"><input type="range" min="-50" max="50"></div><p>Hold the picture to see how it was</p></section>
<script>
/*art-js*/
const jobs = { Light: 6, Punch: 18, Colour: -8, Warmth: 0 }, root = document.querySelector('.u-adjust'), img = root.querySelector('img'), nav = root.querySelector('nav'), slider = root.querySelector('input'); let on = 'Punch'; img.src = art(7, 900, 600);
nav.innerHTML = Object.keys(jobs).map(n => `<button type="button" class="u-btn" data-n="${n}">${n}<small></small></button>`).join('');
const show = () => { const { Light: l, Punch: p, Colour: c, Warmth: w } = jobs; img.style.filter = `brightness(${1 + l / 90}) contrast(${1 + p / 80}) saturate(${1 + c / 50}) sepia(${Math.max(0, w) / 110}) hue-rotate(${w < 0 ? w / 2.5 : -w / 6}deg)`; for (const b of nav.children) { const n = b.dataset.n; b.ariaPressed = n === on; b.lastChild.textContent = jobs[n] > 0 ? `+${jobs[n]}` : String(jobs[n]).replace('-', '−'); } slider.value = jobs[on]; slider.ariaLabel = on; slider.parentNode.style.setProperty('--at', (jobs[on] + 50) / 100); };
nav.addEventListener('click', event => { const n = event.target.closest('button')?.dataset.n; if (n) { on = n; show(); } }); slider.addEventListener('input', () => { jobs[on] = Math.abs(slider.value) < 3 ? 0 : +slider.value; show(); }); img.addEventListener('pointerdown', () => { img.style.filter = 'none'; }); for (const type of ['pointerup', 'pointerleave', 'pointercancel']) img.addEventListener(type, show); show();
</script>
```

## Filter strip
The same photo, six ways, before you pick.
> Build the filter picker for a community photo wall.
- Every filter is shown on your photo, not on somebody's hot-air balloon.
- They have names you'd remember, and one of them admits it's too much.
- The first one is always "as it was".
- You swipe along the strip, and the arrow keys work too.
Avoid: names like "Aurora", filters that need an account, a before and after wipe.
Done: most people pick "as it was", which is fine.
Also: photo filter, effects, presets, looks
Stage: half 520
```html
<style>
/*kit*/
.u-looks { --w: 28rem; } .u-looks > img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border: 1px solid #17191c; border-radius: 6px; } .u-looks .strip { display: flex; gap: 8px; margin-top: 10px; padding: 4px; overflow-x: auto; scroll-snap-type: x proximity; } .u-looks .strip label { position: relative; flex: 0 0 88px; scroll-snap-align: center; text-align: center; font-weight: 600; cursor: pointer; } .u-looks .strip img { display: block; width: 88px; height: 66px; margin-bottom: 4px; object-fit: cover; border: 1px solid #17191c; border-radius: 5px; } .u-looks .strip input { position: absolute; opacity: 0; } .u-looks .strip :checked + img { outline: 4px solid #f2542d; outline-offset: -1px; } .u-looks .strip :focus-visible + img { outline: 4px solid #2f55e0; }
</style>
<section class="u-box u-looks"><img alt="Hills with the sun going down"><div class="strip" role="radiogroup" aria-label="Filter"></div></section>
<script>
/*art-js*/
const looks = { 'As it was': 'none', Tuesday: 'saturate(.35) brightness(1.05)', Skegness: 'saturate(1.5) contrast(1.1) hue-rotate(-12deg)', 1974: 'sepia(.6) saturate(1.3) contrast(.9)', Newspaper: 'grayscale(1) contrast(1.35)', 'Too much': 'saturate(3) contrast(1.5) hue-rotate(28deg)' }, root = document.querySelector('.u-looks'), big = root.querySelector('img'), strip = root.querySelector('.strip'), src = art(13, 900, 600); big.src = src;
strip.innerHTML = Object.entries(looks).sort((a, b) => (b[0] === 'As it was') - (a[0] === 'As it was')).map(([name, f], i) => `<label><input type="radio" name="look" value="${name}" ${i ? '' : 'checked'}><img src="${src}" alt="" style="filter: ${f}">${name}</label>`).join('');
strip.addEventListener('change', event => { big.style.filter = looks[event.target.value]; event.target.closest('label').scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); });
</script>
```

## Focal point
Say what matters, and it's never cut off.
> Build the picture settings for a parish magazine's website.
- You drag one target onto the thing that matters.
- Three real shapes underneath show how it'll be cropped, as you drag.
- The shapes are named after where they're used, not their ratios.
- It's one picture and one point, not three crops to look after.
Avoid: percentages, a crop box for each size, "Smart crop" with nothing to check.
Done: nobody's head is cut off on the front page.
Also: object position, art direction, crop point, responsive image
Stage: half 560
```html
<style>
/*kit*/
.u-focal { --w: 28rem; } .u-focal .full { position: relative; touch-action: none; } .u-focal img { display: block; width: 100%; object-fit: cover; border: 1px solid #17191c; } .u-focal .full img { aspect-ratio: 16 / 9; } .u-focal .full button { position: absolute; left: calc(var(--x) * 100%); top: calc(var(--y) * 100%); width: 60px; height: 60px; margin: -30px; padding: 0; background: none; border: 4px solid #fff; border-radius: 50%; box-shadow: 0 0 0 3px #17191c, inset 0 0 0 3px #17191c; cursor: grab; } .u-focal .full button::before { content: ""; position: absolute; inset: 20px; background: #f2542d; border: 3px solid #17191c; border-radius: 50%; } .u-focal .full button:focus-visible { outline: 4px solid #2f55e0; outline-offset: 5px; } .u-focal .uses { display: grid; grid-template-columns: 2.4fr 1.1fr .7fr; gap: 10px; align-items: end; margin-top: 16px; } .u-focal .uses img { height: 116px; object-position: var(--at); margin-bottom: 5px; }
</style>
<section class="u-box u-focal"><div class="full"><img alt="A lighthouse keeper on a harbour wall"><button type="button" aria-label="The part that matters. Arrow keys move it"></button></div><div class="uses"><figure><img alt=""><figcaption>Front page</figcaption></figure><figure><img alt=""><figcaption>List</figcaption></figure><figure><img alt=""><figcaption>Phone</figcaption></figure></div></section>
<script>
/*drag-js*/
const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="1600" height="900" stroke="#17191c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path fill="#f8b62b" stroke="none" d="M0 0h800v450H0z"/><circle cx="170" cy="150" r="60" fill="#fffaf0"/><path fill="#2f55e0" d="M-5 270h810v190H-5z"/><path fill="none" stroke="#8ecbf5" d="M40 320q30-14 60 0t60 0M320 360q30-14 60 0t60 0M120 400q30-14 60 0t60 0"/><path fill="#8b9097" d="M480 330h330v130H440z"/><path fill="none" d="M500 372h300M470 414h330M600 330v42M700 330v42M560 372v42M660 372v42"/><path fill="#fff" d="m690 330 10-210h50l10 210z"/><path fill="#f2542d" d="m695 210 60 1 4 50-68-1zM698 120V88l27-26 27 26v32z"/><path fill="#16794a" d="M540 330v-74q0-34 34-34t34 34v74z"/><circle cx="574" cy="188" r="32" fill="#e3ad82"/><path fill="#fffaf0" d="M545 196q2 38 29 38t29-38q-14 12-29 12t-29-12z"/><path fill="#17191c" d="M536 172h76l-10-14q-6-24-28-24t-28 24z"/><path stroke-width="7" d="M563 186h.1M586 186h.1"/><path fill="none" d="M608 262q26 10 20 34h-26"/></svg>')}`;
const root = document.querySelector('.u-focal'), full = root.querySelector('.full'), grip = full.querySelector('button'); let x = .715, y = .42; for (const img of root.querySelectorAll('img')) img.src = picture;
const show = () => { x = Math.max(0, Math.min(1, x)); y = Math.max(0, Math.min(1, y)); full.style.setProperty('--x', x); full.style.setProperty('--y', y); for (const img of root.querySelectorAll('.uses img')) { const wide = img.clientWidth / img.clientHeight, whole = 16 / 9, part = (p, seen) => seen >= 1 ? .5 : Math.max(0, Math.min(1, (p - seen / 2) / (1 - seen))); img.style.setProperty('--at', `${part(x, Math.min(1, wide / whole)) * 100}% ${part(y, Math.min(1, whole / wide)) * 100}%`); } };
const put = event => { const b = full.getBoundingClientRect(); x = (event.clientX - b.x) / b.width; y = (event.clientY - b.y) / b.height; show(); }; drag(full, put, down => { put(down); }); grip.addEventListener('keydown', event => { const by = { ArrowLeft: [-.02, 0], ArrowRight: [.02, 0], ArrowUp: [0, -.03], ArrowDown: [0, .03] }[event.key]; if (by) { event.preventDefault(); x += by[0]; y += by[1]; show(); } }); new ResizeObserver(show).observe(full); addEventListener('load', show);
</script>
```

## Straighten
The sea is meant to be flat.
> Build the straightening tool for a phone's photo app.
- You turn the ruler under the picture and the picture turns with it.
- A grid shows while you're turning, and goes when you stop.
- It never leaves an empty corner. It zooms in just enough.
- "Level it" does it for you, and lands exactly on flat.
Avoid: a box to type degrees, black corners, a rotate handle outside the picture.
Done: every beach photo is finally level.
Also: rotate, level horizon, tilt, crop and rotate
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
.u-straighten { --w: 28rem; } .u-straighten .frame { position: relative; overflow: hidden; aspect-ratio: 3 / 2; border: 1px solid #17191c; border-radius: 6px; } .u-straighten .frame svg { height: 100%; transform: rotate(var(--deg)) scale(var(--zoom)); } .u-straighten .frame .grid { position: absolute; inset: 0; transform: none; opacity: 0; transition: opacity .2s; } .u-straighten .frame.on .grid { opacity: 1; } .u-straighten .ruler { position: relative; height: 56px; margin: 10px 0 4px; overflow: hidden; } .u-straighten .ruler svg { position: absolute; top: 0; left: 50%; width: 620px; margin-left: -310px; height: 40px; transform: translateX(var(--slide)); } .u-straighten .ruler::after { content: ""; position: absolute; left: 50%; top: 0; margin-left: -9px; border: 9px solid transparent; border-top: 14px solid #f2542d; } .u-straighten .ruler input { position: absolute; z-index: 1; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; } .u-straighten .ruler:has(:focus-visible) { outline: 3px solid #2f55e0; border-radius: 6px; } .u-straighten footer { display: flex; align-items: center; justify-content: space-between; }
</style>
<section class="u-box u-straighten"><div class="frame"><svg viewBox="0 0 450 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A sailing boat on a calm sea"><g transform="rotate(-5.5 225 150)"><path fill="#8ecbf5" d="M-90-90h630v270H-90z"/><circle cx="350" cy="70" r="30" fill="#f8b62b"/><path fill="#2f55e0" d="M-90 170h630v220H-90z"/><g stroke="#17191c" stroke-width="4" stroke-linejoin="round"><path fill="#fff" d="M150 60v106h76z"/><path fill="#f2542d" d="M140 82v84H92z"/><path fill="#7b1832" d="M80 178h160l-22 32H102z"/><path d="M146 48v130"/></g><path fill="none" stroke="#8ecbf5" stroke-width="4" stroke-linecap="round" d="M280 216q14-8 28 0t28 0M30 250q14-8 28 0t28 0M330 262q14-8 28 0t28 0"/></g></svg><svg class="grid" viewBox="0 0 6 4" preserveAspectRatio="none" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke" d="M1 0v4M2 0v4M3 0v4M4 0v4M5 0v4M0 1h6M0 2h6M0 3h6"/></svg></div><div class="ruler"><svg viewBox="0 0 620 40" aria-hidden="true"></svg><input type="range" min="-15" max="15" step="0.5" value="0" aria-label="Turn the picture"></div><footer><b role="status"></b><button type="button" class="u-btn">Level it</button></footer></section>
<script>
const root = document.querySelector('.u-straighten'), frame = root.querySelector('.frame'), slider = root.querySelector('input'); let wait;
root.querySelector('.ruler svg').innerHTML = Array.from({ length: 61 }, (_, i) => `<path stroke="#17191c" stroke-width="${i % 10 ? 1.5 : 3}" d="M${10 + i * 10} 16v${i % 10 ? 12 : 22}"/>`).join('');
const show = () => { const d = +slider.value, r = Math.abs(d) * Math.PI / 180; root.style.setProperty('--deg', `${d}deg`); root.style.setProperty('--zoom', Math.cos(r) + 1.5 * Math.sin(r)); root.style.setProperty('--slide', `${-d * 20}px`); const said = d ? `${Math.abs(d)}° to the ${d < 0 ? 'left' : 'right'}` : 'Not turned'; root.querySelector('[role="status"]').textContent = Math.abs(d - 5.5) < .3 ? `Level, at ${said}` : said; slider.setAttribute('aria-valuetext', said); };
slider.addEventListener('input', () => { frame.classList.add('on'); clearTimeout(wait); wait = setTimeout(() => frame.classList.remove('on'), 700); show(); }); root.querySelector('button').addEventListener('click', () => { slider.value = 5.5; show(); }); show();
</script>
```

## Document scan
Four corners, then it's flat.
> Build the receipt scanner for an expenses app.
- It finds the paper, and you nudge any corner that's off.
- Flattening it really flattens it: a slanted photo comes out square.
- The line round the edge is thick, so you can see it on a white table.
- You can go back to the photo and have another go.
Avoid: a green laser line, asking for perfect light, a list of file types.
Done: the accountant can read it.
Also: scanner, perspective crop, receipt capture, keystone
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-scan { --w: 26rem; } .u-scan .view { position: relative; overflow: hidden; aspect-ratio: 1; margin-bottom: 12px; background: #a5683e; border: 1px solid #17191c; border-radius: 6px; touch-action: none; } .u-scan .view > svg { position: absolute; inset: 0; } .u-scan .photo { transform-origin: 0 0; transition: transform .5s; } .u-scan .edge button, .u-scan .edge { transition: opacity .2s; } .u-scan .edge button { position: absolute; width: 44px; height: 44px; margin: -22px; padding: 0; background: #f2542dcc; border: 4px solid #17191c; border-radius: 50%; cursor: grab; } .u-scan .edge button:focus-visible { outline: 4px solid #2f55e0; } .u-scan .flat .edge { opacity: 0; pointer-events: none; } .u-scan footer { display: flex; align-items: center; gap: 14px; } .u-scan footer .u-btn { flex: none; }
</style>
<section class="u-box u-scan"><div class="view"><svg class="photo" viewBox="0 0 400 400" role="img" aria-label="A receipt on a table, photographed at an angle"></svg><div class="edge"><svg viewBox="0 0 400 400" aria-hidden="true" style="position: absolute; inset: 0"><path fill="#8ecbf555" stroke="#17191c" stroke-width="5" stroke-linejoin="round"/></svg></div></div><footer><button type="button" class="u-btn main">Flatten it</button><p role="status">Drag a corner if it’s missed one</p></footer></section>
<script>
/*drag-js*/
const paper = [[92, 74], [296, 40], [352, 336], [66, 352]], root = document.querySelector('.u-scan'), view = root.querySelector('.view'), photo = root.querySelector('.photo'), edge = root.querySelector('.edge'), button = root.querySelector('footer button'); let q = paper.map(p => [...p]); q[2] = [330, 312];
// The sum that maps one four-sided shape onto another.
const adj = m => [m[4] * m[8] - m[5] * m[7], m[2] * m[7] - m[1] * m[8], m[1] * m[5] - m[2] * m[4], m[5] * m[6] - m[3] * m[8], m[0] * m[8] - m[2] * m[6], m[2] * m[3] - m[0] * m[5], m[3] * m[7] - m[4] * m[6], m[1] * m[6] - m[0] * m[7], m[0] * m[4] - m[1] * m[3]], mul = (a, b) => a.map((_, i) => [0, 1, 2].reduce((sum, k) => sum + a[3 * (i / 3 | 0) + k] * b[3 * k + i % 3], 0));
const basis = p => { const m = [p[0][0], p[1][0], p[2][0], p[0][1], p[1][1], p[2][1], 1, 1, 1], a = adj(m), v = [0, 1, 2].map(i => a[3 * i] * p[3][0] + a[3 * i + 1] * p[3][1] + a[3 * i + 2]); return mul(m, [v[0], 0, 0, 0, v[1], 0, 0, 0, v[2]]); }, map = (from, to) => mul(basis(to), adj(basis(from))).map((n, _, all) => n / all[8]), css = t => `matrix3d(${t[0]},${t[3]},0,${t[6]},${t[1]},${t[4]},0,${t[7]},0,0,1,0,${t[2]},${t[5]},0,1)`;
const tilt = map([[0, 0], [200, 0], [200, 280], [0, 280]], paper), at = (x, y) => { const w = tilt[6] * x + tilt[7] * y + 1; return `${((tilt[0] * x + tilt[1] * y + tilt[2]) / w).toFixed(1)} ${((tilt[3] * x + tilt[4] * y + tilt[5]) / w).toFixed(1)}`; }, line = (x1, y1, x2, k = 6) => `<path stroke="#17191c" stroke-width="${k}" d="M${at(x1, y1)}L${at(x2, y1)}"/>`;
photo.innerHTML = `<path fill="#a5683e" d="M0 0h400v400H0z"/><path stroke="#7a4a28" stroke-width="4" d="M0 96h400M0 210h400M0 322h400"/><circle cx="366" cy="60" r="46" fill="#fffaf0" stroke="#17191c" stroke-width="4"/><circle cx="366" cy="60" r="33" fill="#5b3420"/><path fill="#fffaf0" stroke="#17191c" stroke-width="3" d="M${paper.map(p => p.join(' ')).join('L')}z"/>${line(50, 34, 150, 14)}${line(70, 58, 130)}${[92, 116, 140, 164].map(y => line(20, y, 110) + line(150, y, 180)).join('')}${line(20, 190, 180, 2)}${line(20, 216, 90, 13)}${line(130, 216, 180, 13)}${line(46, 252, 154)}`;
edge.insertAdjacentHTML('beforeend', ['Top left', 'Top right', 'Bottom right', 'Bottom left'].map(n => `<button type="button" aria-label="${n} corner"></button>`).join('')); const grips = [...edge.querySelectorAll('button')];
const show = () => { edge.querySelector('path').setAttribute('d', `M${q.map(p => p.join(' ')).join('L')}z`); grips.forEach((g, i) => { g.style.left = `${q[i][0] / 4}%`; g.style.top = `${q[i][1] / 4}%`; }); const flat = view.classList.contains('flat'), k = view.clientWidth / 400; photo.style.transform = flat ? css(map(q.map(p => p.map(n => n * k)), [[66, 6], [334, 6], [334, 394], [66, 394]].map(p => p.map(n => n * k)))) : 'none'; for (const g of grips) g.tabIndex = flat ? -1 : 0; };
grips.forEach((g, i) => { const move = (x, y) => { q[i] = [Math.max(8, Math.min(392, x)), Math.max(8, Math.min(392, y))]; show(); }; drag(g, event => { const b = view.getBoundingClientRect(); move((event.clientX - b.x) / b.width * 400, (event.clientY - b.y) / b.height * 400); }); g.addEventListener('keydown', event => { const by = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[event.key]; if (by) { event.preventDefault(); move(q[i][0] + by[0], q[i][1] + by[1]); } }); });
button.addEventListener('click', () => { const flat = view.classList.toggle('flat'); button.textContent = flat ? 'Back to the photo' : 'Flatten it'; root.querySelector('[role="status"]').textContent = flat ? 'If it’s slanted, a corner’s out' : 'Drag a corner if it’s missed one'; show(); }); new ResizeObserver(show).observe(view);
</script>
```

## Contact sheet
Ring the good ones, cross out the rest.
> Build the photo chooser for a wedding photographer.
- It looks like a sheet of film, with the frame numbers on.
- One press rings a frame. Another crosses it out. Another leaves it alone.
- The arrow keys move, K keeps and X crosses out, so four hundred go quickly.
- It counts what's left, because that's what you want to know.
Avoid: stars out of five, a tick in the corner, asking which of two.
Done: four hundred photos become sixty before the coffee's cold.
Also: photo culling, film strip, proof sheet, select and reject
Stage: wide 500
```html
<style>
/*kit*/
.u-contact-sheet { --w: 54rem; } .u-contact-sheet .rows { display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px 0; margin-top: 14px; background: #17191c; } .u-contact-sheet button { position: relative; padding: 24px 4px; background: #17191c; border: 0; cursor: pointer; } .u-contact-sheet button::before, .u-contact-sheet button::after { content: ""; position: absolute; left: 3px; right: 3px; height: 8px; border: solid #fffaf0; border-width: 0 7px; box-shadow: inset 6px 0 #17191c, inset -6px 0 #17191c, inset 13px 0 #fffaf0, inset -13px 0 #fffaf0; } .u-contact-sheet button::before { top: 6px; } .u-contact-sheet button::after { bottom: 6px; } .u-contact-sheet img { display: block; width: 100%; aspect-ratio: 4 / 3; } .u-contact-sheet button svg { position: absolute; inset: 14px -4px; width: calc(100% + 8px); height: calc(100% - 28px); overflow: visible; pointer-events: none; } .u-contact-sheet button b { position: absolute; left: 50%; bottom: 1px; z-index: 1; translate: -50%; padding: 0 4px; font: 700 .9375rem/18px var(--u-font); color: #f8b62b; background: #17191c; } .u-contact-sheet .no img { opacity: .4; } .u-contact-sheet button:focus-visible { z-index: 2; outline: 4px solid #2f55e0; outline-offset: -2px; }
@media (max-width: 40rem) { .u-contact-sheet .rows { grid-template-columns: repeat(3, 1fr); } }
</style>
<section class="u-box u-contact-sheet"><h3 role="status"></h3><div class="rows"></div></section>
<script>
/*art-js*/
const marks = Array.from({ length: 12 }, (_, i) => ({ 1: 1, 3: 2, 6: 1 })[i] ?? 0), film = document.querySelector('.u-contact-sheet'), rows = film.querySelector('.rows'), words = ['not looked at', 'kept', 'crossed out'], ink = 'fill="none" stroke="#f2542d" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"';
rows.innerHTML = marks.map((_, i) => `<button type="button"><img src="${art(i + 3, 240, 180)}" alt=""><b>${i + 14}</b></button>`).join('');
const show = () => { [...rows.children].forEach((b, i) => { b.className = marks[i] === 2 ? 'no' : ''; b.ariaLabel = `Frame ${i + 14}, ${words[marks[i]]}`; b.querySelector('svg')?.remove(); if (marks[i]) b.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true"><path ${ink} d="${marks[i] === 1 ? 'M30 8C70-2 98 14 96 42 94 72 66 80 40 76 8 72 0 52 4 34 8 16 26 6 50 6' : 'M12 10 88 72M86 8 14 74'}"/></svg>`); }); const n = k => marks.filter(m => m === k).length; film.querySelector('h3').textContent = `${n(1)} kept, ${n(2)} crossed out, ${n(0)} to go`; };
rows.addEventListener('click', event => { const i = [...rows.children].indexOf(event.target.closest('button')); if (i >= 0) { marks[i] = (marks[i] + 1) % 3; show(); } }); rows.addEventListener('keydown', event => { const i = [...rows.children].indexOf(event.target), across = getComputedStyle(rows).gridTemplateColumns.split(' ').length, by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: across, ArrowUp: -across }[event.key], mark = { k: 1, x: 2 }[event.key.toLowerCase()]; if (mark) { marks[i] = mark; show(); rows.children[i + 1]?.focus(); } if (by && rows.children[i + by]) { event.preventDefault(); rows.children[i + by].focus(); } }); show();
</script>
```

## Tag people
Who's that at the back?
> Build the who's-who for a village history site's old photos.
- The faces it can't name have a question mark, and that's what you press.
- It suggests people who might be there, and you can say "no idea".
- Names sit under the faces, not over them.
- Nobody is tagged without somebody saying so.
Avoid: naming people for you, a search of everyone you know, coloured boxes on every face.
Done: somebody's aunt rings up with the last one.
Also: face tagging, photo tags, people in this photo, name faces
Stage: half 480
```html
<style>
/*kit*/
/*btn*/
.u-who { --w: 28rem; } .u-who .group { display: grid; grid-template-columns: repeat(4, 1fr); background: #cfd4da; border: 2px solid #17191c; border-radius: 6px 6px 0 0; overflow: hidden; } .u-who .group div { position: relative; } .u-who .group img { display: block; width: 100%; filter: grayscale(1) sepia(.35); } .u-who .group button { position: absolute; left: 24%; top: 18%; width: 52%; height: 56%; padding: 0; font: 850 1.75rem/1 var(--u-font); color: #17191c; background: #f8b62be6; border: 3px solid #17191c; border-radius: 8px; cursor: pointer; } .u-who .group .on { background: #fff; } .u-who .names { display: grid; grid-template-columns: repeat(4, 1fr); padding: 8px 0 10px; font-weight: 650; line-height: 1.15; text-align: center; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-top: 0; border-radius: 0 0 6px 6px; } .u-who h3 { margin: 16px 0 10px; } .u-who footer { display: flex; flex-wrap: wrap; gap: 8px; min-height: 96px; align-content: start; }
</style>
<section class="u-box u-who"><div class="group"></div><div class="names"></div><h3 role="status"></h3><footer></footer></section>
<script>
/*face-js*/
const people = ['Edie Marsh', '', 'Tom Raine', ''], ideas = [[], ['Nora Pugh', 'Nora’s sister', 'No idea'], [], ['The milkman', 'Harold Tull', 'No idea']], root = document.querySelector('.u-who'); let on = 1;
const show = () => { root.querySelector('.group').innerHTML = people.map((n, i) => `<div><img src="${face([2, 9, 21, 14][i])}" alt="${n || 'Someone nobody has named'}">${n ? '' : `<button type="button" class="${i === on ? 'on' : ''}" data-i="${i}" aria-label="Who’s this?">?</button>`}</div>`).join(''); root.querySelector('.names').innerHTML = people.map(n => `<span>${n || '?'}</span>`).join(''); const left = people.filter(n => !n).length; root.querySelector('h3').textContent = on < 0 ? left ? `${left} still to name` : 'That’s everyone' : `Who’s the ${on + 1 === 4 ? 'one on the right' : 'second from the left'}?`; root.querySelector('footer').innerHTML = on < 0 ? '' : ideas[on].map(n => `<button type="button" class="u-btn">${n}</button>`).join(''); };
root.addEventListener('click', event => { const { i } = event.target.dataset; if (i) { on = +i; show(); root.querySelector('footer button').focus(); } else if (event.target.matches('footer button')) { if (event.target.textContent !== 'No idea') people[on] = event.target.textContent; on = people.findIndex((n, k) => !n && k !== on); show(); } }); show();
</script>
```

## Alt text editor
Describe it to someone on the phone.
> Build the picture description box for a newspaper's editing system.
- The picture's right there while you write.
- It gives one piece of advice at a time, about what you've actually typed.
- "It's only decoration" is a real answer, and turns the box off.
- It says how it'll sound, and reads it to you.
Avoid: a score, a character limit shouting in red, a button that writes it for you.
Done: descriptions stop beginning with "image of".
Also: alt text, image description, accessibility, caption
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
/*tick*/
.u-alt { --w: 28rem; } .u-alt img { display: block; width: 100%; height: 190px; object-fit: cover; border: 1px solid #17191c; border-radius: 6px; } .u-alt .u-field { width: 100%; margin-top: 14px; } .u-alt textarea { height: 5.2rem; padding-top: 10px; resize: none; } .u-alt textarea:disabled { color: var(--u-muted); background: var(--u-panel); } .u-alt .tip { min-height: 3em; margin: 8px 0; font-weight: 650; } .u-alt footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; } .u-alt footer .u-btn { flex: none; } .u-alt footer label { display: flex; align-items: center; gap: 10px; min-height: 44px; }
</style>
<section class="u-box u-alt"><img alt="The photo you’re describing"><label class="u-field"><span class="u-label">Describe it to someone on the phone</span><textarea class="u-input" maxlength="300">Image of mountains</textarea></label><p class="tip" role="status"></p><footer><label><input type="checkbox" class="u-tick"> It’s only decoration</label><button type="button" class="u-btn">Read it out</button></footer></section>
<script>
/*art-js*/
const root = document.querySelector('.u-alt'), box = root.querySelector('textarea'), skip = root.querySelector('input'), said = root.querySelector('.tip'), read = root.querySelector('button'); root.querySelector('img').src = art(4, 900, 400);
const show = () => { const text = box.value.trim(), words = text.split(/\s+/).filter(Boolean).length; box.disabled = skip.checked; read.disabled = skip.checked || !words; said.textContent = skip.checked ? 'It’ll be passed over in silence. That’s right for a squiggle, wrong for a photo.' : !words ? 'What would they miss if they couldn’t see it?' : /^(an? )?(image|photo|picture|graphic) (of|showing)/i.test(text) ? 'They already know it’s a picture. Start with what’s in it.' : /\.(jpe?g|png|webp)$/i.test(text) ? 'That’s the file’s name.' : words < 4 ? 'Go on. Which ones, where, doing what?' : text.length > 160 ? 'That’s a lot to listen to. Could some of it go in the caption?' : 'That’ll do nicely.'; };
box.addEventListener('input', show); skip.addEventListener('change', show); read.addEventListener('click', () => { speechSynthesis.cancel(); const say = new SpeechSynthesisUtterance(`${box.value}, image`); say.lang = 'en-GB'; speechSynthesis.speak(say); }); show();
</script>
```

## Photo details
Where, when, and what with.
> Build the information panel for a phone's photo library.
- The first line is a sentence: where, what day, what the weather was like.
- The camera settings come second, with what each one did.
- It says who can see the place, and you can take it off.
- Everything's read from the photo. Nothing's guessed.
Avoid: a table of thirty fields, "EXIF", a map that loads before you've asked.
Done: people take the place off before they sell the sofa.
Also: EXIF, metadata, camera settings, file info, location
Stage: 580
```html
<style>
/*kit*/
/*switch*/
.u-info img { display: block; width: 100%; height: 170px; object-fit: cover; border: 1px solid #17191c; border-radius: 6px; } .u-info h3 { margin: 14px 0 12px; } .u-info dl { display: grid; grid-template-columns: 1fr 1fr 1fr; border-block: 2px solid; } .u-info dl div { padding: 8px 0 10px 10px; border-left: 1px solid var(--u-line); } .u-info dl div:first-child { padding-left: 0; border: 0; } .u-info dt { font-size: 1.375rem; font-weight: 850; letter-spacing: -.05em; } .u-info dd { line-height: 1.2; } .u-info label { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 14px; font-weight: 700; } .u-info p { min-height: 2.8em; margin-top: 4px; }
</style>
<section class="u-box u-info"><img alt="A wet harbour under a low sun"><h3></h3><dl><div><dt>f/1.8</dt><dd>soft at the back</dd></div><div><dt>1/60</dt><dd>a steady hand</dd></div><div><dt>800</dt><dd>it was getting dark</dd></div></dl><label>Send the place with it<input type="checkbox" role="switch" class="u-switch" checked></label><p role="status"></p></section>
<script>
/*art-js*/
const root = document.querySelector('.u-info'), place = root.querySelector('input'); root.querySelector('img').src = art(2, 700, 400);
const show = () => { root.querySelector('h3').textContent = `${place.checked ? 'Whitby, a' : 'A'} wet Tuesday in March, ten to six`; root.querySelector('p').textContent = place.checked ? 'Anyone you send it to can see which street you were on.' : 'They’ll see the photo and the date. Not where.'; }; place.addEventListener('change', show); show();
</script>
```

## Palette from photo
The colours that are really in it.
> Build the colour finder for a site that sells wool.
- It reads the photo and picks the five colours there's most of.
- Each one is as wide as its share of the picture.
- Pressing one copies its code.
- Colours that are nearly the same count as one.
Avoid: names like "Dusty Rose", a colour wheel, sending the photo anywhere.
Done: someone knits their holiday.
Also: colour extraction, dominant colours, eyedropper, colour scheme
Stage: half 500
```html
<style>
/*kit*/
.u-palette { --w: 28rem; } .u-palette > img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border: 1px solid #17191c; border-radius: 6px 6px 0 0; } .u-palette .five { display: flex; height: 92px; border: 1px solid #17191c; border-top: 0; border-radius: 0 0 6px 6px; overflow: hidden; } .u-palette .five button { flex: var(--share) 1 0; min-width: 44px; padding: 8px 6px; font: 700 1rem/1 var(--u-font); text-align: left; writing-mode: vertical-rl; color: var(--on); background: var(--k); border: 0; cursor: pointer; } .u-palette .five button:focus-visible { outline: 3px solid var(--on); outline-offset: -7px; } .u-palette p { min-height: 1.4em; margin: 10px 0; } .u-palette nav { display: flex; gap: 8px; } .u-palette nav button { padding: 0; width: 72px; height: 54px; background: none; border: 1px solid #17191c; border-radius: 5px; overflow: hidden; cursor: pointer; } .u-palette nav img { display: block; width: 100%; height: 100%; object-fit: cover; } .u-palette nav [aria-pressed="true"] { outline: 4px solid #f2542d; }
</style>
<section class="u-box u-palette"><img alt="The photo being read"><div class="five" role="group" aria-label="Colours in it"></div><p role="status">Press a colour to copy it</p><nav aria-label="Photo"></nav></section>
<script>
/*art-js*/
const photos = [3, 12, 14], root = document.querySelector('.u-palette'), big = root.querySelector('img'), five = root.querySelector('.five'), nav = root.querySelector('nav'), pen = Object.assign(document.createElement('canvas'), { width: 64, height: 48 }).getContext('2d', { willReadFrequently: true });
nav.innerHTML = photos.map((n, i) => `<button type="button" aria-label="Photo ${i + 1}"><img src="${art(n, 144, 108)}" alt=""></button>`).join('');
const read = () => { pen.drawImage(big, 0, 0, 64, 48); const { data } = pen.getImageData(0, 0, 64, 48), found = new Map(); for (let i = 0; i < data.length; i += 4) { const k = [data[i], data[i + 1], data[i + 2]], near = [...found.keys()].find(f => Math.hypot(f[0] - k[0], f[1] - k[1], f[2] - k[2]) < 34); found.set(near ?? k, (found.get(near) ?? 0) + 1); } const top5 = [...found].sort((a, b) => b[1] - a[1]).slice(0, 5); five.innerHTML = top5.map(([k, n]) => { const hex = `#${k.map(c => c.toString(16).padStart(2, '0')).join('')}`, light = k[0] * .3 + k[1] * .59 + k[2] * .11 > 130; return `<button type="button" style="--k: ${hex}; --on: ${light ? '#17191c' : '#fff'}; --share: ${n}">${hex}</button>`; }).join(''); };
const pick = i => { big.src = art(photos[i], 900, 506); [...nav.children].forEach((b, n) => { b.ariaPressed = n === i; }); }; big.addEventListener('load', read); nav.addEventListener('click', event => { const i = [...nav.children].indexOf(event.target.closest('button')); if (i >= 0) pick(i); });
five.addEventListener('click', async event => { const k = event.target.textContent; if (!k.startsWith('#') || k.length > 7) return; let done = true; try { await navigator.clipboard.writeText(k); } catch { done = false; } root.querySelector('p').textContent = done ? `Copied ${k}` : `It’s ${k}`; }); pick(0);
</script>
```

## Exposure triangle
Change one thing and something else has to give.
> Build the camera lesson for a photography evening class.
- The picture changes as you turn each setting, so you see what it costs.
- A wide hole blurs the trees. A slow shutter smears the bike. More light gives you grain.
- The camera works out the third setting so the photo's never just wrong.
- What you've got is described like a photo, not like a camera.
Avoid: a triangle, a quiz, numbers with no picture.
Done: they take it off automatic.
Also: aperture, shutter speed, ISO, camera simulator, depth of field
Stage: half 580
```html
<style>
/*kit*/
/*range*/
.u-expose { --w: 28rem; } .u-expose > svg { border: 1px solid #17191c; border-radius: 6px; margin-bottom: 12px; } .u-expose h3 { min-height: 2.2em; margin-bottom: 8px; font-size: 1.375rem; } .u-expose label { display: flex; justify-content: space-between; font-weight: 700; } .u-expose > p { display: flex; justify-content: space-between; padding-top: 8px; font-weight: 700; border-top: 2px solid; }
</style>
<section class="u-box u-expose"><svg viewBox="0 0 440 220" role="img" aria-label="A cyclist passing some trees"></svg><h3 role="status"></h3><label for="hole"><span>Hole</span><output></output></label><div class="u-range"><input id="hole" type="range" min="0" max="6" value="1"></div><label for="time"><span>Open for</span><output></output></label><div class="u-range"><input id="time" type="range" min="0" max="6" value="1"></div><p><span>Boost, set by the camera</span><output></output></p></section>
<script>
const holes = [2, 2.8, 4, 5.6, 8, 11, 16], times = [1000, 500, 250, 125, 60, 30, 15], boosts = [100, 200, 400, 800, 1600, 3200, 6400], root = document.querySelector('.u-expose'), svg = root.querySelector('svg'), [hole, time] = root.querySelectorAll('input'), [a, b, c] = root.querySelectorAll('output');
const tree = (x, s) => `<g transform="translate(${x} 150) scale(${s})"><path stroke="#5b3420" stroke-width="12" d="M0 0v-50"/><circle cy="-76" r="38" fill="#16794a"/><circle cx="-16" cy="-86" r="8" fill="#f8b62b" stroke="none"/><circle cx="14" cy="-66" r="8" fill="#f8b62b" stroke="none"/></g>`, bike = '<g fill="none" stroke="#17191c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><circle cx="170" cy="172" r="26"/><circle cx="256" cy="172" r="26"/><path stroke="#f2542d" stroke-width="7" d="M170 172l28-40h44l14 40M198 132l18 40h-46M242 132l-6-16h16"/><path stroke="#2f55e0" stroke-width="16" d="M196 118l26-34"/><path stroke-width="9" d="M196 122l24 22-6 28"/><path stroke="#2f55e0" stroke-width="9" d="M222 88l24 30"/><circle cx="234" cy="66" r="14" fill="#e3ad82"/><path fill="#f8b62b" d="M218 62q2-18 18-18t16 16z"/></g>';
const dots = Array.from({ length: 700 }, (_, i) => `<rect x="${(Math.abs(Math.sin(i * 12.98)) * 43758 % 440).toFixed(1)}" y="${(Math.abs(Math.sin(i * 78.23)) * 43758 % 220).toFixed(1)}" width="2.4" height="2.4" fill="${i % 2 ? '#fff' : '#17191c'}"/>`).join('');
const show = () => { const h = +hole.value, t = +time.value, want = 3 + h - t, i = Math.max(0, Math.min(6, want)), off = want - i, smear = t < 3 ? 0 : t - 2; svg.innerHTML = `<path fill="#8ecbf5" d="M0 0h440v220H0z"/><g style="filter: blur(${(6 - h) * .85}px)"><circle cx="380" cy="44" r="22" fill="#f8b62b"/>${tree(50, .9)}${tree(130, .7)}${tree(320, .8)}${tree(404, 1)}<path fill="#bfdc8c" d="M-20 146h480v30H-20z"/></g><path fill="#8b9097" d="M0 174h440v46H0z"/><path stroke="#fffaf0" stroke-width="4" stroke-dasharray="28 18" d="M0 206h440"/>${Array.from({ length: smear * 3 }, (_, k) => `<g transform="translate(${-(k + 1) * 9} 0)" opacity="${.42 - k * .026}">${bike}</g>`).reverse().join('')}${bike}<g opacity="${i / 6 * .5}">${dots}</g>${off ? `<path fill="${off > 0 ? '#17191c' : '#fff'}" opacity="${Math.min(.75, Math.abs(off) * .24)}" d="M0 0h440v220H0z"/>` : ''}`; a.textContent = `f/${holes[h]}, ${h < 2 ? 'wide' : h < 5 ? 'middling' : 'tiny'}`; b.textContent = `1/${times[t]} of a second`; c.textContent = `ISO ${boosts[i]}`; root.querySelector('h3').textContent = off > 0 ? 'Too dark, even with all the boost it’s got' : off < 0 ? 'Too bright. Make the hole smaller' : `${h < 3 ? 'Soft trees' : 'Every leaf sharp'}, ${smear ? 'a smeared bike' : 'a frozen bike'} and ${i < 3 ? 'no grain' : i < 5 ? 'a bit of grain' : 'plenty of grain'}`; for (const s of [hole, time]) s.parentNode.style.setProperty('--at', s.value / 6); hole.setAttribute('aria-valuetext', a.textContent); time.setAttribute('aria-valuetext', b.textContent); };
for (const s of [hole, time]) s.addEventListener('input', show); show();
</script>
```

## Pixel editor
Twelve by twelve is plenty.
> Build the icon maker for a coding club.
- You paint by dragging. Dragging over the same colour rubs it out.
- Mirroring is on to start with, because faces are hard.
- Real-size copies sit next to it, so you see if it still reads small.
- The arrow keys move a square and the space bar paints it.
Avoid: layers, a zoom, a colour picker with sixteen million in it.
Done: every child has their own icon by break.
Also: pixel art, sprite editor, icon maker, bitmap
Stage: 580
```html
<style>
/*kit*/
/*switch*/
.u-pixel .board { touch-action: none; cursor: cell; background: #fff; border: 2px solid #17191c; } .u-pixel .inks { display: flex; gap: 6px; margin: 12px 0; } .u-pixel .inks button { flex: 1; min-width: 0; height: 40px; padding: 0; background: var(--k); border: 2px solid #17191c; border-radius: 6px; cursor: pointer; } .u-pixel .inks [aria-pressed="true"] { box-shadow: inset 0 0 0 4px #fff, 0 0 0 2px #17191c; } .u-pixel footer { display: flex; align-items: center; gap: 14px; } .u-pixel footer svg { flex: none; width: var(--s); background: #fff; } .u-pixel label { display: flex; align-items: center; gap: 10px; margin-left: auto; font-weight: 650; }
</style>
<section class="u-box u-pixel"><svg class="board" viewBox="0 0 12 12" tabindex="0" role="application" aria-label="Drawing. Arrow keys move, space paints" shape-rendering="crispEdges"></svg><div class="inks" role="group" aria-label="Colour"></div><footer><svg viewBox="0 0 12 12" style="--s: 48px" aria-hidden="true"></svg><svg viewBox="0 0 12 12" style="--s: 24px" aria-hidden="true"></svg><label>Mirror it<input type="checkbox" role="switch" class="u-switch" checked></label></footer></section>
<script>
const inks = { Black: '#17191c', Red: '#f2542d', Yellow: '#f8b62b', Green: '#16794a', Blue: '#8ecbf5', White: '#ffffff' }, half = ['......', '....kk', '..kkrr', '.krrrw', '.krwwr', 'krrwwr', 'krrrrr', 'kkkkkk', '..kwww', '..kwkw', '..kwww', '...kkk'], root = document.querySelector('.u-pixel'), board = root.querySelector('.board'), small = root.querySelectorAll('footer svg'), mirror = root.querySelector('input'), row = root.querySelector('.inks'); let grid = half.flatMap(l => [...l, ...[...l].reverse()].map(c => ({ k: '#17191c', r: '#f2542d', w: '#ffffff' })[c] ?? '')), ink = '#f2542d', at = 78, paint = null, keys = false;
row.innerHTML = Object.entries(inks).map(([name, k]) => `<button type="button" style="--k: ${k}" data-k="${k}" aria-label="${name}"></button>`).join('');
const show = () => { const art = grid.map((k, i) => k ? `<path fill="${k}" d="M${i % 12} ${i / 12 | 0}h1v1h-1z"/>` : '').join(''); board.innerHTML = `${grid.map((_, i) => (i + (i / 12 | 0)) % 2 ? `<path fill="#eef0f2" d="M${i % 12} ${i / 12 | 0}h1v1h-1z"/>` : '').join('')}${art}${mirror.checked ? '<path stroke="#2f55e0" stroke-width=".06" stroke-dasharray=".25 .2" d="M6 0v12"/>' : ''}${keys ? `<rect x="${at % 12 + .06}" y="${(at / 12 | 0) + .06}" width=".88" height=".88" fill="none" stroke="#2f55e0" stroke-width=".12"/>` : ''}`; for (const s of small) s.innerHTML = art; for (const b of row.children) b.ariaPressed = b.dataset.k === ink; };
const dab = i => { grid[i] = paint; if (mirror.checked) grid[i - i % 12 + 11 - i % 12] = paint; show(); }, spot = event => { const b = board.getBoundingClientRect(), x = Math.floor((event.clientX - b.x) / b.width * 12), y = Math.floor((event.clientY - b.y) / b.height * 12); return x >= 0 && x < 12 && y >= 0 && y < 12 ? y * 12 + x : -1; };
board.addEventListener('pointerdown', event => { const i = spot(event); if (i < 0) return; board.setPointerCapture(event.pointerId); keys = false; paint = grid[i] === ink ? '' : ink; dab(i); }); board.addEventListener('pointermove', event => { const i = spot(event); if (event.buttons && paint !== null && i >= 0) dab(i); }); board.addEventListener('lostpointercapture', () => { paint = null; });
board.addEventListener('keydown', event => { const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -12, ArrowDown: 12 }[event.key]; if (event.key === ' ') { event.preventDefault(); keys = true; paint = grid[at] === ink ? '' : ink; dab(at); paint = null; } if (by && grid[at + by] !== undefined) { event.preventDefault(); keys = true; at += by; show(); } }); row.addEventListener('click', event => { if (event.target.dataset.k) { ink = event.target.dataset.k; show(); } }); mirror.addEventListener('change', show); show();
</script>
```

## Pen path
Pull the handles and the line bends.
> Build the shape editor for a stencil-cutting service.
- Four points make the whole shape. Fewer points, smoother cuts.
- Picking a point shows its two handles, and only its two.
- The handles stay in line, so there's never a kink by accident.
- The code underneath is what the machine reads, and it's copyable.
Avoid: a toolbar, a grid that snaps, handles on every point at once.
Done: somebody finally understands curves.
Also: bezier, vector editor, curve, path, SVG editor
Stage: half 560
```html
<style>
/*kit*/
.u-pen-path { --w: 26rem; } .u-pen-path svg { background: #fffaf0; border: 1px solid #17191c; border-radius: 6px; touch-action: none; } .u-pen-path svg [tabindex] { cursor: grab; } .u-pen-path svg [tabindex]:focus-visible { outline: 3px solid transparent; stroke: #2f55e0; stroke-width: 6; } .u-pen-path code { display: block; margin-top: 12px; padding: 10px 12px; font: 500 .9375rem/1.45 ui-monospace, Menlo, monospace; color: #fff; background: #17191c; border-radius: 6px; overflow-wrap: anywhere; user-select: all; -webkit-user-select: all; }
</style>
<section class="u-box u-pen-path"><svg viewBox="0 0 400 360" role="group" aria-label="A pear"></svg><code aria-label="Path"></code></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-pen-path'), svg = root.querySelector('svg'), names = ['Top', 'Right', 'Bottom', 'Left'], n = Math.round; let dots = [[200, 66, 40, 0], [292, 226, 6, 58], [200, 320, -52, 0], [108, 226, -6, -58]], on = 1;
const path = () => dots.map(([x, y, a, b], i) => { const [px, py, pa, pb] = dots[(i + 3) % 4]; return i ? `C${n(px + pa)} ${n(py + pb)} ${n(x - a)} ${n(y - b)} ${n(x)} ${n(y)}` : `M${n(x)} ${n(y)}`; }).join(' ') + (([x, y, a, b], [px, py, pa, pb]) => ` C${n(px + pa)} ${n(py + pb)} ${n(x - a)} ${n(y - b)} ${n(x)} ${n(y)}Z`)(dots[0], dots[3]);
const show = focus => { const [x, y, a, b] = dots[on]; svg.innerHTML = `<g stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="none" stroke-width="8" d="M200 68q-4-24 10-40"/><path fill="#16794a" d="M208 44q34-30 62-8-24 30-62 8z"/><path fill="#c8dc4b" d="${path()}"/></g><path stroke="#b0300c" stroke-width="2.5" d="M${x - a} ${y - b}L${x + a} ${y + b}"/>${[1, -1].map(s => `<circle data-h="${s}" tabindex="0" role="slider" aria-valuenow="0" aria-label="${names[on]} handle, ${s > 0 ? 'after' : 'before'}" cx="${x + a * s}" cy="${y + b * s}" r="17" fill="#f2542d" stroke="#17191c" stroke-width="3"/>`).join('')}${dots.map(([px, py], i) => `<rect data-i="${i}" tabindex="0" role="slider" aria-valuenow="0" aria-label="${names[i]} point" x="${px - 17}" y="${py - 17}" width="34" height="34" rx="4" fill="${i === on ? '#17191c' : '#fff'}" stroke="#17191c" stroke-width="3"/>`).join('')}`; root.querySelector('code').textContent = path(); if (focus) svg.querySelector(focus)?.focus(); };
const move = (kind, to, from, dx, dy) => { const d = dots[on]; if (kind === 'i') { d[0] = Math.max(16, Math.min(384, from[0] + dx)); d[1] = Math.max(16, Math.min(344, from[1] + dy)); } else { d[2] = from[2] + dx * to; d[3] = from[3] + dy * to; } }; let grip, from;
drag(svg, (event, down) => { const k = 400 / svg.clientWidth; move(...grip, from, (event.clientX - down.clientX) * k, (event.clientY - down.clientY) * k); show(); }, down => { const { i, h } = down.target.dataset; if (i) on = +i; else if (!h) return false; grip = i ? ['i', 0] : ['h', +h]; from = [...dots[on]]; show(); });
svg.addEventListener('keydown', event => { const by = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[event.key], { i, h } = event.target.dataset; if (!by) return; event.preventDefault(); if (i) on = +i; move(i ? 'i' : 'h', +h || 0, [...dots[on]], ...by); show(i ? `[data-i="${i}"]` : `[data-h="${h}"]`); }); show();
</script>
```

## Screenshot mark-up
Point at the thing that's wrong.
> Build the "show us what happened" step of a help form.
- Three tools: an arrow, a box, and a block to hide what's private.
- You drag on the picture and it's drawn. There's nothing else to set.
- The block really covers it. It isn't a blur somebody can undo.
- Undo takes off the last thing, as many times as you like.
Avoid: a toolbar of twenty, a colour picker, asking for a description first.
Done: support stops asking "could you send a screenshot?"
Also: annotate, arrow, highlight, bug report, screen capture
Stage: half 540
```html
<style>
/*kit*/
/*btn*/
.u-point { --w: 28rem; } .u-point .shot { position: relative; margin-bottom: 12px; padding: 18px 20px 22px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 6px; touch-action: none; cursor: crosshair; user-select: none; -webkit-user-select: none; } .u-point .shot li { display: flex; justify-content: space-between; padding: 7px 0; border-bottom: 1px solid #d9dce0; } .u-point .shot li:last-child { font-size: 1.5rem; font-weight: 800; letter-spacing: -.04em; border: 0; } .u-point .shot svg { position: absolute; inset: 0; height: 100%; overflow: visible; } .u-point .shot svg g:focus-visible { outline: 3px solid #2f55e0; } .u-point footer { display: flex; flex-wrap: wrap; gap: 8px; } .u-point footer .u-btn { --pad: 12px; }
</style>
<section class="u-box u-point"><div class="shot"><h3>Your order</h3><ul><li><span>Kettle, small</span><span>£24.00</span></li><li><span>Delivery to 4 Mill Lane</span><span>£3.50</span></li><li><span>Total</span><span>£2,427.50</span></li></ul><svg></svg></div><footer role="group" aria-label="Tool"><button type="button" class="u-btn">Arrow</button><button type="button" class="u-btn">Box</button><button type="button" class="u-btn">Hide</button><button type="button" class="u-btn" style="margin-left: auto">Undo</button></footer></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-point'), shot = root.querySelector('.shot'), svg = root.querySelector('svg'), [...tools] = root.querySelectorAll('footer button'), undo = tools.pop(); let on = 0, marks = [], fresh = true;
const draw = ([kind, x1, y1, x2, y2], i) => { const a = Math.atan2(y2 - y1, x2 - x1), tip = s => `${x2 - 20 * Math.cos(a + s)} ${y2 - 20 * Math.sin(a + s)}`, box = `x="${Math.min(x1, x2)}" y="${Math.min(y1, y2)}" width="${Math.abs(x2 - x1)}" height="${Math.abs(y2 - y1)}"`; return `<g tabindex="0" data-i="${i}" aria-label="${['Arrow', 'Box', 'Hidden bit'][kind]}. Arrow keys move it" role="application" fill="none" stroke-linecap="round" stroke-linejoin="round">${[['#17191c', 11], ['#f2542d', 6]].map(([k, w]) => kind === 2 ? '' : kind ? `<rect ${box} rx="6" stroke="${k}" stroke-width="${w}"/>` : `<path stroke="${k}" stroke-width="${w}" d="M${x1} ${y1}L${x2} ${y2}M${tip(.5)}L${x2} ${y2} ${tip(-.5)}"/>`).join('')}${kind === 2 ? `<rect ${box} fill="#17191c"/>` : ''}</g>`; };
const show = focus => { svg.innerHTML = marks.map(draw).join(''); tools.forEach((b, i) => { b.ariaPressed = i === on; }); undo.disabled = !marks.length; if (focus !== undefined) svg.children[focus]?.focus(); };
const start = () => { const w = shot.clientWidth, line = [...shot.querySelectorAll('li')].at(-1), y = line.offsetTop, h = line.offsetHeight; marks = [[1, w - 146, y - 1, w - 8, y + h + 3], [0, w * .34, y + h + 4, w - 156, y + h / 2 + 4]]; show(); };
drag(shot, (event, down) => { const b = svg.getBoundingClientRect(); fresh = false; if (marks.at(-1) !== start.now) { start.now = [on, down.clientX - b.x, down.clientY - b.y]; marks.push(start.now); } start.now[3] = event.clientX - b.x; start.now[4] = event.clientY - b.y; show(); }, () => { start.now = null; });
tools.forEach((b, i) => b.addEventListener('click', event => { on = i; if (!event.detail) { const w = shot.clientWidth; marks.push([i, w * .3, 60, w * .6, 96]); show(marks.length - 1); } else show(); })); undo.addEventListener('click', () => { fresh = false; marks.pop(); show(); }); svg.addEventListener('keydown', event => { const by = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[event.key], i = +event.target.dataset.i; if (!by) return; event.preventDefault(); marks[i] = marks[i].map((v, k) => k ? v + by[(k + 1) % 2] : v); show(i); }); new ResizeObserver(() => { if (fresh) start(); }).observe(shot);
</script>
```

## Video trimmer
Two handles, and the middle stays.
> Build the clip cutter for a sailing club's page.
- The whole film is there as a strip of pictures, so you can see where to cut.
- Dragging a handle shows that exact moment, big, above.
- It says how long you've got left in, and where that'll fit.
- What you've cut off goes grey. It isn't gone.
Avoid: a timeline with tracks, typing in times, a playhead you have to chase.
Done: forty seconds of harbour becomes nine seconds of boat.
Also: trim video, cut clip, film strip, in and out points
Stage: half 500
```html
<style>
/*kit*/
.u-trim { --w: 28rem; } .u-trim > svg { border: 1px solid #17191c; border-radius: 6px; } .u-trim .film { position: relative; display: grid; grid-template-columns: repeat(8, 1fr); height: 58px; margin: 16px 14px 14px; background: #17191c; touch-action: none; } .u-trim .film svg { height: 58px; } .u-trim .film i { position: absolute; top: 0; bottom: 0; background: #e0e1e5d9; } .u-trim .film i:first-of-type { left: 0; width: calc(var(--a) * 100%); } .u-trim .film i:last-of-type { right: 0; width: calc(100% - var(--b) * 100%); } .u-trim .film u { position: absolute; inset: -5px calc(100% - var(--b) * 100%) -5px calc(var(--a) * 100%); border-block: 5px solid #f8b62b; pointer-events: none; } .u-trim .film button { position: absolute; top: -5px; bottom: -5px; left: calc(var(--x) * 100%); width: 26px; padding: 0; background: #f8b62b; border: 0; border-radius: 0 6px 6px 0; cursor: ew-resize; touch-action: none; } .u-trim .film button:first-of-type { margin-left: -26px; border-radius: 6px 0 0 6px; } .u-trim .film button::before { content: ""; display: block; width: 4px; height: 24px; margin: auto; background: #17191c; } .u-trim .film button:focus-visible { outline: 3px solid #2f55e0; }
</style>
<section class="u-box u-trim"><svg viewBox="0 0 320 170" role="img" aria-label="The film at that moment"></svg><div class="film"><i></i><i></i><u></u><button type="button" aria-label="Start of the clip"></button><button type="button" aria-label="End of the clip"></button></div><h3 role="status"></h3><p></p></section>
<script>
/*drag-js*/
/*clock-js*/
const long = 42, root = document.querySelector('.u-trim'), big = root.querySelector('svg'), film = root.querySelector('.film'), grips = film.querySelectorAll('button'); let cut = [.28, .66];
const frame = t => { const x = -60 + t * 440, dip = Math.sin(t * 26) * 4; return `<path fill="${t < .72 ? '#8ecbf5' : '#f9b4cb'}" d="M0 0h320v170H0z"/><circle cx="${250 - t * 30}" cy="${24 + t * 82}" r="17" fill="#f8b62b"/><path fill="#16794a" d="M0 84q40-34 92 0t130 0 98 0v36H0z"/><path fill="#2f55e0" d="M0 108h320v62H0z"/><g transform="translate(${x} ${114 + dip}) rotate(${dip})" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#fff" d="M4-70v66h48z"/><path fill="#f2542d" d="M-3-56v52h-32z"/><path fill="#7b1832" d="M-44 2h104l-14 22h-76z"/></g>`; };
film.insertAdjacentHTML('afterbegin', Array.from({ length: 8 }, (_, i) => `<svg viewBox="110 0 100 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${frame((i + .5) / 8).replace(/<g transform="translate\((-?[\d.]+)/, (_, x) => `<g transform="translate(${110 + (+x + 60) * .3 - 20}`)}</svg>`).join(''));
const show = i => { film.style.setProperty('--a', cut[0]); film.style.setProperty('--b', cut[1]); grips.forEach((g, n) => g.style.setProperty('--x', cut[n])); big.innerHTML = frame(cut[i]); const s = Math.round((cut[1] - cut[0]) * long); root.querySelector('h3').textContent = `${s} seconds, from ${clock(cut[0] * long)}`; root.querySelector('p').textContent = s <= 15 ? 'Short enough for a story.' : s <= 30 ? `Too long for a story by ${s - 15}. Fine for a post.` : 'People will stop watching at about fifteen.'; };
const set = (i, x) => { cut[i] = i ? Math.max(cut[0] + .08, Math.min(1, x)) : Math.max(0, Math.min(cut[1] - .08, x)); show(i); }; grips.forEach((g, i) => { drag(g, event => { const b = film.getBoundingClientRect(); set(i, (event.clientX - b.x) / b.width); }); g.addEventListener('keydown', event => { const by = { ArrowRight: .5, ArrowLeft: -.5 }[event.key]; if (by) { event.preventDefault(); set(i, cut[i] + by / long); } }); }); show(1);
</script>
```

## Caption editor
Every line, and whether there's time to read it.
> Build the subtitle editor for a museum's short films.
- The picture shows the line you're editing, exactly as it'll look.
- You type straight into the line. When it starts is next to it.
- If it's up for less time than it takes to read, it says so and offers to fix it.
- Sounds count too: a kettle, a door, a laugh.
Avoid: a file to upload, times to the thousandth, a red squiggle with no reason.
Done: someone watches the whole thing with the sound off.
Also: subtitles, closed captions, transcript editor, SRT
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-captions { --w: 28rem; } .u-captions .screen { position: relative; } .u-captions .screen svg { border: 1px solid #17191c; border-radius: 6px; } .u-captions .screen p { position: absolute; left: 5%; right: 5%; bottom: 10px; text-align: center; } .u-captions .screen p span { padding: 2px 8px 4px; font-size: 1.125rem; font-weight: 650; line-height: 1.55; color: #fff; background: #17191c; box-decoration-break: clone; -webkit-box-decoration-break: clone; } .u-captions li { display: grid; grid-template-columns: 3.2rem 1fr; border-top: 1px solid var(--u-line); } .u-captions ol { margin-top: 12px; } .u-captions li.on { color: #17191c; background: #ffe08a; } .u-captions li > span { padding: 11px 0 0 8px; } .u-captions li textarea { display: block; width: 100%; padding: 11px 8px; field-sizing: content; resize: none; font: 600 1rem/1.35 var(--u-font); color: inherit; background: none; border: 0; } .u-captions footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 52px; margin-top: 8px; } .u-captions footer .u-btn { flex: none; }
</style>
<section class="u-box u-captions"><div class="screen"><svg viewBox="0 0 440 210" aria-hidden="true" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="#f9b4cb" stroke="none" d="M0 0h440v210H0z"/><path fill="#fffaf0" d="M250 24h120v84H250z"/><path d="M310 24v84M250 66h120"/><path fill="#a5683e" d="M-6 142h452v80H-6z"/><path fill="#8ecbf5" d="M170 118l28-34 14 6-30 48z"/><path fill="none" stroke-width="9" d="M104 88q30-66 62 0"/><path fill="#8ecbf5" d="M86 142q-8-66 50-66t50 66z"/><path d="M104 94h64"/><circle cx="136" cy="70" r="7" fill="#f2542d"/><path fill="none" d="M204 62q10-12 0-22M222 58q12-14 0-30"/><path fill="#f8b62b" d="M250 116h44v26h-44z"/></svg><p><span></span></p></div><ol></ol><footer role="status"><b></b><button type="button" class="u-btn">Give it longer</button></footer></section>
<script>
/*clock-js*/
const lines = [[0, 3, 'My mother never once made tea.'], [3, 4.5, '(a kettle starts to whistle)'], [4.5, 6, 'She said the kettle did it, and she just stood there.'], [7.5, 11, 'We believed her until we were nine.']], root = document.querySelector('.u-captions'), list = root.querySelector('ol'), fix = root.querySelector('footer button'); let on = 2;
list.innerHTML = lines.map(([, , text], i) => `<li><span></span><textarea rows="${Math.ceil(text.length / 30)}" aria-label="Line ${i + 1}">${text}</textarea></li>`).join(''); const boxes = [...list.querySelectorAll('textarea')];
const need = i => Math.ceil(lines[i][2].length / 16 * 2) / 2, show = () => { [...list.children].forEach((li, i) => { li.classList.toggle('on', i === on); li.firstChild.textContent = clock(lines[i][0]); }); const [a, b, text] = lines[on], short = need(on) - (b - a); root.querySelector('.screen span').textContent = text || ' '; root.querySelector('footer b').textContent = short > 0 ? `Nobody can read that in ${b - a} seconds` : 'There’s time to read that'; fix.hidden = short <= 0; };
boxes.forEach((box, i) => { box.addEventListener('focus', () => { on = i; show(); }); box.addEventListener('input', () => { lines[i][2] = box.value; show(); }); }); fix.addEventListener('click', () => { const more = need(on) - (lines[on][1] - lines[on][0]), gap = (lines[on + 1]?.[0] ?? Infinity) - lines[on][1]; lines[on][1] += more; if (more > gap) for (const l of lines.slice(on + 1)) { l[0] += more - gap; l[1] += more - gap; } show(); boxes[on].focus(); }); show();
</script>
```

## Teleprompter
Read this bit, at this speed.
> Build the script reader for people recording a talk on their own phone.
- One line is marked, and it's near the top, next to the camera.
- It moves at the speed you talk, and you can change it while it's going.
- It can flip the words for glass that mirrors them.
- It tells you how long's left, so you can hurry or not.
Avoid: a black screen with controls you can't find, words that jump line by line, centred text.
Done: nobody can tell they're reading.
Also: autocue, script, scrolling text, presenter, prompter
Stage: wide 480
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-cue { --w: 48rem; } .u-cue .glass { position: relative; height: 270px; overflow: hidden; background: #17191c; border-radius: 10px; } .u-cue .glass::before { content: ""; position: absolute; left: 0; top: 74px; border: 14px solid transparent; border-left: 20px solid #f8b62b; } .u-cue .words { position: absolute; left: clamp(28px, 6vw, 56px); right: 16px; top: 62px; font-size: clamp(1.75rem, 7vw, 2.75rem); line-height: 1.25; font-weight: 700; letter-spacing: -.03em; color: #fff; transform: translateY(calc(var(--up) * -1px)); } .u-cue .flip .words { transform: scaleX(-1) translateY(calc(var(--up) * -1px)); } .u-cue footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; margin-top: 12px; } .u-cue .u-range { flex: 1 1 9rem; } .u-cue footer p { min-width: 7.5rem; }
</style>
<section class="u-box u-cue"><div class="glass"><p class="words">Good evening. I’m going to talk for six minutes about hedges, and I’d like you to know that I’ve cut it down from forty. The first thing to say about a hedge is that it’s a wall that somebody has to care about. Walls don’t need you. A hedge does, twice a year, and it remembers if you don’t come.</p></div><footer><button type="button" class="u-btn main">Start</button><button type="button" class="u-btn" aria-pressed="false">Mirror</button><div class="u-range"><input type="range" min="80" max="220" value="140" aria-label="Words a minute"></div><p role="status"></p></footer></section>
<script>
/*clock-js*/
const root = document.querySelector('.u-cue'), glass = root.querySelector('.glass'), words = root.querySelector('.words'), [go, flip] = root.querySelectorAll('button'), speed = root.querySelector('input'), count = words.textContent.split(/\s+/).length; let up = 0, on = false, last;
const show = () => { const all = words.offsetHeight; glass.style.setProperty('--up', up); speed.parentNode.style.setProperty('--at', (speed.value - 80) / 140); speed.setAttribute('aria-valuetext', `${speed.value} words a minute`); root.querySelector('footer p').textContent = `${clock(Math.max(0, (1 - up / all) * count / speed.value * 60))} left`; };
const run = now => { if (!on) return; const all = words.offsetHeight; up += (now - (last ?? now)) / 1000 * all / (count / speed.value * 60); last = now; if (up >= all) { up = 0; on = false; go.textContent = 'Start'; } show(); requestAnimationFrame(run); };
go.addEventListener('click', () => { on = !on; last = undefined; go.textContent = on ? 'Wait' : up ? 'Carry on' : 'Start'; requestAnimationFrame(run); }); flip.addEventListener('click', () => { flip.ariaPressed = glass.classList.toggle('flip'); }); speed.addEventListener('input', show); new ResizeObserver(show).observe(words);
</script>
```

## Presenter view
What they see, what's next, and what you meant to say.
> Build the speaker's screen for a talk given at a village hall.
- Your notes are the biggest words on it, because you're standing up.
- The slide they're looking at and the next one are side by side.
- It says if you're running late, and by how much.
- The arrow keys change the slide. So does pressing the next one.
Avoid: notes in small grey type, a clock with seconds, a pen tool.
Done: nobody turns round to look at the wall.
Also: speaker notes, slide show, next slide, presentation, clicker
Stage: wide 520
```html
<style>
/*kit*/
.u-speaker { --w: 58rem; display: grid; grid-template-columns: 1.25fr 1fr; gap: 14px 22px; } .u-speaker .slide { display: grid; align-content: end; width: 100%; aspect-ratio: 16 / 9; padding: 6%; font: 850 clamp(1.5rem, 6vw, 2.75rem)/.95 var(--u-font); letter-spacing: -.055em; text-align: left; text-wrap: balance; color: var(--on); background: var(--k); border: 2px solid #17191c; border-radius: 6px; } .u-speaker button.slide { font-size: clamp(1.25rem, 4.5vw, 2rem); cursor: pointer; } .u-speaker > div > b { display: block; margin: 0 0 6px; } .u-speaker .note { font-size: clamp(1.375rem, 5vw, 1.75rem); line-height: 1.25; font-weight: 600; letter-spacing: -.025em; min-height: 5em; } .u-speaker .time { align-self: end; font-size: 1.125rem; } .u-speaker .time b { display: block; font-size: 2.5rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; }
@media (max-width: 40rem) { .u-speaker { gap: 12px; grid-template-columns: 1fr 1fr; } .u-speaker .slide, .u-speaker button.slide { padding: 8px 10px; font-size: 1.125rem; } .u-speaker .note { grid-column: 1 / -1; order: -1; min-height: 5em; } .u-speaker .time { grid-column: 1 / -1; } }
</style>
<section class="u-box u-speaker" tabindex="-1"><div class="now"><b>They can see</b><div class="slide" role="img"></div></div><div class="side"><b>Next</b><button type="button" class="slide"></button></div><p class="note" role="status"></p><p class="time"></p></section>
<script>
const slides = [['A short history of the pond', '#2f55e0', '#fff', 'Say hello. Thank Joan for the urn. Don’t mention the carp yet.', 1], ['It was a bomb crater', '#17191c', '#fff', 'Wait for the gasp. 1941, a Tuesday. Nobody was hurt, but it did for the rhubarb.', 4], ['Then somebody added a duck', '#f8b62b', '#17191c', 'This is the bit they came for. Show them how big the duck was.', 5], ['Any questions?', '#c8dc4b', '#17191c', 'If it’s about the carp, look at Joan.', 2]], starts = slides.map((_, i) => slides.slice(0, i).reduce((sum, s) => sum + s[4], 0)), root = document.querySelector('.u-speaker'), [now, next] = root.querySelectorAll('.slide'); let at = 1, began = Date.now() - 3.4 * 6e4;
const paint = (el, slide) => { el.textContent = slide ? slide[0] : 'That’s the end'; el.style.setProperty('--k', slide?.[1] ?? '#cfd4da'); el.style.setProperty('--on', slide?.[2] ?? '#17191c'); };
const show = () => { paint(now, slides[at]); now.ariaLabel = slides[at][0]; paint(next, slides[at + 1]); next.disabled = !slides[at + 1]; root.querySelector('.note').textContent = slides[at][3]; const gone = (Date.now() - began) / 6e4, late = Math.round(gone - starts[at]); root.querySelector('.time').innerHTML = `<b>${Math.floor(gone)} min</b>${late > 0 ? `${late} ${late === 1 ? 'minute' : 'minutes'} behind. Skip a joke.` : late < 0 ? `${-late} ${late === -1 ? 'minute' : 'minutes'} ahead. Slow down.` : 'Bang on time.'}`; };
const go = by => { if (slides[at + by]) { at += by; show(); } }; next.addEventListener('click', () => go(1)); document.addEventListener('keydown', event => { const by = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[event.key]; if (by && !event.target.closest('input, textarea')) { event.preventDefault(); go(by); } }); setInterval(show, 10000); show();
</script>
```

## Photo booth
Three, two, one. Four times.
> Build the photo booth for a wedding's own website.
- It counts you down each time, and there are four goes.
- The strip fills up as you go, and drops out at the end.
- The date's on the bottom, because that's what a strip is for.
- You can have another go before anyone's seen it.
Avoid: props and stickers, a filter, sending it anywhere without asking.
Done: it's stuck to a fridge for nine years.
Also: selfie, camera countdown, photo strip, camera, snapshot
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-booth { --w: 17rem; } .u-booth .both { display: grid; grid-template-columns: 1fr 96px; gap: 14px; align-items: start; } .u-booth .view { position: relative; overflow: hidden; border: 2px solid #17191c; border-radius: 10px; background: #f2542d; } .u-booth .view b { position: absolute; inset: 0; display: grid; place-items: center; font-size: 7rem; line-height: 1; font-weight: 850; letter-spacing: -.06em; color: #fff; -webkit-text-stroke: 10px #17191c; paint-order: stroke fill; } .u-booth .view.flash::after { content: ""; position: absolute; inset: 0; background: #fff; animation: flash .35s forwards; } @keyframes flash { to { opacity: 0; } } .u-booth .strip { min-height: 356px; padding: 6px 6px 8px; font-weight: 700; line-height: 1.1; text-align: center; color: #17191c; background: #fff; border: 1px solid #17191c; } .u-booth .strip.done { rotate: 3deg; box-shadow: 4px 5px 0 #17191c; } .u-booth .strip svg { margin-bottom: 5px; background: #f8b62b; } .u-booth .u-btn { width: 100%; margin: 12px 0 10px; }
</style>
<section class="u-box u-booth"><div class="both"><div><div class="view"></div><button type="button" class="u-btn main">I’m ready</button><p>Four goes. It counts you down each time.</p></div><div class="strip" role="status"></div></div></section>
<script>
const eyes = ['<path d="M38 50h.1M62 50h.1"/>', '<path fill="none" d="M33 50q5-6 10 0M57 50q5-6 10 0"/>', '<path fill="none" d="M33 50h10M62 50h.1"/>', '<g fill="#fff"><circle cx="38" cy="50" r="7"/><circle cx="62" cy="50" r="7"/></g><path d="M38 51h.1M61 49h.1"/>'], mouths = ['<path fill="none" d="M42 66q8 6 16 0"/>', '<path fill="#fff" d="M38 62h24q-2 14-12 14T38 62z"/>', '<circle cx="50" cy="68" r="6" fill="#7b1832"/>', '<path fill="none" d="M40 64h20"/><path fill="#f78fb3" d="M46 64h12v8q-6 7-12 0z"/>'], root = document.querySelector('.u-booth'), view = root.querySelector('.view'), strip = root.querySelector('.strip'), button = root.querySelector('button'), wait = ms => new Promise(done => setTimeout(done, ms));
// Stands in for the camera. Replace it with a <video> fed by getUserMedia.
const face = n => `<svg viewBox="0 0 100 100" role="img" aria-label="${['Smiling', 'Laughing', 'Surprised', 'Tongue out'][n]}" stroke="#17191c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path fill="#2f55e0" d="M8 104q4-22 42-22t42 22z"/><rect x="24" y="22" width="52" height="64" rx="25" fill="#c98a5b" transform="rotate(${[0, -7, 0, 8][n]} 50 90)"/><path fill="#221d1e" d="M22 44q-4-32 28-32t30 32q-8-14-24-16-14 8-34 16z"/><g stroke-width="5">${eyes[n]}</g>${mouths[n]}</svg>`;
const print = shots => { strip.innerHTML = `${shots.map(face).join('')}${shots.length === 4 ? new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}`; };
view.innerHTML = face(0); print([0, 2, 3, 1]); strip.classList.add('done'); button.addEventListener('click', async () => { button.disabled = true; strip.classList.remove('done'); const shots = []; print(shots); for (const n of [1, 3, 2, 0]) { for (const c of [3, 2, 1]) { view.innerHTML = `${face((n + c) % 4)}<b>${c}</b>`; button.textContent = `${c}`; await wait(420); } view.innerHTML = face(n); view.classList.remove('flash'); void view.offsetWidth; view.classList.add('flash'); shots.push(n); print(shots); await wait(450); } strip.classList.add('done'); button.disabled = false; button.textContent = 'Another go'; });
</script>
```

## Colour vision check
See it the way one man in twelve might.
> Build the check for the people who draw a town's bus map.
- Drag across the picture. One side's yours, and the other side's theirs.
- Choose who's looking: can't see red, green, blue, or any colour at all.
- It names the two colours that turn into the same one.
- It says how common that is, in people.
- One press puts letters on the lines, which is what mends it.
Avoid: a pass mark, "suffers from", a special mode as the fix.
Done: the lines have names as well as colours.
Also: colour blindness simulator, colour blind, deuteranopia, protanopia, accessibility
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-see { --w: 34rem; } .u-see h3 + p { min-height: 1.4em; margin-top: 4px; } .u-see .two { position: relative; touch-action: pan-y; cursor: ew-resize; margin-top: 14px; overflow: hidden; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px 12px 0 0; } .u-see .two svg + svg { position: absolute; inset: 0; clip-path: inset(0 0 0 calc(var(--at) * 100%)); } .u-see .two > i { position: absolute; top: 0; bottom: 0; left: calc(var(--at) * 100%); width: 4px; margin-left: -2px; background: #17191c; } .u-see text { font: 850 22px var(--u-font); text-anchor: middle; } .u-see .side { display: flex; justify-content: space-between; padding: 5px 12px 6px; font-weight: 650; color: #17191c; background: #fff; border: solid #17191c; border-width: 0 2px 2px; border-radius: 0 0 12px 12px; } .u-see .u-range { margin: 4px 0; } .u-see .who { display: flex; flex-wrap: wrap; gap: 6px; } .u-see .who .u-btn { --pad: 12px; } .u-see .fix { margin-left: auto; } @media (max-width: 30rem) { .u-see h3 { min-height: 2.16em; } .u-see h3 + p { min-height: 2.8em; } .u-see .fix { margin: 0; } }
</style>
<section class="u-box u-see"><h3 role="status"></h3><p></p><div class="two"></div><div class="side" aria-hidden="true"><span>You</span><span>Them</span></div><div class="u-range"><input type="range" min="0" max="100" value="42" aria-label="How much is drawn your way"></div><div class="who"></div></section>
<script>
/*drag-js*/
const lines = [['Harbour', '#c8321c', 'M14 52H196L262 118H466', 60, 52], ['Kiln Lane', '#2f7d32', 'M14 206H150L238 118 300 56H466', 70, 206], ['Market', '#7d5a14', 'M14 130H128L204 206H466', 60, 130], ['Station', '#e58a1f', 'M96 14V170L132 206 160 234H466', 96, 90], ['Beach', '#2745bd', 'M342 14V130L396 184V250', 342, 34], ['Priory', '#7a3f94', 'M424 14V118L340 206V250', 424, 34]];
const eyes = { red: ['Can’t see red', 'About one man in a hundred sees it like this.', [.152286, 1.052583, -.204868, .114503, .786281, .099216, -.003882, -.048116, 1.051998]], green: ['Can’t see green', 'About one man in a hundred, and one in twenty has some of it.', [.367322, .860646, -.227968, .280085, .672501, .047413, -.01182, .04294, .968881]], blue: ['Can’t see blue', 'It’s rare, about one person in ten thousand.', [1.255528, -.076749, -.178779, -.078411, .930809, .147602, .004733, .691367, .3039]], none: ['No colours', 'Very rare. It’s also what a black and white printer does.', [.2126, .7152, .0722, .2126, .7152, .0722, .2126, .7152, .0722]] };
const root = document.querySelector('.u-see'), two = root.querySelector('.two'), slide = root.querySelector('input'), who = root.querySelector('.who'); let eye = 'green', named = false;
// How far apart two colours look, once somebody else's eyes have had them.
const light = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), seen = (hex, m) => { const c = light(hex); return [0, 3, 6].map(r => Math.min(1, Math.max(0, m[r] * c[0] + m[r + 1] * c[1] + m[r + 2] * c[2]))); }, lab = ([r, g, b]) => { const f = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, x = f((.4124 * r + .3576 * g + .1805 * b) / .95047), y = f(.2126 * r + .7152 * g + .0722 * b), z = f((.0193 * r + .1192 * g + .9505 * b) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const show = () => { const [, says, m] = eyes[eye], map = `<path fill="#d9ecd0" d="M0 0h480v264H0z"/><path fill="#cde4f2" d="M480 150Q420 170 410 264h70z"/>${lines.map(([, k, d]) => `<path fill="none" stroke="#fff" stroke-width="15" stroke-linejoin="round" d="${d}"/><path fill="none" stroke="${k}" stroke-width="10" stroke-linejoin="round" d="${d}"/>`).join('')}${[[96, 52], [96, 130], [96, 206], [250, 106], [342, 118], [424, 118], [342, 56], [340, 206], [396, 206], [424, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#17191c" stroke-width="4"/>`).join('')}${named ? lines.map(([name, , , x, y]) => `<g><rect x="${x - 15}" y="${y - 15}" width="30" height="30" rx="7" fill="#fff" stroke="#17191c" stroke-width="3"/><text x="${x}" y="${y + 8}">${name[0]}</text></g>`).join('') : ''}`;
  two.innerHTML = `<svg viewBox="0 0 480 264" role="img" aria-label="A bus map with six coloured lines">${map}</svg><svg viewBox="0 0 480 264" aria-hidden="true"><filter id="u-eye" x="0" y="0" width="100%" height="100%" color-interpolation-filters="linearRGB"><feColorMatrix values="${[0, 3, 6].map(r => `${m.slice(r, r + 3).join(' ')} 0 0`).join(' ')} 0 0 0 1 0"/></filter><g filter="url(#u-eye)">${map}</g></svg><i></i>`; root.style.setProperty('--at', slide.value / 100);
  const close = lines.flatMap((a, i) => lines.slice(i + 1).map(b => { const [p, q] = [a, b].map(l => lab(seen(l[1], m))); return [Math.hypot(...p.map((v, j) => v - q[j])), a[0], b[0]]; })).filter(([far]) => far < 20).sort((a, b) => a[0] - b[0]); root.querySelector('h3').textContent = named ? 'Now it doesn’t matter' : `${close[0][1]} and ${close[0][2]} look the same`; root.querySelector('h3 + p').textContent = named ? 'Every line’s got its letter, so nobody needs the colours.' : says; who.innerHTML = Object.entries(eyes).map(([k, [name]]) => `<button type="button" class="u-btn" data-k="${k}" aria-pressed="${k === eye}">${name}</button>`).join('') + `<button type="button" class="u-btn fix" data-fix>${named ? 'Take the letters off' : 'Put letters on'}</button>`; };
who.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.dataset.k) eye = b.dataset.k; else named = !named; show(); who.querySelector(b.dataset.k ? `[data-k="${eye}"]` : '[data-fix]').focus({ preventScroll: true }); }); const aim = event => { const b = two.getBoundingClientRect(); slide.value = (event.clientX - b.x) / b.width * 100; root.style.setProperty('--at', slide.value / 100); }; drag(two, aim, aim); slide.addEventListener('input', () => root.style.setProperty('--at', slide.value / 100)); show();
</script>
```

## Weaving draft
Change one thread and see what it does to the whole cloth.
> Build the pattern designer for people who weave on a four-shaft loom.
- It's laid out the way weavers draw it: threads along the top, pedals down the side, and the cloth where they meet.
- Press or drag in the strips to move a thread, and the cloth changes as you go.
- The cloth is drawn as threads going over and under, so it looks like what you'd get.
- Start from a pattern with a name, then make it your own.
Avoid: a picture of cloth that doesn't follow from the draft, squares with no names for what they are, a grid too small for a finger.
Done: a weaver can sit down and thread the loom from it.
Also: loom, weave pattern, twill, herringbone, tartan, textile design
Stage: half 700
```html
<style>
/*kit*/
/*btn*/
/*sr*/
.u-weave { --w: 27rem; } .u-weave .draft { display: grid; grid-template-columns: calc(var(--n) * var(--c)) calc(4 * var(--c)); gap: 8px; margin: 14px 0; --c: calc((100cqw - 8px) / (var(--n) + 4)); } .u-weave .hold { container-type: inline-size; } .u-weave svg { touch-action: none; border-radius: 3px; cursor: pointer; } .u-weave .cloth { cursor: default; background: #17191c; } .u-weave .strip { background: #fff; border: 2px solid #17191c; } .u-weave .strip path { stroke: #17191c; stroke-opacity: .22; stroke-width: .04; } .u-weave .strip rect { fill: #17191c; } .u-weave .strip .here { fill: none; stroke: #2f55e0; stroke-width: .16; opacity: 0; } .u-weave .strip:focus-visible .here { opacity: 1; } .u-weave .names { display: flex; flex-wrap: wrap; gap: 6px; } .u-weave .names .u-btn { --pad: 11px; } .u-weave .yarn { display: flex; flex-wrap: wrap; gap: 14px 30px; } .u-weave .yarn fieldset { display: flex; align-items: center; gap: 10px; } .u-weave .yarn legend { margin-bottom: 9px; font-size: 1rem; line-height: 1.4; font-weight: 600; letter-spacing: 0; } .u-weave .yarn input { appearance: none; width: 32px; height: 32px; margin: 0; background: var(--is); border: 2px solid #17191c; border-radius: 50%; cursor: pointer; } .u-weave .yarn input:checked { box-shadow: 0 0 0 3px var(--u-ground), 0 0 0 6px var(--u-ink); } .u-weave .yarn input:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 7px; }
</style>
<section class="u-box u-weave"><h3></h3><div class="hold"><div class="draft"><svg class="strip" tabindex="0" role="application"></svg><svg class="strip" tabindex="0" role="application"></svg><svg class="cloth" role="img" aria-label="The cloth this makes"></svg><svg class="strip" tabindex="0" role="application"></svg></div></div><p role="status" class="u-sr"></p><div class="names"></div><div class="yarn" style="margin-top:14px"></div></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-weave'), draft = root.querySelector('.draft'), [top_, tie_, cloth, side] = draft.children, say = root.querySelector('[role=status]'), names = root.querySelector('.names'), title = root.querySelector('h3'), yarns = { Red: '#d1391b', Blue: '#2f55e0', Yellow: '#f8b62b', White: '#fffaf0', Green: '#16794a' };
const pairs = [[0, 1], [1, 2], [2, 3], [3, 0]], along = list => Array.from({ length: 16 }, (_, i) => list[i % list.length]), made = { Plain: [[0, 1, 2, 3], [0, 1], [[0, 2], [1, 3], [0, 2], [1, 3]]], Twill: [[0, 1, 2, 3], [0, 1, 2, 3], pairs], Herringbone: [[0, 1, 2, 3, 0, 1, 2, 3, 1, 0, 3, 2, 1, 0, 3, 2], [0, 1, 2, 3], pairs], Diamonds: [[0, 1, 2, 3, 2, 1], [0, 1, 2, 3, 2, 1], pairs] };
let n = root.clientWidth < 380 ? 10 : 16, thread, pedal, tie, down = '#fffaf0', across = '#d1391b'; const at = [[0, 0], [0, 0], [0, 0]], cell = (x, y) => `<rect x="${x + .12}" y="${y + .12}" width=".76" height=".76" rx=".14"/>`, lines = (w, h) => `<path d="${Array.from({ length: w - 1 }, (_, i) => `M${i + 1} 0V${h}`).join('')}${Array.from({ length: h - 1 }, (_, i) => `M0 ${i + 1}H${w}`).join('')}"/>`, here = ([x, y]) => `<rect class="here" x="${x + .08}" y="${y + .08}" width=".84" height=".84"/>`;
const show = () => { draft.style.setProperty('--n', n); for (const [svg, w, h] of [[top_, n, 4], [tie_, 4, 4], [cloth, n, n], [side, 4, n]]) svg.setAttribute('viewBox', `0 0 ${w} ${h}`); at[0][1] = thread[at[0][0]]; at[2][0] = pedal[at[2][1]];
  top_.innerHTML = lines(n, 4) + thread.slice(0, n).map((s, i) => cell(i, s)).join('') + here(at[0]); side.innerHTML = lines(4, n) + pedal.slice(0, n).map((t, j) => cell(t, j)).join('') + here(at[2]); tie_.innerHTML = lines(4, 4) + tie.flatMap((shafts, t) => shafts.map(s => cell(t, s))).join('') + here(at[1]);
  let out = ''; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) out += tie[pedal[j]].includes(thread[i]) ? `<rect x="${i + .07}" y="${j - .03}" width=".86" height="1.06" fill="${down}"/>` : `<rect x="${i - .03}" y="${j + .07}" width="1.06" height=".86" fill="${across}"/>`; cloth.innerHTML = out; };
const pick = name => { const [a, b, c] = made[name]; thread = along(a); pedal = along(b); tie = c.map(x => [...x]); title.textContent = name; for (const b of names.children) b.ariaPressed = b.textContent === name; show(); }, mine = () => { title.textContent = 'One of your own'; for (const b of names.children) b.ariaPressed = false; show(); };
const set = (k, x, y, flip) => { x = Math.max(0, Math.min((k ? 4 : n) - 1, x)); y = Math.max(0, Math.min((k === 2 ? n : 4) - 1, y)); at[k] = [x, y]; if (k === 0) { if (thread[x] === y) return show(); thread[x] = y; say.textContent = `Thread ${x + 1} goes through shaft ${4 - y}`; } if (k === 2) { if (pedal[y] === x) return show(); pedal[y] = x; say.textContent = `Row ${y + 1} uses pedal ${x + 1}`; } if (k === 1) { if (!flip) return show(); tie[x] = tie[x].includes(y) ? tie[x].filter(s => s !== y) : [...tie[x], y]; say.textContent = `Pedal ${x + 1} ${tie[x].includes(y) ? 'lifts' : 'leaves'} shaft ${4 - y}`; } mine(); };
[top_, tie_, side].forEach((svg, k) => { svg.ariaLabel = ['Threads. Left and right choose one, up and down move it.', 'Pedals and shafts. Arrow keys move, space ties or unties.', 'Rows. Up and down choose one, left and right change its pedal.'][k]; const go = (event, flip) => { const r = svg.getBoundingClientRect(); set(k, Math.floor((event.clientX - r.x) / r.width * (k ? 4 : n)), Math.floor((event.clientY - r.y) / r.height * (k === 2 ? n : 4)), flip); }; drag(svg, event => k !== 1 && go(event), event => go(event, true));
  svg.addEventListener('keydown', event => { const [dx, dy] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key] ?? [0, 0]; if (k === 1 && (event.key === ' ' || event.key === 'Enter')) { event.preventDefault(); return set(1, ...at[1], true); } if (!dx && !dy) return; event.preventDefault(); const [x, y] = at[k], nx = Math.max(0, Math.min((k ? 4 : n) - 1, x + dx)), ny = Math.max(0, Math.min((k === 2 ? n : 4) - 1, y + dy)); if (k === 0 && dx) { at[0] = [nx, thread[nx]]; say.textContent = `Thread ${nx + 1}, shaft ${4 - thread[nx]}`; show(); } else if (k === 2 && dy) { at[2] = [pedal[ny], ny]; say.textContent = `Row ${ny + 1}, pedal ${pedal[ny] + 1}`; show(); } else set(k, nx, ny); }); });
names.innerHTML = Object.keys(made).map(m => `<button type="button" class="u-btn">${m}</button>`).join(''); names.addEventListener('click', event => { if (event.target.matches('button')) pick(event.target.textContent); });
root.querySelector('.yarn').innerHTML = ['Across', 'Down'].map((w, k) => `<fieldset><legend>${w}</legend>${Object.entries(yarns).map(([c, hex]) => `<input type="radio" name="u-yarn-${k}" aria-label="${c}" value="${hex}" style="--is:${hex}"${hex === (k ? down : across) ? ' checked' : ''}>`).join('')}</fieldset>`).join(''); root.querySelector('.yarn').addEventListener('change', event => { if (event.target.name.endsWith('0')) across = event.target.value; else down = event.target.value; show(); });
pick('Herringbone'); new ResizeObserver(() => requestAnimationFrame(() => { const now = root.clientWidth < 380 ? 10 : 16; if (now !== n) { n = now; at[0][0] = Math.min(at[0][0], n - 1); at[2][1] = Math.min(at[2][1], n - 1); show(); } })).observe(root);
</script>
```
