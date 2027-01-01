---
title: Questions
order: 34
group: People
intro: Ways to ask people things that aren't a row of circles.
ink: pink
cover: draw-your-guess 620
---

## Tap to rank
Press your favourite first, then the next.
> Build the "which biscuits?" question for an office that's down to its last tin.
- Pressing puts a number on it: first, second, third.
- It stops at three. Nobody has an opinion about their sixth-best biscuit.
- Press one again and it comes off, and the others move up.
- The answer's read back as a sentence.
Avoid: dragging a list up and down on a phone, "rank from 1 to 10", grey handles.
Done: it's bourbons.
Also: ranking, order, preference, top three, survey
Stage: half 560
```html
<style>
/*kit*/
.u-tin { --w: 27rem; } .u-tin .six { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 14px 0; } .u-tin button { position: relative; padding: 10px 2px 12px; font: 700 .9375rem/1.15 var(--u-font); letter-spacing: -.02em; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; cursor: pointer; } .u-tin button svg { width: 78px; margin: 0 auto 4px; } .u-tin button:disabled { opacity: .45; cursor: default; } .u-tin button b { position: absolute; left: -7px; top: -7px; display: grid; place-items: center; width: 40px; height: 40px; font-size: 1.375rem; font-weight: 850; color: #fff; background: #ab1c55; border: 2px solid #17191c; border-radius: 50%; } .u-tin button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-tin p { min-height: 2.8em; font-size: 1.0625rem; font-weight: 600; }
</style>
<section class="u-box u-tin"><h3>Your best three biscuits</h3><div class="six"></div><p role="status"></p></section>
<script>
const tin = { Digestive: '<circle cx="40" cy="40" r="31" fill="#d8a35d"/><path stroke-width="5" d="M28 28h.1M52 28h.1M40 40h.1M26 50h.1M54 50h.1M40 59h.1M40 19h.1"/>', Bourbon: '<rect x="8" y="22" width="64" height="36" rx="5" fill="#6b3a22"/><path stroke="#f3d894" stroke-width="5" d="M20 32h.1M33 32h.1M47 32h.1M60 32h.1M20 48h.1M33 48h.1M47 48h.1M60 48h.1"/>', Jammy: '<circle cx="40" cy="40" r="31" fill="#eec27c"/><path fill="#d8301f" d="M40 58C22 46 24 28 34 28q5 0 6 6 1-6 6-6c10 0 12 18-6 30z"/>', 'Custard cream': '<rect x="10" y="20" width="60" height="40" rx="6" fill="#f3d894"/><path fill="none" stroke-width="3" d="M40 26l15 14-15 14-15-14zM17 27l6 6M63 27l-6 6M17 53l6-6M63 53l-6-6"/>', 'Pink wafer': '<path fill="#f78fb3" d="M10 26h60v28H10z"/><path stroke-width="3" d="M10 35h60M10 45h60"/>', Shortbread: '<path fill="#efc988" d="M12 58 40 14l28 44q-28 12-56 0z"/><path stroke-width="4.5" d="M40 30h.1M32 43h.1M48 43h.1M27 54h.1M40 55h.1M53 54h.1"/>' }, root = document.querySelector('.u-tin'), box = root.querySelector('.six'); let order = ['Bourbon'];
box.innerHTML = Object.entries(tin).map(([n, d]) => `<button type="button" data-n="${n}"><svg viewBox="0 0 80 80" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${d}</svg>${n}<b></b></button>`).join('');
const show = () => { for (const b of box.children) { const at = order.indexOf(b.dataset.n); b.ariaPressed = at >= 0; b.lastChild.hidden = at < 0; b.lastChild.textContent = at + 1; b.disabled = at < 0 && order.length > 2; } root.querySelector('p').textContent = order.length > 2 ? `${order[0]}, then ${order[1].toLowerCase()}, then ${order[2].toLowerCase()}. We won’t tell the others.` : ['Press your favourite first.', `${order[0]}’s first. What’s next?`, 'And one more.'][order.length]; }; box.addEventListener('click', event => { const n = event.target.closest('button')?.dataset.n; if (n) { if (order.includes(n)) order = order.filter(o => o !== n); else order.push(n); show(); } }); show();
</script>
```

