---
title: Food
order: 24
group: Everyday life
intro: Hands are wet, pans are hot and somebody's hungry. Use big type and big targets, and never make anyone scroll back up for the amount of flour.
ink: vermilion
cover: pizza-builder 680
---

## Recipe
The ingredients in the sentence that uses them.
> Build the recipe page for a family bakery's blog.
- Each amount appears again inside the step where it goes in.
- Change how many it's for and every number changes, in the list and in the steps.
- The steps are short, and the times in them are bold.
- It starts with the food, not with a childhood memory.
Avoid: a life story, an advert between steps, "1.3333 eggs".
Done: you can cook from step four without looking back at the list.
Also: ingredients, method, ingredient scaler, servings
Stage: wide 480
```html
<style>
/*kit*/
/*btn*/
.u-recipe { --w: 58rem; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 20px clamp(20px, 5vw, 48px); } .u-recipe h3 { grid-column: 1 / -1; font-size: clamp(2.5rem, 7vw, 4rem); line-height: .95; } .u-recipe .for { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; } .u-recipe .for output { min-width: 5.5rem; font-weight: 700; text-align: center; } .u-recipe .u-rows > li { padding: 8px 0; } .u-recipe .u-rows b { flex: 0 0 4.6rem; } .u-recipe .u-rows span { margin: 0; }
.u-recipe ol { counter-reset: n; } .u-recipe ol li { position: relative; padding: 0 0 16px 44px; font-size: 1.125rem; counter-increment: n; } .u-recipe ol li::before { content: counter(n); position: absolute; left: 0; top: -3px; font-size: 2rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; }
@media (max-width: 40rem) { .u-recipe { grid-template-columns: 1fr; } }
</style>
<article class="u-box u-recipe"><h3>Plum and almond tray bake</h3><div><div class="for"><button type="button" class="u-btn" aria-label="Fewer">−</button><output></output><button type="button" class="u-btn" aria-label="More">+</button></div><ul class="u-rows"></ul></div><ol></ol></article>
<script>
const needs = [['plums', 8, ''], ['soft butter', 180, 'g'], ['sugar', 150, 'g'], ['eggs', 3, ''], ['ground almonds', 120, 'g'], ['flour', 90, 'g']], page = document.querySelector('.u-recipe'); let pieces = 12;
const amount = (n, unit) => { const now = n * pieces / 12; if (unit) return `${Math.round(now / 5) * 5} ${unit}`; const half = Math.round(now * 2) / 2; return `${Math.floor(half) || ''}${half % 1 ? '½' : ''}`; }, one = name => { const [, n, unit] = needs.find(x => x[0] === name); return `<b>${amount(n, unit)} ${name}</b>`; };
const show = () => { page.querySelector('output').textContent = `${pieces} pieces`; page.querySelector('ul').innerHTML = needs.map(([name, n, unit]) => `<li><b>${amount(n, unit)}</b><span>${name}</span></li>`).join(''); page.querySelector('ol').innerHTML = [`Beat ${one('soft butter')} with ${one('sugar')} for <b>3 minutes</b>, until it’s pale.`, `Beat in ${one('eggs')}, one at a time.`, `Fold in ${one('ground almonds')} and ${one('flour')}.`, `Spread it in the tin. Push in ${one('plums')}, halved, cut side up.`, 'Bake at 180° for <b>35 minutes</b>. A skewer should come out clean.'].map(s => `<li>${s}</li>`).join(''); };
page.querySelectorAll('.for button').forEach((b, i) => b.addEventListener('click', () => { pieces = Math.max(4, Math.min(48, pieces + (i ? 4 : -4))); show(); })); show();
</script>
```

## Cooking mode
One step, across the kitchen.
> Build the screen a recipe app shows once you've started cooking.
- The step is big enough to read from the hob.
- Anywhere on the right half goes on, anywhere on the left goes back, elbows included.
- What you need for this step is listed under it, and nothing else.
- The phone stays awake, and says that it will.
Avoid: a small arrow, a carousel, going to sleep in the middle of a sauce.
Done: nobody touches the screen with floury fingers more than they have to.
Also: step view, hands-free, keep awake, recipe steps
Stage: half 440
```html
<style>
/*kit*/
.u-cook { --w: 34rem; position: relative; overflow: hidden; color: #fff; background: #17191c; border-radius: var(--u-r-panel); } .u-cook .say { display: grid; align-content: space-between; min-height: 380px; padding: 22px 24px 20px; } .u-cook .say p:first-child { font-size: clamp(2rem, 8vw, 3.125rem); line-height: 1; font-weight: 800; letter-spacing: -.05em; text-wrap: balance; } .u-cook .say ul { font-size: 1.25rem; font-weight: 600; } .u-cook .bits { display: flex; gap: 5px; margin-top: 18px; } .u-cook .bits i { flex: 1; height: 8px; background: #54595f; border-radius: 2px; } .u-cook .bits .on { background: #f8b62b; } .u-cook button { position: absolute; inset: 0 50% 0 0; background: none; border: 0; cursor: w-resize; } .u-cook button + button { inset: 0 0 0 50%; cursor: e-resize; } .u-cook button:focus-visible { outline: 4px solid #f8b62b; outline-offset: -8px; border-radius: 10px; }
</style>
<section class="u-box u-cook"><div class="say" role="status"></div><button type="button" aria-label="Step before"></button><button type="button" aria-label="Next step"></button></section>
<script>
const steps = [['Fry the onions until they’re really brown.', ['3 onions', '2 spoons of oil']], ['Stir in the spices. One minute, no longer.', ['1 spoon of cumin', 'Half a spoon of turmeric']], ['Add the lentils and water. Lid on.', ['250 g red lentils', '1 litre of hot water']], ['Taste it. Salt, then lemon.', ['Salt', 'Half a lemon']]], cook = document.querySelector('.u-cook'); let at = 0, lock;
const show = () => { const [say, needs] = steps[at]; cook.querySelector('.say').innerHTML = `<p>${say}</p><div><ul>${needs.map(n => `<li>${n}</li>`).join('')}</ul><p class="bits" aria-hidden="true">${steps.map((_, i) => `<i class="${i <= at ? 'on' : ''}"></i>`).join('')}</p></div>`; };
cook.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', async () => { at = Math.max(0, Math.min(steps.length - 1, at + (i ? 1 : -1))); show(); lock ??= await navigator.wakeLock?.request('screen').catch(() => null); })); show();
</script>
```

## Kitchen timers
Four pans, four clocks.
> Build the timers for a school kitchen's wall screen.
- Each timer has the name of the food, because "Timer 3" is no use.
- They sit on the wall in order of which goes off first.
- A finished one counts up, so you know how late you are.
- Adding a minute is one press on the timer itself.
Avoid: a list you scroll, a sound that stops by itself, a dialog to name it.
Done: nobody shouts "which one's beeping?"
Also: cooking timer, multiple timers, egg timer
Stage: half 440
```html
<style>
/*kit*/
/*btn*/
.u-pans { --w: 34rem; } .u-pans ul { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .u-pans li { color: #17191c; position: relative; padding: 14px 16px 14px; overflow: hidden; background: #fff; border: 1px solid #17191c; border-radius: var(--u-r-panel); isolation: isolate; } .u-pans li::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--k); scale: 1 var(--left); transform-origin: bottom; } .u-pans b { font-size: 1.125rem; } .u-pans strong { display: block; margin: 8px 0 14px; font-size: clamp(2.25rem, 11vw, 3.5rem); line-height: .9; font-weight: 850; letter-spacing: -.06em; } .u-pans li.done { color: #fff; background: #17191c; } .u-pans .u-btn { --pad: 12px; }
</style>
<section class="u-box u-pans"><ul></ul></section>
<script>
/*clock-js*/
const pans = [['Rice', 252, 660, '#8ecbf5'], ['Eggs', 38, 420, '#f8b62b'], ['Sponge', 1140, 1500, '#f78fb3'], ['Beans', -14, 300, '#c8dc4b']], list = document.querySelector('.u-pans ul');
const show = () => { pans.sort((a, b) => a[1] - b[1]); list.innerHTML = pans.map(([name, left, all, k]) => `<li class="${left <= 0 ? 'done' : ''}" style="--k: ${k}; --left: ${Math.max(0, left / all)}"><b>${name}</b><strong>${left <= 0 ? '+' : ''}${clock(Math.abs(left))}</strong><button type="button" class="u-btn" data-name="${name}">${left <= 0 ? 'Off the heat' : 'A minute more'}</button></li>`).join(''); };
list.addEventListener('click', event => { const { name } = event.target.dataset; if (!name) return; const i = pans.findIndex(p => p[0] === name); pans[i][1] > 0 ? pans[i][1] += 60 : pans.splice(i, 1); show(); });
setInterval(() => { const on = document.activeElement?.dataset.name; for (const p of pans) p[1]--; show(); if (on) list.querySelector(`[data-name="${on}"]`)?.focus(); }, 1000); show();
</script>
```

