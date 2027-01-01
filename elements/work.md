---
title: Work
order: 48
group: At work
intro: Rotas, meetings and handovers, for people who'd rather be doing the job.
ink: marigold
cover: estimate-cards 480
---

## Shift rota
A week of shifts, and the hole in it.
> Build the rota for a bakery with four people and two shifts a day.
- Every day's cut in two: the top's the morning, the bottom's the afternoon.
- Press a square to go round: off, morning, afternoon, off.
- If nobody's on, that half turns striped, and the heading names it.
- Everybody's hours are next to their name, so it's fair.
Avoid: "Shift type A", ten colours, a print-out nobody can change.
Done: it goes up on Thursday, and nobody rings on Friday.
Also: roster, schedule, shifts, staff planner, cover
Stage: wide 560
```html
<style>
/*kit*/
.u-rota { --w: 48rem; } .u-rota h3 { font-size: 2rem; } .u-rota .grid { display: grid; grid-template-columns: 5.5rem repeat(7, 1fr); gap: 5px; margin-top: 18px; align-items: center; } .u-rota .day { text-align: center; font-weight: 700; } .u-rota .who { font-weight: 750; line-height: 1.15; } .u-rota .who span { display: block; font-weight: 400; } .u-rota button { display: grid; grid-template-rows: 1fr 1fr; height: 58px; padding: 0; overflow: hidden; background: #fff; border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-rota button i { width: 100%; height: 100%; } .u-rota .am i:first-child { background: #8ecbf5; } .u-rota .pm i:last-child { background: #7b1832; } .u-rota .am i:first-child, .u-rota .pm i:first-child { border-bottom: 2px solid #17191c; } .u-rota button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-rota .cover { display: grid; gap: 3px; } .u-rota .cover svg { height: 22px; } .u-rota .key { display: flex; flex-wrap: wrap; gap: 4px 18px; margin-top: 14px; } .u-rota .key span { display: flex; align-items: center; gap: 7px; } .u-rota .key i { width: 20px; height: 12px; background: var(--k); border: 2px solid #17191c; border-radius: 4px; }
@media (max-width: 40rem) { .u-rota h3 { font-size: 1.5rem; } .u-rota .grid { grid-template-columns: 3.7rem repeat(7, 1fr); gap: 4px 3px; } .u-rota button { height: 50px; border-radius: 6px; } }
</style>
<section class="u-box u-rota"><h3 role="status"></h3><div class="grid"></div><p class="key"><span><i style="--k: #8ecbf5"></i>Morning, 5 till 12</span><span><i style="--k: #7b1832"></i>Afternoon, 12 till 7</span></p></section>
<script>
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], long = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], rota = { Ola: 'aaaa.a.', Bill: 'pp.pp.p', Priya: '.pppa.a', Marnie: 'a.aap..' }, said = { a: 'morning', p: 'afternoon', '.': 'off' }, root = document.querySelector('.u-rota'), grid = root.querySelector('.grid');
const show = focus => { const on = (d, s) => Object.values(rota).filter(r => r[d] === s).length, gaps = days.flatMap((_, d) => ['a', 'p'].filter(s => !on(d, s)).map(s => [d, s])); grid.innerHTML = `<span></span>${days.map(d => `<b class="day">${innerWidth < 640 ? d[0] : d}</b>`).join('')}${Object.entries(rota).map(([name, r]) => `<div class="who">${name}<span>${[...r].filter(s => s !== '.').length * 7}h</span></div>${[...r].map((s, d) => `<button type="button" class="${s === 'a' ? 'am' : s === 'p' ? 'pm' : ''}" data-who="${name}" data-d="${d}" aria-label="${name}, ${long[d]}: ${said[s]}"><i></i><i></i></button>`).join('')}`).join('')}<div class="who">Cover</div>${days.map((_, d) => `<div class="cover" role="img" aria-label="${long[d]}: ${on(d, 'a')} in the morning, ${on(d, 'p')} in the afternoon">${['a', 'p'].map(s => `<svg viewBox="0 0 80 22" preserveAspectRatio="none">${on(d, s) ? `<path fill="#16794a" d="M0 0h80v22H0z"/>` : '<path fill="#fff" d="M0 0h80v22H0z"/><path stroke="#f2542d" stroke-width="7" d="M-4 26 20-4M16 26 40-4M36 26 60-4M56 26 80-4M76 26 100-4"/>'}</svg>`).join('')}</div>`).join('')}`; root.querySelector('h3').textContent = !gaps.length ? 'Every shift’s covered' : `Nobody’s on for ${long[gaps[0][0]]} ${said[gaps[0][1]]}${gaps.length > 1 ? `, or ${gaps.length - 1} other${gaps.length > 2 ? 's' : ''}` : ''}`; if (focus) grid.querySelector(focus).focus({ preventScroll: true }); };
grid.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { const { who, d } = b.dataset, r = [...rota[who]]; r[d] = { '.': 'a', a: 'p', p: '.' }[r[d]]; rota[who] = r.join(''); show(`[data-who="${who}"][data-d="${d}"]`); } }); show();
</script>
```

## Clock in
A card, and a machine that stamps it.
> Build the staff clock on the tablet by the back door of a garden centre.
- One button. It knows whether you're coming or going.
- The time's stamped on the card, a bit crooked, like the old ones.
- It says what that comes to so far this week.
- Late is just a time. It doesn't go red.
Avoid: a map of where you are, a photo of your face, "Punch successful".
Done: Bill uses it with his gloves on.
Also: time clock, time card, attendance, start and finish, hours
Stage: 580
```html
<style>
/*kit*/
.u-punch .card { position: relative; padding: 14px 14px 8px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 6px; clip-path: polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 0 100%); } .u-punch .card::after { content: ""; position: absolute; right: -2px; top: 11px; width: 38px; border-top: 2px solid #17191c; rotate: 45deg; } .u-punch h3 { padding-right: 20px; } .u-punch table { width: 100%; margin-top: 8px; border-collapse: collapse; } .u-punch :is(th, td) { height: 45px; padding: 0 4px; text-align: left; border-top: 1px solid #17191c; } .u-punch thead th { height: 32px; border: 0; } .u-punch td { width: 36%; } .u-punch td b { display: inline-block; font-size: 1.25rem; letter-spacing: -.01em; color: #2745bd; rotate: var(--r); } .u-punch td b.new { animation: u-punch .22s cubic-bezier(.2, .8, .3, 1.4); } @keyframes u-punch { from { scale: 1.7; opacity: 0; } } .u-punch .go { width: 100%; height: 76px; margin-top: 14px; font: 850 1.75rem/1 var(--u-font); letter-spacing: -.04em; color: #fff; background: #16794a; border: 2px solid #17191c; border-radius: 14px; box-shadow: inset 0 -7px #0f5a37; cursor: pointer; } .u-punch .go.out { background: #b0300c; box-shadow: inset 0 -7px #7d2108; } .u-punch .go:active { padding-top: 6px; box-shadow: none; } .u-punch .go:focus-visible { outline: 3px solid #17191c; outline-offset: 3px; } @media (prefers-reduced-motion: reduce) { .u-punch td b.new { animation: none; } }
</style>
<section class="u-box u-punch"><div class="card"><h3>Bill Marsden</h3><p role="status"></p><table><thead><tr><th></th><th>In</th><th>Out</th></tr></thead><tbody></tbody></table></div><button type="button" class="go"></button></section>
<script>
const week = [['Mon', '7:58', '16:02'], ['Tue', '8:11', '16:30'], ['Wed', '7:55', '15:58'], ['Thu', '8:02', ''], ['Fri', '', '']], root = document.querySelector('.u-punch'), body = root.querySelector('tbody'), go = root.querySelector('.go'), mins = t => { const [h, m] = t.split(':'); return h * 60 + +m; };
const show = fresh => { body.innerHTML = week.map(([d, a, b], i) => `<tr><th>${d}</th>${[a, b].map((t, j) => `<td>${t ? `<b class="${fresh === `${i}${j + 1}` ? 'new' : ''}" style="--r: ${(i * 5 + j * 7) % 5 - 2}deg">${t}</b>` : ''}</td>`).join('')}</tr>`).join(''); const done = week.filter(w => w[2]), sum = done.reduce((s, w) => s + mins(w[2]) - mins(w[1]), 0), open = week.find(w => !w[2]); root.querySelector('p').textContent = `${Math.floor(sum / 60)} hours ${sum % 60 ? `and ${sum % 60} minutes ` : ''}so far`; go.hidden = !open; go.textContent = open?.[1] ? 'I’m off home' : 'I’m here'; go.classList.toggle('out', !!open?.[1]); };
go.addEventListener('click', () => { const i = week.findIndex(w => !w[2]), w = week[i], j = w[1] ? 2 : 1, now = new Date(), t = now.getHours() * 60 + now.getMinutes(), at = j === 2 && t <= mins(w[1]) ? mins(w[1]) + 480 : t; w[j] = `${Math.floor(at / 60) % 24}:${`${at % 60}`.padStart(2, 0)}`; show(`${i}${j}`); }); show();
</script>
```

