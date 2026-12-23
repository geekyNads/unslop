---
title: Pickers
order: 4
intro: For values you find by feel, such as a colour, an angle or a price range. Each one shows its result while you move, and takes a typed number too.
ink: pink
cover: colour-picker 400
---

## Slider
Good for a rough amount, with the exact one written beside it.
> Build a slider for how far someone will travel to a second-hand market, from 1 to 50 miles.
- The value is written above the track and updates while dragging.
- The scale is not even: the first half covers 1 to 10 miles, because that's where people choose.
- Arrow keys move by one step and Page Up and Page Down by five.
- A tick mark shows the usual choice, and the handle settles on it when close.
Avoid: a bubble that follows the handle and hides under a thumb, a slider for a number people know exactly, labels at the ends only.
Done: setting exactly 7 miles takes one drag or a few key presses.
Also: range, range input, track bar
```html
<style>
/*field*/
/*range*/
.u-far output { font-size: 2rem; font-weight: 750; line-height: 1.1; letter-spacing: -.03em; }
.u-far div + p { display: flex; justify-content: space-between; }
</style>
<div class="u-field u-far" style="width: min(20rem, 100%)">
  <label for="far">How far will you go?</label>
  <output for="far"></output>
  <div class="u-range"><input type="range" id="far" min="0" max="20" value="6"></div>
  <p class="u-hint"><span>1 mile</span><span>50 miles</span></p>
</div>
<script>
const far = document.getElementById('far'), said = document.querySelector('.u-far output');
const miles = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20, 25, 30, 35, 40, 45, 50];
const show = () => {
  const text = miles[far.value] === 1 ? '1 mile' : `${miles[far.value]} miles`;
  said.textContent = text; far.setAttribute('aria-valuetext', text);
  far.parentElement.style.setProperty('--at', far.value / 20);
};
far.addEventListener('input', show);
show();
</script>
```

## Range slider
Two handles for a from and a to.
> Build the price filter for a camera shop, from £0 to £2,000, with the number of cameras at each price.
- Bars behind the track show where the cameras are, so nobody picks an empty range.
- The handles can meet but never swap places.
- Both ends can also be typed.
- The count of matches updates while dragging.
Avoid: handles that overlap so one can't be grabbed, a filter that only applies after a button press, bars with no meaning.
Done: with both handles at £500 you can still drag either one away.
Also: dual slider, two-thumb slider, price range
Stage: half 340
```html
<style>
/*field*/
/*range*/
.u-price { width: min(26rem, 100%); }
.u-bars { display: flex; align-items: end; gap: 3px; height: 90px; padding: 0 14px; margin-bottom: -22px; }
.u-bars i { flex: 1; height: calc(var(--h) * 1%); background: var(--u-edge); opacity: .45; }
.u-bars i.in { background: var(--u-accent); opacity: 1; }
.u-price .u-range::after { left: calc(14px + var(--from) * (100% - 28px)); width: calc((var(--to) - var(--from)) * (100% - 28px)); }
.u-price .u-range input { pointer-events: none; }
.u-price .u-range input::-webkit-slider-thumb { pointer-events: auto; }
.u-price .u-range input::-moz-range-thumb { pointer-events: auto; }
.u-ends { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.u-ends label { display: flex; align-items: center; gap: 8px; font-weight: 400; }
.u-ends .u-input { width: 5.5rem; }
.u-ends b { margin-left: auto; }
</style>
<div class="u-field u-price">
  <span class="u-label">Price</span>
  <div class="u-bars" aria-hidden="true"></div>
  <div class="u-range"><input type="range" aria-label="Lowest price" min="0" max="2000" step="50" value="250"><input type="range" aria-label="Highest price" min="0" max="2000" step="50" value="900"></div>
  <div class="u-ends"><label>£<input class="u-input" inputmode="numeric" aria-label="From, in pounds"></label>to<label>£<input class="u-input" inputmode="numeric" aria-label="To, in pounds"></label><b role="status"></b></div>
</div>
<script>
const stock = [2, 6, 14, 22, 31, 27, 24, 15, 18, 9, 7, 8, 4, 3, 5, 2, 1, 2, 1, 1], root = document.querySelector('.u-price');
const [low, high] = root.querySelectorAll('[type=range]'), [from, to] = root.querySelectorAll('.u-ends input'), bars = root.querySelector('.u-bars');
bars.innerHTML = stock.map(count => `<i style="--h:${count * 3}"></i>`).join('');
const show = () => {
  const [a, b] = [+low.value, +high.value], track = low.parentElement.style;
  track.setProperty('--from', a / 2000); track.setProperty('--to', b / 2000);
  from.value = a.toLocaleString('en-GB'); to.value = b.toLocaleString('en-GB');
  low.style.zIndex = a > 1000 ? 2 : 1; // keep a handle reachable when both sit at one end
  const inside = stock.map((_, i) => i * 100 >= a && (i + 1) * 100 <= b);
  [...bars.children].forEach((bar, i) => bar.classList.toggle('in', inside[i]));
  root.querySelector('b').textContent = `${stock.reduce((sum, count, i) => sum + (inside[i] ? count : 0), 0)} cameras`;
};
low.addEventListener('input', () => { low.value = Math.min(low.value, high.value); show(); });
high.addEventListener('input', () => { high.value = Math.max(low.value, high.value); show(); });
from.addEventListener('change', () => { low.value = Math.min(from.value.replace(/\D/g, ''), high.value); show(); });
to.addEventListener('change', () => { high.value = Math.max(to.value.replace(/\D/g, ''), low.value); show(); });
show();
</script>
```