## Nutrition label
What's in the bit you'll actually eat.
> Build the nutrition panel for a snack company's packets.
- The numbers are for what's in your hand: one biscuit, or the packet.
- Each line is a bar measured against a whole day.
- High is said in a word, not only in red.
- Below it are the ingredients, with the biggest first.
Avoid: "per 100 g" as the only choice, a portion of a quarter of a biscuit, seven colours.
Done: you find out the packet is four portions before you open it.
Also: nutrition facts, calories, food label
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-nutrition { padding: 16px 18px 18px; color: #17191c; background: #fff; border: 3px solid #17191c; } .u-nutrition h3 { padding-bottom: 8px; font-size: 2.25rem; border-bottom: 10px solid; } .u-nutrition .per { display: flex; gap: 8px; margin: 12px 0 4px; } .u-nutrition li { display: grid; grid-template-columns: 1fr auto; padding: 8px 0 9px; border-top: 1px solid; } .u-nutrition li:first-child { border: 0; } .u-nutrition li i { grid-column: 1 / -1; height: 9px; margin-top: 5px; background: #e4e6e9; border-radius: 2px; } .u-nutrition li i::before { content: ""; display: block; width: calc(var(--n) * 100%); max-width: 100%; height: 100%; background: var(--k); border-radius: 2px; transition: width .3s; } .u-nutrition li:first-child b { font-size: 1.5rem; letter-spacing: -.04em; }
</style>
<section class="u-box u-nutrition"><h3>Oat biscuits</h3><div class="per" role="group" aria-label="How much"><button type="button" class="u-btn">One</button><button type="button" class="u-btn">Two</button><button type="button" class="u-btn">The packet</button></div><ul role="status"></ul></section>
<script>
const facts = [['Calories', 71, 2000, ''], ['Sugar', 5.4, 30, 'g'], ['Fat', 3.1, 70, 'g'], ['Salt', .18, 6, 'g'], ['Fibre', .9, 30, 'g']], label = document.querySelector('.u-nutrition'), buttons = [...label.querySelectorAll('button')];
const show = n => { const by = [1, 2, 14][n]; buttons.forEach((b, i) => { b.ariaPressed = i === n; }); label.querySelector('ul').innerHTML = facts.map(([name, one, day, unit]) => { const share = one * by / day, much = share > .5 && name !== 'Fibre'; return `<li><b>${name}</b><span>${Math.round(one * by * 10) / 10}${unit}${much ? `, ${share > 1 ? 'over a day’s worth' : 'a lot'}` : `, ${Math.round(share * 100)}% of a day`}</span><i style="--n: ${share}; --k: ${much ? '#f2542d' : '#16794a'}"></i></li>`; }).join(''); };
buttons.forEach((b, i) => b.addEventListener('click', () => show(i))); show(1);
</script>
```

## Allergens
Which of these can I eat?
> Build the allergy filter for a street-food market's shared menu.
- You say what you can't have once, and it stays for every stall.
- Dishes you can't eat are crossed out, with the reason beside them.
- "May contain" is different from "contains", and both are said.
- The kitchen's own word on how careful they can be is on the page.
Avoid: a legend of fourteen tiny symbols, hiding the dishes, "Ask staff".
Done: someone with a nut allergy orders without a conversation.
Also: dietary filter, food allergy, gluten free, vegan
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-avoid .pick { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 10px; } .u-avoid .u-rows b { font-size: 1.125rem; } .u-avoid small { display: block; font-size: 1rem; } .u-avoid .no b { text-decoration: line-through; text-decoration-thickness: 3px; text-decoration-color: #b0300c; } .u-avoid .no small { color: var(--u-danger); } .u-avoid .u-rows > li > :last-child { font-weight: 700; white-space: nowrap; }
</style>
<section class="u-box u-avoid"><h3>I can’t have</h3><div class="pick" role="group" aria-label="I can’t have"></div><ul class="u-rows" role="status"></ul></section>
<script>
const kinds = ['Nuts', 'Gluten', 'Milk', 'Egg', 'Sesame'], dishes = [['Peanut noodles', 8, ['Nuts', 'Egg'], ['Sesame']], ['Falafel wrap', 7.5, ['Gluten', 'Sesame'], []], ['Halloumi fries', 6, ['Milk'], ['Gluten']], ['Mango rice', 5, [], ['Nuts']], ['Grilled corn', 4, [], []]], mine = new Set(['Nuts']), root = document.querySelector('.u-avoid'), pick = root.querySelector('.pick');
pick.innerHTML = kinds.map(k => `<button type="button" class="u-btn">${k}</button>`).join('');
const show = () => { for (const b of pick.children) b.ariaPressed = mine.has(b.textContent); root.querySelector('ul').innerHTML = dishes.map(([name, cost, has, may]) => { const no = has.filter(k => mine.has(k)), risk = may.filter(k => mine.has(k)); return `<li class="${no.length ? 'no' : ''}"><div><b>${name}</b><small>${no.length ? `Has ${no.join(' and ').toLowerCase()} in it` : risk.length ? `Made beside ${risk.join(' and ').toLowerCase()}` : 'Fine for you'}</small></div><span>£${cost.toFixed(2)}</span></li>`; }).join(''); };
pick.addEventListener('click', event => { const k = event.target.textContent; if (!event.target.matches('button')) return; mine.has(k) ? mine.delete(k) : mine.add(k); show(); }); show();
</script>
```

## Restaurant menu
Read it, don't download it.
> Build the menu for a small restaurant that changes it every Thursday.
- It's text on the page, in the order you'd eat it.
- Dishes are named for what they are, with what comes with them underneath.
- What's run out tonight is crossed out, not missing.
- The price is next to the name, not lined up in a column to compare.
Avoid: a PDF, a photo of each dish, dots leading to the price, "pan-seared".
Done: a table of six has decided by the time the bread comes.
Also: food menu, dishes, carte, café menu
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
.u-carte { --w: 33rem; padding: clamp(20px, 6vw, 36px); color: #17191c; background: #fffaf0; } .u-carte header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 6px 20px; padding-bottom: 14px; border-bottom: 3px solid; } .u-carte h3 { font-size: 2.25rem; } .u-carte h4 { margin: 18px 0 6px; font-weight: 500; color: #b0300c; } .u-carte li { padding: 6px 0; } .u-carte li b { font-size: 1.25rem; line-height: 1.2; letter-spacing: -.02em; } .u-carte li span { white-space: nowrap; } .u-carte .gone { opacity: .75; } .u-carte .gone b { text-decoration: line-through; }
</style>
<article class="u-box u-carte"><header><h3>Tonight</h3><span>Kitchen shuts at 21:30</span></header><h4>To start</h4><ul><li><b>Leek and potato soup</b> <span>6.50</span><br>with yesterday’s sourdough, toasted</li><li class="gone"><b>Mussels on toast</b> <span>all gone</span><br>garlic, parsley, a lot of butter</li></ul><h4>Then</h4><ul><li><b>Lamb shoulder for two</b> <span>38</span><br>seven hours in the oven, white beans, green sauce</li><li><b>Baked squash</b> <span>15</span><br>brown butter, hazelnuts, bitter leaves</li></ul><h4>After</h4><ul><li><b>Rice pudding</b> <span>7</span><br>cold, with hot plums</li></ul></article>
```

## Kitchen tickets
Orders on the rail, oldest on the left.
> Build the order screen above the pass in a busy café kitchen.
- New tickets join on the right, and time turns the old ones hot.
- Each ticket says the table and how long they've waited, large.
- Pressing a dish crosses it off. When they're all crossed off, it's ready to go.
- A change to a dish is written bigger than the dish.
Avoid: a beep for everything, scrolling, small print for "no nuts".
Done: table 9 never gets forgotten.
Also: kitchen display, order queue, kds
Stage: wide 440
```html
<style>
/*kit*/
/*btn*/
.u-rail { --w: 58rem; } .u-rail .bar { height: 14px; background: #8b9097; border: 2px solid #17191c; border-radius: 3px; } .u-rail .slips { display: flex; gap: 12px; padding: 0 10px 10px; overflow-x: auto; } .u-rail article { flex: 1 0 12.5rem; max-width: 15rem; padding: 12px 14px 14px; color: #17191c; background: var(--k); border: 1px solid #17191c; border-top: 0; } .u-rail header { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 8px; margin-bottom: 4px; border-bottom: 1px dashed; } .u-rail header b { font-size: 2.25rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; } .u-rail article button:not(.u-btn) { display: block; width: 100%; min-height: 40px; padding: 5px 0; font: 600 1.125rem/1.2 var(--u-font); text-align: left; color: inherit; background: none; border: 0; cursor: pointer; } .u-rail button strong { display: block; font-size: 1.375rem; font-weight: 850; letter-spacing: -.03em; } .u-rail [aria-pressed="true"] { text-decoration: line-through; opacity: .6; } .u-rail .u-btn { width: 100%; margin-top: 10px; }
</style>
<section class="u-box u-rail"><div class="bar"></div><div class="slips"></div></section>
<script>
const slips = [{ table: 9, min: 14, food: [['Fish pie', 1], ['Soup']] }, { table: 2, min: 8, food: [['Omelette', , 'No cheese'], ['Chips'], ['Chips']] }, { table: 'Out', min: 5, food: [['Club sandwich'], ['Salad', , 'Nut allergy']] }, { table: 6, min: 1, food: [['Fish pie'], ['Fish pie'], ['Peas']] }], root = document.querySelector('.u-rail .slips');
const show = () => { root.innerHTML = slips.map((s, i) => `<article style="--k: ${s.min > 12 ? '#f7a58e' : s.min > 7 ? '#ffe08a' : '#fff'}"><header><b>${s.table}</b><span>${s.min} min</span></header>${s.food.map(([dish, done, note], j) => `<button type="button" aria-pressed="${Boolean(done)}" data-i="${i}" data-j="${j}">${dish}${note ? `<strong>${note}</strong>` : ''}</button>`).join('')}${s.food.every(f => f[1]) ? `<button type="button" class="u-btn main" data-go="${i}">Take it out</button>` : ''}</article>`).join('') || '<p style="padding: 24px 6px; font-weight: 700">Nothing waiting. Wipe down.</p>'; };
root.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.dataset.go) slips.splice(b.dataset.go, 1); else { const f = slips[b.dataset.i].food[b.dataset.j]; f[1] = !f[1]; } show(); }); show();
</script>
```

## Table plan
Which tables are free, and for how long.
> Build the floor plan for the front of a pizzeria.
- The tables are drawn where they stand, with their chairs.
- How far round the ring has gone is how far through the meal they are.
- Pressing a free one seats people at it.
- One about to leave says so, for the people at the door.
Avoid: a table of tables, six statuses, a colour for each waiter.
Done: "ten minutes" at the door is the truth.
Also: floor plan, seating, reservations, restaurant tables
Stage: half 480
```html
<style>
/*kit*/
.u-floor { --w: 34rem; } .u-floor svg { margin: 12px 0; background: #fffaf0; border: 4px solid #17191c; } .u-floor g[role] { cursor: pointer; } .u-floor g:focus-visible { outline: 3px solid transparent; } .u-floor g:focus-visible .top { stroke: #2745bd; stroke-width: 7; } .u-floor text { font: 800 21px var(--u-font); text-anchor: middle; pointer-events: none; } .u-floor p { min-height: 1.4em; }
</style>
<section class="u-box u-floor"><h3 role="status"></h3><svg viewBox="0 0 480 290" role="group" aria-label="Tables"></svg><p></p></section>
<script>
const tables = [[70, 72, 2, .9], [180, 72, 2, 0], [310, 78, 4, .35], [420, 78, 2, 0], [90, 208, 6, .6], [250, 212, 4, .97], [400, 212, 4, 0]], floor = document.querySelector('.u-floor'), svg = floor.querySelector('svg');
const show = (n, text) => {
  svg.innerHTML = tables.map(([x, y, seats, t], i) => { const r = seats > 4 ? 42 : seats > 2 ? 36 : 28, a = t * 2 * Math.PI - Math.PI / 2; return `<g role="button" tabindex="0" aria-label="Table ${i + 1}, for ${seats}, ${t ? t > .9 ? 'paying' : 'eating' : 'free'}">${Array.from({ length: seats }, (_, s) => { const q = s / seats * 2 * Math.PI; return `<circle cx="${x + Math.cos(q) * (r + 9)}" cy="${y + Math.sin(q) * (r + 9)}" r="8" fill="${t ? '#17191c' : '#fff'}" stroke="#17191c" stroke-width="2"/>`; }).join('')}<circle class="top" cx="${x}" cy="${y}" r="${r}" fill="${t ? '#fff' : '#c8dc4b'}" stroke="#17191c" stroke-width="3"/>${t ? `<path fill="${t > .9 ? '#f8b62b' : '#f7a58e'}" d="M${x} ${y}V${y - r + 3}A${r - 3} ${r - 3} 0 ${t > .5 ? 1 : 0} 1 ${x + Math.cos(a) * (r - 3)} ${y + Math.sin(a) * (r - 3)}z"/>` : ''}<text x="${x}" y="${y + 7}">${i + 1}</text></g>`; }).join('') + '<path stroke="#fffaf0" stroke-width="8" d="M210 288h64"/><text x="242" y="284" style="font: 600 15px var(--u-font)"></text>';
  const free = tables.filter(t => !t[3]).length, soon = tables.findIndex(t => t[3] > .94); floor.querySelector('h3').textContent = free ? `${free} free now` : 'Full'; floor.querySelector('p').textContent = text ?? `Table ${soon + 1} has asked for the bill. Say five minutes.`; if (n !== undefined) svg.querySelectorAll('g')[n].focus();
};
const press = g => { const i = [...svg.querySelectorAll('g')].indexOf(g); if (i < 0) return; const free = !tables[i][3]; tables[i][3] = free ? .03 : tables[i][3] > .9 ? 0 : tables[i][3]; show(i, free ? `Table ${i + 1} has just sat down.` : tables[i][3] ? `Table ${i + 1} has about ${Math.round((1 - tables[i][3]) * 90)} minutes to go.` : `Table ${i + 1} is clear.`); };
svg.addEventListener('click', event => press(event.target.closest('g'))); svg.addEventListener('keydown', event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); press(event.target.closest('g')); } }); show();
</script>
```

## Table booking
How many, which night, what time.
> Build the booking form for a restaurant with twenty seats.
- Three choices, and each one narrows the next.
- Full times stay in the row, crossed out, so you can see what you nearly got.
- If your night is full it offers the nearest time that isn't.
- The button says the whole booking back to you.
Avoid: a calendar for tonight, an account, "No availability".
Done: booked in fifteen seconds from the bus.
Also: reservation, restaurant booking
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-dine { --w: 33rem; } .u-dine fieldset { margin-bottom: 14px; } .u-dine legend { margin-bottom: 8px; font-size: 1.125rem; font-weight: 700; letter-spacing: -.01em; } .u-dine fieldset > div { display: flex; flex-wrap: wrap; gap: 6px; } .u-dine fieldset .u-btn { --pad: 13px; min-width: 48px; } .u-dine .u-btn:disabled { text-decoration: line-through; } .u-dine .main { width: 100%; min-height: 54px; } .u-dine p { min-height: 1.4em; margin-bottom: 10px; }
</style>
<form class="u-box u-dine"></form>
<script>
const nights = ['Wed', 'Thu', 'Fri', 'Sat'], times = ['18:00', '18:45', '19:30', '20:15', '21:00'], room = [[8, 8, 8, 6, 4], [8, 6, 4, 4, 2], [6, 2, 0, 0, 2], [4, 0, 0, 0, 0]], pick = { how: 2, night: 1, time: 2 }, dine = document.querySelector('.u-dine'), row = (title, key, list, off = () => false) => `<fieldset><legend>${title}</legend><div>${list.map((name, i) => `<button type="button" class="u-btn" data-key="${key}" data-i="${i}" aria-pressed="${pick[key] === i}" ${off(i) ? 'disabled' : ''}>${name}</button>`).join('')}</div></fieldset>`;
const show = () => {
  const full = i => room[pick.night][i] < pick.how + 1; let note = ''; if (full(pick.time)) { const near = times.map((_, i) => i).filter(i => !full(i)).sort((a, b) => Math.abs(a - pick.time) - Math.abs(b - pick.time))[0]; note = near === undefined ? 'We’re full that night. Try another.' : `${times[pick.time]} has gone. The nearest is ${times[near]}.`; if (near !== undefined) pick.time = near; }
  const none = full(pick.time); dine.innerHTML = row('How many of you?', 'how', [1, 2, 3, 4, 5, 6]) + row('Which night?', 'night', nights) + row('What time?', 'time', times, full) + `<p role="status">${note}</p><button class="u-btn main" ${none ? 'disabled' : ''}>${none ? 'Pick another night' : `Table for ${pick.how + 1}, ${{ Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' }[nights[pick.night]]} at ${times[pick.time]}`}</button>`;
};
dine.addEventListener('click', event => { const { key, i } = event.target.dataset; if (!key) return; pick[key] = +i; show(); dine.querySelector(`[data-key="${key}"][data-i="${pick[key]}"]`).focus(); }); dine.addEventListener('submit', event => event.preventDefault()); show();
</script>
```

