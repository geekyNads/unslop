---
title: Shop
order: 22
group: Everyday life
intro: From looking to paying to waiting for the van. The price is always in view, and nothing is added that wasn't asked for.
ink: marigold
cover: product-gallery 600
---

## Product card
One thing for sale, with its price and its colours.
> Build the card for a milking stool in a small shop.
- The price is as easy to see as the name.
- Choosing a colour changes the picture on the card.
- "Add to basket" turns into the number you have, with a plus and a minus.
- Low stock is a number, not a warning.
Avoid: a sale price that was never higher, a heart on every picture, a quick view window.
Done: you can buy two in moss green without opening the page.
Also: product tile, shop item, e-commerce
Stage: 480
```html
<style>
/*btn*/
.u-product { width: 18.5rem; max-width: 100%; overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-product > svg { display: block; width: 100%; background: color-mix(in srgb, var(--k) 24%, #fff); border-bottom: 1px solid; }
.u-product > div { padding: 16px 18px 18px; }
.u-product h3 { display: flex; justify-content: space-between; gap: 12px; margin: 0; font-size: 1.5rem; line-height: 1.1; font-weight: 800; letter-spacing: -.045em; }
.u-product h3 a { color: inherit; text-decoration: none; }
.u-product h3 a:hover { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 4px; }
.u-product [role="radiogroup"] { display: flex; align-items: center; gap: 8px; margin: 12px 0 16px; }
.u-product [role="radiogroup"] span { margin-left: 4px; }
.u-product label { position: relative; width: 32px; height: 32px; box-sizing: border-box; background: var(--c); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); }
.u-product label:has(:checked) { box-shadow: inset 0 0 0 3px var(--u-ground); outline: 3px solid var(--u-ink); }
.u-product label:has(:focus-visible) { outline-offset: 2px; }
.u-product label input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-product footer { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 8px; text-align: center; font-weight: 600; }
.u-product footer > .main { grid-column: 1 / -1; }
.u-product footer [hidden] { display: none; }
.u-product footer .step { --pad: 14px; }
</style>
<article class="u-product" style="--k: #16794a">
  <svg viewBox="0 0 280 214" role="img" aria-label="A three-legged stool"><path d="M98 92 74 200M182 92l24 108M140 96v92M86 150h108" stroke="#c99a66" stroke-width="12" stroke-linecap="round"/><path fill="var(--k)" d="M62 72q0-16 16-16h124q16 0 16 16v12q0 16-16 16H78q-16 0-16-16z"/><path fill="#fff" opacity=".25" d="M78 56h124q16 0 16 16H62q0-16 16-16z"/></svg>
  <div><h3><a href="/stools/milking">Milking stool</a>£64</h3>
  <div role="radiogroup" aria-label="Colour"><label style="--c: #16794a"><input type="radio" name="colour" value="Moss" aria-label="Moss" checked></label><label style="--c: #f2542d"><input type="radio" name="colour" value="Rust" aria-label="Rust"></label><label style="--c: #2745bd"><input type="radio" name="colour" value="Harbour" aria-label="Harbour"></label><span role="status">Moss, 4 left</span></div>
  <footer><button type="button" class="u-btn main">Add to basket</button><button type="button" class="u-btn step" aria-label="One fewer" hidden><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><span hidden></span><button type="button" class="u-btn step" aria-label="One more" hidden><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button></footer></div>
</article>
<script>
const root = document.querySelector('.u-product'), left = { Moss: 4, Rust: 9, Harbour: 2 }, have = {}, note = root.querySelector('[role=status]'), [add, fewer, more] = root.querySelectorAll('footer button'), count = root.querySelector('footer span');
let colour = 'Moss';
const show = () => { const n = have[colour] ?? 0; note.textContent = `${colour}, ${left[colour] - n || 'none'} left`; add.hidden = n > 0; fewer.hidden = more.hidden = count.hidden = !n; more.disabled = n === left[colour]; count.textContent = `${n} in your basket`; };
root.addEventListener('change', ({ target }) => { colour = target.value; root.style.setProperty('--k', getComputedStyle(target.parentElement).getPropertyValue('--c')); show(); });
const put = by => { have[colour] = (have[colour] ?? 0) + by; show(); };
add.addEventListener('click', () => { put(1); more.focus(); });
more.addEventListener('click', () => put(1));
fewer.addEventListener('click', () => { put(-1); if (!have[colour]) add.focus(); });
</script>
```

## Product gallery
All sides of it, and a closer look.
> Build the pictures on the page of a handmade mug.
- One big picture, with the others beside it as small ones that say what they show.
- Moving over the big one shows that spot twice the size. On a phone, a tap does it.
- The arrow keys change the picture.
- One picture answers a question people ask, like what's written underneath.
Avoid: a gallery that slides on its own, four pictures of the same side, a zoom in a separate window.
Done: nobody writes to ask what the bottom looks like.
Also: image magnifier, product photos
Stage: half 500
```html
<style>
.u-sides { display: grid; grid-template-columns: 5.5rem 1fr; gap: 10px; width: min(33rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-sides .big { position: relative; overflow: hidden; border: 1px solid; border-radius: var(--u-r-panel); cursor: zoom-in; }
.u-sides .big svg { display: block; width: 100%; height: 100%; }
.u-sides .big.near svg { scale: 2.1; transform-origin: var(--x, 50%) var(--y, 50%); }
.u-sides [role="tablist"] { display: grid; align-content: start; gap: 8px; }
.u-sides [role="tab"] { padding: 0 0 5px; font: inherit; color: inherit; text-align: left; background: none; border: 0; border-radius: var(--u-r-control); cursor: pointer; }
.u-sides [role="tab"] svg { display: block; width: 100%; margin-bottom: 3px; box-sizing: border-box; border: 1px solid; border-radius: var(--u-r-control); }
.u-sides [aria-selected="true"] { font-weight: 750; }
.u-sides [aria-selected="true"] svg { box-shadow: 0 0 0 2px var(--u-ink); }
@media (max-width: 480px) { .u-sides { grid-template-columns: 100%; } .u-sides [role="tablist"] { order: 1; grid-template-columns: repeat(3, 1fr); } }
</style>
<div class="u-sides"><div role="tablist" aria-label="Pictures of the mug" aria-orientation="vertical"></div><div class="big" role="tabpanel" aria-label="Side"></div></div>
<script>
const views = {
  Side: '<path fill="#8ecbf5" d="M0 0h400v400H0z"/><path fill="#2c6f8f" d="M0 318h400v82H0z"/><path d="M264 150h22q46 0 46 50t-62 54h-14" stroke="#fff" stroke-width="26" fill="none"/><path fill="#fff" d="M84 118h184v160q0 56-56 56h-72q-56 0-56-56z"/><path d="M84 176h184M84 210h184" stroke="#2745bd" stroke-width="16"/><path d="M96 244q14-12 28 0t28 0 28 0 28 0 28 0 28 0" stroke="#f2542d" stroke-width="7" stroke-linecap="round" fill="none"/><ellipse cx="176" cy="118" rx="92" ry="17" fill="#e3e6ea"/><ellipse cx="176" cy="121" rx="78" ry="11" fill="#b0622d"/>',
  Above: '<path fill="#f8b62b" d="M0 0h400v400H0z"/><rect x="270" y="184" width="92" height="32" rx="14" fill="#fff"/><circle cx="184" cy="200" r="116" fill="#fff"/><circle cx="184" cy="200" r="99" fill="#2745bd"/><circle cx="184" cy="200" r="91" fill="#b0622d"/><path d="M128 178q18-38 54-40" stroke="#d48a52" stroke-width="9" stroke-linecap="round" fill="none"/>',
  Underneath: '<path fill="#f7b3ca" d="M0 0h400v400H0z"/><rect x="38" y="184" width="92" height="32" rx="14" fill="#fff"/><circle cx="216" cy="200" r="116" fill="#fff"/><circle cx="216" cy="200" r="92" fill="#d9b48f"/><circle cx="216" cy="200" r="80" fill="#fff"/><g font-family="var(--u-font)" text-anchor="middle" fill="#2745bd"><text x="216" y="184" font-size="30" font-weight="850" letter-spacing="-1.5">Pell</text><text x="216" y="208" font-size="17" font-weight="600">made by hand</text><text x="216" y="232" font-size="17" font-weight="600">no. 218</text></g>',
};
const root = document.querySelector('.u-sides'), big = root.querySelector('.big'), list = root.querySelector('[role=tablist]'), draw = name => `<svg viewBox="0 0 400 400" aria-hidden="true">${views[name]}</svg>`;
list.innerHTML = Object.keys(views).map(name => `<button type="button" role="tab">${draw(name)}${name}</button>`).join('');
const tabs = [...list.children];
const show = tab => { big.innerHTML = draw(tab.textContent); big.ariaLabel = tab.textContent; big.classList.remove('near'); for (const other of tabs) { other.ariaSelected = other === tab; other.tabIndex = other === tab ? 0 : -1; } };
const look = event => { const box = big.getBoundingClientRect(); big.style.setProperty('--x', `${(event.clientX - box.x) / box.width * 100}%`); big.style.setProperty('--y', `${(event.clientY - box.y) / box.height * 100}%`); };
list.addEventListener('click', event => { const tab = event.target.closest('button'); if (tab) show(tab); });
list.addEventListener('keydown', event => { const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]; if (!step) return; event.preventDefault(); const next = tabs.at((tabs.indexOf(document.activeElement) + step) % tabs.length); show(next); next.focus(); });
big.addEventListener('pointermove', event => { if (event.pointerType === 'mouse') { look(event); big.classList.add('near'); } });
big.addEventListener('pointerleave', () => big.classList.remove('near'));
big.addEventListener('click', event => { look(event); if (event.pointerType !== 'mouse') big.classList.toggle('near'); });
show(tabs[0]);
</script>
```