## Knob
Turn it by dragging up and down.
> Build the cutoff knob on a synthesiser, from 20 Hz to 20 kHz.
- Dragging up raises the value and down lowers it. Holding Shift makes it finer.
- Marks around the edge show the range, and the pointer shows the value.
- It's a slider to a screen reader, and arrow keys work.
- Double-click puts it back to its starting value.
Avoid: having to trace a circle with the mouse, shiny metal effects, no number.
Done: you can land on 440 Hz with Shift held down.
Also: dial, rotary
```html
<style>
.u-knob { display: grid; justify-items: center; gap: 4px; font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-dial { position: relative; width: 150px; height: 150px; border-radius: 50%; touch-action: none; cursor: ns-resize; }
.u-dial svg { position: absolute; inset: 0; stroke: var(--u-ink); stroke-width: 1.2; }
.u-dial svg .on { stroke-width: 3; }
.u-dial i { position: absolute; inset: 24px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: 50%; box-shadow: inset 0 -7px var(--u-line); }
.u-dial b { position: absolute; inset: 24px; rotate: var(--turn); }
.u-dial b::before { content: ""; position: absolute; left: calc(50% - 3px); top: 8px; width: 6px; height: 26px; background: var(--u-accent); border-radius: 2px; }
.u-knob output { font-size: 1.5rem; font-weight: 750; letter-spacing: -.02em; }
</style>
<div class="u-knob"><span id="cut">Cutoff</span><div class="u-dial" role="slider" tabindex="0" aria-labelledby="cut" aria-valuemin="20" aria-valuemax="20000"><svg viewBox="0 0 100 100" aria-hidden="true"></svg><i></i><b></b></div><output></output></div>
<script>
/*drag-js*/
const dial = document.querySelector('.u-dial'), said = document.querySelector('.u-knob output'), marks = 31;
let at = .45, from;
dial.querySelector('svg').innerHTML = Array.from({ length: marks }, (_, i) => { const turn = (i / (marks - 1) * 270 - 225) * Math.PI / 180, dot = r => `${50 + Math.cos(turn) * r} ${50 + Math.sin(turn) * r}`; return `<path d="M${dot(i % 5 ? 43 : 40)} ${dot(48)}"/>`.replace(/M(\S+ \S+) /, 'M$1L'); }).join('');
const put = next => {
  at = Math.min(1, Math.max(0, next));
  const hertz = 20 * 1000 ** at, text = hertz < 1000 ? `${Math.round(hertz)} Hz` : `${(hertz / 1000).toFixed(1)} kHz`;
  dial.style.setProperty('--turn', `${at * 270 - 135}deg`);
  dial.setAttribute('aria-valuenow', Math.round(hertz)); dial.setAttribute('aria-valuetext', text); said.textContent = text;
  dial.querySelectorAll('path').forEach((mark, i) => mark.classList.toggle('on', i <= at * (marks - 1)));
};
let y;
drag(dial, event => { put(at + (y - event.clientY) / (event.shiftKey ? 1600 : 220)); y = event.clientY; }, event => { y = event.clientY; });
dial.addEventListener('dblclick', () => put(.45));
dial.addEventListener('keydown', event => {
  const step = { ArrowUp: .01, ArrowRight: .01, ArrowDown: -.01, ArrowLeft: -.01, PageUp: .1, PageDown: -.1 }[event.key];
  if (step) { event.preventDefault(); put(at + step * (event.shiftKey ? .2 : 1)); }
});
put(at);
</script>
```

## Angle picker
Point it where it should go.
> Build the control that sets which way a shadow falls on a drawing, in degrees.
- The hand follows the pointer around the circle.
- Shift snaps to every 45 degrees. Arrow keys turn it by one.
- The number can be typed, and 370 becomes 10.
- The effect shows next to it as it turns.
Avoid: a full circle for something with a start and an end, a tiny handle, an unlabelled number.
Done: typing 135 and dragging to 135 give the same drawing.
Also: angle slider, rotation
```html
<style>
/*field*/
.u-angle { display: flex; align-items: center; gap: 28px; width: auto; }
.u-angle > div { position: relative; width: 116px; height: 116px; box-sizing: border-box; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: 50%; box-shadow: inset 0 0 0 7px var(--u-panel); touch-action: none; cursor: grab; }
.u-angle > div::before { content: ""; position: absolute; left: calc(50% - 2px); top: 10px; width: 4px; height: 47px; background: var(--u-accent); border-radius: 2px; transform-origin: 50% 100%; rotate: var(--turn); }
.u-angle > div::after { content: ""; position: absolute; inset: calc(50% - 7px); background: var(--u-ink); border-radius: 50%; }
.u-angle b { display: block; width: 76px; height: 60px; margin-bottom: 26px; background: var(--u-ground); border: 1px solid var(--u-ink); box-shadow: var(--dx) var(--dy) var(--u-accent); }
.u-angle .u-input { width: 5.5rem; }
</style>
<div class="u-field u-angle">
  <div role="slider" tabindex="0" aria-label="Shadow direction" aria-valuemin="0" aria-valuemax="359"></div>
  <span><b></b><input class="u-input" aria-label="Shadow direction, in degrees" inputmode="numeric"></span>
</div>
<script>
/*drag-js*/
const root = document.querySelector('.u-angle'), dial = root.querySelector('div'), box = root.querySelector('input');
let turn;
const put = next => {
  turn = ((Math.round(next) % 360) + 360) % 360;
  root.style.setProperty('--turn', `${turn}deg`);
  root.style.setProperty('--dx', `${Math.sin(turn * Math.PI / 180) * 14}px`); root.style.setProperty('--dy', `${-Math.cos(turn * Math.PI / 180) * 14}px`);
  dial.setAttribute('aria-valuenow', turn); dial.setAttribute('aria-valuetext', `${turn} degrees`); box.value = `${turn}°`;
};
const point = event => {
  const { left, top, width } = dial.getBoundingClientRect(), angle = Math.atan2(event.clientX - left - width / 2, top + width / 2 - event.clientY) * 180 / Math.PI;
  put(event.shiftKey ? Math.round(angle / 45) * 45 : angle);
};
drag(dial, point, point);
dial.addEventListener('keydown', event => { const step = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[event.key]; if (step) { event.preventDefault(); put(turn + step * (event.shiftKey ? 45 : 1)); } });
box.addEventListener('change', () => put(parseFloat(box.value) || 0));
put(135);
</script>
```