## Time sheet
Pull each day up to the hours you did.
> Build the weekly hours page for a small firm of surveyors.
- Five bars, one a day. Drag the top, or use the arrow keys.
- It goes in half hours, because nobody remembers better than that.
- The dotted line's a normal day. What's over it changes colour.
- The total's the heading, with how much is over or under.
Avoid: a table of empty boxes, "0.00", job codes.
Done: it takes less time than the thing you're writing down.
Also: hours worked, weekly hours, overtime, timesheet
Stage: half 600
```html
<style>
/*kit*/
.u-sheet { --w: 28rem; } .u-sheet h3 { font-size: 2.25rem; line-height: 1; } .u-sheet .week { position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-top: 16px; } .u-sheet .day { text-align: center; } .u-sheet .well { position: relative; height: 288px; overflow: hidden; background: #fff; border: 2px solid #17191c; border-radius: 12px; cursor: ns-resize; touch-action: none; } .u-sheet .well:focus-visible { outline: 3px solid #17191c; outline-offset: 3px; } .u-sheet .well i { position: absolute; inset: auto 0 0; height: calc(var(--h) * 10%); background: #8ecbf5; border-top: 2px solid #17191c; } .u-sheet .well i.over { background: #f2542d; } .u-sheet .well b { position: absolute; left: 0; right: 0; bottom: calc(var(--word) * 10%); translate: 0 var(--shift, 34px); font-size: 1.25rem; line-height: 1; letter-spacing: -.03em; color: #17191c; } .u-sheet .line { position: absolute; left: -6px; right: -6px; top: calc(2px + 284px * .25); border-top: 3px dotted #17191c; pointer-events: none; } .u-sheet .day span { display: block; margin-top: 6px; font-weight: 700; } .u-sheet > p { margin-top: 12px; }
</style>
<section class="u-box u-sheet"><h3 role="status"></h3><div class="week"></div><p>The dotted line’s a normal day, seven and a half.</p></section>
<script>
/*drag-js*/
const hours = [7.5, 8, 6, 9.5, 5], names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], root = document.querySelector('.u-sheet'), week = root.querySelector('.week'), half = n => `${Math.floor(n) || (n ? '' : 0)}${n % 1 ? '½' : ''}`;
week.innerHTML = `${names.map(d => `<div class="day"><div class="well" tabindex="0" role="slider" aria-label="${d}" aria-valuemin="0" aria-valuemax="10"><i></i><i class="over"></i><b></b></div><span>${d}</span></div>`).join('')}<div class="line"></div>`; const wells = [...week.querySelectorAll('.well')];
const show = () => { const sum = hours.reduce((a, b) => a + b, 0), by = sum - 37.5; root.querySelector('h3').textContent = `${half(sum)} hours${by ? `, ${half(Math.abs(by))} ${by > 0 ? 'over' : 'under'}` : '. Spot on'}`; wells.forEach((w, i) => { const h = hours[i], [low, over] = w.querySelectorAll('i'); w.style.setProperty('--word', h < 9 ? Math.min(7.5, h) : h); w.style.setProperty('--shift', h < 1.5 ? '-8px' : '34px'); w.ariaValueNow = h; w.ariaValueText = `${h} hours`; low.style.setProperty('--h', Math.min(7.5, h)); over.style.setProperty('--h', Math.max(0, h - 7.5)); over.style.bottom = '75%'; over.style.borderTopWidth = h > 7.5 ? '2px' : 0; w.querySelector('b').textContent = half(h); }); };
wells.forEach((w, i) => { const set = v => { hours[i] = Math.max(0, Math.min(10, Math.round(v * 2) / 2)); show(); }, at = event => { const b = w.getBoundingClientRect(); set((b.bottom - event.clientY) / b.height * 10); }; drag(w, at, down => { at(down); }); w.addEventListener('keydown', event => { const by = { ArrowUp: .5, ArrowRight: .5, ArrowDown: -.5, ArrowLeft: -.5 }[event.key]; if (by) { event.preventDefault(); set(hours[i] + by); } }); }); show();
</script>
```

## Leave request
How long you'd be away, and what it costs you.
> Build the holiday request page for a bookshop, showing the weeks round Christmas.
- Press the first day, then the last. Weekends and bank holidays come free.
- The heading's the good news: eleven days off for four.
- Whoever else is away then is on the days themselves.
- It says how many you'd have left for the summer.
Avoid: a start date and an end date in boxes, "Remaining balance: 12.5", finding out afterwards that Priya's off too.
Done: Ruth says yes without asking anything.
Also: holiday request, annual leave, time off, PTO, vacation
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-leave { --w: 31rem; } .u-leave h3 { min-height: 2.2em; font-size: 1.875rem; } .u-leave .weeks { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; margin: 10px 0 12px; } .u-leave .weeks > span { text-align: center; font-weight: 700; } .u-leave .weeks button { position: relative; display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; height: 74px; padding: 6px 7px; font: 750 1.1875rem/1 var(--u-font); text-align: left; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-leave .weeks .free { background: #cfd4da; } .u-leave .weeks .off { background: #f2542d; } .u-leave .weeks .off.free { background: #f8b62b; } .u-leave .weeks button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-leave .weeks div { display: flex; } .u-leave .weeks img { width: 27px; margin-right: -9px; border: 2px solid #17191c; border-radius: 50%; } .u-leave > p { min-height: 2.8em; margin-bottom: 12px; }
@media (max-width: 30rem) { .u-leave .weeks { gap: 3px; } .u-leave .weeks button { height: 66px; padding: 5px 4px; font-size: 1.0625rem; } .u-leave .weeks img { width: 22px; } }
</style>
<section class="u-box u-leave"><h3 role="status"></h3><div class="weeks"></div><p></p><button type="button" class="u-btn main">Ask Ruth</button></section>
<script>
/*face-js*/
const first = new Date(2026, 11, 21), bank = [4, 7, 11], away = { Priya: [7, [8, 9, 10]], Tom: [6, [9]] }, root = document.querySelector('.u-leave'), box = root.querySelector('.weeks'), words = 'No,One,Two,Three,Four,Five,Six,Seven,Eight,Nine,Ten,Eleven,Twelve,Thirteen,Fourteen,Fifteen,Sixteen,Seventeen,Eighteen,Nineteen,Twenty,Twenty-one'.split(','); let from = 3, to = 13;
const day = i => new Date(2026, 11, 21 + i), name = i => day(i).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }), free = i => i % 7 > 4 || bank.includes(i); box.innerHTML = [...'MTWTFSS'].map(d => `<span aria-hidden="true">${d}</span>`).join('') + Array.from({ length: 21 }, (_, i) => `<button type="button" data-i="${i}">${day(i).getDate()}<div>${Object.values(away).filter(a => a[1].includes(i)).map(a => `<img src="${face(a[0])}" alt="">`).join('')}</div></button>`).join(''); const cells = [...box.querySelectorAll('button')];
const show = () => { const end = to ?? from, all = Array.from({ length: end - from + 1 }, (_, k) => from + k), cost = all.filter(i => !free(i)).length, who = Object.entries(away).filter(([, a]) => a[1].some(i => all.includes(i) && !free(i))).map(a => a[0]); cells.forEach((b, i) => { b.className = `${free(i) ? 'free' : ''} ${all.includes(i) ? 'off' : ''}`; b.ariaPressed = all.includes(i); b.ariaLabel = `${name(i)}${bank.includes(i) ? ', bank holiday' : ''}${Object.entries(away).filter(a => a[1][1].includes(i)).map(a => `, ${a[0]}’s away`).join('')}`; }); root.querySelector('h3').textContent = to === undefined ? 'And the last day?' : `${words[all.length]} day${all.length > 1 ? 's' : ''} off, and it ${cost ? `costs you ${words[cost].toLowerCase()}` : 'costs you nothing'}`; root.querySelector('p').textContent = to === undefined ? `From ${name(from)}.` : `${who.length ? `${who.join(' and ')}${who.length > 1 ? ' are' : '’s'} away some of that too. ` : ''}You’d have ${11 - cost} left for the summer.`; root.querySelector('.main').disabled = to === undefined || !cost; }; box.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const i = +b.dataset.i; if (to === undefined) { [from, to] = [Math.min(from, i), Math.max(from, i)]; } else { from = i; to = undefined; } show(); }); root.querySelector('.main').addEventListener('click', event => { event.target.textContent = 'Asked'; }); show();
</script>
```

## Meeting cost
A clock, but it's money.
> Build the counter for the corner of a meeting-room screen.
- It goes up while you watch. That's all it needs to do.
- You set how many people there are, and it doesn't ask what they earn.
- It says what else that would have bought.
- It can be stopped. Stopping it feels good.
Avoid: a pie chart of wasted time, everybody's salary, flashing.
Done: it's over at 10:20.
Also: meeting timer, cost calculator, ticker, running total
Stage: 480
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-meeting-cost .big { padding: 20px 18px 16px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 16px; } .u-meeting-cost .big b { display: block; font-size: 4.25rem; line-height: .9; font-weight: 850; letter-spacing: -.06em; } .u-meeting-cost .big p { min-height: 2.8em; margin-top: 12px; font-weight: 600; line-height: 1.35; } .u-meeting-cost label { display: block; margin-top: 16px; font-weight: 700; } .u-meeting-cost .u-btn { margin-top: 8px; }
</style>
<section class="u-box u-meeting-cost"><div class="big"><b></b><p></p></div><label><span class="n"></span><span class="u-range" style="display: block"><input type="range" min="2" max="20" value="9"></span></label><button type="button" class="u-btn main"></button></section>
<script>
const things = [[0, 'a round of teas'], [30, 'the good biscuits, for a month'], [80, 'a new kettle and a mop'], [150, 'mending the back door'], [260, 'a day off for somebody'], [500, 'the van’s MOT, and it passing']], root = document.querySelector('.u-meeting-cost'), range = root.querySelector('input'), button = root.querySelector('button'), [big, text] = [root.querySelector('b'), root.querySelector('p')]; let spent = 183.4, last = performance.now(), on = true;
const show = () => { const now = performance.now(); if (on) spent += (now - last) / 36e5 * 34 * range.value; last = now; big.textContent = `£${spent.toFixed(2)}`; const t = `That’s ${things.findLast(x => x[0] <= spent)[1]}.`; if (text.textContent !== t) text.textContent = t; root.querySelector('.n').textContent = `${range.value} people in the room`; range.parentNode.style.setProperty('--at', (range.value - 2) / 18); button.textContent = on ? 'That’ll do. Stop' : 'Carry on, then'; }; range.addEventListener('input', show); button.addEventListener('click', () => { show(); on = !on; show(); }); setInterval(show, 200); show();
</script>
```