## Share out points
Ten coins, and you decide where they go.
> Build the "how should we spend it?" question for a parish council.
- You get ten coins, and you can see how many are left.
- Want more for the swings? Take them off the road first. That's the point of it.
- The coins are real enough to count.
- You can keep some back. It says how many, and doesn't mind.
Avoid: percentages that have to add up to 100, a slider each, a pie.
Done: they find out what people want when it costs something.
Also: constant sum, budget, allocate, priorities, survey
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-coins { --w: 30rem; } .u-coins h3 { font-size: 2rem; } .u-coins ul { margin: 14px 0; } .u-coins li { display: grid; grid-template-columns: 1fr 44px 44px; gap: 6px; align-items: center; padding: 10px 0; border-top: 1px solid #17191c; } .u-coins li b { display: block; font-size: 1.125rem; line-height: 1.2; } .u-coins .stack { display: flex; height: 32px; margin-top: 5px; padding-left: 2px; } .u-coins .stack i { flex: none; width: 30px; height: 30px; margin-right: -13px; background: #f8b62b; border: 2px solid #17191c; border-radius: 50%; box-shadow: inset 0 0 0 4px #ffd873; } .u-coins .u-btn { --pad: 0px; font-size: 1.25rem; } .u-coins p { min-height: 1.4em; }
</style>
<section class="u-box u-coins"><h3 role="status"></h3><ul></ul><p></p></section>
<script>
const jobs = [['Mend the road', 4], ['New swings', 3], ['Lights at Christmas', 0], ['A bench with a view', 0]], root = document.querySelector('.u-coins'), list = root.querySelector('ul');
const show = focus => { const left = 10 - jobs.reduce((a, j) => a + j[1], 0); list.innerHTML = jobs.map(([name, n], i) => `<li><div><b>${name}</b><div class="stack" role="img" aria-label="${n} coins">${'<i></i>'.repeat(n)}</div></div><button type="button" class="u-btn" data-i="${i}" data-by="-1" aria-label="One less for ${name}" ${n ? '' : 'disabled'}>−</button><button type="button" class="u-btn" data-i="${i}" data-by="1" aria-label="One more for ${name}" ${left ? '' : 'disabled'}>+</button></li>`).join(''); root.querySelector('h3').textContent = left ? `${left} coin${left > 1 ? 's' : ''} left` : 'All spent'; root.querySelector('p').textContent = left ? 'You can keep some back for a rainy day.' : 'Want more for something? Take it off something else.'; if (focus) (list.querySelector(`${focus}:not(:disabled)`) ?? list.querySelector(`${focus.split(']')[0]}]:not(:disabled)`))?.focus(); };
list.addEventListener('click', event => { const { i, by } = event.target.dataset; if (by) { jobs[i][1] += +by; show(`[data-i="${i}"][data-by="${by}"]`); } }); show();
</script>
```

## Opposites scale
Nearer to which word?
> Build the "how did it feel?" page for somebody who's redone a café.
- Two words that are opposites, and seven places between them.
- Your answers join up into one line, top to bottom.
- Then it shows everybody else's line next to yours.
- The words are ordinary: cosy, cold, loud, quiet.
Avoid: "on a scale of 1 to 7", numbers under the dots, good on the left every time.
Done: they turn the music down.
Also: semantic differential, bipolar scale, Likert, brand survey
Stage: 600
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-feel .rows { position: relative; margin: 14px 0 12px; } .u-feel .rows > svg { position: absolute; inset: 0; height: 100%; pointer-events: none; } .u-feel .row { position: relative; height: 80px; } .u-feel .row p { display: flex; justify-content: space-between; font-size: 1.125rem; font-weight: 750; letter-spacing: -.02em; } .u-feel .dots { display: grid; grid-template-columns: repeat(7, 1fr); justify-items: center; align-items: center; height: 40px; } .u-feel .dots .u-tick { width: 28px; height: 28px; border-color: #17191c; } .u-feel .key { min-height: 2.8em; }
</style>
<section class="u-box u-feel"><h3>How did the café feel?</h3><div class="rows"></div><p class="key" role="status"></p><button type="button" class="u-btn">What did the others say?</button></section>
<script>
const pairs = [['Loud', 'Quiet', 2, 1], ['Cosy', 'Cold', 1, 1], ['Old', 'New', 4, 5], ['Rushed', 'Slow', 5, 2]], root = document.querySelector('.u-feel'), rows = root.querySelector('.rows'), button = root.querySelector('.u-btn'); let both = false;
rows.innerHTML = `<svg viewBox="0 0 7 ${pairs.length * 80}" preserveAspectRatio="none" aria-hidden="true"></svg>${pairs.map(([a, b, at], r) => `<div class="row" role="radiogroup" aria-label="${a} to ${b}"><p><span>${a}</span><span>${b}</span></p><div class="dots">${Array.from({ length: 7 }, (_, i) => `<input type="radio" class="u-tick" name="feel-${r}" value="${i}" aria-label="${i < 3 ? `${['Very', 'Quite', 'A bit'][i]} ${a.toLowerCase()}` : i > 3 ? `${['A bit', 'Quite', 'Very'][i - 4]} ${b.toLowerCase()}` : 'In between'}" ${i === at ? 'checked' : ''}>`).join('')}</div></div>`).join('')}`;
const line = (all, style) => `<path fill="none" vector-effect="non-scaling-stroke" stroke-linejoin="round" ${style} d="M${all.map((v, r) => `${v + .5} ${r * 80 + 45}`).join('L')}"/>`, show = () => { const mine = pairs.map((_, r) => +rows.querySelector(`[name="feel-${r}"]:checked`).value), far = pairs.map((p, r) => Math.abs(mine[r] - p[3])), most = far.indexOf(Math.max(...far)), p = pairs[most]; rows.firstChild.innerHTML = `${both ? line(pairs.map(q => q[3]), 'stroke="#17191c" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"') : ''}${line(mine, 'stroke="#ab1c55" stroke-width="6"')}`; root.querySelector('.key').textContent = !both ? 'Your line. Move the dots about.' : far[most] < 2 ? 'The dotted line’s everybody else. You all agree.' : `The dotted line’s everybody else. They thought it was more ${(p[3] < mine[most] ? p[0] : p[1]).toLowerCase()} than you did.`; button.textContent = both ? 'Just mine' : 'What did the others say?'; }; rows.addEventListener('change', show); button.addEventListener('click', () => { both = !both; show(); }); show();
</script>
```

## Best and worst
Out of four, which matters most, and which least?
> Build the question a campsite asks before it spends any money.
- Four things at a time. Pick one best and one worst, and that's all.
- The same thing can't be both, and it sorts that out for you.
- The next four are different, so it learns the order without asking for it.
- It says how many goes are left: "two more like this".
Avoid: rating twenty things out of ten, everything being "very important".
Done: it's the showers.
Also: MaxDiff, trade-off, priorities, conjoint, survey
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-most { --w: 30rem; } .u-most h3 { font-size: 1.75rem; } .u-most .head, .u-most li { display: grid; grid-template-columns: 58px 1fr 58px; align-items: center; text-align: center; } .u-most .head { margin-top: 16px; font-weight: 750; line-height: 1.1; } .u-most li { min-height: 60px; font-size: 1.1875rem; font-weight: 700; letter-spacing: -.02em; line-height: 1.15; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; } .u-most li { margin-top: 7px; } .u-most li.best { background: #c8dc4b; } .u-most li.worst { background: #cfd4da; } .u-most .u-tick { width: 32px; height: 32px; margin: auto; } .u-most footer { display: flex; align-items: center; justify-content: space-between; margin-top: 16px; }
</style>
<form class="u-box u-most"><h3>What makes a good campsite?</h3><div class="head" aria-hidden="true"><span>Best</span><span></span><span>Worst</span></div><ul></ul><footer><span role="status"></span><button class="u-btn main">Next four</button></footer></form>
<script>
const sets = [['Hot showers', 'A view', 'No music', 'Somewhere for the dog'], ['Hot showers', 'A shop', 'Flat grass', 'A view'], ['No music', 'Flat grass', 'A shop', 'Being near a pub']], root = document.querySelector('.u-most'), list = root.querySelector('ul'), next = root.querySelector('.main'), say = root.querySelector('footer span'), points = {}; let at = 0;
const mark = () => { const [b, w] = ['best', 'worst'].map(n => root.querySelector(`[name="${n}"]:checked`)?.value); for (const li of list.children) { li.classList.toggle('best', li.dataset.n === b); li.classList.toggle('worst', li.dataset.n === w); } next.disabled = !b || !w; return [b, w]; };
const deal = () => { list.innerHTML = sets[at].map((n, i) => `<li data-n="${n}"><input class="u-tick" type="radio" name="best" value="${n}" aria-label="Best: ${n}" ${at || i ? '' : 'checked'}><span>${n}</span><input class="u-tick" type="radio" name="worst" value="${n}" aria-label="Worst: ${n}"></li>`).join(''); const left = sets.length - at - 1; say.textContent = left ? `${['', 'One', 'Two'][left]} more like this` : 'Last one'; next.textContent = left ? 'Next four' : 'That’s me done'; mark(); };
list.addEventListener('change', event => { const other = event.target.name === 'best' ? 'worst' : 'best', twin = list.querySelector(`[name="${other}"]:checked`); if (twin?.value === event.target.value) twin.checked = false; mark(); }); root.addEventListener('submit', event => { event.preventDefault(); if (at >= sets.length) { at = 0; root.querySelector('h3').textContent = 'What makes a good campsite?'; root.querySelector('.head').hidden = false; deal(); return; } const [b, w] = mark(); points[b] = (points[b] ?? 0) + 1; points[w] = (points[w] ?? 0) - 1; at++; if (at < sets.length) { deal(); list.querySelector('input').focus({ preventScroll: true }); } else { const top = Object.entries(points).sort((x, y) => y[1] - x[1]).slice(0, 3); root.querySelector('h3').textContent = `For you, it’s ${top[0][0].toLowerCase()}`; root.querySelector('.head').hidden = true; list.innerHTML = top.map(([n], i) => `<li class="${i ? '' : 'best'}"><b>${i + 1}</b><span>${n}</span></li>`).join(''); say.textContent = ''; next.textContent = 'Have another go'; } }); deal();
</script>
```

## Question grid
Four questions, the same four answers.
> Build the "how was your train?" survey for a small railway.
- On a big screen it's a grid. On a phone every question's got its own row of answers.
- The words are under every circle, so you never lose your place.
- Press anywhere in the box, not just the circle.
- It says which one you've missed.
Avoid: "Strongly agree", a grid you scroll sideways, stripes.
Done: they finish it before their stop.
Also: matrix question, Likert scale, survey table, agree or disagree
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-train { --w: 32rem; } .u-train h3 { font-size: 1.75rem; } .u-train .ask { display: grid; grid-template-columns: 1fr repeat(4, 74px); align-items: center; border-top: 1px solid #17191c; } .u-train .ask b { padding-right: 12px; font-size: 1.0625rem; line-height: 1.2; letter-spacing: -.01em; } .u-train label { display: grid; justify-items: center; align-content: center; gap: 5px; height: 72px; font-size: .9375rem; cursor: pointer; } .u-train label:hover { background: #ffffff8c; } .u-train label:has(:checked) { font-weight: 750; } .u-train form { margin: 14px 0 0; } .u-train footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-top: 14px; border-top: 1px solid #17191c; } .u-train .miss b { color: #ab1c55; }
@media (max-width: 30rem) { .u-train .ask { grid-template-columns: repeat(4, 1fr); padding-top: 10px; } .u-train .ask b { grid-column: 1 / -1; } .u-train label { height: 62px; } }
</style>
<section class="u-box u-train"><h3>How was the 17:42?</h3><form novalidate><div></div><footer><span role="status"></span><button class="u-btn main">Tell them</button></footer></form></section>
<script>
const asks = ['It came on time', 'I got a seat', 'It was warm', 'I heard what they said'], root = document.querySelector('.u-train'), form = root.querySelector('form'), say = root.querySelector('footer span');
form.firstChild.innerHTML = asks.map((q, r) => `<div class="ask" role="radiogroup" aria-labelledby="train-${r}"><b id="train-${r}">${q}</b>${['Never', 'Rarely', 'Mostly', 'Always'].map((a, i) => `<label><input class="u-tick" type="radio" name="train-${r}" value="${i}" ${[2, 0][r] === i ? 'checked' : ''}>${a}</label>`).join('')}</div>`).join(''); const sets = [...form.querySelectorAll('.ask')], left = () => sets.filter(f => !f.querySelector(':checked'));
const show = () => { const n = left().length; say.textContent = n ? `${n} to go` : 'That’s all of them'; sets.forEach(f => { if (f.querySelector(':checked')) f.classList.remove('miss'); }); }; form.addEventListener('change', show); form.addEventListener('submit', event => { event.preventDefault(); const gaps = left(); if (gaps.length) { gaps.forEach(f => f.classList.add('miss')); say.textContent = `You’ve missed “${gaps[0].querySelector('b').textContent}”`; gaps[0].querySelector('input').focus(); } else say.textContent = 'Thank you. They read these on the train.'; }); show();
</script>
```

## This or that
Two halves. Press one. Quick.
> Build the warm-up quiz for a holiday-cottage site.
- Two answers fill the whole thing, so you can't miss.
- The next pair's there before you've had time to think.
- Left and right on the keyboard work as well.
- At the end it tells you what you are, using what you picked.
Avoid: "Both", a timer, an email address before the answer.
Done: they do it again to see what the other answers say.
Also: either or, quick pick, preference quiz, versus
Stage: half 480
```html
<style>
/*kit*/
.u-either { --w: 31rem; } .u-either .halves { display: grid; grid-template-columns: 1fr 1fr; height: 290px; overflow: hidden; border: 3px solid #17191c; border-radius: 18px; } .u-either .halves button { padding: 0 8px; font: 850 clamp(1.75rem, 9cqw, 2.75rem)/1 var(--u-font); letter-spacing: -.055em; color: #17191c; background: #f8b62b; border: 0; cursor: pointer; transition: background .12s; } .u-either .halves button + button { background: #8ecbf5; border-left: 3px solid #17191c; } .u-either .halves button:active { background: #fff; } .u-either .halves button:focus-visible { outline: 4px solid #17191c; outline-offset: -12px; border-radius: 16px; } .u-either .end { grid-column: 1 / -1; display: grid; place-content: center; gap: 16px; padding: 24px; font-size: 2rem; line-height: 1.05; font-weight: 850; letter-spacing: -.045em; text-align: center; text-wrap: balance; background: #c8dc4b; color: #17191c; } .u-either .halves .end button { justify-self: center; height: 48px; padding: 0 18px; font-size: 1.0625rem; letter-spacing: 0; background: #fff; border: 2px solid #17191c; border-radius: 9px; } .u-either p { display: flex; gap: 7px; margin-top: 14px; } .u-either p i { width: 28px; height: 10px; background: #fff; border: 2px solid #17191c; border-radius: 4px; } .u-either p i.done { background: #17191c; }
.u-either { container-type: inline-size; }
</style>
<section class="u-box u-either"><div class="halves" role="group" aria-label="Which one?"></div><p aria-hidden="true"></p></section>
<script>
const pairs = [['Sea', 'Hills'], ['Bath', 'Shower'], ['Dog', 'Cat'], ['Up at six', 'Up at ten'], ['Chips', 'Salad']], root = document.querySelector('.u-either'), box = root.querySelector('.halves'); let picks = [];
const show = focus => { const pair = pairs[picks.length]; box.innerHTML = pair ? pair.map((t, i) => `<button type="button" data-i="${i}">${t}</button>`).join('') : `<div class="end" role="status"><span>${picks[0] ? 'A cottage up a hill' : 'A cottage you can hear the sea from'}, with ${picks[1] ? 'a good shower' : 'a bath'}, ${picks[4] ? 'miles from a chip shop' : 'near the chips'}.</span><button type="button" data-again>Again</button></div>`; root.querySelector('p').innerHTML = pairs.map((_, i) => `<i class="${i < picks.length ? 'done' : ''}"></i>`).join(''); if (focus) box.querySelector('button').focus({ preventScroll: true }); };
const pick = i => { if (picks.length < pairs.length) { picks.push(i); show(true); } }; box.addEventListener('click', event => { if ('again' in event.target.dataset) { picks = []; show(true); } else if (event.target.dataset.i) pick(+event.target.dataset.i); }); box.addEventListener('keydown', event => { const i = { ArrowLeft: 0, ArrowRight: 1 }[event.key]; if (i !== undefined) { event.preventDefault(); pick(i); } }); show();
</script>
```

## Place on the grid
Two questions at once, and you just put it where it goes.
> Build the "which café?" exercise for a town's visitor centre.
- Left to right is price. Bottom to top is how nice it is.
- Drag each one to where you think it belongs, or use the arrow keys.
- It says which one's nearest the good corner.
- The words are on the edges, so you don't need a key.
Avoid: a dot with a number and a list underneath, axes with 0 to 100, gridlines.
Done: everybody agrees about Bill's van.
Also: two by two, perceptual map, positioning, matrix, drag
Stage: half 600
```html
<style>
/*kit*/
.u-where { --w: 29rem; } .u-where .grid { position: relative; height: 344px; margin-top: 14px; background: #fffaf0; border: 2px solid #17191c; border-radius: 14px; } .u-where .grid::before, .u-where .grid::after { content: ""; position: absolute; background: #17191c; } .u-where .grid::before { left: 50%; top: 34px; bottom: 34px; width: 2px; } .u-where .grid::after { top: 50%; left: 62px; right: 54px; height: 2px; } .u-where .grid > span { position: absolute; font-weight: 750; color: #17191c; } .u-where .grid button { position: absolute; z-index: 1; left: var(--x); top: var(--y); translate: -50% -50%; height: 44px; padding: 0 13px; font: 750 1rem/1 var(--u-font); white-space: nowrap; color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 9px; cursor: grab; touch-action: none; } .u-where .grid button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; }
</style>
<section class="u-box u-where"><h3 role="status"></h3><div class="grid" role="group" aria-label="Price across, how nice it is up"><span style="left: 50%; top: 7px; translate: -50%">Lovely</span><span style="left: 50%; bottom: 7px; translate: -50%">Grim</span><span style="left: 10px; top: 50%; translate: 0 -50%">Cheap</span><span style="right: 10px; top: 50%; translate: 0 -50%">Dear</span></div></section>
<script>
/*drag-js*/
const all = [['Bill’s van', 25, 74, '#f8b62b'], ['Tea room', 72, 82, '#f78fb3'], ['Station', 78, 20, '#cfd4da'], ['Garden centre', 36, 34, '#c8dc4b']], root = document.querySelector('.u-where'), grid = root.querySelector('.grid');
const show = () => { const [name, x, y] = all.reduce((a, b) => b[2] - b[1] > a[2] - a[1] ? b : a); root.querySelector('h3').textContent = y - x < 8 ? 'Bring your own sandwiches' : `Go to ${/^Bill/.test(name) ? name : `the ${name.toLowerCase()}`}`; };
all.forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.textContent = a[0]; b.style.setProperty('--k', a[3]); grid.append(b); let was; const set = (x, y) => { const px = (b.offsetWidth / 2 + 4) / grid.clientWidth * 100; a[1] = Math.max(px, Math.min(100 - px, x)); a[2] = Math.max(8, Math.min(92, y)); b.style.setProperty('--x', `${a[1]}%`); b.style.setProperty('--y', `${100 - a[2]}%`); b.ariaLabel = `${a[0]}: ${a[1] < 50 ? 'cheap' : 'dear'}, ${a[2] < 50 ? 'grim' : 'lovely'}`; show(); }; drag(b, (event, down) => set(was[0] + (event.clientX - down.clientX) / grid.clientWidth * 100, was[1] - (event.clientY - down.clientY) / grid.clientHeight * 100), () => { was = [a[1], a[2]]; grid.append(b); }); b.addEventListener('keydown', event => { const by = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, 4], ArrowDown: [0, -4] }[event.key]; if (by) { event.preventDefault(); set(a[1] + by[0], a[2] + by[1]); } }); set(a[1], a[2]); });
</script>
```

## Dot voting
Three red dots, stuck wherever you like.
> Build the ideas wall for a library deciding what to do next.
- You've got three dots. Put them all on one if you feel that strongly.
- Press a dot to peel it off again.
- You don't see anybody else's until yours are down, so you don't just follow them.
- Then everybody's appear, and it says what's winning.
Avoid: a thumbs up, showing the score first, one vote each.
Done: they get the comfy chairs.
Also: sticker vote, brainstorm, prioritise, workshop, ideas
Stage: half 600
```html
<style>
/*kit*/
.u-dots { --w: 29rem; } .u-dots .wall { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 16px; } .u-dots .note { display: flex; flex-direction: column; min-height: 176px; color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 3px 3px 20px 3px; } .u-dots .note > button { flex: 1; padding: 12px 12px 4px; font: 800 1.25rem/1.1 var(--u-font); letter-spacing: -.035em; text-align: left; vertical-align: top; color: inherit; background: none; border: 0; border-radius: 3px; cursor: pointer; display: flex; } .u-dots .row { display: flex; flex-wrap: wrap; align-content: end; gap: 4px; min-height: 66px; padding: 0 9px 10px; } .u-dots .row button { width: 30px; height: 30px; padding: 0; background: #d8301f; border: 2px solid #17191c; border-radius: 50%; cursor: pointer; } .u-dots .row i { width: 16px; height: 16px; margin: 7px 0; background: #17191c; border-radius: 50%; } .u-dots button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; }
</style>
<section class="u-box u-dots"><h3 role="status"></h3><div class="wall"></div></section>
<script>
const notes = [['Comfy chairs', '#f8b62b', 7], ['Open on Sundays', '#8ecbf5', 5], ['A quieter door', '#c8dc4b', 6], ['Lend out tools', '#fff', 3]].map(([name, k, others]) => ({ name, k, others, mine: 0 })), root = document.querySelector('.u-dots'), wall = root.querySelector('.wall'); notes[2].mine = 1;
const show = focus => { const left = 3 - notes.reduce((a, n) => a + n.mine, 0), top = notes.reduce((a, b) => b.others + b.mine > a.others + a.mine ? b : a); wall.innerHTML = notes.map((n, i) => `<div class="note" style="--k: ${n.k}"><button type="button" data-add="${i}" ${left ? '' : 'disabled'} aria-label="Put a dot on ${n.name}">${n.name}</button><div class="row">${Array.from({ length: n.mine }, () => `<button type="button" data-off="${i}" aria-label="Take a dot off ${n.name}"></button>`).join('')}${left ? '' : '<i></i>'.repeat(n.others)}</div></div>`).join(''); root.querySelector('h3').textContent = left ? `${left} dot${left > 1 ? 's' : ''} left to stick on` : `So far it’s ${top.name.toLowerCase()}`; if (focus) (wall.querySelector(`${focus}:not(:disabled)`) ?? wall.querySelector('[data-off]'))?.focus({ preventScroll: true }); };
wall.addEventListener('click', event => { const { add, off } = event.target.dataset; if (add) { notes[add].mine++; show(`[data-add="${add}"]`); } else if (off) { notes[off].mine--; show(`[data-add="${off}"]`); } }); show();
</script>
```

## Tier list
Sort them into yes, maybe and no.
> Build the puddings page for a pub that can only make three.
- Three shelves with names people actually say: "Yes please", "Go on, then", "I'm full".
- Drag a pudding to a shelf, or press it and it goes up one.
- From the top it goes back round to the bottom, so you can't get stuck.
- The heading counts what's made it to the top shelf.
Avoid: S, A, B, C, D and F, a black background, neon.
Done: the fruit salad comes off.
Also: ranking, sorting, tier maker, favourites, drag and drop
Stage: half 640
```html
<style>
/*kit*/
.u-tiers { --w: 31rem; } .u-tiers .shelves { margin-top: 14px; border: 2px solid #17191c; border-radius: 14px; overflow: hidden; } .u-tiers .row { display: grid; grid-template-columns: 88px 1fr; min-height: 116px; color: #17191c; background: #fffaf0; } .u-tiers .row + .row { border-top: 2px solid #17191c; } .u-tiers .row > b { display: grid; place-items: center; padding: 6px; font-size: 1.25rem; line-height: 1.02; font-weight: 850; letter-spacing: -.045em; text-align: center; background: var(--k); border-right: 2px solid #17191c; } .u-tiers .row > div { display: flex; flex-wrap: wrap; align-content: center; gap: 4px; padding: 6px; } .u-tiers button { width: 88px; padding: 6px 2px; font: 650 .9375rem/1.1 var(--u-font); letter-spacing: -.02em; color: inherit; background: none; border: 0; border-radius: 10px; cursor: grab; touch-action: none; } .u-tiers button svg { width: 66px; margin: 0 auto 3px; } .u-tiers button.held { position: relative; z-index: 2; background: #fff; box-shadow: 0 0 0 2px #17191c; cursor: grabbing; } .u-tiers button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -2px; }
</style>
<section class="u-box u-tiers"><h3 role="status"></h3><div class="shelves"></div></section>
<script>
/*drag-js*/
const puds = [['Crumble', 0, '<path fill="#8ecbf5" d="M6 19h48l-5 20H11z"/><path fill="#d8a35d" d="M4 19q4-9 10-7 5-7 12-3 8-6 14 1 8-3 16 9z"/>'], ['Sticky toffee', 0, '<path fill="#8a4b24" d="M14 14h32v24H14z"/><path fill="#f8b62b" d="M11 10h38v9q-4 8-7 0-4 12-8 0-4 6-7 0-5 10-8 0-4 5-8 0z"/><path d="M5 40h50"/>'], ['Trifle', 1, '<path fill="#fff" d="M8 6h44l-6 28H14z"/><path fill="#f8d47a" d="M10 14h40l-2 8H12z"/><path fill="#d8301f" d="M12 24h36l-2 10H14z"/><path d="M30 34v7M20 41h20"/>'], ['Jelly', 1, '<path fill="#f2542d" d="M12 39q-2-14 4-18 0-12 14-12t14 12q6 4 4 18z"/><path fill="none" d="M24 15v8M36 15v8M18 27v8M30 24v11M42 27v8"/><path d="M5 40h50"/>'], ['Rice pudding', 1, '<path fill="#2f55e0" d="M6 18h48q-2 22-17 22H23Q8 40 6 18z"/><ellipse cx="30" cy="18" rx="24" ry="7" fill="#fff"/><circle cx="30" cy="18" r="4" fill="#d8301f"/>'], ['Fruit salad', 2, '<circle cx="19" cy="14" r="8" fill="#16794a"/><circle cx="32" cy="12" r="9" fill="#f8b62b"/><circle cx="44" cy="16" r="6" fill="#7b1832"/><path fill="#fff" d="M6 19h48q-2 21-17 21H23Q8 40 6 19z"/>']], root = document.querySelector('.u-tiers'), box = root.querySelector('.shelves');
box.innerHTML = [['Yes please', '#c8dc4b'], ['Go on, then', '#f8b62b'], ['I’m full', '#cfd4da']].map(([n, k]) => `<div class="row" style="--k: ${k}"><b>${n}</b><div role="group" aria-label="${n}"></div></div>`).join(''); const shelves = [...box.children].map(r => r.lastChild), show = () => { const n = shelves[0].children.length; root.querySelector('h3').textContent = n ? `${['', 'One’s', 'Two are', 'Three are', 'Four are', 'Five are', 'All six are'][n]} worth staying for` : 'Just the bill, then'; };
puds.forEach(([name, at, art]) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<svg viewBox="0 0 60 44" aria-hidden="true" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${art}</svg>${name}`; shelves[at].append(b); let moved = false; const here = () => shelves.indexOf(b.parentNode), go = to => { shelves[to].append(b); b.focus({ preventScroll: true }); show(); };
drag(b, (event, down) => { const x = event.clientX - down.clientX, y = event.clientY - down.clientY; if (Math.hypot(x, y) > 6) moved = true; if (moved) { b.classList.add('held'); b.style.translate = `${x}px ${y}px`; } }, () => { moved = false; }, last => { b.classList.remove('held'); b.style.translate = ''; if (!moved) return; const to = shelves.findIndex(s => last.clientY < s.getBoundingClientRect().bottom); shelves[to < 0 ? 2 : to].append(b); show(); });
b.addEventListener('click', () => { if (!moved) go((here() + 2) % 3); moved = false; }); b.addEventListener('keydown', event => { const by = { ArrowUp: -1, ArrowDown: 1 }[event.key]; if (by) { event.preventDefault(); go(Math.max(0, Math.min(2, here() + by))); } }); }); show();
</script>
```

## Price question
Where does it stop being a bargain?
> Build the "what would you pay?" question for somebody who's started selling marmalade.
- One line of prices, cut into four with three handles.
- Under the first you'd wonder what's in it. Over the last you'd put it back.
- Handles can't cross. Every one works with the arrow keys.
- It ends with one plain number: what you'd pay.
Avoid: "How much would you pay?" and an empty box, four separate questions, "Van Westendorp".
Done: £4.50, and nobody argues.
Also: price sensitivity, willingness to pay, Van Westendorp, pricing survey
Stage: half 600
```html
<style>
/*kit*/
.u-worth { --w: 30rem; } .u-worth .top { display: flex; align-items: end; justify-content: space-between; gap: 16px; } .u-worth .top svg { flex: none; width: 104px; } .u-worth h3 { padding-bottom: 8px; font-size: 2.25rem; line-height: .98; } .u-worth .line { position: relative; height: 58px; margin: 16px 0 6px; } .u-worth .line i { position: absolute; inset: 7px auto 7px var(--from); width: var(--wide); background: var(--k); border: 2px solid #17191c; border-right-width: 0; } .u-worth .line i:first-child { border-radius: 10px 0 0 10px; } .u-worth .line i:nth-child(4) { border-right-width: 2px; border-radius: 0 10px 10px 0; } .u-worth .line button { position: absolute; z-index: 1; top: 0; left: var(--at); width: 28px; height: 58px; padding: 0; translate: -50%; background: #fff; border: 2px solid #17191c; border-radius: 8px; cursor: ew-resize; touch-action: none; } .u-worth .line button::before { content: ""; position: absolute; inset: 15px 10px; border-inline: 2px solid #17191c; } .u-worth .line button:focus-visible { outline: 3px solid #17191c; outline-offset: 3px; } .u-worth li { display: grid; grid-template-columns: 22px 1fr auto; align-items: center; gap: 10px; min-height: 40px; border-top: 1px solid #17191c; } .u-worth li:first-child { border: 0; } .u-worth li i { width: 20px; height: 20px; background: var(--k); border: 2px solid #17191c; border-radius: 5px; } .u-worth li b { letter-spacing: -.01em; }
</style>
<section class="u-box u-worth"><div class="top"><h3 role="status"></h3><svg viewBox="0 0 104 112" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#fffaf0" d="M22 26h60l6 12v64q0 7-7 7H23q-7 0-7-7V38z"/><path fill="#f08a1d" d="M17 48h70v52q0 8-7 8H24q-7 0-7-8z"/><path fill="none" stroke="#b8530d" stroke-linecap="round" d="M26 56q8 6 14 0M66 54q6 6 12 0M24 102q8-5 14 0M68 101q6-5 12 0"/><path fill="#16794a" d="M20 8h64v18H20z"/><path fill="#fffaf0" d="M27 64h50v30H27z"/><circle cx="52" cy="79" r="9" fill="#f8b62b"/><path d="M52 70v18M43 79h18"/></svg></div><div class="line"></div><ul></ul></section>
<script>
/*drag-js*/
const zones = [['I’d wonder what’s in it', '#cfd4da'], ['A bargain', '#c8dc4b'], ['A treat', '#f8b62b'], ['I’d put it back', '#f2542d']], names = ['Too cheap', 'A bargain', 'The most I’d pay'], cut = [1.5, 3, 4.5], top_ = 8, root = document.querySelector('.u-worth'), line = root.querySelector('.line'), gbp = n => `£${n.toFixed(2)}`;
line.innerHTML = zones.map(z => `<i style="--k: ${z[1]}"></i>`).join('') + names.map(n => `<button type="button" role="slider" aria-label="${n}" aria-valuemin="0" aria-valuemax="${top_}"></button>`).join(''); const [bands, grips] = [line.querySelectorAll('i'), line.querySelectorAll('button')];
const show = () => { const ends = [0, ...cut, top_]; bands.forEach((b, i) => { b.style.setProperty('--from', `${ends[i] / top_ * 100}%`); b.style.setProperty('--wide', `${(ends[i + 1] - ends[i]) / top_ * 100}%`); }); grips.forEach((g, i) => { g.style.setProperty('--at', `${cut[i] / top_ * 100}%`); g.ariaValueNow = cut[i]; g.ariaValueText = gbp(cut[i]); }); root.querySelector('h3').textContent = `You’d pay ${gbp(cut[2])}`; root.querySelector('ul').innerHTML = zones.map((z, i) => `<li><i style="--k: ${z[1]}"></i><span>${z[0]}</span><b>${!i ? `under ${gbp(cut[0])}` : i > 2 ? `over ${gbp(cut[2])}` : `to ${gbp(cut[i])}`}</b></li>`).join(''); };
const set = (i, v) => { cut[i] = Math.max((cut[i - 1] ?? 0) + .5, Math.min((cut[i + 1] ?? top_) - .5, Math.round(v * 4) / 4)); show(); }; grips.forEach((g, i) => { drag(g, event => { const box = line.getBoundingClientRect(); set(i, (event.clientX - box.left) / box.width * top_); }); g.addEventListener('keydown', event => { const by = { ArrowLeft: -.25, ArrowDown: -.25, ArrowRight: .25, ArrowUp: .25 }[event.key]; if (by) { event.preventDefault(); set(i, cut[i] + by); } }); }); show();
</script>
```

## One at a time
One big question, then the next one.
> Build the new-patient form for a village vet.
- There's only one question on the screen, and it's big.
- It uses what you've just said: "How old is Biscuit?"
- Enter goes on. Letters pick an answer. You never need the mouse.
- You can always go back, and what you wrote's still there.
Avoid: a question that slides in from the side, "Question 1 of 14", a progress bar that lies.
Done: they fill it in with one hand, because the other one's got the dog.
Also: conversational form, step by step form, single question, onboarding
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
.u-vet { --w: 30rem; } .u-vet form { display: flex; flex-direction: column; min-height: 340px; padding: 26px 24px 20px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 18px; } .u-vet .q { font-size: 2.125rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; text-wrap: balance; } .u-vet .a { flex: 1; padding: 20px 0 14px; } .u-vet input { width: 100%; height: 58px; padding: 0; font: 700 1.75rem/1 var(--u-font); letter-spacing: -.03em; color: #ab1c55; background: none; border: 0; border-bottom: 3px solid #17191c; border-radius: 0; outline: 3px solid transparent; } .u-vet input:focus { border-color: #ab1c55; } .u-vet .a button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 48px; margin-bottom: 7px; padding: 0 12px; font: 700 1.0625rem/1.15 var(--u-font); text-align: left; color: inherit; background: #fff; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-vet .a button:hover { background: #ffe9f0; } .u-vet .a kbd { flex: none; width: 28px; font: 800 .9375rem/24px var(--u-font); text-align: center; background: #f8b62b; border: 2px solid #17191c; border-radius: 6px; } .u-vet footer { display: flex; align-items: center; gap: 8px; } .u-vet footer span { margin-left: auto; } .u-vet button:focus-visible { outline: 3px solid #17191c; outline-offset: 2px; }
</style>
<section class="u-box u-vet"><form><label class="q" for="u-vet-a" aria-live="polite"></label><div class="a"></div><footer><button class="u-btn main">Next</button><button type="button" class="u-btn" data-back>Back</button><span></span></footer></form></section>
<script>
const asks = [{ q: () => 'What’s your dog called?' }, { q: n => `How old is ${n}?` }, { q: n => `Does ${n} like other dogs?`, of: ['Loves them', 'Only the big ones', 'No, and we cross the road'] }], said = ['Biscuit', '', ''], root = document.querySelector('.u-vet'), form = root.querySelector('form'), box = root.querySelector('.a'), [next, back] = root.querySelectorAll('footer button'); let at = 0;
const show = focus => { const ask = asks[at], name = said[0].trim() || 'your dog', left = asks.length - at - 1; root.querySelector('.q').textContent = ask ? ask.q(name) : `Good. We’ll see ${name} on Tuesday`; box.innerHTML = !ask ? `<p>${['There’ll be other dogs, so come in early.', 'We’ll keep the small ones round the back.', 'Wait in the car, and we’ll come out to you.'][Math.max(0, asks[2].of.indexOf(said[2]))]}</p>` : ask.of ? ask.of.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="${said[at] === t}"><kbd>${'ABC'[i]}</kbd>${t}</button>`).join('') : '<input id="u-vet-a" autocomplete="off" maxlength="16" required>'; const field = box.querySelector('input'); if (field) field.value = said[at]; next.hidden = !ask || !!ask.of; back.hidden = !at; root.querySelector('footer span').textContent = !ask ? '' : left ? `${['', 'One', 'Two'][left]} more after this` : 'Last one'; if (focus) (field ?? box.querySelector('button') ?? back).focus({ preventScroll: true }); };
box.addEventListener('input', event => { said[at] = event.target.value; }); form.addEventListener('submit', event => { event.preventDefault(); if (at < asks.length) { at++; show(true); } }); const pick = i => { said[at] = asks[at].of[i]; at++; show(true); }; box.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick(+b.dataset.i); }); form.addEventListener('keydown', event => { const i = 'abc'.indexOf(event.key.toLowerCase()); if (asks[at]?.of && event.key.length === 1 && i >= 0) { event.preventDefault(); pick(i); } }); back.addEventListener('click', () => { at--; show(true); }); show();
</script>
```

## Word cloud
Everybody says one word, and the common ones grow.
> Build the screen behind the last speaker at a village festival, asking "how was it?"
- Words come in while you watch. The more people say one, the bigger it is.
- They stay in the same order and grow. They don't fly about.
- The biggest's said in the heading, with how many.
- You can put your own word in.
Avoid: words on their side, twelve colours, "the" and "and".
Done: it says "muddy", and everybody laughs.
Also: tag cloud, live answers, open question, audience, event
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-cloud { --w: 32rem; } .u-cloud .all { display: flex; flex-wrap: wrap; justify-content: center; align-content: center; align-items: center; gap: 0 14px; height: 304px; margin: 14px 0; padding: 12px; overflow: hidden; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 16px; } .u-cloud .all span { font-size: calc(1rem + var(--big) * 2.7rem); line-height: 1; font-weight: 850; letter-spacing: -.05em; transition: font-size .5s cubic-bezier(.2, .9, .3, 1.2); } .u-cloud .all .most { color: #ab1c55; } .u-cloud form { display: flex; gap: 8px; } .u-cloud .u-input { flex: 1; min-width: 0; }
@media (min-width: 30rem) { .u-cloud .all { gap: 2px 18px; } .u-cloud .all span { font-size: calc(1.125rem + var(--big) * 3.6rem); } } @media (prefers-reduced-motion: reduce) { .u-cloud .all span { transition: none; } }
</style>
<section class="u-box u-cloud"><h3></h3><div class="all"></div><form><input class="u-input" aria-label="Your one word" placeholder="Your one word" maxlength="12" autocomplete="off" autocapitalize="none"><button class="u-btn main">Say it</button></form></section>
<script>
const words = { loud: 6, cheese: 9, tents: 3, muddy: 14, brilliant: 4, wet: 11, 'wasps': 2, home: 5, lovely: 10, trousers: 1, dancing: 7, 'again': 4 }, root = document.querySelector('.u-cloud'), box = root.querySelector('.all'), field = root.querySelector('input'), els = {};
const show = () => { const most = Math.max(...Object.values(words)); for (const [w, n] of Object.entries(words)) { els[w] ??= box.appendChild(Object.assign(document.createElement('span'), { textContent: w })); els[w].style.setProperty('--big', Math.sqrt(n / most) - .22); els[w].title = `${n} ${n > 1 ? 'people' : 'person'}`; els[w].classList.toggle('most', n === most); } const top = Object.keys(words).find(w => words[w] === most); root.querySelector('h3').textContent = `${most} people said “${top}”`; };
const add = w => { words[w] = (words[w] ?? 0) + 1; show(); }; root.querySelector('form').addEventListener('submit', event => { event.preventDefault(); const w = field.value.trim().toLowerCase().split(/\s+/)[0]; if (w) add(w); field.value = ''; }); const pool = ['muddy', 'muddy', 'cheese', 'wet', 'lovely', 'dancing', 'home', 'loud']; let i = 0; const timer = setInterval(() => { add(pool[i++ * 5 % pool.length]); if (i > 24) clearInterval(timer); }, 1800); show();
</script>
```

