---
title: Back office
order: 49
group: At work
intro: What the people behind the counter look at all day. Stock, orders, imports and the till.
ink: sky
cover: till 640
---

## Till
Big buttons, a running total, and the change worked out.
> Build the till for a tea stall at a village fete, on a tablet with a wet screen.
- Eight things, each its own colour and picture, so you don't have to read.
- Pressing adds one. Pressing the line on the list takes one off.
- Pick the note they've given you and it says what to give back.
- The change is the biggest thing on the screen at that moment.
Avoid: a search box, a barcode, four taps to sell a tea.
Done: a queue of thirty, and Marnie's not flustered.
Also: point of sale, POS, checkout, cash register, change
Stage: wide 600
```html
<style>
/*kit*/
/*btn*/
.u-till { --w: 47rem; display: grid; grid-template-columns: 1.35fr 1fr; gap: 16px; } .u-till .keys { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: 8px; } .u-till .keys button { min-height: 98px; padding: 8px 2px; font: 750 1.0625rem/1.1 var(--u-font); letter-spacing: -.025em; color: var(--on, #17191c); background: var(--k); border: 2px solid #17191c; border-radius: 13px; box-shadow: inset 0 -5px #17191c26; cursor: pointer; } .u-till .keys button:active { box-shadow: none; padding-top: 13px; } .u-till .keys svg { width: 52px; margin: 0 auto 5px; } .u-till .keys span { display: block; font-weight: 500; } .u-till .roll { display: flex; flex-direction: column; height: 412px; padding: 14px 16px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 13px; } .u-till .roll ul { flex: 1; overflow: auto; } .u-till .roll li button { display: flex; justify-content: space-between; width: 100%; min-height: 40px; padding: 0; font: 600 1.0625rem/1.2 var(--u-font); color: inherit; background: none; border: 0; border-bottom: 1px solid #17191c; cursor: pointer; } .u-till .sum { display: flex; justify-content: space-between; align-items: baseline; padding: 8px 0 10px; font-weight: 700; } .u-till .sum b { font-size: 3.25rem; line-height: 1; font-weight: 850; letter-spacing: -.06em; } .u-till .cash { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; } .u-till :is(.keys, .roll) button:focus-visible { outline: 3px solid #0d588e; outline-offset: 2px; }
@media (max-width: 40rem) { .u-till { grid-template-columns: 1fr; } .u-till .keys { gap: 5px; } .u-till .keys button { font-size: .9375rem; } .u-till .keys svg { width: 38px; } .u-till .roll { height: 296px; } }
</style>
<section class="u-box u-till"><div class="keys"></div><div class="roll"><ul></ul><p class="sum" role="status"><span></span><b></b></p><div class="cash"></div></div></section>
<script>
const cup = '<path d="M39 22h6q8 0 8 8t-8 8h-7"/>', goods = [['Tea', 1.2, '#f2542d', `<path fill="#fff" d="M12 16h28v22q0 9-9 9H21q-9 0-9-9z"/>${cup}<path d="M20 3v7M29 3v7"/>`], ['Coffee', 1.8, '#7b1832', `<path fill="#f3d894" d="M14 14h24l-3 34H17z"/><path fill="#fff" d="M11 8h30v7H11z"/>`, '#fff'], ['Squash', .6, '#f8b62b', '<path fill="#fff" d="M16 14h24l-3 34H19z"/><path fill="#f08a1d" d="M17 26h22l-2 22H19z"/><path d="M30 24 36 3h7"/>'], ['Water', .8, '#8ecbf5', '<path fill="#fff" d="M20 13h16v5q5 3 5 10v20H15V28q0-7 5-10z"/><path fill="#2f55e0" d="M20 5h16v8H20zM15 30h26v10H15z"/>'], ['Scone', 2, '#f78fb3', '<path fill="#e0ac64" d="M9 33q0-19 19-19t19 19z"/><path fill="#fff" d="M7 33h42v7H7z"/><path fill="#d8301f" d="M7 40h42q0 4-5 4H12q-5 0-5-4z"/>'], ['Cake', 2.5, '#c8dc4b', '<path fill="#f3d894" d="M6 24 44 10l6 14v24H6z"/><path fill="#d8301f" d="M6 33h44v5H6z"/><path fill="#fff" d="M6 24 44 10l6 14z"/>'], ['Hot dog', 3, '#16794a', '<rect x="6" y="20" width="44" height="22" rx="11" fill="#e0ac64"/><rect x="2" y="14" width="52" height="14" rx="7" fill="#b0300c"/><path stroke="#f8b62b" d="M10 21q5-5 9 0t9 0 9 0 9 0"/>', '#fff'], ['Ice lolly', 1.5, '#fff', '<path fill="#f8d47a" d="M25 38h7v14h-7z"/><path fill="#f2542d" d="M15 18q0-14 13-14t13 14v20H15z"/><path fill="#8ecbf5" d="M15 26h26v12H15z"/>']], sold = new Map([[0, 2], [4, 1]]), root = document.querySelector('.u-till'), [keys, list, sum, word, cash] = ['.keys', 'ul', '.sum b', '.sum span', '.cash'].map(s => root.querySelector(s)), gbp = n => `£${n.toFixed(2)}`; let paid = 0;
keys.innerHTML = goods.map(([n, p, k, art, on], i) => `<button type="button" data-i="${i}" style="--k: ${k};${on ? `--on: ${on}` : ''}"><svg viewBox="0 0 56 54" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${art}</svg>${n}<span>${gbp(p)}</span></button>`).join('');
const show = () => { const total = [...sold].reduce((a, [i, n]) => a + goods[i][1] * n, 0), notes = [5, 10, 20].filter(n => n >= total); list.innerHTML = [...sold].map(([i, n]) => `<li><button type="button" data-less="${i}" aria-label="Take off one ${goods[i][0]}"><span>${n > 1 ? `${n} × ` : ''}${goods[i][0]}</span><span>${gbp(goods[i][1] * n)}</span></button></li>`).join(''); word.textContent = paid ? 'Give them' : 'That’s'; sum.textContent = gbp(paid ? paid - total : total); cash.innerHTML = paid ? '<button type="button" class="u-btn main" data-next style="grid-column: 1 / -1">Next, please</button>' : `<button type="button" class="u-btn" style="--pad: 2px" data-paid="${total}" ${total ? '' : 'disabled'}>Card</button>${notes.map(n => `<button type="button" class="u-btn" style="--pad: 2px" data-paid="${n}" ${total ? '' : 'disabled'}>£${n}</button>`).join('')}`; };
root.addEventListener('click', event => { const { i, less, paid: note } = event.target.closest('button')?.dataset ?? {}; if (i) { if (paid) { sold.clear(); paid = 0; } sold.set(+i, (sold.get(+i) ?? 0) + 1); } else if (less && !paid) { const n = sold.get(+less) - 1; if (n) sold.set(+less, n); else sold.delete(+less); } else if (note) paid = +note; else if ('next' in (event.target.dataset ?? {})) { sold.clear(); paid = 0; } show(); }); show();
</script>
```