## Variant picker
Size and colour, and whether there are any.
> Build the choice of colour and size for a jumper.
- Sizes that are gone are crossed out but can still be chosen.
- Choosing one of those changes the button to "Tell me when it's back".
- Each size says what it measures.
- The price and the stock below belong to the exact choice.
Avoid: greying out a size with no reason, a size guide in a separate window, choosing for people.
Done: someone who's an M in oat knows when to come back.
Also: size selector, colour selector, color selector, options
Stage: half 460
```html
<style>
/*btn*/
.u-fit { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 24px; width: min(34rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-fit > svg { width: 100%; }
.u-fit fieldset { margin: 0 0 16px; padding: 0; border: 0; }
.u-fit legend { padding: 0 0 6px; }
.u-fit fieldset div { display: flex; gap: 6px; }
.u-fit label { position: relative; display: grid; place-items: center; box-sizing: border-box; width: 48px; height: 46px; padding-bottom: 3px; font-weight: 700; background: var(--c, var(--u-ground)); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); box-shadow: inset 0 -3px rgb(0 0 0 / .14); }
.u-fit label:has(:checked) { outline: 3px solid var(--u-ink); outline-offset: 1px; box-shadow: none; }
.u-fit .size label:has(:checked) { color: var(--u-on-accent); background: var(--u-accent); }
.u-fit label.gone::after { content: ""; position: absolute; left: 4px; right: 4px; top: 50%; height: 2px; background: currentColor; rotate: -36deg; }
.u-fit label:has(:focus-visible) { outline-offset: 3px; }
.u-fit input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-fit b.price { display: block; font-size: 2.75rem; line-height: 1; font-weight: 850; letter-spacing: -.06em; }
.u-fit p { margin: 4px 0 14px; }
.u-fit .u-btn { width: 100%; }
@media (max-width: 480px) { .u-fit { grid-template-columns: 100%; gap: 10px; } .u-fit > svg { width: 60%; margin: 0 auto; } }
</style>
<div class="u-fit"><svg viewBox="0 0 240 230" role="img" aria-label="The jumper"><path fill="var(--k)" d="M88 22h64l46 26 26 116-30 8-24-70v110H70V102l-24 70-30-8L42 48z"/><path d="M92 25q28 24 56 0M70 202h100M18 152l30 9M222 152l-30 9" stroke="#17191c" stroke-opacity=".3" stroke-width="10" fill="none"/><path d="M84 92h72M84 108h72M84 124h72" stroke="#fff" stroke-width="6" stroke-dasharray="6 6"/></svg>
  <form><fieldset class="colour"><legend></legend><div></div></fieldset><fieldset class="size"><legend></legend><div></div></fieldset><b class="price">£86</b><p role="status"></p><button type="button" class="u-btn main"></button></form></div>
<script>
const colours = { Oat: ['#d9b77c', [4, 0, 2, 9]], Rust: ['#b0300c', [1, 6, 3, 0]], Sea: ['#2c6f8f', [5, 8, 8, 2]] }, sizes = { S: 96, M: 104, L: 112, XL: 122 };
const root = document.querySelector('.u-fit'), form = root.querySelector('form'), [first, second] = root.querySelectorAll('fieldset'), button = root.querySelector('button');
first.querySelector('div').innerHTML = Object.entries(colours).map(([name, [c]], i) => `<label style="--c: ${c}"><input type="radio" name="colour" value="${name}" aria-label="${name}" ${i ? '' : 'checked'}></label>`).join('');
second.querySelector('div').innerHTML = Object.keys(sizes).map((name, i) => `<label><input type="radio" name="size" value="${name}" ${i === 2 ? 'checked' : ''}>${name}</label>`).join('');
const show = () => {
  const colour = form.colour.value, size = form.size.value, [k, stock] = colours[colour], left = stock[Object.keys(sizes).indexOf(size)];
  root.style.setProperty('--k', k); first.querySelector('legend').textContent = `Colour: ${colour}`; second.querySelector('legend').textContent = `Size: for a chest of ${sizes[size]} cm`;
  second.querySelectorAll('label').forEach((label, i) => label.classList.toggle('gone', !stock[i]));
  root.querySelector('[role=status]').textContent = left ? `${left} left. Sent today if you order by 15:00` : 'None left. More are knitted by 20 January';
  button.textContent = left ? 'Add to basket' : 'Tell me when it’s back';
};
form.addEventListener('change', show); show();
</script>
```

## Cart
What you've chosen, and what it comes to.
> Build the basket of a small homeware shop.
- Numbers can be changed right there, and the total follows.
- Taking something out can be undone in the same spot.
- Postage is in the total from the start. It says how far you are from free.
- The button has the amount on it.
Avoid: adding a gift wrap nobody chose, a timer, "You may also like" above the total.
Done: the total here is the total at the end.
Also: basket, shopping bag, shopping cart
Stage: half 520
```html
<style>
/*btn*/
.u-cart { width: min(32rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-cart ul { margin: 0; padding: 4px 18px; list-style: none; }
.u-cart li { display: grid; grid-template-columns: 64px 1fr auto 4.5rem; align-items: center; gap: 14px; min-height: 64px; padding: 12px 0; border-bottom: 1px solid var(--u-line); }
.u-cart li:last-child { border: 0; }
.u-cart li > svg { width: 64px; border-radius: var(--u-r-control); }
.u-cart li b { display: block; font-size: 1.125rem; letter-spacing: -.02em; }
.u-cart li > strong { text-align: right; }
.u-cart li.out { display: flex; justify-content: space-between; }
.u-cart .text { min-height: 32px; padding: 0; font: inherit; color: inherit; text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; }
.u-cart li > div:nth-of-type(2) { display: flex; align-items: center; gap: 4px; }
.u-cart li .u-btn { --pad: 9px; min-height: 38px; }
.u-cart li .u-btn svg { width: 16px; height: 16px; }
.u-cart li i { min-width: 1.6em; font-style: normal; font-weight: 700; text-align: center; }
.u-cart footer { padding: 14px 18px 18px; border-top: 1px solid; }
.u-cart footer p { display: flex; justify-content: space-between; margin: 0 0 6px; }
.u-cart footer .sum { align-items: end; margin: 10px 0 14px; font-size: 2.75rem; line-height: .9; font-weight: 850; letter-spacing: -.06em; }
.u-cart footer .u-btn { width: 100%; min-height: 52px; font-size: 1.125rem; }
.u-cart [hidden] { display: none; }
@media (max-width: 480px) { .u-cart li { grid-template-columns: 52px 1fr auto; } .u-cart li > svg { width: 52px; } .u-cart li > strong { grid-column: 3; grid-row: 1; } .u-cart li > div:nth-of-type(2) { grid-column: 2 / -1; } .u-cart li.out { display: flex; } }
</style>
<section class="u-cart" aria-label="Basket"><ul></ul><footer><p><span></span><span></span></p><p class="sum" role="status"><span>Total</span><span></span></p><a class="u-btn main" href="/checkout"></a></footer></section>
<script>
/*goods-js*/
const basket = [['mug', 'Mug, two stripes', 18, 2], ['stool', 'Milking stool, moss', 64, 1], ['candles', 'Beeswax candles, box of six', 12.5, 1]], free = 120, postage = 4.95;
const root = document.querySelector('.u-cart'), list = root.querySelector('ul'), pounds = n => `£${n.toFixed(2).replace('.00', '')}`;
const show = () => {
  list.innerHTML = basket.map(([id, name, price, n], i) => n ? `<li data-i="${i}">${goods(id)}<div><b>${name}</b><button type="button" class="text" data-by="${-n}">Take out</button></div><div><button type="button" class="u-btn" data-by="-1" aria-label="One fewer, ${name}"><svg viewBox="0 0 24 24"><path d="M4 12h16"/></svg></button><i>${n}</i><button type="button" class="u-btn" data-by="1" aria-label="One more, ${name}"><svg viewBox="0 0 24 24"><path d="M4 12h16M12 4v16"/></svg></button></div><strong>${pounds(price * n)}</strong></li>` : `<li class="out" data-i="${i}"><span>${name}, taken out</span><button type="button" class="u-btn" data-by="1">Put it back</button></li>`).join('');
  const goodsTotal = basket.reduce((sum, [, , price, n]) => sum + price * n, 0), post = goodsTotal >= free || !goodsTotal ? 0 : postage, [note, cost] = root.querySelectorAll('footer p:first-child span'), pay = root.querySelector('.main');
  note.textContent = post ? `Postage. It’s free from £${free}, so ${pounds(free - goodsTotal)} to go` : goodsTotal ? 'Postage' : 'Nothing to pay for yet'; cost.textContent = post ? pounds(post) : goodsTotal ? 'Free' : '';
  root.querySelector('.sum span:last-child').textContent = pounds(goodsTotal + post); pay.textContent = `Pay ${pounds(goodsTotal + post)}`; pay.hidden = !goodsTotal;
};
list.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button) return;
  const { i } = button.closest('li').dataset, { by } = button.dataset; basket[i][3] += +by; show();
  (list.children[i].querySelector(`[data-by="${by}"]`) ?? list.children[i].querySelector('button')).focus();
});
show();
</script>
```

