---
title: Out and about
order: 30
group: Everyday life
intro: For halls, festivals, museums, libraries and cinemas. Most of these get used standing up, in a coat.
ink: pink
cover: bookshelf 520
---

## Bookshelf
Spines you can pull out.
> Build the "what's in the reading room" shelf for a village library's website.
- Real spines: different heights, different widths, titles going up the side.
- Press one and it slides up off the shelf, and its details appear underneath.
- The thick ones really are longer books.
- There's always one pulled out, so you can see that they do.
Avoid: a grid of covers all the same size, a curved carousel, fake leather.
Done: somebody borrows the one about sheds.
Also: library, book spines, collection, reading list
Stage: half 520
```html
<style>
/*kit*/
.u-shelf { --w: 31rem; } .u-shelf .row { display: flex; align-items: flex-end; gap: 2px; height: 262px; padding: 0 8px; border-bottom: 14px solid var(--u-ink); } .u-shelf .row button { flex: var(--n) 1 0; min-width: 26px; display: flex; align-items: center; justify-content: space-between; height: var(--h); padding: 10px 0; font: 800 1rem/1.05 var(--u-font); letter-spacing: -.02em; writing-mode: vertical-rl; white-space: nowrap; color: var(--c); background: var(--k); border: 2px solid #17191c; border-radius: 4px 4px 0 0; cursor: pointer; transition: translate .25s; } .u-shelf .row button::after { content: ""; width: 100%; height: 12px; border: solid currentColor; border-width: 2px 0; } .u-shelf [aria-pressed="true"] { translate: 0 -20px; box-shadow: 0 20px 0 -2px #17191c33; } .u-shelf .row button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-shelf .about { min-height: 7.2em; margin-top: 16px; } .u-shelf .about h3 { font-size: 1.75rem; } .u-shelf .about p { margin-top: 5px; } @media (prefers-reduced-motion: reduce) { .u-shelf .row button { transition: none; } }
</style>
<section class="u-box u-shelf"><div class="row"></div><div class="about" role="status"></div></section>
<script>
const books = [['Goats I Have Known', 'Bill Airey', 212, 236, '#f2542d', '#17191c', 'Eleven goats. Three of them were nice.'], ['Bread', 'Ruth Capstick', 148, 196, '#fffaf0', '#17191c', 'Flour, water, salt and a very firm tone.'], ['The Wrong Kettle', 'I. Moss', 304, 242, '#2f55e0', '#fff', 'A mystery. It was the sister’s kettle.'], ['Maps of Dent', 'The Parish', 96, 220, '#c8dc4b', '#17191c', 'All four streets, from above.'], ['Knots, Volume Two', 'T. Ellwood', 188, 232, '#7b1832', '#fff', 'There’s no Volume One. It came undone.'], ['Rain', 'Mei Lund', 110, 182, '#8ecbf5', '#17191c', 'Poems. You can guess what about.'], ['A Short History of Sheds', 'Joss Hale', 336, 238, '#f8b62b', '#17191c', 'It isn’t short.'], ['Soup', 'Ola Brandt', 92, 190, '#f78fb3', '#17191c', 'Everything can be soup if you wait.']], root = document.querySelector('.u-shelf'), row = root.querySelector('.row');
row.innerHTML = books.map(([title, , pages, h, k, c]) => `<button type="button" style="--n: ${pages + 60}; --h: ${h}px; --k: ${k}; --c: ${c}">${title}</button>`).join(''); const pick = i => { [...row.children].forEach((b, j) => { b.ariaPressed = i === j; }); const [title, who, pages, , , , blurb] = books[i]; root.querySelector('.about').innerHTML = `<h3>${title}</h3><p>${who}, ${pages} pages</p><p>${blurb}</p>`; }; row.addEventListener('click', event => { const i = [...row.children].indexOf(event.target); if (i >= 0) pick(i); }); pick(6);
</script>
```