## Orders to pack
One order, one box, tick things in.
> Build the packing bench screen for a homeware shop that sends 40 boxes a day.
- One order at a time, the oldest first. The rest is just a number.
- Press a thing when it's in the box, and it's in the box.
- What's breakable says so, because that's what gets forgotten.
- The label only prints when everything's in.
Avoid: a table of 40 rows, order numbers bigger than names, "Fulfilment status".
Done: nobody gets two mugs and no jam.
Also: fulfilment, picking and packing, dispatch, warehouse, shipping
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-pack { --w: 29rem; } .u-pack h3 { font-size: 1.875rem; } .u-pack .crate { position: relative; height: 212px; margin: 14px 0; } .u-pack .crate .in { position: absolute; left: 14%; right: 14%; bottom: 62px; display: flex; justify-content: center; align-items: flex-end; gap: 6px; height: 140px; } .u-pack .crate span { width: 31%; border: 2px solid #17191c; border-radius: 10px; overflow: hidden; animation: u-pack .3s cubic-bezier(.3, 0, .7, 1); } .u-pack .crate span svg { position: static; height: auto; } @keyframes u-pack { from { transform: translateY(-70px); opacity: 0; } } .u-pack .crate svg { position: absolute; inset: 0; height: 100%; } .u-pack li button { display: grid; grid-template-columns: 32px 1fr auto; align-items: center; gap: 12px; width: 100%; min-height: 52px; padding: 0; font: 650 1.0625rem/1.2 var(--u-font); text-align: left; color: inherit; background: none; border: 0; border-top: 1px solid #17191c; cursor: pointer; } .u-pack li button i { display: grid; place-items: center; width: 30px; height: 30px; background: #fff; border: 2px solid #17191c; border-radius: 7px; } .u-pack li [aria-pressed="true"] i { background: #16794a; } .u-pack li button i::before { content: ""; width: 14px; height: 7px; margin-top: -4px; border: solid #fff; border-width: 0 0 3px 3px; rotate: -45deg; } .u-pack li em { color: #17191c; padding: 2px 8px; font-style: normal; background: #f8b62b; border: 2px solid #17191c; border-radius: 6px; } .u-pack li button:focus-visible { outline: 3px solid #0d588e; } .u-pack footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-top: 14px; border-top: 1px solid #17191c; } @media (prefers-reduced-motion: reduce) { .u-pack .crate span { animation: none; } }
</style>
<section class="u-box u-pack"><h3></h3><p></p><div class="crate"><svg viewBox="0 0 440 212" preserveAspectRatio="none" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#8a6238" d="M60 104h320v40H60z"/></svg><div class="in"></div><svg viewBox="0 0 440 212" preserveAspectRatio="none" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#d9b382" d="M60 122h320v86H60z"/><path fill="#c79a63" d="M60 122 14 150l22 18 24-14zM380 122l46 28-22 18-24-14z"/><path fill="#fffaf0" d="M196 122h48v30h-48z"/></svg></div><ul></ul><footer><button type="button" class="u-btn main">Print the label</button><span role="status"></span></footer></section>
<script>
/*goods-js*/
const orders = [['Ruth in Dent', 'Ordered on Monday. It’s a present.', [['Two-tone mug', 'mug', true], ['Damson jam', 'jam', true], ['Fisherman’s jumper', 'jumper', false]]], ['Joss in Leeds', 'Ordered yesterday.', [['Candles, box of six', 'candles', false], ['Watering can', 'can', false]]]], root = document.querySelector('.u-pack'), list = root.querySelector('ul'), box = root.querySelector('.in'), print = root.querySelector('.main'), say = root.querySelector('footer span'); let at = 0, packed = new Set([0]);
const row = () => { const [who, when, things] = orders[at]; root.querySelector('h3').textContent = `For ${who}`; root.querySelector('p').textContent = when; list.innerHTML = things.map(([name, , fragile], i) => `<li><button type="button" data-i="${i}"><i></i>${name}${fragile ? '<em>Breaks</em>' : ''}</button></li>`).join(''); box.innerHTML = ''; show(); }, show = () => { const things = orders[at][2], left = things.length - packed.size; [...list.querySelectorAll('button')].forEach((b, i) => { b.ariaPressed = packed.has(i); const pic = box.querySelector(`[data-p="${i}"]`); if (packed.has(i) && !pic) box.insertAdjacentHTML('beforeend', `<span data-p="${i}">${goods(things[i][1])}</span>`); if (!packed.has(i)) pic?.remove(); }); print.disabled = left > 0; say.textContent = left ? `${left} more to go in` : 'Tape it up'; };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { const i = +b.dataset.i; if (!packed.delete(i)) packed.add(i); show(); } }); print.addEventListener('click', () => { at = (at + 1) % orders.length; packed = new Set(); row(); say.textContent = 'Printed. This one’s next'; }); row();
</script>
```

## Stock count
What's really on the shelf, not what the computer thinks.
> Build the counting screen for a farm shop, used one-handed in a cold store.
- It tells you what it thinks there is, so you know if you're miles off.
- Plus six for a tray, plus one for a jar. You don't type.
- If it's short, it asks where they went. "No idea" is an answer.
- Next one's always in the same place, under your thumb.
Avoid: a barcode or nothing, a small box with a flashing cursor, "Variance reason code".
Done: 200 lines before the soup's ready.
Also: stocktake, inventory count, cycle count, shrinkage
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-stock-count .top { display: grid; grid-template-columns: 96px 1fr; gap: 14px; align-items: center; } .u-stock-count .top svg { border: 2px solid #17191c; border-radius: 12px; } .u-stock-count .n { display: block; margin: 14px 0 10px; font-size: 7rem; line-height: .8; font-weight: 850; letter-spacing: -.07em; text-align: center; } .u-stock-count .keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; } .u-stock-count .keys button { height: 64px; padding: 0; font: 800 1.375rem/1 var(--u-font); letter-spacing: -.03em; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 11px; cursor: pointer; } .u-stock-count .keys button:active { background: #f8b62b; } .u-stock-count .keys button:focus-visible { outline: 3px solid #0d588e; outline-offset: 2px; } .u-stock-count .say { min-height: 5.9rem; padding: 14px 0 0; font-weight: 700; } .u-stock-count .say div { display: flex; gap: 6px; margin-top: 8px; } .u-stock-count .main { width: 100%; }
</style>
<section class="u-box u-stock-count"><div class="top"><span class="pic"></span><div><h3></h3><p></p></div></div><b class="n" role="status"></b><div class="keys"></div><div class="say"></div><button type="button" class="u-btn main">Next shelf</button></section>
<script>
/*goods-js*/
const shelf = [['Damson jam', 'jam', 24, 22], ['Candles', 'candles', 12, 12], ['Two-tone mugs', 'mug', 9, 0]], why = ['Broken', 'Eaten', 'No idea'], root = document.querySelector('.u-stock-count'), keys = root.querySelector('.keys'), say = root.querySelector('.say'); let at = 0, reason = '';
keys.innerHTML = [-1, 1, 6, 12].map(n => `<button type="button" data-n="${n}" aria-label="${n < 0 ? 'Take one off' : `Add ${n}`}">${n < 0 ? '−' : '+'}${Math.abs(n)}</button>`).join(''); const show = () => { const [name, art, think, n] = shelf[at], by = n - think; root.querySelector('.pic').innerHTML = goods(art); root.querySelector('h3').textContent = name; root.querySelector('.top p').textContent = `We think there are ${think}`; root.querySelector('.n').textContent = n; say.innerHTML = !by ? 'Spot on.' : !n ? 'Start counting.' : by > 0 ? `${by} more than we thought. Nice.` : `${-by} short. Where did ${by === -1 ? 'it' : 'they'} go?<div>${why.map(w => `<button type="button" class="u-btn" style="--pad: 11px" aria-pressed="${w === reason}">${w}</button>`).join('')}</div>`; }; keys.addEventListener('click', event => { const { n } = event.target.dataset; if (n) { shelf[at][3] = Math.max(0, shelf[at][3] + +n); show(); } }); say.addEventListener('click', event => { if (event.target.matches('button')) { reason = event.target.textContent; show(); } }); root.querySelector('.main').addEventListener('click', () => { at = (at + 1) % shelf.length; reason = ''; show(); }); show();
</script>
```

## Variant table
Every size and colour, and how many are left.
> Build the stock page for one jumper in a small knitwear shop.
- Colours go down, sizes go across, and you type straight into it.
- A nought's crossed through. Three or fewer changes colour.
- Arrow keys move about. You can paste a block from a spreadsheet.
- The heading says what's run out, by its name.
Avoid: 12 separate product pages, "SKU-0041-RST-M", a Save button at the bottom.
Done: more rust in medium, before the weekend.
Also: variants, sizes and colours, matrix, stock grid, SKU
Stage: half 560
```html
<style>
/*kit*/
.u-sizes { --w: 30rem; } .u-sizes .top { display: flex; align-items: center; justify-content: space-between; gap: 12px; } .u-sizes h3 { font-size: 1.875rem; } .u-sizes .top svg { flex: none; width: 96px; border: 2px solid #17191c; border-radius: 14px; } .u-sizes table { width: 100%; margin: 10px 0 12px; border-collapse: separate; border-spacing: 5px; } .u-sizes th { font-weight: 700; } .u-sizes tbody th { width: 5.6rem; text-align: left; } .u-sizes tbody th i { display: inline-block; width: 18px; height: 18px; margin-right: 8px; vertical-align: -3px; background: var(--k); border: 2px solid #17191c; border-radius: 5px; } .u-sizes td { position: relative; padding: 0; } .u-sizes input { width: 100%; height: 62px; padding: 0; font: 800 1.5rem/1 var(--u-font); letter-spacing: -.03em; text-align: center; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 9px; } .u-sizes .low input { background: #f8b62b; } .u-sizes .out input { background: #cfd4da; } .u-sizes .out::after { content: ""; position: absolute; left: 12%; right: 12%; top: 50%; border-top: 3px solid #17191c; rotate: -32deg; pointer-events: none; } .u-sizes input:focus-visible { outline: 3px solid #0d588e; outline-offset: 1px; }
</style>
<section class="u-box u-sizes"><div class="top"><h3 role="status"></h3></div><table><thead><tr><td></td></tr></thead><tbody></tbody></table><p></p></section>
<script>
/*goods-js*/
const sizes = ['S', 'M', 'L', 'XL'], stock = { Rust: ['#d8501f', [6, 0, 3, 8]], Navy: ['#22397a', [11, 14, 9, 2]], Moss: ['#5d7a3a', [4, 7, 12, 5]] }, words = { S: 'small', M: 'medium', L: 'large', XL: 'extra large' }, root = document.querySelector('.u-sizes'), body = root.querySelector('tbody'), names = Object.keys(stock); root.querySelector('.top').insertAdjacentHTML('beforeend', goods('jumper'));
root.querySelector('thead tr').innerHTML += sizes.map(s => `<th scope="col">${s}</th>`).join(''); body.innerHTML = names.map(n => `<tr><th scope="row"><i style="--k: ${stock[n][0]}"></i>${n}</th>${sizes.map((s, x) => `<td><input inputmode="numeric" maxlength="3" value="${stock[n][1][x]}" aria-label="${n}, ${words[s]}"></td>`).join('')}</tr>`).join(''); const cells = [...body.querySelectorAll('input')];
const show = () => { const gone = [], all = cells.map((c, i) => { const n = +c.value || 0; c.parentNode.className = !n ? 'out' : n < 4 ? 'low' : ''; if (!n) gone.push(`${names[i / 4 | 0]} in ${words[sizes[i % 4]]}`); return n; }); root.querySelector('h3').textContent = !gone.length ? 'There’s some of everything' : gone.length === 1 ? `${gone[0]}’s run out` : `${gone[0]}’s run out, and ${gone.length - 1} more`; root.querySelector('p').textContent = `${all.reduce((a, b) => a + b, 0)} jumpers altogether. Yellow’s three or fewer.`; };
body.addEventListener('input', event => { event.target.value = event.target.value.replace(/\D/g, ''); show(); }); body.addEventListener('focusin', event => event.target.select()); body.addEventListener('keydown', event => { const by = { ArrowUp: -4, ArrowDown: 4, ArrowLeft: -1, ArrowRight: 1, Enter: 4 }[event.key]; if (by) { event.preventDefault(); cells[cells.indexOf(event.target) + by]?.focus(); } }); body.addEventListener('paste', event => { const text = event.clipboardData.getData('text'), from = cells.indexOf(event.target); if (!/[\t\n]/.test(text)) return; event.preventDefault(); text.trim().split(/\r?\n/).forEach((line, y) => line.split('\t').forEach((v, x) => { if (from % 4 + x < 4 && cells[from + y * 4 + x]) cells[from + y * 4 + x].value = v.replace(/\D/g, ''); })); show(); }); show();
</script>
```