## Order summary
A till receipt that answers questions later.
> Build the receipt people see after paying a small shop.
- It says what was paid, how, and when it will arrive.
- Every line can be checked: how many, what each one cost, what it came to.
- The order number is there to copy.
- It prints on one page, without the buttons.
Avoid: "Thank you for your purchase!" as the biggest thing, hiding the tax, asking for a review before it has arrived.
Done: it's all you need to send something back.
Also: receipt, checkout summary
Stage: 520
```html
<style>
/*btn*/
.u-slip { width: min(19rem, 100%); box-sizing: border-box; padding: 24px 24px 34px; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 10px), 95% 100%, 90% calc(100% - 10px), 85% 100%, 80% calc(100% - 10px), 75% 100%, 70% calc(100% - 10px), 65% 100%, 60% calc(100% - 10px), 55% 100%, 50% calc(100% - 10px), 45% 100%, 40% calc(100% - 10px), 35% 100%, 30% calc(100% - 10px), 25% 100%, 20% calc(100% - 10px), 15% 100%, 10% calc(100% - 10px), 5% 100%, 0 calc(100% - 10px)); }
.u-slip h3 { margin: 0; font-size: 1.875rem; line-height: .95; font-weight: 850; letter-spacing: -.055em; }
.u-slip p { margin: 4px 0 16px; }
.u-slip table { width: 100%; border-collapse: collapse; border-block: 2px dashed; }
.u-slip :is(td, th) { padding: 3px 0; font-weight: 400; text-align: left; vertical-align: top; }
.u-slip tr:first-child > * { padding-top: 12px; } .u-slip tr:last-child > * { padding-bottom: 12px; }
.u-slip td { padding-left: 14px; text-align: right; }
.u-slip .paid { display: flex; justify-content: space-between; align-items: end; margin: 14px 0 2px; font-size: 3rem; line-height: .85; font-weight: 850; letter-spacing: -.07em; }
.u-slip .paid span { font-size: 1.375rem; letter-spacing: -.04em; }
.u-slip .u-btn { width: 100%; }
@media print { .u-slip .u-btn { display: none; } }
</style>
<article class="u-slip"><h3>Pell &amp; Daughter</h3><p>14 Dock Street, Tuesday 22 December, 16:41</p>
  <table><tbody><tr><th>2 mugs at £18</th><td>£36.00</td></tr><tr><th>Milking stool</th><td>£64.00</td></tr><tr><th>Candles, box of six</th><td>£12.50</td></tr><tr><th>Postage</th><td>£4.95</td></tr></tbody></table>
  <div class="paid"><span>Paid</span>£117.45</div><p>By Visa ending 4242. £19.58 of it is VAT.</p><p><b>Arrives Tuesday 29 December</b></p><button type="button" class="u-btn">Copy order number 2231</button></article>
<script>
document.querySelector('.u-slip button').addEventListener('click', async ({ target }) => { await navigator.clipboard.writeText('2231').then(() => { target.textContent = 'Copied 2231'; }, () => { target.textContent = 'Order number: 2231'; }); });
</script>
```

## Checkout form
One page that folds up behind you.
> Build the checkout of a small homeware shop.
- Three parts on one page. Each one folds to a single line when it's done, with a way to change it.
- You don't need an account.
- What you're buying and the total stay in view.
- The last button says exactly what will be paid.
Avoid: a page for every question, asking for a phone number with no reason, a box already ticked.
Done: a returning customer is through in under a minute.
Also: payment form, delivery address
Stage: wide 520
```html
<style>
/*btn*/
/*field*/
.u-pay { display: grid; grid-template-columns: 1fr minmax(0, 20rem); align-items: start; gap: 12px 20px; width: 100%; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-pay form { background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-pay section { position: relative; padding: 16px 22px 18px; }
.u-pay section + section { border-top: 1px solid; }
.u-pay h3 { margin: 0; font-size: 1.75rem; line-height: 1.1; font-weight: 850; letter-spacing: -.05em; }
.u-pay section:not(.now, .done) h3 { color: var(--u-muted); }
.u-pay section p { margin: 2px 90px 0 0; }
.u-pay section:not(.done) p, .u-pay section:not(.done) .change, .u-pay section:not(.now) .fields { display: none; }
.u-pay .change { position: absolute; right: 18px; top: 16px; }
.u-pay .fields { display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px; margin-top: 14px; }
.u-pay .u-field { grid-column: span 6; width: auto; }
.u-pay .half { grid-column: span 3; align-content: end; }
.u-pay .fields .u-btn { grid-column: 1 / -1; justify-self: start; }
.u-pay aside { padding: 18px 20px 20px; border: 1px solid; border-radius: var(--u-r-panel); }
.u-pay aside div { display: flex; gap: 6px; margin-bottom: 14px; }
.u-pay aside svg { width: 72px; border-radius: var(--u-r-control); }
.u-pay aside b { display: block; margin-top: 8px; font-size: 3.5rem; line-height: .85; font-weight: 850; letter-spacing: -.07em; }
@media (max-width: 760px) { .u-pay { grid-template-columns: 100%; } .u-pay aside { order: -1; display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; } .u-pay aside div { margin: 0; } .u-pay aside svg { width: 44px; } .u-pay aside span { display: none; } .u-pay aside b { margin: 0; font-size: 2.25rem; } .u-pay section { padding: 14px 16px 16px; } }
</style>
<div class="u-pay"><form novalidate>
  <section><h3>You</h3><p></p><button type="button" class="u-btn change">Change</button><div class="fields"><div class="u-field"><label for="mail">Email, for the receipt</label><input class="u-input" id="mail" type="email" autocomplete="email" value="priya@example.com" required></div><button type="button" class="u-btn main">Carry on</button></div></section>
  <section><h3>Where to</h3><p></p><button type="button" class="u-btn change">Change</button><div class="fields"><div class="u-field"><label for="name">Name</label><input class="u-input" id="name" autocomplete="name" value="Priya Raman" required></div><div class="u-field half"><label for="line">House and street</label><input class="u-input" id="line" autocomplete="address-line1" required></div><div class="u-field half"><label for="code">Postcode</label><input class="u-input" id="code" autocomplete="postal-code" required></div><button type="button" class="u-btn main">Carry on</button></div></section>
  <section><h3>How to pay</h3><p></p><button type="button" class="u-btn change">Change</button><div class="fields"><div class="u-field"><label for="card">Card number</label><input class="u-input" id="card" inputmode="numeric" autocomplete="cc-number" required></div><div class="u-field half"><label for="till">Ends, month and year</label><input class="u-input" id="till" inputmode="numeric" autocomplete="cc-exp" required></div><div class="u-field half"><label for="back">Three digits on the back</label><input class="u-input" id="back" inputmode="numeric" autocomplete="cc-csc" required></div><button type="button" class="u-btn main">Pay £117.45</button></div></section></form>
  <aside aria-label="Your order"><div></div><span>4 things and postage.<br>With you on Tuesday 29 December</span><b>£117.45</b></aside></div>
<script>
/*goods-js*/
const root = document.querySelector('.u-pay'), parts = [...root.querySelectorAll('section')];
root.querySelector('aside div').innerHTML = ['mug', 'stool', 'candles'].map(goods).join('');
const open = (at, focus) => { parts.forEach((part, i) => { part.classList.toggle('now', i === at); part.classList.toggle('done', i !== at && [...part.querySelectorAll('input')].every(field => field.checkValidity())); }); if (focus) parts[at]?.querySelector('input').focus(); };
parts.forEach((part, i) => {
  part.querySelector('.main').addEventListener('click', () => {
    const fields = [...part.querySelectorAll('input')]; if (!fields.every(field => field.reportValidity())) return;
    part.querySelector('p').textContent = i === 2 ? `Card ending ${fields[0].value.slice(-4)}` : fields.map(field => field.value).join(', ');
    const next = parts.findIndex((other, k) => k > i && !other.classList.contains('done')); open(next < 0 ? parts.length : next, true);
  });
  part.querySelector('.change').addEventListener('click', () => open(i, true));
});
root.querySelector('form').addEventListener('submit', event => { event.preventDefault(); parts.find(part => part.matches('.now'))?.querySelector('.main').click(); });
parts[0].querySelector('p').textContent = 'priya@example.com';
open(1); parts[2].classList.remove('done');
</script>
```

