---
title: Machines
order: 44
group: Home and devices
intro: Buttons, dials and slots people already know how to use, because they've used the real thing.
ink: marigold
cover: vending-machine 560
---

## Vending machine
Pick, pay, clunk.
> Build the tuck shop screen for a boarding school's app.
- The things are on the shelf, and you press the thing itself.
- The little screen says what it costs and what you still owe.
- It drops as soon as you've paid enough, and gives change in words.
- Empty rows look empty.
Avoid: typing B4 on a keypad, a basket, an item that gets stuck for a joke.
Done: the last packet of crisps goes at 4:02.
Also: snack machine, tuck shop, coin slot, dispenser
Stage: half 580
```html
<style>
/*kit*/
/*btn*/
.u-vend { --w: 27rem; display: grid; grid-template-columns: 1fr 118px; gap: 12px; padding: 14px; color: #17191c; background: #f2542d; border: 4px solid #17191c; border-radius: 16px; } .u-vend .shelf { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px 6px; padding: 10px; background: #fffaf0; border: 3px solid #17191c; border-radius: 9px; } .u-vend .shelf button { min-width: 0; padding: 0; font: 700 1rem/1.3 var(--u-font); color: inherit; background: none; border: 0; border-radius: 6px; cursor: pointer; } .u-vend .shelf button svg { height: 74px; border-bottom: 6px solid #17191c; } .u-vend .shelf [aria-pressed="true"] { background: #ffe08a; } .u-vend .shelf button:disabled { color: #54595f; cursor: default; } .u-vend .tray { height: 76px; background: #17191c; border-radius: 9px; overflow: hidden; } .u-vend .tray svg { height: 68px; margin-top: 8px; } .u-vend .drop { animation: u-vend .5s cubic-bezier(.5, 0, .8, .5); } @keyframes u-vend { from { transform: translateY(-90px); } } .u-vend .pay { display: grid; align-content: start; gap: 8px; } .u-vend .pay p { min-height: 112px; padding: 10px; font-weight: 700; line-height: 1.25; color: #c8dc4b; background: #17191c; border-radius: 9px; }
@media (max-width: 28rem) { .u-vend { grid-template-columns: 1fr; } .u-vend .pay { grid-template-columns: repeat(4, 1fr); order: 1; } .u-vend .pay .u-btn { --pad: 4px; } .u-vend .pay p { grid-column: 1 / -1; min-height: 66px; } .u-vend .tray { order: 2; } }
</style>
<section class="u-box u-vend"><div class="shelf" role="group" aria-label="Shelf"></div><div class="pay"><p role="status"></p></div><div class="tray" aria-hidden="true"></div></section>
<script>
const goods = [['Crisps', 90, 2, '<path fill="#2f55e0" d="M12 8q8 6 13 0t13 0l2 50q-8-5-15 0t-15 0z"/><path fill="#f8b62b" d="M18 26q8-8 15 0-2 14-8 14t-7-14z"/>'], ['Pop', 110, 3, '<path fill="#16794a" d="M14 12h22l3 6v36l-4 5H15l-4-5V18z"/><path stroke="#c8dc4b" d="M11 32q14 10 28-4"/>'], ['Biscuit', 65, 1, '<path fill="#7b1832" d="M6 30h38v20H6z"/><path fill="#f8b62b" d="M6 30l-3 4 3 4-3 4 3 4-3 4M44 30l3 4-3 4 3 4-3 4 3 4M14 36h22v8H14z"/>'], ['Apple', 40, 4, '<path fill="#f2542d" d="M25 28q-16-8-18 8 0 22 14 24h8q14-2 14-24-2-16-18-8z"/><path d="M25 28q0-10 8-12"/>'], ['Bun', 85, 0, ''], ['Water', 75, 2, '<path fill="#8ecbf5" d="M20 6h10v8q8 6 8 14v26q0 5-5 5H17q-5 0-5-5V28q0-8 8-14z"/><path fill="#fff" d="M12 32h26v14H12z"/>']], coins = [[10, '10p'], [20, '20p'], [50, '50p'], [100, '£1']], root = document.querySelector('.u-vend'), shelf = root.querySelector('.shelf'), pay = root.querySelector('.pay'), screen = pay.querySelector('p'), tray = root.querySelector('.tray'); let on = -1, paid = 0, said = 'Pick something';
const cash = p => p < 100 ? `${p}p` : `£${(p / 100).toFixed(2)}`, pic = (art, c = '') => `<svg viewBox="0 0 50 64" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" class="${c}">${art}</svg>`; pay.insertAdjacentHTML('beforeend', coins.map(([v, n]) => `<button type="button" class="u-btn" data-v="${v}">${n}</button>`).join(''));
const show = () => { shelf.innerHTML = goods.map(([name, price, left, art], i) => `<button type="button" data-i="${i}" aria-pressed="${i === on}" aria-label="${name}, ${left ? cash(price) : 'sold out'}" ${left ? '' : 'disabled'}>${pic(left ? art : '')}${left ? cash(price) : 'none left'}</button>`).join(''); screen.textContent = said; };
const settle = () => { if (on < 0) said = paid ? `${cash(paid)} in. Pick something` : 'Pick something'; else { const [name, price] = goods[on]; if (paid < price) said = `${name}, ${cash(price)}. ${paid ? `${cash(price - paid)} to go` : 'Put some money in'}`; else { tray.innerHTML = pic(goods[on][3], 'drop').replaceAll('#17191c', '#fffaf0'); goods[on][2]--; said = `Clunk. ${paid > price ? `${cash(paid - price)} change` : 'Right money, thank you'}`; paid = 0; on = -1; } } show(); };
shelf.addEventListener('click', event => { const i = event.target.closest('button')?.dataset.i; if (i !== undefined) { on = +i; settle(); shelf.children[i].focus(); } }); pay.addEventListener('click', event => { const v = +event.target.dataset.v; if (v) { paid += v; settle(); } }); on = 1; paid = 50; settle();
</script>
```

## Cash machine
How much, in what, and here you are.
> Build the withdrawal screen for a small bank's own machines.
- The keys sit next to the words they belong to.
- You can ask for fives. Somebody has to.
- It gives your card back before your money, so the card goes home.
- One question on the screen at a time.
Avoid: an advert for a loan, "Would you like another service?", a receipt by default.
Done: nobody goes home without their card.
Also: ATM, withdraw, cashpoint, PIN machine
Stage: half 540
```html
<style>
/*kit*/
.u-atm { --w: 27rem; padding: 14px 0 0; background: #cfd4da; border: 4px solid #17191c; border-radius: 14px; color: #17191c; overflow: hidden; } .u-atm h3 { max-width: 13rem; margin: 0 auto; padding: 0 6px; min-height: 2.2em; display: grid; align-content: center; text-align: center; } .u-atm .glass { margin: 0 40px; padding: 14px 0; color: #fff; background: #2745bd; border: 4px solid #17191c; border-radius: 9px; } .u-atm .keys { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 24px; margin: 8px -44px 0; } .u-atm .keys button { display: flex; align-items: center; gap: 14px; min-height: 48px; padding: 0; font: 700 1.125rem/1.15 var(--u-font); text-align: left; color: #fff; background: none; border: 0; cursor: pointer; } .u-atm .keys button::before { content: ""; flex: none; width: 30px; height: 26px; background: #17191c; border: 3px solid #54595f; border-radius: 5px; } .u-atm .keys button:nth-child(even) { flex-direction: row-reverse; text-align: right; } .u-atm .keys button:active::before { background: #f8b62b; } .u-atm .slot { position: relative; height: 128px; margin-top: 14px; background: #8b9097; border-top: 4px solid #17191c; overflow: hidden; } .u-atm .slot::before { content: ""; position: absolute; z-index: 1; left: 50%; top: 14px; width: 200px; height: 14px; translate: -50%; background: #17191c; border-radius: 6px; } .u-atm .slot button { position: absolute; left: 50%; top: 20px; width: 172px; height: 92px; padding: 0; translate: -50%; background: none; border: 0; cursor: pointer; animation: u-atm .5s ease-out; } @keyframes u-atm { from { transform: translateY(-96px); } } .u-atm .slot button:focus-visible { outline: 4px solid #fff; }
</style>
<section class="u-box u-atm"><div class="glass"><h3 role="status"></h3><div class="keys"></div></div><div class="slot"></div></section>
<script>
const root = document.querySelector('.u-atm'), say = root.querySelector('h3'), keys = root.querySelector('.keys'), slot = root.querySelector('.slot'); let amount = 0, step;
const pics = { card: '<rect x="4" y="-10" width="164" height="96" rx="9" fill="#f2542d"/><path fill="#f8b62b" d="M20 14h28v20H20z"/><path stroke-width="6" d="M20 56h74M20 70h44"/>', cash: n => Array.from({ length: Math.min(5, n) }, (_, i) => `<g transform="translate(${i * 4 - 8} ${i * 5 - 14})"><rect x="8" y="-6" width="156" height="78" fill="${amount < 40 ? '#8ecbf5' : '#f8b62b'}"/><circle cx="86" cy="33" r="21" fill="#fffaf0"/><path d="M20 10h22M130 56h22"/></g>`).join('') };
const ask = (text, options) => { say.textContent = text; keys.innerHTML = options.map(o => `<button type="button">${o}</button>`).join(''); }, give = (art, label) => { slot.innerHTML = `<button type="button" aria-label="${label}"><svg viewBox="0 0 172 92" aria-hidden="true" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${art}</svg></button>`; };
const go = (to, note) => { step = to; slot.innerHTML = ''; if (to === 'much') ask('How much would you like?', ['£20', '£40', '£60', '£100']); if (to === 'what') ask(`£${amount}. How do you want it?`, ['Tens', 'Twenties', 'Some fives', 'Go back']); if (to === 'card') { ask('Take your card first', []); give(pics.card, 'Take your card'); } if (to === 'cash') { ask('And here’s your money', []); give(pics.cash(note), `Take £${amount}`); } if (to === 'bye') ask('Mind how you go', ['Another go']); };
keys.addEventListener('click', event => { const t = event.target.textContent; if (!event.target.matches('button')) return; if (step === 'much') { amount = +t.slice(1); go('what'); } else if (step === 'what') { if (t === 'Go back') go('much'); else { root.dataset.notes = amount / { Tens: 10, Twenties: 20, 'Some fives': 10 }[t] + (t === 'Some fives' ? 2 : 0); go('card'); } } else go('much'); (keys.querySelector('button') ?? slot.querySelector('button')).focus(); });
slot.addEventListener('click', event => { if (!event.target.closest('button')) return; go(step === 'card' ? 'cash' : 'bye', +root.dataset.notes); (slot.querySelector('button') ?? keys.querySelector('button')).focus(); }); go('much');
</script>
```

## Fuel pump
Hold it down and watch it go up.
> Build the training screen for a village garage's new pump.
- It runs while you hold the handle, and stops the moment you let go.
- Money is the biggest number, because that's what you're watching.
- You can tell it to stop at twenty pounds.
- When you stop, it says how far that'll get you.
Avoid: numbers that jump, a button you press twice, an advert on the screen.
Done: it stops on £20.01, like always.
Also: petrol pump, gas pump, hold to fill, pump display
Stage: 520
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-petrol { --w: 19rem; } .u-petrol .face { padding: 16px; color: #17191c; background: #16794a; border: 4px solid #17191c; border-radius: 14px 14px 6px 6px; } .u-petrol .face p { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 12px; font-weight: 650; background: #fffaf0; border: 3px solid #17191c; } .u-petrol .face p + p { border-top: 0; } .u-petrol .face b { font-size: 1.5rem; font-weight: 850; letter-spacing: -.04em; } .u-petrol .face p:first-child b { font-size: 2.75rem; line-height: 1; } .u-petrol h3 { min-height: 2.2em; margin: 14px 0 10px; font-size: 1.25rem; } .u-petrol .hold { width: 100%; min-height: 72px; font-size: 1.25rem; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; } .u-petrol label { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; font-weight: 650; }
</style>
<section class="u-box u-petrol"><div class="face"><p>Pounds<b></b></p><p>Litres<b></b></p><p>Pence a litre<b>142.9</b></p></div><h3 role="status">Hold the handle</h3><button type="button" class="u-btn main hold">Hold to fill</button><label>Stop at £20<input type="checkbox" role="switch" class="u-switch"></label></section>
<script>
const root = document.querySelector('.u-petrol'), [money, litres] = root.querySelectorAll('b'), hold = root.querySelector('.hold'), limit = root.querySelector('input'), say = root.querySelector('h3'); let filled = 8.61, on = false, last, began;
const show = () => { money.textContent = (filled * 1.429).toFixed(2); litres.textContent = filled.toFixed(2); }, stop = () => { if (!on) return; on = false; hold.classList.remove('on'); say.textContent = `£${(filled * 1.429).toFixed(2)}. That’ll get you about ${Math.round(filled * 9)} miles`; };
const run = now => { if (!on) return; filled += Math.min(1, (now - began) / 900) * (now - last) / 1000 * 1.1; last = now; if (limit.checked && filled * 1.429 >= 20) { filled = 20.01 / 1.429; show(); stop(); say.textContent = '£20.01. It’s always £20.01'; return; } if (filled >= 48) { filled = 48; show(); stop(); say.textContent = 'Full right up'; return; } show(); requestAnimationFrame(run); };
const start = () => { if (on || filled >= 48) return; on = true; say.textContent = 'Glug, glug, glug'; began = last = performance.now(); requestAnimationFrame(run); }; hold.addEventListener('pointerdown', event => { hold.setPointerCapture(event.pointerId); start(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) hold.addEventListener(t, stop); hold.addEventListener('contextmenu', event => event.preventDefault()); hold.addEventListener('keydown', event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); if (!event.repeat) start(); } }); hold.addEventListener('keyup', stop); show();
</script>
```

## Microwave
Two minutes, then two more.
> Build the control panel for a student kitchen's smart oven.
- You type the time the way you'd say it. 2, 3, 0 is two thirty.
- One big button adds thirty seconds and starts it straight away.
- You can see the thing going round.
- It reminds you to stir it halfway, once.
Avoid: a button for every kind of potato, a clock that blinks 00:00, beeping for ever.
Done: soup is hot in the middle too.
Also: oven timer, keypad, cook timer
Stage: half 460
```html
<style>
/*kit*/
.u-micro { --w: 30rem; display: grid; grid-template-columns: 1.25fr 1fr; gap: 12px; padding: 14px; color: #17191c; background: #fffaf0; border: 4px solid #17191c; border-radius: 14px; } .u-micro .door { position: relative; min-height: 240px; background: #54595f; border: 4px solid #17191c; border-radius: 10px; overflow: hidden; } .u-micro .on .door, .u-micro.on .door { background: #ffe08a; } .u-micro .door svg { position: absolute; inset: 0; height: 100%; } .u-micro .door p { position: absolute; left: 10px; right: 10px; top: 8px; font-weight: 700; color: #fff; } .u-micro.on .door p { color: #17191c; } .u-micro.on .spin { animation: u-micro 2.4s linear infinite; } @keyframes u-micro { 0%, 100% { transform: translateX(-30px); } 50% { transform: translateX(30px); } } .u-micro .screen { padding: 4px 10px 6px; font-size: 2.5rem; line-height: 1; font-weight: 850; letter-spacing: -.04em; text-align: right; color: #c8dc4b; background: #17191c; border-radius: 8px; } .u-micro .keys { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; margin-top: 8px; } .u-micro .keys button { min-width: 0; min-height: 40px; padding: 0; font: 700 1.125rem/1 var(--u-font); color: inherit; background: #fff; border: 2px solid #17191c; border-radius: 7px; cursor: pointer; } .u-micro .keys button:active { background: #f8b62b; } .u-micro .keys .wide { grid-column: 1 / -1; background: #f8b62b; min-height: 46px; } .u-micro .keys small { font: inherit; font-size: 1rem; }
@media (max-width: 26rem) { .u-micro { grid-template-columns: 1fr; } .u-micro .door { min-height: 130px; } }
</style>
<section class="u-box u-micro"><div class="door"><svg viewBox="0 0 200 200" aria-hidden="true" stroke="#17191c" stroke-width="4" stroke-linejoin="round"><ellipse cx="100" cy="158" rx="78" ry="14" fill="#8ecbf5"/><g class="spin"><path fill="#f2542d" d="M62 108h76q-2 44-38 44t-38-44z"/><ellipse cx="100" cy="108" rx="38" ry="9" fill="#f8b62b"/><path fill="none" d="M138 114q20 0 14 16-4 10-20 8"/></g></svg><p role="status">Soup’s in</p></div><div><div class="screen" role="timer"></div><div class="keys"></div></div></section>
<script>
/*clock-js*/
/*note-js*/
const root = document.querySelector('.u-micro'), screen = root.querySelector('.screen'), keys = root.querySelector('.keys'), say = root.querySelector('p'); let typed = '', left = 0, all = 0, timer;
keys.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button">${n}</button>`).join('') + '<button type="button" aria-label="Clear">C</button><button type="button">0</button><button type="button">Go</button><button type="button" class="wide">30 seconds more</button>';
const show = () => { const t = typed.padStart(3, '0'); screen.textContent = timer || left ? clock(left) : `${+t.slice(0, -2)}:${t.slice(-2)}`; root.classList.toggle('on', !!timer); }, halt = text => { clearInterval(timer); timer = null; say.textContent = text; };
const start = () => { if (timer || !left) return; say.textContent = 'Round and round'; timer = setInterval(() => { left--; if (all > 60 && left === Math.round(all / 2)) say.textContent = 'Give it a stir'; if (!left) { halt('Done. It’s hotter than it looks'); [0, .3, .6].forEach(t => note(880, { length: .5, at: audio.currentTime + t })); } show(); }, 1000); };
keys.addEventListener('click', event => { const k = event.target.textContent; if (!event.target.matches('button')) return; note(20, { loud: 0, length: .01 }); if (/^\d$/.test(k)) { if (timer) return; left = 0; typed = (typed + k).slice(-4).replace(/^0+/, ''); } else if (k === 'C') { halt('Soup’s in'); left = 0; typed = ''; } else if (k === 'Go') { if (typed) { const t = typed.padStart(3, '0'); left = all = t.slice(0, -2) * 60 + +t.slice(-2); typed = ''; } start(); } else { left += 30; all = left; typed = ''; start(); } show(); }); typed = '230'; show();
</script>
```

## Lift panel
Which floor, and what's on it.
> Build the lift buttons for a hotel where people get lost.
- Every floor says what's there. Nobody remembers that breakfast is one.
- Pressing two floors goes to the nearest first, like a lift.
- You can see where the lift is while you wait.
- The doors take a moment, and it says so.
Avoid: numbers with no names, a round door-close button that does nothing, an advert.
Done: people stop asking at the desk.
Also: elevator, floor picker, floor buttons, building directory
Stage: half 560
```html
<style>
/*kit*/
.u-lift { --w: 26rem; display: grid; grid-template-columns: 92px 1fr; gap: 14px; } .u-lift h3 { grid-column: 1 / -1; min-height: 2.2em; display: grid; align-content: end; } .u-lift .shaft { position: relative; background: #17191c; border: 4px solid #17191c; border-radius: 8px; overflow: hidden; } .u-lift .car { position: absolute; left: 6px; right: 6px; height: calc(100% / 6 - 6px); bottom: calc(var(--at) * 100% / 6 + 3px); display: grid; grid-template-columns: 1fr 1fr; background: #ffe08a; border-radius: 4px; overflow: hidden; transition: bottom .8s linear; } .u-lift .car i { background: #cfd4da; border: 2px solid #17191c; transition: transform .4s; } .u-lift .open i:first-child { transform: translateX(-78%); } .u-lift .open i:last-child { transform: translateX(78%); } .u-lift ol { display: grid; gap: 6px; } .u-lift button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 52px; padding: 4px 12px 4px 6px; font: 650 1rem/1.15 var(--u-font); text-align: left; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-lift button b { flex: none; display: grid; place-items: center; width: 40px; height: 40px; font-size: 1.375rem; font-weight: 850; background: #fff; border: 3px solid #17191c; border-radius: 50%; } .u-lift [aria-pressed="true"] b { background: #f2542d; } .u-lift .here { background: #ffe08a; }
</style>
<section class="u-box u-lift"><h3 role="status"></h3><div class="shaft" aria-hidden="true"><div class="car open"><i></i><i></i></div></div><ol></ol></section>
<script>
const floors = ['Way out', 'Breakfast', 'Rooms 201 to 240', 'Rooms 301 to 340', 'Somebody’s wedding', 'Roof. Bring a coat'], root = document.querySelector('.u-lift'), list = root.querySelector('ol'), car = root.querySelector('.car'), say = root.querySelector('h3'), name = i => i || 'G', wait = ms => new Promise(done => setTimeout(done, ms)); let at = 2, way = 1, busy = false; const calls = new Set();
list.innerHTML = floors.map((f, i) => `<li><button type="button" data-i="${i}"><b>${name(i)}</b>${f}</button></li>`).reverse().join('');
const show = () => { car.parentNode.style.setProperty('--at', at); for (const b of list.querySelectorAll('button')) { b.ariaPressed = calls.has(+b.dataset.i); b.classList.toggle('here', +b.dataset.i === at); } };
const run = async () => { if (busy) return; busy = true; while (calls.size) { if (calls.has(at)) { calls.delete(at); car.classList.add('open'); say.textContent = `${floors[at]}. Mind the doors`; show(); await wait(1900); continue; } if (car.classList.contains('open')) { car.classList.remove('open'); say.textContent = 'Doors closing'; await wait(600); } const ahead = [...calls].some(c => (c - at) * way > 0); if (!ahead) way = -way; at += way; say.textContent = `Going ${way > 0 ? 'up' : 'down'}`; show(); await wait(820); } busy = false; };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const i = +b.dataset.i; if (i === at && !busy) { say.textContent = 'You’re already here'; return; } if (!calls.delete(i)) calls.add(i); show(); run(); }); say.textContent = 'You’re on two. Where to?'; show();
</script>
```

## Jukebox
Pick a song and watch it get put on.
> Build the music picker for a café with an old jukebox and a new amplifier.
- The songs are on cards, written like somebody typed them.
- What's on is at the top, going round.
- Pick another and it waits its turn, and says how many are before it.
- Every song here really plays, and none of them are long.
Avoid: album covers, a search box, skipping other people's songs.
Done: somebody's put the sad one on again.
Also: song picker, music queue, records, play next
Stage: half 580
```html
<style>
/*kit*/
.u-juke { --w: 27rem; padding: 18px 16px 16px; color: #17191c; background: #7b1832; border: 4px solid #17191c; border-radius: 120px 120px 14px 14px; } .u-juke .now { display: grid; justify-items: center; gap: 8px; margin-bottom: 14px; color: #fff; text-align: center; } .u-juke .now svg { width: 128px; } .u-juke .on svg { animation: u-juke 2s linear infinite; } @keyframes u-juke { to { rotate: 360deg; } } @media (prefers-reduced-motion: reduce) { .u-juke .on svg { animation: none; } } .u-juke .now p { min-height: 1.4em; } .u-juke ul { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .u-juke li button { width: 100%; height: 100%; padding: 8px 8px 9px; font: 700 1rem/1.15 var(--u-font); color: inherit; background: #fffaf0; border: 2px solid #17191c; border-top: 9px solid #f2542d; border-radius: 6px; cursor: pointer; } .u-juke li small { display: block; margin-top: 3px; font: 500 .9375rem/1.2 var(--u-font); } .u-juke li [aria-pressed="true"] { background: #f8b62b; }
</style>
<section class="u-box u-juke"><div class="now"><svg viewBox="0 0 128 128" aria-hidden="true"><circle cx="64" cy="64" r="61" fill="#17191c" stroke="#fffaf0" stroke-width="3"/><g fill="none" stroke="#54595f" stroke-width="2"><circle cx="64" cy="64" r="51"/><circle cx="64" cy="64" r="43"/><path d="M64 16a48 48 0 0 1 42 25" stroke="#cfd4da"/></g><circle cx="64" cy="64" r="24" fill="#f8b62b"/><path stroke="#17191c" stroke-width="4" d="M52 58h24M56 70h16"/><circle cx="64" cy="64" r="4" fill="#17191c"/></svg><h3 role="status"></h3><p></p></div><ul></ul></section>
<script>
/*note-js*/
const songs = [['Window Seat', 'The Commuters', [0, 4, 7, 4, 9, 7, 4, 2]], ['Left My Hat', 'Iris Bell', [12, 11, 7, 4, 5, 4, 0, 0]], ['Two Sugars', 'The Urns', [0, 0, 7, 7, 9, 9, 7, 5]], ['Wet Dog Rag', 'Bill Hatch', [0, 3, 5, 6, 7, 10, 12, 7]]], root = document.querySelector('.u-juke'), now = root.querySelector('.now'), list = root.querySelector('ul'), queue = []; let on = -1;
list.innerHTML = songs.map(([name, by], i) => `<li><button type="button" data-i="${i}">${name}<small>${by}</small></button></li>`).join('');
const show = () => { now.classList.toggle('on', on >= 0); now.querySelector('h3').textContent = on < 0 ? 'It’s quiet in here' : songs[on][0]; now.querySelector('p').textContent = on < 0 ? 'Pick one' : queue.length ? `Then ${songs[queue[0]][0]}${queue.length > 1 ? `, and ${queue.length - 1} more` : ''}` : songs[on][1]; for (const b of list.querySelectorAll('button')) b.ariaPressed = +b.dataset.i === on || queue.includes(+b.dataset.i); };
const play = () => { on = queue.shift() ?? -1; show(); if (on < 0) return; const tune = [...songs[on][2], ...songs[on][2]]; note(20, { loud: 0, length: .01 }); tune.forEach((n, i) => { const at = audio.currentTime + i * .27; note(261.63 * 2 ** (n / 12), { length: .4, loud: .16, at }); if (i % 2 === 0) note(130.81 * 2 ** ((i % 8 < 4 ? 0 : 5) / 12), { length: .3, loud: .12, at }); }); setTimeout(play, tune.length * 270 + 500); };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const i = +b.dataset.i, at = queue.indexOf(i); if (at >= 0) queue.splice(at, 1); else if (i !== on) queue.push(i); if (on < 0) play(); show(); }); show();
</script>
```

## Photocopier
How many, how dark, off it goes.
> Build the copying screen for a village hall's office.
- The page you'll get is there before you print it.
- Darker really makes the picture darker.
- Copies stack up as they come out, and you can stop it.
- It says how many sheets are left in the tray.
Avoid: "Job 0041 queued", a paper-jam joke that isn't, eleven kinds of paper.
Done: forty hymn sheets, all straight.
Also: copier, print, copies, scanner, number of copies
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-copy2 { --w: 28rem; display: grid; grid-template-columns: 150px 1fr; gap: 20px; align-items: start; } .u-copy2 .glass { position: relative; overflow: hidden; background: #fff; border: 3px solid #17191c; } .u-copy2 .glass svg { filter: grayscale(1) brightness(calc(1.75 - var(--dark) * .9)) contrast(calc(.7 + var(--dark) * .9)); } .u-copy2 .glass i { position: absolute; left: 0; right: 0; top: -30px; height: 26px; background: #c8dc4b; } .u-copy2 .go i { animation: u-copy2 .7s linear infinite; } @keyframes u-copy2 { to { top: 100%; } } .u-copy2 .out { position: relative; height: 74px; margin-top: 10px; border-bottom: 6px solid #17191c; } .u-copy2 .out i { position: absolute; left: calc(8% + var(--x) * 1px); bottom: calc(var(--n) * 5px); width: 80%; height: 8px; background: #fff; border: 2px solid #17191c; animation: u-out .3s; } @keyframes u-out { from { transform: translateX(90px); opacity: 0; } } .u-copy2 .count { display: grid; grid-template-columns: 52px 1fr 52px; align-items: center; margin: 12px 0; text-align: center; } .u-copy2 .count b { font-size: 3.5rem; line-height: 1; font-weight: 850; letter-spacing: -.06em; } .u-copy2 .count .u-btn { min-height: 52px; font-size: 1.5rem; } .u-copy2 label { display: block; font-weight: 650; } .u-copy2 .main { width: 100%; min-height: 54px; margin: 10px 0 8px; font-size: 1.125rem; }
@media (max-width: 26rem) { .u-copy2 { grid-template-columns: 96px 1fr; gap: 14px; } }
</style>
<section class="u-box u-copy2"><div><div class="glass"><svg viewBox="0 0 150 200" role="img" aria-label="A lost cat poster" stroke="#17191c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path fill="#f2542d" d="M34 146q-8-54 12-66l-4-28 22 16q12-4 24 0l22-16-4 28q18 14 12 66z"/><path stroke-width="9" d="M60 92h.1M92 92h.1"/><path fill="none" d="M68 108q8 8 16 0M44 104l-20-4M46 112l-20 4M106 104l20-4M104 112l20 4"/><path stroke-width="11" d="M36 22h78"/><path stroke-width="7" d="M30 170h90M48 186h54"/></svg><i></i></div><div class="out" aria-hidden="true"></div></div><div><h3 role="status"></h3><div class="count"><button type="button" class="u-btn" aria-label="One fewer">−</button><b></b><button type="button" class="u-btn" aria-label="One more">+</button></div><label for="u-dark">Darker</label><div class="u-range"><input id="u-dark" type="range" min="0" max="1" step="0.05" value="0.5"></div><button type="button" class="u-btn main"></button><p></p></div></section>
<script>
const root = document.querySelector('.u-copy2'), glass = root.querySelector('.glass'), out = root.querySelector('.out'), [less, more] = root.querySelectorAll('.count button'), dark = root.querySelector('input'), go = root.querySelector('.main'); let n = 8, done = 0, tray = 212, timer;
const show = () => { root.querySelector('.count b').textContent = n; root.querySelector('h3').textContent = timer ? `${done} of ${n}` : done ? `${done} cats, still warm` : 'One cat, how many times?'; go.textContent = timer ? 'Stop' : done ? 'And again' : 'Copy it'; less.disabled = !!timer || n < 2; more.disabled = !!timer || n >= 12; root.querySelector('p:last-child').textContent = `${tray} sheets left in the tray`; glass.classList.toggle('go', !!timer); glass.style.setProperty('--dark', dark.value); dark.parentNode.style.setProperty('--at', dark.value); };
const stop = () => { clearInterval(timer); timer = null; show(); }; less.addEventListener('click', () => { n--; show(); }); more.addEventListener('click', () => { n++; show(); }); dark.addEventListener('input', show);
go.addEventListener('click', () => { if (timer) { stop(); return; } done = 0; out.innerHTML = ''; timer = setInterval(() => { out.insertAdjacentHTML('beforeend', `<i style="--n: ${done}; --x: ${(done * 7) % 11}"></i>`); done++; tray--; if (done >= n) stop(); else show(); }, 700); show(); }); show();
</script>
```

