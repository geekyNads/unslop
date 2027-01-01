---
title: Small screens
order: 43
group: Home and devices
intro: Watches, widgets, tellies and the bits of a phone that aren't your app.
ink: green
cover: watch-face 500
---

```css watch
.u-watch { position: relative; box-sizing: border-box; width: 232px; height: 276px; margin: 52px auto; color: #fff; background: #17191c; border: 9px solid #8b9097; border-radius: 58px; outline: 3px solid #17191c; } .u-watch::before, .u-watch::after { content: ""; position: absolute; left: 32px; right: 32px; height: 50px; background: #f2542d; border: 3px solid #17191c; } .u-watch::before { bottom: calc(100% + 12px); border-bottom: 0; border-radius: 16px 16px 0 0; } .u-watch::after { top: calc(100% + 12px); border-top: 0; border-radius: 0 0 16px 16px; } .u-watch .face { position: relative; box-sizing: border-box; height: 100%; border-radius: 48px; overflow: hidden; } .u-watch .crown { position: absolute; right: -21px; top: 66px; width: 12px; height: 42px; background: #8b9097; border: 3px solid #17191c; border-left: 0; border-radius: 0 6px 6px 0; }
```

```css phone
.u-phone { position: relative; box-sizing: border-box; width: min(290px, 100%); height: 500px; margin: 0 auto; color: #17191c; background: #8ecbf5; border: 9px solid #17191c; border-radius: 42px; overflow: hidden; }
```

## Watch face
The time, and the one thing you're late for.
> Build a watch face for somebody who keeps missing the 38.
- The time's the biggest thing, by a lot.
- The line round the edge gets shorter until the bus goes.
- Press the bottom to see something else. There are only three.
- "Leave in 3" is more use than "due 10:52".
Avoid: six little dials, seconds, a battery percentage.
Done: they're at the stop when it comes.
Also: smartwatch, complication, clock face, wearable
Stage: 460
```html
<style>
/*kit*/
/*watch*/
.u-watch .face { display: grid; align-content: center; justify-items: center; text-align: center; } .u-watch .edge { position: absolute; inset: 3px; width: calc(100% - 6px); height: calc(100% - 6px); fill: none; stroke-width: 9; } .u-watch time { font-size: 4.25rem; line-height: .9; font-weight: 850; letter-spacing: -.065em; } .u-watch button { position: relative; min-height: 92px; margin-top: 8px; padding: 6px 14px; font: 600 1.0625rem/1.2 var(--u-font); color: inherit; background: none; border: 0; border-radius: 16px; cursor: pointer; } .u-watch button b { display: block; font-size: 1.75rem; font-weight: 850; letter-spacing: -.04em; line-height: 1.1; } .u-watch button:focus-visible { outline: 3px solid #f8b62b; outline-offset: -3px; }
</style>
<section class="u-box"><div class="u-watch"><i class="crown"></i><div class="face"><svg class="edge" viewBox="0 0 202 246" aria-hidden="true"><rect x="5" y="5" width="192" height="236" rx="43" stroke="#3a3f45"/><rect class="left" x="5" y="5" width="192" height="236" rx="43" pathLength="100"/></svg><time></time><button type="button" aria-label="Next thing"><span></span><b></b><small></small></button></div></div></section>
<script>
const root = document.querySelector('.u-watch'), left = root.querySelector('.left'), button = root.querySelector('button'), [what, big, more] = button.children, d = () => new Date(); let on = 0;
const views = [() => { const m = 11 - d().getMinutes() % 12; return ['The 38', m ? `${m} min` : 'Now', m > 4 ? `Leave in ${m - 4}` : m ? 'Run' : 'There it goes', m / 11, '#f8b62b']; }, () => ['Outside', '11°', 'Rain at four', .7, '#8ecbf5'], () => { const n = 2300 + d().getHours() * 390; return ['Steps', n.toLocaleString('en-GB'), n > 8000 ? 'Plenty' : 'Take the stairs', Math.min(1, n / 9000), '#c8dc4b']; }];
const show = () => { root.querySelector('time').textContent = `${d().getHours()}:${String(d().getMinutes()).padStart(2, '0')}`; const [a, b, c, part, ink] = views[on](); what.textContent = a; big.textContent = b; more.textContent = c; left.setAttribute('stroke', ink); left.setAttribute('stroke-dasharray', `${part * 100} 200`); }; button.addEventListener('click', () => { on = (on + 1) % 3; show(); }); setInterval(show, 5000); show();
</script>
```

## Watch workout
One number a page, readable while you're puffing.
> Build the run screen for a watch app made by a fell-running club.
- Each page is one number, as big as it goes.
- Swipe up and down for the next. The dots say which one you're on.
- Stopping is one big press, and it doesn't lose anything.
- Heart rate comes with a word, because 162 means nothing halfway up a hill.
Avoid: nine numbers in a grid, thin type, buttons you need dry hands for.
Done: they never stop running to read it.
Also: exercise, running watch, fitness, heart rate, pace
Stage: 460
```html
<style>
/*kit*/
/*watch*/
.u-watch .pages { height: 162px; overflow-y: auto; scroll-snap-type: y mandatory; scrollbar-width: none; } .u-watch .pages > div { box-sizing: border-box; height: 162px; padding: 22px 14px 0; scroll-snap-align: start; text-align: center; font-weight: 650; font-size: 1.125rem; } .u-watch .pages b { display: block; font-size: 4rem; line-height: .95; font-weight: 850; letter-spacing: -.065em; } .u-watch .pages:focus-visible { outline: 3px solid #f8b62b; outline-offset: -3px; border-radius: 40px 40px 0 0; } .u-watch .dots { position: absolute; right: 9px; top: 60px; display: grid; gap: 5px; } .u-watch .dots i { width: 7px; height: 7px; background: #54595f; border-radius: 50%; } .u-watch .dots .on { height: 16px; background: #fff; border-radius: 4px; } .u-watch .face button { position: absolute; left: 0; right: 0; bottom: 0; height: 88px; padding: 0 0 12px; font: 850 1.5rem/1 var(--u-font); letter-spacing: -.03em; color: #17191c; background: #f8b62b; border: 0; cursor: pointer; } .u-watch .stopped button { background: #c8dc4b; } .u-watch .face button:focus-visible { outline: 4px solid #2f55e0; outline-offset: -8px; border-radius: 0 0 48px 48px; }
</style>
<section class="u-box"><div class="u-watch"><i class="crown"></i><div class="face"><div class="pages" tabindex="0" aria-label="Your run"><div>A mile in<b></b><span></span></div><div>Heart<b></b><span></span></div><div>Miles<b></b><span></span></div></div><div class="dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div><button type="button">Stop</button></div></div></section>
<script>
/*clock-js*/
const root = document.querySelector('.u-watch .face'), pages = root.querySelector('.pages'), [pace, heart, miles] = pages.children, dots = [...root.querySelectorAll('.dots i')], button = root.querySelector('button'); let secs = 1284, far = 2.31, beat = 158, going = true;
const show = () => { const mile = 520 + (beat - 150) * 5; pace.children[0].textContent = clock(mile); pace.children[1].textContent = mile > 580 ? 'Uphill' : 'Nice and steady'; heart.children[0].textContent = beat; heart.children[1].textContent = beat > 165 ? 'You can’t talk' : beat > 140 ? 'Working hard' : 'Having a breather'; miles.children[0].textContent = far.toFixed(2); miles.children[1].textContent = `in ${clock(secs)}`; button.textContent = going ? 'Stop' : 'Carry on'; root.classList.toggle('stopped', !going); };
pages.addEventListener('scroll', () => { const at = Math.round(pages.scrollTop / 162); dots.forEach((d, i) => d.classList.toggle('on', i === at)); }, { passive: true }); button.addEventListener('click', () => { going = !going; show(); }); setInterval(() => { if (going) { secs++; far += .0018; beat = Math.round(158 + Math.sin(secs / 9) * 11); } else beat = Math.max(96, beat - 3); show(); }, 1000); show();
</script>
```