## Card number field
Checks the number before you press pay.
> Build the card fields for a checkout, with a drawing of the card that fills in.
- The digits group themselves in fours, and the cursor stays where you left it.
- The kind of card is worked out from the first digits.
- A mistyped number is caught when you leave the field.
- Going to the security code turns the card over to show where it is.
Avoid: one box for each group of digits, blocking paste, saying "invalid" after three digits.
Done: a number with two digits swapped never gets sent.
Also: credit card, card input, payment card
Stage: 480
```html
<style>
/*field*/
.u-plastic { display: grid; gap: 14px; width: min(20rem, 100%); font: 1rem/1.4 var(--u-font); }
.u-plastic .face { aspect-ratio: 1.586; perspective: 900px; }
.u-plastic .face > div { position: relative; height: 100%; transform-style: preserve-3d; transition: transform .35s ease-out; }
.u-plastic:has(#cvc:focus) .face > div { transform: rotateY(180deg); }
.u-plastic .face span { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box; padding: 20px 22px; color: #fff; background: #17191c; border-radius: 14px; backface-visibility: hidden; }
.u-plastic .face span + span { transform: rotateY(180deg); padding: 26px 0; background: #2745bd; justify-content: start; gap: 18px; }
.u-plastic .face i { display: flex; justify-content: space-between; font-style: normal; font-weight: 600; }
.u-plastic .face b { font: 700 1.3125rem/1 ui-monospace, Menlo, monospace; letter-spacing: -.02em; white-space: pre; }
.u-plastic .stripe { height: 44px; background: #17191c; }
.u-plastic .code { align-self: end; min-width: 3.2em; margin-right: 22px; padding: 9px 12px; color: #17191c; background: #f8b62b; border-radius: 4px; text-align: center; }
.u-plastic .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
</style>
<div class="u-plastic"><div class="face" aria-hidden="true"><div><span><i><em style="font-style: normal">Card</em><svg viewBox="0 0 34 26" width="38"><rect width="34" height="26" rx="4" fill="#f8b62b"/><path d="M0 9h11v8H0M34 9H23v8h11M11 0v26M23 0v26" stroke="#17191c" stroke-width="1.6" fill="none"/></svg></i><b></b><i><em style="font-style: normal">Priya Raman</em><em style="font-style: normal"></em></i></span><span><u class="stripe"></u><b class="code"></b></span></div></div>
  <div class="u-field"><label for="number">Card number</label><input class="u-input" id="number" inputmode="numeric" autocomplete="cc-number" value="4242 4242 4242 4242" aria-describedby="number-note"><p class="u-hint" id="number-note" role="status"></p></div>
  <div class="pair"><div class="u-field"><label for="ends">Ends</label><input class="u-input" id="ends" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" value="09/29"></div><div class="u-field"><label for="cvc">Security code</label><input class="u-input" id="cvc" inputmode="numeric" autocomplete="cc-csc" maxlength="4"></div></div></div>
<script>
const root = document.querySelector('.u-plastic'), [number, ends, code] = root.querySelectorAll('input'), note = root.querySelector('.u-hint'), [kind, , until] = root.querySelectorAll('em'), [shown, back] = root.querySelectorAll('.face b');
const kinds = [['Visa', /^4/], ['Mastercard', /^(5[1-5]|2[2-7])/], ['American Express', /^3[47]/]];
// The last digit of every card number checks the others.
const adds = digits => [...digits].reverse().reduce((sum, d, i) => sum + (i % 2 ? (d * 2 > 9 ? d * 2 - 9 : d * 2) : +d), 0) % 10 === 0;
const group = digits => (/^3[47]/.test(digits) ? digits.replace(/^(.{4})(.{0,6})(.*)$/, '$1 $2 $3') : digits.replace(/(.{4})/g, '$1 ')).trim();
const show = () => {
  const digits = number.value.replace(/\D/g, ''), amex = /^3[47]/.test(digits), name = kinds.find(([, start]) => start.test(digits))?.[0];
  kind.textContent = name ?? 'Card'; shown.textContent = group(digits.padEnd(amex ? 15 : 16, '•')); until.textContent = ends.value; back.textContent = code.value || (amex ? '••••' : '•••');
};
number.addEventListener('input', () => {
  const before = number.value.slice(0, number.selectionStart).replace(/\D/g, '').length, digits = number.value.replace(/\D/g, '').slice(0, 19);
  number.value = group(digits); let at = 0; for (let seen = 0; seen < before && at < number.value.length; at++) seen += /\d/.test(number.value[at]);
  number.setSelectionRange(at, at); note.textContent = ''; number.ariaInvalid = null; show();
});
number.addEventListener('blur', () => { const digits = number.value.replace(/\D/g, ''), wrong = digits && !(digits.length > 12 && adds(digits)); note.classList.toggle('bad', !!wrong); number.ariaInvalid = wrong ? 'true' : null; note.textContent = wrong ? 'One of the digits isn’t right. Check it against the card.' : ''; });
ends.addEventListener('input', event => { const d = ends.value.replace(/\D/g, '').slice(0, 4); ends.value = d.length > 2 || (d.length === 2 && event.inputType !== 'deleteContentBackward') ? `${d.slice(0, 2)}/${d.slice(2)}` : d; show(); });
code.addEventListener('input', () => { code.value = code.value.replace(/\D/g, ''); show(); });
show();
</script>
```

## Promo code
Takes a code, and says what it did.
> Build the place to type a discount code under a total.
- It's a quiet line until you say you have a code.
- When it works, the total changes and the saving is shown next to the code.
- When it doesn't, it says why: ended, not for these things, or no such code.
- It can be taken off again.
Avoid: a big empty box that sends people off to search for codes, "Invalid code", capital letters mattering.
Done: a code that ended in November says so.
Also: coupon, voucher, discount code, gift card
Stage: 360
Needs: all-caps label
```html
<style>
/*btn*/
/*field*/
.u-promo { width: min(19rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-promo .sum { display: flex; justify-content: space-between; align-items: end; margin: 0 0 14px; padding-bottom: 14px; font-size: 3.5rem; line-height: .85; font-weight: 850; letter-spacing: -.07em; border-bottom: 1px solid; }
.u-promo .sum span { font-size: 1.375rem; letter-spacing: -.04em; }
.u-promo form div { display: grid; grid-template-columns: 1fr auto; gap: 6px; }
.u-promo .u-input { text-transform: uppercase; }
.u-promo p { margin: 6px 0 0; }
.u-promo [role="status"] { min-height: 2.8em; }
.u-promo .got { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 10px 10px 10px 14px; background: var(--u-ground); border: 1px dashed; border-radius: var(--u-r-control); }
</style>
<section class="u-promo"><p class="sum"><span>To pay</span><b></b></p><div class="slot"></div><p role="status"></p></section>
<script>
const codes = { HARVEST10: [n => n * .1, 'a tenth off'], POST: [() => 4.95, 'free postage'], SUMMER: 'That one ended on 1 September.', MUGS5: 'That one is only for mugs, and there are none in your basket.' };
const root = document.querySelector('.u-promo'), slot = root.querySelector('.slot'), said = root.querySelector('[role=status]'), before = 76.5, pounds = n => `£${n.toFixed(2)}`;
const total = n => { root.querySelector('.sum b').textContent = pounds(n); };
const ask = (value = '') => {
  total(before);
  slot.innerHTML = '<form><label class="u-label" for="promo">Your code</label><div><input class="u-input" id="promo" autocomplete="off" spellcheck="false"><button class="u-btn">Use it</button></div></form>';
  const field = slot.querySelector('input'); field.value = value;
  slot.querySelector('form').addEventListener('submit', event => {
    event.preventDefault(); const typed = field.value.trim().toUpperCase(), found = codes[typed];
    if (!typed) return; if (!Array.isArray(found)) { said.textContent = found ?? `There’s no code called ${typed}. Check the spelling?`; field.select(); return; }
    const off = found[0](before); total(before - off); said.textContent = `You save ${pounds(off)}.`;
    slot.innerHTML = `<div class="got"><span><b>${typed}</b>, ${found[1]}</span><button type="button" class="u-btn">Take off</button></div>`;
    slot.querySelector('button').addEventListener('click', () => { said.textContent = ''; ask(typed); slot.querySelector('input').focus(); }); slot.querySelector('button').focus();
  });
};
ask('harvest10');
said.textContent = 'Codes work once and don’t mind capitals.';
</script>
```

## Delivery options
Choose a day and a time, with the price in the box.
> Build the choice of delivery times for a homeware shop.
- Days run across and times run down, with a price in every box.
- The cheapest boxes stand out. Full ones say so.
- The choice is repeated below in a whole sentence.
- It works with the arrow keys, like any set of radio buttons.
Avoid: a list of names like "Express Plus", a date with no time, showing the price after the choice.
Done: someone who's home on Wednesday afternoon pays £2.
Also: shipping method, collection
Stage: half 460
```html
<style>
/*btn*/
.u-delivery-slots { width: min(33rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-delivery-slots table { width: 100%; table-layout: fixed; border-spacing: 5px; margin: 0 -5px; box-sizing: content-box; }
.u-delivery-slots th { padding: 4px 0; font-weight: 600; }
.u-delivery-slots thead b { display: block; font-size: 1.875rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; }
.u-delivery-slots tbody th { width: 6rem; text-align: left; }
.u-delivery-slots td { position: relative; height: 58px; padding: 0; text-align: center; font-size: 1.25rem; font-weight: 750; letter-spacing: -.03em; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); box-shadow: inset 0 -3px var(--u-line); }
.u-delivery-slots td.low { color: #17191c; background: var(--u-mark); box-shadow: inset 0 -3px rgb(0 0 0 / .16); }
.u-delivery-slots td.full { font-size: 1rem; font-weight: 400; letter-spacing: 0; background: none; border-style: dashed; box-shadow: none; }
.u-delivery-slots td:has(:checked) { color: var(--u-on-accent); background: var(--u-accent); box-shadow: none; }
.u-delivery-slots td:has(:focus-visible) { outline: 3px solid var(--u-ink); outline-offset: 2px; }
.u-delivery-slots input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.u-delivery-slots p { margin: 14px 0; font-size: 1.125rem; }
@media (max-width: 480px) { .u-delivery-slots tbody th { font-size: .9375rem; } .u-delivery-slots tbody th, .u-delivery-slots thead th:first-child { width: 4.25rem; } .u-delivery-slots thead b { font-size: 1.5rem; } }
</style>
<form class="u-delivery-slots"><table><thead></thead><tbody></tbody></table><p role="status"></p><button type="button" class="u-btn main">Use this time</button></form>
<script>
const days = [['Thu', 24, 'Thursday 24 December'], ['Tue', 29, 'Tuesday 29 December'], ['Wed', 30, 'Wednesday 30 December'], ['Thu', 31, 'Thursday 31 December']], times = { '8 to 12': [6, 4, 4, 0], '12 to 16': [0, 2, 2, 3], '16 to 20': [0, 5, 0, 3] };
const root = document.querySelector('.u-delivery-slots'), low = Math.min(...Object.values(times).flat().filter(Boolean));
root.querySelector('thead').innerHTML = `<tr><th></th>${days.map(([day, date]) => `<th scope="col">${day}<b>${date}</b></th>`).join('')}</tr>`;
root.querySelector('tbody').innerHTML = Object.entries(times).map(([time, prices]) => `<tr><th scope="row">${time}</th>${prices.map((price, i) => price ? `<td class="${price === low ? 'low' : ''}"><input type="radio" name="slot" value="${days[i][2]}, between ${time.replace(' to ', ':00 and ')}:00" data-price="${price}" aria-label="${days[i][2]}, ${time}, £${price}" ${i === 2 && price === low ? 'checked' : ''}>£${price}</td>` : '<td class="full">Full</td>').join('')}</tr>`).join('');
const show = () => { const pick = root.querySelector(':checked'); root.querySelector('p').textContent = `${pick.value}, for £${pick.dataset.price}.`; };
root.addEventListener('change', show); show();
</script>
```