## Bedside clock
What time is it, and can I have nine more minutes?
> Build the bedside clock for an old phone that's got nothing else to do.
- The time is as big as the screen lets it be.
- The bar along the top is the only thing you need half asleep.
- At night it's dim. Pressing the bar lights it for five seconds.
- It tells you how long you've got left to sleep, if you ask.
Avoid: seconds, a white background, news.
Done: it's 2:41 and it says so kindly.
Also: alarm clock, night clock, snooze, digital clock
Stage: half 420
```html
<style>
/*kit*/
/*btn*/
.u-bedside { --w: 28rem; } .u-bedside .top { display: block; width: 78%; height: 40px; margin: 0 auto -6px; padding: 0 0 6px; font: 700 1rem/1 var(--u-font); color: #17191c; background: #cfd4da; border: 4px solid #17191c; border-radius: 12px 12px 0 0; cursor: pointer; } .u-bedside .top:active { translate: 0 5px; } .u-bedside .face { position: relative; padding: 16px 22px 18px; color: #7d6a33; background: #17191c; border: 4px solid #17191c; border-radius: 16px; box-shadow: inset 0 0 0 5px #54595f; transition: color .3s; } .u-bedside .lit { color: #ffd35c; } .u-bedside .face b { display: block; font-size: clamp(5rem, 27vw, 8.5rem); line-height: .95; font-weight: 850; letter-spacing: -.07em; text-align: center; } .u-bedside .face p { display: flex; justify-content: space-between; font-weight: 650; } .u-bedside .feet { display: flex; justify-content: space-between; padding: 0 44px; } .u-bedside .feet i { width: 44px; height: 12px; background: #17191c; border-radius: 0 0 8px 8px; } .u-bedside footer { display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 12px; font-weight: 700; } .u-bedside footer span { min-width: 8.5rem; text-align: center; }
</style>
<section class="u-box u-bedside"><button type="button" class="top">Press me</button><div class="face"><b role="timer"></b><p role="status"></p></div><div class="feet"><i></i><i></i></div><footer><button type="button" class="u-btn" aria-label="Alarm earlier">−</button><span></span><button type="button" class="u-btn" aria-label="Alarm later">+</button></footer></section>
<script>
const root = document.querySelector('.u-bedside'), face = root.querySelector('.face'), bar = root.querySelector('.top'), [less, more] = root.querySelectorAll('footer button'), hm = m => `${m / 60 | 0}:${String(m % 60).padStart(2, '0')}`; let alarm = 7 * 60, lazy = 0, dim;
const now = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }, show = () => { const t = now(), left = (alarm + lazy - t + 1440) % 1440, ring = !left, h = left / 60 | 0; face.querySelector('b').textContent = hm(t); root.querySelector('footer span').textContent = `Alarm ${hm(alarm)}`; bar.textContent = ring ? 'Nine more minutes' : 'Press me'; face.querySelector('p').innerHTML = `<span>${ring ? 'Up you get' : h ? `${h} ${h === 1 ? 'hour' : 'hours'} ${left % 60} to go` : `${left} minutes to go`}</span><span>${lazy ? `${lazy} minutes late` : ''}</span>`; if (ring) face.classList.add('lit'); };
bar.addEventListener('click', () => { if ((alarm + lazy - now()) % 1440 === 0) lazy += 9; face.classList.add('lit'); clearTimeout(dim); dim = setTimeout(() => face.classList.remove('lit'), 5000); show(); }); for (const [b, by] of [[less, -15], [more, 15]]) b.addEventListener('click', () => { alarm = (alarm + by + 1440) % 1440; lazy = 0; show(); }); setInterval(show, 5000); face.classList.add('lit'); dim = setTimeout(() => face.classList.remove('lit'), 5000); show();
</script>
```