## Product finder
Three questions, and the wrong ones drop out.
> Build the "which plant won't I kill?" page for a plant shop.
- All six are there from the start. Each answer takes some away.
- The questions are about your house, not about plants.
- Change an answer and they come back.
- It always ends with something you could buy, and says why.
Avoid: an email address before the answer, a loading screen that says "finding your match", eight questions.
Done: they go home with the aspidistra.
Also: quiz, guided selling, recommendation, which one, chooser
Stage: half 640
```html
<style>
/*kit*/
.u-finder { --w: 31rem; } .u-finder h3 { min-height: 2.2em; font-size: 1.75rem; } .u-finder .six { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; margin: 6px 0 14px; padding: 12px 8px 0; background: #fffaf0; border: 2px solid #17191c; border-radius: 14px; } .u-finder .six figure { text-align: center; transition: opacity .25s, scale .25s; transform-origin: 50% 100%; } .u-finder .six .out { opacity: .22; scale: .7; } .u-finder .shelf { grid-column: 1 / -1; height: 9px; margin: 0 -8px; background: #b88a5b; border-top: 2px solid #17191c; border-radius: 0 0 12px 12px; } .u-finder .ask { display: grid; grid-template-columns: 9rem 1fr; align-items: center; gap: 6px 10px; margin-top: 8px; } .u-finder .ask b { line-height: 1.2; } .u-finder .ask div { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 5px; } .u-finder button { min-height: 44px; padding: 0 3px; font: 650 1rem/1.05 var(--u-font); letter-spacing: -.015em; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-finder button[aria-pressed="true"] { background: #f8b62b; } .u-finder button:focus-visible { outline: 3px solid #17191c; outline-offset: 2px; }
@media (max-width: 30rem) { .u-finder .ask { grid-template-columns: 1fr; } } @media (prefers-reduced-motion: reduce) { .u-finder .six figure { transition: none; } }
</style>
<section class="u-box u-finder"><h3 role="status"></h3><div class="six"></div><div class="asks"></div></section>
<script>
const pot = k => `<path fill="${k}" d="M16 60h28l-4 27H20z"/><path fill="${k}" d="M13 53h34v8H13z"/>`, stem = d => `<path fill="none" stroke="#17191c" stroke-width="8" d="${d}"/><path fill="none" stroke="#3f9a5c" stroke-width="4" d="${d}"/>`, leaf = (x, y, r, s = 1) => `<path fill="#16794a" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0Q-13-12 0-30 13-12 0 0z"/>`;
const plants = [['cactus', '#f2542d', '<rect x="22" y="12" width="16" height="44" rx="8" fill="#3f9a5c"/><path fill="#3f9a5c" d="M22 40h-6q-6 0-6-6v-7q0-4 3-4t3 4v5h6zM38 34h6q6 0 6-6v-7q0-4-3-4t-3 4v5h-6z"/>', [2], 1, 1, 'It’d like you to forget about it.'], ['spider plant', '#8ecbf5', stem('M30 54Q24 24 7 34M30 54Q28 16 16 14M30 54Q34 16 46 14M30 54Q38 24 54 34'), [1, 2], 1, 1, 'You can’t kill it. People have tried.'], ['aspidistra', '#f8b62b', leaf(28, 55, -34, 1.2) + leaf(32, 55, 34, 1.2) + leaf(30, 55, -10, 1.6) + leaf(30, 55, 12, 1.35), [0, 1], 1, 1, 'It lived through coal smoke. It’ll live through you.'], ['fern', '#7b1832', stem('M30 54Q22 26 5 36M30 54Q26 18 13 17M30 54V12M30 54Q34 18 47 17M30 54Q38 26 55 36') , [0, 1], 0, 1, 'It wants a drink every week.'], ['peace lily', '#fff', leaf(29, 55, -40, 1.2) + leaf(31, 55, 40, 1.2) + `<path fill="none" d="M30 54V26"/><path fill="#fff" d="M30 30Q16 20 32 4q12 14-2 26z"/><path stroke="#f8b62b" stroke-width="4" d="M30 25v-8"/>`, [0, 1], 0, 0, 'It lies down when it’s thirsty, so you’ll know.'], ['cheese plant', '#cfd4da', leaf(30, 55, -30, 1.55) + leaf(30, 55, 26, 1.7) + '<path fill="none" d="M18 30l5 3M20 24l4 3M44 26l-5 3M42 20l-4 3"/>', [1, 2], 1, 0, 'It’ll want the whole corner.']], asks = [['How light is it?', ['A cupboard', 'So-so', 'Very']], ['Will you water it?', ['Every week', 'I’ll forget']], ['Got a cat?', ['Yes', 'No']]], picks = [1, undefined, undefined], root = document.querySelector('.u-finder');
root.querySelector('.six').innerHTML = plants.map(([n, k, art]) => `<figure role="img" aria-label="${n}"><svg viewBox="0 0 60 88" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${art}${pot(k)}</svg></figure>`).join('') + '<i class="shelf"></i>'; root.querySelector('.asks').innerHTML = asks.map(([q, of], i) => `<div class="ask"><b>${q}</b><div role="group" aria-label="${q}">${of.map((t, j) => `<button type="button" data-q="${i}" data-a="${j}">${t}</button>`).join('')}</div></div>`).join('');
const show = () => { const fits = plants.map(([, , , light, forget, cat]) => (picks[0] === undefined || light.includes(picks[0])) && (picks[1] !== 1 || forget) && (picks[2] !== 0 || cat)), left = plants.filter((_, i) => fits[i]); [...root.querySelectorAll('figure')].forEach((f, i) => { f.classList.toggle('out', !fits[i]); f.ariaLabel = `${plants[i][0]}${fits[i] ? '' : ', not for you'}`; }); root.querySelectorAll('button').forEach(b => { b.ariaPressed = picks[b.dataset.q] === +b.dataset.a; }); const done = picks.every(p => p !== undefined); root.querySelector('h3').textContent = done || left.length === 1 ? `Get the ${left[0][0]}. ${left[0][6]}` : `${['', 'One', 'Two', 'Three', 'Four', 'Five', 'All six'][left.length]} would do. Tell us a bit more`; }; root.addEventListener('click', event => { const { q, a } = event.target.dataset; if (q) { picks[q] = picks[q] === +a ? undefined : +a; show(); } }); show();
</script>
```

## Draw your guess
Draw the rest of the line, then see what really happened.
> Build the chart in a wildlife trust's newsletter that people send to each other.
- The line stops in 2014, and the rest's up to you. Draw it with a finger.
- You can't see the answer until you've drawn all of it.
- Then the real line comes in over yours, and it says how far out you were.
- Arrow keys draw it too.
Avoid: showing the answer in a corner, a score out of 100, telling people off for being wrong.
Done: they thought it'd be worse.
Also: you draw it, interactive chart, prediction, guess, newspaper
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
.u-draw-guess { --w: 32rem; } .u-draw-guess h3 { min-height: 2.2em; } .u-draw-guess .paper { position: relative; margin: 12px 0 14px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 14px; cursor: crosshair; touch-action: none; } .u-draw-guess .paper:focus-visible { outline: 3px solid #17191c; outline-offset: 3px; } .u-draw-guess text { font: 700 17px var(--u-font); fill: #17191c; } .u-draw-guess .real { stroke-dasharray: 1; stroke-dashoffset: 1; } .u-draw-guess .open .real { stroke-dashoffset: 0; transition: stroke-dashoffset 1.6s cubic-bezier(.5, 0, .3, 1); } .u-draw-guess .after { opacity: 0; } .u-draw-guess .open .after { opacity: 1; transition: opacity .2s 1.4s; }
@media (prefers-reduced-motion: reduce) { .u-draw-guess .open :is(.real, .after) { transition: none; } }
</style>
<section class="u-box u-draw-guess"><h3 role="status"></h3><div class="paper" tabindex="0" role="slider" aria-label="Your guess" aria-valuemin="0" aria-valuemax="80"><svg viewBox="0 0 400 284" aria-hidden="true"></svg></div><button type="button" class="u-btn main"></button></section>
<script>
/*drag-js*/
const known = [61, 58, 60, 55, 49, 50, 44], real = [38, 35, 36, 29, 24, 22, 18, 21, 27, 33, 40, 46], start = 2008, from = known.length, all = from + real.length, root = document.querySelector('.u-draw-guess'), paper = root.querySelector('.paper'), svg = root.querySelector('svg'), button = root.querySelector('button'), X = i => 28 + i * 344 / (all - 1), Y = v => 240 - v * 2.7, line = (list, i0) => list.map((v, i) => `${i ? 'L' : 'M'}${X(i + i0).toFixed(1)} ${Y(v).toFixed(1)}`).join(''); let guess = [40, 38, 33, 31, 30], open = false;
const show = () => { const n = guess.length, done = n === real.length, [x, y] = [X(from + n - 1), Y(guess[n - 1] ?? known.at(-1))]; svg.innerHTML = `<path fill="#f7b3ca" d="M${X(from - 1)} 14H386V246H${X(from - 1)}z"/><path stroke="#17191c" stroke-width="2" d="M14 246H386"/><path fill="none" stroke="#17191c" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" d="${line(known, 0)}"/><path fill="none" stroke="#ab1c55" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 11" d="${line([known.at(-1), ...guess], from - 1)}"/><path class="real" pathLength="1" fill="none" stroke="#17191c" stroke-width="6" stroke-linejoin="round" d="${line([known.at(-1), ...real], from - 1)}"/><text x="24" y="${Y(61) - 12}">61 hedgehogs</text><text x="14" y="270">2008</text><text x="${X(from - 1)}" y="270" text-anchor="middle">2014</text><text x="386" y="270" text-anchor="end">2026</text><text class="after" x="384" y="${Y(46) - 14}" text-anchor="end">46</text>${done ? '' : `<g transform="translate(${x} ${y})"><path fill="#f8b62b" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" d="M0 0l5-15 26-26 10 10-26 26z"/><path stroke="#17191c" stroke-width="2.5" d="M5-15l10 10"/><path d="M0 0l2-6 4 4z"/></g>`}`; paper.classList.toggle('open', open); paper.ariaValueNow = guess[n - 1] ?? known.at(-1); paper.ariaValueText = `${paper.ariaValueNow} hedgehogs in ${start + from + n - 1}`; button.disabled = !done; button.textContent = open ? 'Rub it out' : done ? 'What really happened?' : `Draw up to 2026 first`; const out = done ? guess.at(-1) - 46 : 0; root.querySelector('h3').textContent = !open ? 'How many hedgehogs are there in Dent now?' : Math.abs(out) < 5 ? 'You knew. In 2021 everybody cut a hole in their fence' : `${out < 0 ? 'More' : 'Fewer'} than you thought. In 2021 everybody cut a hole in their fence`; };
const put = (i, v) => { if (open || i < 0) return; const last = guess.length ? guess.at(-1) : known.at(-1), n = guess.length; i = Math.min(real.length - 1, i); for (let k = n; k < i; k++) guess[k] = last + (v - last) * (k - n + 1) / (i - n + 1); guess[i] = Math.max(0, Math.min(80, v)); show(); }, at = event => { const b = svg.getBoundingClientRect(), k = 400 / b.width; put(Math.round(((event.clientX - b.left) * k - 28) / 344 * (all - 1)) - from, (240 - (event.clientY - b.top) * k) / 2.7); }; drag(paper, at, down => { at(down); }); paper.addEventListener('keydown', event => { const n = guess.length - 1, v = guess[n] ?? known.at(-1); if (event.key === 'ArrowRight') put(n + 1, v); else if (event.key === 'ArrowLeft') { if (!open && n >= 0) guess.pop(); show(); } else if (event.key === 'ArrowUp') put(Math.max(0, n), v + 2); else if (event.key === 'ArrowDown') put(Math.max(0, n), v - 2); else return; event.preventDefault(); }); button.addEventListener('click', () => { if (open) { open = false; guess = []; } else open = true; show(); }); show();
</script>
```

## How sure are you
A guess, and how wide you want to make it.
> Build the "how many sweets in the jar?" stall for a school fair's website.
- Two sliders: your number, and how sure you are of it.
- Less sure makes it wider. You see that on the line, as from and to.
- Opening the jar shows where the real number is.
- A wide right answer isn't as good as a narrow one, and it says so.
Avoid: "confidence interval", an exact number or nothing, a percentage.
Done: they learn that "about 300" was a better answer than 312.
Also: confidence, estimate, range, uncertainty, guess
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-sweets { --w: 30rem; } .u-sweets .two { display: grid; grid-template-columns: 148px 1fr; gap: 20px; align-items: center; } .u-sweets h3 { font-size: 2rem; line-height: 1; } .u-sweets .line { position: relative; height: 46px; margin: 16px 0 12px; background: #fff; border: 2px solid #17191c; border-radius: 10px; } .u-sweets .line i { position: absolute; inset: 0 auto 0 var(--from); width: var(--wide); background: #f8b62b; border-inline: 2px solid #17191c; } .u-sweets .line b { position: absolute; top: -9px; bottom: -9px; left: var(--real); width: 4px; margin-left: -2px; background: #17191c; } .u-sweets label { display: grid; grid-template-columns: 7rem 1fr; align-items: center; font-weight: 650; } .u-sweets .u-btn { margin-top: 10px; }
@media (max-width: 30rem) { .u-sweets .two { grid-template-columns: 108px 1fr; gap: 12px; } .u-sweets h3 { font-size: 1.625rem; } }
</style>
<section class="u-box u-sweets"><div class="two"><svg viewBox="0 0 148 170" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round"></svg><h3 role="status"></h3></div><div class="line"><i></i><b hidden></b></div><label>Your guess<span class="u-range"><input type="range" min="100" max="600" step="10" value="340"></span></label><label>How sure?<span class="u-range"><input type="range" min="0" max="100" value="45"></span></label><button type="button" class="u-btn main"></button></section>
<script>
const real = 317, root = document.querySelector('.u-sweets'), [guess, sure] = root.querySelectorAll('input'), mark = root.querySelector('.line b'), button = root.querySelector('button'), kinds = ['#f2542d', '#f8b62b', '#2f55e0', '#c8dc4b', '#f78fb3', '#fff']; let open = false;
const sweets = Array.from({ length: 63 }, (_, i) => { const row = Math.floor(i / 7), col = i % 7; return `<circle cx="${27 + col * 15.5 + row % 2 * 5 - 1}" cy="${154 - row * 13.5}" r="8.5" stroke-width="2.2" fill="${kinds[(i * 5 + row * 2) % 6]}"/>`; }).join(''); root.querySelector('svg').innerHTML = `<path fill="#fff" d="M28 24h92l12 16v116q0 11-11 11H27q-11 0-11-11V40z"/>${sweets}<path fill="none" d="M28 24h92l12 16v116q0 11-11 11H27q-11 0-11-11V40z"/><path fill="#7b1832" d="M24 4h100v21H24z"/>`;
const show = () => { const half = Math.round((8 + (100 - sure.value) * 1.72) / 10) * 10, a = Math.max(0, guess.value - half), b = +guess.value + half, at = v => `${Math.min(100, v / 700 * 100)}%`; for (const [r, lo, hi] of [[guess, 100, 600], [sure, 0, 100]]) r.parentNode.style.setProperty('--at', (r.value - lo) / (hi - lo)); sure.ariaValueText = half < 30 ? 'Very' : half < 90 ? 'Quite' : 'Not very'; const line = root.querySelector('.line'); line.style.setProperty('--from', at(a)); line.style.setProperty('--wide', at(b - a)); line.style.setProperty('--real', at(real)); const inside = real >= a && real <= b; root.querySelector('h3').textContent = !open ? `Between ${a} and ${b} sweets` : !inside ? `It’s ${real}. ${half < 60 ? 'You were very sure, too' : 'Not even close'}` : half < 60 ? `It’s ${real}. Take the jar home` : `It’s ${real}. You’re right, but so’s everybody`; mark.hidden = !open; button.textContent = open ? 'Shut it again' : 'Open the jar'; }; for (const r of [guess, sure]) r.addEventListener('input', () => { open = false; show(); }); button.addEventListener('click', () => { open = !open; show(); }); show();
</script>
```