## Order tracking
When it's coming, and where it is now.
> Build the tracking page for a parcel that's out for delivery.
- The largest thing is the hour it will arrive, and it gets narrower as the van gets closer.
- Every house on the way is drawn, with yours picked out.
- It says how many stops are left before you.
- You can say what to do if you're not in, until the van is two stops away.
Avoid: "In transit", a list of depot codes, a map that needs zooming.
Done: you know whether there's time for a bath.
Also: delivery tracking, parcel status
Stage: half 440
```html
<style>
/*btn*/
.u-van { width: min(34rem, 100%); font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-van h3 { margin: 0 0 8px; font-size: clamp(2.5rem, 10.4vw, 4.75rem); line-height: .86; font-weight: 850; letter-spacing: -.07em; white-space: nowrap; }
.u-van p { margin: 0; }
.u-van svg { display: block; width: 100%; margin: 18px 0 20px; overflow: visible; }
.u-van svg .van { transition: translate .6s ease-in-out; }
.u-van div { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
</style>
<section class="u-van"><h3></h3><p role="status"></p><svg viewBox="0 0 540 116" role="img" aria-label="Your street"></svg><div><button type="button" class="u-btn">Leave it with 14</button><button type="button" class="u-btn">Bring it tomorrow</button></div></section>
<script>
const root = document.querySelector('.u-van'), art = root.querySelector('svg'), stops = 8, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const windows = ['13:10 to 14:10', '13:15 to 14:00', '13:20 to 13:55', '13:25 to 13:50', '13:30 to 13:45', '13:32 to 13:42', 'In 5 minutes', 'At the door'];
const house = i => { const yours = i === stops - 1, x = 8 + i * 67, h = [52, 66, 46, 60, 54, 70, 48, 62][i]; return `<path fill="${yours ? '#f2542d' : ['#fff', '#8ecbf5', '#fff', '#d4e7dc'][i % 4]}" stroke="#17191c" stroke-width="1.5" d="M${x} 88V${88 - h}l26-20 26 20v${h}z"/><path fill="#17191c" d="M${x + 20} 88V68h12v20zM${x + 10} ${98 - h}h11v11h-11zm21 0h11v11h-11z"/>${yours ? '' : ''}`; };
art.innerHTML = `${Array.from({ length: stops }, (_, i) => house(i)).join('')}<path d="M0 89h540" stroke="#17191c" stroke-width="3"/><g class="van"><path fill="#2745bd" d="M0 70h34v28H0zM36 78h12l9 10v10H36z"/><circle cx="12" cy="99" r="6.5" fill="#17191c" stroke="#fff" stroke-width="2.5"/><circle cx="45" cy="99" r="6.5" fill="#17191c" stroke="#fff" stroke-width="2.5"/></g>`;
let at = 1;
const show = () => {
  const left = stops - 1 - at; root.querySelector('.van').style.translate = `${8 + at * 67}px 8px`;
  root.querySelector('h3').textContent = windows[at]; root.querySelector('[role=status]').textContent = left > 1 ? `${left} stops before yours. Sunita is driving` : left ? 'You’re next. Sunita is driving' : 'Sunita is outside with a large box';
  for (const button of root.querySelectorAll('button')) if (left < 2) button.disabled = true;
};
root.querySelector('div').addEventListener('click', ({ target }) => { if (!target.matches('button')) return; for (const button of root.querySelectorAll('button')) button.disabled = true; target.textContent = target.textContent.startsWith('Leave') ? 'Sunita will leave it with 14' : 'Coming tomorrow instead'; });
show();
if (!still) setInterval(() => { if (at < stops - 1) { at++; show(); } }, 5000);
</script>
```

## Stock level
How many are left, shown as how many are left.
> Build the shelf of marmalade for a farm shop.
- Every jar that's left is drawn, so the number needs no colour.
- Below five it also says when more are coming.
- Taking one off the shelf changes the number for everyone at once.
- At none, the button offers to write to you.
Avoid: "Hurry, only 2 left!", a made-up number of people looking at it, a green dot that says "In stock".
Done: nobody has to guess what "Low stock" means.
Also: inventory, low stock, availability
Stage: 420
```html
<style>
/*btn*/
.u-stock-level { width: min(19rem, 100%); font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-stock-level svg { display: block; width: 100%; }
.u-stock-level .gone { fill: none; stroke: #17191c; stroke-width: 1.5; stroke-dasharray: 3 5; opacity: .5; }
.u-stock-level h3 { margin: 16px 0 2px; font-size: 2.5rem; line-height: .95; font-weight: 850; letter-spacing: -.06em; }
.u-stock-level p { margin: 0 0 16px; min-height: 2.8em; }
.u-stock-level .u-btn { width: 100%; }
</style>
<section class="u-stock-level"><svg viewBox="0 0 300 176" aria-hidden="true"></svg><h3 role="status"></h3><p></p><button type="button" class="u-btn main"></button></section>
<script>
const root = document.querySelector('.u-stock-level'), places = 10, button = root.querySelector('button');
let left = 4;
const jar = i => { const x = 8 + i % 5 * 59, y = i < 5 ? 8 : 94; return i < left ? `<path fill="#f2542d" d="M${x + 4} ${y + 14}h40q4 0 4 5v38q0 7-7 7H${x + 7}q-7 0-7-7V${y + 19}q0-5 4-5z"/><path fill="#17191c" d="M${x + 4} ${y}h40v12h-40z"/><path fill="#fff3c4" d="M${x} ${y + 28}h48v20H${x}z"/>` : `<path class="gone" d="M${x + 4} ${y}h40v14q4 0 4 5v38q0 7-7 7H${x + 7}q-7 0-7-7V${y + 19}q0-5 4-5z"/>`; };
const show = () => {
  root.querySelector('svg').innerHTML = `${Array.from({ length: places }, (_, i) => jar(i)).join('')}<path d="M0 76h300M0 162h300" stroke="#7b1832" stroke-width="8"/>`;
  root.querySelector('h3').textContent = left ? `${left} ${left === 1 ? 'jar' : 'jars'} left` : 'The shelf is empty';
  root.querySelector('p').textContent = left > 4 ? '£5.50, Seville orange, thick cut' : 'The next ten are cooked on 14 January, when the oranges come.';
  button.textContent = left ? 'Take one, £5.50' : 'Write to me on the 14th';
};
button.addEventListener('click', () => { if (left) { left--; show(); } else { button.textContent = 'We’ll write on the 14th'; button.disabled = true; } });
show();
</script>
```

## Plan usage
How much is left, and whether it will last.
> Build the part of an account page that shows how many texts a shop has left this month.
- The number left is the biggest thing, not the percentage used.
- Every square is one text, so you see the amount and not only the share.
- It works out when they'll run out at today's pace.
- Adding more shows what it costs before you press.
Avoid: a bar that goes red with no advice, "Upgrade now", surprise charges for going over.
Done: the owner knows if there's enough until the new year.
Also: billing, usage limits, quota
Stage: half 460
```html
<style>
/*btn*/
.u-used { display: grid; grid-template-columns: 1fr 1fr; align-items: end; gap: 14px 28px; width: min(34rem, 100%); font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-used b { display: block; margin-left: -.05em; font-size: 7.5rem; line-height: .78; font-weight: 850; letter-spacing: -.08em; }
.u-used p { margin: 14px 0 18px; }
.u-used svg { display: block; width: 100%; }
@media (max-width: 480px) { .u-used { grid-template-columns: 100%; } }
</style>
<section class="u-used"><div><b></b><p role="status"></p><button type="button" class="u-btn main">Add 100 for £3</button></div><svg role="img"></svg></section>
<script>
const root = document.querySelector('.u-used'), sent = 412, today = 23, days = 31, wide = 20;
let all = 500;
const show = () => {
  const lasts = Math.floor(today + (all - sent) / (sent / today)), tall = all / wide, art = root.querySelector('svg');
  root.querySelector('b').textContent = all - sent;
  root.querySelector('p').textContent = `texts left out of ${all}. At this pace ${lasts >= days ? 'that’s enough until they start again on 1 January.' : `they run out on ${lasts} December, and start again on 1 January.`}`;
  art.setAttribute('viewBox', `-.5 -.5 ${wide * 12 - 2} ${Math.ceil(tall) * 12 - 2}`); art.ariaLabel = `${sent} of ${all} sent`;
  const squares = (from, to) => Array.from({ length: to - from }, (_, i) => { const n = from + i; return `M${n % wide * 12} ${Math.floor(n / wide) * 12}h9v9h-9z`; }).join('');
  art.innerHTML = `<path fill="#17191c" d="${squares(0, sent)}"/><path fill="#fff" stroke="#17191c" d="${squares(sent, all)}"/>`;
};
root.querySelector('button').addEventListener('click', () => { all += 100; show(); });
show();
</script>
```