## Pizza builder
Put it on the half you want it on.
> Build the order screen for a pizza place whose customers never agree.
- The pizza is drawn as you'd get it, with every topping where it will be.
- You choose a half or the whole thing, then press toppings.
- The price moves with it, and half a topping is half the price.
- The order is read back as a sentence before you pay.
Avoid: a list of tickboxes, a photo that never changes, "Customise".
Done: the olives stay on her side.
Also: toppings, half and half, food customiser
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-pizza svg { max-width: 290px; margin: 0 auto 14px; } .u-pizza .row { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-bottom: 8px; } .u-pizza .u-btn { --pad: 12px; } .u-pizza .side { padding-bottom: 10px; border-bottom: 1px solid; } .u-pizza p { min-height: 4.2em; margin-top: 12px; text-align: center; text-wrap: balance; } .u-pizza p b { display: block; font-size: 1.5rem; letter-spacing: -.04em; }
</style>
<section class="u-box u-pizza"><svg viewBox="0 0 290 290" role="img" aria-label="Your pizza"></svg><div class="row side" role="group" aria-label="Which part"></div><div class="row tops" role="group" aria-label="Toppings"></div><p role="status"></p></section>
<script>
const kinds = { Salami: '<circle r="13" fill="#b0300c"/><path d="M-5-4h.1M4-5h.1M5 4h.1M-4 6h.1" stroke="#ffbfa8" stroke-width="4"/>', Mushroom: '<path fill="#f3e3cf" d="M-13 2q0-14 13-14T13 2H5v10H-5V2z"/>', Olives: '<circle r="8.5" fill="#17191c"/><circle r="3" fill="#ffd873"/>', Basil: '<path fill="#16794a" d="M-14 7Q-9-12 13-9 11 11-14 7z"/>', Peppers: '<path fill="none" stroke="#17191c" stroke-width="11" d="M-10 6Q-7-10 10-6"/><path fill="none" stroke="#f2542d" stroke-width="7" d="M-10 6Q-7-10 10-6"/>' }, names = Object.keys(kinds), sides = ['Left half', 'All of it', 'Right half'], on = { Salami: [1, 0], Mushroom: [0, 1], Olives: [1, 0], Basil: [1, 1], Peppers: [0, 0] }, root = document.querySelector('.u-pizza'), [part, tops] = root.querySelectorAll('.row'); let side = 0;
part.innerHTML = sides.map(s => `<button type="button" class="u-btn">${s}</button>`).join(''); tops.innerHTML = names.map(n => `<button type="button" class="u-btn">${n}</button>`).join('');
const list = s => names.filter(n => s === 2 ? on[n][0] && on[n][1] : on[n][s] && !on[n][1 - s]).join(' and ').toLowerCase();
const show = () => {
  let bits = ''; for (let i = 0; i < 50; i++) { const name = names[(i + (i / 5 | 0) * 2) % 5], a = i * 2.39996, r = 100 * Math.sqrt((i + .6) / 50), x = 145 + Math.cos(a) * r, y = 145 + Math.sin(a) * r; if (Math.abs(x - 145) > 6 && on[name][x > 145 ? 1 : 0]) bits += `<g transform="translate(${x} ${y}) rotate(${i * 47})">${kinds[name]}</g>`; }
  root.querySelector('svg').innerHTML = `<g stroke="#17191c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><circle cx="145" cy="145" r="141" fill="#d98e4a"/><circle cx="145" cy="145" r="124" fill="#e8593a"/><circle cx="145" cy="145" r="116" fill="#ffd873"/>${bits}${names.some(n => on[n][0] !== on[n][1]) ? '<path stroke-width="3" stroke-dasharray="2 9" d="M145 24V266"/>' : ''}</g>`;
  [...part.children].forEach((b, i) => { b.ariaPressed = i === side; }); for (const b of tops.children) { const [l, r] = on[b.textContent]; b.ariaPressed = Boolean(side === 1 ? l && r : side ? r : l); }
  const cost = 9 + names.reduce((sum, n) => sum + (on[n][0] + on[n][1]) * .75, 0), said = [[list(2), 'all over'], [list(0), 'on the left'], [list(1), 'on the right']].filter(x => x[0]).map(x => x.join(' ')).join(', '); root.querySelector('p').innerHTML = `<b>£${cost.toFixed(2)}</b>${said ? said[0].toUpperCase() + said.slice(1) : 'Just cheese'}`;
};
part.addEventListener('click', event => { const i = [...part.children].indexOf(event.target); if (i >= 0) { side = i; show(); } });
tops.addEventListener('click', event => { const x = on[event.target.textContent]; if (!x) return; if (side === 1) x.fill(x[0] && x[1] ? 0 : 1); else x[side / 2] = 1 - x[side / 2]; show(); }); show();
</script>
```

## Spice level
Hot compared with what?
> Build the heat picker for a Sichuan takeaway.
- Five chillies, and you press the one you mean.
- Each level is compared to something you've eaten.
- It says what most people pick, so "medium" means something.
- From four up, it offers something cold.
Avoid: a row of chilli emoji, "mild, medium, hot" with no help, a dare.
Done: nobody rings to complain that it was hot.
Also: heat level, chilli rating, intensity
Stage: 420
```html
<style>
/*kit*/
/*tick*/
.u-spice { padding: 0; border: 0; } .u-spice .pods { display: grid; grid-template-columns: repeat(5, 1fr); align-items: end; margin: 6px 0 10px; } .u-spice .pods label { cursor: pointer; } .u-spice .pods svg { width: var(--n); margin: 0 auto; overflow: visible; } .u-spice .body { fill: #fff; stroke: #17191c; transition: fill .15s; } .u-spice .on .body { fill: #f2542d; } .u-spice input[type="radio"] { position: absolute; opacity: 0; } .u-spice label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; border-radius: 6px; } .u-spice h3 { font-size: 2.25rem; } .u-spice p { min-height: 2.8em; margin: 6px 0 12px; } .u-spice .cold { display: flex; align-items: center; gap: 10px; min-height: 44px; font-weight: 650; } .u-spice .cold[hidden] { display: flex !important; visibility: hidden; }
</style>
<fieldset class="u-box u-spice"><legend>How hot?</legend><div class="pods"></div><div role="status"><h3></h3><p></p></div><label class="cold"><input type="checkbox" class="u-tick">Add cold cucumber, £3</label></fieldset>
<script>
const heats = [['Not hot', 'Nothing in it at all. Children like this one.'], ['A tickle', 'About as hot as black pepper on toast.'], ['Warm', 'Like a jalapeño. This is what most people have.'], ['Hot', 'Your nose will run. Have some rice nearby.'], ['Silly', 'The cook will put his head round the door to look at you.']], root = document.querySelector('.u-spice'), pods = root.querySelector('.pods');
pods.innerHTML = heats.map(([name], i) => `<label style="--n: ${26 + i * 9}px"><input type="radio" name="heat" aria-label="${name}" ${i === 2 ? 'checked' : ''}><svg viewBox="0 0 40 70" aria-hidden="true" stroke-width="${3.4 - i * .35}" stroke-linejoin="round"><path class="body" d="M9 17Q8 8 20 9T32 18Q36 46 8 66 15 44 9 17z"/><path fill="#16794a" stroke="#17191c" d="M8 19Q8 7 19 8 17 3 21 1L25 3Q22 6 24 9 32 10 33 20 26 14 20 18 14 14 8 19z"/></svg></label>`).join('');
const show = () => { const at = [...pods.querySelectorAll('input')].findIndex(r => r.checked); [...pods.children].forEach((l, i) => l.classList.toggle('on', i <= at && at > 0)); root.querySelector('h3').textContent = heats[at][0]; root.querySelector('p').textContent = heats[at][1]; root.querySelector('.cold').hidden = at < 3; };
pods.addEventListener('change', show); show();
</script>
```

## Doneness guide
What "medium rare" looks like inside.
> Build the cooking guide for a butcher's website.
- The slice is drawn as it'll look when you cut it.
- Each one gives the temperature in the middle and the minutes a side.
- How thick it is changes the minutes, and it asks.
- It reminds you to rest it, because that's when it finishes.
Avoid: five photos of the same steak, a red-to-brown gradient, "to taste".
Done: it comes out how they wanted, first time.
Also: steak cooking, temperature guide, meat
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-steak { --w: 33rem; } .u-steak svg { margin-bottom: 14px; } .u-steak h3 { font-size: 2.25rem; } .u-steak p { margin: 4px 0 6px; min-height: 1.4em; } .u-steak .thick { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
</style>
<section class="u-box u-steak"><svg viewBox="0 0 480 130" aria-hidden="true"></svg><div role="status"><h3></h3><p></p></div><div class="u-range"><input type="range" min="0" max="4" value="1" aria-label="How done"></div><div class="thick" role="group" aria-label="How thick"><span>How thick?</span><button type="button" class="u-btn">2 cm</button><button type="button" class="u-btn">3 cm</button><button type="button" class="u-btn">4 cm</button></div></section>
<script>
const levels = [['Rare', 50, 1.8, 13, '#c2253a'], ['Medium rare', 54, 2.6, 19, '#dd5163'], ['Medium', 60, 3.6, 29, '#ea8f94'], ['Medium well', 66, 4.6, 40, '#dfae9f'], ['Well done', 72, 5.8, 53, '#b98670']], root = document.querySelector('.u-steak'), slider = root.querySelector('input'), thick = [...root.querySelectorAll('.thick button')]; let deep = 1;
const slab = (d, fill, edge = 0) => `<path fill="${fill}" ${edge ? 'stroke="#17191c" stroke-width="3"' : ''} d="M${30 + d} ${4 + d}H${430 - d}Q${472 - d} ${8 + d} ${472 - d} 64T${430 - d} ${126 - d}H${40 + d}Q${8 + d} ${122 - d} ${8 + d} 66T${30 + d} ${4 + d}z"/>`;
const show = () => { const [name, hot, min, inset, pink] = levels[slider.value], time = min * [.6, 1, 1.5][deep], half = Math.round(time * 2) / 2; root.querySelector('svg').innerHTML = slab(0, '#5b3222', 1) + slab(6, '#a9694c') + slab(inset * .7, '#c98d74') + slab(inset, pink); root.querySelector('h3').textContent = name; root.querySelector('p').textContent = `${hot}° in the middle. ${Math.floor(half) || ''}${half % 1 ? '½' : ''} ${half > 1 ? 'minutes' : 'minute'} a side, then rest it for five.`; slider.parentNode.style.setProperty('--at', slider.value / 4); slider.setAttribute('aria-valuetext', name); thick.forEach((b, i) => { b.ariaPressed = i === deep; }); };
slider.addEventListener('input', show); thick.forEach((b, i) => b.addEventListener('click', () => { deep = i; show(); })); show();
</script>
```

## Coffee order
See what a cortado is before you ask for one.
> Build the order screen for a coffee van.
- The cup is cut in half, so the names mean something.
- Changing the milk changes the cup and the order.
- The name on the cup is yours, spelled how you spell it.
- The button is the whole order, as you'd say it.
Avoid: "Tall, grande, venti", twelve steps, a photo of latte art.
Done: the queue moves.
Also: drink customiser, café order, coffee types
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-coffee { --w: 34rem; display: grid; grid-template-columns: 190px 1fr; gap: 14px 24px; align-items: center; } .u-coffee .pick { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0 14px; } .u-coffee .pick .u-btn { --pad: 12px; } .u-coffee rect { transition: y .25s, height .25s; } .u-coffee text { font: 650 15px var(--u-font); text-anchor: middle; } .u-coffee .main { grid-column: 1 / -1; min-height: 54px; }
@media (max-width: 30rem) { .u-coffee { grid-template-columns: 1fr; } .u-coffee svg { max-width: 170px; margin: 0 auto; } }
</style>
<form class="u-box u-coffee"><svg viewBox="0 0 190 220" role="img"></svg><div><b>Coffee</b><div class="pick" role="group" aria-label="Coffee"></div><b>Milk</b><div class="pick" role="group" aria-label="Milk"></div><label class="u-label">Name for the cup<input class="u-input" value="Ines" autocomplete="given-name" maxlength="12"></label></div><button class="u-btn main"></button></form>
<script>
const kinds = [['Espresso', 26, 0, 0], ['Cortado', 40, 40, 5], ['Flat white', 40, 82, 10], ['Latte', 32, 104, 22], ['Cappuccino', 40, 56, 56]], milks = ['Whole', 'Oat', 'Soya'], root = document.querySelector('.u-coffee'), [cups, jugs] = root.querySelectorAll('.pick'), name = root.querySelector('input'); let cup = 2, jug = 1;
cups.innerHTML = kinds.map(k => `<button type="button" class="u-btn">${k[0]}</button>`).join(''); jugs.innerHTML = milks.map(m => `<button type="button" class="u-btn">${m}</button>`).join('');
const show = () => {
  const [kind, shot, milk, foam] = kinds[cup]; let y = 200; const layer = (h, fill, word, ink = '#17191c') => { y -= h; return `<rect y="${y}" width="190" height="${h + 1}" fill="${fill}"/>${h > 19 ? `<text x="95" y="${y + h / 2 + 5}" fill="${ink}">${word}</text>` : ''}`; };
  const svg = root.querySelector('svg'); svg.innerHTML = `<clipPath id="cup"><path d="M22 18H168L150 190Q149 200 139 200H51Q41 200 40 190z"/></clipPath><g clip-path="url(#cup)"><path fill="#fff" d="M0 0h190v220H0z"/>${layer(shot, '#5b3222', 'coffee', '#fff')}${layer(milk, ['#f3dfc3', '#e6c79c', '#efe3b8'][jug], 'milk')}${layer(foam, '#fffaf0', 'foam')}</g><path fill="none" stroke="#17191c" stroke-width="4" stroke-linejoin="round" d="M22 18H168L150 190Q149 200 139 200H51Q41 200 40 190z"/>`; svg.ariaLabel = `${kind}, cut in half`;
  [...cups.children].forEach((b, i) => { b.ariaPressed = i === cup; }); [...jugs.children].forEach((b, i) => { b.ariaPressed = i === jug; b.disabled = !milk; }); root.querySelector('.main').textContent = `${milk && jug ? `${milks[jug]} ` : ''}${milk && jug ? kind.toLowerCase() : kind}${name.value.trim() ? ` for ${name.value.trim()}` : ''}, £${(2.6 + (milk ? .7 : 0) + (milk && jug ? .3 : 0)).toFixed(2)}`;
};
cups.addEventListener('click', event => { const i = [...cups.children].indexOf(event.target); if (i >= 0) { cup = i; show(); } }); jugs.addEventListener('click', event => { const i = [...jugs.children].indexOf(event.target); if (i >= 0) { jug = i; show(); } }); name.addEventListener('input', show); root.addEventListener('submit', event => event.preventDefault()); show();
</script>
```

## Shopping list
In the order you walk round the shop.
> Build the shared shopping list for a house of four.
- Whatever order you add things, they land under the right aisle.
- The aisles run in the order of your shop, from the door to the tills.
- Things in the trolley sink and fade, but you can still take one out.
- It says who added what, so you know who wants the odd cheese.
Avoid: alphabetical order, a photo for each item, deleting things you've ticked.
Done: one trip round, no going back for the milk.
Also: grocery list, groceries, supermarket list
Stage: 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
/*tick*/
.u-shopping-list form { display: flex; gap: 8px; margin: 12px 0 6px; } .u-shopping-list h4 { padding-top: 14px; font-size: 1rem; font-weight: 750; } .u-shopping-list li label { display: flex; align-items: center; gap: 12px; min-height: 40px; border-bottom: 1px solid var(--u-line); cursor: pointer; } .u-shopping-list li span:last-child { margin-left: auto; color: var(--u-muted); } .u-shopping-list li:has(:checked) label { opacity: .7; text-decoration: line-through; }
</style>
<section class="u-box u-shopping-list"><h3 role="status"></h3><form><input class="u-input" aria-label="Add something" placeholder="Milk, bin bags…"><button class="u-btn">Add</button></form><div></div></section>
<script>
const aisles = { 'By the door': ['spinach', 'lemons', 'potatoes', 'apples', 'onions', 'carrots', 'bananas'], Bakery: ['bread', 'rolls', 'bagels', 'cake'], Fridges: ['milk', 'butter', 'cheese', 'yoghurt', 'eggs', 'ham'], Cupboard: ['rice', 'beans', 'pasta', 'tea', 'coffee', 'jam', 'oil'], 'Near the tills': [] }, things = [['Butter', 'Ada'], ['Spinach', 'Tom'], ['Stinking Bishop cheese', 'Ada'], ['Lemons', 'You', true], ['Rolls', 'You'], ['Tea', 'Tom']], root = document.querySelector('.u-shopping-list'), box = root.querySelector('form').nextElementSibling;
const aisle = name => Object.keys(aisles).find(a => aisles[a].some(word => name.toLowerCase().includes(word.replace(/s$/, '')))) ?? 'Near the tills';
const show = () => { box.innerHTML = Object.keys(aisles).map(a => { const here = things.map((t, i) => [...t.slice(0, 2), t[2], i]).filter(t => aisle(t[0]) === a).sort((x, y) => Boolean(x[2]) - Boolean(y[2])); return here.length ? `<h4>${a}</h4><ul>${here.map(([name, who, got, i]) => `<li><label><input type="checkbox" class="u-tick" data-i="${i}" ${got ? 'checked' : ''}><span></span><span>${who}</span></label></li>`).join('')}</ul>` : ''; }).join(''); for (const tick of box.querySelectorAll('input')) tick.nextElementSibling.textContent = things[tick.dataset.i][0]; const left = things.filter(t => !t[2]).length; root.querySelector('h3').textContent = left ? `${left} things to get` : 'That’s everything'; };
box.addEventListener('change', event => { const { i } = event.target.dataset; things[i][2] = event.target.checked; show(); box.querySelector(`[data-i="${i}"]`).focus(); });
root.querySelector('form').addEventListener('submit', event => { event.preventDefault(); const input = event.target.querySelector('input'); if (input.value.trim()) things.push([input.value.trim(), 'You']); input.value = ''; show(); }); show();
</script>
```

## Meal planner
Sunday's chicken is Monday's soup.
> Build the week's dinner plan for a family who hate waste.
- A week is seven lines, one dinner each, with tonight's first and biggest.
- Leftovers are joined to the meal they came from.
- Pressing two days swaps them, and the leftovers complain if that can't work.
- A night off is allowed. It says "chips".
Avoid: a grid of breakfast, lunch and dinner, calories, twenty-one empty boxes.
Done: "what's for tea?" has an answer on the fridge.
Also: menu plan, weekly meals, dinner plan
Stage: 540
```html
<style>
/*kit*/
.u-meals button { position: relative; display: grid; grid-template-columns: 3.9rem 1fr; align-items: baseline; width: 100%; min-height: 48px; padding: 9px 0 9px 26px; font: inherit; text-align: left; color: inherit; background: none; border: 0; border-top: 1px solid; cursor: pointer; } .u-meals button b { font-size: 1.25rem; line-height: 1.15; letter-spacing: -.03em; } .u-meals li:first-child button { padding-block: 12px 16px; border-top: 0; } .u-meals li:first-child b { font-size: 2.25rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; } .u-meals button:hover { color: #17191c; background: #fff; } .u-meals [aria-pressed="true"] { color: #17191c; background: #f8b62b; } .u-meals li { position: relative; } .u-meals svg { position: absolute; z-index: 1; left: 4px; width: 20px; fill: none; stroke: #b0300c; stroke-width: 3; pointer-events: none; } .u-meals p { min-height: 2.8em; padding-top: 12px; border-top: 1px solid; }
</style>
<section class="u-box u-meals"><ol></ol><p role="status"></p></section>
<script>
const days = ['Tonight', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], meals = [['Roast chicken'], ['Chicken soup', 'Roast chicken'], ['Lentils and rice'], ['Fish fingers'], ['Fried rice', 'Lentils and rice'], ['Chips'], ['Pizza, homemade']], root = document.querySelector('.u-meals'), list = root.querySelector('ol'); let held = null;
const wrong = () => meals.find(([, from], i) => from && meals.findIndex(m => m[0] === from) > i);
const show = text => {
  list.innerHTML = meals.map(([name, from], i) => `<li><button type="button" aria-pressed="${held === i}"><span>${days[i]}</span><b>${name}</b></button></li>`).join(''); const bad = wrong(), rows = [...list.children];
  meals.forEach(([, from], i) => { const back = from ? meals.findIndex(m => m[0] === from) : -1; if (back < 0 || back > i) return; const top = rows[back].offsetTop + rows[back].offsetHeight / 2, tall = rows[i].offsetTop + rows[i].offsetHeight / 2 - top; rows[back].insertAdjacentHTML('beforeend', `<svg aria-hidden="true" viewBox="0 0 20 ${tall}" style="top: ${rows[back].offsetHeight / 2}px; height: ${tall}px"><path d="M18 2H8Q3 2 3 8V${tall - 8}q0 6 5 6h9m-5-5 5 5-5 5"/></svg>`); });
  root.querySelector('p').textContent = bad ? `You can’t have ${bad[0].toLowerCase()} before the ${bad[1].toLowerCase()}. Swap one back.` : text ?? 'Press two days to swap them. The red lines are leftovers.';
};
list.addEventListener('click', event => { const i = [...list.children].indexOf(event.target.closest('li')); if (i < 0) return; if (held === null || held === i) held = held === i ? null : i; else { [meals[held], meals[i]] = [meals[i], meals[held]]; held = null; } show(held === null ? 'Swapped.' : `Swap ${meals[held][0].toLowerCase()} with which night?`); list.children[i].querySelector('button').focus(); }); show();
</script>
```

## Use-by list
What's going off, on the shelf it's on.
> Build the fridge view for an app that stops people throwing food away.
- It's a fridge. Things sit on shelves, and what goes off first is at the front.
- Days left are on the thing itself, and today's are loud.
- One press says you ate it, another says you binned it.
- It suggests a dinner that uses up the two worst.
Avoid: a table of dates, red for everything, a lecture about waste.
Done: the spinach gets eaten.
Also: food waste, expiry dates, pantry, fridge
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
.u-fridge { --w: 32rem; } .u-fridge .in { margin: 12px 0; padding: 0 12px; background: #e9f3fb; border: 4px solid #17191c; border-radius: 14px; } .u-fridge .shelf { display: flex; align-items: end; gap: 10px; min-height: 116px; padding: 10px 4px 0; border-bottom: 5px solid #8ecbf5; } .u-fridge .shelf:last-child { border: 0; padding-bottom: 6px; } .u-fridge .shelf button { flex: 0 1 var(--n); min-width: 0; height: var(--h); padding: 6px 4px; overflow: hidden; font: 700 1rem/1.1 var(--u-font); color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: var(--r, 5px 5px 3px 3px); cursor: pointer; } .u-fridge .shelf button span { display: block; font-weight: 500; } .u-fridge [aria-pressed="true"] { box-shadow: 0 0 0 4px #17191c; } .u-fridge .acts { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-fridge"><h3 role="status"></h3><div class="in"></div><div class="acts"><button type="button" class="u-btn main">Ate it</button><button type="button" class="u-btn">Binned it</button></div></section>
<script>
const food = [['Spinach', 0, 0, 92, 78, '#8fd08a'], ['Milk', 3, 0, 70, 98, '#fff'], ['Eggs', 9, 0, 106, 48, '#f3d9b8'], ['Cream', 1, 1, 88, 66, '#ffe9c9'], ['Cheddar', 14, 1, 104, 54, '#f8b62b'], ['Ham', 2, 1, 80, 48, '#f78fb3'], ['Carrots', 6, 2, 120, 58, '#f7917a'], ['Leeks', 4, 2, 130, 50, '#c8dc4b']], root = document.querySelector('.u-fridge'), inside = root.querySelector('.in'); let on = 'Spinach';
const when = d => d ? d === 1 ? '1 day' : `${d} days` : 'today', show = () => { food.sort((a, b) => a[1] - b[1]); inside.innerHTML = [0, 1, 2].map(s => `<div class="shelf">${food.filter(f => f[2] === s).map(([name, d, , w, h, k]) => `<button type="button" data-name="${name}" aria-pressed="${on === name}" style="--n: ${w}px; --h: ${h}px; --k: ${d ? k : '#f2542d'}">${name}<span>${when(d)}</span></button>`).join('')}</div>`).join(''); const [a, b] = food; root.querySelector('h3').textContent = a ? b ? `Tonight: ${a[0].toLowerCase()} and ${b[0].toLowerCase()}` : `Tonight: ${a[0].toLowerCase()}` : 'Nothing to use up'; };
inside.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { on = b.dataset.name; show(); inside.querySelector(`[data-name="${on}"]`).focus(); } });
root.querySelector('.acts').addEventListener('click', event => { const i = food.findIndex(f => f[0] === on); if (event.target.matches('button') && i >= 0) { food.splice(i, 1); on = food[0]?.[0]; show(); } }); show();
</script>
```

## Drink recipe
Measured in the glass, not in a list.
> Build the drinks page for a bar that hands out its recipes.
- The glass is filled to scale, so you can pour by eye.
- One glass or a jug: the amounts change, the picture doesn't.
- There's a version without alcohol, and it's a real drink.
- What to do is three lines at most.
Avoid: a wooden background, a price, "mixology".
Done: people make it at home and get it right.
Also: cocktail, mocktail, mix ratio
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-pour { --w: 34rem; } .u-pour > div { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: end; } .u-pour svg { max-width: 220px; overflow: visible; } .u-pour h3 { font-size: 2.25rem; margin-bottom: 10px; } .u-pour li { display: flex; align-items: center; gap: 10px; min-height: 34px; } .u-pour li i { width: 14px; height: 14px; background: var(--k); border: 1.5px solid #17191c; border-radius: 3px; } .u-pour li b { margin-left: auto; } .u-pour .how { margin: 12px 0; } .u-pour .set { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; } .u-pour .set label { display: flex; align-items: center; gap: 10px; }
@media (max-width: 30rem) { .u-pour > div { grid-template-columns: 1fr; } .u-pour svg { max-width: 150px; } }
</style>
<section class="u-box u-pour"><div><svg viewBox="0 0 200 270" role="img" aria-label="A tall glass, filled in order"></svg><div><h3>Paloma</h3><ul></ul><p class="how"></p></div></div><div class="set" style="display: flex; margin-top: 16px"><button type="button" class="u-btn" aria-pressed="true">A glass</button><button type="button" class="u-btn">A jug for six</button><label><input type="checkbox" class="u-switch" role="switch">No alcohol</label></div></section>
<script>
const root = document.querySelector('.u-pour'), size = [...root.querySelectorAll('.set button')], dry = root.querySelector('input'); let six = 0;
const show = () => {
  const parts = dry.checked ? [['Lime', 15, '#c8dc4b'], ['Smoked tea, cold', 50, '#b9774a'], ['Pink grapefruit', 120, '#f78fb3']] : [['Lime', 15, '#c8dc4b'], ['Tequila', 50, '#fff4cf'], ['Pink grapefruit', 120, '#f78fb3']]; let y = 254; const glass = 'M44 26H156L146 254H54z';
  root.querySelector('svg').innerHTML = `<clipPath id="tall"><path d="${glass}"/></clipPath><g clip-path="url(#tall)"><path fill="#fff" d="M0 0h200v270H0z"/>${parts.map(([, ml, k]) => { y -= ml; return `<rect y="${y}" width="200" height="${ml + 1}" fill="${k}"/>`; }).join('')}<g fill="#fff" fill-opacity=".6" stroke="#17191c" stroke-width="2"><path d="m70 86 34-8 8 32-34 8zM104 122l32 4-4 33-33-4z"/></g></g><path fill="none" stroke="#17191c" stroke-width="4" stroke-linejoin="round" d="${glass}"/><path stroke="#f2542d" stroke-width="7" d="M44 25h112" stroke-dasharray="3 5"/><circle cx="154" cy="30" r="24" fill="#f78fb3" stroke="#17191c" stroke-width="3"/><path stroke="#17191c" stroke-width="2" d="M154 9v42M133 30h42M139 15l30 30M169 15l-30 30"/>`;
  root.querySelector('ul').innerHTML = parts.toReversed().map(([name, ml, k]) => `<li><i style="--k: ${k}"></i>${name}<b>${ml * (six ? 6 : 1)} ml</b></li>`).join(''); root.querySelector('.how').textContent = `Salt the rim. Fill ${six ? 'the jug' : 'the glass'} with ice. Pour in that order, from the bottom.`; size.forEach((b, i) => { b.ariaPressed = i === six; });
};
size.forEach((b, i) => b.addEventListener('click', () => { six = i; show(); })); dry.addEventListener('change', show); show();
</script>
```