## Meeting agenda
What we're talking about, and when we'll be out.
> Build the agenda for a school governors' meeting that always runs over.
- Each thing's as tall as it's long, so you can see what's hogging it.
- Give one five more minutes and everything after it moves.
- The room's booked until eight. What's past that is striped.
- The heading says when you'll finish, not when you should.
Avoid: a bulleted list, "AOB" with no time on it, a timer that beeps.
Done: the car park gets moved to next month.
Also: running order, schedule, minutes, timebox
Stage: half 640
```html
<style>
/*kit*/
.u-agenda { --w: 29rem; } .u-agenda h3 { min-height: 2.2em; font-size: 1.875rem; } .u-agenda .day { position: relative; margin-top: 12px; } .u-agenda li { display: grid; grid-template-columns: 58px 1fr; } .u-agenda li > span { font-weight: 700; line-height: 1; } .u-agenda .item { display: flex; align-items: center; justify-content: space-between; gap: 8px; height: calc(var(--m) * 4.4px); min-height: 48px; margin-bottom: -2px; padding: 0 6px 0 14px; color: #17191c; background: var(--k); border: 2px solid #17191c; transition: height .2s; } .u-agenda li:first-child .item { border-radius: 12px 12px 0 0; } .u-agenda li:last-child .item { border-radius: 0 0 12px 12px; } .u-agenda .item b { font-size: 1.125rem; line-height: 1.15; letter-spacing: -.02em; } .u-agenda .item small { display: block; font-size: 1rem; font-weight: 500; } .u-agenda .item div { display: flex; gap: 4px; } .u-agenda button { width: 38px; height: 38px; padding: 0; font: 700 1.25rem/1 var(--u-font); color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 8px; cursor: pointer; } .u-agenda button:disabled { opacity: .4; cursor: default; } .u-agenda button:focus-visible { outline: 3px solid #17191c; outline-offset: 2px; } .u-agenda .over { position: absolute; right: 0; bottom: 0; width: calc(100% - 58px); overflow: hidden; border-radius: 0 0 12px 12px; pointer-events: none; } .u-agenda .item > * { position: relative; z-index: 1; } .u-agenda .end { margin: 10px 0 0 58px; font-weight: 650; } @media (prefers-reduced-motion: reduce) { .u-agenda .item { transition: none; } }
</style>
<section class="u-box u-agenda"><h3 role="status"></h3><ul class="day"></ul><p class="end"></p></section>
<script>
const items = [['Hello, and tea', 10, '#fff'], ['The roof', 25, '#8ecbf5'], ['School dinners', 15, '#c8dc4b'], ['The car park', 25, '#f78fb3']], start = 18 * 60 + 50, end = 20 * 60, root = document.querySelector('.u-agenda'), list = root.querySelector('ul'), at = m => `${Math.floor(m / 60)}:${`${m % 60}`.padStart(2, 0)}`;
const show = focus => { let t = start; list.innerHTML = items.map(([name, m, k], i) => { const from = t; t += m; return `<li><span>${at(from)}</span><div class="item" style="--m: ${m}; --k: ${k}"><b>${name}<small>${m} minutes</small></b><div><button type="button" data-i="${i}" data-by="-5" aria-label="Five minutes less for ${name}" ${m > 5 ? '' : 'disabled'}>−</button><button type="button" data-i="${i}" data-by="5" aria-label="Five minutes more for ${name}" ${m < 40 ? '' : 'disabled'}>+</button></div></div></li>`; }).join(''); const over = t - end; if (over > 0) list.insertAdjacentHTML('beforeend', `<svg class="over" style="height: ${over * 4.4}px" aria-hidden="true"><path stroke="#17191c" stroke-width="3" d="${Array.from({ length: 60 }, (_, i) => `M${i * 14 - 300} 320l320-320`).join('')}"/><path stroke="#17191c" stroke-width="5" d="M0 1h600"/></svg>`); root.querySelector('h3').textContent = `You’ll be out at ${at(t)}${over > 0 ? `, ${over} minutes late` : over ? `, ${-over} minutes early` : ', on the dot'}`; root.querySelector('.end').textContent = over > 0 ? `The room’s booked until ${at(end)}. The choir’s in after you.` : 'The choir’s in at eight, and they’ll be glad.'; if (focus) (list.querySelector(`${focus}:not(:disabled)`) ?? list.querySelector('button:not(:disabled)')).focus({ preventScroll: true }); }; list.addEventListener('click', event => { const { i, by } = event.target.dataset; if (by) { items[i][1] += +by; show(`[data-i="${i}"][data-by="${by}"]`); } }); show();
</script>
```