## Car dashboard
How fast, how full, and what that light means.
> Build the screen behind the wheel of a small electric van.
- Speed is the big thing. Everything else is smaller and round the side.
- Go over the limit and the sign grows. It doesn't beep.
- Warning lights come with words. "Back door's open" beats a triangle.
- The range is how far you'll get, not a percentage.
Avoid: carbon fibre, two dials nobody needs, blue glow.
Done: a new driver never opens the manual.
Also: speedometer, instrument cluster, dials, EV range
Stage: wide 460
```html
<style>
/*kit*/
/*btn*/
.u-car-dash { --w: 48rem; } .u-car-dash .panel { padding: 14px 18px 8px; color: #fff; background: #17191c; border-radius: 26px 26px 10px 10px; } .u-car-dash .panel svg text { font-family: var(--u-font); font-weight: 850; fill: #fff; } .u-car-dash footer { display: grid; grid-template-columns: auto 1fr 1fr; gap: 10px; align-items: center; margin-top: 12px; } .u-car-dash footer .u-btn { min-height: 60px; font-size: 1.125rem; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
@media (max-width: 34rem) { .u-car-dash .panel { padding: 8px 6px 4px; } .u-car-dash footer { grid-template-columns: 1fr 1fr; } .u-car-dash footer .door { grid-column: 1 / -1; min-height: 44px; } }
</style>
<section class="u-box u-car-dash"><div class="panel"><svg role="img"></svg></div><footer><button type="button" class="u-btn door">Shut the back door</button><button type="button" class="u-btn">Brake</button><button type="button" class="u-btn main">Go</button></footer></section>
<script>
const root = document.querySelector('.u-car-dash'), svg = root.querySelector('svg'), [door, brake, go] = root.querySelectorAll('button'), limit = 30; let speed = 0, miles = 84.3, open = true, foot = 0, last, on = false;
const arc = (cx, cy, r, a, b) => { const p = t => `${cx + r * Math.sin(t)} ${cy - r * Math.cos(t)}`; return `M${p(a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b)}`; };
const draw = () => { const narrow = svg.clientWidth < 480, w = narrow ? 340 : 700, cx = w / 2, from = -2.2, to = 2.2, at = from + speed / 70 * (to - from), over = speed > limit + 1, x = narrow ? 44 : 118; svg.setAttribute('viewBox', `0 0 ${w} 262`); svg.innerHTML = `<g fill="none" stroke-width="16"><path stroke="#3a3f45" d="${arc(cx, 130, 108, from, to)}"/>${speed > .3 ? `<path stroke="${over ? '#f2542d' : '#f8b62b'}" d="${arc(cx, 130, 108, from, at)}"/>` : ''}</g><path stroke="#fff" stroke-width="5" d="${arc(cx, 130, 108, from + limit / 70 * 4.4, from + limit / 70 * 4.4 + .001).replace(/A.*/, '')}L${cx + 88 * Math.sin(from + limit / 70 * 4.4)} ${130 - 88 * Math.cos(from + limit / 70 * 4.4)}"/><text x="${cx}" y="154" font-size="84" text-anchor="middle" letter-spacing="-5">${Math.round(speed)}</text><text x="${cx}" y="182" font-size="18" text-anchor="middle" style="font-weight: 600">miles an hour</text><g transform="translate(${narrow ? w - 34 : w - 118} ${narrow ? 40 : 90}) scale(${over ? 1.25 : narrow ? .85 : 1})"><circle r="${narrow ? 32 : 40}" fill="#fff" stroke="#f2542d" stroke-width="9"/><text y="11" font-size="32" text-anchor="middle" style="fill: #17191c">30</text></g><g transform="translate(${x} ${narrow ? 40 : 76})"><rect x="-34" y="-20" width="62" height="34" rx="6" fill="none" stroke="#fff" stroke-width="4"/><path fill="#c8dc4b" d="M-29-15h${miles / 140 * 52}v24h-${miles / 140 * 52}z"/><path fill="#fff" d="M30-9h6v12h-6z"/><text y="42" font-size="22" text-anchor="middle">${Math.round(miles)}</text><text y="60" font-size="16" text-anchor="middle" style="font-weight: 600">${narrow ? 'miles' : 'miles left'}</text></g><text x="${cx}" y="246" font-size="20" text-anchor="middle" style="fill: ${open ? '#f8b62b' : '#fff'}">${open ? speed > 3 ? 'The back door’s open. Stop' : 'The back door’s open' : over ? 'It’s a 30 along here' : speed > 1 ? 'All good' : 'Ready when you are'}</text>`; svg.ariaLabel = `${Math.round(speed)} miles an hour, ${Math.round(miles)} miles left`; };
const run = now => { const dt = Math.min(.05, (now - last) / 1000); last = now; speed = Math.max(0, Math.min(68, speed + (foot > 0 ? 15 - speed * .14 : foot < 0 ? -34 : -4) * dt)); miles = Math.max(0, miles - speed * dt / 60); draw(); if (speed || foot > 0) requestAnimationFrame(run); else on = false; }, press = way => { foot = way; if (!on) { on = true; last = performance.now(); requestAnimationFrame(run); } };
for (const [b, way] of [[brake, -1], [go, 1]]) { b.addEventListener('pointerdown', () => press(way)); for (const t of ['pointerup', 'pointerleave', 'pointercancel', 'keyup', 'blur']) b.addEventListener(t, () => { foot = 0; }); b.addEventListener('keydown', event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); press(way); } }); b.addEventListener('contextmenu', event => event.preventDefault()); } door.addEventListener('click', () => { open = !open; door.textContent = open ? 'Shut the back door' : 'Open the back door'; draw(); }); new ResizeObserver(draw).observe(root.querySelector('footer'));
</script>
```