## How you compare
You, among a hundred other people.
> Build the tea page of a tea company that likes a survey.
- A hundred dots, one for each person, stacked up by how many cups they have.
- Press a stack and you're in it. Everybody below you changes colour.
- The heading says it with people, not with percentages.
- It doesn't tell you to drink less.
Avoid: a bell curve, "top 12%", a badge.
Done: they send it to their mum.
Also: distribution, percentile, dot plot, benchmark, survey result
Stage: half 600
```html
<style>
/*kit*/
.u-cups { --w: 31rem; } .u-cups h3 { min-height: 2.2em; font-size: 1.875rem; } .u-cups .stacks { display: grid; grid-template-columns: repeat(11, 1fr); align-items: end; height: 316px; border-bottom: 2px solid; } .u-cups button { display: flex; flex-direction: column-reverse; align-items: center; gap: 1px; height: 100%; padding: 0 0 5px; background: none; border: 0; border-radius: 6px; cursor: pointer; } .u-cups button i { flex: none; width: 14px; height: 14px; background: #fff; border: 2px solid #17191c; border-radius: 50%; } .u-cups button.under i { background: #f7b3ca; } .u-cups button.under i, .u-cups button.you i { border-color: #17191c; } .u-cups button.you i { background: #ab1c55; } .u-cups button:hover { background: #ffffff80; } .u-cups button:focus-visible { outline: 3px solid #17191c; outline-offset: -1px; } .u-cups .nums { display: grid; grid-template-columns: repeat(11, 1fr); padding-top: 6px; text-align: center; font-weight: 700; } .u-cups .nums .you { color: var(--u-accent); font-weight: 850; } .u-cups p { margin-top: 8px; }
</style>
<section class="u-box u-cups"><h3 role="status"></h3><div class="stacks" role="group" aria-label="Cups of tea a day"></div><div class="nums" aria-hidden="true"></div><p>Cups of tea a day. One dot’s one person.</p></section>
<script>
const cups = [9, 11, 17, 19, 16, 11, 8, 4, 3, 1, 1], root = document.querySelector('.u-cups'), box = root.querySelector('.stacks'), nums = root.querySelector('.nums'); let you = 5;
box.innerHTML = cups.map((n, i) => `<button type="button" data-i="${i}" aria-label="${i} cups, ${n} people">${'<i></i>'.repeat(n)}</button>`).join(''); nums.innerHTML = cups.map((_, i) => `<span>${i}</span>`).join('');
const show = () => { const under = cups.slice(0, you).reduce((a, b) => a + b, 0), over = 100 - under - cups[you]; [...box.children].forEach((b, i) => { b.ariaPressed = i === you; b.classList.toggle('you', i === you); b.classList.toggle('under', i < you); nums.children[i].classList.toggle('you', i === you); }); root.querySelector('h3').textContent = !you ? 'None? You and eight other people' : under >= 50 ? `You drink more tea than ${under} people in 100` : `${over} people in 100 drink more tea than you`; }; box.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { you = +b.dataset.i; show(); } }); show();
</script>
```