## Stamp card
Nine coffees and the tenth is on us.
> Build the loyalty card for a café with one till.
- It's a card with ten places, and the stamps are a bit wonky, like real ones.
- The free one is a different shape, so you can see where you're heading.
- The person at the till stamps it. You can't do it yourself, and it says so.
- Two cards on one phone is fine.
Avoid: points, tiers, "You're only 3 coffees away!", an email address.
Done: it replaces the soggy card in their wallet.
Also: loyalty card, rewards, coffee card
Stage: half 420
```html
<style>
/*kit*/
/*btn*/
.u-stamp-card { --w: 31rem; padding: 20px; color: #17191c; background: #fffaf0; border: 1px solid #17191c; border-radius: 8px; } .u-stamp-card header { display: flex; justify-content: space-between; align-items: end; gap: 12px; margin-bottom: 14px; } .u-stamp-card h3 { font-size: 1.875rem; } .u-stamp-card ol { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; } .u-stamp-card li { position: relative; display: grid; place-items: center; aspect-ratio: 1; border: 2px dashed #17191c80; border-radius: 50%; font-weight: 650; } .u-stamp-card li:last-child { border: 2px solid #17191c; border-radius: 6px; background: #ffd873; } .u-stamp-card li svg { position: absolute; inset: -6%; width: 112%; rotate: var(--t); } .u-stamp-card li svg.new { animation: stamp .25s; } @keyframes stamp { from { scale: 1.7; opacity: 0; } } .u-stamp-card :is(header span, .u-btn) { flex: none; } .u-stamp-card footer span { text-wrap: balance; } .u-stamp-card footer { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 16px; }
</style>
<article class="u-box u-stamp-card"><header><h3>The Corner Kettle</h3><span></span></header><ol></ol><footer><span role="status"></span><button type="button" class="u-btn">Stamp it</button></footer></article>
<script>
const root = document.querySelector('.u-stamp-card'), turns = [-14, 6, 22, -8, 11, -20, 4, 16, -5, 0]; let got = 6;
const show = fresh => { root.querySelector('ol').innerHTML = turns.map((t, i) => `<li>${i < got ? `<svg class="${fresh && i === got - 1 ? 'new' : ''}" style="--t: ${t}deg" viewBox="0 0 60 60" role="img" aria-label="Stamped"><g fill="none" stroke="#b0300c" stroke-width="3"><circle cx="30" cy="30" r="24"/><path fill="#b0300c" d="M17 24h22v9q0 9-11 9t-11-9z"/><path d="M39 26q8-1 7 5t-9 4M23 19q-3-3 0-6M31 19q-3-3 0-6"/></g></svg>` : i === 9 ? 'Free' : i + 1}</li>`).join(''); root.querySelector('footer span').textContent = got > 9 ? 'This one’s on us.' : 'Show this at the till.'; root.querySelector('header span').textContent = `${got} of 10`; root.querySelector('button').textContent = got > 9 ? 'New card' : 'Stamp it'; };
root.querySelector('button').addEventListener('click', () => { got = got > 9 ? 0 : got + 1; show(true); }); show();
</script>
```