## Reviews
What people who bought it say, sorted by what you want to know.
> Build the reviews of a jumper.
- The average has the number of people next to it.
- Pressing a bar shows only those reviews, the bad ones too.
- Each review says what size they bought and how it fits.
- The most useful comes first, by how many people it helped.
Avoid: five gold stars on everything, "Verified buyer" badges, hiding the ones and twos.
Done: you know which size to order.
Also: star ratings, customer reviews
Stage: wide 480
```html
<style>
/*btn*/
.u-views { display: grid; grid-template-columns: minmax(0, 17rem) 1fr; gap: 20px clamp(28px, 5vw, 64px); width: 100%; font: 1rem/1.45 var(--u-font); color: var(--u-ink); }
.u-views > div > b { display: block; margin-left: -.05em; font-size: 7.5rem; line-height: .78; font-weight: 850; letter-spacing: -.08em; }
.u-views > div > p { margin: 14px 0; }
.u-views .bar { display: grid; grid-template-columns: 1ch 1fr 3ch; align-items: center; gap: 10px; width: 100%; height: 34px; padding: 0; font: 600 1rem/1 var(--u-font); color: inherit; text-align: right; background: none; border: 0; border-radius: 4px; cursor: pointer; }
.u-views .bar i { position: relative; height: 18px; background: var(--u-ground); border: 1px solid; border-radius: 4px; overflow: hidden; }
.u-views .bar i::before { content: ""; position: absolute; inset: 0 auto 0 0; width: calc(var(--n) * 1%); background: var(--u-mark); }
.u-views .bar:is(:hover, [aria-pressed="true"]) i::before { background: var(--u-ink); }
.u-views ul { margin: 0; padding: 0; list-style: none; border-top: 1px solid; }
.u-views li { display: grid; grid-template-columns: 1fr auto; gap: 4px 20px; padding: 16px 0; border-bottom: 1px solid; }
.u-views li h3 { margin: 0; font-size: 1.375rem; line-height: 1.15; letter-spacing: -.04em; }
.u-views li p { grid-column: 1 / -1; max-width: 38rem; margin: 2px 0; }
.u-views li .out { font-weight: 700; }
.u-views li .u-btn { grid-column: 1; justify-self: start; min-height: 38px; }
@media (max-width: 760px) { .u-views { grid-template-columns: 100%; } }
</style>
<section class="u-views"><div><b>4.3</b><p>out of 5, from 214 people</p></div><ul></ul></section>
<script>
const shares = { 5: 118, 4: 61, 3: 19, 2: 9, 1: 7 }, reviews = [[5, 'Runs large', 'I’m usually a 14 and the M is roomy. It has been washed eleven times and still looks new.', 'Bought an M, 171 cm tall', 84], [2, 'Itchy for the first week', 'It got better. I nearly sent it back, so I thought you should know.', 'Bought an L, 180 cm tall', 61], [4, 'My husband has taken it', 'So the sleeves are long enough for him, at 188 cm. I have ordered another.', 'Bought an XL', 37], [3, 'Oat is more yellow than the photo', 'Nice, but it’s the colour of a digestive biscuit.', 'Bought an S in oat, 160 cm tall', 22]];
const root = document.querySelector('.u-views'), list = root.querySelector('ul'), side = root.querySelector('div'), total = Object.values(shares).reduce((a, b) => a + b), liked = new Set();
side.insertAdjacentHTML('beforeend', [5, 4, 3, 2, 1].map(n => `<button type="button" class="bar" aria-pressed="false" data-n="${n}" aria-label="Show the ${shares[n]} reviews that gave ${n}">${n}<i style="--n: ${shares[n] / total * 100}"></i>${shares[n]}</button>`).join(''));
let only = 0;
const show = () => {
  const some = reviews.filter(([n]) => !only || n === only);
  list.innerHTML = some.length ? some.map(([n, title, text, who, helped]) => `<li><h3>${title}</h3><span class="out">${n} out of 5</span><p>${text}</p><p>${who}</p><button type="button" class="u-btn" aria-pressed="${liked.has(title)}">This helped, ${helped + liked.has(title)}</button></li>`).join('') : `<li><h3>No one wrote anything</h3><p>${shares[only]} people gave it ${only} out of 5 and left it at that.</p></li>`;
};
side.addEventListener('click', event => { const bar = event.target.closest('.bar'); if (!bar) return; only = only === +bar.dataset.n ? 0 : +bar.dataset.n; for (const other of side.querySelectorAll('.bar')) other.ariaPressed = +other.dataset.n === only; show(); });
list.addEventListener('click', ({ target }) => { if (!target.matches('button')) return; const title = target.parentElement.querySelector('h3').textContent; liked[liked.has(title) ? 'delete' : 'add'](title); show(); });
show();
</script>
```

## Paywall
Stops in a fair place and asks a fair price.
> Build the point where a local paper asks people to pay.
- The story stops at the end of a paragraph, not in the middle of a word.
- It says how many you've read and when you get more for nothing.
- There are two prices: this story, or all of them.
- After paying, the rest appears where you left off.
Avoid: blurred text, a fade that hides how much is left, "Subscribe" with the price on the next page, a price that goes up later in small print.
Done: people pay £1, read it and don't feel tricked.
Also: upgrade prompt, upsell
Stage: wide 540
```html
<style>
/*btn*/
.u-paywall { width: min(40rem, 100%); font: 1.125rem/1.6 var(--u-font); color: var(--u-ink); }
.u-paywall h2 { margin: 0 0 14px; font-size: clamp(2.25rem, 6vw, 4rem); line-height: .92; font-weight: 850; letter-spacing: -.06em; text-wrap: balance; }
.u-paywall p { margin: 0 0 .9em; }
.u-paywall form { margin-top: 24px; padding: 20px 22px 22px; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); line-height: 1.4; }
.u-paywall form h3 { margin: 0 0 4px; font-size: 1.5rem; line-height: 1.1; letter-spacing: -.045em; }
.u-paywall form div { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 14px 0; }
.u-paywall label { position: relative; padding: 14px 16px 16px; border: 1px solid; border-radius: var(--u-r-control); cursor: pointer; }
.u-paywall label b { display: block; margin-bottom: 4px; font-size: 2.5rem; line-height: .95; font-weight: 850; letter-spacing: -.065em; }
.u-paywall label input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-paywall label:has(:checked) { color: #17191c; background: var(--u-mark); outline: 2px solid var(--u-ink); }
.u-paywall label:has(:focus-visible) { outline: 3px solid var(--u-ink); outline-offset: 3px; }
.u-paywall form footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; font-size: 1rem; }
.u-paywall a { color: inherit; }
@media (max-width: 480px) { .u-paywall form div { grid-template-columns: 100%; } }
</style>
<article class="u-paywall"><h2>The bridge shuts in March. Nobody has told the ducks</h2><p>Forty-one of them live under the third arch, where the water stays open all winter and the baker’s bin is close.</p><p>The council says the work will take nine weeks. It has a plan for the buses, a plan for the school run, and a phone number for anyone with a boat.</p>
  <form><h3>You’ve read your three free ones this month</h3>There are three more on 1 January. Until then:<div><label><input type="radio" name="how" value="Pay £1 and read on" checked><b>£1</b>Just this story</label><label><input type="radio" name="how" value="Pay £5 a month"><b>£5</b>Every story for a month. Stop when you like</label></div><footer><button class="u-btn main">Pay £1 and read on</button><span>Already paying? <a href="/sign-in">Sign in</a></span></footer></form></article>
<script>
const root = document.querySelector('.u-paywall'), form = root.querySelector('form'), pay = form.querySelector('button');
form.addEventListener('change', event => { pay.textContent = event.target.value; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const rest = ['It did not have a plan for the ducks until Tuesday, when Mrs Adeyemi of Mill Lane brought eleven of them to the public meeting in a dog crate.', 'They will be moved to the boating lake on a Sunday, by volunteers, with bread that is not from the bin.'].map(text => Object.assign(document.createElement('p'), { textContent: text, tabIndex: -1 }));
  form.replaceWith(...rest); rest[0].style.outlineColor = 'transparent'; rest[0].focus();
});
</script>
```