## Home-screen widget
Three sizes, and each one says a different amount.
> Build the home-screen widget for a small railway's app.
- Small says when. Wide says where from. Tall says what's going wrong.
- It isn't the same thing shrunk. The type stays the same size.
- The time's the biggest thing at every size.
- Wide and tall say when the one after is, in case you miss it.
Avoid: your logo as the biggest thing, a button inside a button, tiny type.
Done: people stop opening the app. That's a good thing.
Also: glance, tile, home screen, small medium large
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
/*phone*/
.u-widget { --w: 20rem; } .u-widget .sizes { display: flex; justify-content: center; gap: 6px; margin-bottom: 14px; } .u-widget .u-phone { padding: 30px 14px 14px; } .u-widget .apps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; } .u-widget .apps i { aspect-ratio: 1; border: 3px solid #17191c; border-radius: 26%; } .u-widget button.card { grid-column: span 2; grid-row: span 2; display: flex; flex-direction: column; min-width: 0; padding: 11px 13px; font: 600 1rem/1.2 var(--u-font); text-align: left; color: #17191c; background: #fffaf0; border: 3px solid #17191c; border-radius: 22px; cursor: pointer; } .u-widget .card b { font-size: 2.125rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; } .u-widget .card span:last-child { margin-top: auto; } .u-widget .card.wide { grid-column: span 4; } .u-widget .card.tall { grid-column: span 4; grid-row: span 4; } .u-widget .more { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin-top: 8px; } .u-widget .card svg { height: 74px; margin: 10px 0; }
</style>
<section class="u-box u-widget"><div class="sizes" role="group" aria-label="Size"><button type="button" class="u-btn">Small</button><button type="button" class="u-btn">Wide</button><button type="button" class="u-btn">Tall</button></div><div class="u-phone"><div class="apps"></div></div></section>
<script>
const root = document.querySelector('.u-widget'), apps = root.querySelector('.apps'), sizes = [...root.querySelectorAll('.sizes button')], inks = ['#f2542d', '#2f55e0', '#f8b62b', '#f78fb3', '#c8dc4b', '#fff', '#7b1832', '#16794a'], card = ['<span>Next home</span><b>17:42</b><span>On time</span>', '<span>Next home, platform 2</span><b>17:42</b><span class="more"><span>18:12</span><span>platform 2</span></span><span>On time. Six minutes’ walk</span>', '<span>Next home, platform 2</span><b>17:42</b><svg viewBox="0 0 220 74" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="4"><path d="M12 24h196"/><g fill="#fffaf0"><circle cx="14" cy="24" r="9" fill="#f2542d"/><circle cx="80" cy="24" r="7"/><circle cx="144" cy="24" r="7"/><circle cx="206" cy="24" r="9" fill="#f2542d"/></g><g fill="#17191c" stroke="none" style="font: 650 15px var(--u-font)"><text x="2" y="58">Here</text><text x="218" y="58" text-anchor="end">Home</text></g></svg><span class="more"><span>18:12</span><span>platform 2</span><span>18:42</span><span>bus instead</span></span><span>Cows near Dent. Allow ten minutes</span>'];
const show = on => { sizes.forEach((b, i) => { b.ariaPressed = i === on; }); apps.innerHTML = `<button type="button" class="card ${['', 'wide', 'tall'][on]}">${card[on]}</button>${Array.from({ length: [20, 16, 8][on] }, (_, i) => `<i style="background: ${inks[(i * 3 + on) % 8]}"></i>`).join('')}`; }; sizes.forEach((b, i) => b.addEventListener('click', () => show(i))); show(1);
</script>
```

## Live activity
Your pizza, at the top of the phone, until it's here.
> Build the "it's on its way" pill for a pizza place with one scooter.
- It's small until you press it. Then it's a card, then small again.
- The pill says minutes and nothing else.
- The card has the scooter, on a line, about where it really is.
- When it's at the door it opens by itself, once.
Avoid: a map in a pill, buzzing at every corner, an offer.
Done: the door's open before the bell goes.
Also: ongoing notification, dynamic pill, delivery status, now playing pill
Stage: 600
```html
<style>
/*kit*/
/*phone*/
.u-phone .pill { position: absolute; z-index: 1; left: 50%; top: 9px; width: 158px; height: 44px; padding: 0 14px; translate: -50%; font: 700 1rem/1.25 var(--u-font); text-align: left; color: #fff; background: #17191c; border: 0; border-radius: 22px; overflow: hidden; cursor: pointer; transition: width .35s cubic-bezier(.3, 1.3, .6, 1), height .35s cubic-bezier(.3, 1.3, .6, 1), border-radius .35s; } .u-phone .pill.big { width: calc(100% - 18px); height: 178px; padding: 16px 18px; border-radius: 30px; } .u-phone .pill .mini { display: flex; align-items: center; justify-content: space-between; } .u-phone .pill .mini svg { width: 26px; } .u-phone .pill:not(.big) .card, .u-phone .pill.big .mini { display: none; } .u-phone .pill .card { display: block; } .u-phone .pill .card b { display: block; font-size: 1.5rem; line-height: 1.1; font-weight: 850; letter-spacing: -.04em; } .u-phone .pill .card svg { margin: 12px 0 6px; } .u-phone .pill:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-phone .chat { display: grid; align-content: end; gap: 8px; height: 100%; padding: 14px; background: #fffaf0; } .u-phone .chat p { width: fit-content; max-width: 82%; padding: 9px 13px; background: #fff; border: 2px solid #17191c; border-radius: 16px 16px 16px 3px; } .u-phone .chat .me { margin-left: auto; background: #c8dc4b; border-radius: 16px 16px 3px 16px; }
</style>
<section class="u-box"><div class="u-phone"><button type="button" class="pill"><span class="mini"><svg viewBox="0 0 30 30" aria-hidden="true" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"><path fill="#f8b62b" d="M3 7q12-8 24 0L15 28z"/><circle cx="12" cy="11" r="2.5" fill="#f2542d" stroke="none"/><circle cx="17" cy="16" r="2.5" fill="#f2542d" stroke="none"/></svg><span></span></span><span class="card"><b></b><svg viewBox="0 0 220 46" aria-hidden="true" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path stroke="#54595f" stroke-width="6" d="M6 40h190"/><path d="M196 40V24l10-9 10 9v16z"/><g class="bike"><circle cx="8" cy="34" r="6"/><circle cx="34" cy="34" r="6"/><path stroke="#f8b62b" stroke-width="4" d="M8 34q4-12 12-8l8-2 4-12h-6M12 22H2v-8h10z"/></g></svg><span class="say"></span></span></button><div class="chat"><p>Is it here yet?</p><p class="me">It’s on Mill Road</p><p>How do you know?</p><p class="me">Top of my phone</p></div></div></section>
<script>
const root = document.querySelector('.u-phone'), pill = root.querySelector('.pill'), bike = root.querySelector('.bike'); let p = .3, told = false, rest = 0;
const show = () => { const m = Math.ceil((1 - p) * 11); pill.querySelector('.mini span').textContent = m ? `${m} min` : 'Here'; pill.querySelector('b').textContent = m ? `${m} ${m === 1 ? 'minute' : 'minutes'} away` : 'It’s at the door'; pill.querySelector('.say').textContent = p < .45 ? 'Theo’s at the lights on Mill Road' : p < .8 ? 'Going past the baths' : m ? 'He’s on your street' : 'He’s the one with the helmet'; bike.setAttribute('transform', `translate(${p * 152} 0)`); pill.ariaExpanded = pill.classList.contains('big'); };
pill.addEventListener('click', () => { pill.classList.toggle('big'); show(); }); setInterval(() => { if (p >= 1) { if (++rest > 24) { p = .1; rest = 0; told = false; pill.classList.remove('big'); } return; } p = Math.min(1, p + .012); if (p >= 1 && !told) { told = true; pill.classList.add('big'); } show(); }, 250); show();
</script>
```

## Car display
Three things, each as big as a slice of toast.
> Build the dashboard screen for a delivery van's driver.
- While you're moving there are never more than three things to press.
- Typing goes away when the wheels turn. You say it instead.
- Back is always in the same place, on the driver's side.
- Parked, you get the fiddly things as well.
Avoid: a grid of twelve icons, album art, anything that takes two looks.
Done: eyes off the road for less than a second.
Also: in-car, vehicle screen, driving mode, glanceable
Stage: wide 480
```html
<style>
/*kit*/
/*btn*/
.u-car-display { --w: 44rem; } .u-car-display .screen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; height: 290px; padding: 14px; background: #17191c; border: 8px solid #54595f; border-radius: 20px; } .u-car-display .screen button, .u-car-display .screen .say { display: grid; align-content: space-between; min-width: 0; padding: 16px; font: 700 1.125rem/1.2 var(--u-font); text-align: left; color: #17191c; background: #c8dc4b; border: 0; border-radius: 12px; cursor: pointer; } .u-car-display .screen button:nth-child(2) { background: #8ecbf5; } .u-car-display .screen button:nth-child(3) { background: #f8b62b; } .u-car-display .screen b { display: block; font-size: 2.25rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; } .u-car-display .screen svg { width: 56px; } .u-car-display .screen .say { grid-column: span 2; background: #fffaf0; cursor: default; } .u-car-display .screen button.back { background: #fff; } .u-car-display .screen button:focus-visible { outline: 4px solid #fff; outline-offset: -8px; } .u-car-display footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 12px; }
@media (max-width: 34rem) { .u-car-display .screen { grid-template-columns: 1fr; height: auto; gap: 8px; padding: 8px; } .u-car-display .screen button, .u-car-display .screen .say { grid-column: auto; grid-template-columns: 56px 1fr; align-items: center; gap: 14px; min-height: 96px; padding: 10px 14px; } .u-car-display .screen b { font-size: 1.75rem; } .u-car-display footer { flex-direction: column; align-items: start; } }
</style>
<section class="u-box u-car-display"><div class="screen"></div><footer><p role="status"></p><button type="button" class="u-btn"></button></footer></section>
<script>
const art = { home: '<path fill="#fff" d="M8 28 28 10l20 18v20H8z"/><path d="M23 48V34h10v14"/>', radio: '<rect x="6" y="18" width="44" height="30" rx="5" fill="#fff"/><circle cx="19" cy="33" r="7"/><path d="M34 28h10M34 37h10M14 18 40 6"/>', mum: '<circle cx="28" cy="19" r="11" fill="#fff"/><path fill="#fff" d="M8 50q2-18 20-18t20 18z"/>', back: '<path d="M34 10 16 28l18 18"/>', say: '<rect x="20" y="6" width="16" height="26" rx="8" fill="#fff"/><path d="M12 26q0 14 16 14t16-14M28 40v10"/>', key: '<rect x="4" y="16" width="48" height="26" rx="4" fill="#fff"/><path d="M12 24h.1M22 24h.1M32 24h.1M42 24h.1M16 34h24"/>' }, svg = k => `<svg viewBox="0 0 56 56" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${art[k]}</svg>`, root = document.querySelector('.u-car-display'), screen = root.querySelector('.screen'), drive = root.querySelector('footer button'); let moving = true, page = '';
const tile = (go, icon, big, small) => `<button type="button" data-go="${go}">${svg(icon)}<span><b>${big}</b>${small}</span></button>`, pages = { '': () => tile('home', 'home', 'Next', '14 Orchard Way') + tile('radio', 'radio', 'Radio', 'The cricket') + tile('mum', 'mum', 'Ring', 'the depot'), home: () => `${moving ? tile('say', 'say', 'Say it', 'Somewhere else') : tile('say', 'key', 'Type', 'Somewhere else')}<div class="say">${svg('home')}<span><b>6 minutes</b>Orchard Way. Mind the dog.</span></div>`, radio: () => `<div class="say">${svg('radio')}<span><b>214 for 6</b>They’re off for bad light.</span></div>`, mum: () => `<div class="say">${svg('mum')}<span><b>Ringing</b>the depot. Say “hang up” to stop.</span></div>`, say: () => `<div class="say">${svg(moving ? 'say' : 'key')}<span><b>${moving ? 'Listening' : 'CB4 1'}</b>${moving ? 'Try “the next one after lunch”.' : 'Start of a postcode will do.'}</span></div>` };
const show = () => { screen.innerHTML = (page ? `<button type="button" class="back" data-go="">${svg('back')}<span><b>Back</b></span></button>` : '') + pages[page](); drive.textContent = moving ? 'Pull over' : 'Drive off'; root.querySelector('p').textContent = moving ? 'Moving, so there’s less of it' : 'Parked, so you can type'; }; screen.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { page = b.dataset.go; show(); screen.querySelector('button').focus(); } }); drive.addEventListener('click', () => { moving = !moving; show(); }); show();
</script>
```

## TV rows
Made for a sofa, four metres away.
> Build the front page of a telly app for old wildlife programmes.
- Arrows move you about, and what you're on gets bigger.
- Its name and one line are at the top, large, so tiles don't need words.
- Going down a row and back up puts you where you were.
- It never plays anything until you press OK.
Avoid: a trailer that starts itself, small print, a pointer.
Done: Grandad finds the badgers.
Also: ten-foot UI, streaming, remote control, spatial navigation, shelves
Stage: wide 600
```html
<style>
/*kit*/
.u-telly { --w: 54rem; } .u-telly .screen { padding: 24px 28px; color: #fff; background: #122466; border: 8px solid #17191c; border-radius: 14px; overflow: hidden; } .u-telly h3 { font-size: 2.75rem; } .u-telly .screen > p { min-height: 1.4em; margin: 6px 0 14px; font-size: 1.125rem; } .u-telly h4 { margin: 4px 0; font-size: 1.125rem; font-weight: 700; } .u-telly .row { display: flex; gap: 14px; height: 118px; padding: 10px 0; translate: calc(var(--at, 0) * -174px); transition: translate .25s; } .u-telly .row button { flex: none; width: 160px; padding: 0; background: none; border: 0; border-radius: 9px; overflow: hidden; cursor: pointer; transition: scale .18s; } .u-telly .row img { display: block; width: 100%; height: 100%; object-fit: cover; } .u-telly .row button:focus { outline: 5px solid #f8b62b; scale: 1.08; } .u-telly .row button.was { outline: 5px solid #f8b62b; scale: 1.08; } .u-telly .remote { display: flex; justify-content: center; gap: 8px; margin-top: 12px; } .u-telly .remote button { width: 52px; height: 44px; padding: 0; font: 800 1rem/1 var(--u-font); color: #fff; background: #17191c; border: 0; border-radius: 10px; cursor: pointer; } .u-telly .remote i { display: block; width: 0; margin: auto; border: 8px solid transparent; border-bottom: 12px solid #fff; border-top: 0; rotate: var(--r); } .u-telly .remote button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; }
@media (max-width: 34rem) { .u-telly .screen { padding: 16px; } .u-telly h3 { font-size: 1.75rem; } .u-telly .screen > p { min-height: 2.8em; } }
</style>
<section class="u-box u-telly"><div class="screen"><h3></h3><p role="status"></p><div class="rows"></div></div><div class="remote" role="group" aria-label="Remote"><button type="button" data-k="ArrowLeft" aria-label="Left"><i style="--r: -90deg"></i></button><button type="button" data-k="ArrowUp" aria-label="Up"><i></i></button><button type="button" data-k="ArrowDown" aria-label="Down"><i style="--r: 180deg"></i></button><button type="button" data-k="ArrowRight" aria-label="Right"><i style="--r: 90deg"></i></button><button type="button" data-k="Enter">OK</button></div></section>
<script>
/*art-js*/
const rows = [['Carry on with', [[7, 'Badgers after dark', '22 minutes left. They were about to come out'], [2, 'The harbour seals', 'You fell asleep at this one'], [11, 'Up with the eagles', '4 minutes left. It’s the good bit']]], ['Tonight', [[3, 'Town foxes', '1984. Everyone has a moustache'], [10, 'The long sheep', 'An hour of a shepherd not saying much'], [8, 'Otters, probably', 'They see one at the very end'], [13, 'Harvest mice', '50 minutes, and it rains'], [4, 'Snow geese', 'Best with the sound up']]]], root = document.querySelector('.u-telly'), box = root.querySelector('.rows'), col = [0, 0]; let row = 0;
box.innerHTML = rows.map(([name, all], r) => `<h4>${name}</h4><div class="row" data-r="${r}">${all.map(([n, title], c) => `<button type="button" tabindex="-1" data-c="${c}" aria-label="${title}"><img src="${art(n, 320, 200)}" alt=""></button>`).join('')}</div>`).join(''); const lines = [...box.querySelectorAll('.row')];
const show = focus => { const [, title, text] = rows[row][1][col[row]]; root.querySelector('h3').textContent = title; root.querySelector('.screen > p').textContent = text; lines.forEach((l, r) => { l.style.setProperty('--at', Math.max(0, col[r] - (innerWidth < 560 ? 0 : 1))); [...l.children].forEach((b, c) => { const on = r === row && c === col[r]; b.className = on ? 'was' : ''; b.tabIndex = on ? 0 : -1; if (on && focus) b.focus({ preventScroll: true }); }); }); };
const press = (k, focus) => { if (k === 'ArrowLeft') col[row] = Math.max(0, col[row] - 1); if (k === 'ArrowRight') col[row] = Math.min(rows[row][1].length - 1, col[row] + 1); if (k === 'ArrowUp') row = 0; if (k === 'ArrowDown') row = 1; show(focus); if (k === 'Enter') root.querySelector('.screen > p').textContent = 'Playing. Press OK again to stop'; };
box.addEventListener('keydown', event => { if (/^Arrow|^Enter$/.test(event.key)) { event.preventDefault(); press(event.key, true); } }); box.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { row = +b.parentNode.dataset.r; col[row] = +b.dataset.c; press('Enter', true); } }); root.querySelector('.remote').addEventListener('click', event => { const k = event.target.closest('button')?.dataset.k; if (k) press(k); }); show();
</script>
```

## Touch keyboard
Keys for thumbs.
> Build the on-screen keyboard for a kiosk where people leave messages for the museum.
- The key you hit pops up over your thumb, so you can see it.
- Three guesses sit on top. Pressing one finishes the word.
- Shift does one letter, then lets go.
- Space is the biggest, because you use it most.
Avoid: keys that are all the same grey, a click for every press, numbers in the way.
Done: "wonderful" takes four presses.
Also: on-screen keyboard, virtual keyboard, predictive text, qwerty
Stage: half 520
```html
<style>
/*kit*/
.u-keys2 { --w: 25rem; } .u-keys2 output { display: block; min-height: 96px; margin-bottom: 12px; padding: 12px 14px; font-size: 1.25rem; line-height: 1.35; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-keys2 output::after { content: ""; display: inline-block; width: 3px; height: 1.1em; margin-left: 2px; vertical-align: -.15em; background: #f2542d; } .u-keys2 .board { margin: 0 -8px; padding: 8px 5px 10px; background: #17191c; border-radius: 14px; user-select: none; -webkit-user-select: none; } .u-keys2 .guess { display: grid; grid-template-columns: repeat(3, 1fr); margin-bottom: 8px; } .u-keys2 .guess button { height: 40px; color: #fff; background: none; border-radius: 0; } .u-keys2 .guess button + button { border-left: 1px solid #54595f; } .u-keys2 .line { display: flex; justify-content: center; gap: 4px; margin-top: 7px; } .u-keys2 button { position: relative; flex: 1; min-width: 0; height: 46px; padding: 0; font: 600 1.25rem/1 var(--u-font); color: #17191c; background: #fff; border: 0; border-radius: 7px; cursor: pointer; touch-action: manipulation; } .u-keys2 .line button { max-width: 36px; } .u-keys2 .line .wide { flex: 1.5; max-width: 60px; background: #cfd4da; font-size: 1rem; } .u-keys2 .line .space { flex: 5; max-width: none; } .u-keys2 .line [aria-pressed="true"] { background: #f8b62b; } .u-keys2 .line button:not(.wide, .space):active::after { content: attr(data-k); position: absolute; z-index: 2; left: -8px; right: -8px; bottom: 100%; height: 56px; display: grid; place-items: center; font-size: 2rem; font-weight: 800; background: #f8b62b; border: 2px solid #17191c; border-radius: 10px; } .u-keys2 button:focus-visible { outline: 3px solid #8ecbf5; outline-offset: -3px; }
</style>
<section class="u-box u-keys2"><output aria-label="Your message"></output><div class="board"><div class="guess" role="group" aria-label="Guesses"></div><div class="keys"></div></div></section>
<script>
const words = 'the they then there thank thanks thing we were went well wonderful wood wooden whale what when who was with and are at amazing all about big bones brilliant but boat children cafe cake could dinosaur dog did enjoyed every fossils floor for from good great had have he his her in it i is just kind loved lovely love lunch liked museum my more much mummy not nice of on one our please people really rain she so saw some staff shop to that toilets today very visit warm would you your'.split(' '), root = document.querySelector('.u-keys2'), out = root.querySelector('output'), guess = root.querySelector('.guess'), keys = root.querySelector('.keys'); let text = 'We loved the wh', caps = false;
const show = () => { out.textContent = text; const last = text.match(/[a-z]*$/i)[0], low = last.toLowerCase(), found = low ? words.filter(w => w.startsWith(low) && w !== low).slice(0, 3) : ['the', 'and', 'thank']; guess.innerHTML = [0, 1, 2].map(i => found[i] ? `<button type="button">${/^[A-Z]/.test(last) ? found[i][0].toUpperCase() + found[i].slice(1) : found[i]}</button>` : '<span></span>').join(''); keys.innerHTML = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r, i) => `<div class="line">${i === 2 ? `<button type="button" class="wide" data-k="shift" aria-pressed="${caps}">Shift</button>` : ''}${[...r].map(c => { const k = caps ? c.toUpperCase() : c; return `<button type="button" data-k="${k}">${k}</button>`; }).join('')}${i === 2 ? '<button type="button" class="wide" data-k="back">Del</button>' : ''}</div>`).join('') + '<div class="line"><button type="button" class="wide" data-k=".">.</button><button type="button" class="space" data-k=" ">space</button><button type="button" class="wide" data-k="?">?</button></div>'; };
const type = k => { if (k === 'shift') caps = !caps; else if (k === 'back') text = text.slice(0, -1); else { text = (text + k).slice(-120); caps = /[.?] $/.test(text); } }; keys.addEventListener('click', event => { const k = event.target.dataset.k; if (!k) return; type(k); show(); keys.querySelector(`[data-k="${k}" i]`)?.focus({ preventScroll: true }); }); guess.addEventListener('click', event => { if (event.target.matches('button')) { text = `${text.replace(/[a-z]*$/i, '')}${event.target.textContent} `; show(); } }); show();
</script>
```

## Grouped notifications
Eleven messages, three piles.
> Build the lock-screen piles for an allotment society's chat app.
- Each app is one pile, with the newest on top and how many are under it.
- Press a pile and it fans out where it is. Press again and it folds.
- One button clears a pile, and it's never next to the thing you press to open it.
- The pile from a person comes before the pile from a shop.
Avoid: eleven identical cards, a red number, sorting by who shouts most.
Done: someone reads the three from their mum first.
Also: notification stack, bundled alerts, lock screen alerts, summary
Stage: 600
```html
<style>
/*kit*/
/*phone*/
.u-phone.u-piles { padding: 34px 12px 12px; background: #16794a; overflow-y: auto; scrollbar-width: none; } .u-piles .pile { position: relative; margin-bottom: 24px; transition: margin .25s; } .u-piles .card { position: relative; display: block; width: 100%; padding: 10px 14px; font: 500 1rem/1.25 var(--u-font); text-align: left; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 16px; cursor: pointer; } .u-piles .card b { display: flex; justify-content: space-between; } .u-piles .pile:not(.open) .card + .card { position: absolute; z-index: -1; left: 10px; top: 10px; width: calc(100% - 20px); height: calc(100% - 2px); overflow: hidden; color: transparent; } .u-piles .pile:not(.open) .card:nth-child(3) { z-index: -2; left: 20px; top: 20px; width: calc(100% - 40px); } .u-piles .pile:not(.open) .card:nth-child(n + 4) { display: none; } .u-piles .open .card + .card { margin-top: 6px; } .u-piles .open { margin-bottom: 16px; } .u-piles .pile { z-index: 0; } .u-piles .clear { display: none; min-height: 40px; margin: 8px 0 0 auto; padding: 0 14px; font: 650 1rem/1 var(--u-font); color: #fff; background: #17191c; border: 0; border-radius: 12px; cursor: pointer; } .u-piles .open .clear { display: block; } .u-piles :focus-visible { outline: 3px solid #f8b62b; outline-offset: 1px; } .u-piles time { display: block; margin: 4px 0 22px; font-size: 4.25rem; line-height: 1; font-weight: 850; letter-spacing: -.065em; text-align: center; color: #fff; } .u-piles > p { padding: 20px 0; color: #fff; font-weight: 650; text-align: center; }
</style>
<section class="u-box"><div class="u-phone u-piles"></div></section>
<script>
const piles = [['Mum', ['Have you got my dish?', 'The blue one', 'Ring me when you can']], ['The allotment', ['Pat: the water’s back on', 'Joe: who’s got the big fork?', 'Pat: not me', 'Ann: there’s a pheasant in the shed', 'Joe: found the fork']], ['Seed shop', ['Your onions are on the way', 'Your onions have left', 'Last chance for garlic']]].map(([name, all]) => ({ name, all, open: false })), root = document.querySelector('.u-piles');
const show = focus => { root.innerHTML = `<time>18:40</time>${piles.map((p, i) => `<div class="pile ${p.open ? 'open' : ''}">${p.all.map((t, n) => `<button type="button" class="card" data-i="${i}" ${n && !p.open ? 'tabindex="-1" aria-hidden="true"' : ''} ${n ? '' : `aria-expanded="${p.open}"`}>${n ? '' : `<b>${p.name}<span>${p.open ? 'Fold' : p.all.length > 1 ? `${p.all.length - 1} more` : ''}</span></b>`}${t}</button>`).join('')}<button type="button" class="clear" data-clear="${i}">Clear these</button></div>`).join('') || '<p>Nothing. Put it back in your pocket.</p>'}`; if (focus !== undefined) root.querySelector(`[data-i="${focus}"]`)?.focus({ preventScroll: true }); };
root.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.dataset.clear) { piles.splice(+b.dataset.clear, 1); show(0); return; } const i = +b.dataset.i; piles.forEach((p, k) => { p.open = k === i && !p.open; }); show(i); }); show();
</script>
```

## App folder
Nine things in the space of one.
> Build the home screen for a tablet that's shared by four people.
- The folder shows tiny versions of what's inside, so you can guess.
- It opens where it is, over the others, and the rest goes quiet.
- You can rename it there and then.
- Press outside, or Escape, and it's shut.
Avoid: a folder icon, opening a whole new page, a name like "Productivity".
Done: the kids' games are in "Not now".
Also: icon folder, launcher, app group, home screen
Stage: 600
```html
<style>
/*kit*/
/*phone*/
.u-phone.u-apps { padding: 34px 16px 16px; } .u-apps .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px 14px; } .u-apps .grid > button, .u-apps .inside button { aspect-ratio: 1; min-width: 0; padding: 0; background: var(--k); border: 3px solid #17191c; border-radius: 27%; cursor: pointer; } .u-apps .grid svg, .u-apps .inside svg { width: 100%; height: 100%; } .u-apps .grid .folder { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; padding: 6px; background: #fff; } .u-apps .folder i { background: var(--k); border-radius: 3px; aspect-ratio: 1; } .u-apps .inside { position: absolute; inset: 0; display: grid; align-content: center; justify-items: center; gap: 14px; padding: 18px; background: #0d3a5ecc; } .u-apps .inside div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; width: 100%; padding: 20px; background: #fff; border: 3px solid #17191c; border-radius: 34px; animation: u-folder .18s ease-out; } @keyframes u-folder { from { scale: .4; opacity: 0; } } .u-apps input { width: 100%; padding: 8px; font: 850 1.5rem/1.1 var(--u-font); letter-spacing: -.04em; text-align: center; color: #fff; background: none; border: 0; border-bottom: 2px solid #ffffff66; } .u-apps input:focus { outline: 3px solid transparent; border-bottom-color: #f8b62b; } .u-apps button:focus-visible { outline: 3px solid #f8b62b; outline-offset: 2px; }
</style>
<section class="u-box"><div class="u-phone u-apps"><div class="grid"></div><div class="inside" hidden><input aria-label="Name of the folder" value="Not now" maxlength="16"><div></div></div></div></section>
<script>
const shapes = ['<circle cx="20" cy="20" r="9"/>', '<path d="M10 28V14l10-5 10 5v14z"/>', '<path d="M11 13h18v14H11z"/>', '<path d="m20 9 4 8 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1z"/>', '<path d="M10 22q10-18 20 0-10 12-20 0z"/>', '<path d="M12 28 28 12M12 12h16v16"/>', '<path d="M20 30q-14-10-8-17 5-4 8 2 3-6 8-2 6 7-8 17z"/>'], names = ['Clock', 'House', 'Post', 'Stars', 'Camera', 'Maps', 'Health', 'Weather', 'Notes', 'Bank', 'Radio', 'Shopping', 'Bus', 'Recipes', 'Phone', 'Messages', 'Photos', 'Music', 'Library'], games = ['Snail race', 'Tower', 'Bubbles', 'Farm', 'Cards', 'Fish', 'Trains', 'Maze', 'Goats'], inks = ['#f2542d', '#f8b62b', '#c8dc4b', '#f78fb3', '#fffaf0', '#8b9097'], root = document.querySelector('.u-apps'), grid = root.querySelector('.grid'), inside = root.querySelector('.inside'), name = inside.querySelector('input');
const icon = (n, i) => `<button type="button" style="--k: ${inks[(i * 5) % 6]}" aria-label="${n}"><svg viewBox="0 0 40 40" aria-hidden="true" fill="#fff" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${shapes[(i * 3) % 7]}</svg></button>`; grid.innerHTML = names.map(icon).join(''); grid.children[5].insertAdjacentHTML('beforebegin', `<button type="button" class="folder" aria-label="Not now, folder of 9">${games.map((_, i) => `<i style="--k: ${inks[(i + 2) * 5 % 6]}"></i>`).join('')}</button>`); inside.querySelector('div').innerHTML = games.map((n, i) => icon(n, i + 2)).join('');
const folder = grid.querySelector('.folder'), open = on => { inside.hidden = !on; grid.inert = on; folder.ariaExpanded = on; folder.ariaLabel = `${name.value}, folder of 9`; if (!on) folder.focus(); }; folder.addEventListener('click', () => { open(true); inside.querySelector('button').focus(); }); inside.addEventListener('click', event => { if (event.target === inside) open(false); }); inside.addEventListener('keydown', event => { if (event.key === 'Escape' || (event.key === 'Enter' && event.target === name)) { event.preventDefault(); open(false); } });
</script>
```

## Quick settings
Things you change in the dark with one thumb.
> Build the pull-down panel for a phone made for people who hate phones.
- There are six things, and every one's bigger than a thumb.
- On is a colour and a word. Off is plain.
- Brightness really dims the screen while you slide it.
- The torch goes off by itself, and says when.
Avoid: twenty round icons, a glassy blur, words cut short.
Done: someone finds the torch before they find the stairs.
Also: control centre, toggles, pull-down, settings panel
Stage: 600
```html
<style>
/*kit*/
/*phone*/
.u-phone.u-quick { padding: 30px 14px 14px; background: #122466; } .u-quick .panel { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 72px; gap: 10px; height: 100%; } .u-quick button { grid-column: span 2; display: grid; align-content: center; padding: 0 14px; font: 750 1rem/1.15 var(--u-font); text-align: left; color: #fff; background: #3d57b8; border: 0; border-radius: 16px; cursor: pointer; } .u-quick button span { font-weight: 500; } .u-quick button[aria-pressed="true"] { color: #17191c; background: #f8b62b; } .u-quick .tall { position: relative; grid-column: span 2; grid-row: span 3; background: #3d57b8; border-radius: 22px; overflow: hidden; touch-action: none; cursor: ns-resize; } .u-quick .tall i { position: absolute; inset: auto 0 0; height: calc(var(--at) * 100%); background: #fffaf0; } .u-quick .tall b { position: absolute; left: 14px; bottom: 12px; color: #17191c; } .u-quick .dim { position: absolute; inset: 0; background: #000; opacity: calc((1 - var(--light)) * .7); pointer-events: none; } .u-quick :focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
</style>
<section class="u-box"><div class="u-phone u-quick"><div class="panel"></div><i class="dim"></i></div></section>
<script>
/*drag-js*/
const tiles = [['Wi-Fi', 'Nan’s', 'Off', true], ['Earbuds', 'Not here', 'Not here', false], ['Torch', 'Off in 2 min', 'Off', false], ['Quiet', 'Until 7', 'Off', true]], root = document.querySelector('.u-quick'), panel = root.querySelector('.panel'), bars = [['Light', .8], ['Sound', .35]]; let torch;
panel.innerHTML = tiles.map(([name], i) => `<button type="button" data-i="${i}">${name}<span></span></button>`).join('') + bars.map(([name], i) => `<div class="tall" role="slider" tabindex="0" data-b="${i}" aria-label="${name}" aria-valuemin="0" aria-valuemax="100"><i></i><b>${name}</b></div>`).join('');
const show = () => { panel.querySelectorAll('button').forEach((b, i) => { const [, on, off, is] = tiles[i]; b.ariaPressed = is; b.querySelector('span').textContent = is ? on : off; }); panel.querySelectorAll('.tall').forEach((b, i) => { b.style.setProperty('--at', Math.max(.2, bars[i][1])); b.setAttribute('aria-valuenow', Math.round(bars[i][1] * 100)); }); root.style.setProperty('--light', bars[0][1]); };
panel.addEventListener('click', event => { const i = event.target.closest('button')?.dataset.i; if (i === undefined || i === '1') return; tiles[i][3] = !tiles[i][3]; clearTimeout(torch); if (tiles[2][3]) torch = setTimeout(() => { tiles[2][3] = false; show(); }, 120000); show(); }); panel.querySelectorAll('.tall').forEach((b, i) => { let from; drag(b, (event, down) => { bars[i][1] = Math.max(0, Math.min(1, from - (event.clientY - down.clientY) / b.clientHeight)); show(); }, () => { from = bars[i][1]; }); b.addEventListener('keydown', event => { const by = { ArrowUp: .1, ArrowDown: -.1 }[event.key]; if (by) { event.preventDefault(); bars[i][1] = Math.max(0, Math.min(1, bars[i][1] + by)); show(); } }); }); show();
</script>
```

## Volume overlay
Louder, louder, that's enough.
> Build the volume pop-up for a phone's own side buttons.
- It turns up next to the button you're pressing, and goes away by itself.
- It says where the sound's coming out. That's usually the question.
- Past the loud mark it stops once and asks for another press.
- It doesn't cover what you're watching.
Avoid: a box in the middle of the film, a bar with no words, a beep.
Done: nobody's ears hurt on the bus.
Also: sound level, hardware buttons, HUD, loudness warning
Stage: 580
```html
<style>
/*kit*/
/*phone*/
.u-volume { position: relative; width: 262px; margin: 0 auto; } .u-volume .u-phone { width: 250px; margin: 0 0 0 12px; background: #17191c; } .u-volume .u-phone img { width: 100%; height: 100%; object-fit: cover; display: block; } .u-volume .side { position: absolute; left: 0; top: 108px; display: grid; gap: 10px; } .u-volume .side button { width: 28px; height: 62px; margin-left: -8px; padding: 0; background: #f2542d; border: 3px solid #17191c; border-radius: 9px 4px 4px 9px; cursor: pointer; } .u-volume .side button:active { translate: 4px 0; } .u-volume .side button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-volume .pop { position: absolute; left: 34px; top: 96px; display: flex; gap: 12px; align-items: end; padding: 10px; color: #17191c; background: #fffaf0; border: 3px solid #17191c; border-radius: 16px; transition: translate .25s, opacity .25s; } .u-volume .pop.gone { opacity: 0; translate: -24px 0; } .u-volume .steps { display: grid; gap: 3px; width: 24px; } .u-volume .steps i { height: 9px; background: #cfd4da; border-radius: 2px; } .u-volume .steps .on { background: #16794a; } .u-volume .steps .hot { background: #f2542d; } .u-volume .pop p { width: 106px; font-weight: 650; line-height: 1.2; }
</style>
<section class="u-box"><div class="u-volume"><div class="u-phone"><img alt=""></div><div class="side"><button type="button" aria-label="Louder"></button><button type="button" aria-label="Quieter"></button></div><div class="pop" role="status"><div class="steps" aria-hidden="true"></div><p></p></div></div></section>
<script>
/*art-js*/
const root = document.querySelector('.u-volume'), pop = root.querySelector('.pop'), [up, down] = root.querySelectorAll('button'), most = 12, mark = 9; let level = 6, asked = false, hide; root.querySelector('img').src = art(2, 500, 1000);
const show = text => { root.querySelector('.steps').innerHTML = Array.from({ length: most }, (_, i) => { const n = most - i; return `<i class="${n <= level ? n > mark ? 'hot' : 'on' : ''}"></i>`; }).join(''); root.querySelector('p').textContent = text ?? (level ? level > mark ? 'Headphones. Too loud for long' : 'Coming out of your headphones' : 'Silent'); pop.classList.remove('gone'); clearTimeout(hide); hide = setTimeout(() => pop.classList.add('gone'), 2600); };
up.addEventListener('click', () => { if (level === mark && !asked) { asked = true; show('That’s loud enough. Again if you’re sure'); return; } level = Math.min(most, level + 1); show(); }); down.addEventListener('click', () => { level = Math.max(0, level - 1); if (level < mark) asked = false; show(); }); show(); clearTimeout(hide);
</script>
```

## E-reader page
Grey, quiet, and it only does one thing.
> Build the page view for a library's own e-reader.
- Press the right side to go on and the left to go back. No swooshing.
- It says how many minutes are left in the chapter, going by how fast you read.
- The page blinks once when it changes, because that kind of screen does.
- Bigger letters are one press, and your place stays where it was.
Avoid: a page-curl, a white page at midnight, a percentage with a decimal.
Done: someone reads four chapters in a bath.
Also: e-ink, kindle, ebook, page turn, reading device
Stage: 620
```html
<style>
/*kit*/
.u-eink { --w: 19rem; height: 520px; padding: 14px 14px 0; background: #54595f; border: 4px solid #17191c; border-radius: 20px; } .u-eink .page { position: relative; height: 420px; padding: 20px 18px 34px; color: #26282b; background: #dcdcd4; border: 2px solid #17191c; border-radius: 4px; overflow: hidden; } .u-eink .page p { font-size: var(--size, 1.0625rem); line-height: 1.5; } .u-eink .page small { position: absolute; left: 18px; right: 18px; bottom: 10px; display: flex; justify-content: space-between; font-size: .9375rem; } .u-eink .turn { position: absolute; top: 0; bottom: 0; width: 50%; padding: 0; background: none; border: 0; cursor: pointer; } .u-eink .turn:focus-visible { outline: 3px solid #17191c; outline-offset: -5px; } .u-eink .blink { filter: invert(1); } .u-eink footer { display: flex; justify-content: center; gap: 18px; padding: 12px 0; } .u-eink footer button { width: 60px; height: 48px; font: 800 1.25rem/1 var(--u-font); color: #fff; background: #17191c; border: 0; border-radius: 12px; cursor: pointer; } .u-eink footer button:first-child { font-size: 1rem; } .u-eink footer button:focus-visible { outline: 3px solid #f8b62b; }
</style>
<section class="u-box u-eink"><div class="page"><p></p><small><span></span><span></span></small><button type="button" class="turn" style="left: 0" aria-label="Back a page"></button><button type="button" class="turn" style="right: 0" aria-label="Next page"></button></div><footer><button type="button" aria-label="Smaller letters">A</button><button type="button" aria-label="Bigger letters">A</button></footer></section>
<script>
const words = 'The lighthouse at Skerrow had been empty for eleven years when the kettle went missing. Nobody noticed at first. There was only a man called Dunn, who came on the first of the month to oil the hinges, and he took his tea from a flask. But a kettle leaves a ring on a stove, and one morning there was a ring and no kettle, and Dunn sat down on the step to think about it. The door had been locked. The windows were too small for anybody but a gull. He counted the cups. There were four, as there had always been, and one of them was wet. He was not a man who frightened easily. He had once shared a boat with a seal for a whole afternoon. He put the cup back on its hook, said good morning to the empty room in case it mattered, and went up to look at the lamp. It was lit. It had no business to be lit. It had been taken off the charts in the spring of the year his daughter was born, and she was at the university now, studying something to do with bees. Dunn put his hand near the glass. It was warm, the way a chair is warm. Then, from the kitchen, four floors down, came the sound of water beginning to boil.'.split(' '), root = document.querySelector('.u-eink'), page = root.querySelector('.page'), text = page.querySelector('p'), [left, sheet] = page.querySelectorAll('small span'), sizes = [1, 1.0625, 1.25, 1.5]; let size = 1, starts = [0], at = 0, end;
const fill = () => { page.style.setProperty('--size', `${sizes[size]}rem`); const from = starts[at], room = 420 - 62; let lo = 1, hi = words.length - from; while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); text.textContent = words.slice(from, from + mid).join(' '); if (text.offsetHeight <= room) lo = mid; else hi = mid - 1; } end = from + lo; text.textContent = words.slice(from, end).join(' '); const m = Math.ceil((words.length - from) / 60); left.textContent = end >= words.length ? 'End of chapter one' : `${m} ${m === 1 ? 'minute' : 'minutes'} left in chapter`; sheet.textContent = at + 1; };
const blink = () => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; page.classList.add('blink'); setTimeout(() => page.classList.remove('blink'), 90); }, [back, next] = root.querySelectorAll('.turn'), [small, big] = root.querySelectorAll('footer button'); next.addEventListener('click', () => { if (end >= words.length) return; starts = [...starts.slice(0, at + 1), end]; at++; fill(); blink(); }); back.addEventListener('click', () => { if (!at) return; at--; fill(); blink(); }); const scale = by => { size = Math.max(0, Math.min(3, size + by)); starts = [starts[at]]; at = 0; if (starts[0]) { starts.unshift(0); at = 1; } fill(); blink(); }; small.addEventListener('click', () => scale(-1)); big.addEventListener('click', () => scale(1)); fill(); document.fonts?.ready.then(fill);
</script>
```

## App switcher
Everything that's open, side by side.
> Build the task switcher for a rugged phone used by farm vets.
- Each card is the real page you left, not an icon.
- Flick one up and it's gone. The rest close the gap.
- With a keyboard, arrows move and Delete closes.
- There's no "close all". It doesn't save the battery, and it says so.
Avoid: a stack you can't tell apart, a cross on every card, a "clean up" button.
Done: they get back to the cow in one swipe.
Also: recent apps, multitasking, task view, open windows
Stage: half 560
```html
<style>
/*kit*/
.u-recent { --w: 30rem; padding: 20px 0 16px; color: #fff; background: #17191c; border-radius: 22px; overflow: hidden; } .u-recent .cards { display: flex; gap: 14px; padding: 6px max(16px, calc(50% - 92px)); overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; } .u-recent .card { flex: none; width: 184px; scroll-snap-align: center; touch-action: pan-x; cursor: grab; transition: transform .2s, opacity .2s; } .u-recent .card.held { transition: none; } .u-recent .card b { display: block; margin-bottom: 8px; } .u-recent .card div { height: 288px; padding: 14px; color: #17191c; background: var(--k); border-radius: 18px; overflow: hidden; } .u-recent .card:focus-visible { outline: 3px solid #f8b62b; outline-offset: 4px; border-radius: 12px; } .u-recent .card h4 { font-size: 1.5rem; line-height: 1.05; font-weight: 850; letter-spacing: -.04em; } .u-recent .card p { margin: 6px 0 12px; line-height: 1.25; } .u-recent > p { min-height: 2.8em; padding: 12px 20px 0; text-align: center; }
</style>
<section class="u-box u-recent"><div class="cards" role="listbox" aria-label="Open now"></div><p role="status">Flick one up to close it.</p></section>
<script>
/*drag-js*/
const open = [['Records', '#c8dc4b', 'Buttercup', 'Lame, near hind. Seen Tuesday. Bit the vet.', '<path fill="#fffaf0" d="M20 70V38q0-10 12-10h66l14-12 6 8 12 4-4 14-14 4v24"/><path d="M34 70V52M104 70V50"/>'], ['Maps', '#8ecbf5', '14 minutes', 'Second gate, not the first. The first’s got a bull.', '<path d="M12 80q34-50 60-34t58-34"/><circle cx="130" cy="12" r="8" fill="#f2542d"/>'], ['Phone', '#fffaf0', 'Mrs Tully', 'Rang twice. It’s about the goose again.', '<path fill="#fff" d="M50 60q-14-24 4-42 10-10 24-4l20 8-12 6-6 20 12 22z"/><path fill="#f8b62b" d="m98 22 14 4-14 2"/>'], ['Weather', '#f8b62b', 'Rain at two', 'Then more of it.', '<path fill="#fff" d="M36 52q-20-2-16-18 6-12 20-8 8-18 28-12 18 4 18 18 18 2 14 14-4 8-16 6z"/><path d="M40 64l-6 14M62 64l-6 14M84 64l-6 14"/>']], root = document.querySelector('.u-recent'), box = root.querySelector('.cards'), say = root.querySelector('p');
box.innerHTML = open.map(([name, k, title, text, art]) => `<div class="card" role="option" tabindex="0" aria-label="${name}: ${title}" data-n="${name}"><b>${name}</b><div style="--k: ${k}"><h4>${title}</h4><p>${text}</p><svg viewBox="0 0 144 88" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${art}</svg></div></div>`).join('');
const close = card => { const next = card.nextElementSibling ?? card.previousElementSibling; card.style.transform = 'translateY(-420px)'; card.style.opacity = 0; setTimeout(() => { card.remove(); next?.focus({ preventScroll: true }); say.textContent = next ? `${card.dataset.n} closed. Closing the rest won’t save the battery.` : 'Nothing open. Peace.'; }, 190); };
for (const card of box.children) drag(card, (event, down) => { card.style.transform = `translateY(${Math.min(20, event.clientY - down.clientY)}px)`; }, () => { card.classList.add('held'); }, (event, down) => { card.classList.remove('held'); const y = +card.style.transform.match(/-?[\d.]+/)?.[0] || 0; if (y < -90) close(card); else card.style.transform = ''; }); box.addEventListener('keydown', event => { const card = event.target.closest('.card'); const to = { ArrowRight: card.nextElementSibling, ArrowLeft: card.previousElementSibling }[event.key]; if (to) { event.preventDefault(); to.focus(); } if (event.key === 'Delete' || event.key === 'Backspace') { event.preventDefault(); close(card); } }); box.scrollLeft = 198;
</script>
```

## Crown list
Turn the little wheel and the list goes by.
> Build the menu for a watch worn by people in gloves.
- What's in the middle is biggest, and that's what a press picks.
- Turn the crown by dragging it, by scrolling, or with the arrow keys.
- It clicks into place on each one. It never stops halfway.
- Six things at most.
Avoid: a honeycomb, a list of twelve point type, a thing you have to swipe.
Done: it works with mittens on.
Also: watch menu, digital crown, rotary, wheel list, wearable
Stage: 460
```html
<style>
/*kit*/
/*watch*/
.u-watch .crown.big { right: -31px; top: 86px; z-index: 1; width: 25px; height: 78px; padding: 0; background: #cfd4da; border: 3px solid #17191c; border-radius: 0 9px 9px 0; cursor: ns-resize; touch-action: none; overflow: hidden; } .u-watch .crown.big svg { position: absolute; left: 0; width: 25px; height: 200px; top: calc(-60px + var(--turn, 0px)); stroke: #17191c; stroke-width: 2; } .u-watch .crown.big:focus-visible { outline: 3px solid #2f55e0; } .u-watch ul { position: absolute; left: 0; right: 0; top: 50%; } .u-watch li { position: absolute; left: 0; right: 0; height: 62px; margin-top: -31px; display: grid; place-items: center; font-size: 1.625rem; font-weight: 850; letter-spacing: -.04em; transition: transform .16s, opacity .16s; } .u-watch .face { cursor: pointer; } .u-watch .face::before { content: ""; position: absolute; left: 14px; right: 14px; top: calc(50% - 31px); height: 62px; background: #f8b62b; border-radius: 18px; } .u-watch .on { color: #17191c; }
</style>
<section class="u-box"><div class="u-watch"><button type="button" class="crown big" role="slider" aria-label="Menu" aria-valuemin="1" aria-valuemax="6"></button><div class="face"><ul aria-hidden="true"></ul></div></div></section>
<script>
/*drag-js*/
const items = ['Timer', 'Torch', 'Bus', 'Find phone', 'Weather', 'Ring Jo'], done = ['4:00, going', 'It’s on', '6 minutes', 'Beeping', 'Sleet', 'Ringing'], root = document.querySelector('.u-watch'), list = root.querySelector('ul'), crown = root.querySelector('.crown'), face = root.querySelector('.face'); let at = 2, picked = -1, from, turned = 0; crown.innerHTML = `<svg viewBox="0 0 25 200" aria-hidden="true"><path d="${Array.from({ length: 20 }, (_, i) => `M0 ${i * 10 + 2}h25`).join('')}"/></svg>`;
list.innerHTML = items.map(() => '<li></li>').join(''); const show = () => { [...list.children].forEach((li, i) => { const d = i - at; li.textContent = i === picked ? done[i] : items[i]; li.className = d ? '' : 'on'; li.style.transform = `translateY(${d * 58}px) scale(${1 - Math.min(.45, Math.abs(d) * .22)})`; li.style.opacity = Math.max(0, 1 - Math.abs(d) * .36); }); crown.setAttribute('aria-valuenow', at + 1); crown.setAttribute('aria-valuetext', picked === at ? done[at] : items[at]); };
const roll = by => { const to = Math.max(0, Math.min(5, at + by)); if (to !== at) { at = to; picked = -1; turned = (turned + by * 5) % 10; crown.style.setProperty('--turn', `${turned}px`); show(); } }, pick = () => { picked = picked === at ? -1 : at; show(); };
drag(crown, event => { const steps = Math.trunc((event.clientY - from) / 18); if (steps) { roll(steps); from += steps * 18; } }, down => { from = down.clientY; }); let spun = 0; root.addEventListener('wheel', event => { event.preventDefault(); if (event.timeStamp - spun > 110) { spun = event.timeStamp; roll(Math.sign(event.deltaY)); } }, { passive: false }); crown.addEventListener('keydown', event => { const by = { ArrowDown: 1, ArrowUp: -1 }[event.key]; if (by) { event.preventDefault(); roll(by); } if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pick(); } }); face.addEventListener('click', event => { const y = event.clientY - face.getBoundingClientRect().y - face.clientHeight / 2; if (Math.abs(y) < 32) pick(); else roll(Math.sign(y)); }); show();
</script>
```

## Smart glasses
Two words, floating next to the thing.
> Build what you see through a pair of walking-tour glasses.
- It only labels what you're looking at. Everything else is just the street.
- Never more than one label at a time, and never over a face.
- Move about with the mouse, a finger or the arrow keys, and your head turns.
- Look away and it goes.
Avoid: a border of gauges, names over strangers, anything in the middle of the road.
Done: they look at the building, not at the glasses.
Also: augmented reality, AR, heads-up display, overlay
Stage: wide 460
```html
<style>
/*kit*/
.u-specs { --w: 52rem; } .u-specs .view { position: relative; overflow: hidden; border: 9px solid #17191c; border-radius: 60px 60px 90px 90px; cursor: crosshair; touch-action: none; } .u-specs .view svg { height: 320px; } .u-specs .view:focus-visible { outline: 3px solid #2f55e0; outline-offset: 3px; } .u-specs .tag { position: absolute; left: var(--x); top: var(--y); translate: -50% -100%; width: max-content; max-width: 220px; padding: 8px 13px 9px; font-weight: 650; line-height: 1.2; color: #fff; background: #17191c; border-radius: 10px; transition: opacity .15s; } .u-specs .tag b { display: block; font-size: 1.25rem; font-weight: 850; letter-spacing: -.03em; } .u-specs .tag::after { content: ""; position: absolute; left: 50%; top: 100%; translate: -50%; border: 8px solid transparent; border-top-color: #17191c; } .u-specs .tag.gone { opacity: 0; } .u-specs p { margin-top: 12px; }
</style>
<section class="u-box u-specs"><div class="view" tabindex="0" role="application" aria-label="A street. Look about with the arrow keys"><svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg><div class="tag" role="status"></div></div><p>Look at something. The bakery, the clock, the odd little door.</p></section>
<script>
const spots = [[132, 150, 70, 'Baker since 1911', 'Buns at eleven, gone by noon'], [398, 140, 50, 'Four minutes slow', 'It’s been that way since the war'], [560, 226, 46, 'For the lamplighter', 'He was very short'], [716, 128, 66, 'Number 38', 'Next one in six minutes']], view = document.querySelector('.u-specs .view'), svg = view.firstChild, tag = view.querySelector('.tag'); let eye = [390, 90], was = -2;
svg.innerHTML = '<path fill="#8ecbf5" d="M0 0h800v320H0z"/><g stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="#f8b62b" d="M20 270V84l112-54 112 54v186z"/><path fill="#fffaf0" d="M44 150h176v82H44z"/><path fill="#f2542d" d="M36 126h192l12 34H24z"/><path fill="#a5683e" d="M66 214q0-20 24-20t24 20zM134 214q0-20 24-20t24 20z"/><path fill="#cfd4da" d="M330 270V70l68-52 68 52v200z"/><circle cx="398" cy="140" r="28" fill="#fff"/><path d="M398 140v-19M398 140l13 8"/><path fill="#7b1832" d="M374 270v-62q0-26 24-26t24 26v62z"/><path fill="#f78fb3" d="M486 270V100h150v170z"/><path fill="#dcefff" d="M506 124h42v50h-42zM576 124h42v50h-42z"/><path fill="#16794a" d="M544 270v-34q0-14 16-14t16 14v34z"/><path stroke-width="8" d="M716 270V120"/><path fill="#f2542d" d="M684 92h64v44h-64z"/></g><text x="716" y="122" text-anchor="middle" fill="#fff" style="font: 850 24px var(--u-font)">38</text><path fill="#8b9097" d="M0 270h800v50H0z"/><path stroke="#17191c" stroke-width="4" d="M0 270h800"/>';
let pan = 0; const turn = (at, w = view.clientWidth) => { pan = w < 800 ? Math.max(0, Math.min(800 - w, at)) : (800 - w) / 2; svg.setAttribute('viewBox', `${pan} 0 ${w} 320`); };
const look = () => { const i = spots.findIndex(([x, y, r]) => Math.hypot(eye[0] - x, eye[1] - y) < r + 14); if (i !== was) tag.classList.toggle('gone', i < 0); was = i; if (i < 0) return; const [x, y, , a, b] = spots[i], half = () => tag.offsetWidth / 2 + 10; tag.innerHTML = `<b>${a}</b>${b}`; tag.style.setProperty('--x', `${Math.max(half(), Math.min(view.clientWidth - half(), x - pan))}px`); tag.style.setProperty('--y', `${Math.max(tag.offsetHeight + 12, y - 34)}px`); };
const see = event => { const r = view.getBoundingClientRect(), x = event.clientX - r.x - 9, w = view.clientWidth; turn((800 - w) * x / w); eye = [x + pan, event.clientY - r.y - 9]; look(); }; view.addEventListener('pointermove', see); view.addEventListener('pointerdown', see); view.addEventListener('keydown', event => { const to = { ArrowRight: 1, ArrowLeft: -1 }[event.key]; if (to) { event.preventDefault(); const i = Math.max(0, Math.min(3, (was < 0 ? 1 : was) + to)); eye = spots[i].slice(0, 2); turn(eye[0] - view.clientWidth / 2); look(); } }); new ResizeObserver(() => { turn(eye[0] - view.clientWidth / 2); look(); }).observe(view);
</script>
```

## Wallet
Cards in a pile, the one you need on top.
> Build the pass wallet for a town where everything's still a different card.
- They overlap, so you can see the top of each.
- Press one and it comes up, big enough to scan. The rest tuck away.
- Today's ticket gets itself to the front.
- The screen goes bright when there's something to scan.
Avoid: a list of names, cards that spin, a shine.
Done: the gate opens the first time.
Also: passes, tickets, loyalty cards, membership
Stage: 600
```html
<style>
/*kit*/
/*phone*/
.u-phone.u-wallet { padding: 24px 12px; background: #17191c; transition: background .25s; } .u-wallet.bright { background: #fff; } .u-wallet button { position: absolute; left: 12px; right: 12px; top: 0; height: 230px; padding: 14px 16px; font: 600 1rem/1.25 var(--u-font); text-align: left; color: var(--on, #17191c); background: var(--k); border: 3px solid #17191c; border-radius: 18px; cursor: pointer; display: flex; flex-direction: column; transform: translateY(var(--y)); transition: transform .35s cubic-bezier(.3, 1.2, .6, 1); } .u-wallet button b { font-size: 1.375rem; line-height: 1.1; font-weight: 850; letter-spacing: -.04em; } .u-wallet button svg { height: 78px; margin-top: auto; background: #fff; border-radius: 8px; } .u-wallet button:focus-visible { outline: 3px solid #f8b62b; outline-offset: -8px; }
</style>
<section class="u-box"><div class="u-phone u-wallet"></div></section>
<script>
const cards = [['Mill Road Library', 'Two books due on Friday', '#c8dc4b'], ['The baths', '7 swims left', '#8ecbf5'], ['Beans', 'One more and it’s free', '#f8b62b'], ['17:42 to Dent', 'Today. Sit in coach B', '#f2542d']], root = document.querySelector('.u-wallet'); let up = -1;
root.innerHTML = cards.map(([name, text, k], n) => { let x = 12, bars = ''; for (let i = 0; x < 206; i++) { const w = 2 + (i * 7 + n * 5) % 5; if (i % 2 === 0) bars += `<rect x="${x}" y="10" width="${w}" height="58"/>`; x += w; } return `<button type="button" style="--k: ${k}" aria-pressed="false"><b>${name}</b>${text}<svg viewBox="0 0 220 78" preserveAspectRatio="none" aria-hidden="true" fill="#17191c">${bars}</svg></button>`; }).join('');
const all = [...root.children], show = () => { let tucked = 0; all.forEach((b, i) => { b.ariaPressed = i === up; b.style.setProperty('--y', `${up < 0 ? 24 + i * 72 : i === up ? 40 : 330 + tucked++ * 40}px`); }); root.classList.toggle('bright', up >= 0); }; all.forEach((b, i) => b.addEventListener('click', () => { up = up === i ? -1 : i; show(); })); show();
</script>
```

## Install prompt
How to keep it, on the phone they've got.
> Build the "put us on your home screen" sheet for a chip shop's ordering site.
- It shows the real steps for this phone, with the real symbols.
- It turns up after your second order, not the second you arrive.
- "Not now" means not for a month.
- It says what you get: the menu, one press, no app shop.
Avoid: "Download our app!", a sheet over the menu on the first visit, instructions for the wrong phone.
Done: nan does it by herself.
Also: add to home screen, PWA, web app, A2HS
Stage: 600
```html
<style>
/*kit*/
/*btn*/
/*phone*/
.u-keep2 .u-phone { background: #f8b62b; } .u-keep2 .menu { padding: 38px 18px; } .u-keep2 .menu li { display: flex; justify-content: space-between; padding: 9px 0; font-weight: 650; border-bottom: 2px solid #17191c; } .u-keep2 .sheet { position: absolute; left: 0; right: 0; bottom: 0; padding: 20px 18px 22px; color: #17191c; background: #fffaf0; border: 0; border-top: 3px solid #17191c; border-radius: 24px 24px 0 0; transition: translate .3s; } .u-keep2 .sheet.gone { translate: 0 105%; visibility: hidden; transition: translate .3s, visibility 0s .3s; } .u-keep2 .sheet ol { display: grid; gap: 10px; margin: 14px 0; } .u-keep2 .sheet li { display: grid; grid-template-columns: 44px 1fr; gap: 12px; align-items: center; font-weight: 600; line-height: 1.25; } .u-keep2 .sheet li svg { width: 44px; } .u-keep2 footer { display: flex; justify-content: space-between; align-items: center; gap: 8px; } .u-keep2 footer .u-btn { --pad: 10px; }
</style>
<section class="u-box u-keep2"><div class="u-phone"><div class="menu"><h3>Codfather</h3><ul><li>Cod<span>£7.40</span></li><li>Chips<span>£3.10</span></li><li>Peas<span>£1.50</span></li></ul></div><div class="sheet"><h3>Keep the menu handy</h3><ol></ol><footer><button type="button" class="u-btn">Not now</button><button type="button" class="u-btn swap"></button></footer></div></div></section>
<script>
const art = { share: '<path fill="#fff" d="M12 18h20v18H12z"/><path d="M22 26V7M15 13l7-7 7 7"/>', dots: '<path stroke-width="7" d="M22 9h.1M22 22h.1M22 35h.1"/>', add: '<rect x="7" y="7" width="30" height="30" rx="8" fill="#fff"/><path d="M22 14v16M14 22h16"/>' }, steps = { iPhone: [['share', 'Press this at the bottom'], ['add', 'Then “Add to Home Screen”']], Android: [['dots', 'Press this at the top'], ['add', 'Then “Add to Home screen”']] }, root = document.querySelector('.u-keep2'), sheet = root.querySelector('.sheet'), [no, swap] = root.querySelectorAll('footer button'); let phone = /Android/.test(navigator.userAgent) ? 'Android' : 'iPhone';
const show = () => { root.querySelector('ol').innerHTML = steps[phone].map(([k, text]) => `<li><svg viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${art[k]}</svg>${text}</li>`).join(''); swap.textContent = phone === 'iPhone' ? 'On Android?' : 'On iPhone?'; };
swap.addEventListener('click', () => { phone = phone === 'iPhone' ? 'Android' : 'iPhone'; show(); }); no.addEventListener('click', () => { sheet.classList.add('gone'); setTimeout(() => sheet.classList.remove('gone'), 2600); }); show();
</script>
```