## Wheel picker
Columns you flick, with the choice in the middle.
> Build the timer setter in a cooking app: hours and minutes.
- Each column scrolls by itself and settles with a value in the marked row.
- The chosen row is larger and darker than its neighbours.
- Each column is a list to a screen reader, and arrow keys move it one step.
- The total is written out as a sentence.
Avoid: more than three columns, fading so much that the neighbours can't be read, wheels for a date of birth.
Done: one flick gets you close and one tap on a neighbour finishes it.
Also: scroll picker, picker view, ios picker
Stage: 320
```html
<style>
.u-wheel { position: relative; display: flex; justify-content: center; gap: 8px; width: 15rem; height: 176px; overflow: hidden; font: 1.25rem/44px var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-wheel::before { content: ""; position: absolute; left: 0; right: 0; top: 66px; height: 44px; box-sizing: border-box; background: var(--u-tint); border: solid var(--u-ink); border-width: 1px 0; }
.u-wheel ul { position: relative; width: 6.5rem; margin: 0; padding: 66px 0; box-sizing: border-box; overflow-y: auto; scroll-snap-type: y mandatory; scrollbar-width: none; list-style: none; text-align: center; outline-offset: -4px; }
.u-wheel li { height: 44px; color: var(--u-muted); scroll-snap-align: center; cursor: pointer; }
.u-wheel [aria-selected="true"] { font-weight: 750; color: var(--u-ink); }
.u-total { margin: 0; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
</style>
<div class="u-wheel"><ul role="listbox" tabindex="0" aria-label="Hours"></ul><ul role="listbox" tabindex="0" aria-label="Minutes"></ul></div>
<p class="u-total" role="status"></p>
<script>
const [hours, minutes] = document.querySelectorAll('.u-wheel ul'), total = document.querySelector('.u-total'), value = [1, 4];
const say = () => { const end = new Date(Date.now() + (value[0] * 60 + value[1] * 5) * 6e4); total.textContent = `Rings at ${end.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`; };
const wheel = (list, column, names) => {
  list.innerHTML = names.map(name => `<li role="option">${name}</li>`).join('');
  const go = i => list.scrollTo({ top: i * 44, behavior: 'smooth' });
  const mark = () => { value[column] = Math.min(names.length - 1, Math.max(0, Math.round(list.scrollTop / 44))); [...list.children].forEach((item, i) => item.setAttribute('aria-selected', i === value[column])); say(); };
  list.addEventListener('scroll', mark);
  list.addEventListener('click', event => go([...list.children].indexOf(event.target)));
  list.addEventListener('keydown', event => { const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]; if (step) { event.preventDefault(); go(value[column] + step); } });
  list.scrollTop = value[column] * 44; mark();
};
wheel(hours, 0, Array.from({ length: 13 }, (_, i) => `${i} h`));
wheel(minutes, 1, Array.from({ length: 12 }, (_, i) => `${i * 5} min`));
</script>
```

## Colour picker
Find a colour by eye, or paste its code.
> Build the colour picker for a shop's brand colour, with a check that text on it can be read.
- A square sets how strong and how bright, and a bar sets the hue.
- The hex field accepts three or six digits, with or without the hash.
- It says whether black or white text works on the colour, with the contrast ratio.
- Arrow keys move both handles.
Avoid: a colour wheel with no text field, opening the system picker, sliders for red, green and blue only.
Done: pasting "2f55e0" moves both handles to the right place.
Also: color picker, colour wheel, color wheel, hex
Stage: half 400
Needs: gradient
```html
<style>
/*field*/
.u-colour { width: min(19rem, 100%); gap: 12px; }
.u-area { position: relative; height: 170px; border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); touch-action: none; cursor: crosshair; background: linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(var(--hue) 100% 50%)); }
.u-hue { position: relative; height: 24px; border: 1px solid var(--u-ink); border-radius: var(--u-r-control); touch-action: none; cursor: ew-resize; background: linear-gradient(to right, red, #ff0, lime, cyan, blue, magenta, red); }
.u-area i, .u-hue i { position: absolute; width: 22px; height: 22px; margin: -12px; box-sizing: border-box; border: 3px solid #fff; outline: 1px solid #17191c; border-radius: 50%; background: var(--now); pointer-events: none; }
.u-hue i { top: 11px; background: hsl(var(--hue) 100% 50%); }
.u-colour > span { display: flex; gap: 10px; align-items: stretch; }
.u-colour .u-input { width: 8rem; }
.u-colour b { display: grid; flex: 1; place-items: center; border-radius: var(--u-r-control); background: var(--now); }
</style>
<div class="u-field u-colour">
  <div class="u-area" role="slider" tabindex="0" aria-label="Strength and brightness"><i></i></div>
  <div class="u-hue" role="slider" tabindex="0" aria-label="Hue" aria-valuemin="0" aria-valuemax="360"><i></i></div>
  <span><input class="u-input" aria-label="Hex colour" spellcheck="false"><b data-loose>Sample</b></span>
  <p class="u-hint" role="status"></p>
</div>
<script>
/*drag-js*/
const root = document.querySelector('.u-colour'), [area, bar] = root.querySelectorAll('[role=slider]'), hex = root.querySelector('input'), sample = root.querySelector('b'), note = root.querySelector('p');
let hue = 228, strong = .79, bright = .88;
const rgb = () => [5, 3, 1].map(n => { const k = (n + hue / 60) % 6; return Math.round(255 * bright * (1 - strong * Math.max(0, Math.min(k, 4 - k, 1)))); });
const light = c => { const [r, g, b] = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const show = typed => {
  const c = rgb(), code = `#${c.map(v => v.toString(16).padStart(2, '0')).join('')}`, onWhite = 1.05 / (light(c) + .05), onBlack = (light(c) + .05) / .05, white = onWhite > onBlack;
  root.style.setProperty('--now', code); root.style.setProperty('--hue', hue);
  area.firstElementChild.style.cssText = `left:${strong * 100}%;top:${(1 - bright) * 100}%`; bar.firstElementChild.style.left = `${hue / 3.6}%`;
  bar.setAttribute('aria-valuenow', Math.round(hue)); area.setAttribute('aria-valuetext', `${Math.round(strong * 100)}% strong, ${Math.round(bright * 100)}% bright`);
  if (!typed) hex.value = code;
  sample.style.color = white ? '#fff' : '#000';
  note.textContent = `Use ${white ? 'white' : 'black'} text on it (contrast ${Math.max(onWhite, onBlack).toFixed(1)})`;
};
const place = (el, event) => { const { left, top, width, height } = el.getBoundingClientRect(), hold = v => Math.min(1, Math.max(0, v)); return [hold((event.clientX - left) / width), hold((event.clientY - top) / height)]; };
const inArea = event => { [strong, bright] = place(area, event); bright = 1 - bright; show(); }, inBar = event => { hue = place(bar, event)[0] * 360; show(); };
drag(area, inArea, inArea); drag(bar, inBar, inBar);
root.addEventListener('keydown', event => {
  const [x, y] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key] ?? [];
  if (x === undefined || event.target === hex) return;
  event.preventDefault();
  if (event.target === bar) hue = (hue + (x + y) * 3 + 360) % 360; else { strong = Math.min(1, Math.max(0, strong + x / 50)); bright = Math.min(1, Math.max(0, bright + y / 50)); }
  show();
});
hex.addEventListener('input', () => {
  let code = hex.value.trim().replace('#', ''); if (/^[\da-f]{3}$/i.test(code)) code = [...code].map(c => c + c).join('');
  if (!/^[\da-f]{6}$/i.test(code)) return;
  const [r, g, b] = code.match(/../g).map(part => parseInt(part, 16) / 255), max = Math.max(r, g, b), gap = max - Math.min(r, g, b);
  if (gap) hue = 60 * ((max === r ? (g - b) / gap : max === g ? 2 + (b - r) / gap : 4 + (r - g) / gap) + 6) % 360;
  strong = max ? gap / max : 0; bright = max; show(true);
});
show();
</script>
```

## Colour swatches
A short set of colours, each with a name.
> Build the colour choice for a front door, with six paints.
- Each swatch is a radio button, and its name shows when it's chosen or focused.
- The choice is marked with a ring and a tick that can be seen on every colour.
- Pale colours have an outline, so they don't vanish into the page.
- A paint that's sold out says so and can't be chosen.
Avoid: circles too small to compare, names that only show on hover, "Colour 3".
Done: someone who can't tell red from green can order the right door.
Also: color swatches, palette, swatch picker
```html
<style>
.u-paints { margin: 0; padding: 0; border: 0; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-paints legend { margin-bottom: 10px; padding: 0; }
.u-paints div { display: flex; flex-wrap: wrap; gap: 8px; }
.u-paints label { position: relative; box-sizing: border-box; width: 42px; height: 62px; background: var(--c); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); cursor: pointer; }
.u-paints input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-paints label:has(:checked) { outline: 3px solid var(--u-ink); outline-offset: 3px; }
.u-paints label:has(:checked)::after { content: ""; position: absolute; inset: 21px 11px; background: var(--t, #fff); clip-path: polygon(12% 48%, 0 62%, 38% 98%, 100% 20%, 86% 6%, 37% 70%); }
.u-paints label:has(:focus-visible) { outline-color: var(--u-accent); }
.u-paints label:has(:disabled) { opacity: .35; cursor: default; }
</style>
<fieldset class="u-paints">
  <legend>Front door: <b>Harbour</b></legend>
  <div>
    <label style="--c: #1f4e6b"><input type="radio" name="p" aria-label="Harbour" checked></label>
    <label style="--c: #a3281e"><input type="radio" name="p" aria-label="Pillar box"></label>
    <label style="--c: #e8b23a; --t: #17191c"><input type="radio" name="p" aria-label="Piccalilli"></label>
    <label style="--c: #2f5d43"><input type="radio" name="p" aria-label="Allotment"></label>
    <label style="--c: #efe9dd; --t: #17191c"><input type="radio" name="p" aria-label="Oat"></label>
    <label style="--c: #24262b"><input type="radio" name="p" aria-label="Coal, sold out" disabled></label>
  </div>
</fieldset>
<script>
const paints = document.querySelector('.u-paints');
paints.addEventListener('change', event => { paints.querySelector('b').textContent = event.target.ariaLabel; });
</script>
```

## Gradient editor
Stops you can add, drag and throw away.
> Build the gradient control for a poster tool.
- Click the bar to add a stop, drag to move it, and pull it down or press Delete to remove it.
- The chosen stop shows its colour and its position as a number.
- Two stops always remain.
- The result is available as CSS to copy.
Avoid: starting from purple to pink, stops that hide each other, removing a stop with no way back.
Done: you can build a three-colour sunset and read its CSS.
Also: gradient picker, colour stops, color stops
Stage: half 340
Needs: gradient
```html
<style>
/*btn*/
/*field*/
.u-grad { width: min(28rem, 100%); gap: 14px; }
.u-grad > div { position: relative; height: 96px; margin-bottom: 18px; border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); cursor: copy; touch-action: none; }
.u-grad > div button { position: absolute; bottom: -18px; width: 28px; height: 36px; margin-left: -14px; padding: 0; background: var(--c); border: 3px solid var(--u-ground); outline: 1px solid var(--u-ink); border-radius: var(--u-r-control); cursor: grab; touch-action: none; }
.u-grad > div button.on { outline: 3px solid var(--u-ink); }
.u-grad > span { display: flex; align-items: center; gap: 10px; }
.u-grad input[type="color"] { width: 52px; height: 46px; padding: 4px; }
.u-grad .u-at { width: 5.5rem; }
.u-grad code { font: .9375rem/1.5 ui-monospace, Menlo, Consolas, monospace; }
</style>
<div class="u-field u-grad">
  <div></div>
  <span><input class="u-input" type="color" aria-label="Colour of this stop"><input class="u-input u-at" aria-label="Position, in percent" inputmode="numeric"><button type="button" class="u-btn">Remove</button></span>
  <code></code>
</div>
<script>
/*drag-js*/
const root = document.querySelector('.u-grad'), bar = root.querySelector('div'), [colour, place] = root.querySelectorAll('input'), remove = root.querySelector('.u-btn');
let stops = [{ at: 0, c: '#1c348f' }, { at: 58, c: '#f2542d' }, { at: 100, c: '#f8b62b' }], now = stops[1];
const show = () => {
  const css = `linear-gradient(90deg, ${[...stops].sort((a, b) => a.at - b.at).map(({ c, at }) => `${c} ${Math.round(at)}%`).join(', ')})`;
  bar.style.background = css; root.querySelector('code').textContent = css; colour.value = now.c; place.value = `${Math.round(now.at)}%`;
  remove.setAttribute('aria-disabled', stops.length < 3);
  for (const stop of stops) { stop.el.style.left = `${stop.at}%`; stop.el.style.setProperty('--c', stop.c); stop.el.classList.toggle('on', stop === now); stop.el.setAttribute('aria-valuenow', Math.round(stop.at)); }
};
const drop = stop => { if (stops.length < 3) return; stops = stops.filter(other => other !== stop); stop.el.remove(); now = stops[0]; show(); };
const put = (stop, event) => { const { left, width, bottom } = bar.getBoundingClientRect(); stop.at = Math.min(100, Math.max(0, (event.clientX - left) / width * 100)); show(); if (event.clientY > bottom + 60) drop(stop); };
const add = stop => {
  stop.el = document.createElement('button'); stop.el.type = 'button'; stop.el.role = 'slider'; stop.el.ariaLabel = 'Colour stop'; bar.append(stop.el);
  drag(stop.el, event => { if (stops.includes(stop)) put(stop, event); }, () => { now = stop; show(); });
  stop.el.addEventListener('focus', () => { now = stop; show(); });
  stop.el.addEventListener('keydown', event => { const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]; if (step) { stop.at = Math.min(100, Math.max(0, stop.at + step)); show(); } if (event.key === 'Delete' || event.key === 'Backspace') drop(stop); });
};
stops.forEach(add);
bar.addEventListener('click', event => { if (event.target !== bar) return; now = { at: 0, c: now.c }; stops.push(now); add(now); put(now, event); });
colour.addEventListener('input', () => { now.c = colour.value; show(); });
place.addEventListener('change', () => { now.at = Math.min(100, Math.max(0, parseFloat(place.value) || 0)); show(); });
remove.addEventListener('click', () => drop(now));
show();
</script>
```

## Curve editor
Bend the line and watch the motion change.
> Build the easing editor for an animation tool: two handles on a curve, with a moving preview.
- Dragging a handle redraws the curve and replays the preview.
- The numbers show as a cubic-bezier value that can be copied.
- Handles can go above and below the box, for a movement that overshoots.
- Arrow keys nudge a focused handle.
Avoid: a preview that loops forever, handles that can leave the box sideways, presets with no names.
Done: you can make something arrive, overshoot a little and settle.
Also: easing editor, bezier, cubic bezier
Stage: half 400
```html
<style>
.u-curve { display: grid; grid-template-columns: 210px 1fr; gap: 16px 28px; width: min(30rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-curve svg { width: 210px; height: 330px; overflow: visible; touch-action: none; }
.u-curve rect { fill: var(--u-ground); stroke: var(--u-ink); }
.u-curve .line { fill: none; stroke: var(--u-accent); stroke-width: 5; stroke-linecap: round; }
.u-curve .arm { stroke: var(--u-ink); stroke-width: 1.5; }
.u-curve circle { fill: var(--u-ground); stroke: var(--u-ink); stroke-width: 3; cursor: grab; }
.u-curve circle:focus-visible { stroke: var(--u-accent); stroke-width: 6; outline-color: transparent; }
.u-curve div { display: grid; align-content: center; gap: 8px; min-width: 0; }
.u-curve div button { min-height: 40px; padding: 0 12px; font: 600 1rem/1 var(--u-font); text-align: left; color: inherit; background: none; border: 1px solid transparent; border-radius: var(--u-r-control); cursor: pointer; }
.u-curve div button:hover { border-color: var(--u-edge); }
.u-curve div button[aria-pressed="true"] { background: var(--u-ground); border-color: var(--u-ink); }
.u-curve p { grid-column: 1 / -1; position: relative; height: 44px; margin: 0; border-bottom: 2px solid var(--u-ink); }
.u-curve p i { position: absolute; left: 0; bottom: 0; width: 40px; height: 40px; background: var(--u-accent); border-radius: var(--u-r-control); }
.u-curve code { grid-column: 1 / -1; font: .9375rem/1.4 ui-monospace, Menlo, Consolas, monospace; }
@media (max-width: 480px) { .u-curve { grid-template-columns: 1fr; justify-items: center; } .u-curve div, .u-curve p { width: 100%; } .u-curve div { grid-template-columns: 1fr 1fr; } }
</style>
<div class="u-curve">
  <svg viewBox="-5 -80 210 330"><rect x="0" y="0" width="200" height="200"/><path class="line"/><path class="arm"/><path class="arm"/><circle r="12" tabindex="0" role="slider" aria-label="First handle"/><circle r="12" tabindex="0" role="slider" aria-label="Second handle"/></svg>
  <div role="group" aria-label="Start from"></div>
  <p><i></i></p><code></code>
</div>
<script>
/*drag-js*/
const root = document.querySelector('.u-curve'), svg = root.querySelector('svg'), dots = svg.querySelectorAll('circle'), arms = svg.querySelectorAll('.arm'), box = root.querySelector('i');
const starts = { Settle: [.2, .8, .2, 1], Overshoot: [.3, 1.35, .5, 1], 'Speed up': [.6, 0, .9, .4], Even: [0, 0, 1, 1] };
let c = [...starts.Overshoot], timer;
const show = () => {
  const [x1, y1, x2, y2] = c.map((v, i) => i % 2 ? 200 - v * 200 : v * 200), css = `cubic-bezier(${c.map(v => +v.toFixed(2)).join(', ')})`;
  svg.querySelector('.line').setAttribute('d', `M0 200C${x1} ${y1} ${x2} ${y2} 200 0`);
  arms[0].setAttribute('d', `M0 200L${x1} ${y1}`); arms[1].setAttribute('d', `M200 0L${x2} ${y2}`);
  [[x1, y1], [x2, y2]].forEach(([x, y], i) => { dots[i].setAttribute('cx', x); dots[i].setAttribute('cy', y); dots[i].setAttribute('aria-valuetext', `${c[i * 2].toFixed(2)}, ${c[i * 2 + 1].toFixed(2)}`); });
  root.querySelector('code').textContent = css;
  for (const button of root.querySelectorAll('button')) button.ariaPressed = starts[button.textContent].every((v, i) => Math.abs(v - c[i]) < .005);
  clearTimeout(timer);
  timer = setTimeout(() => box.animate({ left: ['0', 'calc(100% - 40px)'] }, { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900, easing: css, fill: 'both' }), 120);
};
dots.forEach((dot, i) => {
  const set = (x, y) => { c[i * 2] = Math.min(1, Math.max(0, x)); c[i * 2 + 1] = Math.min(1.35, Math.max(-.2, y)); show(); };
  drag(dot, event => { const at = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse()); set(at.x / 200, 1 - at.y / 200); });
  dot.addEventListener('keydown', event => { const [x, y] = { ArrowLeft: [-.02, 0], ArrowRight: [.02, 0], ArrowUp: [0, .02], ArrowDown: [0, -.02] }[event.key] ?? []; if (x !== undefined) { event.preventDefault(); set(c[i * 2] + x, c[i * 2 + 1] + y); } });
});
root.querySelector('div').append(...Object.entries(starts).map(([name, value]) => { const button = document.createElement('button'); button.type = 'button'; button.textContent = name; button.addEventListener('click', () => { c = [...value]; show(); }); return button; }));
show();
</script>
```

## Number scrubber
Drag the label to change the number.
> Build the width and height fields in a design tool's side panel.
- Dragging the letter sideways changes the value. Shift moves in tens.
- Clicking the number lets you type, and sums such as "320/2" work.
- The pointer changes over the letter, so it's clear it can be dragged.
- Up and Down arrows change it too.
Avoid: scrubbing on the number itself so it can't be selected, values that jump on a normal click, no limits.
Done: typing "640/3" gives 213, and dragging the W changes the shape beside it.
Also: drag number, slider input
```html
<style>
/*field*/
.u-scrub { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 16rem; }
.u-scrub label { display: flex; align-items: center; padding: 0; font-weight: 400; overflow: hidden; }
.u-scrub label span { flex: none; padding: 10px 6px 10px 12px; font-weight: 650; color: var(--u-muted); cursor: ew-resize; touch-action: none; user-select: none; }
.u-scrub label input { flex: 1; min-width: 0; height: 42px; padding: 0; font: 600 1rem/1 var(--u-font); color: inherit; background: none; border: 0; outline-color: transparent; }
.u-scrub label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-scrub div { grid-column: 1 / -1; display: grid; place-items: center; height: 120px; }
.u-scrub i { background: var(--u-accent); }
</style>
<div class="u-field u-scrub">
  <div aria-hidden="true"><i></i></div>
  <label class="u-input"><span>W</span><input value="320" aria-label="Width"></label>
  <label class="u-input"><span>H</span><input value="180" aria-label="Height"></label>
</div>
<script>
/*drag-js*/
const shape = document.querySelector('.u-scrub i'), boxes = document.querySelectorAll('.u-scrub input');
const show = () => { shape.style.cssText = `width:${boxes[0].value / 3}px;height:${boxes[1].value / 3}px`; };
const sum = text => { const [, a, op, b] = text.match(/^\s*([\d.]+)\s*(?:([-+*/])\s*([\d.]+))?\s*$/) ?? []; return op ? { '+': +a + +b, '-': a - b, '*': a * b, '/': a / b }[op] : +a; };
for (const box of boxes) {
  let old = box.value, last;
  const set = value => { if (Number.isFinite(value)) old = Math.round(Math.min(box === boxes[1] ? 360 : 760, Math.max(8, value))); box.value = old; show(); };
  drag(box.previousElementSibling, event => { set(+box.value + (event.clientX - last) * (event.shiftKey ? 10 : 1)); last = event.clientX; }, event => { event.preventDefault(); last = event.clientX; });
  box.addEventListener('change', () => set(sum(box.value)));
  box.addEventListener('keydown', event => { const step = { ArrowUp: 1, ArrowDown: -1 }[event.key]; if (step) { event.preventDefault(); set(+box.value + step * (event.shiftKey ? 10 : 1)); } });
}
show();
</script>
```

## Emoji picker
Search by feeling, not by category.
> Build the picker that adds a reaction to a message.
- Typing "party" or "well done" finds the same emoji. Everyday words count, not official names.
- The ones used most sit at the top.
- Arrow keys move around the grid and Enter picks.
- The name of the highlighted one shows at the bottom.
Avoid: nine tabs of categories, loading 3,000 at once, closing before showing what was picked.
Done: typing "sorry" shows something you'd really send.
Also: emoji selector, emoticons
Stage: 400
Needs: emoji
```html
<style>
/*field*/
.u-emoji { width: 18.5rem; padding: 10px; box-sizing: border-box; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-emoji div { display: grid; grid-template-columns: repeat(6, 1fr); align-content: start; height: 184px; overflow: auto; }
.u-emoji button { height: 46px; padding: 0; font: 1.625rem/1 var(--u-font); background: none; border: 0; border-radius: var(--u-r-control); cursor: pointer; }
.u-emoji button:is(:hover, :focus-visible) { background: var(--u-tint); }
</style>
<div class="u-field u-emoji">
  <input class="u-input" type="search" aria-label="Find a reaction" placeholder="Try “well done” or “sorry”">
  <div role="group" aria-label="Reactions"></div>
  <p class="u-hint" role="status">Your most used are first</p>
</div>
<script>
const all = { '👍': 'yes ok good agree', '❤️': 'love thank you', '😂': 'funny laugh joke', '🎉': 'party well done congratulations birthday', '🙏': 'please thank you sorry hope', '👀': 'looking on it interesting', '🔥': 'great amazing', '😬': 'sorry awkward oops', '🙈': 'embarrassed sorry oops', '👏': 'well done applause', '🤔': 'thinking not sure', '😢': 'sad sorry', '☕': 'coffee break tea', '🚀': 'launch ship fast', '✅': 'done finished yes', '🍕': 'lunch food', '🐛': 'bug problem', '💡': 'idea', '🥳': 'party birthday', '😴': 'tired sleep', '🌧️': 'rain weather', '🐶': 'dog pet', '📌': 'remember pin', '👋': 'hello bye' };
const root = document.querySelector('.u-emoji'), find = root.querySelector('input'), grid = root.querySelector('div'), note = root.querySelector('p');
const draw = () => {
  const words = find.value.trim().toLowerCase(), found = Object.entries(all).filter(([, text]) => text.includes(words));
  grid.replaceChildren(...found.map(([face, text], i) => { const button = document.createElement('button'); button.type = 'button'; button.textContent = face; button.ariaLabel = text.split(' ').slice(0, 2).join(', '); button.tabIndex = i ? -1 : 0; return button; }));
  note.textContent = found.length ? words ? `${found.length} found` : 'Your most used are first' : 'Nothing for that. Try a feeling, such as tired or proud';
};
find.addEventListener('input', draw);
for (const type of ['focusin', 'pointerover']) grid.addEventListener(type, ({ target }) => { if (target.ariaLabel && target !== grid) note.textContent = target.ariaLabel; });
grid.addEventListener('click', ({ target }) => { if (target !== grid) note.textContent = `Added ${target.textContent}`; });
root.addEventListener('keydown', event => {
  const cells = [...grid.children], at = cells.indexOf(document.activeElement), step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 6, ArrowUp: -6 }[event.key];
  if (!step || (at < 0 && event.key !== 'ArrowDown')) return;
  event.preventDefault();
  (at < 0 ? cells[0] : cells[at + step] ?? find)?.focus();
});
draw();
</script>
```

## Icon picker
A grid you can search, with names you can read.
> Build the picker that gives a list in a to-do app its icon.
- Icons are drawn in one style and size and can be searched by what they're for.
- Hover or focus shows the name. The chosen one stays marked.
- The preview shows the icon where it will really be used.
- "No icon" is a choice.
Avoid: a random icon chosen in advance, thousands of near duplicates, names from the icon library such as "house-02".
Done: searching "food" finds the cup and the shopping bag.
Also: icon selector
Stage: 400
```html
<style>
/*field*/
.u-icons { width: 18rem; gap: 10px; }
.u-icons h3 { display: flex; align-items: center; gap: 10px; margin: 0; font-size: 1.375rem; line-height: 1.2; letter-spacing: -.02em; }
.u-icons svg { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.u-icons div { display: grid; grid-template-columns: repeat(6, 1fr); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-icons button { display: grid; place-items: center; height: 46px; padding: 0; color: inherit; background: var(--u-ground); border: 0; cursor: pointer; outline-offset: -4px; }
.u-icons button:hover { background: var(--u-tint); }
.u-icons button[aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); outline-color: var(--u-on-accent); }
</style>
<div class="u-field u-icons">
  <h3><span></span>Moving house</h3>
  <input class="u-input" type="search" aria-label="Find an icon" placeholder="Try food, travel or home">
  <div role="group" aria-label="Icons"></div>
  <p class="u-hint" role="status"></p>
</div>
<script>
const icons = { House: ['home move', 'M4 11 12 4l8 7v9h-5v-6H9v6H4z'], Key: ['home lock', 'M15 9a4 4 0 1 0-4 4l1-.3 2 2h2v2h2v2h3v-3l-6.3-6.3zM10 8h.01'], Cup: ['food drink coffee', 'M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 5h-2M8 3v2M12 3v2'], Bag: ['food shopping', 'M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0'], Train: ['travel', 'M7 4h10a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zM6 11h12M9 14h.01M15 14h.01M8 17l-2 3M16 17l2 3'], Bike: ['travel sport', 'M6 19a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18 19a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM6 15.5 10 8h5l3 7.5M9 8H7M14 5h2l-1 3-4 7'], Book: ['reading school', 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14'], Leaf: ['garden plants', 'M5 19C4 10 10 5 20 5c0 9-4 14-12 13M5 19c2-5 5-7 9-9'], Heart: ['health love', 'M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2C20.5 15 12 20 12 20z'], Bell: ['reminder', 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4'], Coin: ['money bills', 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-3 0-3 3.5 0 4s3 4 0 4c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5'], Tools: ['repairs work', 'M14 7a4 4 0 0 1 5-3l-2.5 2.5 1 1L20 5a4 4 0 0 1-5 5l-8 9-2-2 9-8z'] };
const root = document.querySelector('.u-icons'), find = root.querySelector('input'), grid = root.querySelector('div'), note = root.querySelector('p'), spot = root.querySelector('h3 span');
let now = 'Key';
const svg = path => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
const draw = () => {
  const words = find.value.trim().toLowerCase(), found = Object.entries(icons).filter(([name, [tags]]) => `${name} ${tags}`.toLowerCase().includes(words));
  grid.innerHTML = `${words ? '' : `<button type="button" aria-label="No icon" aria-pressed="${!now}">None</button>`.replace('>None<', ` style="grid-column: span 2; font: 600 1rem/1 var(--u-font)">None<`)}${found.map(([name, [, path]]) => `<button type="button" aria-label="${name}" aria-pressed="${name === now}">${svg(path)}</button>`).join('')}`;
  spot.innerHTML = now ? svg(icons[now][1]) : ''; note.textContent = found.length ? now || 'No icon' : 'Nothing for that. Try a plainer word';
};
find.addEventListener('input', draw);
grid.addEventListener('click', event => { const { ariaLabel: name } = event.target.closest('button') ?? {}; if (name) { now = icons[name] ? name : ''; draw(); grid.querySelector('[aria-pressed=true]')?.focus(); } });
for (const type of ['pointerover', 'focusin']) grid.addEventListener(type, event => { const button = event.target.closest('button'); if (button) note.textContent = button.ariaLabel; });
draw();
</script>
```

## Font picker
Each name set in its own typeface.
> Build the font menu for a wedding invitation maker.
- Every name is shown in the font it names, at the same visual size.
- The invitation text updates as you move through the list.
- Up and Down try them out. Escape goes back to the one you had.
- Each has one word on its mood, such as "formal" or "warm".
Avoid: a list of names in one font, 900 fonts with no order, loading all the font files before the menu opens.
Done: you can compare four fonts in the real sentence in under ten seconds.
Also: font selector, typeface menu
Stage: half 340
```html
<style>
.u-fonts { display: grid; grid-template-columns: 14rem 1fr; width: min(33rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-fonts ul { margin: 0; padding: 5px; list-style: none; border-right: 1px solid var(--u-ink); outline-offset: -4px; }
.u-fonts li { display: flex; justify-content: space-between; align-items: baseline; padding: 9px 11px; font-size: 1.125rem; border-radius: 5px; cursor: pointer; }
.u-fonts small { font: .9375rem/1 var(--u-font); }
.u-fonts li[aria-selected="true"] { color: var(--u-on-accent); background: var(--u-accent); }
.u-fonts p { align-self: center; margin: 0; padding: 20px; font-size: 1.75rem; line-height: 1.25; text-align: center; text-wrap: balance; }
@media (max-width: 520px) { .u-fonts { grid-template-columns: 1fr; } .u-fonts ul { border: 0; border-bottom: 1px solid var(--u-ink); } }
</style>
<div class="u-fonts"><ul role="listbox" tabindex="0" aria-label="Font"></ul><p>Amara and Jonas are getting married</p></div>
<script>
const fonts = [['Didot', 'Didot, "Bodoni MT", serif', 'Formal'], ['Palatino', 'Palatino, "Palatino Linotype", serif', 'Warm'], ['Futura', 'Futura, "Century Gothic", sans-serif', 'Modern'], ['Gill Sans', '"Gill Sans", "Gill Sans MT", sans-serif', 'Friendly'], ['Typewriter', '"American Typewriter", "Courier New", monospace', 'Playful']];
const list = document.querySelector('.u-fonts ul'), text = document.querySelector('.u-fonts p');
let at = 1, before = 1;
list.innerHTML = fonts.map(([name, family, mood], i) => `<li role="option" id="f${i}" style='font-family:${family}'>${name}<small>${mood}</small></li>`).join('');
const put = next => { at = (next + fonts.length) % fonts.length; [...list.children].forEach((row, i) => row.setAttribute('aria-selected', i === at)); list.setAttribute('aria-activedescendant', `f${at}`); text.style.fontFamily = fonts[at][1]; };
list.addEventListener('focus', () => { before = at; });
list.addEventListener('click', event => { const row = event.target.closest('li'); if (row) put([...list.children].indexOf(row)); });
list.addEventListener('keydown', event => { const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]; if (step) { event.preventDefault(); put(at + step); } if (event.key === 'Escape') put(before); });
put(at);
</script>
```

## Theme switch
Light, dark, or whatever the device says.
> Build the appearance setting for a reading app.
- Three choices: light, dark, and match my device. The last is chosen to begin with.
- The change is instant, and the whole page changes together.
- The choice is remembered and applied before the page first paints.
- "Match my device" says which one that is right now.
Avoid: a sun that turns into a moon as the only label, two choices with no way back to the device setting, a flash of white on loading.
Done: reloading in dark mode never shows a white page.
Also: dark mode, light mode, theme toggle
Stage: 320
```html
<style>
/*tick*/
.u-theme { --u-accent: var(--u-ink); --u-accent-press: var(--u-ink); --u-on-accent: var(--u-ground); width: min(19rem, 100%); overflow: hidden; font: 1rem/1.45 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); transition: color .2s, background-color .2s; }
.u-theme[data-theme="dark"] { --u-ink: #f1f2f4; --u-ground: #1d1f23; --u-panel: #2a2d32; --u-line: #3b3f46; --u-muted: #b4b9c0; }
.u-theme article { padding: 18px 18px 4px; }
.u-theme h3 { margin: 0 0 4px; font-size: 1.375rem; line-height: 1.2; letter-spacing: -.02em; }
.u-theme p { margin: 0 0 12px; color: var(--u-muted); }
.u-theme fieldset { display: grid; margin: 0; padding: 0; border: 0; border-top: 1px solid var(--u-line); }
.u-theme label { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 18px; cursor: pointer; }
.u-theme label:has(:checked) { font-weight: 650; background: var(--u-panel); }
.u-theme small { margin-left: auto; font-size: 1rem; font-weight: 400; color: var(--u-muted); }
</style>
<div class="u-theme">
  <article><h3>Chapter 7</h3><p>The ferry was late, and nobody on the quay seemed surprised.</p></article>
  <fieldset aria-label="Appearance">
    <label><input class="u-tick" type="radio" name="t" value="light">Light</label>
    <label><input class="u-tick" type="radio" name="t" value="dark">Dark</label>
    <label><input class="u-tick" type="radio" name="t" value="device">Match my device<small></small></label>
  </fieldset>
</div>
<script>
const root = document.querySelector('.u-theme'), device = matchMedia('(prefers-color-scheme: dark)');
// On a real page, set data-theme on <html> from a small script in <head>, so it's ready before the first paint.
const saved = () => { try { return localStorage.getItem('theme') ?? 'device'; } catch { return 'device'; } };
const apply = choice => { root.dataset.theme = choice === 'device' ? (device.matches ? 'dark' : 'light') : choice; root.querySelector('small').textContent = device.matches ? 'Dark now' : 'Light now'; };
root.addEventListener('change', ({ target: { value } }) => { try { localStorage.setItem('theme', value); } catch {} apply(value); });
device.addEventListener('change', () => apply(saved()));
root.querySelector(`[value="${saved()}"]`).checked = true;
apply(saved());
</script>
```

## Seat picker
The room as it really is, with the price of each seat.
> Build the seat map for a 60-seat theatre with two prices.
- Seats sit in their real rows, with the stage marked and the aisle left open.
- Free, taken and chosen seats differ in shape and fill, not only in colour.
- Arrow keys walk the rows. Each seat is read as "Row C, seat 4, £18".
- The total and the seat names update, and four is the most you can choose.
Avoid: seats too small to tap, a legend far from the map, losing the choice when the page is left.
Done: two people can pick seats side by side and see what they'll pay before continuing.
Also: seat map, cinema seats
Stage: half 440
```html
<style>
/*btn*/
.u-seats { display: grid; gap: 10px; width: min(26rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-stage { justify-self: center; width: 74%; padding: 5px; text-align: center; font-weight: 600; color: var(--u-ground); background: var(--u-ink); clip-path: polygon(0 0, 100% 0, 95% 100%, 5% 100%); }
.u-row { display: grid; grid-template-columns: 1.5rem repeat(4, 1fr) 1rem repeat(4, 1fr); gap: 5px; align-items: center; }
.u-row button { min-width: 0; aspect-ratio: 1; padding: 0; font: 600 1rem/1 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: 5px 5px 9px 9px; box-shadow: inset 0 -4px var(--u-line); cursor: pointer; }
.u-row button.best { border-color: var(--u-ink); box-shadow: inset 0 -4px var(--u-mark); }
.u-row button[aria-disabled="true"] { color: transparent; background: none; border-style: dashed; box-shadow: inset 0 0 transparent; cursor: default; }
.u-row button[aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: inset 0 -4px var(--u-accent-press); }
.u-seats p { margin: 0; }
.u-seats footer { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 16px; min-height: 52px; }
</style>
<div class="u-seats"><div class="u-stage">Stage</div><div role="group" aria-label="Seats" style="display: grid; gap: 5px"></div><p>Rows A and B are £24. The rest are £18. Dashed seats are taken.</p><footer><span role="status"></span><button type="button" class="u-btn main">Continue</button></footer></div>
<script>
const map = document.querySelector('.u-seats [role=group]'), said = document.querySelector('.u-seats [role=status]'), taken = ['A3', 'A4', 'B6', 'C1', 'C2', 'C7', 'D5', 'E8', 'E7'], chosen = new Set(['C4', 'C5']);
map.innerHTML = [...'ABCDE'].map((row, y) => `<div class="u-row"><b>${row}</b>${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `${n === 5 ? '<i></i>' : ''}<button type="button" class="${y < 2 ? 'best' : ''}" data-seat="${row}${n}" tabindex="-1" aria-label="Row ${row}, seat ${n}, ${taken.includes(row + n) ? 'taken' : y < 2 ? '£24' : '£18'}" ${taken.includes(row + n) ? 'aria-disabled="true"' : ''}>${n}</button>`).join('')}</div>`).join('');
const seats = [...map.querySelectorAll('button')];
const show = full => {
  for (const seat of seats) if (!seat.ariaDisabled) seat.setAttribute('aria-pressed', chosen.has(seat.dataset.seat));
  const names = [...chosen].sort(), total = names.reduce((sum, name) => sum + (name < 'C' ? 24 : 18), 0);
  said.innerHTML = full ? 'Four seats is the most for one booking' : names.length ? `${new Intl.ListFormat('en-GB').format(names)}, <b>£${total}</b>` : 'Choose up to four seats';
};
map.addEventListener('click', event => {
  const { seat } = event.target.dataset;
  if (!seat || event.target.ariaDisabled) return;
  const full = chosen.size === 4 && !chosen.has(seat);
  if (!full) chosen.delete(seat) || chosen.add(seat);
  show(full);
});
map.addEventListener('keydown', event => { const next = seats[seats.indexOf(document.activeElement) + ({ ArrowRight: 1, ArrowLeft: -1, ArrowDown: 8, ArrowUp: -8 }[event.key] ?? NaN)]; if (next) { event.preventDefault(); next.focus(); } });
seats[0].tabIndex = 0;
show();
</script>
```