## Rotary phone
Put your finger in and pull it round.
> Build the dialler for a museum exhibit about telephones.
- You drag a hole round to the stop and let go, and it runs back by itself.
- Nine takes longer than one, because it does.
- Pressing a number dials it too, for people who can't drag.
- It says who you've got through to.
Avoid: a grid of keys underneath, a ringing sound that won't stop, a wrong number with no word.
Done: a nine-year-old works it out alone.
Also: dial, telephone, dialler, old phone
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
.u-rotary { --w: 23rem; text-align: center; } .u-rotary svg { max-width: 330px; margin: 14px auto; touch-action: none; user-select: none; -webkit-user-select: none; } .u-rotary svg text { font: 800 21px var(--u-font); text-anchor: middle; } .u-rotary .disc { transform-origin: 170px 170px; transform: rotate(var(--turn, 0deg)); } .u-rotary .disc.back { transition: transform var(--long) linear; } .u-rotary [role="button"] { cursor: grab; } .u-rotary [role="button"]:focus-visible { outline: 3px solid transparent; } .u-rotary [role="button"]:focus-visible circle { stroke: #2f55e0; stroke-width: 8; } .u-rotary h3 { min-height: 1.1em; } .u-rotary p { min-height: 1.4em; margin-top: 4px; }
</style>
<section class="u-box u-rotary"><h3 role="status"></h3><p>The Bell’s on 417</p><svg viewBox="0 0 340 340" role="group" aria-label="Dial"></svg><button type="button" class="u-btn">Hang up</button></section>
<script>
/*drag-js*/
const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0], angle = i => 62 - i * 30, most = i => 66 + i * 30, at = (a, r) => [170 + r * Math.sin(a * Math.PI / 180), 170 - r * Math.cos(a * Math.PI / 180)], root = document.querySelector('.u-rotary'), svg = root.querySelector('svg'), say = root.querySelector('h3'); let number = '', busy = false;
svg.innerHTML = `<circle cx="170" cy="170" r="164" fill="#7b1832" stroke="#17191c" stroke-width="6"/><circle cx="170" cy="170" r="146" fill="#fffaf0"/>${digits.map((d, i) => { const [x, y] = at(angle(i), 112); return `<text x="${x}" y="${y + 8}">${d}</text>`; }).join('')}<g class="disc"><path fill="#17191c" fill-opacity=".9" fill-rule="evenodd" d="M24 170a146 146 0 1 0 292 0a146 146 0 1 0-292 0z${digits.map((_, i) => { const [x, y] = at(angle(i), 112); return `M${x - 23} ${y}a23 23 0 1 0 46 0a23 23 0 1 0-46 0z`; }).join('')}"/>${digits.map((d, i) => { const [x, y] = at(angle(i), 112); return `<g role="button" tabindex="0" data-i="${i}" aria-label="${d}"><circle cx="${x}" cy="${y}" r="23" fill="transparent" stroke="#54595f" stroke-width="3"/></g>`; }).join('')}<circle cx="170" cy="170" r="60" fill="#f8b62b" stroke="#17191c" stroke-width="5"/><text x="170" y="178">Bell 212</text></g><path fill="#cfd4da" stroke="#17191c" stroke-width="4" stroke-linejoin="round" d="M${at(126, 84).join(' ')}L${at(122, 158).join(' ')}L${at(131, 158).join(' ')}z"/>`; const disc = svg.querySelector('.disc');
const show = () => { say.textContent = number.length === 3 ? { 417: 'The Bell. Nobody’s picking up', 999: 'What’s the matter?', 212: 'You’ve rung yourself' }[number] ?? 'Wrong number. Say sorry' : number || 'Dial something'; }, spin = (deg, long) => { disc.classList.toggle('back', long > 0); disc.style.setProperty('--long', `${long}ms`); disc.style.setProperty('--turn', `${deg}deg`); };
const add = i => { if (number.length > 2) number = ''; number += digits[i]; }, back = (deg, i) => { busy = true; spin(0, deg * 4); setTimeout(() => { busy = false; if (i !== undefined) add(i); show(); }, deg * 4); }, dial = i => { if (busy) return; busy = true; spin(most(i), 350); setTimeout(() => back(most(i), i), 380); };
const turnOf = event => { const b = svg.getBoundingClientRect(); return Math.atan2(event.clientX - b.x - b.width / 2, -(event.clientY - b.y - b.height / 2)) * 180 / Math.PI; }; let held, deg, last;
drag(svg, event => { const now = turnOf(event); deg = Math.max(0, Math.min(most(held), deg + ((now - last + 540) % 360 - 180))); last = now; spin(deg, 0); }, down => { const g = down.target.closest('[role="button"]'); if (!g || busy) return false; held = +g.dataset.i; deg = 0; last = turnOf(down); }, () => { if (deg < 6) dial(held); else back(deg, deg > most(held) - 14 ? held : undefined); });
svg.addEventListener('keydown', event => { const i = digits.indexOf(+event.key); if (/^\d$/.test(event.key)) dial(i); if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); dial(+event.target.dataset.i); } }); root.querySelector('button').addEventListener('click', () => { number = ''; show(); }); show();
</script>
```

## Typewriter
No going back. Only over the top.
> Build the writing page for people who can't stop editing.
- Letters land where the paper is, and the paper moves, not you.
- Backspace goes back a space. It doesn't rub anything out.
- A bell rings six letters before the end of the line.
- The page can be copied as ordinary text when you're done.
Avoid: a fake keyboard to press, a wobble that hurts to read, sound you can't stop.
Done: a first draft actually gets finished.
Also: writing mode, distraction-free writing, monospace, draft
Stage: half 540
```html
<style>
/*kit*/
/*btn*/
.u-type { --w: 27rem; } .u-type .roll { position: relative; height: 250px; overflow: hidden; background: #cfd4da; border: 4px solid #17191c; border-bottom: 0; border-radius: 12px 12px 0 0; } .u-type .paper { position: absolute; left: 50%; bottom: 34px; width: 25em; padding: 26px 0 3px 1em; font: 600 19px/1.5 ui-monospace, Menlo, Consolas, monospace; color: #17191c; background: #fffdf5; border: 2px solid #17191c; border-bottom: 0; transform: translateX(calc(var(--col) * -1ch - 1em)); transition: transform .06s; white-space: pre; box-sizing: border-box; } .u-type .paper p { min-height: 1.5em; } .u-type .paper s { position: relative; text-decoration: none; } .u-type .paper s b { position: absolute; left: 0; font-weight: 600; } .u-type .roll::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 34px; background: #17191c; } .u-type .roll::before { content: ""; position: absolute; z-index: 1; left: 50%; bottom: 30px; width: 1.2ch; height: 5px; font: 19px ui-monospace, monospace; background: #f2542d; } .u-type .roll:focus-within { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-type textarea { position: absolute; z-index: 2; inset: 0; width: 100%; height: 100%; font-size: 16px; opacity: 0; resize: none; cursor: text; } .u-type .body { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 14px; color: #17191c; background: #8ecbf5; border: 4px solid #17191c; border-radius: 0 0 22px 22px; font-weight: 650; }
</style>
<section class="u-box u-type"><div class="roll"><div class="paper" aria-hidden="true"></div><textarea aria-label="Type here. Nothing can be deleted" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></div><div class="body"><span role="status">Press the paper and type</span><button type="button" class="u-btn">Copy it</button></div></section>
<script>
/*note-js*/
const root = document.querySelector('.u-type'), paper = root.querySelector('.paper'), box = root.querySelector('textarea'), say = root.querySelector('[role="status"]'), wide = 24, page = [[]]; let col = 0;
const put = c => { const line = page.at(-1); while (line.length < col) line.push(' '); if (c !== ' ') line[col] = (line[col] ?? '').trim() + c; else line[col] ??= ' '; col++; if (col === wide - 6) { note(1760, { length: .5, loud: .12 }); say.textContent = 'Ding. End of the line coming'; } if (col >= wide) back(); }, back = () => { page.push([]); col = 0; say.textContent = `Line ${page.length}`; };
const show = () => { paper.replaceChildren(...page.slice(-7).map(line => { const p = document.createElement('p'); for (const cell of line) { const s = document.createElement('s'); s.textContent = cell[0] ?? ' '; for (const c of cell.slice(1)) { const b = document.createElement('b'); b.textContent = c; s.append(b); } p.append(s); } return p; })); paper.style.setProperty('--col', col); };
const type = text => { for (const c of text) if (c === '\n') back(); else put(c); }; box.addEventListener('beforeinput', event => { event.preventDefault(); if (event.inputType.startsWith('delete')) { col = Math.max(0, col - 1); say.textContent = 'Back a space. Type over it'; } else if (event.inputType === 'insertLineBreak' || event.inputType === 'insertParagraph') back(); else type((event.data ?? event.dataTransfer?.getData('text') ?? '').slice(0, 400)); show(); });
root.querySelector('button').addEventListener('click', async () => { const text = page.map(l => l.map(c => c.at(-1)).join('').trimEnd()).join('\n'); try { await navigator.clipboard.writeText(text); say.textContent = 'Copied'; } catch { say.textContent = 'Couldn’t copy that'; } }); type('Dear Margaret,\nThank you for the ham.\nIt was salty'); show();
</script>
```

## Kitchen scales
Pour until it says stop.
> Build the weighing step for a baking app with a clever scale.
- You hold to pour, and the needle goes round like the one your nan had.
- The amount you want is marked on the dial before you start.
- A bit over is fine, and it says so. Baking isn't chemistry. It nearly is.
- "Zero it" lets you weigh the next thing on top.
Avoid: a bare number, a beep, grams to two decimal places.
Done: the flour goes in once.
Also: weight, tare, weighing, dial scale, measure
Stage: 540
```html
<style>
/*kit*/
/*btn*/
.u-weigh { --w: 19rem; text-align: center; } .u-weigh svg { max-width: 290px; margin: 0 auto; } .u-weigh svg text { font: 800 16px var(--u-font); text-anchor: middle; } .u-weigh h3 { min-height: 2.2em; margin: 8px 0 10px; } .u-weigh footer { display: grid; grid-template-columns: 1fr auto; gap: 8px; } .u-weigh .main { min-height: 60px; font-size: 1.125rem; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
</style>
<section class="u-box u-weigh"><svg viewBox="0 0 290 300" aria-hidden="true"></svg><h3 role="status"></h3><footer><button type="button" class="u-btn main"></button><button type="button" class="u-btn">Zero it</button></footer></section>
<script>
const jobs = [['flour', 225, '#fffaf0'], ['sugar', 175, '#f78fb3'], ['butter', 110, '#f8b62b']], root = document.querySelector('.u-weigh'), svg = root.querySelector('svg'), [pour, zero] = root.querySelectorAll('button'), say = root.querySelector('h3'); let job = 0, grams = 0, under = 0, on = false, last;
const spot = (g, r) => { const a = g / 500 * Math.PI * 2; return `${145 + r * Math.sin(a)} ${196 - r * Math.cos(a)}`; };
const show = () => { const [name, want, k] = jobs[job], all = under + grams, off = grams - want; svg.innerHTML = `<g stroke="#17191c" stroke-width="4" stroke-linejoin="round"><path fill="${k}" d="M${145 - 30 - Math.min(62, all * .22)} 56q${30 + Math.min(62, all * .22)} ${-Math.min(66, all * .3)} ${60 + Math.min(124, all * .44)} 0z"/><path fill="#8ecbf5" d="M34 52h222q-8 38-60 38H94q-52 0-60-38z"/><path fill="#cfd4da" d="M128 90h34v18h-34z"/><path fill="#f2542d" d="M58 296 42 176a104 104 0 0 1 206 0l-16 120z"/><circle cx="145" cy="196" r="82" fill="#fffaf0"/></g><path stroke="#16794a" stroke-width="13" fill="none" d="M${spot(want - 8, 71)}A71 71 0 0 1 ${spot(want + 8, 71)}"/>${Array.from({ length: 20 }, (_, i) => `<path stroke="#17191c" stroke-width="${i % 4 ? 2 : 4}" d="M${spot(i * 25, 78)}L${spot(i * 25, i % 4 ? 71 : 66)}"/>`).join('')}${[0, 100, 200, 300, 400].map(g => { const [x, y] = spot(g, 51).split(' '); return `<text x="${x}" y="${+y + 6}">${g}</text>`; }).join('')}<path stroke="#f2542d" stroke-width="6" stroke-linecap="round" d="M${spot(grams + 250, 16)}L${spot(grams, 62)}"/><circle cx="145" cy="196" r="8" fill="#17191c"/>`; say.textContent = !grams ? `${want} grams of ${name}` : on ? off < -30 ? `${Math.round(grams)} grams` : off < 0 ? 'Nearly, nearly' : 'Stop!' : off < -5 ? `${Math.round(-off)} more to go` : off < 6 ? 'Spot on' : off < 26 ? `${Math.round(off)} over. It’ll be fine` : `${Math.round(off)} over. Take some out`; pour.textContent = `Hold to pour the ${name}`; zero.textContent = job < 2 && grams >= want - 5 ? 'Next thing' : 'Zero it'; };
const run = now => { if (!on) return; grams = Math.min(480, grams + (now - last) / 1000 * 75); last = now; show(); requestAnimationFrame(run); }, start = () => { if (!on) { on = true; last = performance.now(); requestAnimationFrame(run); } }, stop = () => { if (on) { on = false; show(); } };
pour.addEventListener('pointerdown', event => { pour.setPointerCapture(event.pointerId); start(); }); for (const t of ['pointerup', 'pointercancel', 'blur', 'keyup']) pour.addEventListener(t, stop); pour.addEventListener('contextmenu', event => event.preventDefault()); pour.addEventListener('keydown', event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); start(); } }); zero.addEventListener('click', () => { if (job < 2 && grams >= jobs[job][1] - 5) { under += grams; job++; } grams = 0; show(); }); grams = 148; show();
</script>
```

## Gumball machine
Turn the handle, see what you get.
> Build the thank-you page for people who've filled in a boring form.
- You turn the handle, or press it, and one rolls out.
- They're really in there. Take one and there's one fewer.
- Each colour is something, and it says what.
- You can keep going until they've all gone. Nobody's counting.
Avoid: a prize you have to claim, confetti, a jackpot.
Done: people finish the form for it.
Also: random pick, capsule machine, surprise, lucky dip
Stage: 560
```html
<style>
/*kit*/
.u-gum { --w: 18rem; text-align: center; } .u-gum svg { max-width: 260px; margin: 0 auto 6px; overflow: visible; } .u-gum .handle { cursor: pointer; transform-origin: 130px 268px; transition: transform .7s; } .u-gum .handle:focus-visible { outline: 3px solid transparent; } .u-gum .handle:focus-visible circle { stroke: #2f55e0; stroke-width: 7; } .u-gum .out { animation: u-gum .6s cubic-bezier(.5, 0, .7, 1.4); } @keyframes u-gum { from { transform: translateY(-60px); } } .u-gum h3 { min-height: 2.2em; }
</style>
<section class="u-box u-gum"><svg viewBox="0 0 260 360"></svg><h3 role="status">Go on, turn it</h3></section>
<script>
const inks = { '#f2542d': 'Red. You get to choose the music', '#2f55e0': 'Blue. Someone else does the washing up', '#f8b62b': 'Yellow. Finish early on Friday', '#f78fb3': 'Pink. A biscuit, any biscuit', '#c8dc4b': 'Green. That one’s just nice to look at' }, root = document.querySelector('.u-gum'), svg = root.querySelector('svg'), say = root.querySelector('h3'), balls = []; let turns = 0, out = '';
for (let row = 0; row < 7; row++) for (let i = 0; i < 9; i++) { const x = 34 + i * 24 + (row % 2) * 12, y = 186 - row * 20; if (Math.hypot(x - 130, y - 110) < 82) balls.push([x, y, Object.keys(inks)[(row * 3 + i * 2 + (i * row) % 3) % 5]]); }
const show = () => { svg.innerHTML = `<g stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="#f2542d" d="M96 18h68v14H96z"/><circle cx="130" cy="112" r="96" fill="#dcefff"/>${balls.map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="13" fill="${k}" stroke-width="3"/>`).join('')}<path fill="none" stroke="#fff" stroke-width="8" d="M62 82q10-28 34-40"/><path fill="#f2542d" d="M66 200h128l14 148H52z"/><path fill="#17191c" d="M100 310h60v38h-60z"/></g>${out ? `<g class="out"><circle cx="130" cy="332" r="14" fill="${out}" stroke="#17191c" stroke-width="3"/></g>` : ''}<g class="handle" role="button" tabindex="0" aria-label="Turn the handle" style="transform: rotate(${turns * 180}deg)" stroke="#17191c" stroke-width="4"><circle cx="130" cy="268" r="32" fill="#cfd4da"/><rect x="96" y="259" width="68" height="18" rx="9" fill="#fffaf0"/></g>`; };
const turn = () => { if (!balls.length || root.dataset.busy) { say.textContent = balls.length ? say.textContent : 'All gone'; return; } root.dataset.busy = 1; turns++; out = ''; svg.querySelector('.handle').style.transform = `rotate(${turns * 180}deg)`; svg.querySelector('.out')?.remove(); say.textContent = 'Clunk, rattle'; setTimeout(() => { const i = Math.random() * balls.length | 0, [x0, y0, k] = balls[i]; out = k; balls.splice(i, 1); let x = x0, y = y0; for (;;) { const above = balls.filter(b => b[1] < y && y - b[1] < 21 && Math.abs(b[0] - x) < 13)[0]; if (!above) break; const [ax, ay] = above; above[0] = x; above[1] = y; x = ax; y = ay; } show(); say.textContent = inks[k]; svg.querySelector('.handle').focus({ preventScroll: true }); delete root.dataset.busy; }, 750); };
svg.addEventListener('click', event => { if (event.target.closest('.handle')) turn(); }); svg.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); turn(); } }); show();
</script>
```

