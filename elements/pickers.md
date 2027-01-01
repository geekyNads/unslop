---
title: Pickers
order: 4
group: The basics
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
.u-icon-picker { width: 18rem; gap: 10px; }
.u-icon-picker h3 { display: flex; align-items: center; gap: 10px; margin: 0; font-size: 1.375rem; line-height: 1.2; letter-spacing: -.02em; }
.u-icon-picker svg { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.u-icon-picker div { display: grid; grid-template-columns: repeat(6, 1fr); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-icon-picker button { display: grid; place-items: center; height: 46px; padding: 0; color: inherit; background: var(--u-ground); border: 0; cursor: pointer; outline-offset: -4px; }
.u-icon-picker button:hover { background: var(--u-tint); }
.u-icon-picker button[aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); outline-color: var(--u-on-accent); }
</style>
<div class="u-field u-icon-picker">
  <h3><span></span>Moving house</h3>
  <input class="u-input" type="search" aria-label="Find an icon" placeholder="Try food, travel or home">
  <div role="group" aria-label="Icons"></div>
  <p class="u-hint" role="status"></p>
</div>
<script>
const icons = { House: ['home move', 'M4 11 12 4l8 7v9h-5v-6H9v6H4z'], Key: ['home lock', 'M15 9a4 4 0 1 0-4 4l1-.3 2 2h2v2h2v2h3v-3l-6.3-6.3zM10 8h.01'], Cup: ['food drink coffee', 'M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 5h-2M8 3v2M12 3v2'], Bag: ['food shopping', 'M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0'], Train: ['travel', 'M7 4h10a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zM6 11h12M9 14h.01M15 14h.01M8 17l-2 3M16 17l2 3'], Bike: ['travel sport', 'M6 19a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18 19a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM6 15.5 10 8h5l3 7.5M9 8H7M14 5h2l-1 3-4 7'], Book: ['reading school', 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14'], Leaf: ['garden plants', 'M5 19C4 10 10 5 20 5c0 9-4 14-12 13M5 19c2-5 5-7 9-9'], Heart: ['health love', 'M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2C20.5 15 12 20 12 20z'], Bell: ['reminder', 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4'], Coin: ['money bills', 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-3 0-3 3.5 0 4s3 4 0 4c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5'], Tools: ['repairs work', 'M14 7a4 4 0 0 1 5-3l-2.5 2.5 1 1L20 5a4 4 0 0 1-5 5l-8 9-2-2 9-8z'] };
const root = document.querySelector('.u-icon-picker'), find = root.querySelector('input'), grid = root.querySelector('div'), note = root.querySelector('p'), spot = root.querySelector('h3 span');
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

## Avatar builder
A face you can put together in a minute.
> Build the "make your face" step for a choir's group chat, where half of them won't send a photo.
- It starts as somebody, never as a grey outline.
- Each part has a before and a next, and says what it is in words.
- The heading describes who you've made.
- You see it small as well, next to a message, because that's where it's going.
Avoid: forty sliders, an empty head, hats that cost money.
Done: Bill's got curls now, and he's happy.
Also: character creator, make a face, profile picture maker, avatar maker
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-made { --w: 32rem; } .u-made h3 { min-height: 2.2em; font-size: 1.75rem; } .u-made .all { display: grid; grid-template-columns: 220px 1fr; gap: 20px; margin-top: 14px; } .u-made .face { display: block; background: #8ecbf5; border: 2px solid #17191c; stroke: #17191c; stroke-width: 3.5; stroke-linejoin: round; stroke-linecap: round; } .u-made .big { height: 220px; border-radius: 14px; } .u-made .step { display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; margin-bottom: 8px; font-weight: 750; text-align: center; } .u-made .step .u-btn { --pad: 0; } .u-made .dots { display: flex; justify-content: space-between; margin-bottom: 8px; } .u-made .dots input { appearance: none; width: 44px; height: 44px; margin: 0; background: var(--k); border: 2px solid #17191c; border-radius: 50%; cursor: pointer; } .u-made .dots input:checked { box-shadow: inset 0 0 0 4px #fffaf0; } .u-made .dots input:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 2px; } .u-made .say { display: grid; grid-template-columns: 44px 1fr; align-items: center; gap: 10px; margin-top: 14px; padding-top: 14px; border-top: 1px solid; } .u-made .say .face { border-radius: 50%; } .u-made .all .u-btn:last-child:not(.step *) { width: 100%; } @media (max-width: 26rem) { .u-made .all { grid-template-columns: 1fr; } .u-made .big { width: 190px; height: 190px; margin: 0 auto; } }
</style>
<section class="u-box u-made"><h3 role="status"></h3><div class="all"><svg class="face big" viewBox="0 0 200 200" role="img" aria-label="Your face"></svg><div class="parts"></div></div><p class="say"><svg class="face" viewBox="0 0 200 200" aria-hidden="true"></svg><span>I’ll be ten minutes late. Start without me.</span></p></section>
<script>
const curl = [[60, 66], [72, 46], [91, 36], [112, 37], [131, 47], [142, 67]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17"/>`).join(''), sets = {
  Hair: [['no hair', () => ''], ['a bob', k => `<path fill="${k}" d="M46 138V88q0-56 54-56t54 56v50h-20V90q-34-2-46-22-6 18-22 24v46z"/>`], ['curls', k => `<g fill="${k}">${curl}</g><g fill="${k}" stroke="none">${curl}</g>`], ['a bun', k => `<circle cx="100" cy="28" r="17" fill="${k}"/><path fill="${k}" d="M57 88q-6-50 43-50t43 50q-18-26-43-26T57 88z"/>`], ['a flat cap', () => '<path fill="#2f55e0" d="M52 66q2-36 48-36t50 32l16 6q4 9-6 10-54-10-104 2-7-4-4-14z"/>']],
  Face: [['a smile', '<path d="M84 110q16 15 32 0" fill="none"/>'], ['some doubts', '<path d="M85 116h20l10-5M106 76l14-6" fill="none"/>'], ['a song on', '<ellipse cx="100" cy="115" rx="9" ry="11" fill="#7b1832"/>']],
  Extras: [['', () => ''], ['round glasses', () => '<path d="M97 90h6" fill="none"/><circle cx="82" cy="90" r="15" fill="#fff" fill-opacity=".5"/><circle cx="118" cy="90" r="15" fill="#fff" fill-opacity=".5"/>'], ['a beard', k => `<path fill="${k}" d="M58 92q-2 54 42 54t42-54q-6 14-22 12-20-6-40 0-16 2-22-12z"/><path stroke="none" fill="#fffaf0" d="M82 107q18-6 36 0 0 20-18 20t-18-20z"/>`], ['a moustache', k => `<path fill="${k}" d="M100 101q-10-7-22 2-4 5 1 6 14-1 21-4 7 3 21 4 5-1 1-6-12-9-22-2z"/>`]] };
const skins = ['#f6cfae', '#d99a6c', '#a8683f', '#6b3f26'], jumpers = ['#f2542d', '#f8b62b', '#16794a', '#7b1832'], hairs = ['#e0a35c', '#17191c', '#5b3a21', '#c9ced3'], at = { Hair: 3, Face: 0, Extras: 1, Skin: 1, Jumper: 1 }, root = document.querySelector('.u-made'), parts = root.querySelector('.parts'), chevron = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
parts.innerHTML = Object.keys(sets).map(k => `<div class="step"><button type="button" class="u-btn" data-set="${k}" value="-1" aria-label="${k} before">${chevron('m15 5-7 7 7 7')}</button><span></span><button type="button" class="u-btn" data-set="${k}" value="1" aria-label="Next ${k.toLowerCase()}">${chevron('m9 5 7 7-7 7')}</button></div>`).join('') + [['Skin', skins], ['Jumper', jumpers]].map(([k, all]) => `<div class="dots" role="radiogroup" aria-label="${k}">${all.map((c, i) => `<input type="radio" name="${k}" value="${i}" style="--k: ${c}" aria-label="${k} ${i + 1}">`).join('')}</div>`).join('') + '<button type="button" class="u-btn">Surprise me</button>';
const show = () => { const pick = k => sets[k][at[k]], [hair, onTop] = pick('Hair'), [face, mouth] = pick('Face'), [extra, over] = pick('Extras'), k = hairs[at.Skin], skin = skins[at.Skin]; for (const svg of root.querySelectorAll('.face')) svg.innerHTML = `<path fill="${jumpers[at.Jumper]}" d="M24 204q0-48 52-54h48q52 6 52 54z"/><path fill="${skin}" d="M84 124h32v28q-16 16-32 0z"/><circle cx="57" cy="92" r="9" fill="${skin}"/><circle cx="143" cy="92" r="9" fill="${skin}"/><path fill="${skin}" d="M57 82q0-44 43-44t43 44v14q0 44-43 44T57 96z"/>${onTop(k)}${over(k)}<g stroke="none"><circle cx="82" cy="90" r="4.5"/><circle cx="118" cy="90" r="4.5"/></g>${mouth}`; const words = `${hair}${extra ? `, ${extra}` : ''} and ${face}`; root.querySelector('h3').textContent = words[0].toUpperCase() + words.slice(1); parts.querySelectorAll('.step span').forEach((s, i) => { const t = pick(Object.keys(sets)[i])[0] || 'nothing extra'; s.textContent = t[0].toUpperCase() + t.slice(1); }); for (const k of ['Skin', 'Jumper']) parts.querySelector(`[name="${k}"][value="${at[k]}"]`).checked = true; };
parts.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const set = b.dataset.set; if (set) at[set] = (at[set] + +b.value + sets[set].length) % sets[set].length; else for (const k in at) { const n = sets[k]?.length ?? 4; at[k] = (at[k] + 1 + Math.floor(Math.random() * (n - 1))) % n; } show(); }); parts.addEventListener('change', event => { at[event.target.name] = +event.target.value; show(); }); show();
</script>
```

## Trade-off triangle
Three things you want, and one ring tied to all of them.
> Build the "how would you like it?" step for a removals firm.
- There's a ring on three ropes. Nearer to one is further from the others, so you can't have the lot.
- A thicker rope means you're getting more of it.
- The heading says what you've picked, and what you've given up.
- What you'd get and what it costs change as it moves.
- Drag it, press a corner, or use the arrow keys.
Avoid: three sliders that can all be turned up, percentages, saying the price at the end.
Done: they gave up cheap. There's a piano.
Also: ternary, triangle slider, three-way slider, balance, priorities
Stage: 620
```html
<style>
/*kit*/
/*btn*/
.u-trade-off h3 { min-height: 2.2em; font-size: 1.75rem; } .u-trade-off .top, .u-trade-off .low { display: flex; justify-content: center; } .u-trade-off .low { justify-content: space-between; } .u-trade-off .top { margin-top: 12px; } .u-trade-off .u-btn { color: #17191c; background: var(--k); } .u-trade-off > svg { margin: 4px 0; touch-action: none; cursor: grab; } .u-trade-off circle:focus-visible { outline: 3px solid transparent; stroke: var(--u-accent); stroke-width: 9; } .u-trade-off ul { margin-top: 14px; } .u-trade-off li { padding: 8px 0; border-top: 1px solid; } .u-trade-off li:first-child { font-size: 1.5rem; font-weight: 850; letter-spacing: -.04em; }
</style>
<section class="u-box u-trade-off"><h3 role="status"></h3><div class="top"><button type="button" class="u-btn" style="--k: #f2542d" value="0">Quick</button></div><svg viewBox="0 0 320 216"><path d="M160 6L6 208h308z" fill="#fffaf0" stroke="#17191c" stroke-width="3" stroke-linejoin="round"/><g></g><circle r="17" fill="#fff" stroke="#17191c" stroke-width="5" tabindex="0" role="slider" aria-label="Your mix" aria-valuemin="0" aria-valuemax="100"/></svg><div class="low"><button type="button" class="u-btn" style="--k: #c8dc4b" value="1">Cheap</button><button type="button" class="u-btn" style="--k: #8ecbf5" value="2">Careful</button></div><ul></ul></section>
<script>
/*drag-js*/
const ends = [[160, 18], [26, 196], [294, 196]], names = ['quick', 'cheap', 'careful'], colours = ['#f2542d', '#c8dc4b', '#8ecbf5'], root = document.querySelector('.u-trade-off'), svg = root.querySelector('svg'), ring = svg.querySelector('circle'); let mix = [.44, .1, .46];
// How much of each corner is in a point. The three always add up to one.
const weigh = (x, y) => { const [[ax, ay], [bx, by], [cx, cy]] = ends, all = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy), a = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / all, b = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / all, kept = [a, b, 1 - a - b].map(n => Math.max(0, n)), sum = kept[0] + kept[1] + kept[2]; return kept.map(n => n / sum); }, spot = () => [0, 1].map(k => ends.reduce((s, e, i) => s + e[k] * mix[i], 0));
const show = () => { const [x, y] = spot(), order = [0, 1, 2].sort((a, b) => mix[b] - mix[a]), [q, , k] = mix, cap = t => t[0].toUpperCase() + t.slice(1); svg.querySelector('g').innerHTML = ends.map(([ex, ey], i) => `<path d="M${x} ${y}L${ex} ${ey}" stroke="#17191c" stroke-width="${5 + mix[i] * 34}" stroke-linecap="round"/><path d="M${x} ${y}L${ex} ${ey}" stroke="${colours[i]}" stroke-width="${1 + mix[i] * 34}" stroke-linecap="round"/>`).join(''); ring.setAttribute('cx', x); ring.setAttribute('cy', y); const text = mix[order[0]] > .62 ? `As ${names[order[0]]} as it gets` : mix[order[2]] < .2 ? `${cap(names[order[0]])} and ${names[order[1]]}, but not ${names[order[2]]}` : 'A bit of everything'; root.querySelector('h3').textContent = text; ring.ariaValueText = text; ring.ariaValueNow = Math.round(q * 100); root.querySelector('ul').innerHTML = [`£${Math.round((280 + 620 * q + 440 * k) / 10) * 10}`, `${['Two', 'Three', 'Four', 'Five'][Math.round(q * 3)]} people. ${q > .6 ? 'Done by lunch.' : q > .3 ? 'Done by teatime.' : 'It takes two days.'}`, k > .6 ? 'Every cup gets its own paper.' : k > .3 ? 'We wrap the cups. You do the books.' : 'You do the packing.'].map(t => `<li>${t}</li>`).join(''); };
const move = event => { const box = svg.getBoundingClientRect(); mix = weigh((event.clientX - box.x) / box.width * 320, (event.clientY - box.y) / box.height * 216); show(); }; drag(svg, move, down => { move(down); }); ring.addEventListener('keydown', event => { const by = { ArrowLeft: [-9, 0], ArrowRight: [9, 0], ArrowUp: [0, -9], ArrowDown: [0, 9] }[event.key]; if (by) { event.preventDefault(); const [x, y] = spot(); mix = weigh(x + by[0], y + by[1]); show(); } }); root.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { mix = mix.map((_, i) => i === +b.value ? .8 : .1); show(); } }); show();
</script>
```

## Pen picker
A pencil case, with the one you're holding sticking up.
> Build the pens for an app where children draw on photos of the notice on the gate.
- They look like what they are, and the one you've got stands up out of the row.
- Its tip's the colour it'll draw in.
- The notice shows what that pen would do to it, before anybody draws a thing.
- The heading names what you're holding. "A fat green brush."
Avoid: twelve grey icons in a toolbar, opacity as a percentage, a tooltip that says "Tool".
Done: the rubber's taken out one word, and it's the wrong one.
Also: brush picker, stroke width, marker, highlighter, eraser, drawing tools, pencil
Stage: half 600
```html
<style>
/*kit*/
.u-case { --w: 31rem; } .u-case h3 { font-size: 1.75rem; } .u-case .sign { margin: 14px 0 0; border: 2px solid #17191c; border-radius: 10px; background: #fffaf0; } .u-case .sign text { font: 850 44px var(--u-font); letter-spacing: -.045em; word-spacing: .1em; fill: #17191c; } .u-case .pens { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); height: 176px; padding-top: 44px; overflow: hidden; border-bottom: 14px solid #17191c; } .u-case label { position: relative; display: block; cursor: pointer; } .u-case .pens svg { width: 60px; height: 170px; margin: 0 auto; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; transition: translate .2s cubic-bezier(.3, 1.5, .6, 1); } .u-case .pens input { position: absolute; inset: 0; width: 100%; height: 130px; margin: 0; opacity: 0; cursor: pointer; } .u-case .pens :checked + svg { translate: 0 -34px; } .u-case .pens :focus-visible + svg { stroke: var(--u-accent); stroke-width: 5; } .u-case .rest { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-top: 14px; } .u-case .rest div { display: flex; gap: 6px; } .u-case .rest input { appearance: none; width: 44px; height: 44px; margin: 0; background: var(--k, #fffaf0); border: 2px solid #17191c; border-radius: 50%; cursor: pointer; } .u-case .rest .wide input { border-radius: 10px; background: var(--k) no-repeat; display: grid; place-items: center; } .u-case .rest .wide input::before { content: ""; width: 26px; height: var(--t); background: #17191c; border-radius: 9px; } .u-case .rest .wide { --k: #fff; } .u-case .rest input:checked { box-shadow: inset 0 0 0 4px #fffaf0; } .u-case .rest .wide input:checked { background: #f8b62b; box-shadow: none; } .u-case .rest input:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 2px; } @media (prefers-reduced-motion: reduce) { .u-case .pens svg { transition: none; } }
</style>
<section class="u-box u-case"><h3 role="status"></h3><svg class="sign" viewBox="0 0 480 122" role="img" aria-label="Do not feed the goat"></svg><div class="pens" role="radiogroup" aria-label="Pen"></div><div class="rest"><div class="ink" role="radiogroup" aria-label="Colour"></div><div class="wide" role="radiogroup" aria-label="How thick"></div></div></section>
<script>
const pens = [['pencil', '<path fill="#f8b62b" d="M13 62h34v120H13zM25 62v110M35 62v110"/><path fill="#f3d9b1" d="M13 62L30 18l17 44z"/><path class="tip" d="M24.5 32L30 18l5.5 14z"/>'], ['felt tip', '<path class="tip" d="M23 50l3-22h8l3 22z"/><path fill="#fffaf0" d="M12 70h36v112H12z"/><path fill="#17191c" d="M18 50h24v20H18z"/>'], ['highlighter', '<path class="tip" d="M19 56V36l22-12v32z"/><path class="tip" d="M7 76h46v106H7z"/><path fill="#17191c" d="M13 56h34v20H13z"/>'], ['brush', '<path class="tip" d="M20 56q-4-18 10-40 14 22 10 40z"/><path fill="#c9ced3" d="M20 56h20v24H20z"/><path fill="#b9783a" d="M20 80h20l3 102H17z"/>'], ['rubber', '<path fill="#f78fb3" d="M9 58q0-14 14-14h14q14 0 14 14v124H9z"/><path fill="#2f55e0" d="M9 92h42v90H9z"/>']], inks = [['black', '#17191c'], ['red', '#f2542d'], ['blue', '#2f55e0'], ['green', '#16794a'], ['yellow', '#f8b62b']], at = { pen: 3, ink: 3, wide: 2 }, root = document.querySelector('.u-case');
root.querySelector('.pens').innerHTML = pens.map(([name, d], i) => `<label><input type="radio" name="pen" value="${i}" aria-label="${name}" ${i === at.pen ? 'checked' : ''}><svg viewBox="0 0 60 170" aria-hidden="true">${d}</svg></label>`).join(''); root.querySelector('.ink').innerHTML = inks.map(([name, k], i) => `<input type="radio" name="ink" value="${i}" aria-label="${name}" style="--k: ${k}" ${i === at.ink ? 'checked' : ''}>`).join(''); root.querySelector('.wide').innerHTML = [3, 7, 14].map((t, i) => `<input type="radio" name="wide" value="${i}" aria-label="${['Thin', 'Medium', 'Fat'][i]}" style="--t: ${t}px" ${i === at.wide ? 'checked' : ''}>`).join('');
const show = () => { const [pen] = pens[at.pen], [ink, k] = inks[at.ink], w = [5, 9, 16][at.wide], line = 'M24 100q56-15 108 0t108 0 108 0 108-1', words = 'Do <tspan class="not">not</tspan> feed the goat'; let marks = '';
  if (pen === 'pencil') marks = [0, 2, 4].map(y => `<path d="${line}" transform="translate(${y} ${y - 2})" fill="none" stroke="${k}" stroke-width="${w * .22}" stroke-dasharray="${9 + y * 3} ${1 + y / 2}" opacity=".8"/>`).join(''); if (pen === 'felt tip') marks = `<path d="${line}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round"/>`; if (pen === 'highlighter') marks = `<path d="M18 ${58}H462" stroke="${k}" stroke-width="${w * 3.4 + 8}" opacity=".5"/>`;
  if (pen === 'brush') { const over = [], under = []; for (let i = 0; i <= 60; i++) { const x = 24 + i * 7.2, t = i / 60, y = 100 + Math.sin(i / 5) * 6, r = w * (.35 + .5 * Math.sin(Math.PI * Math.min(1, t * 1.15))) * (1 - t * .55); over.push(`${x} ${y - r}`); under.unshift(`${x} ${y + r}`); } marks = `<path d="M${over.join('L')}L${under.join('L')}z" fill="${k}"/>`; }
  root.querySelector('.sign').innerHTML = `${marks}<text x="22" y="72" ${pen === 'rubber' ? `style="--rub: ${[.45, .22, 0][at.wide]}"` : ''}>${words}</text>`; root.querySelector('.not').style.fillOpacity = pen === 'rubber' ? [.4, .2, 0][at.wide] : 1; root.querySelectorAll('.tip').forEach(t => t.setAttribute('fill', k)); const size = ['thin ', '', 'fat '][at.wide]; root.querySelector('h3').textContent = `A ${size}${pen === 'rubber' ? '' : `${ink} `}${pen}`; };
root.addEventListener('change', event => { at[event.target.name] = +event.target.value; show(); }); show();
</script>
```