## Ticket types
How many of each, and what it comes to.
> Build the ticket picker for a barn dance that lets dogs in.
- Each kind's a real-looking ticket, with a price and a plus and a minus.
- The button does the sum and says it: "Pay £19 for three".
- One that's sold out stays on the list, says so and can't be pressed.
- When there are only a few left, it says how many, once.
Avoid: a booking fee at the end, a drop-down from 0 to 10, "hurry".
Done: they've bought one for the dog.
Also: event tickets, admission, quantity, booking, passes
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-tickets ul { display: grid; gap: 8px; margin: 14px 0; } .u-tickets li { position: relative; display: grid; grid-template-columns: 1fr 44px 1.7rem 44px; align-items: center; min-height: 72px; padding: 8px 12px 8px 20px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 9px; } .u-tickets li::before, .u-tickets li::after { content: ""; position: absolute; top: calc(50% - 9px); width: 18px; height: 18px; background: var(--u-tint); border: 2px solid #17191c; border-radius: 50%; } .u-tickets li::before { left: -11px; clip-path: inset(0 0 0 9px); } .u-tickets li::after { right: -11px; clip-path: inset(0 9px 0 0); } .u-tickets li b { display: block; font-size: 1.125rem; line-height: 1.15; font-weight: 800; letter-spacing: -.03em; } .u-tickets li.gone { color: var(--u-ink); background: none; border-color: var(--u-ink); } .u-tickets li.gone b { text-decoration: line-through; } .u-tickets li .u-btn { --pad: 0; } .u-tickets output { font-size: 1.25rem; font-weight: 850; text-align: center; } .u-tickets > .u-btn { width: 100%; min-height: 52px; }
</style>
<section class="u-box u-tickets"><h3>Barn dance, Friday at seven</h3><ul></ul><button type="button" class="u-btn main"></button></section>
<script>
const kinds = [['Grown-up', 8, 2, 20], ['Under 16', 3, 1, 20], ['Dog', 1, 0, 3], ['Hay bale', 12, 0, 0]], words = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], root = document.querySelector('.u-tickets'), list = root.querySelector('ul'), pay = root.querySelector('.main');
list.innerHTML = kinds.map(([name, , , left]) => left ? `<li><span><b>${name}</b><em style="font-style: normal"></em></span><button type="button" class="u-btn" aria-label="One fewer: ${name}">−</button><output></output><button type="button" class="u-btn" aria-label="One more: ${name}">+</button></li>` : `<li class="gone"><span style="grid-column: 1 / -1"><b>${name}</b>All sat on already</span></li>`).join('');
const show = () => { let sum = 0, many = 0; kinds.forEach(([, price, n, left], i) => { if (!left) return; sum += price * n; many += n; const li = list.children[i], [less, more] = li.querySelectorAll('button'); li.querySelector('output').textContent = n; li.querySelector('em').textContent = left < 5 ? `£${price}, ${words[left - n]} left` : `£${price}`; less.disabled = !n; more.disabled = n >= left; }); pay.disabled = !many; pay.textContent = many ? `Pay £${sum} for ${words[many] ?? many}` : 'Choose some first'; }; list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const li = b.closest('li'); kinds[[...list.children].indexOf(li)][2] += b === li.lastElementChild ? 1 : -1; show(); }); show();
</script>
```

## Festival programme
Three stages, one afternoon, and your clashes.
> Build the "what am I seeing?" planner for a festival in two fields and a barn.
- Each stage is a row, and each act's as wide as it's long.
- Press an act to pick it. Yours go yellow.
- Two at the same time go red, and it says for how long they clash.
- On a phone the stages stay named while the afternoon slides past.
Avoid: a list you have to cross-check, a pop-up for every act, tiny times.
Done: they miss Poems About Rain with their eyes open.
Also: schedule, festival line-up, timetable grid, stages, planner, agenda
Stage: wide 560
```html
<style>
/*kit*/
.u-fest { --w: 60rem; } .u-fest h3 { font-size: 2rem; } .u-fest > p { min-height: 1.4em; margin: 6px 0 14px; } .u-fest .scroll { overflow-x: auto; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-fest .scroll:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-fest .day { position: relative; min-width: 50rem; padding: 34px 10px 8px; color: #17191c; } .u-fest .hour { position: absolute; top: 0; bottom: 0; left: calc(10px + (100% - 20px) * var(--a)); padding: 7px 0 0 6px; font-weight: 650; border-left: 1px solid #17191c33; } .u-fest .stage { position: relative; height: 98px; } .u-fest .stage > b { position: sticky; left: 12px; display: inline-block; height: 26px; font-weight: 800; } .u-fest .stage button { position: absolute; top: 26px; left: calc(var(--a) * 100%); width: calc(var(--n) * 100% - 4px); height: 62px; padding: 4px 9px; font: 700 1rem/1.12 var(--u-font); letter-spacing: -.02em; text-align: left; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-fest .stage [aria-pressed="true"] { background: #f8b62b; } .u-fest .stage .clash { background: #f2542d; } .u-fest .stage button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 1px; } @media (max-width: 40rem) { .u-fest h3 { min-height: 2.2em; font-size: 1.625rem; } .u-fest > p { min-height: 2.8em; } }
</style>
<section class="u-box u-fest"><h3 role="status"></h3><p></p><div class="scroll" tabindex="0" role="group" aria-label="Saturday"><div class="day"></div></div></section>
<script>
const stages = { Barn: [['Brass, Mostly', 12, 13], ['The Wet Socks', 13.33, 14.33], ['Ines and a Fiddle', 14.83, 15.83], ['Everybody, Loudly', 16.33, 17.67]], 'Top field': [['Goat Yoga', 12, 12.83], ['Tug of War', 13.17, 14], ['Mei Plays Spoons', 14.25, 15.25], ['Barn Dance', 15.5, 17]], Tent: [['Storytime', 12.25, 13], ['Poems About Rain', 13.08, 14.08], ['Cake Judging', 14.5, 15.33], ['Quiet Hour', 15.67, 16.67]] }, root = document.querySelector('.u-fest'), day = root.querySelector('.day'), at = h => (h - 12) / 6, acts = Object.values(stages).flat(), mine = new Set([1, 9, 7]); let i = 0;
day.innerHTML = [12, 1, 2, 3, 4, 5].map((h, k) => `<span class="hour" style="--a: ${k / 6}">${h}</span>`).join('') + Object.entries(stages).map(([name, all]) => `<div class="stage"><b>${name}</b>${all.map(([act, from, to]) => `<button type="button" data-i="${i++}" style="--a: ${at(from)}; --n: ${at(to) - at(from)}">${act}</button>`).join('')}</div>`).join('');
const show = () => { const all = [...mine].sort((p, q) => acts[p][1] - acts[q][1]), bad = new Set(); let worst = [0]; all.forEach((p, k) => all.slice(k + 1).forEach(q => { const over = Math.round((Math.min(acts[p][2], acts[q][2]) - Math.max(acts[p][1], acts[q][1])) * 60); if (over > 0) { bad.add(p).add(q); if (over > worst[0]) worst = [over, p, q]; } })); day.querySelectorAll('button').forEach(b => { b.ariaPressed = mine.has(+b.dataset.i); b.className = bad.has(+b.dataset.i) ? 'clash' : ''; }); const n = all.length; root.querySelector('h3').textContent = bad.size ? `Two of yours clash, for ${worst[0]} minutes` : n ? n === 1 ? 'You’re seeing one thing' : `You can see all ${['', '', 'two', 'three', 'four', 'five', 'six'][n] ?? n}` : 'Pick what you’d like to see'; root.querySelector('p').textContent = bad.size ? `${acts[worst[1]][0]} and ${acts[worst[2]][0]} are on at the same time.` : n ? `The first one’s ${acts[all[0]][0]}.` : 'It’s all free, and it all overlaps.'; };
day.addEventListener('click', event => { const k = event.target.dataset.i; if (k) { if (!mine.delete(+k)) mine.add(+k); show(); } }); show();
</script>
```

## Check-in scanner
Point it at a ticket. It says yes or no from across the porch.
> Build the door scanner for volunteers at a village hall, in the dark, in the rain.
- The answer fills the bottom half: green, red or yellow, and always in words.
- Yes says who it is and where they sit, so you can say it to them.
- No says why: it's been used, or it's for tomorrow.
- One button for the next ticket. It doesn't need closing first.
Avoid: a tiny tick, a beep and nothing else, "invalid barcode".
Done: the queue never stops moving.
Also: ticket scanner, QR, admission, door, validate
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-gate { overflow: hidden; color: #17191c; background: #17191c; border: 2px solid #17191c; border-radius: 16px; } .u-gate .see { position: relative; display: grid; place-items: center; height: 216px; } .u-gate .see > svg { width: 128px; padding: 14px; background: #fffaf0; border-radius: 6px; rotate: var(--turn, -7deg); transition: opacity .15s; } .u-gate .see::before { content: ""; position: absolute; inset: 18px 44px; border: 4px solid #fff; border-radius: 14px; clip-path: polygon(0 0, 34px 0, 34px 100%, calc(100% - 34px) 100%, calc(100% - 34px) 0, 100% 0, 100% 34px, 0 34px, 0 calc(100% - 34px), 100% calc(100% - 34px), 100% 100%, 0 100%); } .u-gate .see::after { content: ""; position: absolute; top: 24px; left: 48px; right: 48px; height: 4px; background: #f2542d; opacity: 0; } .u-gate.look .see::after { opacity: 1; animation: u-look .7s ease-in-out; } .u-gate .say { min-height: 208px; display: grid; align-content: space-between; gap: 12px; padding: 18px; background: var(--k); } .u-gate h3 { font-size: 2.25rem; } .u-gate p { margin-top: 6px; } .u-gate .u-btn { width: 100%; } @keyframes u-look { to { top: 188px; } }
</style>
<section class="u-box u-gate"><div class="see"><svg viewBox="0 0 13 13" aria-hidden="true"></svg></div><div class="say"><div role="status"><h3></h3><p></p></div><button type="button" class="u-btn">Scan the next one</button></div></section>
<script>
const seen = [['Come in, Ola', 'Two of you. Row C, seats 4 and 5.', '#c8dc4b'], ['It’s been used', 'It came in at 7:14, by the side door.', '#f2542d'], ['That’s tomorrow', 'It’s a Saturday ticket. Today’s Friday.', '#f8b62b'], ['Come in, Ruth', 'She’s doing the teas. No seat.', '#c8dc4b']], root = document.querySelector('.u-gate'), [title, more] = root.querySelectorAll('h3, p'); let at = 0;
const code = seed => { const eye = (x, y) => `M${x} ${y}h4v4h-4zm1 1v2h2v-2z`; let d = eye(0, 0) + eye(9, 0) + eye(0, 9); for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) if (!(x < 5 && y < 5 || x > 7 && y < 5 || x < 5 && y > 7) && (x * 7 + y * 13 + x * y * seed) % 5 < 2) d += `M${x} ${y}h1v1h-1z`; return `<path fill="#17191c" fill-rule="evenodd" d="${d}"/>`; };
const show = () => { const [a, b, k] = seen[at]; title.textContent = a; more.textContent = b; root.style.setProperty('--k', k); root.style.setProperty('--turn', `${[-7, 5, -3, 9][at]}deg`); root.querySelector('svg').innerHTML = code(at + 2); }; root.querySelector('button').addEventListener('click', () => { at = (at + 1) % seen.length; root.style.setProperty('--k', '#fff'); title.textContent = 'Looking'; more.textContent = 'Hold it still.'; root.querySelector('svg').innerHTML = code(at + 2); root.classList.add('look'); setTimeout(() => { root.classList.remove('look'); show(); }, 700); }); show();
</script>
```

## Guest list
Who's here, who isn't, and who's brought somebody.
> Build the door list for a wedding with a small marquee and a strict aunt.
- The number who've arrived is the biggest thing on it.
- Type two letters and it's down to the right person.
- One press ticks them in and writes down the time. Press again to undo.
- Whoever they're bringing is on the same line, so nobody's turned away.
Avoid: a clipboard with surnames first, a "check in" page for each guest, losing the list when you search.
Done: the aunt puts her pen away.
Also: attendees, door list, RSVP list, arrivals, register
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-door { --w: 30rem; } .u-door header { display: flex; align-items: flex-end; gap: 12px; margin-bottom: 14px; } .u-door header p { font-size: 1.25rem; line-height: 1.1; font-weight: 700; letter-spacing: -.02em; } .u-door ul { height: 326px; margin-top: 10px; overflow-y: auto; } .u-door li { display: flex; align-items: center; gap: 12px; min-height: 65px; border-top: 1px solid; } .u-door li b { display: block; font-size: 1.125rem; font-weight: 750; } .u-door li .u-btn { flex: none; width: 5.6rem; margin-left: auto; } .u-box.u-door li [aria-pressed="true"] { color: #17191c; background: #c8dc4b; border-color: #17191c; box-shadow: none; } .u-door .none { padding: 18px 0; border-top: 1px solid; }
</style>
<section class="u-box u-door"><header><span class="u-big"></span><p>are here,<br>out of 48</p></header><input class="u-input" type="search" placeholder="Find a name" aria-label="Find a name"><ul></ul></section>
<script>
const guests = [['Ruth Capstick', 'Table 1, on her own', '1:52'], ['Bill Airey', 'Table 1, and the goat’s outside', ''], ['Mei Lund', 'Table 3, and Tom', '2:04'], ['Priya Nair', 'Table 3, and two small ones', ''], ['Joss Hale', 'Table 6, and somebody new', ''], ['Ines Moss', 'Table 2, on her own', '1:47'], ['Ola Brandt', 'Table 2, and Marnie', '']], heads = [1, 1, 2, 3, 2, 1, 2], root = document.querySelector('.u-door'), list = root.querySelector('ul'), find = root.querySelector('input');
const show = () => { const q = find.value.trim().toLowerCase(), hits = guests.map((g, i) => [g, i]).filter(([g]) => g[0].toLowerCase().includes(q)); root.querySelector('.u-big').textContent = 27 + guests.reduce((a, g, i) => a + (g[2] ? heads[i] : 0), 0); list.innerHTML = hits.map(([[name, more, when], i]) => `<li><span><b>${name}</b>${more}</span><button type="button" class="u-btn" data-i="${i}" aria-pressed="${!!when}" aria-label="${name}${when ? `, here at ${when}` : ' is here'}">${when || 'Here'}</button></li>`).join('') || '<li class="none">Not on the list. Ask who they came with.</li>'; };
find.addEventListener('input', show); list.addEventListener('click', event => { const i = event.target.dataset.i; if (i) { guests[i][2] = guests[i][2] ? '' : '2:11'; show(); list.querySelector(`[data-i="${i}"]`)?.focus({ preventScroll: true }); } }); show();
</script>
```

## Exhibit label
What it is, how old it is and why anyone kept it.
> Build the label for one small thing in a wool museum.
- What it is comes first, in plain words, then when and what it's made of.
- There are three lengths: a line, one for children, and the long one.
- It's drawn next to your hand, because nobody can picture 19 centimetres.
- The number's big. It's the same as the one on the case.
Avoid: "artefact", a paragraph about the donor, grey text on glass.
Done: people read it out to each other.
Also: museum label, caption, object, gallery label, interpretation
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-exhibit { --w: 32rem; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 4px; } .u-exhibit .see { position: relative; padding: 16px 18px 10px; background: #f78fb3; border-bottom: 2px solid #17191c; } .u-exhibit .see b { position: absolute; top: 12px; left: 16px; font-size: 3.5rem; line-height: .85; font-weight: 850; letter-spacing: -.06em; } .u-exhibit .words { padding: 18px; } .u-exhibit h3 { font-size: 1.875rem; } .u-exhibit .when { margin: 4px 0 10px; font-weight: 650; } .u-exhibit .long { min-height: 7em; } .u-exhibit .how { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-exhibit .how .u-btn { --pad: 4px; } @media (max-width: 26rem) { .u-exhibit .long { min-height: 9.8em; } }
</style>
<article class="u-box u-exhibit"><div class="see"><b>12</b><svg viewBox="0 0 460 150" role="img" aria-label="The stick, next to a hand" stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path fill="#fffaf0" d="M300 142c-10-22-30-34-42-46-8-9 4-20 15-13l22 14-4-60c0-13 17-14 19-1l6 36 1-48c0-13 19-13 20 0l3 47 9-41c3-12 20-9 19 4l-6 45 14-25c6-11 21-4 17 8-10 34-16 44-18 80z"/><path fill="#d99a4e" d="M84 104q58-32 112-22l52-2q12 7 0 16l-48 6q-44 34-88 30-34-4-28-28z"/><path fill="none" d="M126 112q-10-12 0-15 6-1 8 5 4-7 9-5 8 5-6 18zM158 96l8 16M170 93l8 16M182 91l7 14M212 87v11"/></svg></div><div class="words"><h3>A stick for knitting faster</h3><p class="when">Sycamore, about 1840, 19 cm</p><p class="long" role="status"></p><div class="how" role="group" aria-label="How long"></div></div></article>
<script>
const says = { 'One line': 'It went in your belt and held one needle, so you had a hand free.', 'For children': 'Can you knit while you walk to school? They could. The stick held one needle still, so their fingers could go really fast. Can you find the heart?', 'The long one': 'You tucked it in your belt and stood a needle in the end of it. That left one hand free to flick the wool, and you could knit walking, talking or minding sheep. They were often presents. Somebody carved the heart, and nobody’s written down who.' }, root = document.querySelector('.u-exhibit'), how = root.querySelector('.how');
how.innerHTML = Object.keys(says).map(k => `<button type="button" class="u-btn">${k}</button>`).join(''); const pick = k => { root.querySelector('.long').textContent = says[k]; for (const b of how.children) b.ariaPressed = b.textContent === k; }; how.addEventListener('click', event => { if (event.target.matches('button')) pick(event.target.textContent); }); pick('For children');
</script>
```

## Wayfinding sign
Big arrows, few words, and they're right from where you're standing.
> Build the signs for a town hall where everybody asks the same four things.
- One arrow, one place and how many minutes. That's a line.
- Say where the sign's going, and every arrow turns to be right from there.
- If you're already at it, it says so and there's no arrow.
- It's readable from ten steps away, because that's where they'll be.
Avoid: an arrow pointing down for "straight on", eight places on one sign, pictures only.
Done: nobody at the front desk says "through there on the left".
Also: directional sign, arrows, signpost, indoor navigation
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-sign { --w: 32rem; } .u-sign ul { padding: 6px 18px; color: #17191c; background: #f8b62b; border: 3px solid #17191c; border-radius: 14px; } .u-sign li { display: flex; align-items: center; gap: 16px; height: 78px; font-size: 2rem; line-height: 1; font-weight: 850; letter-spacing: -.045em; border-top: 3px solid #17191c; } .u-sign li:first-child { border: 0; } .u-sign li span { margin-left: auto; font-size: 1.125rem; font-weight: 700; letter-spacing: -.02em; } .u-sign li svg { flex: none; width: 50px; padding: 9px; background: #17191c; border-radius: 9px; fill: none; stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; } .u-sign li path { transform-origin: 12px 12px; rotate: var(--turn); transition: rotate .5s; } .u-sign li.here svg { background: #fff; } .u-sign li circle { display: none; fill: #f2542d; stroke: #17191c; } .u-sign li.here path { display: none; } .u-sign li.here circle { display: block; } .u-sign .where { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; } .u-sign .where b { margin-right: 4px; font-weight: 650; } @media (max-width: 30rem) { .u-sign li { height: 68px; gap: 12px; font-size: 1.625rem; } .u-sign li svg { width: 44px; } .u-sign .where b { width: 100%; } .u-sign .u-btn { --pad: 8px; flex: 1 1 auto; } } @media (prefers-reduced-motion: reduce) { .u-sign li path { transition: none; } }
</style>
<section class="u-box u-sign"><ul></ul><div class="where" role="group" aria-label="Hang it at the"><b>Hang it at the</b></div></section>
<script>
const places = ['Toilets', 'Café', 'Main hall', 'Quiet room'], from = { 'front door': [[90, 1], [0, 2], [-90, 1], [45, 3]], 'top of the stairs': [[180, 2], [135, 3], [90, 1], [-90, 1]], café: [[-45, 1], null, [180, 2], [0, 4]] }, root = document.querySelector('.u-sign'), list = root.querySelector('ul'), set = root.querySelector('.where'), turns = [0, 0, 0, 0];
list.innerHTML = places.map(p => `<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4M5 11l7-7 7 7"/><circle cx="12" cy="12" r="7"/></svg>${p}<span></span></li>`).join(''); set.insertAdjacentHTML('beforeend', Object.keys(from).map(f => `<button type="button" class="u-btn">${f === 'top of the stairs' ? 'stairs' : f}</button>`).join(''));
const way = { 0: 'straight on', 45: 'ahead and right', 90: 'right', 135: 'back and right', 180: 'behind you', '-90': 'left', '-45': 'ahead and left' }, hang = name => { const key = name === 'stairs' ? 'top of the stairs' : name; for (const b of set.querySelectorAll('button')) b.ariaPressed = b.textContent === name; from[key].forEach((go, i) => { const li = list.children[i], say = li.querySelector('span'); li.className = go ? '' : 'here'; if (go) { turns[i] += ((go[0] - turns[i]) % 360 + 540) % 360 - 180; li.style.setProperty('--turn', `${turns[i]}deg`); } say.textContent = go ? `${go[1]} min` : 'It’s this'; li.ariaLabel = go ? `${places[i]}: ${way[go[0]]}, ${go[1]} minutes` : `${places[i]}: you’re here`; }); }; set.addEventListener('click', event => { if (event.target.matches('button')) hang(event.target.textContent); }); hang('front door');
</script>
```

## Headcount
How many are in, and how many more can be.
> Build the door counter for a hall that's allowed 120 people and no more.
- In and out are two big buttons you can hit without looking.
- The number you need is how many more, so that's the heading.
- The hall fills up as they come in. Every dot's a person.
- At the limit it goes red, says so, and "in" stops working.
Avoid: only counting them in, a plus and a minus in the same corner, a percentage.
Done: the fire officer nods.
Also: capacity, occupancy, people counter, clicker, limit
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-headcount h3 { min-height: 2.2em; font-size: 1.75rem; } .u-headcount.full h3 { color: #b0300c; } .u-headcount svg { margin: 10px 0 14px; } .u-headcount .hall { fill: #fffaf0; stroke: #17191c; stroke-width: 4; stroke-linejoin: round; } .u-headcount .p { fill: #17191c1f; } .u-headcount .p.in { fill: #f78fb3; stroke: #17191c; stroke-width: 2; } .u-headcount.full .p.in { fill: #f2542d; } .u-headcount .two { display: grid; grid-template-columns: 1fr 1.7fr; gap: 8px; } .u-headcount .two .u-btn { min-height: 72px; font-size: 1.375rem; font-weight: 800; }
</style>
<section class="u-box u-headcount"><h3 role="status"></h3><svg viewBox="0 0 320 250" aria-hidden="true"></svg><div class="two"><button type="button" class="u-btn">Out</button><button type="button" class="u-btn main">In</button></div></section>
<script>
const root = document.querySelector('.u-headcount'), svg = root.querySelector('svg'), [out, enter] = root.querySelectorAll('button'), most = 120; let n = 112; svg.innerHTML = `<path class="hall" d="M4 78L160 6l156 72v168H4z"/>${Array.from({ length: most }, (_, i) => `<circle class="p" cx="${23 + i % 15 * 19.6}" cy="${232 - Math.floor(i / 15) * 19.6}" r="8"/>`).join('')}`; const dots = [...svg.querySelectorAll('.p')];
const show = () => { const left = most - n; dots.forEach((d, i) => { d.classList.toggle('in', i < n); }); root.classList.toggle('full', !left); enter.disabled = !left; out.disabled = !n; root.querySelector('h3').textContent = left ? `${n} in. Room for ${left} more` : 'Full. One out, then one in'; }; enter.addEventListener('click', () => { n++; show(); }); out.addEventListener('click', () => { n--; show(); }); show();
</script>
```

## Seat view
What you'd see from there, before you've paid.
> Build the "is it a good seat?" step for a small theatre with one annoying pillar.
- Move the seat and the stage moves with you: nearer, further, off to one side.
- The people in front are in it, because they will be.
- If there's a pillar, it's in the picture and it's cheaper.
- The heading's what a friend who'd sat there would say.
Avoid: "restricted view" in small print, a photo from row A for every seat, a 3D tour.
Done: nobody's surprised by the pillar.
Also: view from seat, sightlines, theatre, stadium, preview
Stage: half 640
```html
<style>
/*kit*/
/*range*/
.u-view { --w: 31rem; } .u-view .see { color: #17191c; background: #17191c; border: 3px solid var(--u-ink); border-radius: 12px; overflow: hidden; } .u-view h3 { margin-top: 14px; font-size: 1.75rem; } .u-view h3 + p { margin: 4px 0 12px; } .u-view .pick { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: center; } .u-view .plan { cursor: pointer; touch-action: manipulation; } .u-view label { font-weight: 650; } @media (max-width: 26rem) { .u-view h3 { min-height: 2.2em; } .u-view .pick { gap: 14px; } }
</style>
<section class="u-box u-view"><svg class="see" viewBox="0 0 400 210" aria-hidden="true"></svg><h3 role="status"></h3><p></p><div class="pick"><svg class="plan" viewBox="0 0 224 160" aria-hidden="true"></svg><div><label for="row">Row</label><div class="u-range"><input id="row" type="range" min="0" max="7" value="3"></div><label for="seat">Seat</label><div class="u-range"><input id="seat" type="range" min="0" max="12" value="8"></div></div></div></section>
<script>
const root = document.querySelector('.u-view'), [see, plan] = root.querySelectorAll('svg'), [row, seat] = root.querySelectorAll('input'), blocked = (r, s) => r > 3 && Math.abs(s - 4) < 2;
const stage = '<g stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#8ecbf5" d="M-120-66h240V46h-240z"/><path fill="#c8dc4b" d="M-60 46q40-56 100-20 30-20 60 20z"/><path fill="#e0a35c" d="M-134 46h268l14 22h-296z"/><path fill="#fff" d="M-22 14h40l4 12h-6v24h-8V34h-22v16h-8V30zM18 14l8-16 20 6-4 12-14 4z"/><path fill="none" d="M28-2q-4-14-14-14M36 0q0-14-8-18"/><path fill="#f2542d" d="M-134-66h34q4 60-20 112h-14zM134-66h-34q-4 60 20 112h14zM-140-80h280v16q-20 14-40 0-20 14-40 0-20 14-40 0-20 14-40 0-20 14-40 0-20 14-40 0-20 14-40 0z"/></g>', heads = (y, size, shift) => Array.from({ length: Math.ceil(460 / (size * 3.4)) }, (_, i) => { const x = i * size * 3.4 + shift; return `<path d="M${x - size * 1.5} 214v${y + size * 1.3 - 214}q0-${size * .6} ${size}-${size * .6}h${size}q${size} 0 ${size} ${size * .6}V214z"/><circle cx="${x}" cy="${y}" r="${size}"/>`; }).join('');
const show = () => { const r = +row.value, s = seat.value - 6, k = 1.55 / (1 + r * .19), off = blocked(r, s); row.parentNode.style.setProperty('--at', r / 7); seat.parentNode.style.setProperty('--at', seat.value / 12); see.innerHTML = `<g transform="translate(${200 - s * 13 * k} ${96 + r * 1.5}) skewY(${s * 1.7}) scale(${k * (1 - Math.abs(s) * .025)} ${k})">${stage}</g>` + (off ? `<path fill="#fffaf0" stroke="#17191c" stroke-width="3" d="M${178 - (s - 4) * 70}-4h60v220h-60z"/>` : '') + (r > 1 ? `<g fill="#4a2532" stroke="#17191c" stroke-width="2">${heads(186, 13, 8 + s * 3)}</g>` : '') + (r ? `<g fill="#7b1832" stroke="#17191c" stroke-width="3">${heads(198, 21, 26 - s * 4)}</g>` : ''); plan.innerHTML = '<rect x="52" y="2" width="120" height="18" rx="4" fill="#f2542d" stroke="#17191c" stroke-width="2"/>' + Array.from({ length: 104 }, (_, i) => { const a = Math.floor(i / 13), b = i % 13 - 6, me = a === r && b === s; return `<circle cx="${112 + b * 16.5}" cy="${36 + a * 16}" r="${me ? 8.5 : 5.5}" fill="${me ? '#f8b62b' : '#fff'}" stroke="#17191c" stroke-width="${me ? 3 : 1.5}"/>`; }).join('') + '<rect x="169" y="86" width="18" height="14" fill="#17191c"/>'; const side = s < 0 ? 'left' : 'right', p = root.querySelector('p'); root.querySelector('h3').textContent = off ? 'There’s a pillar. That’s why it’s cheap' : !r ? 'You’ll see right up their noses' : r > 5 ? 'It’s a long way, but you’ll see it all' : Math.abs(s) > 4 ? `You’ll miss whatever’s on the ${side}` : Math.abs(s) < 2 ? 'Bang in the middle. Take it' : `A good one, a bit to the ${side}`; p.textContent = `Row ${'ABCDEFGH'[r]}, seat ${+seat.value + 1}, £${18 - r - (off ? 5 : 0)}`; row.ariaValueText = 'ABCDEFGH'[r]; seat.ariaValueText = +seat.value + 1; };
root.addEventListener('input', show); plan.addEventListener('pointerdown', event => { const box = plan.getBoundingClientRect(), f = 224 / box.width, fit = (n, most) => Math.max(0, Math.min(most, Math.round(n))); row.value = fit(((event.clientY - box.top) * f - 36) / 16, 7); seat.value = fit(((event.clientX - box.left) * f - 112) / 16.5 + 6, 12); show(); }); show();
</script>
```

## Audio guide
Type the number on the case and it tells you.
> Build the handset for a wool museum, for people who've still got their gloves on.
- It names the thing as soon as you've typed the number, so you know you're at the right case.
- Play reads it out loud. The words are on the screen as well.
- A number that isn't there says so, and says which ones are.
- The keys are as big as the ones on a phone box.
Avoid: a list of thirty tracks, a map first, a tiny progress bar.
Done: people look at the cases, not at the handset.
Also: museum guide, keypad, handset, narration, commentary
Stage: 620
```html
<style>
/*kit*/
.u-guide { --w: 19.5rem; padding: 14px; color: #17191c; background: #17191c; border-radius: 30px; } .u-guide .screen { min-height: 236px; padding: 18px; background: #f78fb3; border-radius: 18px; } .u-guide h3 { margin: 14px 0 6px; font-size: 1.375rem; } .u-guide .keys { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; margin-top: 12px; } .u-guide button { height: 54px; font: 800 1.5rem/1 var(--u-font); color: #17191c; background: #fffaf0; border: 0; border-radius: 14px; cursor: pointer; } .u-guide button:active { background: #f78fb3; } .u-guide button:focus-visible { outline: 3px solid #8ecbf5; outline-offset: 2px; } .u-guide .word { font-size: 1.125rem; } .u-guide .go { background: #f8b62b; } .u-guide .go:disabled { color: #fffaf0; background: #4a4d52; cursor: default; }
</style>
<section class="u-box u-guide"><div class="screen" role="status"><b class="u-big"></b><h3></h3><p></p></div><div class="keys"></div></section>
<script>
const cases = { 4: ['A very big sock', 'It’s 61 centimetres from heel to toe, and only the one was ever found.'], 12: ['A stick for knitting faster', 'It went in your belt and held a needle, so you had a hand free for the sheep.'], 17: ['The bell from the mill', 'It rang at five every morning. People moved house to get away from it.'], 23: ['How to count sheep', 'Yan, tan, tethera. It’s one, two, three, if you’re a shepherd.'] }, root = document.querySelector('.u-guide'), [number, name, words] = root.querySelectorAll('.screen > *'), keys = root.querySelector('.keys'), voice = window.speechSynthesis; let typed = '12', on = false;
keys.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 'Clear', 0, 'Play'].map(k => `<button type="button" class="${k === 'Play' ? 'word go' : k === 'Clear' ? 'word' : ''}">${k}</button>`).join(''); const go = keys.querySelector('.go');
const show = () => { const found = cases[typed]; number.textContent = typed || '–'; [name.textContent, words.textContent] = found ?? (!typed ? ['What’s the number?', 'It’s on the corner of the case.'] : typed.length < 2 ? ['Go on', 'If that’s all of it, there’s nothing there. Try 4, 12, 17 or 23.'] : [`There’s no ${typed}`, 'Try 4, 12, 17 or 23.']); go.disabled = !found; go.textContent = on ? 'Stop' : 'Play'; }, hush = () => { on = false; voice?.cancel(); };
keys.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b !== go) { hush(); typed = b.textContent === 'Clear' ? '' : (typed.length > 1 ? '' : typed) + b.textContent; } else if (on) hush(); else if (voice) { const say = new SpeechSynthesisUtterance(`${name.textContent}. ${words.textContent}`); say.lang = 'en-GB'; say.onend = () => { on = false; show(); }; on = true; voice.speak(say); } show(); }); show();
</script>
```

## Raffle draw
Turn the drum, pull one out, shout it.
> Build the raffle for a village fête where the last prize is a ham.
- The drum goes round, then a ticket comes out with its colour and its number.
- The heading's what you'd shout: the ticket, then who's won what.
- Each ticket only comes out once, and the drum gets emptier.
- They go from the worst prize to the best, and the winners stay on the list.
Avoid: a slot machine, confetti, a random number with no ticket.
Done: Mei's won twice and people are muttering.
Also: prize draw, tombola, lucky dip, winner, random pick
Stage: 640
```html
<style>
/*kit*/
/*btn*/
.u-raffle h3 { min-height: 2.2em; font-size: 1.75rem; } .u-raffle svg { stroke: #17191c; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; } .u-raffle .drum { transform-box: view-box; transform-origin: 160px 92px; } .u-raffle .won text { font: 850 38px var(--u-font); letter-spacing: -2px; text-anchor: middle; fill: #17191c; stroke: none; } .u-raffle .u-btn { width: 100%; margin: 6px 0 10px; } .u-raffle .u-rows > li { padding: 8px 0; } .u-raffle .u-rows b { font-weight: 800; }
</style>
<section class="u-box u-raffle"><h3 role="status"></h3><svg viewBox="0 0 320 194" aria-hidden="true"><path fill="none" d="M76 191L160 92l84 99M56 191h208" stroke-width="7"/><g class="drum"><path fill="#fffaf0" d="M126 10h68l48 48v68l-48 48h-68l-48-48V58z"/><g class="in"></g><path d="M160 92V34h22" fill="none" stroke-width="7"/><circle cx="160" cy="92" r="9" fill="#17191c"/></g><g class="won"></g></svg><button type="button" class="u-btn main"></button><ol class="u-rows"></ol></section>
<script>
const inks = { Pink: '#f78fb3', Blue: '#8ecbf5', Yellow: '#f8b62b', Green: '#c8dc4b' }, all = [['Pink', 214, 'Mei'], ['Blue', 38, 'Joss'], ['Yellow', 107, 'Ruth'], ['Pink', 215, 'Mei'], ['Green', 61, 'Tom'], ['Blue', 9, 'Ines'], ['Yellow', 88, 'Bill'], ['Green', 143, 'Priya'], ['Blue', 40, 'Ola'], ['Pink', 230, 'Marnie']], prizes = ['the bath salts', 'a tin with no label', 'Ola’s spare jumper', 'the ham'], root = document.querySelector('.u-raffle'), drum = root.querySelector('.drum'), button = root.querySelector('button'); let left, won;
const show = () => { const last = won.at(-1); root.querySelector('.in').innerHTML = left.map((t, i) => `<rect x="${[98, 134, 188, 206, 92, 130, 176, 204, 110, 150][i]}" y="${[70, 128, 126, 88, 104, 34, 58, 112, 48, 146][i]}" width="26" height="15" rx="2" fill="${inks[t[0]]}" stroke-width="2" transform="rotate(${i * 47 % 90 - 45} ${[111, 147, 201, 219, 105, 143, 189, 217, 123, 163][i]} ${[77, 135, 133, 95, 111, 41, 65, 119, 55, 153][i]})"/>`).join(''); root.querySelector('.won').innerHTML = last ? `<path fill="${inks[last[0]]}" d="M96 112h128v18a10 10 0 0 0 0 20v18H96v-18a10 10 0 0 0 0-20z"/><text x="160" y="153">${last[1]}</text>` : ''; root.querySelector('h3').textContent = `${last[0]} ${last[1]}! ${last[2]}’s won ${prizes[won.length - 1]}`; button.textContent = won.length < 4 ? 'Draw the next one' : 'Put them all back'; root.querySelector('ol').innerHTML = prizes.map((p, i) => `<li><span>${p[0].toUpperCase() + p.slice(1)}</span>${won[i] ? `<b>${won[i][2]}</b>` : '<span>Still to come</span>'}</li>`).join(''); };
const start = () => { left = all.slice(1); won = [all[0]]; show(); }; button.addEventListener('click', async () => { if (won.length > 3) return start(); button.disabled = true; root.querySelector('.won').innerHTML = ''; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) await drum.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(720deg)' }], { duration: 1200, easing: 'cubic-bezier(.4, 0, .2, 1)' }).finished; won.push(left.splice(Math.floor(Math.random() * left.length), 1)[0]); button.disabled = false; show(); root.querySelector('.won').animate([{ transform: 'translateY(-34px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'ease-out' }); }); start();
</script>
```

## Cinema times
What's on, and which ones you'd make.
> Build the "tonight" page for a cinema with one screen and good biscuits.
- Say when you can get there, and the ones you'd miss are crossed out.
- Pick a time and the heading says when you'd be out, adverts included.
- Every time's a button, next to the film it's for.
- If you drag past the one you'd picked, it moves on to the next one you can make.
Avoid: a page for each film, a date picker first, times in a drop-down.
Done: they know they'll catch the last bus.
Also: showtimes, film times, movie listings, screenings, what's on
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-films { --w: 30rem; } .u-films h3 { min-height: 2.2em; font-size: 1.75rem; } .u-films label { display: block; margin-top: 10px; font-weight: 650; } .u-films output { font-weight: 850; } .u-films ul { margin-top: 10px; } .u-films li { display: grid; grid-template-columns: 62px 1fr; align-items: center; gap: 6px 14px; padding: 11px 0; border-top: 1px solid; } .u-films li svg { grid-row: 1 / 3; border-radius: 5px; stroke: #17191c; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; } .u-films li b { display: block; font-size: 1.125rem; line-height: 1.15; font-weight: 800; letter-spacing: -.03em; } .u-films .times { display: flex; flex-wrap: wrap; gap: 6px; } .u-films .times .u-btn { --pad: 13px; } .u-films .times :disabled { text-decoration: line-through; } @media (max-width: 26rem) { .u-films .times .u-btn { --pad: 9px; } }
</style>
<section class="u-box u-films"><h3 role="status"></h3><label for="there">I can be there by <output></output></label><div class="u-range"><input id="there" type="range" min="180" max="540" step="5" value="260"></div><ul></ul></section>
<script>
/*clock-js*/
const films = [['Goat', 'For anybody, 84 minutes', 84, [215, 345, 490], '<path fill="#f8b62b" d="M1 1h60v84H1z"/><path fill="none" d="M20 28Q8 18 14 8M42 28q12-10 6-20"/><path fill="#fff" d="M17 28h28l-5 34q-9 12-18 0zM17 30L6 35l12 6zM45 30l11 5-12 6z"/><path d="M26 42h.1M36 42h.1M28 62h6"/>'], ['The Last Bus to Dent', 'Over 12s, 112 minutes', 112, [255, 440], '<path fill="#2f55e0" d="M1 1h60v84H1z"/><circle cx="45" cy="19" r="8" fill="#fffaf0"/><path fill="#f2542d" d="M8 42h46v28H8z"/><path fill="#fffaf0" d="M14 48h8v9h-8zM27 48h8v9h-8zM40 48h8v9h-8z"/><circle cx="19" cy="70" r="5" fill="#fffaf0"/><circle cx="43" cy="70" r="5" fill="#fffaf0"/>'], ['Big Rain 2', 'With a grown-up, 97 minutes', 97, [300, 395, 525], '<path fill="#8ecbf5" d="M1 1h60v84H1z"/><path fill="#f2542d" d="M8 50q23-38 46 0z"/><path fill="none" d="M31 50v20q0 7-8 6M13 10l-4 9M29 7l-4 9M47 9l-4 9M10 28l-3 7M56 26l-3 7"/>']], root = document.querySelector('.u-films'), slide = root.querySelector('input'), list = root.querySelector('ul'); let pick = [1, 440];
list.innerHTML = films.map(([name, more, , times, poster], i) => `<li><svg viewBox="0 0 62 86" aria-hidden="true">${poster}</svg><p><b>${name}</b>${more}</p><div class="times">${times.map(t => `<button type="button" class="u-btn" data-i="${i}" data-t="${t}" aria-label="${name} at ${clock(t)}">${clock(t)}</button>`).join('')}</div></li>`).join(''); const all = [...list.querySelectorAll('button')];
const show = () => { const from = +slide.value, can = all.filter(b => b.dataset.t >= from).sort((a, b) => a.dataset.t - b.dataset.t); if (can.length && !(pick?.[1] >= from)) pick = [+can[0].dataset.i, +can[0].dataset.t]; if (!can.length) pick = null; root.querySelector('output').textContent = clock(from); slide.ariaValueText = clock(from); slide.parentNode.style.setProperty('--at', (from - 180) / 360); for (const b of all) { b.disabled = b.dataset.t < from; b.ariaPressed = !!pick && +b.dataset.i === pick[0] && +b.dataset.t === pick[1]; } root.querySelector('h3').textContent = pick ? `${films[pick[0]][0]} at ${clock(pick[1])}, and you’re out by ${clock(pick[1] + films[pick[0]][2] + 15)}` : 'You’ve missed them all. There’s always tomorrow'; };
slide.addEventListener('input', show); list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { pick = [+b.dataset.i, +b.dataset.t]; show(); } }); show();
</script>
```

## Library loan
When it's due back, stamped where you'd look.
> Build the loan page for a village library that still likes a rubber stamp.
- The heading's the day it's due. Nothing else is as big.
- Everyone who's had it before you is on the slip too.
- Keep it longer and it gets stamped again, right there.
- When somebody's waiting it says so, and that's the last stamp.
Avoid: "item status: on loan", a red warning a week early, a barcode number.
Done: it comes back on the Monday.
Also: due date, renewal, borrowed, return date, checkout slip
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-library-loan h3 { font-size: 2rem; } .u-library-loan > p { min-height: 2.8em; margin: 6px 0 12px; } .u-library-loan .slip { color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 4px; } .u-library-loan .slip b { display: block; padding: 11px 14px; font-size: 1.125rem; font-weight: 800; letter-spacing: -.02em; border-bottom: 2px solid #17191c; } .u-library-loan .slip ol { display: grid; grid-template-columns: repeat(3, 1fr); } .u-library-loan .slip li { display: grid; place-items: center; height: 50px; border-top: 1px solid #17191c40; } .u-library-loan .slip li:nth-child(-n + 3) { border-top: 0; } .u-library-loan .slip li:not(:nth-child(3n)) { border-right: 1px solid #17191c40; } .u-library-loan .slip span { font: 700 1.125rem/1 ui-monospace, Menlo, monospace; letter-spacing: -.05em; color: #2745bd; rotate: var(--r); } .u-library-loan .slip .me { padding: 5px 6px; color: #b0300c; border: 2px solid; border-radius: 4px; } .u-library-loan .slip .new { animation: u-thump .22s ease-in; } .u-library-loan .u-btn { width: 100%; margin-top: 12px; } @keyframes u-thump { from { scale: 1.8; opacity: 0; } } @media (prefers-reduced-motion: reduce) { .u-library-loan .slip .new { animation: none; } }
</style>
<section class="u-box u-library-loan"><h3 role="status"></h3><p></p><div class="slip"><b>Goats I Have Known</b><ol></ol></div><button type="button" class="u-btn">Keep it three more weeks</button></section>
<script>
const root = document.querySelector('.u-library-loan'), list = root.querySelector('ol'), button = root.querySelector('button'), day = n => new Date(Date.now() + n * 864e5), stamp = n => day(n).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).toUpperCase(), old = [-340, -302, -281, -199, -160, -97, -41], mine = [4];
const show = fresh => { const due = mine.at(-1), all = [...old, ...mine]; list.innerHTML = Array.from({ length: 12 }, (_, i) => all[i] === undefined ? '<li></li>' : `<li><span class="${i < old.length ? '' : 'me'} ${fresh && i === all.length - 1 ? 'new' : ''}" style="--r: ${i * 37 % 13 - 6}deg">${stamp(all[i])}</span></li>`).join(''); root.querySelector('h3').textContent = due < 7 ? `It’s due on ${day(due).toLocaleDateString('en-GB', { weekday: 'long' })}` : `It’s yours till ${day(due).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}`; root.querySelector('p').textContent = ['Nobody’s waiting for it, so you can hang on to it.', 'You can do that once more, unless somebody asks for it.', 'Ines wants it next, so that’s the last stamp you get.'][mine.length - 1]; button.disabled = mine.length > 2; };
button.addEventListener('click', () => { mine.push(mine.at(-1) + 21); show(true); }); show();
</script>
```

## Open and closed sign
Turn the sign on the door, and the website turns with it.
> Build the "are we open?" switch for a shop where one person does everything.
- It's the sign that hangs on the door, and it flips over.
- Popping out writes the time you'll be back, ten minutes from now.
- Whatever it says on the door, it says on the website. That's underneath.
- It swings a bit when it lands. It doesn't if you've asked for less movement.
Avoid: a green dot, "business status", having to change it in two places.
Done: nobody rattles the door handle.
Also: shop sign, open sign, status, back soon, availability
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-shop { --w: 20rem; } .u-shop .door { display: grid; justify-items: center; align-content: start; height: 270px; padding-top: 40px; color: #17191c; background: #8ecbf5; border: 3px solid var(--u-ink); border-radius: 8px; box-shadow: inset 0 0 0 14px #f2542d, inset 0 0 0 17px #17191c; } .u-shop .sign { width: 208px; transform-origin: 50% 4px; } .u-shop .sign svg { margin-bottom: -3px; fill: none; stroke: #17191c; stroke-width: 3; } .u-shop .board { display: grid; align-content: center; gap: 6px; height: 122px; padding: 10px; text-align: center; background: var(--k); border: 3px solid #17191c; border-radius: 12px; } .u-shop .board b { font-size: 2.375rem; line-height: .95; font-weight: 850; letter-spacing: -.05em; } .u-shop > p { min-height: 2.8em; margin: 12px 0; } .u-shop .which { display: grid; grid-template-columns: 1fr 1.3fr 1fr; gap: 6px; } .u-shop .which .u-btn { --pad: 6px; }
</style>
<section class="u-box u-shop"><div class="door"><div class="sign"><svg viewBox="0 0 208 46" aria-hidden="true"><path d="M28 46L104 6l76 40"/><circle cx="104" cy="6" r="4.5" fill="#17191c"/></svg><div class="board"><b></b><span></span></div></div></div><p role="status"></p><div class="which"><button type="button" class="u-btn">Open</button><button type="button" class="u-btn">Popping out</button><button type="button" class="u-btn">Closed</button></div></section>
<script>
const root = document.querySelector('.u-shop'), sign = root.querySelector('.sign'), which = root.querySelector('.which'), soon = () => new Date(Date.now() + 6e5).toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' });
const sides = { Open: () => ['Open', 'Mind the goat', '#c8dc4b', 'We’re open till five. Come in.'], 'Popping out': () => [`Back at ${soon()}`, 'Gone for milk', '#f8b62b', `We’ll be back at ${soon()}. It’s only milk.`], Closed: () => ['Closed', 'Go home', '#fffaf0', 'We’re closed. Try tomorrow, from nine.'] };
const write = name => { const [big, small, k, web] = sides[name](); sign.querySelector('b').textContent = big; sign.querySelector('span').textContent = small; sign.style.setProperty('--k', k); root.querySelector('p').textContent = `The website says: “${web}”`; for (const b of which.children) b.ariaPressed = b.textContent === name; };
which.addEventListener('click', async event => { if (!event.target.matches('button')) return; const name = event.target.textContent; if (matchMedia('(prefers-reduced-motion: reduce)').matches) return write(name); await sign.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg)' }], { duration: 130, easing: 'ease-in' }).finished; write(name); await sign.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0)' }], { duration: 150, easing: 'ease-out' }).finished; sign.animate([0, 6, -4, 2.5, -1.5, 0].map(a => ({ transform: `rotate(${a}deg)` })), { duration: 900, easing: 'ease-out' }); }); write('Open');
</script>
```

## Kiosk start
The first screen, for everybody who walks up to it.
> Build the front screen for a kiosk in a town hall. It's six feet tall, and not everybody is.
- It asks one question. The answers are big enough to hit with an elbow.
- Lower it, and every button's in the bottom half, for a chair or a child.
- The languages are written in their own words, and they change everything.
- Leave it alone for twenty seconds and it goes back to the start for the next person.
Avoid: "touch to begin", a login, a carousel of council news.
Done: the queue at the desk is half as long.
Also: self-service, welcome screen, reception, attract screen, touch screen
Stage: 660
```html
<style>
/*kit*/
.u-kiosk { display: flex; flex-direction: column; gap: 12px; height: 580px; padding: 16px; color: #17191c; background: #fffaf0; border: 3px solid var(--u-ink); border-radius: 20px; } .u-kiosk img { flex: 1; min-height: 0; width: 100%; object-fit: cover; border-radius: 10px; } .u-kiosk:not(.low) img { display: none; } .u-kiosk h3 { font-size: 2.25rem; } .u-kiosk.low h3 { font-size: 1.75rem; } .u-kiosk button { font: 750 1.125rem/1.1 var(--u-font); letter-spacing: -.02em; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 14px; cursor: pointer; } .u-kiosk button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-kiosk .jobs { flex: 1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: 10px; } .u-kiosk.low .jobs { flex: none; gap: 8px; } .u-kiosk .jobs button { padding: 12px 8px; text-wrap: balance; background: var(--k); } .u-kiosk.low .jobs button { height: 66px; padding: 4px 8px; font-size: 1rem; } .u-kiosk .row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-kiosk .row button, .u-kiosk .lower { height: 44px; padding: 0 4px; font-size: 1rem; border-radius: 10px; } .u-kiosk [aria-pressed="true"] { color: #fff; background: #17191c; }
</style>
<section class="u-box u-kiosk"><img alt="" width="320" height="180"><div class="row"></div><h3 role="status"></h3><div class="jobs"></div><button type="button" class="lower"></button></section>
<script>
/*art-js*/
const says = { English: ['What are you here for?', ['I’ve got an appointment', 'I’m visiting somebody', 'I’ve come to pay', 'I’d like a person'], 'Make it lower', 'Put it back up', 'Right. Ruth’s on her way'], Cymraeg: ['Pam ydych chi yma?', ['Mae gen i apwyntiad', 'Rwy’n ymweld â rhywun', 'Rwy’n dod i dalu', 'Hoffwn siarad â rhywun'], 'Yn is', 'Yn ôl i fyny', 'Iawn. Mae Ruth yn dod'], Polski: ['W czym możemy pomóc?', ['Mam umówioną wizytę', 'Odwiedzam kogoś', 'Chcę zapłacić', 'Chcę z kimś porozmawiać'], 'Niżej', 'Z powrotem wyżej', 'Dobrze. Ruth już idzie'] }, root = document.querySelector('.u-kiosk'), row = root.querySelector('.row'), jobs = root.querySelector('.jobs'), lower = root.querySelector('.lower'), title = root.querySelector('h3'); let now = 'English', idle; root.querySelector('img').src = art(3, 640, 360);
row.innerHTML = Object.keys(says).map((l, i) => `<button type="button" lang="${['en', 'cy', 'pl'][i]}">${l}</button>`).join(''); jobs.innerHTML = ['#f8b62b', '#8ecbf5', '#c8dc4b', '#f78fb3'].map(k => `<button type="button" style="--k: ${k}"></button>`).join('');
const show = () => { const [ask, four, down, up] = says[now]; title.textContent = ask; root.lang = { English: 'en', Cymraeg: 'cy', Polski: 'pl' }[now]; [...jobs.children].forEach((b, i) => { b.textContent = four[i]; }); lower.textContent = root.classList.contains('low') ? up : down; for (const b of row.children) b.ariaPressed = b.textContent === now; }, home = () => { now = 'English'; root.classList.remove('low'); show(); };
root.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b === lower) root.classList.toggle('low'); if (b.parentNode === row) now = b.textContent; show(); if (b.parentNode === jobs) title.textContent = says[now][4]; clearTimeout(idle); idle = setTimeout(home, 2e4); }); show();
</script>
```

## Access guide
Whether you can get in, and what happens after that.
> Build the "can I come?" page for a theatre with a ramp, a balcony and no lift.
- Say what you need, and the whole visit's rewritten for that: parking, door, seat, loo.
- What won't work is on the list too, with a cross and the reason.
- It's measurements and facts: 92 cm, 22 stairs, rows A to D.
- The heading's the short answer, so some people can stop there.
Avoid: a row of little symbols, "please contact us to discuss", "fully accessible".
Done: they've booked, and nobody had to ring up.
Also: accessibility information, venue access, disabled access, facilities
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
.u-access { --w: 30rem; } .u-access h3 { font-size: 1.875rem; } .u-access .who { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; margin: 14px 0 18px; } .u-access .who .u-btn { --pad: 8px; } .u-access li { position: relative; min-height: 64px; padding: 1px 0 14px 50px; } .u-access li::before { content: ""; position: absolute; top: 0; bottom: 0; left: 15px; width: 4px; background: var(--u-ink); } .u-access li:last-child::before { display: none; } .u-access li svg { position: absolute; top: 0; left: 0; width: 34px; padding: 5px; background: #c8dc4b; border: 2px solid #17191c; border-radius: 50%; fill: none; stroke: #17191c; stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; } .u-access li.no svg { background: #f2542d; } .u-access li b { display: block; font-size: 1.125rem; line-height: 1.2; font-weight: 800; letter-spacing: -.02em; } @media (max-width: 26rem) { .u-access h3 { min-height: 2.2em; font-size: 1.75rem; } .u-access li { min-height: 78px; } }
</style>
<section class="u-box u-access"><h3 role="status"></h3><div class="who"></div><ol></ol></section>
<script>
const stops = ['Parking', 'Front door', 'Main hall', 'Balcony', 'Toilets'], needs = { 'I’m on wheels': ['You can go everywhere but the balcony', ['Two wide bays, 20 metres from the door.', 'It’s 92 cm wide and it opens by itself.', 'There’s room at the end of rows C and F.', '22 stairs, and there isn’t a lift.', 'Rails on both sides. The key’s at the desk.'], 3], 'I can’t walk far': ['It’s 40 metres, with a seat halfway', ['Get dropped off right outside.', 'It’s flat, and there’s a bench just inside.', 'Rows A to C are the nearest.', '22 stairs. Stay downstairs.', 'They’re 12 metres from row C.'], 3], 'I don’t hear well': ['Sit in rows A to D, for the loop', ['The barrier’s got a screen as well.', 'Ruth signs, and she’s there till nine.', 'The hearing loop covers rows A to D.', 'The loop doesn’t reach up there.', 'The fire alarm flashes in there too.'], 3], 'Crowds are hard': ['Come at six. It’s half empty then', ['It’s quietest round the back.', 'Ask, and you can come in by the side.', 'Go out and come back whenever you like.', 'There’s hardly ever anybody up there.', 'The hand dryers are very loud. Sorry.'], 4] }, root = document.querySelector('.u-access'), who = root.querySelector('.who');
who.innerHTML = Object.keys(needs).map(n => `<button type="button" class="u-btn">${n}</button>`).join(''); const pick = name => { const [short, lines, bad] = needs[name]; root.querySelector('h3').textContent = short; root.querySelector('ol').innerHTML = stops.map((s, i) => `<li class="${i === bad ? 'no' : ''}"><svg viewBox="0 0 24 24" role="img" aria-label="${i === bad ? 'No' : 'Yes'}"><path d="${i === bad ? 'M6 6l12 12M18 6L6 18' : 'M5 13l5 5 9-12'}"/></svg><b>${s}</b>${lines[i]}</li>`).join(''); for (const b of who.children) b.ariaPressed = b.textContent === name; }; who.addEventListener('click', event => { if (event.target.matches('button')) pick(event.target.textContent); }); pick('I’m on wheels');
</script>
```