## Find a time
Everybody's week on top of each other.
> Build the "when can we all do?" page for a band that's trying to rehearse.
- The greener the square, the more people can do it.
- Press one and it says who can't, by name.
- Your own free time's a dot, and you can put it on and take it off.
- The heading's already found the best one.
Avoid: a poll with 14 options, five calendars side by side, "Bill is unavailable" in red.
Done: Wednesday at seven. Bill's bringing the amp.
Also: availability, scheduling, when to meet, group calendar, overlap
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-find-time { --w: 30rem; } .u-find-time h3 { min-height: 2.2em; font-size: 1.75rem; } .u-find-time .grid { display: grid; grid-template-columns: 34px repeat(5, 1fr); gap: 4px; margin: 10px 0 12px; align-items: center; } .u-find-time .grid > b { text-align: center; } .u-find-time .grid > span { font-weight: 700; } .u-find-time .grid button { display: grid; place-items: center; height: 52px; padding: 0; background: var(--k); border: 2px solid #17191c; border-radius: 8px; cursor: pointer; } .u-find-time .grid button.at { box-shadow: 0 0 0 3px #17191c; } .u-find-time .grid button i { width: 14px; height: 14px; background: #17191c; border: 2px solid #fff; border-radius: 50%; } .u-find-time .grid button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 3px; } .u-find-time .under { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; font-weight: 600; line-height: 1.3; } .u-find-time .under .u-btn { flex: none; }
</style>
<section class="u-box u-find-time"><h3></h3><div class="grid"></div><div class="under"><p role="status"></p><button type="button" class="u-btn"></button></div></section>
<script>
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], long = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], hours = ['five', 'six', 'seven', 'eight', 'nine'], can = { Ola: '01110 11110 01110 00111 00000', Bill: '00011 01100 00011 11110 11100', Joss: '11100 00110 11100 01100 00011', Marnie: '00110 11100 01110 00110 11000', You: '01110 00011 01111 11000 00110' }, inks = ['#fff', '#e3f0e6', '#c6e2cd', '#93c9a3', '#4aa56b', '#16794a'], root = document.querySelector('.u-find-time'), grid = root.querySelector('.grid'), free = Object.fromEntries(Object.entries(can).map(([n, s]) => [n, s.split(' ').map(d => [...d].map(Number))])); let at = [2, 2];
grid.innerHTML = `<span></span>${days.map(d => `<b>${d}</b>`).join('')}${hours.map((h, y) => `<span>${y + 5}</span>${days.map((_, x) => `<button type="button" data-x="${x}" data-y="${y}"></button>`).join('')}`).join('')}`; const cells = [...grid.querySelectorAll('button')], missing = (x, y) => Object.keys(free).filter(n => !free[n][x][y]), list = names => new Intl.ListFormat('en-GB').format(names.map(n => n === 'You' ? 'you' : n));
const show = () => { let best = [2, 2]; cells.forEach(b => { const x = +b.dataset.x, y = +b.dataset.y, out = missing(x, y); if (out.length < missing(...best).length) best = [x, y]; b.style.setProperty('--k', inks[5 - out.length]); b.innerHTML = free.You[x][y] ? '<i></i>' : ''; const here = at[0] === x && at[1] === y; b.classList.toggle('at', here); b.ariaPressed = here; b.ariaLabel = `${long[x]} at ${hours[y]}: ${5 - out.length} of 5`; }); const out = missing(...best), mine = missing(...at); root.querySelector('h3').textContent = `${long[best[0]]} at ${hours[best[1]]} suits ${out.length ? `everybody but ${list(out)}` : 'everybody'}`; root.querySelector('.under p').textContent = `${days[at[0]]} at ${hours[at[1]]}: ${mine.length === 5 ? 'nobody can' : mine.length ? `${list(mine)} can’t` : 'everybody can'}.`; root.querySelector('.u-btn').textContent = free.You[at[0]][at[1]] ? 'I can’t' : 'I can'; }; grid.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { at = [+b.dataset.x, +b.dataset.y]; show(); } }); root.querySelector('.u-btn').addEventListener('click', () => { const [x, y] = at; free.You[x][y] = free.You[x][y] ? 0 : 1; show(); }); show();
</script>
```

## Decision log
What we decided, so we don't decide it again.
> Build the "what did we say about that?" page for a café run by six friends.
- Every decision's a sentence somebody would really say.
- Press one for why, and who was in the room.
- You can change your minds. The old one stays, crossed out, with the date.
- Newest first, and one line each until you press it.
Avoid: "Decision ID 0043", "Status: Ratified", hiding the ones that went wrong.
Done: nobody brings up Sundays again.
Also: decision record, ADR, minutes, history, why
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-decisions { --w: 31rem; } .u-decisions ul { border-bottom: 2px solid #17191c; } .u-decisions li { border-top: 2px solid #17191c; } .u-decisions li > button { display: grid; grid-template-columns: 58px 1fr 22px; gap: 10px; align-items: center; width: 100%; min-height: 70px; padding: 10px 0; font: 800 1.375rem/1.1 var(--u-font); letter-spacing: -.035em; text-align: left; color: inherit; background: none; border: 0; cursor: pointer; } .u-decisions li > button span { font-size: 1rem; font-weight: 600; letter-spacing: 0; line-height: 1.15; } .u-decisions li > button svg { width: 20px; fill: none; stroke: #17191c; stroke-width: 3; transition: rotate .15s; } .u-decisions [aria-expanded="true"] svg { rotate: 180deg; } .u-decisions li > button:focus-visible { outline: 3px solid #17191c; outline-offset: -3px; } .u-decisions li.undone > button b { text-decoration: line-through; text-decoration-thickness: 3px; opacity: .7; } .u-decisions b { font-weight: inherit; } .u-decisions .why { padding: 0 0 16px 68px; line-height: 1.45; } .u-decisions .why .u-btn { margin-top: 10px; }
</style>
<section class="u-box u-decisions"><ul></ul></section>
<script>
const said = [['4 Dec', 'We don’t open on Sundays', 'We tried it for a month, and it was four people and a dog. Ruth, Ola and Bill, in the kitchen.', '', true], ['19 Nov', 'Oat milk costs the same', 'It’s 11p more to us, and people stopped feeling bad. Everybody was there.', '', false], ['2 Nov', 'Bill does the till', 'Bill gave a man £40 change for a scone.', '9 Nov', false], ['21 Oct', 'No music before eleven', 'Marnie said so, and Marnie does the mornings.', '', false]], root = document.querySelector('.u-decisions ul');
const show = focus => { root.innerHTML = said.map(([when, what, why, undone, open], i) => `<li class="${undone ? 'undone' : ''}"><button type="button" aria-expanded="${open}" data-i="${i}"><span>${when}</span><b>${what}</b><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7l7 7 7-7"/></svg></button><div class="why" ${open ? '' : 'hidden'}><p>${why}</p>${undone ? `<p><strong>We changed our minds on ${undone}.</strong></p>` : `<button type="button" class="u-btn" data-undo="${i}">Change our minds</button>`}</div></li>`).join(''); if (focus) root.querySelector(focus).focus({ preventScroll: true }); }; root.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const { i, undo } = b.dataset; if (undo) { said[undo][3] = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); show(`[data-i="${undo}"]`); } else { said[i][4] = !said[i][4]; show(`[data-i="${i}"]`); } }); show();
</script>
```

## Estimate cards
Everybody picks a number in secret, then you turn them over.
> Build the "how big a job is it?" game for a team that makes a recipe app.
- You pick from your hand, and your card goes face down with the rest.
- Nobody sees a number until all the cards turn over at once.
- If two people are far apart, it names them. That's who should talk.
- There's a question mark, for "I don't know what that means".
Avoid: an average, a fruit theme, showing who hasn't picked yet in red.
Done: Bill explains about the oven, and it's a five.
Also: planning poker, story points, sizing, agile, vote
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-poker { --w: 29rem; } .u-poker h3 { min-height: 2.2em; font-size: 1.75rem; } .u-poker .table { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 12px 0 16px; text-align: center; font-weight: 700; } .u-poker .card { position: relative; display: grid; place-items: center; height: 116px; margin-bottom: 6px; font-size: 2.75rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; overflow: hidden; } .u-poker .card.none { background: none; border-style: dashed; } .u-poker .card svg { position: absolute; inset: 0; height: 100%; } .u-poker .hand { display: flex; margin-bottom: 14px; padding: 8px 0 0; } .u-poker .hand button { flex: 1; height: 78px; margin: 0 -2px 0 0; padding: 0; font: 850 1.625rem/1 var(--u-font); letter-spacing: -.04em; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 9px; cursor: pointer; transition: translate .12s; } .u-poker .hand [aria-pressed="true"] { position: relative; z-index: 1; translate: 0 -8px; background: #f2542d; } .u-poker .hand button:focus-visible { position: relative; z-index: 2; outline: 3px solid #17191c; outline-offset: 2px; } @media (prefers-reduced-motion: reduce) { .u-poker .hand button { transition: none; } }
</style>
<section class="u-box u-poker"><h3 role="status"></h3><div class="table"></div><div class="hand" role="group" aria-label="Your cards"></div><button type="button" class="u-btn main"></button></section>
<script>
const jobs = [['a timer that keeps going when you leave', { Ola: '3', Bill: '13', Priya: '2' }], ['a button that prints it', { Ola: '2', Bill: '1', Priya: '2' }], ['turning cups into grams', { Ola: '8', Bill: '?', Priya: '5' }]], deck = ['1', '2', '3', '5', '8', '13', '?'], root = document.querySelector('.u-poker'), table = root.querySelector('.table'), hand = root.querySelector('.hand'), button = root.querySelector('.main'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let job = 0, you = '5', open = false;
const back = `<svg viewBox="0 0 100 116" preserveAspectRatio="none" aria-hidden="true"><path fill="#7b1832" d="M0 0h100v116H0z"/><path fill="none" stroke="#f78fb3" stroke-width="3" d="${Array.from({ length: 12 }, (_, i) => `M${i * 20 - 120} 116l116-116M${i * 20 - 120} 0l116 116`).join('')}"/></svg>`; hand.innerHTML = deck.map(c => `<button type="button" data-c="${c}">${c}</button>`).join(''); table.innerHTML = [...Object.keys(jobs[0][1]), 'You'].map(n => `<div><div class="card"></div>${n}</div>`).join(''); const cards = [...table.querySelectorAll('.card')];
const all = () => ({ ...jobs[job][1], You: you }), paint = () => Object.values(all()).forEach((v, i) => { cards[i].classList.toggle('none', !v); cards[i].innerHTML = !v ? '' : open ? v : back; }), show = () => { for (const b of hand.children) { b.ariaPressed = b.dataset.c === you; b.disabled = open; } button.disabled = !you; button.textContent = open ? 'Next job' : you ? 'Turn them over' : 'Pick a card first'; const list = Object.entries(all()).filter(([, v]) => +v).sort((a, b) => a[1] - b[1]), [low, high] = [list[0], list.at(-1)], lost = Object.entries(all()).find(([, v]) => v === '?'), say = n => n === 'You' ? ['You', 'say'] : [n, 'says']; root.querySelector('h3').textContent = !open ? `How big is ${jobs[job][0]}?` : lost ? `${lost[0] === 'You' ? 'You don’t' : `${lost[0]} doesn’t`} know what it means. Start there` : high[1] / low[1] > 2 ? `${say(high[0]).join(' ')} ${high[1]}, ${say(low[0]).join(' ').replace('You', 'you')} ${low[1]}. Ask them why` : `Near enough. Call it a ${high[1]}`; };
const turn = () => { if (calm) return paint(); cards.forEach((c, i) => c.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg)' }], { duration: 130, delay: i * 60, fill: 'forwards' }).finished.then(a => { const v = Object.values(all())[i]; c.classList.toggle('none', !v); c.innerHTML = !v ? '' : open ? v : back; a.cancel(); c.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0)' }], { duration: 150, easing: 'ease-out' }); })); }; hand.addEventListener('click', event => { const { c } = event.target.dataset; if (c) { you = c; paint(); show(); } }); button.addEventListener('click', () => { if (open) { job = (job + 1) % jobs.length; you = undefined; } open = !open; turn(); show(); }); paint(); show();
</script>
```