## Combination lock
Three wheels, and it pops open.
> Build the "open your locker" step for a swimming pool's app.
- You roll the wheels with a finger, a mouse wheel or the arrow keys.
- It opens by itself the moment it's right. There's no button.
- The number you were given is still on the screen.
- Shutting it scrambles the wheels, as you should.
Avoid: typing a code into boxes, a red shake when you're halfway there, a limit on goes.
Done: wet hands open it first time.
Also: padlock, number wheels, passcode, code lock
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-padlock { --w: 17rem; text-align: center; } .u-padlock .lock { position: relative; padding-top: 104px; } .u-padlock .lock > svg { position: absolute; left: 50%; top: 0; width: 170px; translate: -50%; transition: translate .25s cubic-bezier(.3, 1.8, .6, 1); } .u-padlock .open > svg { translate: -50% -26px; } .u-padlock .body { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; padding: 20px 18px; background: #f2542d; border: 4px solid #17191c; border-radius: 16px 16px 40px 40px; } .u-padlock .wheel { height: 118px; overflow: hidden; background: #17191c; border: 3px solid #17191c; border-radius: 10px; touch-action: none; cursor: ns-resize; } .u-padlock .wheel:focus-visible { outline: 4px solid #2f55e0; outline-offset: 1px; } .u-padlock .wheel span { display: grid; place-items: center; height: 56px; font-size: 2.5rem; line-height: 1; font-weight: 850; color: #8b9097; transform: translateY(calc(-28px + var(--slip, 0px))); } .u-padlock .wheel span:nth-child(2) { color: #17191c; background: #fffaf0; } .u-padlock h3 { margin-top: 14px; min-height: 1.1em; } .u-padlock p { margin: 4px 0 10px; }
</style>
<section class="u-box u-padlock"><div class="lock"><svg viewBox="0 0 170 130" aria-hidden="true"><path fill="none" stroke="#17191c" stroke-width="30" d="M28 130V74a57 57 0 0 1 114 0v56"/><path fill="none" stroke="#cfd4da" stroke-width="20" d="M28 130V74a57 57 0 0 1 114 0v56"/></svg><div class="body"></div></div><h3 role="status"></h3><p>Locker 31, code 7 2 9</p><button type="button" class="u-btn">Shut it</button></section>
<script>
/*drag-js*/
const code = [7, 2, 9], root = document.querySelector('.u-padlock'), lock = root.querySelector('.lock'), body = root.querySelector('.body'), shut = root.querySelector('button'); let nums = [7, 0, 4], open = false;
body.innerHTML = nums.map((_, i) => `<div class="wheel" tabindex="0" role="spinbutton" aria-label="Wheel ${i + 1}" aria-valuemin="0" aria-valuemax="9"><span></span><span></span><span></span></div>`).join(''); const wheels = [...body.children];
const show = () => { wheels.forEach((w, i) => { [...w.children].forEach((s, k) => { s.textContent = (nums[i] + k + 9) % 10; }); w.setAttribute('aria-valuenow', nums[i]); }); open = nums.every((n, i) => n === code[i]); lock.classList.toggle('open', open); const right = nums.filter((n, i) => n === code[i]).length; root.querySelector('h3').textContent = open ? 'Open. Towel’s on the left' : right === 2 ? 'One more' : 'Roll the wheels'; shut.hidden = !open; };
const roll = (i, by) => { if (open) return; nums[i] = (nums[i] + by + 10) % 10; show(); }; wheels.forEach((w, i) => { let from; drag(w, event => { const steps = Math.trunc((from - event.clientY) / 40); if (steps) { roll(i, Math.sign(steps)); from -= Math.sign(steps) * 40; } w.style.setProperty('--slip', `${open ? 0 : Math.max(-24, Math.min(24, event.clientY - from))}px`); }, down => { from = down.clientY; w.focus({ preventScroll: true }); }, () => w.style.setProperty('--slip', '0px')); w.addEventListener('keydown', event => { const by = { ArrowUp: -1, ArrowDown: 1 }[event.key], to = { ArrowLeft: -1, ArrowRight: 1 }[event.key]; if (by) { event.preventDefault(); roll(i, by); } if (to) wheels[i + to]?.focus(); if (/^\d$/.test(event.key) && !open) { nums[i] = +event.key; show(); wheels[i + 1]?.focus(); } }); let spun = 0; w.addEventListener('wheel', event => { event.preventDefault(); if (event.timeStamp - spun > 90) { spun = event.timeStamp; roll(i, Math.sign(event.deltaY)); } }, { passive: false }); });
shut.addEventListener('click', () => { nums = [3, 8, 1]; show(); wheels[0].focus(); }); show();
</script>
```

## Pull cord
Tug it, click, light.
> Build the bathroom light for a smart-home app that's trying to be normal.
- You pull the cord down and it clicks at the bottom, not before.
- Let go and it springs back up.
- The whole room changes, so you know which way it is without reading.
- Pressing it, or the space bar, does the same thing.
Avoid: a sliding switch, a glow, a colour temperature.
Done: guests can find it in the dark.
Also: light switch, lamp, pull switch, on and off, toggle
Stage: 440
```html
<style>
/*kit*/
.u-cord { --w: 20rem; } .u-cord .room { position: relative; height: 320px; overflow: hidden; background: #1c2f4a; border: 4px solid #17191c; border-radius: 14px; } .u-cord .on { background: #ffe9a8; } .u-cord .room > svg { height: 100%; } .u-cord .wall { opacity: .3; } .u-cord .on .wall { opacity: 1; } .u-cord button { position: absolute; right: 38px; top: 0; width: 56px; height: calc(150px + var(--pull, 0px)); padding: 0; background: none; border: 0; cursor: grab; touch-action: none; } .u-cord button.up { transition: height .25s cubic-bezier(.3, 2, .6, 1); } .u-cord button::before { content: ""; position: absolute; left: 50%; top: 0; bottom: 34px; margin-left: -2px; border-left: 4px solid #fff; } .u-cord .on button::before { border-color: #17191c; } .u-cord button::after { content: ""; position: absolute; left: 50%; bottom: 0; width: 24px; height: 38px; margin-left: -12px; background: #f2542d; border: 4px solid #17191c; border-radius: 12px 12px 8px 8px; } .u-cord button:focus-visible { outline: 3px solid transparent; } .u-cord button:focus-visible::after { outline: 4px solid #2f55e0; outline-offset: 2px; } .u-cord h3 { margin-top: 12px; }
</style>
<section class="u-box u-cord"><div class="room"><svg viewBox="0 0 320 320" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><g class="wall" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path stroke="#17191c33" stroke-width="2" d="M0 170h320M0 210h320M40 130v40M120 130v40M200 130v40M280 130v40M80 170v40M160 170v40M240 170v40M0 130h320"/><path fill="#fff" d="M18 226h190q0 56-42 60H60q-42-4-42-60z"/><path fill="#fff" d="M10 214h206v14H10z"/><path d="M62 286v14M164 286v14"/><path fill="none" stroke-width="6" d="M40 214v-52q0-16 16-16t16 16"/><path fill="#f8b62b" d="M124 212q-16-4-12-18 4-10 16-8 4-16 18-12t8 18l14-4q0 22-22 24z"/><path fill="#f2542d" d="m152 182 12 2-10 6z"/><path d="M144 182h.1"/><rect x="26" y="26" width="74" height="84" fill="#8ecbf5"/><path d="M63 26v84M26 68h74"/></g></svg><button type="button" role="switch" aria-label="Bathroom light"></button></div><h3 role="status"></h3></section>
<script>
/*drag-js*/
/*note-js*/
const root = document.querySelector('.u-cord'), room = root.querySelector('.room'), cord = root.querySelector('button'); let on = false, armed = true, moved = 0;
const show = () => { room.classList.toggle('on', on); cord.ariaChecked = on; root.querySelector('h3').textContent = on ? 'There’s the duck' : 'It’s dark in here'; }, flip = () => { on = !on; note(on ? 900 : 600, { length: .05, loud: .2, kind: 'square' }); show(); };
drag(cord, (event, down) => { const y = Math.max(0, event.clientY - down.clientY); moved = Math.max(moved, y); cord.style.setProperty('--pull', `${y < 60 ? y : 60 + (y - 60) * .15}px`); if (y > 52 && armed) { armed = false; flip(); } }, () => { armed = true; moved = 0; cord.classList.remove('up'); }, () => { cord.classList.add('up'); cord.style.setProperty('--pull', '0px'); });
cord.addEventListener('click', event => { if (event.detail && moved > 4) return; cord.classList.add('up'); cord.style.setProperty('--pull', '46px'); setTimeout(() => cord.style.setProperty('--pull', '0px'), 140); flip(); }); show();
</script>
```

## Emergency stop
One big red thing, and it means it.
> Build the stop control for a bakery's bread line.
- It works on the press, not on letting go.
- Nothing asks if you're sure. You can be sure afterwards.
- Starting again takes a twist, so nobody does it by leaning.
- It says when it stopped and who pressed it.
Avoid: the same red as everything else, a menu, "Confirm emergency?"
Done: it stops before the thumb does.
Also: e-stop, kill switch, panic button, halt, safety stop
Stage: half 520
```html
<style>
/*kit*/
.u-stop { --w: 28rem; } .u-stop .belt { height: 116px; overflow: hidden; background: #8ecbf5; border: 4px solid #17191c; border-radius: 12px 12px 0 0; } .u-stop .belt svg { height: 100%; } .u-stop .belt .loaves { animation: u-stop 1.8s linear infinite; } .u-stop .off .loaves { animation-play-state: paused; } @keyframes u-stop { to { transform: translateX(110px); } } @media (prefers-reduced-motion: reduce) { .u-stop .belt .loaves { animation-duration: 12s; } } .u-stop .plate { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 20px; padding: 16px 18px; color: #17191c; background: #f8b62b; border: 4px solid #17191c; border-top: 0; border-radius: 0 0 12px 12px; } .u-stop button { position: relative; width: 132px; height: 132px; padding: 0; background: #d63a12; border: 5px solid #17191c; border-radius: 50%; box-shadow: 0 14px 0 #17191c; cursor: pointer; touch-action: none; rotate: var(--twist, 0deg); } .u-stop button::before { content: ""; position: absolute; inset: 24px; border: 6px solid #fff; border-color: #fff transparent; border-radius: 50%; } .u-stop .in { box-shadow: 0 3px 0 #17191c; margin-top: 11px; margin-bottom: -11px; } .u-stop button:focus-visible { outline: 4px solid #2f55e0; outline-offset: 6px; } .u-stop .plate { min-height: 176px; }
</style>
<section class="u-box u-stop"><div class="belt"><svg viewBox="0 0 440 108" preserveAspectRatio="xMidYMax slice" aria-hidden="true" stroke="#17191c" stroke-width="4" stroke-linejoin="round"><g class="loaves" fill="#e0a458"></g><path fill="#54595f" d="M-6 84h452v30H-6z"/><g fill="#cfd4da"><circle cx="40" cy="98" r="9"/><circle cx="130" cy="98" r="9"/><circle cx="220" cy="98" r="9"/><circle cx="310" cy="98" r="9"/><circle cx="400" cy="98" r="9"/></g></svg></div><div class="plate"><button type="button" aria-label="Stop"></button><div role="status"><h3></h3><p></p></div></div></section>
<script>
const root = document.querySelector('.u-stop'), button = root.querySelector('button'), belt = root.querySelector('.belt'), title = root.querySelector('h3'), text = root.querySelector('p'); let stopped = false, from = null, twist = 0; root.querySelector('.loaves').innerHTML = [-1, 0, 1, 2, 3, 4].map(i => `<path d="M${i * 110 + 12} 84V60q0-26 38-26t38 26v24zM${i * 110 + 36} 44v14M${i * 110 + 52} 42v14M${i * 110 + 68} 46v12"/>`).join('');
const show = () => { belt.classList.toggle('off', stopped); button.classList.toggle('in', stopped); button.ariaLabel = stopped ? 'Twist to start again. Press the right arrow three times' : 'Stop'; title.textContent = stopped ? 'Stopped' : 'The bread’s going'; text.textContent = stopped ? `By you, at ${root.dataset.at}. Twist it to the right to start again.` : 'Hit it if anything looks wrong.'; }, halt = () => { stopped = true; root.dataset.at = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }); show(); }, set = deg => { twist = Math.max(0, Math.min(90, deg)); button.style.setProperty('--twist', `${twist}deg`); if (twist >= 80) { stopped = false; from = null; twist = 0; button.style.setProperty('--twist', '0deg'); show(); } };
const angle = event => { const b = button.getBoundingClientRect(); return Math.atan2(event.clientY - b.y - b.height / 2, event.clientX - b.x - b.width / 2) * 180 / Math.PI; }; let last;
button.addEventListener('pointerdown', event => { if (!stopped) { halt(); return; } button.setPointerCapture(event.pointerId); from = true; last = angle(event); }); button.addEventListener('pointermove', event => { if (!from) return; const now = angle(event); set(twist + ((now - last + 540) % 360 - 180)); last = now; }); for (const t of ['pointerup', 'pointercancel']) button.addEventListener(t, () => { from = null; if (stopped) set(0); }); button.addEventListener('keydown', event => { if ((event.key === ' ' || event.key === 'Enter') && !stopped) { event.preventDefault(); halt(); } if (event.key === 'ArrowRight' && stopped) { event.preventDefault(); set(twist + 30); } }); show();
</script>
```

## Crossing button
Press it, wait, look, walk.
> Build the road safety game for a primary school's website.
- Pressing lights up "Wait", so you know it heard you.
- The lights change in the real order, and the car stops.
- The green man has a countdown, and it says look anyway.
- Pressing it eleven times does exactly what once does.
Avoid: a car that nearly hits you, points, skipping the amber.
Done: the class shouts "wait!" at the screen.
Also: pedestrian crossing, traffic light, walk button, wait light
Stage: half 540
```html
<style>
/*kit*/
.u-cross2 { --w: 28rem; } .u-cross2 > svg { border: 4px solid #17191c; border-radius: 12px 12px 0 0; } .u-cross2 .car { transition: transform 1.4s cubic-bezier(.3, .6, .4, 1); } .u-cross2 .box { display: grid; grid-template-columns: 112px 1fr; align-items: center; gap: 18px; min-height: 148px; padding: 14px 16px; color: #17191c; background: #f8b62b; border: 4px solid #17191c; border-top: 0; border-radius: 0 0 12px 12px; } .u-cross2 button { display: grid; justify-items: center; gap: 8px; padding: 10px 0 12px; font: 850 1.25rem/1 var(--u-font); color: #8b9097; background: #17191c; border: 0; border-radius: 12px; cursor: pointer; } .u-cross2 button::after { content: ""; width: 60px; height: 60px; background: #cfd4da; border: 5px solid #fff; border-radius: 50%; } .u-cross2 button:active::after { background: #8b9097; } .u-cross2 .lit { color: #f8b62b; } .u-cross2 button:focus-visible { outline: 4px solid #2f55e0; outline-offset: 2px; }
</style>
<section class="u-box u-cross2"><svg viewBox="0 0 440 210" role="img" aria-label="A road with a crossing"></svg><div class="box"><button type="button">WAIT</button><div role="status"><h3></h3><p></p></div></div></section>
<script>
const root = document.querySelector('.u-cross2'), svg = root.querySelector('svg'), button = root.querySelector('button'), wait = ms => new Promise(done => setTimeout(done, ms)); let busy = false;
svg.innerHTML = '<path fill="#8ecbf5" d="M0 0h440v210H0z"/><path fill="#c8dc4b" d="M0 92h440v30H0z"/><path fill="#54595f" d="M0 120h440v90H0z"/><path fill="#fff" d="M214 122h20v88h-20zM250 122h20v88h-20zM286 122h20v88h-20zM322 122h20v88h-20z"/><g class="car" stroke="#17191c" stroke-width="4" stroke-linejoin="round"><path fill="#f2542d" d="M14 176v-22q0-8 12-10l14-24h62l22 24 28 6q8 2 8 12v14z"/><path fill="#dcefff" d="M46 142l8-14h20v14zM82 142v-14h16l12 14z"/><circle cx="46" cy="178" r="14" fill="#17191c"/><circle cx="126" cy="178" r="14" fill="#17191c"/></g><path stroke="#17191c" stroke-width="8" d="M196 122V60M368 122V60"/><rect x="178" y="6" width="36" height="92" rx="9" fill="#17191c"/><circle class="r" cx="196" cy="24" r="11"/><circle class="a" cx="196" cy="52" r="11"/><circle class="g" cx="196" cy="80" r="11"/><rect x="342" y="16" width="52" height="86" rx="9" fill="#17191c"/><g class="man"></g>'; const car = svg.querySelector('.car');
const lamp = on => { for (const [k, c] of [['r', '#f2542d'], ['a', '#f8b62b'], ['g', '#7ed957']]) svg.querySelector(`.${k}`).setAttribute('fill', on.includes(k) ? c : '#3a3f45'); }, man = (go, left = '') => { svg.querySelector('.man').innerHTML = `<g fill="none" stroke="${go ? '#7ed957' : '#f2542d'}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(${left ? 358 : 368} 58)"><circle cy="-24" r="4"/><path d="${go ? 'M0-12v18M0 6l-9 20M0 6l10 18M-10 2 0-10l11 9' : 'M0-12v18M-4 6v22M4 6v22M-9-10V8M9-10V8'}"/></g>${left ? `<text x="382" y="66" text-anchor="middle" fill="#7ed957" style="font: 850 22px var(--u-font)">${left}</text>` : ''}`; }, say = (a, b) => { root.querySelector('h3').textContent = a; root.querySelector('p').textContent = b; };
const reset = () => { lamp('g'); man(false); button.classList.remove('lit'); car.style.transition = 'none'; car.style.transform = 'translateX(-170px)'; void car.getBoundingClientRect(); car.style.transition = ''; car.style.transform = 'translateX(-60px)'; say('Press the button', 'And look both ways while you wait.'); busy = false; };
button.addEventListener('click', async () => { if (busy) { say('It heard you', 'Pressing it again won’t hurry it.'); return; } busy = true; button.classList.add('lit'); say('Wait', 'The car’s still coming.'); await wait(2200); lamp('a'); car.style.transform = 'translateX(8px)'; await wait(1300); lamp('r'); say('Wait', 'It’s stopping. Wait for the man.'); await wait(1300); button.classList.remove('lit'); say('You can go', 'Look anyway.'); for (let n = 6; n; n--) { man(true, n); await wait(1000); } man(false); say('Stay there now', 'Too late for this one.'); await wait(1100); lamp('ra'); await wait(1000); lamp('g'); car.style.transform = 'translateX(460px)'; await wait(1500); reset(); }); reset();
</script>
```

## Engine telegraph
Say what you want, and wait for them to say it back.
> Build the order control for a paddle steamer that still runs on Sundays.
- You push the handle to an order, and a bell goes down below.
- The second hand is the engine room. It moves when they've done it.
- Until the two agree, it says you're waiting.
- Orders are words: slow, half, full.
Avoid: a percentage, a slider that acts before anyone's answered, a tick with no name.
Done: nobody says "I thought you meant".
Also: ship controls, two-way confirm, order and answer, speed lever
Stage: half 520
```html
<style>
/*kit*/
.u-ship { --w: 25rem; text-align: center; } .u-ship svg { touch-action: none; cursor: grab; } .u-ship svg:focus-visible { outline: 3px solid #2f55e0; outline-offset: 4px; border-radius: 20px; } .u-ship svg text { font: 800 17px var(--u-font); text-anchor: middle; } .u-ship .them { transform-origin: 200px 200px; transition: transform .8s cubic-bezier(.4, 1.4, .6, 1); } .u-ship h3 { margin-top: 10px; } .u-ship p { min-height: 1.4em; margin-top: 4px; }
</style>
<section class="u-box u-ship"><svg viewBox="0 -18 400 280" tabindex="0" role="slider" aria-label="Order" aria-valuemin="0" aria-valuemax="6"></svg><h3 role="status"></h3><p></p></section>
<script>
/*drag-js*/
/*note-js*/
const orders = [['Full', 'astern', 'Full astern'], ['Half', 'astern', 'Half astern'], ['Slow', 'astern', 'Slow astern'], ['Stop', '', 'Stop'], ['Slow', 'ahead', 'Slow ahead'], ['Half', 'ahead', 'Half ahead'], ['Full', 'ahead', 'Full ahead']], root = document.querySelector('.u-ship'), svg = root.querySelector('svg'), at = i => (i - 3) * 27, spot = (a, r) => [200 + r * Math.sin(a * Math.PI / 180), 200 - r * Math.cos(a * Math.PI / 180)]; let mine = 3, theirs = 3, loose = null, wait;
const wedge = i => { const a = at(i) - 13.5, b = at(i) + 13.5; return `M${spot(a, 86).join(' ')}L${spot(a, 180).join(' ')}A180 180 0 0 1 ${spot(b, 180).join(' ')}L${spot(b, 86).join(' ')}A86 86 0 0 0 ${spot(a, 86).join(' ')}z`; };
svg.innerHTML = `<circle cx="200" cy="200" r="192" fill="#f8b62b" stroke="#17191c" stroke-width="5"/>${orders.map((o, i) => { const [x, y] = spot(at(i), 146); return `<path data-i="${i}" d="${wedge(i)}" stroke="#17191c" stroke-width="3"/><text x="${x}" y="${y + (o[1] ? -2 : 6)}" transform="rotate(${at(i)} ${x} ${y})">${o[0]}${o[1] ? `<tspan x="${x}" dy="18" style="font-weight: 600">${o[1]}</tspan>` : ''}</text>`; }).join('')}<g class="me"><g fill="none"><path stroke="#17191c" stroke-width="17" d="M200 200v-86${wedge(3)}"/><path stroke="#cfd4da" stroke-width="9" d="M200 200v-86${wedge(3)}"/></g><circle cx="200" cy="10" r="20" fill="#7b1832" stroke="#17191c" stroke-width="5"/></g><g class="them"><path fill="#f2542d" stroke="#17191c" stroke-width="4" stroke-linejoin="round" d="m200 112 16 32h-32z"/></g><circle cx="200" cy="200" r="46" fill="#fffaf0" stroke="#17191c" stroke-width="5"/>`;
const show = () => { svg.querySelector('.me').setAttribute('transform', `rotate(${loose ?? at(mine)} 200 200)`); svg.querySelector('.them').style.transform = `rotate(${at(theirs)}deg)`; svg.querySelectorAll('[data-i]').forEach((p, i) => p.setAttribute('fill', i === mine ? '#fff' : i < 3 ? '#f9c9b9' : i > 3 ? '#cfe6c0' : '#fffaf0')); const same = mine === theirs; root.querySelector('h3').textContent = orders[mine][2]; root.querySelector('p').textContent = same ? mine === 3 ? 'Engines stopped. They’re having a tea' : 'They’ve done it' : 'Waiting for the engine room'; svg.setAttribute('aria-valuenow', mine); svg.setAttribute('aria-valuetext', orders[mine][2]); };
const order = i => { i = Math.max(0, Math.min(6, i)); if (i !== mine) { mine = i; note(1320, { length: .5, loud: .15 }); clearTimeout(wait); wait = setTimeout(() => { theirs = mine; note(990, { length: .7, loud: .15 }); show(); }, 1700); } show(); }, aim = event => { const b = svg.getBoundingClientRect(), k = 400 / b.width; loose = Math.max(-84, Math.min(84, Math.atan2((event.clientX - b.x) * k - 200, Math.max(1, 200 - (event.clientY - b.y) * k)) * 180 / Math.PI)); show(); }; drag(svg, aim, aim, () => { const i = Math.round(loose / 27) + 3; loose = null; order(i); });
svg.addEventListener('keydown', event => { const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: 1, ArrowDown: -1 }[event.key]; if (by) { event.preventDefault(); order(mine + by); } }); mine = theirs = 4; show();
</script>
```

## Walkie-talkie
Hold it, talk, let go, listen.
> Build the staff radio for a small music festival.
- You can only talk while you're holding it. Letting go is "over".
- It says whose turn it is, because two at once is nothing.
- What they said stays written down, for when there's a drum.
- The channel's a name: gate, stage, toilets.
Avoid: a call screen, a mute button, channel numbers.
Done: the toilets get sorted in one message.
Also: push to talk, radio, intercom, hold to talk, PTT
Stage: 580
```html
<style>
/*kit*/
.u-walkie { --w: 16.5rem; } .u-walkie .set { position: relative; margin-top: 62px; padding: 18px; color: #17191c; background: #16794a; border: 4px solid #17191c; border-radius: 20px; } .u-walkie .set::before { content: ""; position: absolute; left: 26px; bottom: 100%; width: 18px; height: 62px; background: #17191c; border-radius: 9px 9px 0 0; } .u-walkie .lamp { position: absolute; right: 26px; top: -22px; width: 26px; height: 20px; background: #54595f; border: 4px solid #17191c; border-bottom: 0; border-radius: 12px 12px 0 0; } .u-walkie .me .lamp { background: #f2542d; } .u-walkie .them .lamp { background: #c8dc4b; } .u-walkie .glass { min-height: 146px; padding: 10px 12px; background: #c8dc4b; border: 4px solid #17191c; border-radius: 10px; } .u-walkie .glass p { font-weight: 650; line-height: 1.25; } .u-walkie .glass h3 { margin-bottom: 6px; } .u-walkie .rooms { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin: 12px 0; } .u-walkie .rooms button { min-height: 44px; padding: 0; font: 650 1rem/1 var(--u-font); color: #17191c; background: #fffaf0; border: 3px solid #17191c; border-radius: 9px; cursor: pointer; } .u-walkie .rooms [aria-pressed="true"] { background: #f8b62b; } .u-walkie .talk { width: 100%; height: 104px; font: 850 1.375rem/1.1 var(--u-font); letter-spacing: -.03em; color: #fff; background: #17191c; border: 0; border-radius: 14px; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; } .u-walkie .me .talk { background: #b0300c; } .u-walkie :is(.talk, .rooms button):focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
</style>
<section class="u-box u-walkie"><div class="set"><i class="lamp"></i><div class="glass" role="status"><h3></h3><p></p></div><div class="rooms" role="group" aria-label="Channel"></div><button type="button" class="talk">Hold to talk</button></div></section>
<script>
/*note-js*/
const rooms = { Gate: ['Gate', ['There’s a man here with a goat. Is he on the list? Over.', 'He says the goat’s with the band. Over.']], Stage: ['Stage', ['We need a bigger table and a smaller drummer. Over.', 'Found the drummer. Forget the table. Over.']], Loos: ['The loos', ['Don’t send anyone else. Over.', 'It’s fine now. We won’t talk about it. Over.']] }, root = document.querySelector('.u-walkie'), set = root.querySelector('.set'), talk = root.querySelector('.talk'), row = root.querySelector('.rooms'); let on = 'Gate', said = { Gate: 0, Stage: 0, Loos: 0 }, state = '', wait;
row.innerHTML = Object.keys(rooms).map(k => `<button type="button">${k}</button>`).join('');
const show = () => { const [name, lines] = rooms[on]; set.className = `set ${state}`; root.querySelector('h3').textContent = state === 'me' ? 'You’re on' : state === 'wait' ? 'Crackle' : name; root.querySelector('.glass p').textContent = state === 'me' ? 'Say what you want, then let go.' : state === 'wait' ? `${name} heard you.` : lines[Math.max(0, said[on] - 1) % 2]; talk.textContent = state === 'me' ? 'Let go when you’re done' : 'Hold to talk'; for (const b of row.children) b.ariaPressed = b.textContent === on; };
const start = () => { if (state === 'me') return; clearTimeout(wait); note(880, { length: .08, loud: .1, kind: 'square' }); state = 'me'; show(); }, stop = () => { if (state !== 'me') return; note(660, { length: .08, loud: .1, kind: 'square' }); state = 'wait'; show(); wait = setTimeout(() => { said[on]++; state = 'them'; note(740, { length: .08, loud: .1, kind: 'square' }); show(); wait = setTimeout(() => { state = ''; show(); }, 3500); }, 1500); };
talk.addEventListener('pointerdown', event => { talk.setPointerCapture(event.pointerId); start(); }); for (const t of ['pointerup', 'pointercancel', 'blur', 'keyup']) talk.addEventListener(t, stop); talk.addEventListener('contextmenu', event => event.preventDefault()); talk.addEventListener('keydown', event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); start(); } }); row.addEventListener('click', event => { if (event.target.matches('button')) { on = event.target.textContent; state = ''; clearTimeout(wait); show(); } }); show();
</script>
```

## Print layers
A morning's printing, one layer at a time.
> Build the progress screen for the 3D printer in a school library.
- You see the thing itself, as far as it's got, with an outline of the rest.
- Slide back down to look at any layer, and it says what went on there.
- It says when it'll be done, as a time.
- Stopping asks first, because there's no carrying on from half a duck.
Avoid: a temperature graph, a percentage on its own, a stop button next to the pause.
Done: somebody notices the spaghetti before the reel runs out.
Also: 3D printer, print progress, layer preview, slicer, job progress
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-print-layers { --w: 29rem; } .u-print-layers > svg { margin-bottom: 14px; border: 2px solid #17191c; border-radius: 12px; } .u-print-layers > p { min-height: 2.8em; margin-top: 4px; } .u-print-layers .head { transition: transform .5s; } .u-print-layers .busy { animation: u-print-layers 1.7s ease-in-out infinite alternate; } @keyframes u-print-layers { from { transform: translateX(-44px); } to { transform: translateX(52px); } } .u-print-layers .slide { position: relative; } .u-print-layers .slide > i { position: absolute; top: 2px; left: calc(14px + var(--at) * (100% - 28px)); width: 4px; height: 12px; margin-left: -2px; background: #b0300c; } .u-print-layers footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; } .u-print-layers footer b { flex: 1 1 100%; }
</style>
<section class="u-box u-print-layers"><svg viewBox="0 0 440 280" aria-hidden="true"></svg><h3 role="status"></h3><p></p><div class="slide"><div class="u-range"><input type="range" min="1" max="180" aria-label="Layer"></div></div><footer></footer></section>
<script>
const duck = 'M96 244Q64 226 72 186L58 158Q92 172 134 164 152 158 158 138 146 118 156 96 172 66 206 70 244 74 248 108L288 118Q292 130 246 134 244 150 256 160 306 176 304 212 300 236 286 244z', root = document.querySelector('.u-print-layers'), svg = root.querySelector('svg'), slide = root.querySelector('input'), foot = root.querySelector('footer'), all = 180; let made = 112, look = null, state = 'going';
svg.innerHTML = `<defs><pattern id="u-lay" width="8" height="5" patternUnits="userSpaceOnUse"><path fill="#f8b62b" d="M0 0h8v5H0z"/><path stroke="#17191c" stroke-opacity=".45" stroke-width="1.2" d="M0 4.4h8"/></pattern><clipPath id="u-done"><rect x="0" width="440" height="300"/></clipPath></defs><path fill="#fffaf0" d="M0 0h440v280H0z"/><path fill="#cfd4da" stroke="#17191c" stroke-width="3" d="M22-4h20v256H22zM398-4h20v256h-20z"/><path fill="#17191c" d="M8 246h424v14H8z"/><path fill="#7b1832" stroke="#17191c" stroke-width="3" d="M50 236h340v10H50z"/><g transform="translate(24 -8)"><path fill="none" stroke="#17191c" stroke-width="2" stroke-dasharray="5 6" d="${duck}"/><g clip-path="url(#u-done)"><path fill="url(#u-lay)" stroke="#17191c" stroke-width="3.5" stroke-linejoin="round" d="${duck}"/><circle cx="208" cy="100" r="6" fill="#17191c"/></g></g><g class="head" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#cfd4da" d="M14-52h412v14H14z"/><g class="busy"><path fill="#2f55e0" d="M186-66h52v40h-52z"/><path fill="#f8b62b" d="M200-26h24l-8 20h-8z"/><path fill="none" d="M212-66q-6-60 40-90"/></g></g>`;
const at = n => 244 - n / all * 174, clock = n => { const m = 9 * 60 + 5 + Math.round(n * 2.2), h = Math.floor(m / 60) % 12 || 12; return `${h}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'am' : 'pm'}`; }, notes = { 1: 'The first one stuck down, which is half the battle.', 62: 'Somebody opened the door here, and it wobbled.', 96: 'The new reel starts here. It’s a slightly different yellow.' };
const show = () => { const n = look ?? made, near = Object.keys(notes).find(k => Math.abs(k - n) < 3), busy = state === 'going' && look === null; svg.querySelector('#u-done rect').setAttribute('y', at(n)); svg.querySelector('.head').style.transform = `translateY(${at(n) - 8}px)`; svg.querySelector('.busy').style.animationPlayState = busy ? 'running' : 'paused'; slide.value = n; slide.parentElement.style.setProperty('--at', (n - 1) / (all - 1)); slide.setAttribute('aria-valuetext', `Layer ${n} of ${all}`);
  root.querySelector('h3').textContent = look !== null ? `Layer ${n}, at ${clock(n)}` : state === 'gone' ? 'Stopped. That’s most of a duck' : made === all ? 'It’s a duck' : state === 'paused' ? 'Paused. It’ll wait' : `Done by ${clock(all)}`; root.querySelector('p').textContent = look !== null && near ? notes[near] : state === 'gone' ? 'The bed’s still hot. Give it ten minutes.' : `Layer ${n} of ${all}. ${look !== null ? 'Nothing to report.' : 'Nozzle 205°, bed 60°.'}`; };