## Lost property
It's here. Prove it's yours.
> Build the lost and found for a bus company with a very full cupboard.
- They're drawn on a shelf, so you can see from across the room whether it's there.
- Say where and when it turned up, and nothing that gives it away.
- Then it asks one thing only the owner would know.
- Get it right and it's got a number to ask for. Get it wrong and that's your go.
Avoid: a form before they've seen anything, a photo of the name tag, "item 00417".
Done: the teeth have gone home.
Also: lost and found, claims, missing items, found items
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-lost { --w: 30rem; } .u-lost .shelf { display: grid; grid-template-columns: repeat(3, 1fr); } .u-lost .shelf button { padding: 14px 4px 0; background: none; border: 0; border-bottom: 9px solid var(--u-ink); cursor: pointer; } .u-lost .shelf svg { width: 100%; height: 78px; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; } .u-lost .shelf [aria-pressed="true"] { background: #f8b62b; } .u-lost .shelf button:focus-visible { outline: 3px solid #2f55e0; } .u-lost .say { min-height: 11.5em; margin-top: 16px; } .u-lost h3 { font-size: 1.625rem; } .u-lost .say p { margin: 4px 0 12px; } .u-lost .ask { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-lost .ask .u-btn { --pad: 6px; }
</style>
<section class="u-box u-lost"><div class="shelf"></div><div class="say" role="status"></div></section>
<script>
const things = [['An umbrella', 'on the 4:15 to Dent, on Friday', 'What’s the handle shaped like?', ['A duck', 'A hook', 'A golf club'], 0, '<path fill="#f2542d" d="M12 46a38 36 0 0 1 76 0z"/><path fill="none" d="M50 10V4M50 46v28q0 9-9 9t-9-8"/>'], ['One mitten', 'under a seat, on Saturday', 'What’s sewn inside it?', ['Nothing', 'A name', 'A button'], 1, '<path fill="#2f55e0" d="M32 66V32q2-22 20-22t20 22v34zM33 62Q12 54 12 42q2-10 12-4l9 9z"/><path fill="#fffaf0" d="M27 64h50v18H27z"/>'], ['A bobble hat', 'at the depot, last Tuesday', 'Who knitted it?', ['My gran', 'Ola', 'A shop'], 0, '<path fill="#f8b62b" d="M20 62q0-40 30-40t30 40z"/><circle cx="50" cy="14" r="9" fill="#fff"/><path fill="#c8dc4b" d="M14 60h72v18H14z"/>'], ['Some teeth', 'on the top deck, on Monday', 'Which ones are gold?', ['None', 'One, at the back', 'All of them'], 1, '<path fill="#f78fb3" d="M14 44q4-32 36-32t36 32zM14 52q4 32 36 32t36-32z"/><path fill="#fff" d="M18 34h64v13H18zM18 49h64v13H18z"/><path d="M34 34v28M50 34v28M66 34v28"/>'], ['A wellington', 'in Mill Road, on Sunday', 'Which foot is it?', ['Left', 'Right', 'I’ve lost both'], 0, '<path fill="#16794a" d="M32 8h32v46l22 8q7 4 4 18H32z"/><path d="M32 20h32M28 80h66"/>'], ['Some keys', 'on the driver’s seat, today', 'What’s on the ring with them?', ['A bell', 'A cork', 'A goat'], 2, '<path fill="none" stroke-width="7" d="M44 44l36 36M68 68l9-9M58 58l8-8"/><circle cx="33" cy="33" r="19" fill="#f8b62b"/><circle cx="28" cy="28" r="6" fill="#fff"/>']], root = document.querySelector('.u-lost'), shelf = root.querySelector('.shelf'), say = root.querySelector('.say'); let at;
shelf.innerHTML = things.map(t => `<button type="button" aria-label="${t[0]}"><svg viewBox="0 0 100 86">${t[5]}</svg></button>`).join(''); const pick = i => { at = i; const [name, where, ask, answers] = things[i]; [...shelf.children].forEach((b, j) => { b.ariaPressed = i === j; }); say.innerHTML = `<h3>${name}, found ${where}</h3><p>Yours? ${ask}</p><div class="ask">${answers.map(a => `<button type="button" class="u-btn">${a}</button>`).join('')}</div>`; };
shelf.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick([...shelf.children].indexOf(b)); }); say.addEventListener('click', event => { const all = [...say.querySelectorAll('button')], i = all.indexOf(event.target); if (i < 0) return; const yes = i === things[at][4]; say.querySelector('h3').textContent = yes ? `That’s right. Ask for number ${at + 1}` : 'Somebody else’s, then'; say.querySelector('p').textContent = yes ? 'The desk’s open till six. We’ve kept it dry.' : 'If you’re sure, come and see us and we’ll have a proper look.'; all.forEach((b, j) => { b.ariaPressed = i === j; b.disabled = true; }); }); pick(3);
</script>
```

## Auction lot
What it's at, who's got it and how long there is.
> Build the online bidding for a village auction, for things out of people's lofts.
- The heading always says who's winning, and it's you or it isn't.
- The buttons are real amounts, never "increase bid".
- Somebody usually bids back. It says who, and what they went to.
- A bid in the last twenty seconds puts twenty seconds back, so nobody's robbed.
Avoid: "14 people are watching", a bid that needs three screens, red flashing.
Done: Ola's got another jug.
Also: bidding, bids, lot, sale, offers, live auction
Stage: 600
```html
<style>
/*kit*/
/*btn*/
.u-lot { --w: 21rem; } .u-lot .see { position: relative; color: #17191c; background: #fffaf0; border: 2px solid var(--u-ink); border-radius: 12px; } .u-lot .see svg { stroke: #17191c; stroke-width: 3.5; stroke-linejoin: round; stroke-linecap: round; } .u-lot .see b { position: absolute; top: 10px; left: 14px; font-weight: 800; } .u-lot .see time { position: absolute; top: 10px; right: 14px; font-weight: 800; } .u-lot h3 { margin-top: 14px; font-size: 1.625rem; } .u-lot > p { min-height: 2.8em; margin: 4px 0 12px; } .u-lot .bids { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 6px; } .u-lot .bids .u-btn { --pad: 6px; min-height: 52px; } .u-lot .bids :only-child { grid-column: 1 / -1; }
</style>
<section class="u-box u-lot"><div class="see"><svg viewBox="0 0 320 180" role="img" aria-label="A jug in the shape of a goat"><path fill="none" stroke-width="13" d="M204 82q46 2 30 46-10 20-34 16"/><path fill="none" stroke="#fff" stroke-width="7" d="M204 82q46 2 30 46-10 20-34 16"/><path fill="#fff" d="M116 64q-22 62 8 98h72q32-36 10-98z"/><path fill="#2f55e0" d="M108 108h105q-1 14-5 26h-94q-5-12-6-26z"/><path fill="#fff" d="M126 70L72 54q-13 1-9 13l22 24q16 9 34 4z"/><path fill="none" stroke-width="6" d="M112 60Q110 30 84 28M124 60q8-26-8-42"/><circle cx="98" cy="70" r="2.5" fill="#17191c"/><path fill="#fff" d="M84 91l-4 20 16-13"/><path fill="#fffaf0" d="M166 64l7 10 8-10"/></svg><b>Lot 41</b><time></time></div><h3 role="status"></h3><p></p><div class="bids"></div></section>
<script>
/*clock-js*/
const root = document.querySelector('.u-lot'), bids = root.querySelector('.bids'), watch = root.querySelector('time'); let price, mine, left, reply;
const buttons = () => { bids.innerHTML = left ? [2, 7, 12].map((n, i) => `<button type="button" class="u-btn ${i || mine ? '' : 'main'}" value="${price + n}" ${mine ? 'disabled' : ''}>${i ? '' : 'Bid '}£${price + n}</button>`).join('') : '<button type="button" class="u-btn">Sell it again</button>'; }, say = (big, small) => { root.querySelector('h3').textContent = big; root.querySelector('p').textContent = small; buttons(); }, time = () => { watch.textContent = left ? `${clock(left)} left` : 'Sold'; };
const start = () => { price = 38; mine = false; left = 134; time(); say('Ola’s got it, at £38', 'A jug that’s also a goat. There’s a chip in the rim, and it doesn’t pour.'); }; bids.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (!left) return start(); price = +b.value; mine = true; left = Math.max(left, 20); time(); say(`You’ve got it, at £${price}`, price < 60 ? 'Ola’s thinking about it.' : 'Ola’s had to sit down.'); clearTimeout(reply); if (price < 60) reply = setTimeout(() => { price += 2; mine = false; left = Math.max(left, 20); time(); say(`Ola’s gone to £${price}`, 'It’s still a jug that doesn’t pour.'); }, 2600); });
setInterval(() => { if (left && !--left) { clearTimeout(reply); say(mine ? `It’s yours, for £${price}` : `Sold to Ola, for £${price}`, mine ? 'Bring a box. It’s got horns.' : 'That’s the ninth one.'); } time(); }, 1000); start();
</script>
```