## Discount builder
See the receipt before you promise it.
> Build the offers page for a shop that sells jam at markets.
- Three kinds of offer, in the words you'd chalk on a board.
- The receipt shows what somebody buying three would pay.
- Under it, what you'd still make. If you'd lose money, it says so.
- The sign for the stall writes itself.
Avoid: "Discount type: percentage", a code with eight letters, finding out in March.
Done: "3 for 2" stays, and "half price" doesn't.
Also: promotion, offer, coupon, voucher, sale, margin
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-offer { --w: 30rem; } .u-offer .two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: stretch; margin-bottom: 14px; } .u-offer .sign { word-spacing: .12em; display: grid; place-content: center; padding: 12px; font-size: 2.75rem; line-height: .92; font-weight: 850; letter-spacing: -.055em; text-align: center; text-wrap: balance; color: #fffaf0; background: #26302b; border: 9px solid #b88a5b; border-radius: 6px; outline: 2px solid #17191c; } .u-offer .bill { padding: 14px 14px 18px; color: #17191c; background: #fffaf0; filter: drop-shadow(0 0 .8px #17191c) drop-shadow(0 0 .8px #17191c); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 9px), 92% 100%, 84% calc(100% - 9px), 76% 100%, 68% calc(100% - 9px), 60% 100%, 52% calc(100% - 9px), 44% 100%, 36% calc(100% - 9px), 28% 100%, 20% calc(100% - 9px), 12% 100%, 4% calc(100% - 9px), 0 100%); } .u-offer .bill p { display: flex; justify-content: space-between; gap: 8px; line-height: 1.6; } .u-offer .bill p:nth-child(2) { color: #b0300c; font-weight: 650; } .u-offer .bill .pay { margin-top: 6px; padding-top: 8px; border-top: 2px solid #17191c; font-size: 1.375rem; font-weight: 850; letter-spacing: -.03em; } .u-offer .kinds { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-offer label { display: grid; grid-template-columns: 8.5rem 1fr; align-items: center; margin-top: 10px; font-weight: 650; } .u-offer h3 { min-height: 2.2em; margin-top: 12px; }
@media (max-width: 30rem) { .u-offer .two { gap: 10px; } .u-offer .sign { font-size: 2.125rem; padding: 6px; border-width: 7px; } }
</style>
<section class="u-box u-offer"><div class="two"><div class="sign"></div><div class="bill"></div></div><div class="kinds" role="group" aria-label="What kind of offer?"><button type="button" class="u-btn" style="--pad: 4px" data-k="many">3 for 2</button><button type="button" class="u-btn" style="--pad: 4px" data-k="part">Some off</button><button type="button" class="u-btn" style="--pad: 4px" data-k="each">Bundle</button></div><label><span class="what"></span><span class="u-range"><input type="range"></span></label><h3 role="status"></h3></section>
<script>
const price = 4.5, cost = 2.1, kinds = { many: [2, 5, 1, 3, v => `${v} for ${v - 1}`, v => price * Math.floor(3 / v), v => `Buy ${v}, pay for ${v - 1}`], part: [5, 70, 5, 20, v => `${v}% off`, v => price * 3 * v / 100, v => `${v}% off`], each: [5, 13, .5, 10, v => `3 for £${v % 1 ? v.toFixed(2) : v}`, v => price * 3 - v, v => `Three for £${v.toFixed(2)}`] }, root = document.querySelector('.u-offer'), range = root.querySelector('input'), gbp = n => `${n < 0 ? '−' : ''}£${Math.abs(n).toFixed(2)}`; let kind = 'many';
const pick = k => { kind = k; const [min, max, step, value] = kinds[k]; Object.assign(range, { min, max, step }); range.value = value; show(); }, show = () => { const [min, max, , , sign, off, words] = kinds[kind], v = +range.value, save = off(v), pay = price * 3 - save, make = pay - cost * 3; range.parentNode.style.setProperty('--at', (v - min) / (max - min)); root.querySelector('.sign').textContent = sign(v); root.querySelector('.what').textContent = words(v); root.querySelector('.bill').innerHTML = `<p><span>3 jam</span><span>${gbp(price * 3)}</span></p><p><span>Off</span><span>${gbp(-save)}</span></p><p class="pay"><span>Pay</span><span>${gbp(pay)}</span></p>`; root.querySelector('h3').textContent = make < 0 ? `You’d lose ${gbp(-make)} on every three` : make < 1.5 ? `You’d make ${gbp(make)}. That’s hardly worth the petrol` : `You’d still make ${gbp(make)}`; for (const b of root.querySelectorAll('[data-k]')) b.ariaPressed = b.dataset.k === kind; }; range.addEventListener('input', show); root.addEventListener('click', event => { if (event.target.dataset.k) pick(event.target.dataset.k); }); pick('many');
</script>
```

## Customer summary
Who's just rung up, in five seconds.
> Build the page that opens when a regular rings a village bakery.
- The first line's what you'd want to be told: "She hasn't been in for five weeks".
- A year of visits as marks on a line, so you see the gap.
- What she usually has, and the one thing you mustn't forget.
- Pressing a mark says what she bought that day.
Avoid: a lifetime value, "Segment: Loyal", a form with 30 boxes and 26 empty.
Done: "Hello Ruth, how's the knee?"
Also: customer profile, CRM, contact record, account overview, history
Stage: half 600
```html
<style>
/*kit*/
.u-regular { --w: 31rem; } .u-regular header { display: grid; grid-template-columns: 92px 1fr; gap: 16px; align-items: center; } .u-regular header img { width: 92px; border: 2px solid #17191c; border-radius: 16px; } .u-regular h3 { font-size: 1.75rem; } .u-regular .year { position: relative; height: 84px; margin: 20px 0 0; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-regular .year button { position: absolute; top: 0; left: calc(2% + var(--x) * 96%); width: 24px; height: 100%; margin-left: -12px; padding: 0; background: none; border: 0; cursor: pointer; } .u-regular .year button::before { content: ""; position: absolute; left: 9px; bottom: 0; width: 6px; height: calc(var(--big) * 62px); background: #17191c; border-radius: 3px 3px 0 0; } .u-regular .year [aria-pressed="true"]::before { left: 6px; width: 12px; background: #f2542d; border: 2px solid #17191c; border-bottom: 0; } .u-regular .year button:focus-visible { outline: 3px solid #0d588e; outline-offset: -4px; border-radius: 8px; } .u-regular .months { display: flex; justify-content: space-between; margin: 3px 2px 0; } .u-regular .day { min-height: 1.4em; margin: 6px 0 14px; font-weight: 700; } .u-regular dl { border-bottom: 1px solid #17191c; } .u-regular dl div { display: grid; grid-template-columns: 7.5rem 1fr; gap: 10px; padding: 10px 0; border-top: 1px solid #17191c; line-height: 1.3; } .u-regular dd { font-weight: 700; } .u-regular .mind { margin: 0 -10px; padding: 10px; color: #17191c; background: #f8b62b; border: 2px solid #17191c; border-radius: 9px; }
</style>
<section class="u-box u-regular"><header><img alt=""><div><p>Ruth Achebe, 07700 900 341</p><h3>She hasn’t been in for five weeks</h3></div></header><div class="year" role="group" aria-label="Visits this year"></div><p class="months" aria-hidden="true"><span>January</span><span>June</span><span>Now</span></p><p class="day" role="status"></p><dl><div><dt>She has</dt><dd>A seeded loaf, sliced, and one bun</dd></div><div><dt>Last time</dt><dd>She was having her knee done</dd></div><div class="mind"><dt>Don’t forget</dt><dd>No nuts. Not even near it</dd></div></dl></section>
<script>
/*face-js*/
const root = document.querySelector('.u-regular'), box = root.querySelector('.year'), had = [['a loaf and a bun', 6.2], ['a loaf', 4.4], ['two loaves', 8.8], ['a loaf and four buns', 11.6], ['a birthday cake', 28]], visits = [.02, .07, .12, .2, .24, .29, .36, .41, .47, .52, .56, .63, .69, .74, .79, .86].map((x, i) => [x, had[i === 9 ? 4 : i * 7 % 4]]); root.querySelector('img').src = face(1);
box.innerHTML = visits.map(([x, [, p]], i) => `<button type="button" data-i="${i}" style="--x: ${x}; --big: ${Math.min(1, .3 + p / 34)}"></button>`).join(''); const show = at => { [...box.children].forEach((b, i) => { b.ariaPressed = i === at; const [x, [what, p]] = visits[i], when = new Date(2026, 0, 1 + x * 357).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }); b.ariaLabel = `${when}: ${what}`; if (i === at) root.querySelector('.day').textContent = `${when}: ${what}, £${p.toFixed(2)}`; }); }; box.addEventListener('click', event => { const b = event.target.closest('button'); if (b) show(+b.dataset.i); }); show(9);
</script>
```

## Delivery round
The order to go in, and when you'll be back.
> Build the round for one van that takes veg boxes round a small town.
- Stops are numbered on the map in the order you'll do them, and joined along the roads.
- "Nobody in" skips one, and it goes back on the end.
- The heading's when you'll be home, and it moves as you go.
- The next door's instructions are the only words you see.
Avoid: a list of 40 postcodes, a voice, turning the map into a game.
Done: back by twenty past three, and the dog's still asleep.
Also: route planner, stops, driver, dispatch, multi-drop
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*map*/
.u-drops { --w: 28rem; } .u-drops h3 { margin-bottom: 12px; font-size: 2.125rem; } .u-drops .now { display: grid; grid-template-columns: 50px 1fr; gap: 12px; align-items: center; min-height: 76px; margin: 12px 0; } .u-drops .now b.n { display: grid; place-items: center; width: 50px; height: 50px; font-size: 1.5rem; font-weight: 850; color: #17191c; background: #f8b62b; border: 2px solid #17191c; border-radius: 50%; } .u-drops .now p { line-height: 1.3; } .u-drops footer { display: flex; gap: 8px; }
</style>
<section class="u-box u-drops"><h3></h3><svg class="u-map" viewBox="0 0 400 300" role="img" aria-label="The round on a map"></svg><div class="now" role="status"></div><footer><button type="button" class="u-btn main">Dropped it off</button><button type="button" class="u-btn">Nobody in</button></footer></section>
<script>
/*town-js*/
const places = [['14 Mill Road', 'In the porch. Mind the step.', 64, 60, 'H64V60'], ['The Old Forge', 'Round the back. The dog’s all talk.', 168, 150, 'V150'], ['Marnie’s', 'Ring twice, she’ll be upstairs.', 232, 96, 'H232'], ['3 Ford Lane', 'Leave it with number 5.', 300, 210, 'H232L270 130H300V210'], ['The school', 'Before three, or you’ll meet the parents.', 352, 130, 'H232L270 130H352']], home = [64, 268, 'H64V268'], root = document.querySelector('.u-drops'), map = root.querySelector('.u-map'); let left = [0, 1, 2, 3, 4], done = [], missed = new Set();
const show = () => { const stops = left.map(i => places[i]), here = done.length ? places[done.at(-1)] : home, line = [here, ...stops, home].map(p => `M168 96${p.at(-1)}`).join(''), back = new Date(2026, 11, 24, 14, 6 + left.length * 14 + done.length * 13 + missed.size * 4); root.querySelector('h3').textContent = left.length ? `Home by ${back.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' }).replace(/^(\d+)/, h => h % 12 || 12)}` : 'That’s the lot. Go home'; map.innerHTML = `${town}<path fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round" d="${line}"/><path fill="none" stroke="#2f55e0" stroke-width="6" stroke-linejoin="round" d="${line}"/><path fill="#7b1832" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" d="M${home[0] - 15} ${home[1] + 14}v-17l15-13 15 13v17z"/>${places.map(([, , x, y], i) => { const n = left.indexOf(i); return `<circle cx="${x}" cy="${y}" r="16" fill="${n < 0 ? '#16794a' : n ? '#fff' : '#f8b62b'}" stroke="#17191c" stroke-width="2.5"/>${n < 0 ? `<path fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" d="M${x - 7} ${y}l5 6 9-12"/>` : `<text x="${x}" y="${y + 6.5}" text-anchor="middle" style="font: 800 18px var(--u-font); fill: #17191c">${done.length + n + 1}</text>`}`; }).join('')}`; root.querySelector('.now').innerHTML = left.length ? `<b class="n">${done.length + 1}</b><p><b>${stops[0][0]}</b>${missed.has(left[0]) ? '. Try again' : ''}<br>${stops[0][1]}</p>` : `<b class="n">5</b><p><b>All five boxes</b><br>${missed.size ? 'Even the one that was out.' : 'Everybody was in, for once.'}</p>`; for (const b of root.querySelectorAll('footer button')) b.disabled = !left.length; root.querySelectorAll('footer button')[1].disabled = left.length < 2; };
const [yes, no] = root.querySelectorAll('footer button'); yes.addEventListener('click', () => { done.push(left.shift()); show(); }); no.addEventListener('click', () => { missed.add(left[0]); left.push(left.shift()); show(); }); show();
</script>
```

## Import mapping
Which of their columns goes in which of ours.
> Build the "bring your customers in" step for a booking app, from somebody's old spreadsheet.
- Their columns are on the left, with a real line from their file under each.
- A line joins it to the box it'll go in. You can change where it goes.
- What it's guessed is dotted until you've looked at it.
- It says what'll be left behind, instead of dropping it quietly.
Avoid: two lists of field names with no examples, "Unmapped", having to match all 40.
Done: "Tel (home)" goes in phone, and "Notes 2" doesn't go anywhere.
Also: CSV import, field mapping, match columns, data import
Stage: wide 600
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-match { --w: 46rem; } .u-match h3 { font-size: 2rem; } .u-match .cols { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 0 9rem; margin: 18px 0; } .u-match .cols > svg { position: absolute; left: calc(50% - 4.5rem); top: 0; width: 9rem; height: 100%; overflow: visible; } .u-match .their, .u-match .ours { display: grid; grid-template-rows: repeat(5, 64px); gap: 8px; } .u-match .their li { display: grid; grid-template-columns: 1fr 7.5rem; align-items: center; gap: 10px; padding: 0 12px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; line-height: 1.2; } .u-match .their li > div { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; } .u-match .their b { display: block; } .u-match .ours li { display: flex; align-items: center; justify-content: space-between; padding: 0 14px; font-weight: 750; font-size: 1.125rem; letter-spacing: -.02em; color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 10px; } .u-match .u-input { min-height: 44px; padding-left: 9px; } .u-match footer { display: flex; align-items: center; gap: 16px; }
@media (max-width: 40rem) { .u-match h3 { font-size: 1.5rem; } .u-match .cols { grid-template-columns: 1fr; } .u-match .cols > svg, .u-match .ours { display: none; } .u-match .their { grid-template-rows: none; } .u-match .their li { min-height: 62px; border-left: 10px solid var(--k); } .u-match footer { flex-direction: column; align-items: flex-start; } }
</style>
<section class="u-box u-match"><h3 role="status"></h3><div class="cols"><ul class="their"></ul><svg aria-hidden="true"></svg><ul class="ours" aria-hidden="true"></ul></div><footer><button type="button" class="u-btn main">Bring in all 212</button><p></p></footer></section>
<script>
const ours = [['Name', '#f8b62b'], ['Email', '#f78fb3'], ['Phone', '#c8dc4b'], ['Birthday', '#f2542d'], ['Nowhere', '#cfd4da']], their = [['Full name', 'Ruth Achebe', 0], ['Tel (home)', '0113 496 0341', 2], ['E-mail', 'ruth@achebe.example', 1], ['DOB??', '11/05/84', 3], ['Notes 2', 'owes Bill £4', 4]].map(t => [...t, false]), root = document.querySelector('.u-match'), left = root.querySelector('.their'), wires = root.querySelector('svg');
left.innerHTML = their.map(([name, eg], i) => `<li><div><b>${name}</b>${eg}</div><select class="u-input" data-i="${i}" aria-label="Where ${name} goes">${ours.map(([o], j) => `<option value="${j}">${o}</option>`).join('')}</select></li>`).join(''); root.querySelector('.ours').innerHTML = ours.map(([o, k]) => `<li style="--k: ${k}">${o}</li>`).join('');
const show = () => { const unsure = their.filter(t => !t[3]).length, lost = their.filter(t => t[2] === 4).map(t => `“${t[0]}”`); [...left.children].forEach((li, i) => { li.style.setProperty('--k', ours[their[i][2]][1]); li.querySelector('select').value = their[i][2]; }); wires.innerHTML = their.map(([, , to, sure], i) => { const y = 32 + i * 72, z = 32 + to * 72; return `<path fill="none" stroke="#17191c" stroke-width="9" d="M0 ${y}C70 ${y} 74 ${z} 144 ${z}"/><path fill="none" stroke="${ours[to][1]}" stroke-width="5" ${sure ? '' : 'stroke-dasharray="7 6"'} d="M0 ${y}C70 ${y} 74 ${z} 144 ${z}"/>`; }).join(''); const twice = ours.slice(0, 4).findIndex((_, j) => their.filter(t => t[2] === j).length > 1); root.querySelector('h3').textContent = twice >= 0 ? `Two of them are going in ${ours[twice][0].toLowerCase()}` : their.some(t => t[2] === 0) ? 'We’ve guessed. Have a look' : 'Which one’s their name?'; root.querySelector('footer p').textContent = lost.length ? `${new Intl.ListFormat('en-GB').format(lost)} won’t come with ${lost.length > 1 ? 'them' : 'you'}.` : 'Everything’s coming.'; root.querySelector('.main').disabled = twice >= 0 || !their.some(t => t[2] === 0); };
left.addEventListener('change', event => { const t = their[event.target.dataset.i]; t[2] = +event.target.value; t[3] = true; show(); }); left.addEventListener('focusin', event => { their[event.target.dataset.i][3] = true; show(); }); show();
</script>
```

## Import errors
212 came in. Three didn't, and here's why.
> Build the page after somebody uploads their member list to a tennis club's site.
- The good news first: how many are already in.
- Only the ones with something wrong are listed, with the wrong bit marked.
- If it can guess what you meant, it's one press to say yes.
- You can leave one out. It doesn't hold up the rest.
Avoid: "Row 114: validation failed", a file to download with an extra column, starting again.
Done: three minutes, and Bill's got a phone number again.
Also: validation, CSV errors, fix, data cleaning, upload problems
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-odd { --w: 31rem; } .u-odd h3 { font-size: 2rem; } .u-odd .bar { height: 22px; margin: 12px 0 6px; display: flex; overflow: hidden; background: #fff; border: 2px solid #17191c; border-radius: 7px; } .u-odd .bar i { flex: var(--n); background: var(--k); } .u-odd .bar i + i { border-left: 2px solid #17191c; } .u-odd li { padding: 14px 0; border-top: 1px solid #17191c; } .u-odd ul { margin-top: 12px; border-bottom: 1px solid #17191c; } .u-odd li p { line-height: 1.35; } .u-odd li p b { font-size: 1.125rem; letter-spacing: -.02em; } .u-odd li mark { padding: 0 5px; font-weight: 700; color: #17191c; background: #f8b62b; border-radius: 4px; } .u-odd li div { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 9px; } .u-odd li.done { display: flex; align-items: center; justify-content: space-between; min-height: 50px; padding: 6px 0; } .u-odd li.done b::before { content: "✓ "; }
</style>
<section class="u-box u-odd"><h3 role="status"></h3><div class="bar" aria-hidden="true"><i style="--k: #16794a"></i><i style="--k: #f8b62b"></i></div><p class="sub"></p><ul></ul></section>
<script>
const rows = [['Bill Marsden', '07700 90018', 'is a number short', 'Ring him and ask', ''], ['Priya Nair', 'priya@nairgmail.com', 'has no dot where you’d expect one', 'It’s priya.nair@gmail.com', 'priya.nair@gmail.com'], ['Tom Lund', '31/02/1990', 'isn’t a day', 'It’s 3 February 1990', '3 February 1990']].map(r => ({ who: r[0], bad: r[1], why: r[2], fix: r[3], to: r[4], end: '' })), root = document.querySelector('.u-odd'), list = root.querySelector('ul');
const show = focus => { const left = rows.filter(r => !r.end).length, out = rows.filter(r => r.end === 'out').length, inn = 215 - left - out, [good, bad] = root.querySelectorAll('.bar i'); good.style.setProperty('--n', inn); bad.style.setProperty('--n', left * 6); bad.hidden = !left; root.querySelector('h3').textContent = left ? `${inn} are in. ${['', 'One isn’t', 'Two aren’t', 'Three aren’t'][left]}` : out ? `${inn} are in, and that’s everybody you wanted` : 'All 215 are in'; root.querySelector('.sub').textContent = left ? 'There’s something not quite right with these.' : 'You can throw the spreadsheet away.'; list.innerHTML = rows.map((r, i) => r.end ? `<li class="done"><b>${r.who}</b><span>${r.end === 'out' ? 'Left out' : r.to}</span></li>` : `<li><p><b>${r.who}</b><br><mark>${r.bad}</mark> ${r.why}.</p><div><button type="button" class="u-btn main" data-i="${i}" data-do="in">${r.fix}</button><button type="button" class="u-btn" data-i="${i}" data-do="out">Leave ${i === 1 ? 'her' : 'him'} out</button></div></li>`).join(''); if (focus) list.querySelector('button')?.focus({ preventScroll: true }); };
list.addEventListener('click', event => { const { i, do: what } = event.target.dataset; if (!what) return; if (!rows[i].to && what === 'in') rows[i].to = 'On your list to ring'; rows[i].end = what; show(true); }); show();
</script>
```

## Merge duplicates
Two Ruths. Keep the best of both.
> Build the "are these the same person?" page for a vet's client list.
- They're next to each other, line by line, so the differences jump out.
- What's the same is said once. You only choose where they differ.
- Each side's a button. What you pick is what's kept, and it says so at the bottom.
- "They're two people" is right there. Sometimes they are.
Avoid: "Master record", merging without showing you what's lost, a similarity score.
Done: one Ruth, one dog, and the right phone number.
Also: deduplicate, duplicates, combine records, conflict, compare
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-twins { --w: 32rem; } .u-twins h3 { font-size: 1.875rem; } .u-twins .same { margin: 4px 0 14px; } .u-twins .row { margin-top: 12px; } .u-twins .row > span { font-weight: 650; } .u-twins .two { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 4px; } .u-twins .two button { display: flex; flex-direction: column; justify-content: center; min-height: 62px; padding: 6px 12px; font: 750 1.0625rem/1.15 var(--u-font); letter-spacing: -.015em; text-align: left; overflow-wrap: anywhere; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-twins .two button small { font-size: .9375rem; font-weight: 500; letter-spacing: 0; } .u-twins .two [aria-pressed="true"] { background: #f8b62b; } .u-twins .two button:focus-visible { outline: 3px solid #0d588e; outline-offset: 2px; } .u-twins .keep { min-height: 4.2em; margin: 16px 0 12px; padding-top: 12px; border-top: 2px solid #17191c; line-height: 1.4; } .u-twins footer { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-twins"><h3>Is this the same Ruth?</h3><p class="same">They’ve both got a spaniel called Biscuit.</p><div class="rows"></div><p class="keep" role="status"></p><footer><button type="button" class="u-btn main">Make them one</button><button type="button" class="u-btn">They’re two people</button></footer></section>
<script>
const fields = [['Name', ['Ruth Achebe', 'from 2019'], ['Mrs R Achebe', 'from 2024'], 0], ['Phone', ['0113 496 0341', 'rang it in 2020'], ['07700 900 341', 'rang it in May'], 1], ['Where', ['Flat 3, Tannery Yard', ''], ['14 Mill Road', 'the last bill went there'], 1]], root = document.querySelector('.u-twins'), box = root.querySelector('.rows'), keep = root.querySelector('.keep'), [one, two] = root.querySelectorAll('footer button');
box.innerHTML = fields.map(([name, ...sides], i) => `<div class="row"><span>${name}</span><div class="two" role="group" aria-label="${name}">${sides.slice(0, 2).map(([v, note], j) => `<button type="button" data-i="${i}" data-j="${j}">${v}${note ? `<small>${note}</small>` : ''}</button>`).join('')}</div></div>`).join(''); const show = () => { box.querySelectorAll('button').forEach(b => { b.ariaPressed = fields[b.dataset.i][3] === +b.dataset.j; }); const [n, p, w] = fields.map(f => f[f[3] + 1][0]); keep.innerHTML = `You’ll keep <b>${n}</b> at <b>${w}</b>, on <b>${p}</b>. All eleven visits stay.`; one.disabled = two.disabled = false; }; box.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { fields[b.dataset.i][3] = +b.dataset.j; show(); } }); const end = text => { keep.textContent = text; one.disabled = two.disabled = true; }; one.addEventListener('click', () => end('Done. There’s one Ruth now. Press any of those to undo it.')); two.addEventListener('click', () => end('Fair enough. We won’t ask about these two again.')); show();
</script>
```

## Search preview
What people see before they've met you.
> Build the "how you look in a search" box for a tool that makes websites for small shops.
- It's drawn like a search result, and changes while you type.
- What won't fit is crossed out in the preview, so you see what goes.
- The advice is about the words: "say where you are first".
- It never gives you a score.
Avoid: "SEO score: 74", traffic lights, counting letters with no reason why.
Done: "Ruth's Bakery, Dent. Open at seven".
Also: SEO, snippet, meta description, title tag, search result
Stage: half 640
```html
<style>
/*kit*/
/*field*/
.u-found { --w: 32rem; } .u-found .result { padding: 18px 20px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 14px; } .u-found .who { display: flex; align-items: center; gap: 10px; line-height: 1.2; } .u-found .who i { flex: none; display: grid; place-items: center; width: 34px; height: 34px; font: 850 1.125rem/1 var(--u-font); color: #fff; background: #7b1832; border-radius: 50%; } .u-found .t { margin: 10px 0 5px; font-size: 1.3125rem; line-height: 1.2; font-weight: 700; letter-spacing: -.02em; color: #2745bd; overflow-wrap: anywhere; } .u-found .d { min-height: 4.2em; line-height: 1.4; overflow-wrap: anywhere; } .u-found s { color: #b0300c; opacity: .75; } .u-found .u-field { width: 100%; margin-top: 14px; } .u-found textarea { height: 104px; padding-top: 10px; line-height: 1.4; resize: none; } .u-found .tip { min-height: 2.8em; margin-top: 12px; font-weight: 650; }
</style>
<section class="u-box u-found"><div class="result"><div class="who"><i aria-hidden="true">R</i><span><b>Ruth’s Bakery</b><br>ruths.example</span></div><p class="t"></p><p class="d"></p></div><label class="u-field"><span class="u-label">The blue line</span><input class="u-input" value="Welcome to the home page of Ruth’s Bakery, established 1994 in Dent"></label><label class="u-field"><span class="u-label">The bit underneath</span><textarea class="u-input">Bread, buns and pies, out of the oven at seven every morning but Monday. We’re on Mill Road, next to the vet’s.</textarea></label><p class="tip" role="status"></p></section>
<script>
const root = document.querySelector('.u-found'), title = root.querySelector('input'), text = root.querySelector('textarea'), safe = s => s.replace(/[&<]/g, c => ({ '&': '&amp;', '<': '&lt;' })[c]), cut = (s, n) => { if (s.length <= n) return [s, '']; const at = s.lastIndexOf(' ', n); return [s.slice(0, at < 20 ? n : at), s.slice(at < 20 ? n : at)]; };
const show = () => { const [a, b] = cut(title.value, 48), [c, d] = cut(text.value, 150); root.querySelector('.t').innerHTML = `${safe(a)}<s>${safe(b)}</s>`; root.querySelector('.d').innerHTML = `${safe(c)}<s>${safe(d)}</s>`; const t = title.value.toLowerCase(); root.querySelector('.tip').textContent = /welcome|home page/.test(t) ? 'Nobody searches for “welcome”. Start with your name, then say where you are.' : b ? `They won’t see “${b.trim()}”.` : !/dent/.test(t) ? 'Say where you are. There’s a Ruth’s in Leeds as well.' : text.value.length < 60 ? 'There’s room for when you’re open.' : d ? 'The end of the bit underneath won’t fit.' : 'That’s good. You’d press it yourself.'; }; root.addEventListener('input', show); show();
</script>
```

## Translation editor
See it in the button, not in a spreadsheet.
> Build the page where somebody puts a knitting app into German.
- English on the left, German on the right, and nothing else in the way.
- Whatever line you're on is shown where it really goes, on a real button.
- If it doesn't fit, you see it not fitting.
- The ones that are missing come first, and it counts them down.
Avoid: "key: btn_add_basket_cta", a hundred lines all the same grey, machine words with no warning.
Done: "In den Warenkorb" fits, and "In den Einkaufswagen legen" doesn't.
Also: localisation, i18n, strings, language, internationalisation
Stage: half 640
```html
<style>
/*kit*/
/*field*/
.u-translate { --w: 32rem; } .u-translate .seen { display: grid; justify-items: center; align-content: center; gap: 12px; height: 178px; margin: 14px 0; padding: 12px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 14px; } .u-translate .seen b { display: grid; place-content: center; width: 178px; height: 54px; font-size: 1.125rem; white-space: nowrap; color: #fff; background: #7b1832; border: 2px solid #17191c; border-radius: 10px; } .u-translate .seen b.over { color: #17191c; background: #f8b62b; } .u-translate li { display: grid; grid-template-columns: 1fr 1.25fr; align-items: center; gap: 12px; padding: 7px 0; border-top: 1px solid #17191c; line-height: 1.2; } .u-translate li b { font-weight: 650; } .u-translate .none { color: #17191c; background: #f8b62b; } .u-translate .none::placeholder { color: #17191c; }
</style>
<section class="u-box u-translate"><h3 role="status"></h3><div class="seen"><b><span></span></b><p></p></div><ul></ul></section>
<script>
const lines = [['Add to basket', 'In den Einkaufswagen legen', 'On the button, under every wool'], ['Sold out', '', 'On the button, when it’s gone'], ['Buy the pattern', 'Anleitung kaufen', 'On the button, on a pattern'], ['Cast on', 'Anschlagen', 'On the button that starts a row']], root = document.querySelector('.u-translate'), list = root.querySelector('ul'), sign = root.querySelector('.seen b'); let at = 0;
list.innerHTML = lines.map(([en, de], i) => `<li><b>${en}</b><input class="u-input" lang="de" value="${de}" placeholder="Not done yet" data-i="${i}" aria-label="German for ${en}" spellcheck="false"></li>`).join(''); const fields = [...list.querySelectorAll('input')];
const show = () => { const text = fields[at].value || lines[at][0], span = sign.firstChild; span.textContent = text; const over = span.scrollWidth > 160; sign.classList.toggle('over', over); root.querySelector('.seen p').textContent = over ? `Too long. ${lines[at][2].replace('On the', 'It’s on the')}.` : `${lines[at][2]}.`; fields.forEach(f => f.classList.toggle('none', !f.value.trim())); const left = fields.filter(f => !f.value.trim()).length; root.querySelector('h3').textContent = left ? `${left} left to do, out of 340` : over ? 'All done, but one’s too long' : 'It all speaks German'; };
list.addEventListener('focusin', event => { at = +event.target.dataset.i; show(); }); list.addEventListener('input', show); document.fonts.ready.then(show); show();
</script>
```

## Theme builder
Pick a colour, and it's kept readable for you.
> Build the "make it look like yours" page for a tool that makes menus for cafés.
- Three choices: a colour, how round, how loud. The menu changes as you press.
- If white words won't show up on your colour, it makes them black and says so.
- There's no way to make something nobody can read.
- "Surprise me" is one press, for people who hate choosing.
Avoid: a colour wheel, 40 fonts, a hex code as the first thing you see.
Done: it's orange and it's square, and it's theirs.
Also: customise, branding, appearance, colours, style editor
Stage: half 660
```html
<style>
/*kit*/
/*btn*/
.u-look { --w: 31rem; } .u-look .menu { padding: 20px 20px 22px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 14px; } .u-look .menu header { margin: -20px -20px 14px; padding: 18px 20px; color: var(--on); background: var(--k); border-bottom: 2px solid #17191c; border-radius: 12px 12px 0 0; font-size: calc(1.5rem + var(--loud) * .75rem); line-height: 1; font-weight: calc(600 + var(--loud) * 130); letter-spacing: calc(var(--loud) * -.027em); } .u-look .menu p { display: flex; justify-content: space-between; padding: 5px 0; font-size: 1.0625rem; } .u-look .menu span.go { display: inline-block; margin-top: 10px; padding: 11px 18px 12px; font-weight: 700; color: var(--on); background: var(--k); border: 2px solid #17191c; border-radius: var(--r); } .u-look .rows { display: grid; gap: 10px; margin-top: 14px; } .u-look .rows > div { display: grid; grid-template-columns: 5.5rem 1fr; align-items: center; font-weight: 650; } .u-look .inks, .u-look .trio { display: flex; gap: 6px; } .u-look .inks button { flex: 1; max-width: 48px; height: 44px; padding: 0; background: var(--k); border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-look .inks [aria-pressed="true"] { box-shadow: inset 0 0 0 4px #fff; } .u-look .inks button:focus-visible { outline: 3px solid #17191c; outline-offset: 2px; } .u-look .trio .u-btn { flex: 1; --pad: 6px; } .u-look > p { min-height: 2.8em; margin: 12px 0 10px; }
</style>
<section class="u-box u-look"><div class="menu"><header>The Old Forge</header><p><span>Soup, whatever it is</span><b>£5.50</b></p><p><span>Cheese on toast</span><b>£4.20</b></p><span class="go">Book a table</span></div><div class="rows"><div>Colour<div class="inks" role="group" aria-label="Colour"></div></div><div>Corners<div class="trio" role="group" aria-label="Corners" data-of="round"></div></div><div>Name<div class="trio" role="group" aria-label="Name" data-of="loud"></div></div></div><p role="status"></p><button type="button" class="u-btn">Surprise me</button></section>
<script>
const inks = [['Orange', '#f2542d'], ['Blue', '#2745bd'], ['Yellow', '#f8b62b'], ['Pink', '#f78fb3'], ['Green', '#16794a'], ['Plum', '#7b1832']], sets = { round: ['Square', 'A bit', 'Round'], loud: ['Quiet', 'Normal', 'Loud'] }, root = document.querySelector('.u-look'), menu = root.querySelector('.menu'); let look = { ink: 2, round: 1, loud: 1 };
const light = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= .04 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; }; root.querySelector('.inks').innerHTML = inks.map(([n, k], i) => `<button type="button" style="--k: ${k}" data-ink="${i}" aria-label="${n}"></button>`).join(''); for (const [of, words] of Object.entries(sets)) root.querySelector(`[data-of="${of}"]`).innerHTML = words.map((w, i) => `<button type="button" class="u-btn" data-${of}="${i}">${w}</button>`).join('');
const show = () => { const [name, k] = inks[look.ink], white = 1.05 / (light(k) + .05) >= 4.5; menu.style.cssText = `--k: ${k}; --on: ${white ? '#fff' : '#17191c'}; --r: ${[0, 9, 24][look.round]}px; --loud: ${look.loud}`; root.querySelectorAll('[data-ink], [data-round], [data-loud]').forEach(b => { const [[of, v]] = Object.entries(b.dataset); b.ariaPressed = look[of] === +v; }); root.querySelector('[role="status"]').textContent = white ? `White words show up well on ${name.toLowerCase()}.` : `White words get lost on ${name.toLowerCase()}, so we’ve made them black.`; }; root.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const [of, v] = Object.entries(b.dataset)[0] ?? []; if (of) look[of] = +v; else look = { ink: (look.ink + 1 + Math.floor(Math.random() * 5)) % 6, round: Math.floor(Math.random() * 3), loud: Math.floor(Math.random() * 3) }; show(); }); show();
</script>
```

## Form builder
Add a question, and there it is.
> Build the "make your own form" page for people who run clubs.
- What you're making is what they'll see. There's no other view.
- Four kinds of question, called what they are: words, a tick, pick one, a day.
- Press a question to change what it asks. Arrows move it up and down.
- It counts, and says so when it's getting long.
Avoid: a toolbox of 30 fields, "Drag component here", settings in a side panel.
Done: four questions, and people fill it in.
Also: survey builder, form designer, custom fields, questions, drag and drop
Stage: half 680
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-asks { --w: 31rem; } .u-asks .add { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 14px 0; } .u-asks .add .u-btn { --pad: 2px; } .u-asks ol { display: grid; gap: 8px; } .u-asks li { display: grid; grid-template-columns: 1fr auto; gap: 8px 8px; padding: 10px 10px 12px 14px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-asks li > input { min-width: 0; height: 40px; padding: 0; font: 750 1.125rem/1 var(--u-font); letter-spacing: -.02em; color: inherit; background: none; border: 0; border-bottom: 2px dotted #17191c; border-radius: 0; outline: 3px solid transparent; } .u-asks li > input:focus { border-bottom: 2px solid #0d588e; } .u-asks li > div { display: flex; gap: 4px; } .u-asks li > div button { width: 38px; height: 38px; padding: 0; background: #fff; border: 2px solid #17191c; border-radius: 8px; cursor: pointer; } .u-asks li > div button svg { width: 18px; margin: auto; fill: none; stroke: #17191c; stroke-width: 3; stroke-linecap: round; } .u-asks li > div button:disabled { opacity: .35; cursor: default; } .u-asks button:focus-visible { outline: 3px solid #0d588e; outline-offset: 2px; } .u-asks .as { grid-column: 1 / -1; display: flex; gap: 8px; } .u-asks .as i { height: 30px; font-style: normal; line-height: 26px; background: #fff; border: 2px solid #8f9197; border-radius: 7px; } .u-asks .as .w { flex: 1; } .u-asks .as .t { width: 30px; } .u-asks .as .p { padding: 0 12px; } .u-asks .as .d { width: 128px; padding: 0 10px; color: #55585d; } .u-asks > p { margin-top: 12px; } @media (max-width: 26rem) { .u-asks .add .u-btn { font-size: .9375rem; white-space: nowrap; } .u-asks li > input { grid-column: 1 / -1; } .u-asks li > div { grid-area: 2 / 2; } .u-asks .as { grid-column: 1; align-items: center; } }
</style>
<section class="u-box u-asks"><h3>Joining the choir</h3><div class="add" role="group" aria-label="Add a question"></div><ol></ol><p role="status"></p></section>
<script>
const kinds = { Words: ['What do you want to know?', '<i class="w"></i>'], Tick: ['What are they agreeing to?', '<i class="t"></i>'], 'Pick one': ['Which one?', '<i class="p">Yes</i><i class="p">No</i>'], 'A day': ['When?', '<i class="d">Day, month</i>'] }, root = document.querySelector('.u-asks'), list = root.querySelector('ol'), asks = [['Words', 'What’s your name?'], ['Pick one', 'Can you read music?'], ['Tick', 'I’ll help put the chairs away']], art = { up: 'M4 13l6-7 6 7', down: 'M4 7l6 7 6-7', off: 'M5 5l10 10M15 5 5 15' };
root.querySelector('.add').innerHTML = Object.keys(kinds).map(k => `<button type="button" class="u-btn" data-k="${k}">${k}</button>`).join(''); const show = focus => { list.innerHTML = asks.map(([kind, q], i) => `<li><input value="${q.replace(/"/g, '&quot;')}" data-i="${i}" aria-label="Question ${i + 1}, ${kind.toLowerCase()}"><div>${[['up', 'Move up', !i], ['down', 'Move down', i === asks.length - 1], ['off', 'Take out', false]].map(([d, name, no]) => `<button type="button" data-do="${d}" data-i="${i}" aria-label="${name}" ${no ? 'disabled' : ''}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${art[d]}"/></svg></button>`).join('')}</div><p class="as" aria-hidden="true">${kinds[kind][1]}</p></li>`).join(''); const n = asks.length; root.querySelector('[role="status"]').textContent = !n ? 'Nothing yet. Add your first question.' : n > 5 ? `${n} questions. Half of them will give up about here.` : `${n} question${n > 1 ? 's' : ''}. That’ll take them ${n < 3 ? 'ten seconds' : 'half a minute'}.`; if (focus) list.querySelector(focus)?.focus({ preventScroll: true }); };
root.querySelector('.add').addEventListener('click', event => { const { k } = event.target.dataset; if (k) { asks.push([k, kinds[k][0]]); show(`input[data-i="${asks.length - 1}"]`); list.querySelector(`input[data-i="${asks.length - 1}"]`).select(); } }); list.addEventListener('input', event => { asks[event.target.dataset.i][1] = event.target.value; }); list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const i = +b.dataset.i, d = b.dataset.do; if (d === 'off') { asks.splice(i, 1); show('input'); } else { const j = i + (d === 'up' ? -1 : 1); [asks[i], asks[j]] = [asks[j], asks[i]]; show(`[data-do="${d}"][data-i="${j}"]:not(:disabled), input[data-i="${j}"]`); } }); show();
</script>
```

## A/B test result
Which one won, and whether you should believe it.
> Build the results page for a theatre that tried two different buttons.
- It shows the two things that were tried, not "Variant A" and "Variant B".
- Each one's a hump. Where they overlap, it could still go either way.
- Run it for longer and the humps get thinner. Pull it and see.
- The heading's a sentence: "Too soon to say", or "This one, and you can be sure".
Avoid: a green arrow and 14.2%, "statistical significance", calling it on day two.
Done: they leave it running, and it was the other one.
Also: experiment, split test, significance, confidence, variant
Stage: half 640
```html
<style>
/*kit*/
/*range*/
.u-ab { --w: 31rem; } .u-ab h3 { min-height: 2.2em; font-size: 1.875rem; } .u-ab .two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 10px 0 14px; } .u-ab .two div { text-align: center; } .u-ab .two span { display: grid; place-items: center; height: 54px; font-weight: 750; font-size: 1.125rem; letter-spacing: -.02em; color: var(--on); background: var(--k); border: 2px solid #17191c; border-radius: 10px; } .u-ab .two p { margin-top: 6px; line-height: 1.25; } .u-ab .plot { margin-top: -16px; } .u-ab text { font: 700 17px var(--u-font); fill: var(--u-ink); } .u-ab label { display: block; margin-top: 10px; font-weight: 700; }
</style>
<section class="u-box u-ab"><h3 role="status"></h3><div class="two"><div style="--k: #7b1832; --on: #fff"><span>Book now</span><p></p></div><div style="--k: #f8b62b; --on: #17191c"><span>Pick your seats</span><p></p></div></div><svg class="plot" viewBox="0 0 400 178" aria-hidden="true"></svg><label><span class="d"></span><span class="u-range" style="display: block"><input type="range" min="1" max="28" value="4"></span></label></section>
<script>
const root = document.querySelector('.u-ab'), range = root.querySelector('input'), svg = root.querySelector('svg'), notes = root.querySelectorAll('.two p'), X = v => 20 + (v - 2) / 7 * 360;
const show = () => { const days = +range.value, seen = days * 140, wob = 1.4 / Math.sqrt(days), rate = [5.3 + Math.sin(days * 1.7) * wob * .5, 6.5 - Math.cos(days * 1.3) * wob * .55], err = rate.map(r => Math.sqrt(r * (100 - r) / seen)), sure = Math.abs(rate[1] - rate[0]) / Math.hypot(...err); const hump = (r, e, k, a) => { const tall = Math.min(132, 62 / e ** .8); return `<path fill="${k}" fill-opacity="${a}" stroke="#17191c" stroke-width="2.5" d="M${X(r - 4 * e)} 146${Array.from({ length: 41 }, (_, i) => { const z = (i - 20) / 5; return `L${X(r + z * e).toFixed(1)} ${(146 - tall * Math.exp(-z * z / 2)).toFixed(1)}`; }).join('')}z"/>`; }; svg.innerHTML = `${hump(rate[0], err[0], '#7b1832', .85)}${hump(rate[1], err[1], '#f8b62b', .85)}<path stroke="#17191c" stroke-width="2" d="M4 146h392"/>${[3, 5, 7].map(v => `<text x="${X(v)}" y="170" text-anchor="middle">${v}</text>`).join('')}<text x="396" y="170" text-anchor="end">in 100</text>`; notes.forEach((p, i) => { p.textContent = `${Math.round(rate[i] * seen / 100)} of ${seen} booked`; }); const win = rate[1] > rate[0] ? '“Pick your seats”' : '“Book now”'; root.querySelector('h3').textContent = sure < 1 ? 'Too soon to say. Leave it running' : sure < 1.96 ? `Probably ${win}. Don’t bet on it yet` : `${win} is better, and you can be sure`; root.querySelector('.d').textContent = `After ${days} day${days > 1 ? 's' : ''}`; range.parentNode.style.setProperty('--at', (days - 1) / 27); }; range.addEventListener('input', show); show();
</script>
```

## Publish settings
Who'll see it, and when.
> Build the last step before a post goes up on a village news site.
- Two choices, and one sentence that says what they add up to.
- "Later" gives you three sensible times, and one of your own.
- The button says exactly what it'll do: "Put it up on Friday at 7".
- You can still take it down. It tells you that too.
Avoid: "Visibility: Public", a calendar and a clock to say "tomorrow", a menu inside the button.
Done: it goes up while they're asleep.
Also: schedule post, visibility, publish, draft, privacy
Stage: 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-goes h3 { min-height: 3.3em; font-size: 1.75rem; } .u-goes fieldset { margin-top: 14px; } .u-goes .u-label { display: block; margin-bottom: 6px; } .u-goes .set { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-goes .set .u-btn { --pad: 3px; } .u-goes .day { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; margin-top: 6px; } .u-goes .day .u-btn { --pad: 3px; } .u-goes .main { width: 100%; margin-top: 18px; } .u-goes > p { min-height: 2.8em; margin-top: 10px; }
</style>
<section class="u-box u-goes"><h3 role="status"></h3><fieldset aria-label="Who"><span class="u-label">Who sees it?</span><div class="set" data-of="who"></div></fieldset><fieldset aria-label="When"><span class="u-label">When?</span><div class="set" data-of="when"></div><div class="day" data-of="day"></div></fieldset><button type="button" class="u-btn main"></button><p></p></section>
<script>
const root = document.querySelector('.u-goes'), of = { who: ['Everybody', 'Members', 'Just us'], when: ['Now', 'Later', 'Not yet'], day: ['Tonight at 6', 'Tomorrow at 7', 'Friday at 7', 'Monday at 9'] }, set = { who: 'Everybody', when: 'Later', day: 'Friday at 7' }, go = root.querySelector('.main'); let up = false; for (const box of root.querySelectorAll('[data-of]')) box.innerHTML = of[box.dataset.of].map(t => `<button type="button" class="u-btn">${t}</button>`).join('');
const show = () => { const { who, when, day } = set, at = `${/^To/.test(day) ? '' : 'on '}${day[0] === 'T' ? day[0].toLowerCase() + day.slice(1) : day}`; root.querySelectorAll('[data-of] button').forEach(b => { b.ariaPressed = set[b.parentNode.dataset.of] === b.textContent; }); root.querySelector('.day').hidden = when !== 'Later'; const seen = { Everybody: 'Everybody', Members: 'Only members', 'Just us': 'Only the three of us' }[who]; root.querySelector('h3').textContent = when === 'Not yet' ? 'It stays here, and nobody sees it' : `${seen} will see it ${when === 'Now' ? 'straight away' : at}`; go.textContent = up ? 'Take it down' : when === 'Now' ? 'Put it up now' : when === 'Later' ? `Put it up ${at}` : 'Keep it for later'; root.querySelector('p').textContent = up ? 'It’s set. We’ll text you when it’s up.' : when === 'Not yet' ? 'It’ll be in with your drafts.' : 'You can change it, or take it down, whenever you like.'; }; root.addEventListener('click', event => { const box = event.target.closest('[data-of]'); if (event.target === go) up = !up && set.when !== 'Not yet'; else if (box && event.target.matches('button')) { set[box.dataset.of] = event.target.textContent; up = false; } else return; show(); }); show();
</script>
```

## Live visitors
Who's in the shop this minute, and what they're looking at.
> Build the little screen a pottery keeps next to the kiln.
- Everybody's a dot, and the dots stand in front of what they're looking at.
- When somebody moves to another page, their dot walks there.
- The heading's the interesting one: who's been staring at the big jug.
- When there's nobody, it says so, and that it's fine.
Avoid: a spinning globe, "Sessions (realtime)", a line going up and down.
Done: Marnie sees somebody buy a bowl, and shouts.
Also: real time, active users, presence, analytics, who's online
Stage: half 600
```html
<style>
/*kit*/
.u-shoppers { --w: 31rem; } .u-shoppers h3 { min-height: 2.2em; font-size: 1.75rem; } .u-shoppers .floor { position: relative; margin-top: 12px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 14px; } .u-shoppers .floor li { display: grid; grid-template-columns: 7.2rem 1fr 28px; align-items: center; height: 72px; padding: 0 14px; font-weight: 700; line-height: 1.15; } .u-shoppers .floor li + li { border-top: 1px solid #17191c; } .u-shoppers .floor li b { grid-column: 3; font-size: 1.375rem; text-align: right; } .u-shoppers .floor i { position: absolute; left: calc(8.3rem + var(--x) * 22px); top: calc(var(--y) * 73px + 24px); width: 26px; height: 26px; background: var(--k); border: 2px solid #17191c; border-radius: 50%; transition: left .9s cubic-bezier(.5, 0, .2, 1), top .9s cubic-bezier(.5, 0, .2, 1); } .u-shoppers .floor i.long { box-shadow: 0 0 0 3px #fffaf0, 0 0 0 5px #17191c; } .u-shoppers p { min-height: 1.4em; margin-top: 10px; } @media (prefers-reduced-motion: reduce) { .u-shoppers .floor i { transition: none; } }
</style>
<section class="u-box u-shoppers"><h3></h3><div class="floor"><ul></ul></div><p role="status"></p></section>
<script>
const pages = ['The front', 'Bowls', 'The big jug', 'Paying'], inks = ['#f2542d', '#8ecbf5', '#c8dc4b', '#f78fb3', '#f8b62b', '#16794a', '#2f55e0', '#fff'], people = [0, 0, 1, 1, 1, 2, 2, 0].map((at, i) => ({ at, i, stay: i === 5 ? 12 : i })), root = document.querySelector('.u-shoppers'), list = root.querySelector('ul'), floor = root.querySelector('.floor'); let sold = 3;
list.innerHTML = pages.map(p => `<li>${p}<b></b></li>`).join(''); people.forEach(p => { p.el = floor.appendChild(document.createElement('i')); p.el.style.setProperty('--k', inks[p.i]); }); const show = () => { pages.forEach((_, at) => { const here = people.filter(p => p.at === at); here.forEach((p, x) => { p.el.style.setProperty('--x', x); p.el.style.setProperty('--y', at); }); list.children[at].querySelector('b').textContent = here.length; }); const keen = people.filter(p => p.at === 2).sort((a, b) => b.stay - a.stay)[0]; people.forEach(p => p.el.classList.toggle('long', p === keen && p.stay > 5)); const mins = keen && Math.max(1, Math.round(keen.stay / 2)); root.querySelector('h3').textContent = keen && mins > 2 ? `Somebody’s been looking at the big jug for ${mins} minutes` : `There are ${people.length} people in the shop`; };
let turn = 0; const step = () => { turn++; people.forEach(p => { p.stay++; }); const p = people[turn * 3 % people.length]; if (p.i !== 5 || p.stay > 26) { const was = p.at; p.at = [1, turn % 2 ? 2 : 3, 1, 0][p.at]; p.stay = 0; if (was === 3) { sold++; root.querySelector('p').textContent = `Somebody just bought a bowl. That’s ${sold} today.`; } } show(); }; root.querySelector('p').textContent = `${sold} bowls sold today.`; show(); setInterval(step, 2400);
</script>
```