## Goals
Where you are, and where you ought to be by now.
> Build the wall chart for a bakery with three things it wants this year.
- Each goal's a bar from where you started to where you want to be.
- A flag marks where you'd be today if it was all going to plan.
- It says how far off in the thing itself: loaves, not percentages.
- Pull the bar when there's a new number. Down can be good.
Avoid: "Objective", "KR 2.1", a percentage of a percentage, green for everything.
Done: they talk about the burnt ones.
Also: OKR, targets, key results, KPI, progress
Stage: half 600
```html
<style>
/*kit*/
.u-goals { --w: 30rem; } .u-goals h3 { font-size: 2rem; } .u-goals li { padding: 16px 0 4px; } .u-goals li > div:first-child { display: flex; justify-content: space-between; align-items: baseline; font-weight: 750; font-size: 1.1875rem; letter-spacing: -.025em; } .u-goals .bar { position: relative; height: 40px; margin: 6px 0; background: #fff; border: 2px solid #17191c; border-radius: 9px; } .u-goals .bar:focus-within { outline: 3px solid #17191c; outline-offset: 3px; } .u-goals .bar i { position: absolute; inset: 0 auto 0 0; width: calc(var(--now) * 100%); background: var(--k); border-right: 2px solid #17191c; border-radius: 7px 0 0 7px; } .u-goals .bar svg { position: absolute; left: calc(var(--plan) * 100%); bottom: -2px; width: 26px; height: 54px; margin-left: -2px; pointer-events: none; } .u-goals .bar input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; } .u-goals p { min-height: 1.4em; }
</style>
<section class="u-box u-goals"><h3 role="status"></h3><ul></ul></section>
<script>
const goals = [['Loaves a week', 240, 400, 318, 340, 'loaves'], ['Bread clubs', 2, 12, 9, 7, 'clubs'], ['Burnt batches', 14, 4, 10, 7, 'batches']], root = document.querySelector('.u-goals'), list = root.querySelector('ul');
list.innerHTML = goals.map(([name, from, to, , plan], i) => `<li style="--plan: ${(plan - from) / (to - from)}"><div><span>${name}</span><b></b></div><div class="bar"><i></i><svg viewBox="0 0 26 54" aria-hidden="true" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round"><path d="M2 54V2"/><path fill="#17191c" d="M2 2l20 7-20 7z"/></svg><input type="range" min="0" max="${Math.abs(to - from)}" data-i="${i}" aria-label="${name}"></div><p></p></li>`).join('');
const show = () => { let ahead = 0; goals.forEach(([, from, to, now, plan, unit], i) => { const li = list.children[i], range = li.querySelector('input'), up = to > from, by = up ? now - plan : plan - now, n = Math.abs(by); range.value = Math.abs(now - from); range.ariaValueText = `${now}`; li.style.setProperty('--now', (now - from) / (to - from)); li.style.setProperty('--k', by >= 0 ? '#c8dc4b' : '#f2542d'); li.querySelector('b').textContent = `${now} of ${to}`; if (!up) li.querySelector('b').textContent = `${now}, want ${to}`; if (by >= 0) ahead++; const one = n === 1 ? unit.replace('batches', 'batch').replace('loaves', 'loaf').replace(/s$/, '') : unit; li.querySelector('p').textContent = now === to ? 'Done. Have a bun.' : !by ? 'Right where you’d be.' : by > 0 ? `${n} ${one} ahead.` : `${n} ${one} behind.`; }); root.querySelector('h3').textContent = ['All three are behind', 'One’s ahead, two are behind', 'Two are ahead, one’s behind', 'All three are ahead'][ahead]; }; list.addEventListener('input', event => { const g = goals[event.target.dataset.i]; g[3] = g[1] + (g[2] > g[1] ? 1 : -1) * event.target.value; show(); }); show();
</script>
```

## Handover note
What the next person needs to know before you go.
> Build the change-of-shift note for a café, on a phone by the coffee machine.
- Three kinds, in this order: broken, watch out, all done.
- The next person ticks each one, so you know they've read it.
- Phone numbers can be pressed. You're holding a tray.
- When it's all ticked, whoever wrote it can go home.
Avoid: "Shift summary", a big empty text box, six weeks of old ones on top.
Done: nobody opens the big oven.
Also: shift change, notes, while you were out, briefing
Stage: 620
```html
<style>
/*kit*/
/*tick*/
.u-handover { position: relative; padding-top: 26px; } .u-handover .clip { position: absolute; z-index: 1; left: 50%; top: 0; width: 132px; margin-left: -66px; } .u-handover .board { padding: 34px 16px 10px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; box-shadow: 0 0 0 7px #b88a5b, 0 0 0 9px #17191c; margin: 0 9px 9px; } .u-handover .board h3 { min-height: 2.2em; } .u-handover li { padding: 10px 0 12px; border-top: 1px solid #17191c; } .u-handover li label { display: flex; align-items: center; justify-content: space-between; min-height: 36px; font-weight: 750; cursor: pointer; } .u-handover li label span { padding: 3px 9px; color: var(--on, #17191c); background: var(--k); border: 2px solid #17191c; border-radius: 6px; } .u-handover .u-tick { width: 30px; height: 30px; border-color: #17191c; } .u-handover li p { margin-top: 5px; line-height: 1.4; } .u-handover li.got p { opacity: .6; } .u-handover a { font-weight: 700; color: inherit; text-underline-offset: 3px; }
</style>
<section class="u-box u-handover"><svg class="clip" viewBox="0 0 132 52" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#cfd4da" d="M46 20q0-18 20-18t20 18h30q10 0 10 10v18H6V30q0-10 10-10z"/><circle cx="66" cy="18" r="6" fill="#17191c"/></svg><div class="board"><h3 role="status"></h3><ul></ul></div></section>
<script>
const notes = [['Broken', '#b0300c', '#fff', 'The big oven’s stuck on 180. Dev’s coming at four: <a href="tel:+441134960182">0113 496 0182</a>.'], ['Watch out', '#f8b62b', '', 'Table 4’s a birthday. The cake’s in the top fridge, and she doesn’t know.'], ['All done', '#c8dc4b', '', 'Bins, milk, and the till’s been counted.']], root = document.querySelector('.u-handover'), list = root.querySelector('ul'); list.innerHTML = notes.map(([kind, k, on, text]) => `<li style="--k: ${k}; ${on && `--on: ${on}`}"><label><span>${kind}</span><input type="checkbox" class="u-tick" aria-label="${kind}: read it"></label><p>${text}</p></li>`).join(''); const ticks = [...list.querySelectorAll('input')], show = () => { const n = ticks.filter(t => t.checked).length; ticks.forEach(t => t.closest('li').classList.toggle('got', t.checked)); root.querySelector('h3').textContent = n === 3 ? 'Got it all. Marnie can go home' : n ? `From Marnie. ${3 - n} more to read` : 'From Marnie, at two o’clock'; }; list.addEventListener('change', show); show();
</script>
```

## Inspection checklist
Walk round it, and shut what isn't safe.
> Build the weekly playground check for somebody from the parish council.
- It's a drawing of the place, and it goes round it one thing at a time.
- Every check says what to look at: "pull the chains, look at the hooks".
- "It's not right" puts tape round it, there and then.
- The end's a sentence you can send to the clerk.
Avoid: 60 boxes to tick, "N/A", finding out next week that nobody told anybody.
Done: the slide's shut by ten past nine.
Also: safety check, audit, walk-round, pass or fail, inspection form
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-round { --w: 31rem; } .u-round .park { color: #17191c; background: #8ecbf5; border: 2px solid #17191c; border-radius: 16px; } .u-round h3 { margin-top: 16px; } .u-round p { min-height: 2.8em; margin: 4px 0 12px; } .u-round footer { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-round"><svg class="park" viewBox="0 0 460 220" role="img" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"></svg><h3 role="status"></h3><p></p><footer></footer></section>
<script>
const parts = [['Swings', 'Pull the chains. Look at the hooks.', 68, '<path fill="none" d="M14 184 32 66 50 184M88 184l18-118 18 118M32 66h74"/><path d="M52 66v80M86 66v80"/><path stroke="#f2542d" stroke-width="9" d="M48 148h42"/>'], ['Slide', 'Run your hand down it. Anything sharp?', 194, '<path fill="none" d="M150 184V72M172 184V72M150 96h22M150 120h22M150 144h22M150 168h22"/><path fill="#f8b62b" d="M172 68q26 0 36 48t32 52h12v16h-20q-30 0-42-52t-18-46z"/>'], ['Roundabout', 'Give it a push. Does it grind?', 312, '<path fill="none" d="M276 172v-34M312 176v-52M348 172v-34M276 138q36-20 72 0"/><ellipse cx="312" cy="176" rx="46" ry="10" fill="#f78fb3"/>'], ['Climbing frame', 'Stand on it. Does anything move?', 406, '<path fill="none" d="M366 184q0-96 40-96t40 96M406 88v96M372 136h68M366 168h80M386 184q0-84 20-96 20 12 20 96"/>']], state = [], root = document.querySelector('.u-round'), svg = root.querySelector('svg'), foot = root.querySelector('footer');
const show = focus => { const at = state.length, now = parts[at], shut = parts.filter((_, i) => state[i] === 'no').map(p => p[0].toLowerCase()); svg.innerHTML = `<path fill="#3f9a5c" stroke="none" d="M0 184h460v36H0z"/><path d="M0 184h460"/>${parts.map(([, , x, art], i) => `<g>${art}</g>${state[i] === 'no' ? `<path fill="#fff" d="M${x - 58} 112h116v22H${x - 58}z"/><path stroke="#d8301f" stroke-width="9" stroke-linecap="butt" d="M${x - 50} 132l14-18M${x - 24} 132l14-18M${x + 2} 132l14-18M${x + 28} 132l14-18"/><path fill="none" d="M${x - 58} 112h116v22H${x - 58}z"/>` : ''}<circle cx="${x}" cy="32" r="18" fill="${state[i] === 'ok' ? '#16794a' : state[i] ? '#b0300c' : i === at ? '#f8b62b' : '#fff'}"/>${state[i] === 'ok' ? `<path fill="none" stroke="#fff" d="M${x - 8} 32l6 7 10-13"/>` : state[i] ? `<path stroke="#fff" d="M${x - 6} 26l12 12M${x + 6} 26 ${x - 6} 38"/>` : `<text x="${x}" y="39" text-anchor="middle" stroke="none" style="font: 800 20px var(--u-font)">${i + 1}</text>`}`).join('')}`; svg.ariaLabel = `A playground with ${parts.length} things to check`; const list = new Intl.ListFormat('en-GB').format(shut); root.querySelector('h3').textContent = now ? now[0] : shut.length ? `The ${list} ${shut.length > 1 || shut[0] === 'swings' ? 'are' : 'is'} shut` : 'It’s all safe to play on'; root.querySelector('p').textContent = now ? now[1] : shut.length ? 'We’ve told the clerk. Keep the tape up until it’s mended.' : 'See you next Monday.'; foot.innerHTML = now ? `<button type="button" class="u-btn main" data-s="ok">It’s fine</button><button type="button" class="u-btn" data-s="no">It’s not right</button>${at ? '<button type="button" class="u-btn" data-s="back">Back</button>' : ''}` : '<button type="button" class="u-btn" data-s="again">Go round again</button>'; if (focus) foot.firstChild.focus({ preventScroll: true }); };
foot.addEventListener('click', event => { const { s } = event.target.dataset; if (!s) return; if (s === 'back') state.pop(); else if (s === 'again') state.length = 0; else state.push(s); show(true); }); state.push('ok'); show();
</script>
```

## Room booking
Press the gap you want.
> Build the board outside the rooms of a village arts centre.
- One line for each room, from nine till five. What's white's free.
- Press a gap and that hour's yours, starting where you pressed.
- Pull the end to make it longer, up to the next person.
- It says who's before you, so you know who to knock for.
Avoid: a form with a start, an end and a "Check availability" button, a week of every room at once.
Done: the ukuleles get the attic.
Also: meeting room, resource booking, hire, schedule, availability
Stage: wide 520
```html
<style>
/*kit*/
/*btn*/
.u-rooms2 { --w: 48rem; } .u-rooms2 h3 { font-size: 2rem; } .u-rooms2 .hours { display: flex; justify-content: space-between; margin: 18px 0 4px 8.5rem; font-weight: 700; } .u-rooms2 .row { display: grid; grid-template-columns: 8.5rem 1fr; align-items: center; margin-top: 8px; } .u-rooms2 .row b { line-height: 1.15; } .u-rooms2 .row b span { display: block; font-weight: 400; } .u-rooms2 .line { position: relative; height: 66px; background: #fff; border: 2px solid #17191c; border-radius: 10px; cursor: copy; } .u-rooms2 .line > * { position: absolute; top: 0; bottom: 0; left: calc(var(--a) / 8 * 100%); width: calc(var(--n) / 8 * 100%); } .u-rooms2 .line .gap { padding: 0; background: none; border: 0; border-radius: 8px; cursor: copy; } .u-rooms2 .line .gap:hover { background: #fff3cf; } .u-rooms2 .line .taken { display: grid; place-items: center; overflow: hidden; font-weight: 650; line-height: 1.05; text-align: center; color: #17191c; background: #cfd4da; border: solid #17191c; border-width: 0 1px; } .u-rooms2 .line .mine { display: flex; align-items: center; padding-left: 3px; font-weight: 800; color: #17191c; background: #f2542d; border: solid #17191c; border-width: 0 1px; } .u-rooms2 .line .mine button { position: absolute; right: -24px; top: 10px; bottom: 10px; width: 28px; padding: 0; background: #fff; border: 2px solid #17191c; border-radius: 8px; cursor: ew-resize; touch-action: none; z-index: 1; } .u-rooms2 :focus-visible { outline: 3px solid #2f55e0; outline-offset: -3px; } .u-rooms2 .u-btn { margin-top: 16px; }
@media (max-width: 40rem) { .u-rooms2 h3 { font-size: 1.5rem; min-height: 2.2em; } .u-rooms2 .hours { margin-left: 0; } .u-rooms2 .row { grid-template-columns: 1fr; gap: 3px; } .u-rooms2 .row b span { display: inline; } .u-rooms2 .line { height: 54px; } .u-rooms2 .line .taken { font-size: .9375rem; letter-spacing: -.02em; } }
</style>
<section class="u-box u-rooms2"><h3 role="status"></h3><p class="hours" aria-hidden="true"></p><div class="rows"></div><button type="button" class="u-btn">Give it back</button></section>
<script>
/*drag-js*/
const rooms = [['The attic', 6, [['Choir', 0, 2], ['Art', 5, 1.5]]], ['Front room', 12, [['Toddlers', 1, 2], ['Chess', 4, 1.5], ['Yoga', 6.5, 1.5]]], ['The shed', 3, [['Bill’s bike', 2.5, 3]]]], root = document.querySelector('.u-rooms2'), rows = root.querySelector('.rows'), back = root.querySelector('.u-btn'); let mine = { r: 0, a: 3, n: 1 };
root.querySelector('.hours').innerHTML = [9, 11, 1, 3, 5].map(h => `<span>${h}</span>`).join(''); const time = h => { const t = 9 + h, hour = Math.floor((t - 1) % 12 + 1); return t % 1 ? `half ${hour}` : `${hour}`; }, gaps = r => { let at = 0; const out = []; for (const [, a, n] of [...rooms[r][2], ['', 8, 0]]) { if (a > at) out.push([at, a - at]); at = a + n; } return out; };
const show = focus => { rows.innerHTML = rooms.map(([name, seats, taken], r) => `<div class="row"><b>${name} <span>${seats} chairs</span></b><div class="line">${gaps(r).map(([a, n]) => `<button type="button" class="gap" style="--a: ${a}; --n: ${n}" data-r="${r}" data-a="${a}" data-n="${n}" aria-label="${name}, free from ${time(a)} till ${time(a + n)}"></button>`).join('')}${taken.map(([who, a, n]) => `<span class="taken" style="--a: ${a}; --n: ${n}">${who}</span>`).join('')}${mine?.r === r ? `<span class="mine" style="--a: ${mine.a}; --n: ${mine.n}">You<button type="button" role="slider" aria-label="When you’ll be out" aria-valuemin="0.5" aria-valuemax="8" aria-valuenow="${mine.n}" aria-valuetext="${time(mine.a + mine.n)}"></button></span>` : ''}</div></div>`).join(''); root.querySelector('h3').textContent = mine ? `${rooms[mine.r][0]}, ${time(mine.a)} till ${time(mine.a + mine.n)}. It’s yours` : 'Press a gap to have it'; back.disabled = !mine; const grip = rows.querySelector('[role="slider"]'); if (!grip) return; const line = grip.closest('.line'), set = end => { const [ga, gn] = gaps(mine.r).find(([a, n]) => mine.a >= a && mine.a < a + n), n = Math.max(.5, Math.min(ga + gn, Math.round(end * 2) / 2) - mine.a); if (n !== mine.n) { mine.n = n; grip.parentNode.style.setProperty('--n', n); grip.ariaValueNow = n; grip.ariaValueText = time(mine.a + n); root.querySelector('h3').textContent = `${rooms[mine.r][0]}, ${time(mine.a)} till ${time(mine.a + n)}. It’s yours`; } }; drag(grip, event => { const b = line.getBoundingClientRect(); set((event.clientX - b.left) / b.width * 8); }); grip.addEventListener('keydown', event => { const by = { ArrowLeft: -.5, ArrowRight: .5, ArrowDown: -.5, ArrowUp: .5 }[event.key]; if (by) { event.preventDefault(); set(mine.a + mine.n + by); } }); if (focus) grip.focus({ preventScroll: true }); };
rows.addEventListener('click', event => { const g = event.target.closest('.gap'); if (!g) return; const { r, a, n } = g.dataset, b = g.getBoundingClientRect(), into = event.detail ? Math.floor((event.clientX - b.left) / b.width * n * 2) / 2 : 0, at = Math.max(+a, Math.min(+a + n - 1, +a + into)); mine = { r: +r, a: at, n: Math.min(1, +n) }; show(true); }); back.addEventListener('click', () => { mine = undefined; show(); }); show();
</script>
```

## Workload
Who's got too much on, and who hasn't.
> Build the Monday board for a small events company.
- Everybody's jobs in a row, as wide as they'll take. The line's a full week.
- What sticks out past the line is the problem, and the heading says so.
- Press a job and it goes to whoever's got the most room.
- Or drag it to somebody, or use the up and down arrows.
Avoid: percentages of capacity, "resources", a graph with no jobs in it.
Done: Priya does the flags, and Ola goes home at five.
Also: capacity, resource planning, balance, assignments, team workload
Stage: half 600
```html
<style>
/*kit*/
.u-workload { --w: 32rem; } .u-workload h3 { min-height: 2.2em; font-size: 1.875rem; } .u-workload .rows { position: relative; z-index: 0; margin-top: 8px; padding-top: 24px; } .u-workload .row { padding-bottom: 12px; } .u-workload .row p { display: flex; gap: 10px; margin-bottom: 4px; } .u-workload .row p b { font-size: 1.125rem; } .u-workload .jobs { display: flex; height: 62px; background: #ffffff8c; border-radius: 9px; } .u-workload button { flex: none; width: calc(var(--n) / 54 * 100%); height: 62px; padding: 0 3px; overflow: hidden; font: 700 .9375rem/1.05 var(--u-font); letter-spacing: -.02em; color: var(--on, #17191c); background: var(--k); border: 2px solid #17191c; border-radius: 9px; cursor: grab; touch-action: none; } .u-workload button.held { position: relative; z-index: 2; cursor: grabbing; box-shadow: 0 0 0 3px #17191c; } .u-workload button:focus-visible { position: relative; z-index: 1; outline: 3px solid #17191c; outline-offset: 2px; } .u-workload .full { position: absolute; z-index: -1; left: calc(37 / 54 * 100%); top: 0; bottom: 8px; border-left: 3px dotted #17191c; pointer-events: none; } .u-workload .full span { position: absolute; left: 8px; top: -3px; font-weight: 700; white-space: nowrap; }
</style>
<section class="u-box u-workload"><h3 role="status"></h3><div class="rows"><div class="full" aria-hidden="true"><span>37 hours</span></div></div></section>
<script>
/*drag-js*/
const people = ['Ola', 'Bill', 'Priya'], jobs = [['Wedding', 20, 0, '#f78fb3'], ['Menus', 12, 0, '#8ecbf5'], ['Flags', 9, 0, '#c8dc4b'], ['Band', 8, 0, '#f2542d'], ['Tents', 15, 1, '#16794a', '#fff'], ['Van', 8, 1, '#fff'], ['Money', 18, 2, '#7b1832', '#fff'], ['Posters', 11, 2, '#8ecbf5']], root = document.querySelector('.u-workload'), box = root.querySelector('.rows');
box.insertAdjacentHTML('beforeend', people.map(p => `<div class="row"><p><b>${p}</b><span></span></p><div class="jobs" role="group" aria-label="${p}’s jobs"></div></div>`).join('')); const rows = [...box.querySelectorAll('.row')], sum = i => jobs.filter(j => j[2] === i).reduce((a, j) => a + j[1], 0);
const show = () => { rows.forEach((r, i) => { r.querySelector('p span').textContent = `${sum(i)} hours`; }); const over = people.map((_, i) => sum(i) - 37), worst = over.indexOf(Math.max(...over)); root.querySelector('h3').textContent = over[worst] > 0 ? `${people[worst]}’s got ${over[worst]} hours too much` : 'That’s fair. Everybody gets home'; };
jobs.forEach(j => { const [name, n, , k, on] = j, b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.style.cssText = `--n: ${n}; --k: ${k};${on ? `--on: ${on}` : ''}`; let moved = false; const give = (to, focus) => { j[2] = to; rows[to].querySelector('.jobs').append(b); b.ariaLabel = `${name}, ${n} hours, ${people[to]}’s`; if (focus) b.focus({ preventScroll: true }); show(); }; drag(b, (event, down) => { const x = event.clientX - down.clientX, y = event.clientY - down.clientY; if (Math.hypot(x, y) > 6) moved = true; if (moved) { b.classList.add('held'); b.style.translate = `${x}px ${y}px`; } }, () => { moved = false; }, last => { b.classList.remove('held'); b.style.translate = ''; if (moved) { const to = rows.findIndex(r => last.clientY < r.getBoundingClientRect().bottom); give(to < 0 ? 2 : to); } }); b.addEventListener('click', () => { if (!moved) give(people.map((_, i) => i).filter(i => i !== j[2]).sort((a, c) => sum(a) - sum(c))[0], true); moved = false; }); b.addEventListener('keydown', event => { const by = { ArrowUp: -1, ArrowDown: 1 }[event.key]; if (by) { event.preventDefault(); give(Math.max(0, Math.min(2, j[2] + by)), true); } }); give(j[2]); });
</script>
```

## Skills matrix
Who can do what, and what happens if they're ill.
> Build the "who knows how to?" board for a farm shop with four staff.
- Four levels, drawn like a glass filling up: no, learning, yes, could teach it.
- Press a glass to fill it a bit more.
- It finds the thing only one person can do, and says it in the heading.
- When somebody else learns it, the heading moves on to the next worry.
Avoid: stars, scores out of five, "competency framework".
Done: Priya learns to drive the van before March.
Also: competency, training, cover, who knows what, capability
Stage: half 620
```html
<style>
/*kit*/
.u-knows { --w: 31rem; } .u-knows h3 { min-height: 2.2em; font-size: 1.875rem; } .u-knows table { width: 100%; margin: 10px 0 12px; border-collapse: collapse; } .u-knows :is(th, td) { padding: 0; text-align: center; border-top: 1px solid #17191c; } .u-knows thead :is(th, td) { height: 34px; border: 0; } .u-knows tbody th { text-align: left; font-size: 1.0625rem; } .u-knows td button { display: grid; place-items: center; width: 100%; height: 72px; padding: 0; background: none; border: 0; border-radius: 8px; cursor: pointer; } .u-knows td button svg { width: 38px; } .u-knows td button:focus-visible { outline: 3px solid #17191c; outline-offset: -3px; } .u-knows .risk { background: #f2542d; } .u-knows .key { display: grid; grid-template-columns: repeat(4, auto); justify-content: space-between; gap: 6px; } .u-knows .key span { display: flex; align-items: center; gap: 6px; line-height: 1.1; } .u-knows .key svg { flex: none; width: 18px; } @media (max-width: 30rem) { .u-knows .key { grid-template-columns: auto auto; justify-content: start; gap: 6px 24px; } .u-knows td button svg { width: 32px; } }
</style>
<section class="u-box u-knows"><h3 role="status"></h3><table><thead></thead><tbody></tbody></table><p class="key"></p></section>
<script>
const jobs = ['Till', 'Van', 'Cheese', 'Ordering'], ask = ['use the till', 'drive the van', 'cut the cheese', 'do the ordering'], who = { Ola: [3, 0, 2, 3], Bill: [1, 3, 0, 0], Priya: [2, 1, 1, 2], Marnie: [2, 0, 3, 0] }, words = ['No', 'Learning', 'Yes', 'Could teach it'], root = document.querySelector('.u-knows'), body = root.querySelector('tbody');
const glass = n => `<svg viewBox="0 0 38 48" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#fff" d="M4 3h30l-4 42H8z"/>${n ? `<path fill="${['', '#8ecbf5', '#f8b62b', '#16794a'][n]}" d="${['', 'M7 33h24l-1 12H8z', 'M5.5 19h27L30 45H8z', 'M4 3h30l-4 42H8z'][n]}"/>` : ''}</svg>`; root.querySelector('thead').innerHTML = `<tr><td></td>${jobs.map(j => `<th scope="col">${j}</th>`).join('')}</tr>`; root.querySelector('.key').innerHTML = words.map((w, n) => `<span>${glass(n)}${w}</span>`).join('');
const show = focus => { const able = jobs.map((_, j) => Object.keys(who).filter(p => who[p][j] > 1)), none = able.findIndex(a => !a.length), one = able.findIndex(a => a.length === 1), bad = none >= 0 ? none : one; body.innerHTML = Object.entries(who).map(([p, all]) => `<tr><th scope="row">${p}</th>${all.map((n, j) => `<td class="${j === bad ? 'risk' : ''}"><button type="button" data-p="${p}" data-j="${j}" aria-label="${p}, ${jobs[j].toLowerCase()}: ${words[n].toLowerCase()}">${glass(n)}</button></td>`).join('')}</tr>`).join(''); root.querySelector('h3').textContent = none >= 0 ? `Nobody can ${ask[none]}` : one >= 0 ? `If ${able[one][0]}’s ill, nobody can ${ask[one]}` : 'Anybody can be ill. You’ll manage'; if (focus) body.querySelector(focus).focus({ preventScroll: true }); }; body.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { const { p, j } = b.dataset; who[p][j] = (who[p][j] + 1) % 4; show(`[data-p="${p}"][data-j="${j}"]`); } }); show();
</script>
```

## Safety board
How many days since anybody got hurt.
> Build the board by the door of a joiner's workshop.
- One huge number on hooks, that goes up every day.
- Writing down a near miss is a good thing, and it says thank you.
- When somebody's hurt it goes to nought, and asks what happened.
- The best run's always there, to be beaten.
Avoid: confetti at 100, a mascot in a hard hat, a target.
Done: they tell you about the ladder before somebody falls off it.
Also: days without accident, incident counter, near miss, streak
Stage: 540
```html
<style>
/*kit*/
/*btn*/
.u-safety-board .board { padding: 16px 16px 18px; color: #fff; background: #16794a; border: 2px solid #17191c; border-radius: 14px; } .u-safety-board .plates { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 4px 0 12px; } .u-safety-board .plates b { position: relative; display: grid; place-items: center; height: 124px; padding-top: 14px; font-size: 5.5rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 8px; transform-origin: 50% 10px; } .u-safety-board .plates b::before { content: ""; position: absolute; top: 7px; width: 12px; height: 12px; background: #16794a; border: 2px solid #17191c; border-radius: 50%; } .u-safety-board .plates b.new { animation: u-safety-board .6s; } @keyframes u-safety-board { 0% { rotate: -9deg; } 35% { rotate: 6deg; } 70% { rotate: -3deg; } } .u-safety-board .board p { font-size: 1.3125rem; line-height: 1.1; font-weight: 800; letter-spacing: -.03em; } .u-safety-board > p { min-height: 4.2em; margin: 12px 0 10px; } .u-safety-board footer { display: flex; flex-wrap: wrap; gap: 8px; } @media (prefers-reduced-motion: reduce) { .u-safety-board .plates b.new { animation: none; } }
</style>
<section class="u-box u-safety-board"><div class="board"><div class="plates" aria-hidden="true"></div><p></p></div><p role="status"></p><footer><button type="button" class="u-btn main">Nearly</button><button type="button" class="u-btn">Somebody’s hurt</button></footer></section>
<script>
const root = document.querySelector('.u-safety-board'), box = root.querySelector('.plates'), say = root.querySelector('[role="status"]'), [near, hurt] = root.querySelectorAll('button'); let days = 214, best = 361, misses = 7, before = '';
const show = text => { const now = `${days}`.padStart(3, 0); box.innerHTML = [...now].map((d, i) => `<b class="${before && before[i] !== d ? 'new' : ''}">${d}</b>`).join(''); before = now; root.querySelector('.board p').textContent = `day${days === 1 ? '' : 's'} since anybody got hurt`; say.textContent = text ?? `The best was ${best}, up to last March. ${misses} near misses written down since then.`; };
near.addEventListener('click', () => { misses++; show(`Thank you. That’s ${misses} we know about now. What nearly happened?`); }); hurt.addEventListener('click', () => { if (hurt.textContent === 'Put it back') { days = 214; hurt.textContent = 'Somebody’s hurt'; show(); } else { days = 0; hurt.textContent = 'Put it back'; show('See to them first. Then tell us what happened, so it doesn’t happen again.'); } }); show();
</script>
```

## Any objections
Not "who likes it?" but "who can't live with it?"
> Build the decision page for a community café that runs itself.
- Everyone has three answers: fine by me, I've a worry, or I object.
- One objection stops it, and it has to say what would make it all right.
- Worries don't stop anything. They're written down and kept with the decision.
- The table shows who's answered and who you're waiting for.
Avoid: a percentage, "the motion is carried", an objection with no reason given.
Done: the quiet one says something.
Also: consent decision, group decision, objection round, sociocracy, sign-off
Stage: half 720
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-objections { --w: 28rem; text-align: center; } .u-objections .table { position: relative; width: min(340px, 100%); aspect-ratio: 1; margin: 34px auto; } .u-objections .table::before { content: ""; position: absolute; inset: 31%; background: #fff; border: 2px solid #17191c; border-radius: 50%; } .u-objections .table > b { color: #17191c; position: absolute; inset: 31%; display: grid; place-items: center; font-size: 1.75rem; font-weight: 850; letter-spacing: -.04em; } .u-objections h3 + p { min-height: 1.4em; margin-top: 4px; } .u-objections .who { position: absolute; left: calc(50% + var(--x) * 42%); top: calc(50% + var(--y) * 42%); width: 80px; font-weight: 700; line-height: 1.15; translate: -50% -50%; } .u-objections .who img, .u-objections .who > svg { display: block; box-sizing: border-box; width: 56px; height: 56px; margin: 0 auto 2px; border: 4px dashed #7c828a; border-radius: 50%; } .u-objections .who.fine img { border: 5px solid #16794a; } .u-objections .who.worry img { border: 5px solid #17191c; outline: 4px solid #f8b62b; outline-offset: -5px; } .u-objections .who.no img { border: 6px solid #b0300c; border-radius: 12px; } .u-objections .who span { display: block; font-weight: 500; } .u-objections .acts { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; } .u-objections form { display: grid; grid-template-columns: 1fr auto; gap: 6px; text-align: left; } .u-objections form label { grid-column: 1 / -1; font-weight: 650; } .u-objections .kept { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--u-line); }
</style>
<section class="u-box u-objections"><h3></h3><p role="status"></p><div class="table"></div><div class="acts"></div><p class="kept"></p></section>
<script>
/*face-js*/
const root = document.querySelector('.u-objections'), table = root.querySelector('.table'), acts = root.querySelector('.acts'), says = { fine: 'Fine', worry: 'Worried', no: 'Objects', wait: 'Not yet' }, people = [['You', 4], ['Ife', 2], ['Marta', 7], ['Joel', 6], ['Sam', 9], ['Ola', 11]]; let plan = 'Open on Mondays until Easter', answers = ['wait', 'fine', 'fine', 'worry', 'fine', 'wait'], worries = { Joel: 'Who’s got the keys on a Sunday night?' }, writing = null, timer;
const safe = text => text.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), show = () => { const left = answers.filter(a => a === 'wait').length, no = answers.indexOf('no'), done = !left && no < 0;
  root.querySelector('h3').textContent = done ? `Agreed. ${plan}` : `${plan}?`; root.querySelector('[role=status]').textContent = no >= 0 ? 'One objection, so it stops here for now.' : done ? 'Everybody’s answered and nobody objects.' : `Waiting for ${people.filter((_, i) => answers[i] === 'wait').map(([name]) => name === 'You' ? 'you' : name).join(' and ')}.`; table.innerHTML = `<b aria-hidden="true">${no >= 0 ? 'Stop' : done ? 'Yes' : `${6 - left} of 6`}</b>` + people.map(([name, n], i) => { const a = i * Math.PI / 3 + Math.PI / 2; return `<div class="who ${answers[i]}" style="--x: ${Math.cos(a).toFixed(3)}; --y: ${Math.sin(a).toFixed(3)}"><img src="${face(n)}" alt="">${name}<span>${i ? says[answers[i]] : { fine: 'It’s fine', worry: 'A worry', no: 'You object', wait: 'Your turn' }[answers[0]]}</span></div>`; }).join('');
  acts.innerHTML = writing ? `<form><label for="u-why">${writing === 'no' ? 'What would make it all right?' : 'What’s the worry?'}</label><input class="u-input" id="u-why" required autocomplete="off"><button class="u-btn main">Say so</button></form>` : no >= 0 ? '<button type="button" class="u-btn main" data-do="change">Put that in and ask again</button><button type="button" class="u-btn" data-do="back">Change my mind</button>' : answers[0] === 'wait' ? '<button type="button" class="u-btn main" data-do="fine">Fine by me</button><button type="button" class="u-btn" data-do="worry">I’ve a worry</button><button type="button" class="u-btn" data-do="no">I object</button>' : '<button type="button" class="u-btn" data-do="back">Change my mind</button>';
  root.querySelector('.kept').innerHTML = no >= 0 ? `You said: “${safe(worries.You)}”` : Object.entries(worries).map(([who, what]) => `<b>${who}:</b> ${safe(what)}`).join('<br>') || 'Nobody’s worried.'; };
const answer = a => { answers[0] = a; writing = null; show(); clearTimeout(timer); if (a !== 'no') timer = setTimeout(() => { answers = answers.map(x => x === 'wait' ? 'fine' : x); show(); }, 1300); };
acts.addEventListener('click', event => { const what = event.target.dataset.do; if (!what) return; if (what === 'fine') answer('fine'); else if (what === 'worry' || what === 'no') { writing = what; show(); acts.querySelector('input').focus(); return; } else { clearTimeout(timer); if (what === 'change') { plan = `${plan.split(', ')[0]}, ${worries.You.replace(/[.!]+$/, '')}`; answers = ['wait', 'fine', 'fine', 'worry', 'fine', 'wait']; } else answers[0] = 'wait'; delete worries.You; show(); } acts.querySelector('button')?.focus(); });
acts.addEventListener('submit', event => { event.preventDefault(); const why = acts.querySelector('input').value.trim(); if (!why) return; worries.You = why; answer(writing); acts.querySelector('button')?.focus(); }); show();
</script>
```

## Expense claim
The receipts are the form.
> Build the page for claiming back what you spent on a work trip.
- Every receipt is on the page as itself. Press one to say what it was for.
- One's lost, so there's a gap where it should be, and it asks what happened instead.
- The total is what you'll get, and it moves when you take something off.
- Send it with something missing, and it takes you to that receipt and says what's wrong.
- Once it's sent, it tells you which day the money turns up.
Avoid: a table with a row of dropdowns, category codes, a red star, making people add it up.
Done: it's finished on the train home.
Also: expenses, receipts, reimbursement, claim form, mileage, petty cash
Stage: half 680
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-claim { --w: 33rem; } .u-claim .slips { display: grid; grid-template-columns: repeat(4, 1fr); align-items: start; gap: 10px; margin: 16px 0 6px; } .u-claim .slip { position: relative; display: grid; align-content: start; gap: 8px; min-height: 176px; padding: 12px 10px 22px; font: inherit; line-height: 1.25; color: #17191c; text-align: left; background: #fff; border: 0; cursor: pointer; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 8px), 94% 100%, 87% calc(100% - 8px), 80% 100%, 73% calc(100% - 8px), 66% 100%, 59% calc(100% - 8px), 52% 100%, 45% calc(100% - 8px), 38% 100%, 31% calc(100% - 8px), 24% 100%, 17% calc(100% - 8px), 10% 100%, 3% calc(100% - 8px), 0 100%); transition: translate .15s; } .u-claim .slip:nth-child(odd) { rotate: -1.5deg; } .u-claim .slip:nth-child(even) { rotate: 1.2deg; } .u-claim .slip b { font-weight: 800; letter-spacing: -.02em; } .u-claim .slip i { display: grid; gap: 6px; padding: 4px 0; } .u-claim .slip i::before, .u-claim .slip i::after { content: ""; height: 5px; background: #c9cdd3; } .u-claim .slip i::after { width: 60%; } .u-claim .slip strong { font-size: 1.25rem; font-weight: 850; letter-spacing: -.04em; } .u-claim .slip.lost { background: none; color: var(--u-ink); clip-path: none; border: 3px dashed; border-radius: 4px; } .u-claim .slip.lost i { display: none; } .u-claim .slip[aria-pressed="true"] { translate: 0 10px; } .u-claim .slip[aria-pressed="true"]:not(.lost) { background: #f8b62b; } .u-claim .slip[aria-pressed="true"]:not(.lost) i::before, .u-claim .slip[aria-pressed="true"]:not(.lost) i::after { background: #17191c; opacity: .35; } .u-claim .slip:focus-visible { outline-color: transparent; box-shadow: inset 0 0 0 4px #17191c; } .u-claim .about { margin-top: 18px; padding: 16px; color: #17191c; background: #fff; border-radius: 10px; } .u-claim .about .u-field { width: auto; color: inherit; } .u-claim .about .u-input { color: #17191c; background: #fff; box-shadow: inset 0 3px #f0f1f3; } .u-claim .about .u-hint { color: #54595f; } .u-claim .about .u-hint.bad { color: #a8231b; } .u-claim .about button { margin-top: 12px; padding: 4px 0; font: inherit; font-weight: 600; color: inherit; text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; } .u-claim footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 20px; margin-top: 18px; } .u-claim footer strong { font-size: 2.5rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; } @media (max-width: 440px) { .u-claim .slips { grid-template-columns: 1fr 1fr; } .u-claim .slip { min-height: 128px; } }
</style>
<section class="u-box u-claim"><h3></h3><div class="slips"></div><div class="about"><div class="u-field"><label for="u-claim-why"></label><input class="u-input" id="u-claim-why" autocomplete="off" aria-describedby="u-claim-hint"><p class="u-hint" id="u-claim-hint" role="status"></p></div><button type="button">Take it off</button></div><footer><strong></strong><button type="button" class="u-btn main"></button></footer></section>
<script>
const root = document.querySelector('.u-claim'), slips = root.querySelector('.slips'), about = root.querySelector('.about'), ask = root.querySelector('label'), why = root.querySelector('input'), hint = root.querySelector('.u-hint'), head = root.querySelector('h3'), [total, send] = root.querySelector('footer').children, money = n => `£${n.toFixed(2)}`, day = (n, o = { weekday: 'long' }) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-GB', o); };
let list = [{ who: 'York return', cost: 24.9, why: 'Site visit at the mill' }, { who: 'Copper Kettle', cost: 11.4, why: 'Lunch with Adwoa from the mill' }, { who: 'Station taxi', cost: 18.5, why: '', it: 'the taxi' }, { who: 'Car park', cost: 6, why: '', it: 'the car park', lost: true }], at = 2, tried = false, sent = false;
const back = (new Date().getDay() + 6) % 7 + 6, friday = ((5 - new Date().getDay() + 7) % 7 || 7) + 7;
const show = () => { const it = list[at]; slips.innerHTML = list.map((r, i) => `<button type="button" class="slip${r.lost ? ' lost' : ''}" aria-pressed="${!sent && i === at}"${sent ? ' disabled' : ''}><b>${r.who}</b><i></i><span>${r.lost ? 'No receipt' : day(-back, { weekday: 'short', day: 'numeric', month: 'short' })}</span><strong>${money(r.cost)}</strong></button>`).join(''); const left = list.filter(r => !r.why.trim()).length;
  head.textContent = sent ? `Sent. The money’s in your account on ${day(friday, { weekday: 'long', day: 'numeric', month: 'long' })}` : !list.length ? 'Nothing left to claim' : left ? `York, last ${day(-back)}. ${left === 1 ? 'One needs' : 'Two need'} a word from you` : `York, last ${day(-back)}. Ready to go`; about.hidden = sent || !it; if (it) { ask.textContent = it.lost ? 'What happened to the receipt?' : 'What was it for?'; if (why.value !== it.why) why.value = it.why; const bad = tried && !it.why.trim(); hint.textContent = bad ? `Marta will ask about ${it.it}. A few words will do.` : it.lost ? 'Under £10 is fine without one, once you’ve said why.' : 'Marta reads these, so say it the way you’d tell her.'; hint.classList.toggle('bad', bad); why.setAttribute('aria-invalid', bad); }
  total.textContent = money(list.reduce((n, r) => n + r.cost, 0)); send.textContent = sent ? 'Get it back' : 'Send it to Marta'; send.disabled = !list.length; };
slips.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; at = [...slips.children].indexOf(b); show(); slips.children[at].focus({ preventScroll: true }); });
why.addEventListener('input', () => { list[at].why = why.value; show(); }); about.querySelector('button').addEventListener('click', () => { list.splice(at, 1); at = Math.max(0, at - 1); show(); (slips.children[at] ?? send).focus({ preventScroll: true }); });
send.addEventListener('click', () => { if (sent) { sent = false; return show(); } const gap = list.findIndex(r => !r.why.trim()); if (gap >= 0) { at = gap; tried = true; show(); why.focus({ preventScroll: true }); return; } sent = true; show(); }); show();
</script>
```