const acts = () => { foot.innerHTML = state === 'sure' ? '<b>There’s no carrying on from half a duck.</b><button type="button" class="u-btn main" data-do="keep">Keep printing</button><button type="button" class="u-btn" data-do="gone">Stop it</button>' : `${look !== null ? '<button type="button" class="u-btn main" data-do="now">Back to now</button>' : ''}${state === 'gone' || made === all ? '<button type="button" class="u-btn" data-do="again">Print another</button>' : `<button type="button" class="u-btn" data-do="${state === 'paused' ? 'keep' : 'pause'}">${state === 'paused' ? 'Carry on' : 'Pause'}</button><button type="button" class="u-btn" data-do="sure" style="margin-left: auto">Stop</button>`}`; };
foot.addEventListener('click', event => { const what = event.target.dataset.do; if (!what) return; if (what === 'now') look = null; else if (what === 'again') { made = 1; look = null; state = 'going'; } else { look = null; state = { keep: 'going', pause: 'paused', sure: 'sure', gone: 'gone' }[what]; } acts(); show(); foot.querySelector('button').focus({ preventScroll: true }); });
for (const n in notes) if (n > 1) slide.parentElement.insertAdjacentHTML('beforebegin', `<i style="--at: ${(n - 1) / (all - 1)}"></i>`);
slide.addEventListener('input', () => { const n = Math.min(made, +slide.value), was = look; look = n === made ? null : n; if ((was === null) !== (look === null)) acts(); show(); }); setInterval(() => { if (state === 'going' && made < all) { made++; if (made === all) acts(); show(); } }, 2200); acts(); show();
</script>
```

## Artificial horizon
Which way's up, when you can't see out.
> Build the horizon for a flight simulator made from a kitchen chair and a laptop.
- The sky and the ground move, and the little plane stays put, because you're in it.
- Lean it with a finger or the arrow keys.
- It says in words what the picture shows: "Leaning left 20°, nose up 5°".
- Lean too far and it tells you which way to roll back.
Avoid: a plane that tips while the horizon stays still, numbers with no picture, a red light for everything.
Done: they land it next to the toaster.
Also: attitude indicator, gyro, pitch and roll, flight instrument, aircraft
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-level { --w: 23rem; text-align: center; } .u-level svg { touch-action: none; cursor: grab; } .u-level svg:active { cursor: grabbing; } .u-level svg:focus-visible { outline: 4px solid #2f55e0; outline-offset: 4px; border-radius: 50%; } .u-level text { font: 800 17px var(--u-font); text-anchor: middle; fill: #fff; } .u-level h3 { min-height: 1.1em; margin-top: 14px; } .u-level p { min-height: 1.4em; margin: 3px 0 12px; }
</style>
<section class="u-box u-level"><svg viewBox="0 0 400 400" tabindex="0" role="slider" aria-label="Lean" aria-valuemin="-90" aria-valuemax="90"><defs><clipPath id="u-glass"><circle cx="200" cy="200" r="146"/></clipPath></defs><circle cx="200" cy="200" r="194" fill="#17191c"/><g class="ring"></g><g clip-path="url(#u-glass)"><g class="world"></g></g><circle cx="200" cy="200" r="146" fill="none" stroke="#fff" stroke-width="4"/><path fill="#f8b62b" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="m200 60-13 25h26z"/><g fill="none" stroke-linejoin="round" stroke-linecap="round"><path stroke="#17191c" stroke-width="15" d="M108 200h54l20 20h36l20-20h54M200 200v.1"/><path stroke="#f8b62b" stroke-width="8" d="M108 200h54l20 20h36l20-20h54M200 200v.1"/></g></svg><h3 role="status"></h3><p></p><button type="button" class="u-btn">Level off</button></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-level'), svg = root.querySelector('svg'), world = svg.querySelector('.world'), said = root.querySelector('h3'), still = matchMedia('(prefers-reduced-motion: reduce)'); let roll = -20, nose = 5, held;
world.innerHTML = `<path fill="#2777b3" d="M-200-500h800v700h-800z"/><path fill="#9a5f33" d="M-200 200h800v700h-800z"/><path stroke="#fff" stroke-width="5" d="M-200 200h800"/>${[-20, -10, 10, 20].map(d => { const y = 200 - d * 4, w = d % 20 ? 34 : 54; return `<path stroke="#fff" stroke-width="3.5" d="M${200 - w} ${y}h${w * 2}M170 ${y + 20 * Math.sign(d)}h60"/><text x="${200 - w - 17}" y="${y + 5}">${Math.abs(d)}</text><text x="${200 + w + 17}" y="${y + 5}">${Math.abs(d)}</text>`; }).join('')}`;
svg.querySelector('.ring').innerHTML = [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60].map(d => `<path stroke="#fff" stroke-width="${d % 30 ? 3 : 6}" d="M200 ${d % 30 ? 34 : 24}V50" transform="rotate(${d} 200 200)"/>`).join('') + [-60, -30, 30, 60].map(d => `<text x="${200 + 170 * Math.sin((d + 8 * Math.sign(d)) * Math.PI / 180)}" y="${206 - 170 * Math.cos((d + 8 * Math.sign(d)) * Math.PI / 180)}">${Math.abs(d)}</text>`).join('');
const show = () => { world.setAttribute('transform', `rotate(${-roll} 200 200) translate(0 ${nose * 4})`); svg.querySelector('.ring').setAttribute('transform', `rotate(${-roll} 200 200)`); const r = Math.round(roll), n = Math.round(nose), lean = r ? `Leaning ${r < 0 ? 'left' : 'right'} ${Math.abs(r)}°` : 'Wings level', tip = n ? `nose ${n > 0 ? 'up' : 'down'} ${Math.abs(n)}°` : ''; said.textContent = tip ? `${lean}, ${tip}` : r ? lean : 'Straight and level'; root.querySelector('p').textContent = Math.abs(r) > 45 ? `Too far. Roll ${r < 0 ? 'right' : 'left'}` : n > 20 ? 'Too steep. Nose down a bit' : n < -20 ? 'That’s the ground. Nose up' : r || n ? '' : 'Tea can be served.'; svg.ariaValueNow = r; svg.setAttribute('aria-valuetext', said.textContent); };
const to = (r, n) => { roll = Math.max(-90, Math.min(90, r)); nose = Math.max(-30, Math.min(30, n)); show(); };
drag(svg, (event, down) => to(held[0] + (event.clientX - down.clientX) / 2.4, held[1] + (event.clientY - down.clientY) / 6), () => { held = [roll, nose]; });
svg.addEventListener('keydown', event => { const by = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[event.key]; if (by) { event.preventDefault(); to(roll + by[0], nose + by[1]); } });
root.querySelector('button').addEventListener('click', () => { const from = [roll, nose], start = performance.now(), go = now => { const k = still.matches ? 0 : Math.max(0, 1 - (now - start) / 900) ** 3; to(from[0] * k, from[1] * k); if (k > 0) requestAnimationFrame(go); }; requestAnimationFrame(go); }); show();
</script>
```

