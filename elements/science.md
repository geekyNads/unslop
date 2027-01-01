---
title: Science
order: 37
group: Reading and media
intro: Things you find out by moving them.
ink: maroon
cover: light-mixer 560
---

## Function plotter
Type a sum, get a shape.
> Build the graph page for a maths teacher who's fed up with expensive calculators.
- The line changes while you type.
- It understands x, brackets, powers, sin, cos and sqrt.
- When it doesn't, it says which bit, and keeps the last good line.
- Move along the line to read it off.
Avoid: a colour for every quadrant, a keypad of symbols, red while you're halfway through.
Done: someone types sin(x) times x and says "ooh".
Also: graphing calculator, equation, curve, maths
Stage: half 540
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-plot { --w: 32rem; } .u-plot .u-label { font-size: 1rem; } .u-plot label { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 10px; font-size: 1.5rem; font-weight: 800; } .u-plot .u-input { font-size: 1.25rem; font-weight: 650; } .u-plot svg { height: 280px; margin: 12px 0 8px; background: #fffaf0; border: 1px solid #17191c; border-radius: var(--u-r-panel); touch-action: pan-y; } .u-plot svg text { font: 600 15px var(--u-font); fill: #17191c; } .u-plot p { min-height: 1.4em; } .u-plot footer { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
</style>
<section class="u-box u-plot"><label>y =<input class="u-input" value="x * sin(x)" autocomplete="off" autocapitalize="off" spellcheck="false"></label><svg role="img"></svg><p role="status"></p><footer><button type="button" class="u-btn">x^2 / 4 - 3</button><button type="button" class="u-btn">4 * cos(2x)</button><button type="button" class="u-btn">sqrt(x + 5)</button></footer></section>
<script>
const parse = text => { const t = text.toLowerCase().replace(/\s/g, '').match(/\d+\.?\d*|[a-z]+|[-+*/^()]|./g) ?? []; let i = 0; const fns = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt, abs: Math.abs }, fail = w => { throw Error(w); }; const sum = () => { let a = times(); while ('+-'.includes(t[i] ?? '?')) { const op = t[i++], l = a, r = times(); a = x => op === '+' ? l(x) + r(x) : l(x) - r(x); } return a; }, times = () => { let a = sign(); while (t[i] && /^([*/(]|\d.*|[a-z]+)$/.test(t[i])) { const op = '*/'.includes(t[i]) ? t[i++] : '*', l = a, r = sign(); a = x => op === '*' ? l(x) * r(x) : l(x) / r(x); } return a; }, sign = () => { if (t[i] === '-') { i++; const a = sign(); return x => -a(x); } const a = one(); if (t[i] !== '^') return a; i++; const b = sign(); return x => a(x) ** b(x); }, one = () => { const w = t[i++]; if (w === undefined) fail('There’s a bit missing at the end'); if (/^\d/.test(w)) return () => +w; if (w === 'x') return x => x; if (w === 'pi') return () => Math.PI; if (w === '(') { const a = sum(); if (t[i++] !== ')') fail('A bracket’s still open'); return a; } if (fns[w]) { const a = one(); return x => fns[w](a(x)); } fail(`I don’t know what “${w}” is`); }; const all = sum(); if (i < t.length) fail(`I don’t know what to do with “${t[i]}”`); return all; };
const root = document.querySelector('.u-plot'), box = root.querySelector('input'), svg = root.querySelector('svg'), say = root.querySelector('p'); let f, at = 2.03; const show = () => { const w = svg.clientWidth, s = 26, px = x => w / 2 + x * s, py = y => 140 - y * s, most = Math.ceil(w / 2 / s); let d = '', pen = false; for (let i = 0; i <= w; i += 2) { const y = py(f((i - w / 2) / s)); if (!Number.isFinite(y) || Math.abs(y) > 900) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${i} ${y.toFixed(1)}`; pen = true; } const y = f(at); svg.setAttribute('viewBox', `0 0 ${w} 280`); svg.innerHTML = `<path stroke="#d9d2c0" d="${Array.from({ length: most * 2 + 1 }, (_, i) => `M${px(i - most)} 0v280`).join('')}${Array.from({ length: 11 }, (_, i) => `M0 ${py(i - 5)}h${w}`).join('')}"/><path stroke="#17191c" stroke-width="2" d="M${w / 2} 0v280M0 140h${w}"/><text x="${px(5)}" y="158" text-anchor="middle">5</text><text x="${w / 2 + 7}" y="${py(5) + 5}">5</text><path fill="none" stroke="#7b1832" stroke-width="4" stroke-linejoin="round" d="${d}"/>${Number.isFinite(y) ? `<circle cx="${px(at)}" cy="${py(y)}" r="8" fill="#f8b62b" stroke="#17191c" stroke-width="3"/>` : ''}`; say.textContent = Number.isFinite(y) ? `When x is ${at.toFixed(1)}, y is ${y.toFixed(2)}` : `There’s nothing at ${at.toFixed(1)}`; svg.ariaLabel = `y = ${box.value}`; };
const read = () => { try { f = parse(box.value); show(); } catch (error) { say.textContent = error.message; } }; box.addEventListener('input', read); root.querySelector('footer').addEventListener('click', event => { if (event.target.matches('button')) { box.value = event.target.textContent; read(); } }); svg.addEventListener('pointermove', event => { const r = svg.getBoundingClientRect(); at = Math.round((event.clientX - r.x - r.width / 2) / 26 * 10) / 10; show(); }); f = parse(box.value); new ResizeObserver(show).observe(box);
</script>
```

## Unit converter
Five miles, in every way you might want it.
> Build the conversion page for a school science technician.
- Type in any row and all the others change.
- There's a row for something you can picture, like football pitches.
- It rounds the way a person would. Nobody needs 8.04672.
- Three kinds: how long, how heavy, how hot.
Avoid: two drop-downs and an equals sign, eleven decimal places, a "Convert" button.
Done: nobody asks how many grams in an ounce again.
Also: measurement, metric, imperial, conversion
Stage: 500
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-units .kinds { display: flex; gap: 6px; margin-bottom: 14px; } .u-units .kinds .u-btn { flex: 1; --pad: 6px; } .u-units label { display: grid; grid-template-columns: 7.5rem 1fr; align-items: center; gap: 12px; padding: 5px 0; font-weight: 600; } .u-units .u-input { text-align: left; font-size: 1.25rem; font-weight: 750; letter-spacing: -.02em; } .u-units p { margin-top: 14px; min-height: 2.8em; font-size: 1.125rem; font-weight: 700; line-height: 1.25; }
</style>
<section class="u-box u-units"><div class="kinds" role="group" aria-label="What are you measuring?"></div><div class="rows"></div><p role="status"></p></section>
<script>
const line = k => [x => x * k, y => y / k], kinds = { Long: { start: 8046.72, rows: [['Miles', ...line(1 / 1609.344)], ['Kilometres', ...line(.001)], ['Metres', ...line(1)], ['Feet', ...line(3.28084)]], picture: m => m > 300 ? `${near(m / 105)} football pitches, end to end.` : m > 3 ? `${near(m / 11.2)} double-decker buses, nose to tail.` : `${near(m / .21)} pencils in a row.` }, Heavy: { start: 453.592, rows: [['Kilograms', ...line(.001)], ['Grams', ...line(1)], ['Pounds', ...line(.00220462)], ['Ounces', ...line(.035274)]], picture: g => g > 9000 ? `${near(g / 4500)} cats.` : `${near(g / 150)} apples, more or less.` }, Hot: { start: 180, rows: [['Celsius', c => c, c => c], ['Fahrenheit', c => c * 1.8 + 32, f => (f - 32) / 1.8], ['Gas mark', c => (c - 121) / 14, g => g * 14 + 121], ['Kelvin', c => c + 273.15, k => k - 273.15]], picture: c => c > 230 ? 'A pizza oven would do that.' : c > 140 ? 'About right for a cake.' : c > 60 ? 'You couldn’t hold it.' : c > 30 ? 'A bath.' : c > 0 ? 'A day out.' : 'Ice.' } }, near = n => n < 10 ? String(+n.toFixed(1)) : Math.round(n).toLocaleString('en-GB'), tidy = n => Number.isFinite(n) ? String(+n.toPrecision(Math.abs(n) >= 1000 ? 4 : 3)) : '';
const root = document.querySelector('.u-units'), tabs = root.querySelector('.kinds'), box = root.querySelector('.rows'); let kind = 'Long', base; tabs.innerHTML = Object.keys(kinds).map(k => `<button type="button" class="u-btn">${k}</button>`).join('');
const fill = not => { [...box.querySelectorAll('input')].forEach((input, i) => { if (i !== not) input.value = tidy(kinds[kind].rows[i][1](base)); }); root.querySelector('p').textContent = Number.isFinite(base) ? kinds[kind].picture(base) : 'Type a number'; }, open = k => { kind = k; base = kinds[k].start; for (const b of tabs.children) b.ariaPressed = b.textContent === k; box.innerHTML = kinds[k].rows.map(([name], i) => `<label>${name}<input class="u-input" inputmode="decimal" data-i="${i}" autocomplete="off"></label>`).join(''); fill(); };
box.addEventListener('input', event => { const i = +event.target.dataset.i, n = parseFloat(event.target.value.replace(',', '')); base = Number.isNaN(n) ? NaN : kinds[kind].rows[i][2](n); fill(i); }); tabs.addEventListener('click', event => { if (event.target.matches('button')) open(event.target.textContent); }); open('Long');
</script>
```

## Logic gates
Two switches, one lamp, and a rule in between.
> Build the first lesson in how computers decide things.
- Flip a switch and the wire lights up as far as it gets.
- The rule is written as a sentence: "Both have to be on".
- Changing the gate changes the shape, the way it's drawn in books.
- All four ways it can go are listed, and the one you're in is marked.
Avoid: noughts and ones with no switches, a circuit board, neon.
Done: they work out "either but not both" by themselves.
Also: AND, OR, XOR, truth table, boolean, digital electronics
Stage: half 540
```html
<style>
/*kit*/
/*btn*/
.u-logic { --w: 28rem; } .u-logic svg { margin: 12px 0; } .u-logic g[role] { cursor: pointer; } .u-logic g[role]:focus-visible { outline: 3px solid transparent; } .u-logic g[role]:focus-visible rect { stroke: #2f55e0; stroke-width: 6; } .u-logic .kinds { display: flex; flex-wrap: wrap; gap: 6px; } .u-logic ul { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 12px; } .u-logic li { padding: 7px 4px; text-align: center; line-height: 1.2; border: 1px solid var(--u-line); border-radius: 8px; } .u-logic li.on { font-weight: 750; color: #17191c; background: #f8b62b; border-color: #17191c; }
</style>
<section class="u-box u-logic"><h3 role="status"></h3><svg viewBox="0 0 420 180" role="group" aria-label="Circuit"></svg><div class="kinds" role="group" aria-label="Rule"></div><ul></ul></section>
<script>
const gates = { And: ['Both have to be on', (a, b) => a && b, 'M170 34h44q46 6 46 56t-46 56h-44z'], Or: ['One will do, or both', (a, b) => a || b, 'M160 34h32q48 4 76 56-28 52-76 56h-32q26-56 0-112z'], 'Either, not both': ['One, but not the two of them', (a, b) => a !== b, 'M166 34h26q48 4 76 56-28 52-76 56h-26q26-56 0-112zM150 34q26 56 0 112'], Neither: ['Only when they’re both off', (a, b) => !a && !b, 'M160 34h24q44 4 66 56-22 52-66 56h-24q26-56 0-112zM252 90a8 8 0 1 0 16 0a8 8 0 1 0-16 0'] }, root = document.querySelector('.u-logic'), svg = root.querySelector('svg'), kinds = root.querySelector('.kinds'); let kind = 'And', on = [true, false]; kinds.innerHTML = Object.keys(gates).map(k => `<button type="button" class="u-btn">${k}</button>`).join('');
const show = focus => { const [text, rule, shape] = gates[kind], lit = rule(...on), wire = yes => `stroke="#17191c" stroke-width="13"/><path fill="none" stroke="${yes ? '#f8b62b' : '#cfd4da'}" stroke-width="7"`, line = (d, yes) => `<path fill="none" d="${d}" ${wire(yes)} d="${d}"/>`; svg.innerHTML = `${line('M70 62h108', on[0])}${line('M70 118h108', on[1])}${line('M256 90h84', lit)}<path fill="#fffaf0" stroke="#17191c" stroke-width="5" stroke-linejoin="round" d="${shape}"/>${[62, 118].map((y, i) => `<g role="switch" tabindex="0" data-i="${i}" aria-checked="${on[i]}" aria-label="Switch ${i + 1}"><rect x="8" y="${y - 20}" width="72" height="40" rx="10" fill="${on[i] ? '#f8b62b' : '#fff'}" stroke="#17191c" stroke-width="4"/><circle cx="${on[i] ? 60 : 28}" cy="${y}" r="13" fill="#17191c"/></g>`).join('')}<g stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="${lit ? '#f8b62b' : '#fff'}" d="M350 104a32 32 0 1 1 42 0v14h-42z"/><path fill="#8b9097" d="M352 118h38v18h-38z"/>${lit ? '<path d="M371 34V18M412 58l10-6M330 58l-12-6"/>' : ''}</g>`; root.querySelector('h3').textContent = text; for (const b of kinds.children) b.ariaPressed = b.textContent === kind; const say = v => v ? 'on' : 'off'; root.querySelector('ul').innerHTML = [[false, false], [true, false], [false, true], [true, true]].map(p => `<li class="${p.join() === on.join() ? 'on' : ''}">${p.map(say).join(', ')}<br>${rule(...p) ? 'lit' : 'dark'}</li>`).join(''); if (focus !== undefined) svg.querySelector(`[data-i="${focus}"]`).focus(); };
const flip = i => { on[i] = !on[i]; show(i); }; svg.addEventListener('click', event => { const i = event.target.closest('g[role]')?.dataset.i; if (i) flip(+i); }); svg.addEventListener('keydown', event => { if (event.target.dataset.i && (event.key === ' ' || event.key === 'Enter')) { event.preventDefault(); flip(+event.target.dataset.i); } }); kinds.addEventListener('click', event => { if (event.target.matches('button')) { kind = event.target.textContent; show(); } }); show();
</script>
```

## Binary counter
Eight cards, and every number up to 255.
> Build the "how computers count" exhibit for a science museum.
- Each card is worth twice the one to its right, and says so.
- Turn cards over to add them up.
- "One more" shows the ripple when a lot turn at once.
- It says what letter that number is, because that's how messages work.
Avoid: green falling digits, ones and noughts in a wall, a quiz.
Done: a ten-year-old writes their name in it.
Also: bits, byte, base two, ASCII, place value
Stage: half 400
```html
<style>
/*kit*/
/*btn*/
.u-bits { --w: 30rem; } .u-bits .eight { display: grid; grid-template-columns: repeat(8, 1fr); gap: 5px; margin: 16px 0; } .u-bits .eight button { display: grid; align-content: space-between; justify-items: center; min-width: 0; height: 92px; padding: 9px 0 8px; font: 700 1rem/1 var(--u-font); color: #fff; background: #7b1832; border: 2px solid #17191c; border-radius: 8px; cursor: pointer; transition: background .15s, color .15s; } .u-bits .eight b { font-size: 2rem; font-weight: 850; line-height: 1; } .u-bits .eight [aria-pressed="true"] { color: #17191c; background: #f8b62b; } .u-bits footer { display: flex; align-items: center; gap: 8px; } .u-bits footer p { margin-left: 6px; line-height: 1.25; }
</style>
<section class="u-box u-bits"><b class="u-big" role="status"></b><div class="eight" role="group" aria-label="Cards"></div><footer><button type="button" class="u-btn main">One more</button><button type="button" class="u-btn">One less</button><p></p></footer></section>
<script>
const root = document.querySelector('.u-bits'), row = root.querySelector('.eight'), [more, less] = root.querySelectorAll('footer button'), worth = [128, 64, 32, 16, 8, 4, 2, 1]; let n = 75, busy = false; row.innerHTML = worth.map(w => `<button type="button" aria-label="${w}"><b></b>${w}</button>`).join(''); const cards = [...row.children];
const paint = v => cards.forEach((b, i) => { const on = !!(v & worth[i]); b.ariaPressed = on; b.firstChild.textContent = on ? 1 : 0; }), show = () => { paint(n); root.querySelector('.u-big').textContent = n; const c = String.fromCharCode(n); root.querySelector('p').textContent = /[A-Za-z]/.test(c) ? `In a message, that’s ${c === c.toUpperCase() ? 'a big' : 'a little'} ${c}` : n === 32 ? 'In a message, that’s a space' : `${worth.filter(w => n & w).join(' + ') || 'Nothing at all'}`; };
const step = async by => { if (busy) return; busy = true; const to = (n + by + 256) % 256; let v = n; for (let i = 7; i >= 0; i--) { if ((v ^ to) & worth[i]) { v ^= worth[i]; paint(v); await new Promise(done => setTimeout(done, 90)); } } n = to; busy = false; show(); }; row.addEventListener('click', event => { const i = cards.indexOf(event.target.closest('button')); if (i >= 0) { n ^= worth[i]; show(); } }); more.addEventListener('click', () => step(1)); less.addEventListener('click', () => step(-1)); show();
</script>
```

## Light mixer
Red and green make yellow. Honestly.
> Build the lighting desk practice for a school play.
- Three lamps shine on one wall, and you turn each one up or down.
- Where they cross you see the mix, and it's named.
- It isn't paint, and it says so when you get to yellow.
- The colour's code is there to copy down.
Avoid: a colour wheel, a rainbow, a square swatch with no lamps.
Done: the moon scene is finally blue.
Also: RGB, additive colour, stage lights, colour theory
Stage: 540
```html
<style>
/*kit*/
/*range*/
.u-lamps .wall { position: relative; height: 230px; background: #17191c; border-radius: 14px; overflow: hidden; isolation: isolate; } .u-lamps .wall i { position: absolute; left: 50%; top: var(--y); width: 146px; height: 146px; margin-left: var(--x); background: var(--k); border-radius: 50%; mix-blend-mode: screen; } .u-lamps h3 { min-height: 1.1em; margin: 14px 0 2px; } .u-lamps p { min-height: 1.4em; margin-bottom: 10px; } .u-lamps label { display: grid; grid-template-columns: 4rem 1fr; align-items: center; font-weight: 650; }
</style>
<section class="u-box u-lamps"><div class="wall" aria-hidden="true"><i style="--x: -73px; --y: 8px"></i><i style="--x: -118px; --y: 76px"></i><i style="--x: -28px; --y: 76px"></i></div><h3 role="status"></h3><p></p><div class="sliders"></div></section>
<script>
const names = ['Red', 'Green', 'Blue'], root = document.querySelector('.u-lamps'), lamps = root.querySelectorAll('i'), box = root.querySelector('.sliders'); let v = [255, 205, 30]; box.innerHTML = names.map((n, i) => `<label>${n}<span class="u-range"><input type="range" min="0" max="255" value="${v[i]}"></span></label>`).join(''); const bars = [...box.querySelectorAll('input')];
const name = ([r, g, b]) => { const most = Math.max(r, g, b), least = Math.min(r, g, b); if (most < 40) return ['Lights out', 'Somebody fetch a torch.']; if (least > 200) return ['White', 'All three, full up. Yes, really.']; if (most - least < 34) return ['Grey', 'White, but not trying.']; const on = [r, g, b].map(c => c > most * .55); const key = on.map(Number).join(''); return { 100: g > most * .28 ? ['Orange', 'Mostly red, with a bit of green.'] : ['Red', 'Only one lamp doing any work.'], '010': ['Green', 'Good for a witch.'], '001': r > most * .3 ? ['Violet', 'Blue, with some red creeping in.'] : ['Blue', 'That’s your moonlight.'], 110: ['Yellow', 'Red and green light. It isn’t paint.'], 101: ['Pink', 'Red and blue. The panto dame’s colour.'], '011': ['Sea blue', 'Green and blue. Underwater, that is.'], 111: ['Nearly white', 'With a bit of a tint.'] }[key]; };
const show = () => { v = bars.map(b => +b.value); bars.forEach(b => b.parentNode.style.setProperty('--at', b.value / 255)); lamps.forEach((l, i) => l.style.setProperty('--k', `rgb(${v.map((c, k) => k === i ? c : 0).join(' ')})`)); const [a, b] = name(v); root.querySelector('h3').textContent = `${a}, #${v.map(c => c.toString(16).padStart(2, '0')).join('')}`; root.querySelector('p').textContent = b; }; box.addEventListener('input', show); show();
</script>
```

## Wave interference
Two stones in a pond.
> Build the ripple tank for a physics lesson with no ripple tank.
- Two things dip in the water and the rings cross.
- Drag either one and the pattern moves with it.
- Where they cancel it goes flat, and there are lines of flat.
- Slower dips make wider rings. There's one slider for that.
Avoid: a smooth rainbow map, grid lines, a formula first.
Done: someone finds the flat lines and tells everybody.
Also: ripple tank, superposition, physics, diffraction
Stage: half 500
```html
<style>
/*kit*/
/*range*/
.u-pond { --w: 28rem; } .u-pond .tank { position: relative; border: 3px solid #17191c; border-radius: 14px; overflow: hidden; } .u-pond canvas { display: block; width: 100%; image-rendering: pixelated; } .u-pond .tank button { position: absolute; left: var(--x); top: var(--y); width: 44px; height: 44px; margin: -22px; padding: 0; background: #f8b62b; border: 4px solid #17191c; border-radius: 50%; cursor: grab; touch-action: none; } .u-pond .tank button:focus-visible { outline: 3px solid #fff; } .u-pond h3 { margin: 14px 0 6px; } .u-pond label { display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: center; font-weight: 650; }
</style>
<section class="u-box u-pond"><div class="tank"><canvas width="224" height="136" role="img" aria-label="Two sets of rings crossing"></canvas><button type="button" aria-label="First dipper"></button><button type="button" aria-label="Second dipper"></button></div><h3 role="status"></h3><label>Slower<span class="u-range"><input type="range" min="7" max="26" value="13"></span></label></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-pond'), tank = root.querySelector('.tank'), canvas = root.querySelector('canvas'), pen = canvas.getContext('2d'), image = pen.createImageData(224, 136), slider = root.querySelector('input'), knobs = [...tank.querySelectorAll('button')], at = [[78, 70], [146, 70]], still = matchMedia('(prefers-reduced-motion: reduce)').matches, inks = [[18, 36, 102], [47, 85, 224], [142, 203, 245], [255, 255, 255]];
const draw = now => { const long = +slider.value, t = still ? 0 : now / 1000 * 5; for (let y = 0, i = 0; y < 136; y++) for (let x = 0; x < 224; x++, i += 4) { let h = 0; for (const [a, b] of at) h += Math.sin(Math.hypot(x - a, y - b) / long * 6.283 - t); const k = inks[h > 1.1 ? 3 : h > .3 ? 2 : h > -1 ? 1 : 0]; image.data[i] = k[0]; image.data[i + 1] = k[1]; image.data[i + 2] = k[2]; image.data[i + 3] = 255; } pen.putImageData(image, 0, 0); requestAnimationFrame(draw); };
const show = () => { knobs.forEach((b, i) => { b.style.setProperty('--x', `${at[i][0] / 2.24}%`); b.style.setProperty('--y', `${at[i][1] / 1.36}%`); }); slider.parentNode.style.setProperty('--at', (slider.value - 7) / 19); const apart = Math.hypot(at[0][0] - at[1][0], at[0][1] - at[1][1]) / slider.value, lines = Math.floor(apart + .5) * 2; root.querySelector('h3').textContent = lines ? `${lines} lines where it goes flat` : 'Too close. They act like one'; };
knobs.forEach((b, i) => { let from; const move = (x, y) => { at[i] = [Math.max(10, Math.min(214, x)), Math.max(10, Math.min(126, y))]; show(); }; drag(b, (event, down) => { const k = 224 / canvas.clientWidth; move(from[0] + (event.clientX - down.clientX) * k, from[1] + (event.clientY - down.clientY) * k); }, () => { from = at[i]; }); b.addEventListener('keydown', event => { const by = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[event.key]; if (by) { event.preventDefault(); move(at[i][0] + by[0], at[i][1] + by[1]); } }); }); slider.addEventListener('input', show); show(); requestAnimationFrame(draw);
</script>
```

## Pendulum
A weight, a string, and how long it takes.
> Build the swinging experiment for a physics page that has to work on a phone.
- Pull it to one side and let go.
- A longer string is slower. That's the only thing that changes it.
- It says how long there and back takes, from the real sum.
- You can swap the weight for a heavier one, and watch nothing happen.
Avoid: a graph next to it, a swing that never stops, a grandfather clock.
Done: they don't believe the bit about the weight, and try it twice.
Also: swing, gravity, period, simple harmonic motion
Stage: 540
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-swing { --w: 19rem; } .u-swing svg { height: 290px; overflow: visible; touch-action: none; cursor: grab; } .u-swing h3 { margin: 6px 0 10px; } .u-swing label { display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: center; font-weight: 650; } .u-swing .u-btn { margin-top: 10px; }
</style>
<section class="u-box u-swing"><svg viewBox="0 0 300 290" role="img" aria-label="A pendulum"></svg><h3 role="status"></h3><label>String<span class="u-range"><input type="range" min="20" max="100" value="70"></span></label><button type="button" class="u-btn"></button></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-swing'), svg = root.querySelector('svg'), slider = root.querySelector('input'), button = root.querySelector('button'); let angle = .62, speed = 0, held = false, heavy = false, last;
const show = () => { const long = slider.value * 2.2, x = 150 + Math.sin(angle) * long, y = 18 + Math.cos(angle) * long, r = heavy ? 30 : 20; svg.innerHTML = `<path fill="none" stroke="#17191c33" stroke-width="3" stroke-dasharray="4 8" d="M150 18V${18 + long + 34}"/><g stroke="#17191c" stroke-width="4" stroke-linecap="round"><path stroke-width="9" d="M60 14h180"/><path d="M150 18 ${x} ${y}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${heavy ? '#17191c' : '#f8b62b'}"/><circle cx="150" cy="18" r="5" fill="#fff"/></g>${heavy ? `<text x="${x}" y="${y + 6}" text-anchor="middle" fill="#fff" style="font: 800 17px var(--u-font)">5 kg</text>` : ''}`; };
const words = () => { const t = 2 * Math.PI * Math.sqrt(slider.value / 100 / 9.81); root.querySelector('h3').textContent = `${t.toFixed(1)} seconds, there and back`; slider.parentNode.style.setProperty('--at', (slider.value - 20) / 80); button.textContent = heavy ? 'Back to the light one' : 'Try a heavy one'; }, tick = now => { const dt = Math.min(.03, (now - (last ?? now)) / 1000); last = now; if (!held) { speed += -9.81 / (slider.value / 100) * Math.sin(angle) * dt; speed *= 1 - .05 * dt; angle += speed * dt; } show(); requestAnimationFrame(tick); };
drag(svg, event => { const b = svg.getBoundingClientRect(), k = 300 / b.width; angle = Math.max(-1.2, Math.min(1.2, Math.atan2((event.clientX - b.x) * k - 150, Math.max(10, (event.clientY - b.y) * (290 / b.height) - 18)))); speed = 0; }, () => { held = true; }, () => { held = false; }); slider.addEventListener('input', words); button.addEventListener('click', () => { heavy = !heavy; words(); }); words(); requestAnimationFrame(tick);
</script>
```

## Molecule
Turn it round and see where the bits are.
> Build the "what's in it" page for a tea merchant with a chemistry degree.
- Drag it, or use the arrow keys, and it turns.
- Each kind of atom has a colour and a letter, never just a colour.
- Nearer ones are bigger and in front.
- What it's made of is counted up in words.
Avoid: shiny balls, a spin you can't stop, a formula with no explanation.
Done: people turn caffeine flat and say "it's flat!"
Also: chemistry, atoms, ball and stick, 3D structure
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-atoms svg { height: 280px; touch-action: none; cursor: grab; } .u-atoms svg:focus-visible { outline: 3px solid #2f55e0; border-radius: 12px; } .u-atoms svg text { font: 800 15px var(--u-font); text-anchor: middle; } .u-atoms p { min-height: 2.8em; margin: 4px 0 12px; } .u-atoms div { display: flex; gap: 6px; } .u-atoms .u-btn { flex: 1; --pad: 6px; }
</style>
<section class="u-box u-atoms"><h3 role="status"></h3><svg viewBox="-160 -140 320 280" tabindex="0" role="application" aria-label="Molecule. Turn it with the arrow keys"></svg><p></p><div role="group" aria-label="Which one"></div></section>
<script>
/*drag-js*/
const read = t => t.split(' ').map(a => { const [k, ...at] = a.split(','); return [k, ...at.map(Number)]; }), all = { Water: ['It bends in the middle', read('O,0,-.3,0 H,.76,.29,0 H,-.76,.29,0'), 74], Alcohol: ['The drinking sort', read('C,-1.2,.25,0 C,.05,-.6,0 O,1.2,.25,0 H,2,-.3,0 H,-2.1,-.4,0 H,-1.22,.88,.89 H,-1.22,.88,-.89 H,.07,-1.24,.89 H,.07,-1.24,-.89'), 52], Caffeine: ['What tea’s for', read('O,.47,2.57,0 O,-3.13,-.44,0 N,-.97,-1.31,0 N,2.22,.14,0 N,-1.35,1.08,0 N,1.41,-1.94,0 C,.86,.26,0 C,.39,-1.03,0 C,.03,1.42,0 C,-1.91,-.25,0 C,2.5,-1.2,0 C,-1.43,-2.7,0 C,3.19,1.21,0 C,-2.3,2.19,0 H,3.52,-1.58,0 H,-1.05,-3.2,-.89 H,-2.52,-2.76,0 H,-1.04,-3.2,.9 H,4.2,.78,0 H,3.05,1.81,-.9 H,3.05,1.81,.9 H,-1.81,3.17,0 H,-2.93,2.1,.89 H,-2.93,2.1,-.88'), 33] }, inks = { C: ['#17191c', '#fff', .3, 'carbon'], H: ['#fff', '#17191c', .2, 'hydrogen'], O: ['#f2542d', '#17191c', .3, 'oxygen'], N: ['#2f55e0', '#fff', .3, 'nitrogen'] };
const root = document.querySelector('.u-atoms'), svg = root.querySelector('svg'), box = root.querySelector('div'); let on = 'Caffeine', yaw = .7, tip = .5, was; box.innerHTML = Object.keys(all).map(k => `<button type="button" class="u-btn">${k}</button>`).join('');
const show = () => { const [, atoms, k] = all[on], spun = atoms.map(([e, x, y, z]) => { const a = x * Math.cos(yaw) + z * Math.sin(yaw), b = -x * Math.sin(yaw) + z * Math.cos(yaw), c = y * Math.cos(tip) - b * Math.sin(tip), d = y * Math.sin(tip) + b * Math.cos(tip), near = 1 + d * .045; return { e, x: a * k * near, y: c * k * near, z: d, r: Math.max(e === 'H' ? 9 : 13, inks[e][2] * k * near * (k < 40 ? 1.5 : 1)) }; }), bits = spun.map(a => [a.z, `<circle cx="${a.x}" cy="${a.y}" r="${a.r}" fill="${inks[a.e][0]}" stroke="#17191c" stroke-width="3"/>${a.r > 11 ? `<text x="${a.x}" y="${a.y + 5}" fill="${inks[a.e][1]}">${a.e}</text>` : ''}`]); atoms.forEach((p, i) => atoms.slice(i + 1).forEach((q, j) => { const far = Math.hypot(p[1] - q[1], p[2] - q[2], p[3] - q[3]); if (far < (p[0] === 'H' || q[0] === 'H' ? 1.25 : 1.6)) { const a = spun[i], b = spun[i + 1 + j]; bits.push([-99, `<path stroke="#17191c" stroke-width="7" d="M${a.x} ${a.y} ${b.x} ${b.y}"/>`]); } })); svg.innerHTML = bits.sort((a, b) => a[0] - b[0]).map(b => b[1]).join(''); };
const open = k => { on = k; for (const b of box.children) b.ariaPressed = b.textContent === k; const [name, atoms] = all[k]; root.querySelector('h3').textContent = name; root.querySelector('p').textContent = `${['C', 'H', 'N', 'O'].map(e => [atoms.filter(a => a[0] === e).length, inks[e][3]]).filter(c => c[0]).map(c => c.join(' ')).join(', ')}.`; show(); }; box.addEventListener('click', event => { if (event.target.matches('button')) open(event.target.textContent); }); drag(svg, (event, down) => { yaw = was[0] - (event.clientX - down.clientX) / 90; tip = was[1] - (event.clientY - down.clientY) / 90; show(); }, () => { was = [yaw, tip]; }); svg.addEventListener('keydown', event => { const by = { ArrowLeft: [.2, 0], ArrowRight: [-.2, 0], ArrowUp: [0, .2], ArrowDown: [0, -.2] }[event.key]; if (by) { event.preventDefault(); yaw += by[0]; tip += by[1]; show(); } }); open(on);
</script>
```

## Punnett square
Whose eyes, whose nose.
> Build the pea-flower lesson for a biology class that's heard it all before.
- Pick what each parent carries, and the four children draw themselves.
- Big P is purple and it wins. Little p is white and it hides.
- The odds are said like odds: "3 in 4".
- Two purple parents can have a white one. It points that out.
Avoid: percentages, people's faces, a table of letters with no flowers.
Done: someone asks about their grandad's ears.
Also: genetics, inheritance, dominant, recessive, biology
Stage: half 560
```html
<style>
/*kit*/
.u-peas { --w: 25rem; } .u-peas .grid { display: grid; grid-template-columns: 76px 1fr 1fr; gap: 6px; margin-bottom: 14px; } .u-peas .grid button { min-height: 60px; padding: 0; font: 850 1.75rem/1 var(--u-font); color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-peas .grid button[data-g="P"] { color: #fff; background: #7b1832; } .u-peas .grid button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-peas .grid span { display: grid; place-items: center; font-weight: 650; line-height: 1.1; text-align: center; } .u-peas .kid { color: #17191c; position: relative; height: 130px; background: #fffaf0; border: 2px solid #17191c; border-radius: 9px; } .u-peas .kid svg { height: 100%; } .u-peas .kid b { position: absolute; left: 10px; top: 8px; font-size: 1.125rem; }
</style>
<section class="u-box u-peas"><div class="grid"></div><h3 role="status"></h3><p></p></section>
<script>
const root = document.querySelector('.u-peas'), grid = root.querySelector('.grid'), pair = [['P', 'p'], ['P', 'p']], flower = k => `<svg viewBox="0 0 130 130" aria-hidden="true" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="none" stroke="#16794a" stroke-width="6" d="M66 126q-6-26 2-48"/><path fill="${k}" d="M66 76Q30 78 34 46q14-26 34-8 18-20 34 6 4 32-36 32z"/><path fill="${k}" d="M50 66q0-20 17-20t17 20-17 20-17-20z"/><circle cx="67" cy="66" r="5" fill="#f8b62b"/></svg>`;
const show = focus => { const gene = (who, i) => `<button type="button" data-who="${who}" data-i="${i}" data-g="${pair[who][i]}" aria-label="${who ? 'Dad' : 'Mum'} carries ${pair[who][i] === 'P' ? 'purple' : 'white'}">${pair[who][i]}</button>`, kids = pair[1].flatMap(d => pair[0].map(m => [m, d].sort())); grid.innerHTML = `<span>Press the letters</span>${gene(0, 0)}${gene(0, 1)}${[0, 1].map(r => gene(1, r) + [0, 1].map(c => { const k = kids[r * 2 + c]; return `<div class="kid"><b>${k.join('')}</b>${flower(k.includes('P') ? '#8e4aa8' : '#fff')}</div>`; }).join('')).join('')}`; const n = kids.filter(k => k.includes('P')).length, both = pair.every(p => p.includes('P')); root.querySelector('h3').textContent = n === 4 ? 'All purple' : n ? `${n} in 4 will be purple` : 'All white'; root.querySelector('p').textContent = n === 4 ? 'Even one big P does it.' : n && both ? 'Two purple parents, and still a white one now and then.' : n ? 'It’s a toss-up.' : 'There’s no big P anywhere to win.'; if (focus) grid.querySelector(focus).focus(); };
grid.addEventListener('click', event => { const { who, i } = event.target.dataset; if (who) { pair[who][i] = pair[who][i] === 'P' ? 'p' : 'P'; show(`[data-who="${who}"][data-i="${i}"]`); } }); show();
</script>
```

## Food web
Take one away and see who misses it.
> Build the pond page for a wildlife trust's school pack.
- Arrows go from the eaten to the eater, and it says so.
- Press a creature to take it out of the pond.
- Whoever's got nothing left to eat goes grey, and it carries on up.
- It says who there'd be too many of.
Avoid: a pyramid, photographs of teeth, a straight chain.
Done: someone puts the tadpoles back in a hurry.
Also: food chain, ecosystem, ecology, network
Stage: half 560
```html
<style>
/*kit*/
.u-eats { --w: 29rem; } .u-eats svg { margin-bottom: 12px; background: #8ecbf5; border: 3px solid #17191c; border-radius: 14px; } .u-eats svg text { font: 800 20px var(--u-font); text-anchor: middle; } .u-eats g[role] { cursor: pointer; } .u-eats g[role]:focus-visible { outline: 3px solid transparent; } .u-eats g[role]:focus-visible circle { stroke: #7b1832; stroke-width: 8; } .u-eats p { min-height: 2.8em; margin-top: 4px; }
</style>
<section class="u-box u-eats"><svg viewBox="0 0 440 330" role="group" aria-label="A pond"></svg><h3 role="status"></h3><p></p></section>
<script>
const all = { Weed: [120, 278, '<path d="M-14 14q-6-20 4-32M0 14q-4-26 4-34M14 14q8-16 0-28" stroke="#16794a" stroke-width="6"/>'], Snail: [330, 262, '<circle cx="-3" cy="-1" r="12" fill="#f8b62b"/><path d="M-3-1q5-4 6 1-2 6-9 4M-18 13h30q8-2 6-14M18-1l3-8"/>'], Tadpoles: [66, 164, '<circle cx="-6" r="9" fill="#17191c"/><path d="M3 0q8-8 16 0" stroke-width="5"/>'], Beetle: [212, 176, '<ellipse rx="10" ry="14" fill="#7b1832"/><path d="M0-14v28M-10-6l-9-5M-10 4h-10M10-6l9-5M10 4h10"/>'], Fish: [344, 122, '<path fill="#f2542d" d="M-18 0q14-16 30 0-16 16-30 0zM12 0l10-9v18z"/><path d="M-8-3h.1" stroke-width="5"/>'], Heron: [196, 52, '<path fill="#cfd4da" d="M-14 6q14-12 26 2-10 10-26-2zM-12 4q-6-16 2-20l-14 2M0 12v10M6 12v10"/>'] }, eats = [['Weed', 'Tadpoles'], ['Weed', 'Snail'], ['Tadpoles', 'Beetle'], ['Tadpoles', 'Fish'], ['Snail', 'Fish'], ['Beetle', 'Fish'], ['Fish', 'Heron']], root = document.querySelector('.u-eats'), svg = root.querySelector('svg'), out = new Set();
const show = focus => { const gone = new Set(out); let more = true; while (more) { more = false; for (const n in all) { const food = eats.filter(e => e[1] === n); if (!gone.has(n) && food.length && food.every(e => gone.has(e[0]))) { gone.add(n); more = true; } } } const hungry = [...gone].filter(n => !out.has(n)), many = Object.keys(all).filter(n => !gone.has(n) && eats.some(e => e[0] === n) && eats.filter(e => e[0] === n).every(e => gone.has(e[1]))), list = a => new Intl.ListFormat('en-GB').format(a.map(n => n.toLowerCase())); svg.innerHTML = `<path fill="#a5683e" d="M0 300q110-24 220-4t220-8v42H0z"/><g fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${eats.map(([a, b]) => { const [x1, y1] = all[a], [x2, y2] = all[b], l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, end = uy < -.5 ? 58 : 38, ex = x2 - ux * end, ey = y2 - uy * end, off = gone.has(a) || gone.has(b); return `<path stroke="${off ? '#17191c33' : '#17191c'}" d="M${x1 + ux * 36} ${y1 + uy * 36} ${ex} ${ey}M${ex - ux * 11 - uy * 8} ${ey - uy * 11 + ux * 8}L${ex} ${ey}l${-ux * 11 + uy * 8} ${-uy * 11 - ux * 8}"/>`; }).join('')}</g>${Object.entries(all).map(([n, [x, y, art]]) => `<g role="button" tabindex="0" data-n="${n}" aria-pressed="${out.has(n)}" aria-label="${n}${out.has(n) ? ', taken out' : gone.has(n) ? ', starved' : ''}" transform="translate(${x} ${y})"><circle r="29" fill="${out.has(n) ? 'none' : gone.has(n) ? '#8b9097' : '#fffaf0'}" stroke="#17191c" stroke-width="4" ${out.has(n) ? 'stroke-dasharray="6 7"' : ''}/>${out.has(n) ? '' : `<g fill="none" stroke="#17191c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${gone.has(n) ? 'opacity=".5"' : ''}>${art}</g>`}<text y="46" fill="${y > 270 ? '#fff' : '#17191c'}">${n}</text></g>`).join('')}`; root.querySelector('h3').textContent = !out.size ? 'Everybody’s eating' : hungry.length ? `No dinner for the ${list(hungry)}` : `They’ll manage without the ${list([...out])}`; root.querySelector('p').textContent = !out.size ? 'Arrows go to whoever does the eating. Press one to take it out.' : many.length ? `And there’d be far too much ${list(many)}. Press again to put it back.` : 'Press it again to put it back.'; if (focus) svg.querySelector(`[data-n="${focus}"]`).focus(); };
const pick = n => { if (!out.delete(n)) out.add(n); show(n); }; svg.addEventListener('click', event => { const n = event.target.closest('g[role]')?.dataset.n; if (n) pick(n); }); svg.addEventListener('keydown', event => { const { n } = event.target.dataset; if (n && (event.key === ' ' || event.key === 'Enter')) { event.preventDefault(); pick(n); } }); show();
</script>
```

## Identification key
Yes or no, until there's one left.
> Build the "what have I found?" page for a primary school's bug hunt.
- One question at a time, and you can see the answer by looking.
- The ones it can't be fade out, so the end's never a surprise.
- You can go back one if you weren't sure.
- It says where you'd normally find it.
Avoid: Latin first, "Is the thorax segmented?", a photo search.
Done: the woodlouse is named, and put back.
Also: dichotomous key, field guide, species finder, decision tree
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
.u-bugs { --w: 28rem; } .u-bugs .six { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; max-width: 21rem; margin-bottom: 16px; } .u-bugs figure { text-align: center; line-height: 1.1; transition: opacity .3s; } .u-bugs figure svg { padding: 4px; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; } .u-bugs .no { opacity: .2; } .u-bugs h3 { min-height: 1.1em; } .u-bugs p { min-height: 1.4em; margin: 4px 0 14px; } .u-bugs footer { display: flex; gap: 8px; } .u-bugs footer .u-btn { min-width: 84px; }
</style>
<section class="u-box u-bugs"><div class="six"></div><h3 role="status"></h3><p></p><footer><button type="button" class="u-btn main">Yes</button><button type="button" class="u-btn main">No</button><button type="button" class="u-btn">Back one</button></footer></section>
<script>
const bugs = { Worm: ['Under things, or on the path after rain', '<path d="M10 40q8-20 18-8t18-12" stroke-width="8"/><path stroke="#f78fb3" stroke-width="4" d="M10 40q8-20 18-8t18-12"/>'], Slug: ['On the lettuce. It’s always the lettuce', '<path fill="#a5683e" d="M6 42q20-24 34-14l6-8q8 10 4 22z"/><path d="M46 20l-3-9M50 22l5-7"/>'], Spider: ['In the corner, minding its own business', '<circle cx="28" cy="30" r="10" fill="#17191c"/><path d="M19 24 8 14M18 28 5 26M18 33 6 38M20 38l-8 10M37 24l11-10M38 28l13-2M38 33l12 5M36 38l8 10"/>'], Ant: ['With all its friends, near the jam', '<circle cx="14" cy="32" r="6" fill="#7b1832"/><circle cx="27" cy="31" r="5" fill="#7b1832"/><ellipse cx="41" cy="31" rx="9" ry="7" fill="#7b1832"/><path d="M24 36l-5 9M28 36v10M31 35l6 10M24 26l-5-9M28 26V16M31 27l5-10M10 27l-5-8"/>'], Ladybird: ['On the roses, eating the greenfly', '<path fill="#f2542d" d="M8 40q0-24 20-24t20 24z"/><path d="M28 16v24M12 40v5M28 40v6M44 40v5"/><circle cx="19" cy="29" r="2.5" fill="#17191c"/><circle cx="37" cy="29" r="2.5" fill="#17191c"/>'], Woodlouse: ['Under a plant pot, looking busy', '<path fill="#8b9097" d="M6 38q2-20 22-20t22 20z"/><path d="M16 22v16M24 19v19M32 19v19M40 22v16M10 39v6M17 39v6M24 39v6M31 39v6M38 39v6M45 39v6"/>'] }, asks = { start: ['Has it got legs?', 'many', 'none'], none: ['Has it got feelers on top?', 'Slug', 'Worm'], many: ['More than ten of them?', 'Woodlouse', 'some'], some: ['Eight of them?', 'Spider', 'six'], six: ['Has it got spots?', 'Ladybird', 'Ant'] }, root = document.querySelector('.u-bugs'), six = root.querySelector('.six'), [yes, no, back] = root.querySelectorAll('footer button'); let path = ['start'];
const ends = k => bugs[k] ? [k] : [...ends(asks[k][1]), ...ends(asks[k][2])], show = () => { const at = path.at(-1), left = ends(at), found = Boolean(bugs[at]); six.innerHTML = Object.entries(bugs).map(([n, [, art]]) => `<figure class="${left.includes(n) ? '' : 'no'}" ${left.includes(n) ? '' : 'aria-hidden="true"'}><svg viewBox="0 0 56 56" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${art}</svg><figcaption>${n}</figcaption></figure>`).join(''); root.querySelector('h3').textContent = found ? `It’s ${/^A/.test(at) ? 'an' : 'a'} ${at.toLowerCase()}` : asks[at][0]; root.querySelector('p').textContent = found ? `${bugs[at][0]}.` : `Could be any of ${left.length}.`; yes.hidden = no.hidden = found; back.disabled = path.length === 1; back.textContent = found ? 'Not sure, back one' : 'Back one'; };
yes.addEventListener('click', () => { path.push(asks[path.at(-1)][1]); show(); }); no.addEventListener('click', () => { path.push(asks[path.at(-1)][2]); show(); }); back.addEventListener('click', () => { path.pop(); show(); yes.focus(); }); show();
</script>
```

## Tally counter
Four sticks and one across.
> Build the counting page for a garden bird survey that lasts one hour.
- Press the bird and a stick goes on. That's the whole thing.
- They're drawn in fives, so you can count them again by eye.
- There's a rubber, and it only takes off the last one.
- It works with the screen half covered in rain.
Avoid: a plus and a minus side by side, a pie chart, asking for the bird's sex.
Done: 41 sparrows, and they're sure.
Also: count, survey, clicker, five-bar gate, bird count
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-tally h3 { margin-bottom: 12px; } .u-tally .birds { display: grid; gap: 8px; } .u-tally .birds button { display: grid; grid-template-columns: 1fr auto; align-items: start; gap: 2px 10px; min-height: 96px; padding: 10px 14px; font: 700 1.0625rem/1.2 var(--u-font); text-align: left; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; touch-action: manipulation; } .u-tally .birds button:active { background: #f8b62b; } .u-tally .birds button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-tally .birds b { font-size: 1.5rem; line-height: 1; font-weight: 850; } .u-tally .birds svg { grid-column: 1 / -1; height: 44px; fill: none; stroke: #7b1832; stroke-width: 4.5; stroke-linecap: round; } .u-tally footer { display: flex; align-items: center; justify-content: space-between; margin-top: 12px; }
</style>
<section class="u-box u-tally"><h3 role="status"></h3><div class="birds"></div><footer><button type="button" class="u-btn">Rub one out</button><span></span></footer></section>
<script>
const birds = { Sparrow: 13, Robin: 1, Blackbird: 4 }, root = document.querySelector('.u-tally'), box = root.querySelector('.birds'), rub = root.querySelector('footer button'), done = ['Sparrow', 'Blackbird', 'Sparrow']; let left = 38;
box.innerHTML = Object.keys(birds).map(n => `<button type="button" data-n="${n}">${n}<b></b><svg viewBox="0 0 240 44" preserveAspectRatio="xMinYMid meet" aria-hidden="true"></svg></button>`).join('');
const gates = n => { const small = n > 25 ? .6 : 1; let d = ''; for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), s = i % 5, x = 4 + g * 46 * small, lean = (i * 7 % 5) - 2; d += s < 4 ? `M${x + s * 9 * small + lean * .5} 6l${lean * .7} 32` : `M${x - 4 * small} 32l${36 * small} -20`; } return `<path d="${d}"/>`; };
const show = () => { for (const b of box.children) { const n = birds[b.dataset.n]; b.querySelector('b').textContent = n; b.querySelector('svg').innerHTML = gates(n); b.ariaLabel = `${b.dataset.n}, ${n}`; } const all = Object.values(birds).reduce((a, b) => a + b); root.querySelector('h3').textContent = `${all} birds so far`; root.querySelector('footer span').textContent = `${left} minutes left`; rub.disabled = !done.length; }; box.addEventListener('click', event => { const n = event.target.closest('button')?.dataset.n; if (n) { birds[n]++; done.push(n); show(); } }); rub.addEventListener('click', () => { birds[done.pop()]--; show(); }); setInterval(() => { left = Math.max(0, left - 1); show(); }, 60000); show();
</script>
```

## Powers of ten
From an atom to the Sun with one thumb.
> Build the sense-of-scale page for a children's encyclopaedia.
- Slide along and things grow until they fill the screen, then fall behind you.
- It's all to scale, so you're a dot next to the whale.
- Its size is said next to something you know.
- You can stop anywhere, and nothing jumps.
Avoid: space music, "10⁻⁷ m" on its own, forty things.
Done: they go back to find out where they are.
Also: scale of the universe, zoom, orders of magnitude, size comparison
Stage: half 540
```html
<style>
/*kit*/
/*range*/
.u-tens { --w: 28rem; } .u-tens svg { height: 310px; background: #17191c; border-radius: 14px; } .u-tens h3 { margin: 14px 0 2px; } .u-tens p { min-height: 1.4em; margin-bottom: 10px; }
</style>
<section class="u-box u-tens"><svg aria-hidden="true"></svg><h3 role="status"></h3><p></p><div class="u-range"><input type="range" min="-10" max="9.2" step="0.05" value="0.4" aria-label="How big"></div></section>
<script>
const things = [[-9.7, 'An atom', 'All the rest is made of these', '#f78fb3', '<ellipse rx="36" ry="13"/><ellipse rx="36" ry="13" transform="rotate(60)"/><ellipse rx="36" ry="13" transform="rotate(120)"/><circle r="6" fill="#17191c"/>'], [-7, 'A cold virus', 'Too small for any ordinary microscope', '#c8dc4b', '<circle r="21" fill="#f2542d"/><path d="M0-21v-13M0 21v13M21 0h13M-21 0h-13M15-15l9-9M-15-15l-9-9M15 15l9 9M-15 15l-9 9"/>'], [-5.1, 'A blood cell', 'Ten across a hair', '#fff', '<circle r="37" fill="#f2542d"/><circle r="15" fill="#c9391b"/>'], [-3.3, 'A grain of sugar', 'You can just feel it', '#8ecbf5', '<path fill="#fff" d="M-24-12 0-26l24 14v26L0 28l-24-14zM-24-12 0 2l24-14M0 2v26"/>'], [-1.1, 'A mug', 'About a hand wide', '#8ecbf5', '<path fill="#fffaf0" d="M-24-24h38v48h-38zM14-12q20 0 18 12-2 12-18 12"/>'], [.23, 'You', 'Lying down, arms by your sides', '#f8b62b', '<circle cy="-28" r="10" fill="#fff"/><path d="M0-18V12M0 12l-11 28M0 12l11 28M-18-6h36"/>'], [1.45, 'A blue whale', 'Two and a half buses', '#8ecbf5', '<path fill="#2f55e0" d="M-40 0q4-20 34-20 26 2 34 16l12-12v24l-12-8Q14 18-8 18-36 18-40 0z"/><path d="M-26-4h.1"/>'], [2.7, 'A small hill', 'Ten minutes, puffing', '#c8dc4b', '<path fill="#16794a" d="M-38 22q22-46 38-46t38 46z"/><path d="M0-24v-14l12 5-12 5"/>'], [4.5, 'A big city', 'A day to walk across', '#cfd4da', '<path fill="#fffaf0" d="M-32 24V-4h16v28M-16 24v-46h18v46M2 24V-12h14v36M16 24V4h16v20zM-32 24h64"/>'], [7.1, 'The Earth', 'Two days in an aeroplane to go round', '#8ecbf5', '<path fill="#16794a" d="M-34-20q14-20 34-24l-4 20 10 8-14 14-20-2zM12 2l22-8 8 6q-4 24-20 34L10 24z"/>'], [9.14, 'The Sun', '109 Earths in a row', '#f8b62b', '<circle cx="-14" cy="-10" r="5" fill="#d9940c" stroke="none"/><circle cx="16" cy="14" r="7" fill="#d9940c" stroke="none"/>']], root = document.querySelector('.u-tens'), svg = root.querySelector('svg'), slider = root.querySelector('input');
const show = () => { const z = +slider.value, w = svg.clientWidth, seen = things.map(t => ({ t, r: 118 * 10 ** (t[0] - z) })).filter(o => o.r > 1.5 && o.r < 90000).sort((a, b) => b.r - a.r), main = things.reduce((a, b) => Math.abs(b[0] - z) < Math.abs(a[0] - z) ? b : a); const x = w / 2; svg.setAttribute('viewBox', `0 0 ${w} 310`); svg.innerHTML = seen.map(({ t, r }) => { const cy = 296 - r, cx = r > 60 ? x : x - w * .32 + things.indexOf(t) % 2 * 26; return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${t[3]}" stroke="#17191c" stroke-width="${Math.min(4, r / 3)}"/>${r > 9 && r < 1400 ? `<g transform="translate(${cx} ${cy}) scale(${r / 50})" fill="none" stroke="#17191c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${t[4]}</g>` : ''}`; }).join(''); const m = 10 ** main[0], size = m >= 1e6 ? `${Math.round(m / 1e6).toLocaleString('en-GB')} thousand kilometres` : m >= 1000 ? `${Math.round(m / 1000)} kilometres` : m >= 1 ? `${+m.toPrecision(2)} metres` : m >= .01 ? `${Math.round(m * 100)} centimetres` : m >= .0001 ? `${+(m * 1000).toPrecision(1)} of a millimetre` : m >= 1e-7 ? `${+(m * 1e6).toPrecision(1)} thousandths of a millimetre` : 'a ten-millionth of a millimetre or so'; root.querySelector('h3').textContent = `${main[1]}, ${size}`; root.querySelector('p').textContent = `${main[2]}.`; slider.parentNode.style.setProperty('--at', (z + 10) / 19.2); slider.setAttribute('aria-valuetext', main[1]); };
slider.addEventListener('input', show); new ResizeObserver(show).observe(slider);
</script>
```

## Deep time
Four and a half billion years, squashed into a day.
> Build the timeline for a fossil shop in a seaside town.
- The Earth starts at midnight, and now is the midnight after.
- Slide along and the planet changes as you go.
- Most of the day, nothing you'd recognise happens. It lets that be long.
- People turn up in the last few seconds, and it says how many.
Avoid: a straight list of dates, an even gap between things, a volcano.
Done: they buy the ammonite.
Also: geological time, history of the earth, geological timeline, cosmic calendar
Stage: wide 460
```html
<style>
/*kit*/
/*range*/
.u-deep { --w: 48rem; } .u-deep .now { display: grid; grid-template-columns: 150px 1fr; align-items: center; gap: 24px; min-height: 160px; } .u-deep .u-big { display: block; } .u-deep h3 { margin: 6px 0 2px; } .u-deep .marks { height: 26px; margin: 12px 0 0; overflow: visible; } .u-deep .ends { display: flex; justify-content: space-between; margin-top: 4px; font-weight: 650; }
@media (max-width: 30rem) { .u-deep .now { grid-template-columns: 1fr; gap: 12px; } .u-deep .now svg { width: 130px; } .u-deep .words { min-height: 170px; } }
</style>
<section class="u-box u-deep"><div class="now"><svg viewBox="0 0 150 150" aria-hidden="true"></svg><div class="words" role="status"><b class="u-big"></b><h3></h3><p></p></div></div><svg class="marks" viewBox="0 0 1000 26" preserveAspectRatio="none" aria-hidden="true"></svg><div class="u-range"><input type="range" min="0" max="1440" step="1" value="1291" aria-label="Time of day"></div><div class="ends"><span>Midnight, it starts</span><span>Midnight, now</span></div></section>
<script>
const all = [[0, 'A ball of hot rock', 'Nowhere to stand.', '#f2542d', '#7b1832'], [90, 'It cools, and it rains', 'For a very long time.', '#54595f', '#8b9097'], [235, 'Something’s alive', 'One cell. It doesn’t do much, for hours.', '#2f55e0', '#54595f'], [680, 'There’s air you could breathe', 'If there was anybody to breathe it.', '#2f55e0', '#a5683e'], [1218, 'The first animals', 'Like a bath mat, mostly.', '#8ecbf5', '#a5683e'], [1291, 'Plants on land', 'Moss. It’s nearly bedtime and we’ve got moss.', '#8ecbf5', '#16794a'], [1367, 'Dinosaurs', 'They’ve got 52 minutes, which is a good run.', '#8ecbf5', '#16794a'], [1419, 'No more dinosaurs', 'Look out for birds.', '#8ecbf5', '#c8dc4b'], [1440, 'And us', 'Everything anybody’s ever done was in the last six seconds.', '#8ecbf5', '#c8dc4b']], root = document.querySelector('.u-deep'), slider = root.querySelector('input'); root.querySelector('.marks').innerHTML = all.slice(1, -1).map(([m]) => `<path stroke="#17191c" stroke-width="3" vector-effect="non-scaling-stroke" d="M${14 + m / 1440 * 972} 6v16"/>`).join('');
const show = () => { const m = +slider.value, [, name, text, sea, land] = all.findLast(a => a[0] <= m); root.querySelector('.now svg').innerHTML = `<g stroke="#17191c" stroke-width="4" stroke-linejoin="round"><circle cx="75" cy="75" r="68" fill="${sea}"/><path fill="${land}" d="M30 32q24-20 48-14l-4 22 12 14-22 20-26-4-16 14-10-8q2-28 18-44zM92 78l30-14 18 14q-4 28-26 46l-18-10 4-18z"/></g>`; root.querySelector('.u-big').textContent = m === 1440 ? '11:59 pm' : `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'am' : 'pm'}`; root.querySelector('h3').textContent = name; root.querySelector('p').textContent = text; slider.parentNode.style.setProperty('--at', m / 1440); slider.setAttribute('aria-valuetext', name); }; slider.addEventListener('input', show); show();
</script>
```

## pH scale
Sour at one end, slippery at the other.
> Build the acids page for a kitchen chemistry book.
- Drag the marker and it names whatever's nearest.
- The colours are flat steps, like the paper you dip in.
- It says how many times stronger than water, since every step is ten.
- Things you'd eat are marked, and things you mustn't.
Avoid: a smooth rainbow, "neutral" with no example, a skull.
Done: someone's surprised about coffee.
Also: acid, alkali, litmus, indicator, chemistry
Stage: wide 400
```html
<style>
/*kit*/
.u-sour { --w: 46rem; } .u-sour .strip { position: relative; display: grid; grid-template-columns: repeat(15, 1fr); height: 92px; margin: 62px 0 10px; border: 3px solid #17191c; border-radius: 10px; cursor: ew-resize; touch-action: none; } .u-sour .strip i { background: var(--k); } .u-sour .strip i:nth-child(1) { border-radius: 6px 0 0 6px; } .u-sour .strip i:nth-child(15) { border-radius: 0 6px 6px 0; } .u-sour .strip button { position: absolute; left: var(--at); top: -52px; width: 52px; height: 150px; margin-left: -26px; padding: 0; font: 850 1.25rem/1 var(--u-font); color: #fff; background: none; border: 0; cursor: ew-resize; } .u-sour .strip button svg { height: 100%; } .u-sour .strip button b { position: absolute; left: 0; right: 0; top: 13px; } .u-sour .strip button:focus-visible { outline: 3px solid #2f55e0; border-radius: 8px; } .u-sour .ends { display: flex; justify-content: space-between; font-weight: 650; } .u-sour h3 { margin-top: 18px; } .u-sour p { min-height: 1.4em; margin-top: 4px; }
</style>
<section class="u-box u-sour"><div class="strip"><button type="button" role="slider" aria-label="pH" aria-valuemin="0" aria-valuemax="14"><svg viewBox="0 0 52 150" aria-hidden="true"><path fill="#17191c" d="M8 2h36q6 0 6 6v28q0 6-6 6H32l-6 9-6-9H8q-6 0-6-6V8q0-6 6-6z"/><path stroke="#17191c" stroke-width="5" d="M26 48v100"/></svg><b></b></button></div><div class="ends" aria-hidden="true"><span>Sour</span><span>Slippery</span></div><h3 role="status"></h3><p></p></section>
<script>
/*drag-js*/
const inks = ['#d8301f', '#e8481f', '#f26a21', '#f78c1f', '#f8b62b', '#e9cf3a', '#b7cf45', '#5fa850', '#2f9471', '#24808f', '#2766a8', '#3a4fae', '#50409f', '#633590', '#6d2a7c'], things = [[1.5, 'Your stomach', 'Leave it where it is.'], [2.2, 'Lemon juice', 'Eat it. Pull a face.'], [2.9, 'Vinegar', 'On chips.'], [4.2, 'Tomatoes', 'Sourer than you’d think.'], [5, 'Coffee', 'Two sugars, and you’d never know.'], [6.6, 'Milk', 'Until Thursday.'], [7, 'Water', 'Right in the middle.'], [8.1, 'The sea', 'Don’t drink it.'], [8.4, 'Baking powder', 'What makes a cake go up.'], [9.8, 'Soap', 'That’s the slippery bit.'], [11.5, 'Oven cleaner', 'Gloves on.'], [12.8, 'Bleach', 'Never touch it, never mix it.']], root = document.querySelector('.u-sour'), strip = root.querySelector('.strip'), knob = strip.querySelector('button'); strip.insertAdjacentHTML('afterbegin', inks.map(k => `<i style="--k: ${k}"></i>`).join('')); let ph = 5;
const set = v => { ph = Math.round(Math.max(0, Math.min(14, v)) * 10) / 10; const [at, name, text] = things.reduce((a, b) => Math.abs(b[0] - ph) < Math.abs(a[0] - ph) ? b : a), gap = Math.abs(at - 7), times = Math.round(10 ** gap), big = times > 999999 ? `${Math.round(times / 1e6)} million` : times > 1000 ? (+times.toPrecision(1)).toLocaleString('en-GB') : +times.toPrecision(2); knob.style.setProperty('--at', `${(ph + .5) / 15 * 100}%`); knob.querySelector('b').textContent = ph; knob.setAttribute('aria-valuenow', ph); knob.setAttribute('aria-valuetext', `${ph}, ${name}`); root.querySelector('h3').textContent = gap < .1 ? 'Water, 7' : `${name}, ${at}. ${big} times ${at < 7 ? 'sourer' : 'more slippery'} than water`; root.querySelector('p').textContent = text; }, from = event => { const b = strip.getBoundingClientRect(); set((event.clientX - b.x) / b.width * 15 - .5); }; drag(strip, from, from); knob.addEventListener('keydown', event => { const by = { ArrowLeft: -.5, ArrowRight: .5 }[event.key]; if (by) { event.preventDefault(); set(ph + by); } }); set(5);
</script>
```

## Balance scale
Whatever you do to one side, do to the other.
> Build the first algebra lesson for people who left school hating it.
- The boxes all have the same number in them. You're finding out what.
- Take one off both sides and it stays level. Take one off one side and it tips.
- The sum's written underneath, and changes as you go.
- When there's one box left on its own, you can see the answer.
Avoid: "solve for x" as a heading, red crosses, a hint button.
Done: they say "oh, is that all it is".
Also: algebra, equation, weighing, maths, equal
Stage: half 540
```html
<style>
/*kit*/
/*btn*/
.u-balance-scale { --w: 28rem; } .u-balance-scale svg { overflow: visible; margin-bottom: 6px; } .u-balance-scale .beam { transition: transform .4s; transform-origin: 210px 60px; } .u-balance-scale .pan { transition: transform .4s; } .u-balance-scale g[role] { cursor: pointer; } .u-balance-scale g[role]:focus-visible { outline: 3px solid transparent; } .u-balance-scale g[role]:focus-visible .dish { stroke: #2f55e0; stroke-width: 7; } .u-balance-scale svg text { font: 850 21px var(--u-font); text-anchor: middle; } .u-balance-scale .u-big { display: block; font-size: 3rem; word-spacing: .14em; } .u-balance-scale p { min-height: 1.4em; margin: 6px 0 12px; } .u-balance-scale footer { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-balance-scale"><svg viewBox="0 0 420 230" role="group" aria-label="A pair of scales"></svg><b class="u-big"></b><p role="status"></p><footer><button type="button" class="u-btn main">One off both</button><button type="button" class="u-btn main">Halve both</button><button type="button" class="u-btn">Another</button></footer></section>
<script>
const sums = [[2, 1, 7], [3, 2, 8], [4, 2, 10], [2, 3, 11]], root = document.querySelector('.u-balance-scale'), svg = root.querySelector('svg'), [one, half, again] = root.querySelectorAll('button'); let n = 0, x, l, r, inside;
const deal = () => { [x, l, r] = sums[n]; inside = (r - l) / x; show(); }, show = focus => { const tip = Math.max(-1, Math.min(1, (r - x * inside - l) / 3)) * 9, box = i => `<g transform="translate(${-((x - 1) * 21) + i * 42 - (l ? 26 : 0)} -23)"><rect x="-19" y="-19" width="38" height="38" rx="4" fill="#f8b62b"/><text y="8" stroke="none" fill="#17191c">?</text></g>`, balls = count => Array.from({ length: count }, (_, i) => `<circle cx="${(i % 4 - Math.min(3, count - 1) / 2) * 27}" cy="${-14 - Math.floor(i / 4) * 27}" r="13" fill="#8ecbf5"/>`).join(''), pan = (cx, body, dir, side) => `<g class="pan" role="button" tabindex="0" data-side="${side}" aria-label="Take one off the ${side}" style="transform: translateY(${Math.sin(tip * dir * Math.PI / 180) * 150}px)"><path d="M${cx} 60 ${cx - 74} 182M${cx} 60l74 122"/><path fill="#fff0" stroke="none" d="M${cx - 84} 96h168v112h-168z"/><g transform="translate(${cx} 182)">${body}</g><path class="dish" fill="#fffaf0" d="M${cx - 84} 182h168q-12 26-40 26h-88q-28 0-40-26z"/></g>`; svg.innerHTML = `<g stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="none" stroke-width="9" d="M210 60v158M160 222h100"/>${pan(90, Array.from({ length: x }, (_, i) => box(i)).join('') + (x ? `<g transform="translate(${x * 21 + 8} 0)">${balls(l)}</g>` : balls(l)), -1, 'left')}${pan(330, balls(r), 1, 'right')}<g class="beam" style="transform: rotate(${tip}deg)"><path stroke-width="10" d="M90 60h240"/></g><circle cx="210" cy="60" r="11" fill="#7b1832"/></g>`; const level = !tip, side = `${x > 1 ? x : ''}${x ? 'x' : ''}${x && l ? ' + ' : ''}${l || (x ? '' : 0)}`; root.querySelector('.u-big').textContent = `${side} ${level ? '=' : tip > 0 ? '<' : '>'} ${r}`; const done = level && x === 1 && !l; root.querySelector('p').textContent = done ? `So there’s ${r} in every box.` : level ? 'It’s level. Keep it that way.' : 'It’s tipped. Do the same to the other side.'; one.disabled = l < 1 || r < 1; half.disabled = x % 2 || l % 2 || r % 2 || x < 2; if (focus) svg.querySelector(`[data-side="${focus}"]`)?.focus(); };
one.addEventListener('click', () => { l--; r--; show(); }); half.addEventListener('click', () => { x /= 2; l /= 2; r /= 2; show(); }); again.addEventListener('click', () => { n = (n + 1) % sums.length; deal(); }); const take = g => { if (!g) return; if (g.dataset.side === 'left') l = Math.max(0, l - 1); else r = Math.max(0, r - 1); show(g.dataset.side); }; svg.addEventListener('click', event => take(event.target.closest('g[role]'))); svg.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); take(event.target.closest('g[role]')); } }); deal();
</script>
```

## Galton board
Every ball chooses for itself, and they all end up in the middle.
> Build the "why averages happen" exhibit for a statistics museum, if there was one.
- Each ball goes left or right at every pin, for real.
- They pile up, and the pile makes the same shape every time.
- You can drop one and follow it, or a hundred and not.
- It says how many landed in the middle three.
Avoid: a curve drawn on top before it's happened, a sound for each pin.
Done: people drop another hundred to check.
Also: bell curve, normal distribution, probability, bean machine
Stage: 600
```html
<style>
/*kit*/
/*btn*/
.u-pins { --w: 19rem; } .u-pins canvas { display: block; width: 100%; background: #fffaf0; border: 3px solid #17191c; border-radius: 12px; } .u-pins h3 { margin: 12px 0 2px; } .u-pins p { min-height: 1.4em; } .u-pins footer { display: flex; gap: 8px; margin-top: 12px; }
</style>
<section class="u-box u-pins"><canvas width="600" height="760" role="img" aria-label="Balls falling through pins"></canvas><h3 role="status"></h3><p></p><footer><button type="button" class="u-btn main">Drop 100</button><button type="button" class="u-btn">Just one</button></footer></section>
<script>
const root = document.querySelector('.u-pins'), canvas = root.querySelector('canvas'), pen = canvas.getContext('2d'), rows = 10, gap = 52, bins = Array(rows + 1).fill(0), falling = []; let waiting = 60, last = 0, going = false;
const land = () => { let at = 0; const path = [0]; for (let i = 0; i < rows; i++) { at += Math.random() < .5 ? -1 : 1; path.push(at); } return { path, t: 0 }; }, drop = n => { waiting += n; if (!going) { going = true; requestAnimationFrame(tick); } };
const draw = () => { pen.clearRect(0, 0, 600, 760); pen.fillStyle = '#17191c'; for (let r = 0; r < rows; r++) for (let i = 0; i <= r; i++) { pen.beginPath(); pen.arc(300 + (i - r / 2) * gap, 60 + r * 40, 6, 0, 7); pen.fill(); } const most = Math.max(26, ...bins); bins.forEach((n, i) => { const x = 300 + (i - rows / 2) * gap; pen.fillStyle = Math.abs(i - rows / 2) < 2 ? '#7b1832' : '#f78fb3'; const h = n / most * 260; pen.fillRect(x - 23, 748 - h, 46, h); }); pen.fillStyle = '#f8b62b'; pen.strokeStyle = '#17191c'; pen.lineWidth = 4; for (const b of falling) { const i = Math.min(rows, Math.floor(b.t)), f = b.t - i, a = b.path[i], c = b.path[Math.min(rows, i + 1)], x = 300 + (a + (c - a) * f) * gap / 2, y = 36 + (i + f * f) * 40 + Math.max(0, b.t - rows) * 120; pen.beginPath(); pen.arc(x, y, 13, 0, 7); pen.fill(); pen.stroke(); } };
const tick = now => { if (waiting && now - last > 45) { falling.push(land()); waiting--; last = now; } for (let i = falling.length - 1; i >= 0; i--) { falling[i].t += .15; if (falling[i].t > rows + 1.4) { bins[(falling[i].path[rows] + rows) / 2]++; falling.splice(i, 1); } } draw(); const all = bins.reduce((a, b) => a + b), mid = bins[4] + bins[5] + bins[6]; root.querySelector('h3').textContent = `${all} balls down`; root.querySelector('p').textContent = all ? `${mid} of them in the middle three. It’s usually about two thirds.` : ''; if (waiting || falling.length) requestAnimationFrame(tick); else going = false; };
const [many, one] = root.querySelectorAll('button'); many.addEventListener('click', () => drop(100)); one.addEventListener('click', () => drop(1)); waiting = 0; for (let i = 0; i < 120; i++) bins[(land().path[rows] + rows) / 2]++; drop(40);
</script>
```

## Lens diagram
Move the candle and watch it turn over.
> Build the optics page for a second-hand camera shop.
- Two lines leave the top of the candle, and where they meet is the picture.
- The picture's drawn the size it really is, and the way up.
- Go in close and it flips: now it's a magnifying glass.
- One sentence says what you'd see.
Avoid: "convex converging", six rays, arrows on everything.
Done: they understand why the viewfinder's upside down.
Also: optics, ray diagram, focal length, magnifying glass, physics
Stage: wide 460
```html
<style>
/*kit*/
.u-lens { --w: 50rem; } .u-lens svg { height: 290px; background: #fffaf0; border: 3px solid #17191c; border-radius: 14px; touch-action: pan-y; } .u-lens g[role] { cursor: ew-resize; } .u-lens g[role]:focus-visible { outline: 3px solid #2f55e0; } .u-lens h3 { margin-top: 14px; }
</style>
<section class="u-box u-lens"><svg role="group" aria-label="A candle, a lens and the picture it makes"></svg><h3 role="status"></h3></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-lens'), svg = root.querySelector('svg'); let far = 2.6, was; const candle = h => `<path fill="#f8b62b" d="M-7 0v${-h * .66}h14V0z"/><path fill="#f2542d" d="M0 ${-h * .66}q${-h * .16} ${-h * .1} 0 ${-h * .34} ${h * .16} ${h * .24} 0 ${h * .34}z"/>`;
const show = () => { const w = svg.clientWidth, f = Math.min(110, w * .14), mid = w * .5, y = 160, h = 62, u = far * f, v = far === 1 ? 1e5 : 1 / (1 / f - 1 / u), size = -v / u * h, real = v > 0, end = real ? Math.min(v, w) : w, slope = x => h * (1 - x / f), line = (x, a, b, extra = '') => `M${mid} ${y - a}L${mid + x} ${y - b}${extra}`; svg.setAttribute('viewBox', `0 0 ${w} 290`); const reach = real ? Math.min(v, w * .6) : w * .5; svg.innerHTML = `<g stroke="#17191c" fill="none" stroke-width="2"><path d="M0 ${y}h${w}"/><path stroke-dasharray="3 7" d="M${mid} 14v262"/></g><g fill="none" stroke="#f2542d" stroke-width="3"><path d="M${mid - u} ${y - h}H${mid}${line(reach, h, slope(reach)).replace('M', 'L')}"/><path d="M${mid - u} ${y - h}L${mid + reach} ${y + h * reach / u}"/>${real ? '' : `<path stroke-dasharray="6 7" d="M${mid} ${y - h}L${mid + v} ${y - slope(v)}M${mid - u} ${y - h}L${mid + v} ${y + h * v / u}"/>`}</g><path fill="#8ecbf5" fill-opacity=".75" stroke="#17191c" stroke-width="4" d="M${mid} 44q32 116 0 232-32-116 0-232z"/>${[-f, f].map(x => `<circle cx="${mid + x}" cy="${y}" r="5" fill="#17191c"/>`).join('')}<g stroke="#17191c" stroke-width="3" stroke-linejoin="round"><g role="slider" tabindex="0" aria-label="Candle" aria-valuemin="0.4" aria-valuemax="3.4" aria-valuenow="${far.toFixed(1)}" transform="translate(${mid - u} ${y})"><rect x="-24" y="-72" width="48" height="84" fill="transparent" stroke="none"/>${candle(h)}</g>${Math.abs(v) < w ? `<g opacity=".72" transform="translate(${mid + v} ${y}) scale(${Math.max(.3, Math.min(2.4, Math.abs(size) / h))} ${Math.sign(size) * Math.max(.3, Math.min(2.4, Math.abs(size) / h))})">${candle(h)}</g>` : ''}</g>`; root.querySelector('h3').textContent = Math.abs(far - 1) < .08 ? 'No picture at all. The lines never meet' : !real ? 'Right way up and bigger. It’s a magnifying glass' : far > 2.1 ? 'Upside down, and smaller' : far > 1.9 ? 'Upside down, and the same size' : 'Upside down, and bigger'; };
const move = v => { far = Math.max(.4, Math.min(3.4, v)); show(); }; drag(svg, (event, down) => { const f = Math.min(110, svg.clientWidth * .14); move(was - (event.clientX - down.clientX) / f); }, () => { was = far; }); svg.addEventListener('keydown', event => { const by = { ArrowLeft: .1, ArrowRight: -.1 }[event.key]; if (by) { event.preventDefault(); move(far + by); svg.querySelector('[role="slider"]').focus(); } }); new ResizeObserver(show).observe(root.querySelector('h3')); show();
</script>
```

## Gear train
A big one turns a little one, fast.
> Build the gears page for a shop that mends bicycles.
- The teeth really mesh. They have to, or it's no good.
- Change how many teeth each one has and the rest shuffle along.
- It says how many times the last one goes round for one of the first.
- They turn against each other, and there's a dot on each to prove it.
Avoid: a cog used as a settings icon, brass, fifteen gears.
Done: someone understands first gear.
Also: cogs, ratio, mechanical advantage, bicycle gears
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
.u-cogs { --w: 30rem; } .u-cogs svg { height: 236px; } .u-cogs h3 { margin: 6px 0 12px; } .u-cogs .pick { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .u-cogs .pick div { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; text-align: center; font-weight: 650; } .u-cogs .pick span { grid-column: 1 / -1; } .u-cogs .pick .u-btn { --pad: 0px; font-size: 1.25rem; }
</style>
<section class="u-box u-cogs"><svg role="img"></svg><h3 role="status"></h3><div class="pick"></div></section>
<script>
const root = document.querySelector('.u-cogs'), svg = root.querySelector('svg'), pick = root.querySelector('.pick'), sizes = [8, 12, 16, 20, 24, 30, 36], teeth = [30, 12, 20], inks = ['#f2542d', '#f8b62b', '#8ecbf5'], names = ['First', 'Middle', 'Last'], still = matchMedia('(prefers-reduced-motion: reduce)').matches; let turn = 0, last;
pick.innerHTML = names.map((n, i) => `<div><span></span><button type="button" class="u-btn" data-i="${i}" data-by="-1" aria-label="${n}: fewer teeth">−</button><button type="button" class="u-btn" data-i="${i}" data-by="1" aria-label="${n}: more teeth">+</button></div>`).join('');
const cog = (n, r) => { const a = Math.PI * 2 / n, h = 6.2, p = (t, d) => `${(Math.cos(t) * d).toFixed(1)} ${(Math.sin(t) * d).toFixed(1)}`; let d = ''; for (let i = 0; i < n; i++) { const t = i * a; d += `${i ? 'L' : 'M'}${p(t - a * .27, r - h)}L${p(t - a * .13, r + h - 3.5)}L${p(t + a * .13, r + h - 3.5)}L${p(t + a * .27, r - h)}`; } return `${d}z`; }, build = () => { const rs = teeth.map(t => t * 3.1), wide = rs.reduce((a, b) => a + b * 2, 24), off = Math.max(0, 460 - wide) / 2; let x = 12; svg.setAttribute('viewBox', `0 0 ${Math.max(460, wide)} 236`); svg.innerHTML = rs.map((r, i) => { const cx = x + r + off; x += r * 2; return `<g transform="translate(${cx} 118)"><g class="spin" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="${inks[i]}" d="${cog(teeth[i], r)}"/><circle r="${Math.max(5, r * .16)}" fill="#fff"/><circle cx="${r * .62}" r="${Math.max(3.5, r * .09)}" fill="#17191c"/></g></g>`; }).join(''); const n = teeth[0] / teeth[2], say = n >= 1 ? n : 1 / n; root.querySelector('h3').textContent = Math.abs(n - 1) < .01 ? 'Once round, once round' : n > 1 ? `The last one goes round ${+say.toFixed(1)} times for one of the first` : `${+say.toFixed(1)} turns of the first for one of the last`; [...pick.children].forEach((d, i) => { d.firstChild.textContent = `${teeth[i]} teeth`; }); svg.ariaLabel = `Gears of ${teeth.join(', ')} teeth`; place(); };
const place = () => { let a = turn; svg.querySelectorAll('.spin').forEach((g, i) => { if (i) a = Math.PI + Math.PI / teeth[i] - a * teeth[i - 1] / teeth[i]; g.setAttribute('transform', `rotate(${a * 180 / Math.PI})`); }); }, tick = now => { turn += (now - (last ?? now)) / 1000 * .7; last = now; place(); if (!still) requestAnimationFrame(tick); }; pick.addEventListener('click', event => { const { i, by } = event.target.dataset; if (by) { teeth[i] = sizes[Math.max(0, Math.min(sizes.length - 1, sizes.indexOf(teeth[i]) + +by))]; build(); } }); build(); requestAnimationFrame(tick);
</script>
```

## Morse code
Short, long, and it writes down what you said.
> Build the telegraph key for a railway museum's website.
- Hold the key. Short is a dot, long is a dash, and you can hear it.
- Stop for a moment and the letter appears.
- What you've pressed so far is there, so you can see where you went wrong.
- It'll play you a word if you want to hear one first.
Avoid: a chart of all twenty-six to begin with, a timer, a ship.
Done: SOS, then their own name.
Also: telegraph, dots and dashes, signal, tapper
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-morse { text-align: center; } .u-morse .said { min-height: 1.1em; font-size: 2.75rem; line-height: 1.1; font-weight: 850; letter-spacing: -.02em; overflow-wrap: anywhere; } .u-morse .marks { display: flex; justify-content: center; align-items: center; gap: 7px; height: 40px; } .u-morse .marks i { width: 14px; height: 14px; background: #7b1832; border-radius: 7px; } .u-morse .marks .long { width: 40px; } .u-morse .key { position: relative; width: 150px; height: 128px; margin: 10px auto 18px; padding: 0; background: none; border: 0; cursor: pointer; touch-action: none; -webkit-touch-callout: none; } .u-morse .key svg { height: 100%; overflow: visible; } .u-morse .key .arm { transform-origin: 128px 84px; transition: transform .05s; } .u-morse .key.on .arm { transform: rotate(-9deg); } .u-morse .key:focus-visible { outline: 3px solid #2f55e0; outline-offset: 6px; border-radius: 12px; } .u-morse footer { display: flex; justify-content: center; gap: 8px; }
</style>
<section class="u-box u-morse"><div class="said" role="status"></div><div class="marks" aria-hidden="true"></div><button type="button" class="key" aria-label="Key. Hold for a dash"><svg viewBox="0 0 150 128" aria-hidden="true" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="#a5683e" d="M8 104h134v20H8z"/><path fill="#f8b62b" d="M112 104V74h30v30zM44 104v-9h18v9z"/><g class="arm"><path fill="#f8b62b" d="M20 66h118v12H20z"/><path d="M40 66V48"/><path fill="#17191c" d="M16 48q0-18 24-18t24 18z"/><path d="M53 78v8"/></g></svg></button><footer><button type="button" class="u-btn">Play me “tea”</button><button type="button" class="u-btn">Rub out</button></footer></section>
<script>
/*note-js*/
const codes = Object.fromEntries('a.- b-... c-.-. d-.. e. f..-. g--. h.... i.. j.--- k-.- l.-.. m-- n-. o--- p.--. q--.- r.-. s... t- u..- v...- w.-- x-..- y-.-- z--.. 1.---- 2..--- 3...-- 4....- 5..... 6-.... 7--... 8---.. 9----. 0-----'.split(' ').map(c => [c.slice(1), c[0]])), root = document.querySelector('.u-morse'), key = root.querySelector('.key'), [play, rub] = root.querySelectorAll('footer button'); let text = 'so', marks = '..', from = 0, tone, wait;
const show = () => { root.querySelector('.said').textContent = text || ' '; root.querySelector('.marks').innerHTML = [...marks].map(m => `<i class="${m === '-' ? 'long' : ''}"></i>`).join(''); }, close = () => { if (marks) text = (text + (codes[marks] ?? '?')).slice(-12); marks = ''; show(); };
const down = () => { if (from) return; clearTimeout(wait); from = performance.now(); key.classList.add('on'); note(20, { loud: 0, length: .01 }); tone = new OscillatorNode(audio, { frequency: 620 }); const gain = new GainNode(audio, { gain: .12 }); tone.connect(gain).connect(audio.destination); tone.start(); }, up = () => { if (!from) return; marks = (marks + (performance.now() - from > 190 ? '-' : '.')).slice(0, 5); from = 0; tone.stop(); key.classList.remove('on'); show(); wait = setTimeout(close, 750); };
key.addEventListener('pointerdown', event => { key.setPointerCapture(event.pointerId); down(); }); for (const t of ['pointerup', 'pointercancel', 'blur']) key.addEventListener(t, up); key.addEventListener('contextmenu', event => event.preventDefault()); key.addEventListener('keydown', event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); if (!event.repeat) down(); } }); key.addEventListener('keyup', up); rub.addEventListener('click', () => { text = text.slice(0, -1); marks = ''; show(); });
play.addEventListener('click', () => { note(20, { loud: 0, length: .01 }); let t = audio.currentTime + .1; for (const c of 'tea') { const code = Object.keys(codes).find(k => codes[k] === c); for (const m of code) { const long = m === '-' ? .3 : .1; note(620, { at: t, length: long, loud: .14 }); t += long + .1; } t += .25; } text = 'tea'; marks = ''; show(); }); show();
</script>
```

## Cipher wheel
Turn the middle and nobody can read it.
> Build the secret-message page for a children's detective club.
- There are two rings of letters. The inner one turns.
- Your message is scrambled as you type, using where the wheel is.
- "Read one" turns it into the way back.
- It tells you the number to whisper to your friend.
Avoid: "encryption", a padlock, pretending it's safe for real secrets.
Done: a note gets passed, and the teacher can't read it.
Also: caesar cipher, decoder ring, secret code, substitution
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-secret { --w: 30rem; } .u-secret .both { display: grid; grid-template-columns: 260px 1fr; gap: 22px; align-items: center; } .u-secret svg { touch-action: none; cursor: grab; } .u-secret svg:focus-visible { outline: 3px solid #2f55e0; border-radius: 50%; } .u-secret svg text { font: 800 19px var(--u-font); text-anchor: middle; } .u-secret textarea { height: 82px; } .u-secret .out { min-height: 74px; margin: 12px 0; padding: 10px 12px; font-size: 1.125rem; font-weight: 750; line-height: 1.3; overflow-wrap: anywhere; color: #17191c; background: #f8b62b; border: 2px solid #17191c; border-radius: 9px; }
@media (max-width: 30rem) { .u-secret .both { grid-template-columns: 1fr; } }
</style>
<section class="u-box u-secret"><div class="both"><svg viewBox="0 0 320 320" tabindex="0" role="slider" aria-label="Turn the wheel" aria-valuemin="0" aria-valuemax="25"></svg><div><label class="u-field"><span class="u-label"></span><textarea class="u-input" maxlength="90">Meet behind the bike shed. Bring biscuits.</textarea></label><p class="out" role="status"></p><button type="button" class="u-btn"></button></div></div></section>
<script>
/*drag-js*/
const abc = 'abcdefghijklmnopqrstuvwxyz', root = document.querySelector('.u-secret'), svg = root.querySelector('svg'), box = root.querySelector('textarea'), swap = root.querySelector('button'); let shift = 5, back = false, from, start;
const ring = (r, fill, n) => [...abc].map((c, i) => { const a = (i * 360 / 26 + n) * Math.PI / 180; return `<text x="${160 + r * Math.sin(a)}" y="${166 - r * Math.cos(a)}" fill="${fill}">${c}</text>`; }).join('');
const code = (text, by) => text.replace(/[a-z]/gi, c => { const low = c.toLowerCase(), out = abc[(abc.indexOf(low) + by + 26) % 26]; return c === low ? out : out.toUpperCase(); }), show = (loose = 0) => { const by = -shift * 360 / 26 + loose; svg.innerHTML = `<g stroke="#17191c" stroke-width="5"><circle cx="160" cy="160" r="156" fill="#fffaf0"/><circle cx="160" cy="160" r="116" fill="#7b1832"/><circle cx="160" cy="160" r="74" fill="#f8b62b"/></g>${ring(136, '#17191c', 0)}${ring(95, '#fff', by)}<path fill="none" stroke="#f2542d" stroke-width="6" stroke-linejoin="round" d="M145 8h30v78h-30z"/><text x="160" y="178" style="font-size: 52px; letter-spacing: -.05em">${shift}</text>`; root.querySelector('.u-label').textContent = back ? 'The note you were passed' : 'Your message'; root.querySelector('.out').textContent = code(box.value, back ? -shift : shift) || '…'; swap.textContent = back ? 'Write one' : 'Read one'; svg.setAttribute('aria-valuenow', shift); };
const angle = event => { const b = svg.getBoundingClientRect(); return Math.atan2(event.clientY - b.y - b.height / 2, event.clientX - b.x - b.width / 2) * 180 / Math.PI; }; drag(svg, event => { const d = (angle(event) - from + 540) % 360 - 180, steps = Math.round(d * 26 / 360); shift = (start - steps + 52) % 26; show(d - steps * 360 / 26); }, event => { from = angle(event); start = shift; }, () => show()); svg.addEventListener('keydown', event => { const by = { ArrowRight: -1, ArrowLeft: 1, ArrowUp: 1, ArrowDown: -1 }[event.key]; if (by) { event.preventDefault(); shift = (shift + by + 26) % 26; show(); } }); box.addEventListener('input', () => show()); swap.addEventListener('click', () => { const out = root.querySelector('.out').textContent; back = !back; box.value = out; show(); }); show();
</script>
```

## Abacus
Push the beads over and read it off.
> Build the counting frame for a primary school that's short of real ones.
- Ten beads on a wire. Press one and it slides, taking the others with it.
- Each wire's marked Th, H, T or O, the way they are at school.
- The number's there in figures and in words.
- When a wire's full, "swap" trades it for one on the next.
Avoid: a column of zeros, beads that need dragging exactly, stars for getting it right.
Done: "two hundred and four" stops being written 2004.
Also: counting frame, place value, soroban, beads, maths
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
.u-beads { --w: 29rem; } .u-beads .frame { padding: 6px 14px 6px 48px; background: #a5683e; border: 4px solid #17191c; border-radius: 12px; } .u-beads .wire { position: relative; height: 56px; cursor: pointer; } .u-beads .wire::before { content: ""; position: absolute; left: -10px; right: -14px; top: 26px; height: 5px; background: #17191c; } .u-beads .wire i { position: absolute; top: 8px; width: 7.2%; height: 40px; background: var(--k); border: 3px solid #17191c; border-radius: 10px; left: var(--x); transition: left .2s; } .u-beads .wire b { position: absolute; left: -38px; top: 15px; font-size: 1.125rem; font-weight: 850; color: #fff; } .u-beads .wire:focus-visible { outline: 3px solid #fff; border-radius: 8px; } .u-beads .names { display: grid; margin: 14px 0; } .u-beads .u-big { display: block; margin-bottom: 4px; } .u-beads h3 { min-height: 2.2em; font-size: 1.25rem; }
</style>
<section class="u-box u-beads"><b class="u-big"></b><h3 role="status"></h3><div class="frame"></div><p style="margin: 12px 0; min-height: 1.4em"></p><button type="button" class="u-btn"></button></section>
<script>
const wires = [['Thousands', 0, '#2f55e0'], ['Hundreds', 2, '#f2542d'], ['Tens', 4, '#f8b62b'], ['Ones', 10, '#c8dc4b']], root = document.querySelector('.u-beads'), frame = root.querySelector('.frame'), swap = root.querySelector('button'), small = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), tens = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const under = n => n < 20 ? small[n] : `${tens[(n / 10 | 0) - 2]}${n % 10 ? `-${small[n % 10]}` : ''}`, words = n => { if (n < 100) return under(n); if (n < 1000) return `${small[n / 100 | 0]} hundred${n % 100 ? ` and ${under(n % 100)}` : ''}`; const rest = n % 1000; return `${words(n / 1000 | 0)} thousand${rest ? `${rest < 100 ? ' and' : ','} ${words(rest)}` : ''}`; };
frame.innerHTML = wires.map(([name, , k], i) => `<div class="wire" role="slider" tabindex="0" data-i="${i}" aria-label="${name}" aria-valuemin="0" aria-valuemax="10" style="--k: ${k}">${'<i></i>'.repeat(10)}<b>${['Th', 'H', 'T', 'O'][i]}</b></div>`).join('');
const show = () => { [...frame.children].forEach((w, i) => { const n = wires[i][1]; w.querySelectorAll('i').forEach((b, k) => b.style.setProperty('--x', `${k < n ? k * 7.4 : 100 - (10 - k) * 7.4}%`)); w.setAttribute('aria-valuenow', n); }); const all = wires.reduce((a, [, n], i) => a + n * 10 ** (3 - i), 0), full = wires.findLastIndex(([, n], i) => n === 10 && i && wires[i - 1][1] < 10), text = words(all); root.querySelector('.u-big').textContent = all.toLocaleString('en-GB'); root.querySelector('h3').textContent = text[0].toUpperCase() + text.slice(1); root.querySelector('p').textContent = full > 0 ? `That’s ten ${wires[full][0].toLowerCase()}. Same as one on the wire above.` : 'Thousands at the top, ones at the bottom.'; swap.hidden = full < 1; swap.textContent = 'Swap ten for one'; swap.dataset.i = full; };
frame.addEventListener('click', event => { const w = event.target.closest('.wire'); if (!w) return; const row = wires[w.dataset.i], k = [...w.children].indexOf(event.target); if (k >= 0 && k < 10) row[1] = k < row[1] ? k : k + 1; show(); }); frame.addEventListener('keydown', event => { const by = { ArrowLeft: 1, ArrowRight: -1, ArrowUp: 1, ArrowDown: -1 }[event.key], row = wires[event.target.dataset.i]; if (by && row) { event.preventDefault(); row[1] = Math.max(0, Math.min(10, row[1] + by)); show(); } }); swap.addEventListener('click', () => { const i = +swap.dataset.i; wires[i][1] = 0; wires[i - 1][1]++; show(); }); show();
</script>
```

## Screen ruler
Real centimetres, on any screen.
> Build the "measure your finger" page for somebody who sells rings by post.
- No screen knows how big it is, so you show it once with a bank card.
- After that the centimetres are real, and it remembers.
- There are inches along the other edge.
- It doesn't pretend. Until you've matched the card, it says it's a guess.
Avoid: assuming, asking for the screen's size in inches, a ruler you can't line up.
Done: the ring fits.
Also: calibrate, measure, ring size, actual size, true size
Stage: wide 480
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-ruler { --w: 50rem; } .u-ruler .rule { height: 92px; margin: 14px 0 18px; overflow: hidden; background: #f8b62b; border: 3px solid #17191c; border-radius: 6px; } .u-ruler .rule svg { height: 100%; } .u-ruler .rule svg text { font: 800 16px var(--u-font); text-anchor: middle; fill: #17191c; } .u-ruler .match { display: grid; grid-template-columns: auto 1fr; gap: 22px; align-items: center; } .u-ruler .card { width: calc(var(--mm) * 85.6px); height: calc(var(--mm) * 54px); max-width: 100%; padding: calc(var(--mm) * 5px); color: #fff; background: #7b1832; border-radius: calc(var(--mm) * 3px); font-weight: 750; line-height: 1.2; } .u-ruler .u-range { margin: 8px 0; }
@media (max-width: 38rem) { .u-ruler .match { grid-template-columns: 1fr; gap: 12px; overflow: hidden; } .u-ruler .card { width: calc(var(--mm) * 54px); max-width: none; height: 150px; border-radius: calc(var(--mm) * 3px) calc(var(--mm) * 3px) 0 0; } }
</style>
<section class="u-box u-ruler"><h3 role="status"></h3><div class="rule"><svg aria-hidden="true"></svg></div><div class="match"><div class="card">Stand a real card up against this one</div><div><label for="u-size">Slide until they’re the same size</label><div class="u-range"><input id="u-size" type="range" min="2.6" max="7" step="0.01"></div><button type="button" class="u-btn main">That’s it</button></div></div></section>
<script>
const root = document.querySelector('.u-ruler'), svg = root.querySelector('svg'), slider = root.querySelector('input'), save = root.querySelector('button'), kept = (() => { try { return +localStorage.getItem('screen-mm'); } catch { return 0; } })(); let mm = kept || (matchMedia('(pointer: coarse)').matches ? 5.4 : 3.78), sure = Boolean(kept); slider.value = mm;
const show = () => { const w = svg.clientWidth; svg.setAttribute('viewBox', `0 0 ${w} 86`); let marks = '', text = ''; for (let i = 0; 8 + i * mm < w; i++) { const x = 8 + i * mm; marks += `M${x} 0v${i % 10 ? i % 5 ? 9 : 15 : 22}`; if (i % 10 === 0 && i) text += `<text x="${x}" y="38">${i / 10}</text>`; } for (let i = 0; 8 + i * mm * 3.175 < w; i++) { const x = 8 + i * mm * 3.175; marks += `M${x} 86v-${i % 8 ? i % 4 ? 8 : 14 : 20}`; if (i % 8 === 0 && i) text += `<text x="${x}" y="62">${i / 8}</text>`; } svg.innerHTML = `<path stroke="#17191c" stroke-width="1.5" d="${marks}"/>${text}`; root.style.setProperty('--mm', mm); slider.parentNode.style.setProperty('--at', (mm - 2.6) / 4.4); root.querySelector('h3').textContent = sure ? 'These are real centimetres' : 'This is only a guess, so far'; save.textContent = sure ? 'Saved' : 'That’s it'; };
slider.addEventListener('input', () => { mm = +slider.value; sure = false; show(); }); save.addEventListener('click', () => { sure = true; try { localStorage.setItem('screen-mm', mm); } catch { /* it'll ask again next time */ } show(); }); new ResizeObserver(show).observe(svg);
</script>
```

## DNA sequence
Four letters, read three at a time.
> Build the gene reader for a sixth-form open day. It's the start of the one for insulin.
- Both strands are there, so every letter sits with its partner.
- The letters are set out in threes, with what each three makes written underneath.
- Press a letter to change it, and it says whether that matters.
- Type a few letters and it marks everywhere they turn up.
Avoid: a wall of letters with no gaps, a colour for each letter and no key, a made-up gene.
Done: somebody changes one letter and breaks it.
Also: gene viewer, genome, codon, base pairs, mutation, amino acids, protein
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-gene { --w: 34rem; } .u-gene .strand { display: grid; grid-template-columns: repeat(auto-fill, minmax(82px, 1fr)); gap: 12px 4px; margin: 14px 0 16px; } .u-gene .three { display: grid; grid-template-columns: repeat(3, 1fr); text-align: center; } .u-gene .three button, .u-gene .three span { padding: 0; font: 750 1.1875rem/1 ui-monospace, Menlo, monospace; color: #17191c; } .u-gene .three button { height: 38px; background: #fff; border: solid #17191c; border-width: 2px 1px 2px 1px; cursor: pointer; } .u-gene .three button:first-child { border-left-width: 2px; border-radius: 7px 0 0 0; } .u-gene .three button:nth-child(3) { border-right-width: 2px; border-radius: 0 7px 0 0; } .u-gene .three button:focus-visible { position: relative; outline: 3px solid #2f55e0; } .u-gene .three span { display: grid; place-items: center; height: 30px; font-weight: 500; background: #e4c2cb; border-bottom: 2px solid #17191c; } .u-gene .three b { grid-column: 1 / -1; margin-top: 3px; line-height: 1.2; } .u-gene .found { background: #f8b62b; } .u-gene .three .new { color: #fff; background: #7b1832; } .u-gene .off { opacity: .35; } .u-gene form { display: flex; align-items: end; gap: 8px; } .u-gene form label { flex: 1; font-weight: 650; } .u-gene form input { margin-top: 4px; font-family: ui-monospace, Menlo, monospace; } @media (max-width: 30rem) { .u-gene h3 { min-height: 2.16em; } }
</style>
<section class="u-box u-gene"><h3 role="status">How the insulin gene begins</h3><div class="strand"></div><form><label>Look for<input class="u-input" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CTG"></label><button type="button" class="u-btn">Put it back</button></form></section>
<script>
const real = 'ATGGCCCTGTGGATGCGCCTCCTGCCCCTGCTGGCG', order = 'TCAG', code = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', names = { A: 'Alanine', R: 'Arginine', N: 'Asparagine', D: 'Aspartate', C: 'Cysteine', Q: 'Glutamine', E: 'Glutamate', G: 'Glycine', H: 'Histidine', I: 'Isoleucine', L: 'Leucine', K: 'Lysine', M: 'Methionine', F: 'Phenylalanine', P: 'Proline', S: 'Serine', T: 'Threonine', W: 'Tryptophan', Y: 'Tyrosine', V: 'Valine', '*': 'Stop' }, short = { A: 'Ala', R: 'Arg', N: 'Asn', D: 'Asp', C: 'Cys', Q: 'Gln', E: 'Glu', G: 'Gly', H: 'His', I: 'Ile', L: 'Leu', K: 'Lys', M: 'Met', F: 'Phe', P: 'Pro', S: 'Ser', T: 'Thr', W: 'Trp', Y: 'Tyr', V: 'Val', '*': 'Stop' }, pair = { A: 'T', T: 'A', C: 'G', G: 'C' };
const root = document.querySelector('.u-gene'), strand = root.querySelector('.strand'), title = root.querySelector('h3'), field = root.querySelector('input'), back = root.querySelector('.u-btn'); let gene = real, look = ''; const makes = three => code[order.indexOf(three[0]) * 16 + order.indexOf(three[1]) * 4 + order.indexOf(three[2])], threes = text => text.match(/.{3}/g);
const show = focus => { const all = threes(gene), stop = all.findIndex(t => makes(t) === '*'), hit = new Set(); if (look) for (let i = gene.indexOf(look); i >= 0; i = gene.indexOf(look, i + 1)) for (let j = 0; j < look.length; j++) hit.add(i + j);
  strand.innerHTML = all.map((three, n) => { const past = stop >= 0 && n > stop || makes(all[0]) !== 'M'; return `<div class="three ${past ? 'off' : ''}">${[...three].map((l, j) => { const i = n * 3 + j; return `<button type="button" data-i="${i}" class="${l !== real[i] ? 'new' : hit.has(i) ? 'found' : ''}" aria-label="Letter ${i + 1}, ${l}. Change it">${l}</button>`; }).join('')}${[...three].map(l => `<span aria-hidden="true">${pair[l]}</span>`).join('')}<b>${short[makes(three)]}</b></div>`; }).join(''); back.disabled = gene === real; if (focus !== undefined) strand.querySelector(`[data-i="${focus}"]`).focus(); };
const matters = i => { const n = Math.floor(i / 3), was = makes(threes(real)[n]), now = makes(threes(gene)[n]), name = names[was]; return gene[i] === real[i] ? 'Back as it was' : !n ? 'Without that start, nothing gets made' : now === '*' ? 'It stops there, so the rest never gets made' : now === was ? `No difference. It still makes ${name.toLowerCase()}` : `${name} has turned into ${names[now].toLowerCase()}`; };
strand.addEventListener('click', event => { const i = event.target.closest('button')?.dataset.i; if (i === undefined) return; const n = +i; gene = gene.slice(0, n) + 'ACGT'['ACGT'.indexOf(gene[n]) + 1 & 3] + gene.slice(n + 1); show(n); title.textContent = matters(n); });
back.addEventListener('click', () => { gene = real; show(); title.textContent = 'How the insulin gene begins'; field.focus(); });
field.addEventListener('input', () => { look = field.value = field.value.toUpperCase().replace(/[^ACGT]/g, ''); show(); let times = 0; if (look) for (let i = gene.indexOf(look); i >= 0; i = gene.indexOf(look, i + 1)) times++; title.textContent = look ? `${look} turns up ${times === 0 ? 'nowhere here' : times === 1 ? 'once' : times === 2 ? 'twice' : `${times} times`}` : 'How the insulin gene begins'; }); root.querySelector('form').addEventListener('submit', event => event.preventDefault()); show();
</script>
```

## Orrery
Where the planets really are today, and where they'll be in June.
> Build the page for an astronomy club, for people who want to know what that bright thing is.
- The planets sit where they are right now. Slide the date, or let it run, and they go round at their true speeds.
- Press one to see where to look for it from here: evening, morning, all night, or not at all.
- A line from Earth shows why. If it goes past the Sun, you won't see it.
- The distances are squashed so they all fit, and it says so.
Avoid: a spinning galaxy, glowing trails, facts about how many Earths would fit inside.
Done: somebody goes outside and finds it.
Also: solar system, planets tonight, planetarium, stargazing, astronomy
Stage: wide 520
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-orrery { --w: 54rem; display: grid; grid-template-columns: minmax(0, 27rem) minmax(0, 1fr); gap: 20px 40px; align-items: center; } .u-orrery .sky { overflow: visible; } .u-orrery .sky .way { fill: none; stroke: #fff; stroke-opacity: .35; stroke-width: 1.5; } .u-orrery .sky .look { stroke: #f8b62b; stroke-width: 3; stroke-dasharray: 3 8; stroke-linecap: round; } .u-orrery .sky g[role] { cursor: pointer; outline-color: transparent; } .u-orrery .sky g[role] > .hit { fill: transparent; stroke: transparent; stroke-width: 3; } .u-orrery .sky g[aria-pressed="true"] > .hit { stroke: #f8b62b; } .u-orrery .sky g[role]:focus-visible > .hit { stroke: #fff; stroke-width: 5; } .u-orrery .sky text { font: 700 17px var(--u-font); fill: #fff; } .u-orrery .day { font-weight: 600; } .u-orrery h3 { margin: 4px 0 8px; font-size: 2.25rem; line-height: 1; } .u-orrery .where { min-height: 5.6em; } .u-orrery .do { display: flex; gap: 8px; margin: 4px 0 14px; } .u-orrery small { font-size: 1rem; color: var(--u-muted); } @media (max-width: 640px) { .u-orrery { grid-template-columns: minmax(0, 1fr); } }
</style>
<section class="u-box u-orrery"><svg class="sky" viewBox="-200 -200 400 400" role="group" aria-label="The Sun and six planets, seen from above"></svg><div><p class="day"></p><h3></h3><p class="where" role="status"></p><div class="u-range"><input type="range" min="0" max="730" value="0" aria-label="Date"></div><div class="do"><button type="button" class="u-btn main"></button><button type="button" class="u-btn">Today</button></div><small>The rings are evenly spaced so they fit. Saturn’s really six times further out than Mars.</small></div></section>
<script>
const root = document.querySelector('.u-orrery'), sky = root.querySelector('.sky'), dayText = root.querySelector('.day'), name = root.querySelector('h3'), where = root.querySelector('.where'), slide = root.querySelector('input'), [play, today] = root.querySelectorAll('.do button'), rad = Math.PI / 180;
// Place in 2000, degrees a day, where it's nearest the Sun, how far from round, and how far out compared with Earth. Good to about a degree.
const planets = { Mercury: [252.25, 4.0923388, 77.46, .2056, .387, 88], Venus: [181.98, 1.6021305, 131.56, .0068, .723, 225], Earth: [100.46, .9856474, 102.94, .0167, 1, 365], Mars: [355.43, .5240208, 336.04, .0934, 1.524, 687], Jupiter: [34.4, .0830853, 14.75, .0484, 5.203, 4333], Saturn: [49.94, .0334442, 92.43, .0542, 9.537, 10759] };
const place = (p, t) => { const [at, speed, near, odd, far] = planets[p], m = (at + speed * (t - Date.UTC(2000, 0, 1, 12)) / 864e5 - near) * rad, v = m + 2 * odd * Math.sin(m) + 1.25 * odd * odd * Math.sin(2 * m), r = far * (1 - odd * odd) / (1 + odd * Math.cos(v)), turn = v + near * rad; return { x: r * Math.cos(turn), y: r * Math.sin(turn), turn }; };
const seen = (p, t) => { const e = place('Earth', t), q = place(p, t), at = Math.atan2(q.y - e.y, q.x - e.x) - Math.atan2(-e.y, -e.x); return (at / rad + 900) % 360 - 180; };
const looks = { Mercury: '<circle r="7" fill="#c9cdd3"/>', Venus: '<circle r="10" fill="#fff3c4"/>', Earth: '<circle r="11" fill="#8ecbf5"/><path d="M-8-5q6-6 11-3t-2 7q-7 4-9-4zM2 4q6-3 7 1-3 5-7 4z" fill="#16794a"/>', Mars: '<circle r="9" fill="#f2542d"/>', Jupiter: '<circle r="17" fill="#e8b28c"/><path d="M-16-6h32M-17 1h34M-15 8h30" stroke="#a5673b" stroke-width="3"/>', Saturn: '<circle r="13" fill="#f8d778"/><ellipse rx="23" ry="6" fill="none" stroke="#fffaf0" stroke-width="4" transform="rotate(-18)"/>' }, names = Object.keys(planets), ring = i => 46 + i * 27; let at = 'Venus', from = 0, going;
sky.innerHTML = `<circle r="198" fill="#14205a"/>${names.map((_, i) => `<circle class="way" r="${ring(i)}"/>`).join('')}<path class="look"/><circle r="20" fill="#f8b62b"/>${names.map((p, i) => `<g role="button" tabindex="0" aria-label="${p}" data-p="${p}"><circle class="hit" r="${i > 3 ? 26 : 19}"/>${looks[p]}<text y="${i > 3 ? 44 : 36}" text-anchor="middle">${p === 'Earth' ? 'You' : p}</text></g>`).join('')}`; const spots = [...sky.querySelectorAll('g[role]')];
const long = d => d < 100 ? `${d} days` : d < 700 ? d === 365 ? 'a year' : `${Math.round(d / 30.4)} months` : `${Math.round(d / 365.25)} years`;
const show = () => { const t = Date.now() + from * 864e5, xy = names.map((p, i) => { const { turn } = place(p, t); return [ring(i) * Math.cos(turn), -ring(i) * Math.sin(turn)]; }); spots.forEach((g, i) => { g.setAttribute('transform', `translate(${xy[i].map(n => n.toFixed(1))})`); g.ariaPressed = names[i] === at; g.lastChild.style.display = names[i] === at || names[i] === 'Earth' ? '' : 'none'; }); const you = xy[2], it = xy[names.indexOf(at)]; sky.querySelector('.look').setAttribute('d', at === 'Earth' ? '' : `M${you.map(n => n.toFixed(1))}L${it.map(n => n.toFixed(1))}`);
  dayText.textContent = new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); name.textContent = at; const e = at === 'Earth' ? 0 : seen(at, t), away = Math.abs(e); const text = at === 'Earth' ? 'That’s us. Press another one to see where to look for it.' : `${away < 14 ? 'Lost in the Sun’s glare, so you won’t see it.' : away > 150 ? 'Up all night. It’s opposite the Sun, so it’s as bright as it gets.' : away > 80 && e < 0 ? 'Rises late and stays up till dawn.' : away > 80 ? 'Already up when it gets dark, and sets in the night.' : e > 0 ? 'Look west, soon after sunset.' : 'Look east, just before sunrise.'} It takes ${long(planets[at][5])} to go round.`; if (where.textContent !== text) where.textContent = text; slide.value = from; slide.ariaValueText = dayText.textContent; slide.parentElement.style.setProperty('--at', from / 730); play.textContent = going ? 'Stop' : 'Let it run'; };
sky.addEventListener('click', event => { const g = event.target.closest('g[role]'); if (g) { at = g.dataset.p; show(); } }); sky.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && event.target.dataset.p) { event.preventDefault(); at = event.target.dataset.p; show(); } });
const halt = () => { clearInterval(going); going = 0; }; slide.addEventListener('input', () => { halt(); from = +slide.value; show(); }); play.addEventListener('click', () => { if (going) halt(); else { if (from >= 730) from = 0; going = setInterval(() => { from = Math.min(730, from + 1.5); if (from >= 730) halt(); show(); }, 50); } show(); }); today.addEventListener('click', () => { halt(); from = 0; show(); }); show();
</script>
```