## Size guide
One measurement, and it says which one and how it'll feel.
> Build the size help for a jumper, for somebody holding a tape measure and wearing another jumper.
- You give it one number. It gives you a size, and how much room you'd have in it.
- The other sizes say what they'd be like too: too tight, close, easy, roomy.
- The dashed line's you. Pick a size and the jumper changes, and you don't.
- If you're between two, it says so and lets you choose.
- It's on the page, next to the sizes.
Avoid: a window with a table of eleven columns, inches only, "fits true to size".
Done: one jumper's gone out and none have come back.
Also: size chart, fit finder, measurements, sizing help, what size am I
Stage: 640
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-fits h3 { font-size: 2rem; } .u-fits .say { min-height: 2.8em; } @media (max-width: 26rem) { .u-fits h3 { font-size: 1.75rem; } } .u-fits svg { overflow: visible; margin: 8px 0 4px; } .u-fits svg path, .u-fits svg rect { transition: .25s; } .u-fits text { font: 850 18px var(--u-font); fill: #17191c; text-anchor: middle; } .u-fits label, .u-fits .u-range { display: block; } .u-fits label { font-weight: 700; } .u-fits .sizes { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; } .u-fits .sizes .u-btn { --pad: 2px; flex-direction: column; gap: 0; min-height: 58px; } .u-fits .sizes b { font-size: 1.25rem; line-height: 1.1; font-weight: 850; } .u-fits .sizes span { font-size: .9375rem; font-weight: 500; letter-spacing: -.02em; } @media (prefers-reduced-motion: reduce) { .u-fits svg * { transition: none !important; } }
</style>
<section class="u-box u-fits"><h3 role="status"></h3><p class="say"></p><svg viewBox="0 0 300 200" role="img"><path fill="#8ecbf5" stroke="#17191c" stroke-width="3" stroke-linejoin="round"/><rect class="you" y="52" height="138" rx="22" fill="none" stroke="#17191c" stroke-width="2.5" stroke-dasharray="6 6"/><rect class="tape" y="84" height="26" fill="#f8b62b" stroke="#17191c" stroke-width="2.5"/><text x="150" y="103"></text></svg><label>Round your chest<span class="u-range"><input type="range" min="84" max="118" value="97"></span></label><div class="sizes" role="group" aria-label="Sizes"></div></section>
<script>
const sizes = [['S', 'small', 96], ['M', 'medium', 104], ['L', 'large', 112], ['XL', 'extra large', 120]], root = document.querySelector('.u-fits'), slide = root.querySelector('input'), box = root.querySelector('.sizes'), [knit, you, tape] = root.querySelectorAll('svg path, svg rect'); let pick = 1;
const feel = room => room < 0 ? 'Too tight' : room < 6 ? 'Close' : room < 14 ? 'Easy' : 'Roomy', off = s => { const room = s[2] - slide.value; return room < 0 ? 99 : Math.abs(room - 8); }, wide = cm => 60 + (cm - 96) * 1.25;
box.innerHTML = sizes.map(([s, name]) => `<button type="button" class="u-btn" aria-label="${name}"><b>${s}</b><span></span></button>`).join('');
const show = () => { const cm = +slide.value, room = sizes[pick][2] - cm, [a, b] = sizes.toSorted((p, q) => off(p) - off(q)), between = off(b) - off(a) < 2, h = wide(sizes[pick][2]), w = wide(cm); root.querySelector('h3').textContent = between ? 'You’re between two' : `You’re ${/^[ae]/.test(a[1]) ? 'an' : 'a'} ${a[1]}`; root.querySelector('.say').textContent = room < 0 ? 'You’d get it on. You wouldn’t get it off.' : room < 6 ? `${room} cm to spare. It’ll be close, and it won’t go over a shirt.` : room < 14 ? `${room} cm to spare. It’ll go over a shirt.` : `${room} cm to spare. It’ll go over another jumper.`;
  knit.setAttribute('d', `M128 22Q150 42 172 22L${150 + h} 44 ${150 + h + 42} 148 ${150 + h + 16} 158 ${150 + h} 106V192H${150 - h}V106L${150 - h - 16} 158 ${150 - h - 42} 148 ${150 - h} 44z`); for (const r of [you, tape]) { r.setAttribute('x', 150 - w); r.setAttribute('width', w * 2); } root.querySelector('text').textContent = `${cm} cm`; root.querySelector('svg').setAttribute('aria-label', `A ${sizes[pick][1]} jumper on a ${cm} centimetre chest`); slide.parentNode.style.setProperty('--at', (cm - 84) / 34); [...box.children].forEach((b, i) => { b.ariaPressed = i === pick; b.lastChild.textContent = feel(sizes[i][2] - cm); }); };
slide.addEventListener('input', () => { pick = sizes.indexOf(sizes.toSorted((p, q) => off(p) - off(q))[0]); show(); }); box.addEventListener('click', event => { const i = [...box.children].indexOf(event.target.closest('button')); if (i >= 0) { pick = i; show(); } }); show();
</script>
```

## Quantity pricing
Buy more and each one's less, drawn as stairs.
> Build the price of jam jars, for somebody who makes more jam than they meant to.
- The stairs are the price of one jar. The step you're on is yellow.
- Type how many, or press a step to go to where it starts.
- The heading's the whole price, and under it is the price of one.
- When buying more would cost less, it says so. It's got a button that does it.
Avoid: "contact us for bulk pricing", a table of percentages, keeping quiet about the cheaper way.
Done: they've gone from fifty to sixty, and saved a fiver.
Also: bulk pricing, tiered pricing, volume discount, price breaks, wholesale
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-stairs { --w: 32rem; } .u-stairs h3 { font-size: 3rem; line-height: 1; letter-spacing: -.055em; } .u-stairs .each { font-size: 1.125rem; } .u-stairs .steps { display: grid; grid-template-columns: repeat(4, 1fr); align-items: end; margin: 6px 0 14px; } .u-stairs .steps button { display: grid; align-content: start; height: calc(var(--p) * 1.75px); padding: 9px 4px 0; font: inherit; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 0; cursor: pointer; } .u-stairs .steps button + button { margin-left: -2px; } .u-stairs .steps [aria-pressed="true"] { background: #f8b62b; } .u-stairs .steps b { font-size: 1.5rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; } .u-stairs .many { display: grid; grid-template-columns: 1fr 52px 84px 52px; align-items: center; gap: 6px; font-weight: 700; } .u-stairs .many .u-btn { --pad: 0; font-size: 1.5rem; } .u-stairs .many input { font-size: 1.25rem; font-weight: 800; text-align: center; } .u-stairs .tip { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 68px; margin-top: 14px; padding: 10px 12px; color: #17191c; background: #c8dc4b; border: 2px solid; border-radius: 8px; } .u-stairs .tip .u-btn { flex: none; } @media (max-width: 26rem) { .u-stairs .steps button { padding-inline: 0; font-size: .9375rem; letter-spacing: -.02em; } .u-stairs .tip { flex-direction: column; align-items: stretch; min-height: 128px; } }
</style>
<section class="u-box u-stairs"><h3 role="status"></h3><p class="each"></p><div class="steps" role="group" aria-label="Price of one jar"></div><div class="many"><label for="u-many">Jars</label><button type="button" class="u-btn" aria-label="One fewer">−</button><input class="u-input" id="u-many" inputmode="numeric" value="50" maxlength="4"><button type="button" class="u-btn" aria-label="One more">+</button></div><p class="tip"><span></span><button type="button" class="u-btn"></button></p></section>
<script>
const steps = [[1, 90, '1 to 11'], [12, 70, '12 to 59'], [60, 50, '60 to 239'], [240, 40, '240 up']], root = document.querySelector('.u-stairs'), field = root.querySelector('input'), row = root.querySelector('.steps'), tip = root.querySelector('.tip'), money = p => p < 100 ? `${p}p` : `£${(p / 100).toFixed(2).replace('.00', '')}`, on = n => steps.findLastIndex(s => n >= s[0]);
row.innerHTML = steps.map(([, p, name]) => `<button type="button" style="--p: ${p}"><b>${p}p</b>${name}</button>`).join('');
const show = () => { const n = Math.max(1, +field.value.replace(/\D/g, '') || 1), i = on(n), next = steps[i + 1], now = n * steps[i][1], then = next && next[0] * next[1]; root.querySelector('h3').textContent = `${money(now)} for ${n}`; root.querySelector('.each').textContent = `That’s ${steps[i][1]}p a jar.`; [...row.children].forEach((b, j) => { b.ariaPressed = i === j; }); const less = next && then <= now, near = next && next[0] - n; tip.firstChild.textContent = less ? `${next[0]} would be ${money(then)}. That’s ${near} more ${near === 1 ? 'jar' : 'jars'} for ${money(now - then)} less.` : next ? `They’re ${next[1]}p each if you have ${next[0]}.` : 'That’s as cheap as they get.'; tip.lastChild.hidden = !next; tip.lastChild.textContent = next ? `Make it ${next[0]}` : ''; }, set = n => { field.value = Math.min(9999, Math.max(1, n)); show(); }, value = () => +field.value.replace(/\D/g, '') || 1;
field.addEventListener('input', show); field.addEventListener('change', () => set(value())); const [fewer, more] = root.querySelectorAll('.many button'); fewer.addEventListener('click', () => set(value() - 1)); more.addEventListener('click', () => set(value() + 1)); row.addEventListener('click', event => { const i = [...row.children].indexOf(event.target.closest('button')); if (i >= 0) set(steps[i][0]); }); tip.lastChild.addEventListener('click', () => set(steps[on(value()) + 1][0])); show();
</script>
```

## Personalise
Your words on the mug, before you've paid for it.
> Build the way to put a few words on an enamel mug, for a firm that paints them by hand.
- What you type turns up on the mug as you type it, in the letters they'll use.
- It gets smaller to fit, and it says how many letters you've got left.
- The price goes up by the letter. Spaces and dots are free.
- If they can't paint something, it says which and leaves it off.
- It reads the words back before you pay, because nobody else will want it.
Avoid: a proof by email in two days, finding out at the till that it's too long.
Done: Bill's mug says "Not Ruth's".
Also: engraving, custom text, monogram, made to order, product customiser, name on it
Stage: 640
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-mug h3 { font-size: 2rem; } .u-mug svg { margin: 8px 0; } .u-mug text { font: 850 46px var(--u-font); letter-spacing: -.03em; fill: #2745bd; text-anchor: middle; } .u-mug.typed text { font: 700 40px ui-monospace, Menlo, monospace; } .u-mug .how { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 8px 0; } .u-mug .left { min-height: 1.4em; margin-top: 6px; } .u-mug .check { min-height: 2.8em; margin: 4px 0 8px; } .u-mug .check b { font-weight: 850; } .u-mug .main { width: 100%; } @media (max-width: 26rem) { .u-mug h3 { min-height: 2.2em; } }
</style>
<section class="u-box u-mug"><h3 role="status"></h3><svg viewBox="0 0 300 176" role="img"><path fill="none" stroke="#17191c" stroke-width="20" d="M206 50h20q32 0 32 34t-32 34h-20"/><path fill="none" stroke="#fffaf0" stroke-width="14" d="M206 50h20q32 0 32 34t-32 34h-20"/><path fill="#fffaf0" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="M44 12h164v132q0 26-26 26H70q-26 0-26-26z"/><path fill="#2f55e0" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="M44 12h164v16H44z"/><text x="126"></text></svg><input class="u-input" maxlength="14" value="Not Ruth’s" aria-label="What it says" aria-describedby="u-left"><p class="left" id="u-left" role="status"></p><div class="how" role="group" aria-label="Letters"><button type="button" class="u-btn">Painted</button><button type="button" class="u-btn">Typed</button></div><p class="check"></p><button type="button" class="u-btn main"></button></section>
<script>
const root = document.querySelector('.u-mug'), field = root.querySelector('input'), text = root.querySelector('text'), left = root.querySelector('.left'), how = [...root.querySelectorAll('.how button')], buy = root.querySelector('.main'); let made = false;
const show = bad => { const words = field.value.trim(), n = (words.match(/[\p{L}\d]/gu) || []).length, price = 9 + n * .5; root.querySelector('h3').textContent = `£${price.toFixed(2).replace('.00', '')}${n ? `, with ${n} letter${n === 1 ? '' : 's'}` : ' with nothing on it'}`; text.textContent = words; text.style.fontSize = ''; const size = parseFloat(getComputedStyle(text).fontSize), fit = Math.min(size, size * 140 / (text.getComputedTextLength() || 1)); text.style.fontSize = `${fit}px`; text.setAttribute('y', 100 + fit * .35); root.querySelector('svg').setAttribute('aria-label', words ? `A mug that says ${words}` : 'A plain mug'); const room = 14 - field.value.length; left.textContent = bad ? `We can’t paint “${bad}”.` : room ? `Room for ${room} more.` : 'That’s all that’ll fit.'; root.querySelector('.check').innerHTML = words ? 'It’ll say <b></b>. Check it, because we can’t sell it to anybody else.' : 'It’ll be plain. We could sell that to anybody.'; if (words) root.querySelector('.check b').textContent = words; how.forEach((b, i) => { b.ariaPressed = i === +root.classList.contains('typed'); }); buy.textContent = made ? 'We’re painting it' : words ? 'That’s right, make it' : 'Have a plain one'; };
field.addEventListener('input', () => { made = false; const bad = field.value.match(/[^\p{L}\d\s.,’'?&-]/u)?.[0]; if (bad) field.value = field.value.replaceAll(bad, ''); show(bad); }); root.addEventListener('click', event => { const i = how.indexOf(event.target); if (i >= 0) { root.classList.toggle('typed', i === 1); show(); } if (event.target === buy) { made = !made; show(); } }); show(); document.fonts?.ready.then(() => show());
</script>
```

## Return an item
Send it back without an argument.
> Build the returns page for a shop that sells walking boots.
- Tick what's going back and it says what you'll get, as you go.
- The reason's one press. If it's the size, it offers to swap it.
- The ways to send it are listed with what each one costs, nearest first.
- The last day to do it is a real day, and it's at the top.
Avoid: a reason you have to type, a phone number, the cost of posting saved for the last page.
Done: they order from you again.
Also: refund, exchange, send back, returns label, RMA
Stage: half 760
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-back { --w: 29rem; } .u-back h3 + p { margin-top: 4px; } .u-back .things { margin: 14px 0; border-top: 2px solid #17191c; } .u-back .things > li { padding: 10px 0 12px; border-bottom: 2px solid #17191c; } .u-back .things label { display: grid; grid-template-columns: 24px 58px 1fr auto; align-items: center; gap: 12px; font-weight: 700; cursor: pointer; } .u-back .things label svg { background: #fff; border: 2px solid #17191c; border-radius: 9px; } .u-back .things label span { display: block; font-weight: 400; } .u-back .why { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0 0 36px; } .u-back .why .u-btn { --pad: 11px; min-height: 40px; } .u-back .why p { flex: 1 1 100%; } .u-back fieldset { display: grid; margin: 0; padding: 0; border: 0; } .u-back legend { margin-bottom: 4px; font-size: 1rem; font-weight: 650; letter-spacing: 0; } .u-back fieldset label { display: flex; align-items: center; gap: 10px; min-height: 44px; cursor: pointer; } .u-back fieldset b { margin-left: auto; } .u-back .end { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 12px; } .u-back .end b { font-size: 1.25rem; line-height: 1.15; letter-spacing: -.03em; } .u-back .end .u-btn { flex: none; } .u-back .code { padding: 16px; font-size: 2.25rem; font-weight: 850; letter-spacing: .02em; text-align: center; color: #17191c; background: #fff; border: 2px dashed #17191c; border-radius: 10px; }
</style>
<section class="u-box u-back"><h3></h3><p></p><form><ul class="things"></ul><fieldset><legend>How shall we get it?</legend><label><input type="radio" class="u-tick" name="how" value="shop" checked>Leave it at the shop on Mill Lane<b>Free</b></label><label><input type="radio" class="u-tick" name="how" value="post">Post it yourself<b>Free</b></label><label><input type="radio" class="u-tick" name="how" value="van">We’ll come and get it<b>£3</b></label></fieldset><div class="end"><b role="status"></b><button class="u-btn main">Get my code</button></div></form></section>
<script>
const things = [{ name: 'Fell boots', note: 'Size 6, brown', cost: 84, sized: 'a size 7', small: 'a size 5', art: '<path fill="#a4683c" d="M20 12h22l2 24 18 8q8 4 8 14H16q2-22 4-46z"/><path fill="#17191c" d="M14 58h58v7H14z"/><path fill="none" stroke="#f8b62b" d="M27 20h13M28 28h13M30 36h13"/>' }, { name: 'Wool socks', note: 'Two pairs, medium', cost: 18, sized: 'a large', small: 'a small', art: '<path fill="#f8b62b" d="M28 10h20v30L30 62q-8 8-16 0-7-9 2-16l12-10z"/><path fill="#b0300c" d="M28 10h20v9H28zM24 40l12 11-7 12q-8 7-15-1-7-9 2-16z"/>' }, { name: 'Boot wax', note: 'One tin', cost: 7, art: '<ellipse cx="40" cy="50" rx="28" ry="12" fill="#125f3a"/><path fill="#125f3a" d="M12 34h56v16H12z"/><ellipse cx="40" cy="34" rx="28" ry="12" fill="#c8dc4b"/><path fill="none" d="m28 34 8 4 16-9"/>' }].map(t => ({ ...t, go: false, why: '', swap: false }));
let last; const root = document.querySelector('.u-back'), list = root.querySelector('.things'), form = root.querySelector('form'), until = new Date(Date.now() + 23 * 864e5).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }), whys = ['Too small', 'Too big', 'Changed my mind', 'It’s broken']; things[0].go = true;
const say = () => { root.querySelector('h3').textContent = 'What’s coming back?'; root.querySelector('h3 + p').textContent = `You’ve got until ${until}.`; };
const show = focus => { list.innerHTML = things.map((t, i) => `<li><label><input type="checkbox" class="u-tick" data-i="${i}" ${t.go ? 'checked' : ''}><svg viewBox="0 0 80 74" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${t.art}</svg><span><b>${t.name}</b><span>${t.note}</span></span>£${t.cost}</label>${t.go ? `<div class="why" role="group" aria-label="What’s wrong with the ${t.name.toLowerCase()}?">${whys.slice(t.sized ? 0 : 2).map(w => `<button type="button" class="u-btn" data-i="${i}" data-why="${w}" aria-pressed="${t.why === w}">${w}</button>`).join('')}${t.why.startsWith('Too') ? `<button type="button" class="u-btn" data-i="${i}" data-swap aria-pressed="${t.swap}">Swap for ${t.why === whys[0] ? t.sized : t.small}</button>` : t.why === whys[3] ? '<p>Sorry about that. It won’t cost you anything to send.</p>' : ''}</div>` : ''}</li>`).join('');
  const back = things.filter(t => t.go), money = back.filter(t => !t.swap).reduce((n, t) => n + t.cost, 0), swaps = back.filter(t => t.swap).length, post = back.some(t => t.why === whys[3]) ? 0 : new FormData(form).get('how') === 'van' ? 3 : 0, gets = money - post, end = root.querySelector('.end b'); end.textContent = !back.length ? 'Nothing yet' : [swaps && `${swaps === 1 ? 'One' : 'Two'} on the way to you`, gets > 0 ? `£${gets} back` : gets < 0 ? `£${-gets} to pay` : !swaps && 'Nothing to pay'].filter(Boolean).join(', and '); last = [gets > 0 && `£${gets} goes back on your card within three days.`, swaps && `${swaps === 1 ? 'The other one leaves' : 'The others leave'} today.`, gets < 0 && `We’ll take £${-gets} for the van.`].filter(Boolean).join(' '); root.querySelector('.end button').disabled = !back.length; if (focus) list.querySelector(focus)?.focus(); };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const t = things[b.dataset.i], { why } = b.dataset; if (why) { t.why = t.why === why ? '' : why; if (!t.why.startsWith('Too')) t.swap = false; show(`[data-i="${b.dataset.i}"][data-why="${why}"]`); } else { t.swap = !t.swap; show(`[data-i="${b.dataset.i}"][data-swap]`); } });
form.addEventListener('change', event => { const { i } = event.target.dataset; if (i !== undefined) { things[i].go = event.target.checked; show(`input[data-i="${i}"]`); } else show(); });
form.addEventListener('submit', event => { event.preventDefault(); const how = new FormData(form).get('how'); form.hidden = true; root.querySelector('h3').textContent = 'That’s all we need'; root.querySelector('h3 + p').textContent = `${{ shop: 'Show them this code.', post: 'Write this on the parcel.', van: 'Show this to the driver on Thursday.' }[how]} ${last}`; root.insertAdjacentHTML('beforeend', '<div class="done"><p class="code" style="margin: 14px 0">BOOT 417</p><button type="button" class="u-btn">I’ve changed my mind</button></div>'); const undo = root.querySelector('.done button'); undo.focus({ preventScroll: true }); undo.addEventListener('click', () => { root.querySelector('.done').remove(); form.hidden = false; say(); }); }); say(); show();
</script>
```