## Canal lock
A lift for boats, worked by water, and it won't let you do it wrong.
> Build the practice lock for people about to hire a narrowboat.
- Paddles let the water through. Gates let the boat through.
- A gate won't open until the water's level on both sides, and it tells you how much is leaning on it.
- You can't have both ends letting water through at once.
- There's no list of steps. The line at the top says how things stand, and the rest you find out by trying.
- Get to the top and you can come back down.
Avoid: numbered instructions, a pop-up that says "error", greyed-out buttons with no reason why.
Done: they do it for real without shouting at each other.
Also: narrowboat, lock gates, interlock, water level, paddles, staircase lock
Stage: half 700
```html
<style>
/*kit*/
/*btn*/
.u-canal { --w: 34rem; } .u-canal h3 { min-height: 2.2em; } .u-canal svg { margin: 6px 0 14px; border: 3px solid #17191c; border-radius: 12px; } .u-canal .boat { transition: translate 1.4s ease-in-out; } .u-canal .jet { fill: none; stroke: #fff; stroke-width: 4; stroke-linecap: round; opacity: 0; } .u-canal .jet.on { opacity: 1; } .u-canal .ends { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; } .u-canal fieldset { display: grid; gap: 8px; } .u-canal legend { margin-bottom: 6px; font-size: 1rem; font-weight: 700; letter-spacing: 0; } .u-canal .u-btn { --pad: 8px; width: 100%; } .u-canal .ends .u-btn[aria-pressed="true"] { color: #17191c; background: #8ecbf5; border-color: #17191c; box-shadow: inset 0 3px #4aa3e0; } .u-canal p { margin-top: 12px; color: var(--u-muted); }
</style>
<section class="u-box u-canal"><h3 role="status"></h3><svg viewBox="0 0 520 250" role="img" aria-label="A narrowboat and a lock, cut in half so you can see the water"></svg><div class="ends"><fieldset><legend>Bottom end</legend><button type="button" class="u-btn" data-do="paddle" data-k="0">Paddles up</button><button type="button" class="u-btn" data-do="gate" data-k="0">Gates open</button></fieldset><fieldset><legend>Top end</legend><button type="button" class="u-btn" data-do="paddle" data-k="1">Paddles up</button><button type="button" class="u-btn" data-do="gate" data-k="1">Gates open</button></fieldset></div><button type="button" class="u-btn main" data-do="boat"></button><p>Paddles are the small doors that let the water through.</p></section>
<script>
const root = document.querySelector('.u-canal'), svg = root.querySelector('svg'), say = root.querySelector('h3'), ends = ['bottom', 'top'], rise = 2.4, xs = [84, 266, 446]; let level = 1, gate = [0, 0], paddle = [0, 0], boat = 0, way = 1, note = '', last = 0;
svg.innerHTML = `<path fill="#cde9fc" d="M0 0h520v250H0z"/><path fill="#8fc98b" d="M0 128q70-44 176-30v90H0z"/><path fill="#16794a" d="M356 104q60-34 164-18v40H356zM0 150q90-24 176-8v50H0z"/><path fill="#c9b79c" d="M176 92h180v150H176z"/><path stroke="#17191c" stroke-opacity=".2" stroke-width="2" d="M176 116h180M176 140h180M176 164h180M176 188h180M176 212h180M212 92v24M284 92v24M248 116v24M320 116v24M212 140v24M284 140v24M248 164v24M320 164v24M212 188v24M284 188v24"/><path fill="#a5673b" d="M0 226h356v-62h164v86H0z"/>${[176, 356].map((x, k) => `<g class="gate" data-k="${k}" transform="translate(${x})"><g class="shut"><path d="M-9 78H9" stroke="#17191c" stroke-width="13"/></g><g class="open"><path d="M-92 78H8" stroke="#17191c" stroke-width="13"/><path d="M-92 78h20" stroke="#fff" stroke-width="7"/></g></g>`).join('')}<g class="float"><g class="boat"><path d="M-66-14H60l8-7-9 31H-58q-8 0-8-12z" fill="#7b1832" stroke="#17191c" stroke-width="3" stroke-linejoin="round"/><path d="M-40-37h82l6 23h-88z" fill="#f8b62b" stroke="#17191c" stroke-width="3" stroke-linejoin="round"/><path fill="#fff" stroke="#17191c" stroke-width="2.5" d="M-31-31h15v11h-15zM-7-31H8v11H-7zM17-31h15v11H17z"/><path fill="#17191c" d="M22-52h9v15h-9z"/><path d="M-64-14v-18q0-8 8-8t8 8v18z" fill="#2f55e0" stroke="#17191c" stroke-width="3"/><circle cx="-56" cy="-48" r="8" fill="#e8b28c" stroke="#17191c" stroke-width="3"/><path d="M-66-51q10-9 20 0z" fill="#17191c" stroke="#17191c" stroke-width="3" stroke-linejoin="round"/></g></g><path fill="#4aa3e0" fill-opacity=".86" d="M0 178h176v48H0zM356 104h164v60H356z"/><rect class="in" x="176" width="180" fill="#4aa3e0" fill-opacity=".86"/><path class="jet" d="M166 208q-26-3-44 9M166 214q-22 2-34 9M166 202q-30-8-54 3"/><path class="jet" d="M346 146q-18 2-26 28M346 152q-12 4-16 24M346 140q-26 0-38 30"/>${[176, 356].map((x, k) => `<g class="gate" data-k="${k}" transform="translate(${x})"><g class="shut"><path fill="#17191c" d="M-7 80H7v${k ? 86 : 146}H-7z"/></g><g class="open"><path d="M7 84h38v${k ? 80 : 142}H7z" fill="#17191c" fill-opacity=".62" stroke="#17191c" stroke-width="3"/></g><path class="rack" d="M0 80V54" stroke="#b0300c" stroke-width="7" stroke-linecap="round"/></g>`).join('')}`;
const water = svg.querySelector('.in'), float = svg.querySelector('.float'), hull = svg.querySelector('.boat'), jets = svg.querySelectorAll('.jet'), doors = svg.querySelectorAll('.gate'), y = l => 178 - 74 * l;
const how = () => { const to = way > 0 ? 2 : 0, at = boat === 1 ? (way > 0 ? 1 : 0) : boat ? 1 : 0, off = 1 - at; if (boat === to) return way > 0 ? 'You’re up. It’s downhill from here' : 'And you’re back at the bottom'; if (gate[off]) return `Shut the ${ends[off]} gates ${boat === 1 ? 'behind you' : 'first'}`; if (paddle[off]) return `Drop the ${ends[off]} paddles, so the water stays in one place`; if (Math.abs(level - at) > .001) return paddle[at] ? at ? 'It’s filling up' : 'It’s going down' : boat === 1 ? at ? 'You’re in. Let some water in at the top' : 'You’re in. Let some water out at the bottom' : at ? 'It’s empty, and you’re at the top' : 'It’s full, and you’re at the bottom'; return gate[at] ? boat === 1 ? 'Out you go' : 'In you go' : 'It’s level. Those gates will open now'; };
const show = () => { const text = note || how(); if (say.textContent !== text) say.textContent = text; water.setAttribute('y', y(level)); water.setAttribute('height', 226 - y(level)); float.setAttribute('transform', `translate(0 ${[178, y(level), 104][boat]})`); hull.style.translate = `${xs[boat]}px`; jets.forEach((j, k) => j.classList.toggle('on', !!paddle[k] && Math.abs(level - k) > .001)); for (const g of doors) { const { k } = g.dataset; g.querySelector('.shut').style.display = +gate[k] ? 'none' : ''; g.querySelector('.open').style.display = +gate[k] ? '' : 'none'; g.querySelector('.rack')?.setAttribute('transform', `translate(0 ${+paddle[k] ? -16 : 0})`); } for (const b of root.querySelectorAll('[data-k]')) b.ariaPressed = !!(b.dataset.do === 'gate' ? gate : paddle)[b.dataset.k]; root.querySelector('[data-do=boat]').textContent = boat === (way > 0 ? 2 : 0) ? way > 0 ? 'Go back down' : 'Go up again' : boat === 1 ? 'Take the boat out' : 'Take the boat in'; };
const run = now => { const k = paddle.findIndex((p, i) => p && Math.abs(level - i) > .001); if (k < 0) { last = 0; return; } if (last) { const by = Math.min(.1, (now - last) / 1000) * .3; level = k ? Math.min(1, level + by) : Math.max(0, level - by); } last = now; show(); requestAnimationFrame(run); };
root.addEventListener('click', event => { const b = event.target.closest('[data-do]'); if (!b) return; const k = +b.dataset.k, off = 1 - k; note = ''; if (b.dataset.do === 'gate') { if (gate[k]) gate[k] = 0; else if (Math.abs(level - k) > .001) note = `It won’t budge. There’s ${(Math.abs(level - k) * rise).toFixed(1)} metres of water leaning on it`; else gate[k] = 1; } else if (b.dataset.do === 'paddle') { if (paddle[k]) paddle[k] = 0; else if (gate[off] || paddle[off]) note = `Not while the ${ends[off]} end’s open. You’d empty the canal`; else { paddle[k] = 1; if (!last) requestAnimationFrame(run); } } else if (boat === (way > 0 ? 2 : 0)) way = -way; else { const at = boat === 1 ? (way > 0 ? 1 : 0) : boat ? 1 : 0; if (gate[at]) boat += way; else note = 'The gates are shut'; } show(); });
show();
</script>
```