## Baking schedule
Start from when you want to eat it.
> Build the planner for people who make sourdough around a job.
- You say when you want bread. It works backwards.
- What needs your hands is solid, and what needs only time is empty.
- Nothing falls in the middle of the night. If it would, it moves into the fridge.
- Each step has a clock time, not "after 4 hours".
Avoid: a list of durations, a timer for each step, steps at three in the morning.
Done: there's a loaf on Saturday and nobody got up for it.
Also: bread timeline, sourdough, backwards plan, prep schedule
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-bake { --w: 33rem; } .u-bake label { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-bottom: 16px; font-size: 1.5rem; font-weight: 850; letter-spacing: -.04em; } .u-bake select { width: auto; font-size: 1.125rem; letter-spacing: 0; } .u-bake li { display: grid; grid-template-columns: 6.6rem 18px 1fr; gap: 12px; } .u-bake li > b { text-align: right; } .u-bake li i { background: var(--k); border: 2px solid #17191c; border-bottom-width: 0; } .u-bake li:last-child i { border-bottom-width: 2px; border-radius: 0 0 9px 9px; } .u-bake li:first-child i { border-radius: 9px 9px 0 0; } .u-bake li p { min-height: var(--h); padding-bottom: 8px; line-height: 1.25; } .u-bake li p span { display: block; }
</style>
<section class="u-box u-bake"><label>Bread for <select class="u-input"><option value="8">Saturday, 08:00</option><option value="12.5" selected>Saturday, 12:30</option><option value="19">Saturday, 19:00</option></select></label><ol></ol></section>
<script>
const root = document.querySelector('.u-bake'), pick = root.querySelector('select'), steps = [['Mix it', .5, 1, 'Flour, water, salt and the starter'], ['Leave it on the side', 4, 0, 'Fold it once an hour, if you’re about'], ['Shape it', .25, 1, 'Into the basket'], ['Fridge overnight', 0, 0, 'It’ll wait for you'], ['Bake it', .85, 1, 'Lid on for 25 minutes, off for 25'], ['Let it cool', 1.5, 0, 'Hardest part']];
const show = () => {
  const eat = 24 + +pick.value, bake = eat - 2.35, evening = Math.min(21, bake - 9), start = evening - 4.75, at = [start, start + .5, evening - .25, evening, bake, eat - 1.5], say = h => `${h < 24 ? 'Fri' : 'Sat'} ${String(Math.floor(h % 24)).padStart(2, '0')}:${String(Math.round(h % 1 * 12) * 5 % 60).padStart(2, '0')}`;
  root.querySelector('ol').innerHTML = steps.map(([name, long, hands, note], i) => `<li style="--k: ${hands ? '#f2542d' : '#fff'}; --h: ${Math.min(74, 46 + (long || 12) * 3)}px"><b>${say(at[i])}</b><i></i><p><b>${name}</b><span>${note}</span></p></li>`).join('');
};
pick.addEventListener('change', show); show();
</script>
```

## Bring a dish
Fourteen people, and so far they're all bringing pudding.
> Build the sign-up for a street's shared supper.
- It's the table from above, filling up as people say what they'll bring.
- The line at the top says what's missing, so nobody has to count.
- What's needed most is marked, and the rest you can still bring if you want to.
- Say what it is, and it's on the table. Change your mind and take it off again.
Avoid: a spreadsheet, a poll, telling anyone they can't bring trifle.
Done: there's something to eat before the trifle.
Also: potluck, shared meal, sign-up sheet, who's bringing what, party food, buffet
Stage: half 720
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-dish { --w: 33rem; } .u-dish .table { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px 8px; min-height: 224px; margin: 14px 0; padding: 16px 12px; color: #fff; background: #2745bd; border: 3px solid #17191c; border-radius: 12px; outline: 2px solid #fff; outline-offset: -11px; } .u-dish .table li { display: grid; align-content: start; justify-items: center; gap: 4px; line-height: 1.15; text-align: center; } .u-dish .table svg { max-width: 72px; } .u-dish .table b { font-weight: 700; overflow-wrap: break-word; min-width: 0; max-width: 100%; } .u-dish .table button { min-height: 32px; padding: 0 4px; font: inherit; font-weight: 600; color: #fff; text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; } .u-dish .table button:focus-visible { outline-color: #fff; } .u-dish .table li.you { animation: u-dish-land .25s; } .u-dish fieldset { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-bottom: 12px; } .u-dish legend { margin-bottom: 8px; font-size: 1rem; font-weight: 600; letter-spacing: 0; } .u-dish label.kind { position: relative; display: grid; justify-items: center; align-content: start; gap: 4px; padding: 8px 2px 8px; font-weight: 600; text-align: center; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 8px; cursor: pointer; } .u-dish label.kind svg { width: 44px; } .u-dish label.kind small { font-size: .9375rem; line-height: 1.1; font-weight: 600; color: #a8231b; } .u-dish label.kind input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; } .u-dish label.kind:has(:checked) { background: #f8b62b; } .u-dish label.kind:has(:checked) small { color: #17191c; } .u-dish label.kind:has(:focus-visible) { outline: 3px solid var(--u-ink); outline-offset: 2px; } .u-dish form { display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: end; } .u-dish .u-field { width: auto; } @keyframes u-dish-land { from { scale: 1.5; opacity: 0; } } @media (max-width: 460px) { .u-dish .table { grid-template-columns: repeat(3, minmax(0, 1fr)); } .u-dish fieldset { grid-template-columns: repeat(3, 1fr); } .u-dish form { grid-template-columns: 1fr; } }
</style>
<section class="u-box u-dish"><h3 role="status"></h3><ul class="table"></ul><form><fieldset style="grid-column: 1 / -1"><legend>I’ll bring</legend></fieldset><div class="u-field"><label for="u-dish-what">What is it?</label><input class="u-input" id="u-dish-what" autocomplete="off" maxlength="24"></div><button class="u-btn main">Put it on the table</button></form></section>
<script>
const root = document.querySelector('.u-dish'), head = root.querySelector('h3'), table = root.querySelector('.table'), form = root.querySelector('form'), kinds = root.querySelector('fieldset'), what = root.querySelector('#u-dish-what'), plate = '<circle cx="40" cy="40" r="37" fill="#fff" stroke="#17191c" stroke-width="3"/>';
// each kind: how it's said, how many it takes to feed the street, an example, and the picture
const all = { main: ['A main', 'a main', 3, 'Chicken pie', `${plate}<circle cx="40" cy="40" r="28" fill="#e39a58" stroke="#17191c" stroke-width="3"/><path d="M22 26l36 36M17 40l23 23M40 17l23 23M58 26 22 62M63 40 40 63M40 17 17 40" stroke="#a5673b" stroke-width="4"/>`], side: ['A side', 'a side', 2, 'Potato salad', `${plate}<circle cx="40" cy="40" r="28" fill="#c8dc4b" stroke="#17191c" stroke-width="3"/><path d="M24 34q8-12 16 0t16-2M22 48q8-10 16 0t18 0" fill="none" stroke="#16794a" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="28" r="6" fill="#d1391b"/><circle cx="30" cy="54" r="6" fill="#d1391b"/><circle cx="52" cy="54" r="5" fill="#d1391b"/>`], bread: ['Bread', 'bread', 1, 'Soda bread', '<rect x="5" y="14" width="70" height="52" rx="8" fill="#a5673b" stroke="#17191c" stroke-width="3"/><rect x="14" y="24" width="52" height="32" rx="15" fill="#f0c27a" stroke="#17191c" stroke-width="3"/><path d="m28 30-5 14M41 30l-5 18M54 31l-5 16" stroke="#a5673b" stroke-width="4" stroke-linecap="round"/>'], pudding: ['A pudding', 'a pudding', 2, 'Lemon tart', '<path d="M73 40A9 9 0 0 1 69 56A9 9 0 0 1 56 69A9 9 0 0 1 40 73A9 9 0 0 1 24 69A9 9 0 0 1 11 56A9 9 0 0 1 7 40A9 9 0 0 1 11 24A9 9 0 0 1 23 11A9 9 0 0 1 40 7A9 9 0 0 1 56 11A9 9 0 0 1 69 23A9 9 0 0 1 73 40z" fill="#a5673b" stroke="#17191c" stroke-width="3"/><circle cx="40" cy="40" r="28" fill="#f78fb3"/><circle cx="59" cy="40" r="5.5" fill="#fff"/><circle cx="50" cy="56" r="5.5" fill="#fff"/><circle cx="31" cy="56" r="5.5" fill="#fff"/><circle cx="21" cy="40" r="5.5" fill="#fff"/><circle cx="30" cy="24" r="5.5" fill="#fff"/><circle cx="50" cy="24" r="5.5" fill="#fff"/><path d="M42 33q2-9 10-11" fill="none" stroke="#17191c" stroke-width="2.5" stroke-linecap="round"/><circle cx="40" cy="40" r="8" fill="#b0300c" stroke="#17191c" stroke-width="2.5"/>'], drink: ['Drinks', 'anything to drink', 2, 'Elderflower fizz', '<path d="M22 4h12v16q9 7 9 18v34q0 4-4 4H17q-4 0-4-4V38q0-11 9-18z" fill="#16794a" stroke="#17191c" stroke-width="3" stroke-linejoin="round"/><path d="M13 42h30v20H13z" fill="#fffaf0"/><path d="M20 52h16" stroke="#17191c" stroke-width="3"/><path d="M49 44h23l-3 28q0 4-4 4h-9q-4 0-4-4z" fill="#fff" stroke="#17191c" stroke-width="3" stroke-linejoin="round"/><path d="M52 54h17l-2 17q0 2-2 2h-9q-2 0-2-2z" fill="#f8b62b"/>'] };
const pic = k => `<svg viewBox="0 0 80 80" aria-hidden="true">${all[k][4]}</svg>`; let list = [['pudding', 'Carrot cake', 'Priya'], ['pudding', 'Trifle', 'Tom'], ['pudding', 'Apple crumble', 'Ines'], ['side', 'Green salad', 'Callum'], ['bread', 'Soda bread', 'Maud']];
kinds.insertAdjacentHTML('beforeend', Object.entries(all).map(([k, [n]], i) => `<label class="kind"><input type="radio" name="u-dish-kind" value="${k}"${i ? '' : ' checked'}>${pic(k)}<span>${n}</span><small></small></label>`).join(''));
const many = k => list.filter(d => d[0] === k).length, say = n => ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][n] ?? n;
const show = () => { const short = Object.keys(all).map(k => [k, all[k][2] - many(k)]).filter(s => s[1] > 0).sort((a, b) => (many(a[0]) ? 1 : 0) - (many(b[0]) ? 1 : 0) || b[1] - a[1]), [first] = short, p = many('pudding'), most = `${say(p)} pudding${p === 1 ? '' : 's'}`; head.textContent = !first ? 'That’s supper for fourteen' : many(first[0]) ? `Nearly there. Could do with another ${{ main: 'main', side: 'side', pudding: 'pudding', drink: 'bottle or two' }[first[0]]}` : `${most}, and nobody’s bringing ${all[first[0]][1]}`;
  table.innerHTML = list.map(([k, n, who], i) => `<li class="${who === 'You' && i === list.length - 1 ? 'you' : ''}">${pic(k)}<b></b>${who === 'You' ? `<button type="button" data-i="${i}">Take it off</button>` : `<span>${who}</span>`}</li>`).join(''); list.forEach((d, i) => { table.children[i].querySelector('b').textContent = d[1]; }); for (const l of kinds.querySelectorAll('label')) l.lastChild.textContent = first?.[0] === l.firstChild.value ? 'Needed' : ''; const k = kinds.querySelector(':checked').value; what.placeholder = all[k][3]; const full = list.length > 9, add = form.querySelector('.u-btn'); add.disabled = full; add.textContent = full ? 'The table’s full' : 'Put it on the table'; };
kinds.addEventListener('change', show); form.addEventListener('submit', event => { event.preventDefault(); if (list.length > 9) return; const k = kinds.querySelector(':checked').value; list.push([k, what.value.trim() || all[k][3], 'You']); what.value = ''; show(); }); table.addEventListener('click', event => { const { i } = event.target.dataset; if (i) { list.splice(i, 1); show(); what.focus({ preventScroll: true }); } }); show();
</script>
```
