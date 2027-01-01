---
title: Game screens
order: 46
group: Games
intro: Everything a game needs round the edges of the game. Each one can be read in a hurry, with somebody shouting.
ink: cobalt
cover: character-select 660
---

## Radar
What's near, and which way.
> Build the little map for a game about a fox who delivers parcels.
- You're in the middle, and up is always the way you're facing.
- Parcels, dogs and friends are different shapes, not just colours.
- Anything too far away sits on the rim, pointing the way.
- The nearest thing that matters is also said in words.
Avoid: a green sweep that hides things, a north you have to work out, dots with no key.
Done: nobody runs into the same dog twice.
Also: minimap, sonar, proximity, blips
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-radar { text-align: center; } .u-radar svg { max-width: 270px; margin: 0 auto 12px; cursor: ew-resize; touch-action: pan-y; } .u-radar .sweep { transform-origin: 150px 150px; animation: u-radar 5s linear infinite; } @keyframes u-radar { to { transform: rotate(360deg); } } @media (prefers-reduced-motion: reduce) { .u-radar .sweep { animation: none; } } .u-radar h3 { min-height: 2.2em; } .u-radar nav { display: flex; justify-content: center; gap: 8px; margin-top: 12px; }
</style>
<section class="u-box u-radar"><svg viewBox="0 0 300 300" aria-hidden="true"></svg><h3 role="status"></h3><nav><button type="button" class="u-btn">Turn left</button><button type="button" class="u-btn">Turn right</button></nav></section>
<script>
/*drag-js*/
const things = [['parcel', 60, -48], ['dog', -70, -40], ['dog', 30, 96], ['friend', -150, 120], ['parcel', 210, 130]], shapes = { parcel: '<path fill="#f8b62b" d="M-11-11h22v22h-22zM-11-3h22M0-11v22"/>', dog: '<path fill="#f2542d" d="M0-14 14 11h-28z"/>', friend: '<circle r="12" fill="#8ecbf5"/>' }, root = document.querySelector('.u-radar'), svg = root.querySelector('svg'); let facing = 0;
svg.innerHTML = '<circle cx="150" cy="150" r="146" fill="#122466" stroke="#17191c" stroke-width="7"/><path class="sweep" fill="#2f55e0" d="M150 150V8a142 142 0 0 1 100 42z"/><g fill="none" stroke="#8ecbf5" stroke-opacity=".5" stroke-width="2"><circle cx="150" cy="150" r="96"/><circle cx="150" cy="150" r="48"/></g><g class="all" stroke="#17191c" stroke-width="3" stroke-linejoin="round"></g><path fill="#fff" stroke="#17191c" stroke-width="4" stroke-linejoin="round" d="m150 130 15 34-15-9-15 9z"/>';
const show = () => { const seen = things.map(([kind, x, y]) => { const a = -facing * Math.PI / 180, rx = x * Math.cos(a) - y * Math.sin(a), ry = x * Math.sin(a) + y * Math.cos(a), far = Math.hypot(rx, ry), k = Math.min(1, 126 / far); return { kind, far, x: rx * k, y: ry * k, turn: Math.atan2(rx, -ry) * 180 / Math.PI, edge: k < 1 }; }); svg.querySelector('.all').innerHTML = seen.map(s => `<g transform="translate(${150 + s.x} ${150 + s.y}) scale(${s.edge ? .75 : 1})">${shapes[s.kind]}</g>`).join(''); const p = seen.filter(s => s.kind === 'parcel').sort((a, b) => a.far - b.far)[0], t = Math.round(p.turn), side = t < 0 ? 'left' : 'right', way = Math.abs(t) < 12 ? 'straight ahead' : Math.abs(t) < 50 ? `ahead, to the ${side}` : Math.abs(t) < 130 ? `on your ${side}` : 'behind you'; root.querySelector('h3').textContent = `Parcel ${way}, ${Math.round(p.far / 2)} metres`; };
let was; drag(svg, (event, down) => { facing = was - (event.clientX - down.clientX) * .6; show(); }, () => { was = facing; }); [...root.querySelectorAll('button')].forEach((b, i) => b.addEventListener('click', () => { facing += i ? 20 : -20; show(); })); show();
</script>
```

## Ability bar
What you can do now, and what you can do in a second.
> Build the action bar for a game where you play somebody's dog.
- Each one shows its key, and drains and refills like a clock when it's used.
- The last few seconds are counted, because that's when you look.
- If there isn't enough puff it says so, and the button doesn't pretend.
- Number keys work, and so do thumbs.
Avoid: greying things out with no reason, icons nobody can name, twelve slots.
Done: people stop looking down at it.
Also: hotbar, cooldown, action bar, skills, spell bar
Stage: half 360
```html
<style>
/*kit*/
.u-able { --w: 27rem; } .u-able .puff { height: 18px; margin: 12px 0; background: #fff; border: 3px solid #17191c; border-radius: 6px; overflow: hidden; } .u-able .puff i { display: block; height: 100%; width: calc(var(--puff) * 1%); background: #f8b62b; } .u-able .bar { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; } .u-able button { position: relative; display: grid; justify-items: center; gap: 2px; min-width: 0; padding: 16px 0 6px; font: 700 1rem/1.1 var(--u-font); color: #17191c; background: #fff; border: 3px solid #17191c; border-radius: 12px; overflow: hidden; cursor: pointer; } .u-able button svg { width: 38px; height: 38px; } .u-able button .wait { position: absolute; inset: 0; width: 100%; height: 100%; } .u-able button b { position: absolute; inset: 0; display: grid; place-items: center; font-size: 2rem; font-weight: 850; color: #fff; } .u-able button kbd { position: absolute; left: 6px; top: 4px; font: inherit; } .u-able .poor { background: #cfd4da; }
</style>
<section class="u-box u-able"><h3 role="status">Pick something, dog</h3><div class="puff" role="meter" aria-label="Puff" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="bar"></div></section>
<script>
const acts = [['Dash', 2, 20, '<path d="M4 14h14M2 22h12M8 30h10"/><path fill="#2f55e0" d="M22 34l6-22h12l-4 12h8L30 40z"/>'], ['Bark', 3, 10, '<path fill="#f2542d" d="M6 14h12l12-8v32l-12-8H6z"/><path d="M36 14q6 8 0 16M41 9q9 13 0 26"/>'], ['Hide', 6, 15, '<path fill="#16794a" d="M4 36q-2-14 10-16 2-14 14-10 14-2 12 14 6 8 0 14H6z"/><path d="M18 28h.1M28 28h.1"/>'], ['Dig', 5, 30, '<path fill="#a5683e" d="M2 38q6-18 20-18t20 18z"/><path d="M12 14l-6-6M22 12V4M32 14l6-6"/>'], ['Sulk', 9, 0, '<path fill="#fffaf0" d="M22 4a18 18 0 1 1 0 36 18 18 0 0 1 0-36z"/><path d="M15 18h.1M29 18h.1M14 32q8-8 16 0"/>']], root = document.querySelector('.u-able'), bar = root.querySelector('.bar'), say = root.querySelector('h3'), meter = root.querySelector('.puff'), ready = acts.map(() => 0); let puff = 80, last = performance.now(), on = false;
bar.innerHTML = acts.map(([name, , , art], i) => `<button type="button"><svg viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${art}</svg>${name}<kbd aria-hidden="true">${i + 1}</kbd><svg class="wait" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg><b aria-hidden="true"></b></button>`).join(''); const all = [...bar.children];
const paint = now => { puff = Math.min(100, puff + (now - last) / 90); last = now; meter.style.setProperty('--puff', puff); meter.ariaValueNow = Math.round(puff); let busy = puff < 100; all.forEach((b, i) => { const left = Math.max(0, ready[i] - now) / 1000, part = left / acts[i][1], a = (1 - part) * 2 * Math.PI; if (left) busy = true; b.classList.toggle('poor', puff < acts[i][2]); b.querySelector('.wait').innerHTML = left ? `<path fill="#17191cb8" d="${part > .999 ? 'M-50-50h200v200H-50z' : `M50 50L${50 + 90 * Math.sin(a)} ${50 - 90 * Math.cos(a)}A90 90 0 ${part > .5 ? 1 : 0} 1 50 -40z`}"/>` : ''; b.querySelector('b').textContent = left ? Math.ceil(left) : ''; }); on = busy; if (busy) requestAnimationFrame(paint); };
const use = i => { const [name, wait, cost] = acts[i], now = performance.now(); if (ready[i] > now) { say.textContent = `${name} needs ${Math.ceil((ready[i] - now) / 1000)} more`; return; } if (puff < cost) { say.textContent = `Too puffed to ${name.toLowerCase()}`; return; } puff -= cost; ready[i] = now + wait * 1000; say.textContent = ['Zoom', 'Woof', 'You’re a bush', 'There’s nothing there', 'Nobody noticed'][i]; if (!on) { last = now; requestAnimationFrame(paint); } };
bar.addEventListener('click', event => { const i = all.indexOf(event.target.closest('button')); if (i >= 0) use(i); }); document.addEventListener('keydown', event => { if (/^[1-5]$/.test(event.key) && !event.target.closest('input, textarea') && !event.metaKey) use(event.key - 1); }); ready[3] = last + 4200; requestAnimationFrame(paint);
</script>
```

## Skill tree
Choose what you're good at next.
> Build the upgrades screen for a game about a postman on a bicycle.
- You can see what a thing leads to before you buy it.
- One press learns it. Pressing again gives the point back.
- What it does is a sentence about the game, not a percentage.
- Locked ones say what they're waiting for.
Avoid: forty tiny circles, a "+3%", choices you can't undo.
Done: everyone gets the dog first.
Also: talent tree, upgrades, unlocks, tech tree, perks
Stage: half 600
```html
<style>
/*kit*/
.u-skill-tree { --w: 28rem; } .u-skill-tree header { min-height: 5.6rem; } .u-skill-tree header p { margin-top: 4px; } .u-skill-tree .map { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px 12px; } .u-skill-tree .map svg { position: absolute; inset: 0; height: 100%; } .u-skill-tree button { grid-area: var(--r) / var(--c); position: relative; min-width: 0; min-height: 64px; padding: 6px; font: 750 1rem/1.1 var(--u-font); color: #17191c; background: #fff; border: 3px solid #17191c; border-radius: 12px; box-shadow: 0 5px 0 #17191c; cursor: pointer; } .u-skill-tree .got { background: #f8b62b; box-shadow: none; translate: 0 5px; } .u-skill-tree .got::after { content: ""; position: absolute; right: 6px; top: 6px; width: 7px; height: 12px; border: solid #17191c; border-width: 0 3px 3px 0; rotate: 40deg; } .u-skill-tree .no { color: #54595f; background: #dbe2f7; border-style: dashed; border-color: #54595f; box-shadow: none; }
</style>
<section class="u-box u-skill-tree"><header role="status"><h3></h3><p></p></header><div class="map"></div></section>
<script>
const skills = { pedal: ['Pedalling', 1, 2, [], 'You had this already.'], legs: ['Big legs', 2, 1, ['pedal'], 'Hills stop being a problem.'], bell: ['Bell', 2, 2, ['pedal'], 'People get out of the way.'], treats: ['Dog treats', 2, 3, ['pedal'], 'Dogs stop chasing you.'], hands: ['No hands', 3, 1, ['legs'], 'Post letters without stopping.'], horn: ['Air horn', 3, 2, ['bell'], 'Everyone gets out of the way.'], dog: ['A dog', 3, 3, ['treats'], 'It carries the small parcels.'], legend: ['Legend', 4, 2, ['hands', 'horn', 'dog'], 'Children wave. Needs any two of the three above.'] }, root = document.querySelector('.u-skill-tree'), map = root.querySelector('.map'), got = new Set(['pedal', 'treats']); let points = 3, on = 'dog';
map.innerHTML = `<svg aria-hidden="true"></svg>${Object.entries(skills).map(([id, [name, r, c]]) => `<button type="button" data-id="${id}" style="--r: ${r}; --c: ${c}">${name}</button>`).join('')}`; const svg = map.querySelector('svg'), box = id => map.querySelector(`[data-id="${id}"]`), open = id => id === 'legend' ? skills.legend[3].filter(n => got.has(n)).length > 1 : skills[id][3].every(n => got.has(n)), held = id => Object.keys(skills).some(k => got.has(k) && skills[k][3].includes(id) && (k !== 'legend' || skills.legend[3].filter(n => got.has(n)).length < 3));
const show = () => { for (const id in skills) { const b = box(id), can = open(id); b.className = got.has(id) ? 'got' : can ? '' : 'no'; b.ariaPressed = got.has(id); b.ariaDisabled = !got.has(id) && !can; } root.querySelector('h3').textContent = points ? `${points} ${points === 1 ? 'point' : 'points'} to spend` : 'All spent'; const [name, , , needs, does] = skills[on]; root.querySelector('p').textContent = `${name}: ${does[0].toLowerCase()}${does.slice(1)}${!open(on) && on !== 'legend' ? ` Learn ${skills[needs[0]][0].toLowerCase()} first.` : ''}`; svg.setAttribute('viewBox', `0 0 ${map.clientWidth} ${map.clientHeight}`); svg.innerHTML = Object.entries(skills).flatMap(([id, [, , , needs]]) => needs.map(n => { const a = box(n), b = box(id), x1 = a.offsetLeft + a.offsetWidth / 2, x2 = b.offsetLeft + b.offsetWidth / 2, y1 = a.offsetTop + a.offsetHeight - 6, y2 = b.offsetTop + 6, m = y2 - 20; return `<path fill="none" stroke="${got.has(n) ? '#17191c' : '#8590b8'}" stroke-width="${got.has(n) ? 4 : 3}" d="M${x1} ${y1}V${m}H${x2}V${y2}"/>`; })).join(''); };
map.addEventListener('click', event => { const { id } = event.target.dataset; if (!id) return; on = id; if (got.has(id)) { if (id !== 'pedal' && !held(id)) { got.delete(id); points++; } } else if (open(id) && points) { got.add(id); points--; } show(); }); for (const type of ['pointerover', 'focusin']) map.addEventListener(type, event => { if (event.target.dataset.id) { on = event.target.dataset.id; show(); } }); new ResizeObserver(show).observe(map);
</script>
```

## Quest log
What you said you'd do, and what's next.
> Build the job list for a game set in a village with a missing goose.
- The one you're following is pinned, with only its next step.
- Finished steps stay, crossed out, so you remember why.
- Who asked is there, because you'll need to go back to them.
- Side jobs say they can wait.
Avoid: "Main Quest", an exclamation mark, a hundred jobs at once.
Done: someone comes back after a month and knows what to do.
Also: missions, objectives, tasks, journal, tracker
Stage: half 580
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-quests { --w: 27rem; } .u-quests .now { padding: 14px 16px 16px; color: #17191c; background: #f8b62b; border: 3px solid #17191c; border-radius: 10px; } .u-quests .now p { font-weight: 650; } .u-quests details { border-bottom: 1px solid var(--u-line); } .u-quests summary { display: flex; justify-content: space-between; gap: 12px; padding: 12px 0; font-weight: 800; font-size: 1.125rem; cursor: pointer; list-style: none; } .u-quests summary::-webkit-details-marker { display: none; } .u-quests summary span { flex: none; font-weight: 500; font-size: 1rem; } .u-quests label { display: flex; align-items: center; gap: 12px; min-height: 44px; } .u-quests label:has(:checked) { color: var(--u-muted); text-decoration: line-through; } .u-quests details .u-btn { margin: 6px 0 14px; }
</style>
<section class="u-box u-quests"><div class="now" role="status"><p></p><h3></h3></div><div class="all"></div></section>
<script>
const jobs = [['Find the goose', 'For Mrs Pell', ['Ask at the pub', 'Follow the feathers', 'Look in the vicar’s shed', 'Bring it home. It won’t want to']], ['The vicar’s shed', 'For the vicar', ['Get the key back off Tom', 'Don’t look under the sheet']], ['Seven left wellies', 'For nobody. It can wait', ['Collect them', 'Work out why']]], done = [new Set([0, 1]), new Set(), new Set()], root = document.querySelector('.u-quests'), all = root.querySelector('.all'); let on = 0;
all.innerHTML = jobs.map(([name, who, steps], j) => `<details name="u-quests" ${j ? '' : 'open'}><summary>${name}<span></span></summary><p>${who}</p>${steps.map((s, i) => `<label><input type="checkbox" class="u-tick" data-j="${j}" data-i="${i}">${s}</label>`).join('')}<button type="button" class="u-btn" data-j="${j}">Follow this one</button></details>`).join('');
const show = () => { const next = jobs[on][2].findIndex((_, i) => !done[on].has(i)); root.querySelector('.now p').textContent = jobs[on][0]; root.querySelector('.now h3').textContent = next < 0 ? 'Done. Go and say so' : jobs[on][2][next]; [...all.children].forEach((d, j) => { d.querySelector('summary span').textContent = `${done[j].size} of ${jobs[j][2].length}`; d.querySelector('button').hidden = j === on; for (const box of d.querySelectorAll('input')) box.checked = done[j].has(+box.dataset.i); }); };
all.addEventListener('change', event => { const { j, i } = event.target.dataset; if (!done[j].delete(+i)) done[j].add(+i); show(); }); all.addEventListener('click', event => { if (event.target.matches('button')) { on = +event.target.dataset.j; show(); } }); show();
</script>
```

## Character select
Pick who you're going to be.
> Build the driver screen for a racing game held in a supermarket.
- The one you've picked is huge. The others are small but all there.
- What they're good at is shown and said, with one thing they're bad at.
- The arrow keys change them, and so does pressing.
- Somebody else's pick is marked with their name, so you don't both be the goose.
Avoid: a grid of question marks, stats out of a hundred, a story to read.
Done: everybody wants the goose.
Also: choose your player, fighter select, avatar select, roster
Stage: wide 520
```html
<style>
/*kit*/
/*btn*/
.u-cast { --w: 52rem; display: grid; grid-template-columns: 1.1fr 1fr; gap: 16px 28px; } .u-cast .big { grid-row: span 2; background: var(--k); border: 4px solid #17191c; border-radius: 16px; overflow: hidden; } .u-cast h3 { font-size: 2.75rem; } .u-cast .info > p { min-height: 2.8em; margin: 6px 0 10px; } .u-cast dl { display: grid; grid-template-columns: 6.4rem 1fr; gap: 8px; align-items: center; font-weight: 650; } .u-cast dd { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; height: 18px; } .u-cast dd i { background: #fff; border: 2px solid #17191c; border-radius: 4px; } .u-cast dd .on { background: var(--u-accent); } .u-cast .row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; align-self: end; } .u-cast .row label { position: relative; cursor: pointer; } .u-cast .row input { position: absolute; opacity: 0; } .u-cast .row svg { background: var(--k); border: 3px solid #17191c; border-radius: 10px; } .u-cast .row :checked + svg { outline: 4px solid var(--u-accent); outline-offset: 2px; } .u-cast .row :focus-visible + svg { outline: 4px solid #17191c; outline-offset: 2px; } .u-cast .row b { position: absolute; left: 4px; bottom: 4px; padding: 0 5px; font-size: .9375rem; color: #fff; background: #17191c; border-radius: 5px; }
@media (max-width: 40rem) { .u-cast { grid-template-columns: 1fr; } .u-cast .big { grid-row: auto; } .u-cast .big svg { height: 210px; } .u-cast h3 { font-size: 2rem; } }
</style>
<section class="u-box u-cast"><div class="big"></div><div class="info" role="status"></div><div class="row" role="radiogroup" aria-label="Who will you be?"></div></section>
<script>
const eyes = '<path stroke-width="8" d="M84 92h.1M116 92h.1"/>', who = [['Nan', '#f78fb3', 'She’s got a scooter and she isn’t sorry. Won’t go round corners slowly.', [4, 1, 5], `<path fill="#2f55e0" d="M40 200q4-54 60-54t60 54z"/><circle cx="100" cy="94" r="40" fill="#e3ad82"/><path fill="#fff" d="M58 96q-14-54 42-56t42 56q-10-26-30-28-30 12-54 28z"/><circle cx="100" cy="38" r="17" fill="#fff"/><g fill="#8ecbf5"><circle cx="83" cy="93" r="13"/><circle cx="117" cy="93" r="13"/></g><path d="M96 93h8"/>${eyes}<path fill="none" d="M88 118q12 8 24 0"/>`], ['Goose', '#c8dc4b', 'Goes where it likes. Can’t be told about lanes.', [3, 5, 4], '<path fill="#fff" d="M34 200q-6-56 44-52-10-34-8-70 2-40 34-40t34 34q0 22-14 34 0 24 8 40 34 14 30 54z"/><path fill="#f8b62b" d="M134 62l42 12-40 16z"/><path stroke-width="8" d="M110 66h.1"/><path fill="none" d="M96 58l22 4M76 178q22 14 52-2"/>'], ['Trolley', '#8ecbf5', 'One wheel does its own thing. Very hard to stop.', [5, 2, 2], '<path fill="#fff" d="M34 66h132l-16 74H52z"/><path fill="none" d="M10 46h18l26 118h104M66 66l6 74M100 66v74M134 66l-6 74M40 92h120M46 116h108"/><circle cx="70" cy="180" r="13" fill="#f2542d"/><circle cx="144" cy="180" r="13" fill="#17191c"/><path stroke-width="9" d="M82 92h.1M118 92h.1"/>'], ['Mr Dunn', '#f8b62b', 'The manager. Knows every aisle. Very slow, very fair.', [1, 5, 3], `<path fill="#16794a" d="M36 200q4-54 64-54t64 54z"/><path fill="#fff" d="m82 148 18 24 18-24z"/><path fill="#f2542d" d="m94 160 6 8 6-8 4 40H90z"/><rect x="62" y="48" width="76" height="90" rx="34" fill="#a4551f"/><path fill="#17191c" d="M62 78q-4-38 38-38t38 38q-8-16-22-18-26 8-54 18z"/>${eyes}<path fill="#17191c" d="M78 112q22-14 44 0-8 8-22 4-14 4-22-4z"/>`]], root = document.querySelector('.u-cast'), row = root.querySelector('.row'); let on = 1;
const draw = i => `<svg viewBox="0 0 200 200" aria-hidden="true" stroke="#17191c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${who[i][4]}</svg>`; row.innerHTML = who.map(([name, k], i) => `<label style="--k: ${k}"><input type="radio" name="u-cast" aria-label="${name}${i ? '' : ', taken by Jo'}">${draw(i)}${i ? '' : '<b>Jo</b>'}</label>`).join(''); const radios = [...row.querySelectorAll('input')];
const show = () => { const [name, k, text, stats] = who[on]; radios[on].checked = true; root.querySelector('.big').style.setProperty('--k', k); root.querySelector('.big').innerHTML = draw(on); root.querySelector('.info').innerHTML = `<h3>${name}</h3><p>${text}</p><dl>${['Fast', 'Turns', 'Bumps'].map((s, i) => `<dt>${s}</dt><dd role="img" aria-label="${stats[i]} out of 5">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= stats[i] ? 'on' : ''}"></i>`).join('')}</dd>`).join('')}</dl>`; }; row.addEventListener('change', event => { on = radios.indexOf(event.target); show(); }); show();
</script>
```

## Crafting
Put two things together and see.
> Build the making bench for a game about being stuck on an island.
- You press two things and it tells you what you'd get before you make it.
- Daft combinations get a proper answer, not "Invalid recipe".
- What you make goes in your bag and can be used again.
- It says how many there are left to find.
Avoid: a recipe book to read first, a three by three grid, waiting for a bar.
Done: they try wet bread anyway.
Also: crafting recipes, combine, workbench, alchemy, forge
Stage: half 540
```html
<style>
/*kit*/
/*btn*/
.u-make { --w: 25rem; } .u-make .bench { display: grid; grid-template-columns: 1fr auto 1fr auto 1.2fr; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 1.75rem; font-weight: 850; } .u-make .bench > button, .u-make .bench > div { aspect-ratio: 1; min-width: 0; padding: 8%; background: #fff; border: 3px dashed #17191c; border-radius: 12px; } .u-make .bench > .full { border-style: solid; cursor: pointer; } .u-make .bench > div { background: #f8b62b; border-style: solid; } .u-make .bench svg, .u-make .bag svg { height: 100%; } .u-make h3 { min-height: 2.2em; } .u-make .bag { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin: 12px 0; } .u-make .bag button { aspect-ratio: 1; min-width: 0; padding: 5px; background: #fff; border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-make footer { display: flex; align-items: center; gap: 14px; }
</style>
<section class="u-box u-make"><div class="bench"></div><h3 role="status"></h3><div class="bag" role="group" aria-label="Your bag"></div><footer><button type="button" class="u-btn main">Make it</button><p></p></footer></section>
<script>
const art = { bread: '<path fill="#e0a458" d="M10 24q0-14 22-14t22 14q0 6-4 8v20H14V32q-4-2-4-8z"/>', fire: '<path fill="#f2542d" d="M32 6q18 18 16 32t-16 16-16-14q0-8 8-14 2 6 6 4 2-10 2-24z"/>', water: '<path fill="#2f55e0" d="M32 6q18 24 18 34a18 18 0 0 1-36 0q0-10 18-34z"/>', stick: '<path stroke-width="9" d="M14 54 48 12M34 28l14 4"/><path stroke="#a5683e" stroke-width="4" d="M14 54 48 12M34 28l14 4"/>', string: '<circle cx="30" cy="32" r="20" fill="#fffaf0"/><path fill="none" d="M14 24q16 12 32 2M12 36q18 8 36-2M20 16q0 20 10 36M46 46q14 0 12 12"/>', fish: '<path fill="#8ecbf5" d="M6 32q18-22 38 0l14-12v24L44 32Q24 54 6 32z"/><path d="M18 30h.1"/>', toast: '<path fill="#a5683e" d="M10 24q0-14 22-14t22 14q0 6-4 8v20H14V32q-4-2-4-8z"/><path fill="none" d="M24 24v18M32 24v18M40 24v18"/>', rod: '<path stroke-width="5" d="M10 56 40 8"/><path fill="none" d="M40 8q14 4 12 30a6 6 0 1 1-8 4"/>', torch: '<path stroke-width="10" d="M32 36v22"/><path fill="#f8b62b" d="M32 4q16 16 12 26-4 8-12 8t-12-8Q16 20 32 4z"/>', dinner: '<ellipse cx="32" cy="44" rx="26" ry="10" fill="#fff"/><path fill="#f2542d" d="M12 34q14-18 30 0l10-8v18l-10-8Q26 50 12 34z"/>', sandwich: '<path fill="#e0a458" d="M8 22 32 8l24 14-24 14z"/><path fill="#8ecbf5" d="m8 30 24 14 24-14v8L32 52 8 38z"/>' }, names = { rod: 'a fishing rod', torch: 'a torch', toast: 'toast', dinner: 'a hot dinner', sandwich: 'a fish sandwich' }, makes = { 'bread fire': 'toast', 'fire stick': 'torch', 'stick string': 'rod', 'fire fish': 'dinner', 'bread fish': 'sandwich' }, daft = { 'bread water': 'That’s just wet bread', 'fire water': 'Now you’ve got no fire', 'bread bread': 'That’s more bread', 'fish water': 'It swims off', 'fire string': 'That was your only string', 'stick stick': 'Two sticks' }, root = document.querySelector('.u-make'), bench = root.querySelector('.bench'), bag = root.querySelector('.bag'), go = root.querySelector('.main'); let have = ['bread', 'fire', 'water', 'stick', 'string', 'fish'], pair = ['bread', 'fire'];
const pic = k => `<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#17191c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${art[k]}</svg>`, key = () => [...pair].sort().join(' ');
const show = said => { const out = makes[key()], full = pair.length === 2, found = Object.values(makes).filter(m => have.includes(m)).length; bench.innerHTML = [0, 1].map(i => `<button type="button" data-i="${i}" class="${pair[i] ? 'full' : ''}" aria-label="${pair[i] ? `Take back the ${pair[i]}` : 'Empty'}" ${pair[i] ? '' : 'disabled'}>${pair[i] ? pic(pair[i]) : ''}</button>`).join('<span>+</span>') + `<span>=</span><div>${full && out ? pic(out) : ''}</div>`; root.querySelector('h3').textContent = said ?? (!full ? pair.length ? 'And what else?' : 'Pick two things' : out ? `That’d make ${names[out]}` : daft[key()] ?? 'Nothing happens. It smells a bit'); go.disabled = !full || !out || have.includes(out); bag.innerHTML = have.map(k => `<button type="button" data-k="${k}" aria-label="${k}">${pic(k)}</button>`).join(''); root.querySelector('footer p').textContent = found < 5 ? `${5 - found} things left to find` : 'You’ve found everything'; };
bag.addEventListener('click', event => { const k = event.target.closest('button')?.dataset.k; if (!k) return; if (pair.length > 1) pair = []; pair.push(k); show(); bag.querySelector(`[data-k="${k}"]`).focus(); }); bench.addEventListener('click', event => { const i = event.target.closest('button')?.dataset.i; if (i) { pair.splice(i, 1); show(); } }); go.addEventListener('click', () => { const out = makes[key()]; have.push(out); pair = []; show(`You’ve got ${names[out]}`); }); show();
</script>
```

## Level map
How far you've got, and how much further.
> Build the journey screen for a game about cycling to the sea.
- It's a road with places on it, and you're somewhere along it.
- Pressing a place says how you did there, and offers another go.
- The next one's the only thing that moves.
- Places you haven't reached are named, so there's something to want.
Avoid: a straight row of padlocks, three gold stars on everything, a spend-to-skip.
Done: they can see the sea from here.
Also: world map, stage select, progress map, journey, overworld
Stage: wide 480
```html
<style>
/*kit*/
/*btn*/
.u-journey { --w: 58rem; } .u-journey .road { overflow-x: auto; border: 3px solid #17191c; border-radius: 12px; } .u-journey svg { min-width: 760px; } .u-journey svg text { font: 800 17px var(--u-font); text-anchor: middle; } .u-journey g text:last-child { paint-order: stroke; stroke: #fffaf0; stroke-width: 6px; stroke-linejoin: round; } .u-journey g[role] { cursor: pointer; } .u-journey g:focus-visible { outline: 3px solid transparent; } .u-journey g:focus-visible circle { stroke: #fff; stroke-width: 8; } .u-journey .next circle { animation: u-journey 1.2s ease-in-out infinite alternate; } @keyframes u-journey { to { r: 27px; } } @media (prefers-reduced-motion: reduce) { .u-journey .next circle { animation: none; } } .u-journey footer { display: flex; align-items: center; justify-content: space-between; gap: 14px; min-height: 60px; margin-top: 12px; } .u-journey footer .u-btn { flex: none; }
</style>
<section class="u-box u-journey"><div class="road"><svg viewBox="0 0 900 270" role="group" aria-label="The road to the sea"></svg></div><footer><div role="status"><h3></h3><p></p></div><button type="button" class="u-btn main"></button></footer></section>
<script>
const stops = [[60, 200, 'Home', '12 minutes. Forgot the pump.'], [178, 116, 'Mill Hill', '31 minutes. Walked the last bit.'], [300, 186, 'The ford', '9 minutes, and one wet foot.'], [430, 96, 'Bakery', '4 minutes. 22 of them were in the bakery.'], [552, 178, 'Long Lane', 'Not tried yet. It’s longer than it looks.'], [668, 88, 'The bull', 'Get along Long Lane first.'], [772, 176, 'Top road', 'You’ll see the sea from here.'], [852, 96, 'The sea', 'Ice cream.']], root = document.querySelector('.u-journey'), svg = root.querySelector('svg'), go = root.querySelector('.main'); let reached = 4, on = 4;
const road = stops.map(([x, y], i) => i ? `S${x - 50} ${y} ${x} ${y}` : `M${x} ${y}C${x + 40} ${y} `).join('').replace(/C([\d. ]+) S(\d+) (\d+) (\d+) (\d+)/, 'C$1 $2 $3 $4 $5');
const show = focus => { svg.innerHTML = `<path fill="#c8dc4b" d="M0 0h900v270H0z"/><path fill="#16794a" d="M0 60q90-70 190-20t210-10 200 20 120-50H0zM0 270v-30q120-40 240-6t260 4 220 32z"/><path fill="#8ecbf5" d="M800 0h100v270H760q60-60 30-140t10-130z"/><path fill="none" stroke="#17191c" stroke-width="26" d="${road}"/><path fill="none" stroke="#fffaf0" stroke-width="18" d="${road}"/>${stops.map(([x, y, name], i) => `<g role="button" tabindex="0" data-i="${i}" class="${i === reached ? 'next' : ''}" aria-label="${name}${i > reached ? ', not reached' : ''}"><circle cx="${x}" cy="${y}" r="22" fill="${i < reached ? '#2f55e0' : i === reached ? '#f2542d' : '#cfd4da'}" stroke="#17191c" stroke-width="${i === on ? 7 : 4}"/><text x="${x}" y="${y + 6}" fill="${i < reached ? '#fff' : '#17191c'}">${i + 1}</text><text x="${x}" y="${y + 48}">${name}</text></g>`).join('')}`; const [, , name, text] = stops[on]; root.querySelector('h3').textContent = name; root.querySelector('p').textContent = text; go.hidden = on > reached; go.textContent = on < reached ? 'Go again' : 'Set off'; if (focus) svg.querySelector(`[data-i="${on}"]`).focus(); };
svg.addEventListener('click', event => { const g = event.target.closest('g'); if (g) { on = +g.dataset.i; show(); } }); svg.addEventListener('keydown', event => { const i = event.target.dataset.i; if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); on = +i; show(true); } }); go.addEventListener('click', () => { if (on === reached && reached < 7) { stops[on][3] = '26 minutes. It was longer than it looked.'; reached++; on = reached; } show(); }); show(); root.querySelector('.road').scrollLeft = 300;
</script>
```

## Pause menu
Everything stops, and nothing's lost.
> Build the pause screen for a game children play before tea.
- The game's still there behind it, frozen, so you know where you were.
- "Carry on" is first, biggest and already picked.
- Leaving says when it last saved, before you go.
- Escape opens it and shuts it.
Avoid: a full black screen, six kinds of settings, "Are you sure" twice.
Done: tea goes on the table and nobody shouts.
Also: game menu, resume, in-game menu, escape menu
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
.u-pause { --w: 30rem; } .u-pause .game { position: relative; overflow: hidden; height: 360px; border: 4px solid #17191c; border-radius: 14px; } .u-pause .game > svg { height: 100%; } .u-pause .cloud { animation: u-cloud 9s linear infinite alternate; } .u-pause .hop { animation: u-hop .5s ease-out infinite alternate; } @keyframes u-cloud { to { transform: translateX(130px); } } @keyframes u-hop { to { transform: translateY(-46px); } } .u-pause .still :is(.cloud, .hop) { animation-play-state: paused; } @media (prefers-reduced-motion: reduce) { .u-pause :is(.cloud, .hop) { animation: none; } } .u-pause .menu { position: absolute; inset: 0; display: grid; align-content: center; justify-items: center; gap: 8px; background: #122466c4; color: #fff; } .u-pause .menu h3 { margin-bottom: 6px; font-size: 2.5rem; } .u-pause .menu .u-btn { width: 15rem; } .u-pause .menu .u-btn:first-of-type { min-height: 58px; font-size: 1.25rem; color: #17191c; background: #f8b62b; border: 3px solid #17191c; box-shadow: inset 0 -4px #d1920d; } .u-pause .menu .u-btn:focus-visible { outline: 3px solid #fff; outline-offset: 2px; } .u-pause .menu p { font-weight: 600; } .u-pause .stop { position: absolute; right: 12px; top: 12px; }
</style>
<section class="u-box u-pause"><div class="game still"><svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="#8ecbf5" stroke="none" d="M0 0h480v360H0z"/><path class="cloud" fill="#fff" d="M60 96q-20 0-20-18t22-18q8-22 32-18 20-14 34 8 24-2 24 22t-24 24z"/><path fill="#c8dc4b" d="M-5 280h490v90H-5z"/><path fill="#a5683e" d="M300 200h130v80H300zM300 226h130M300 254h130M344 200v26M388 226v28M330 254v26"/><g class="hop"><path fill="#f2542d" d="M160 280q-34 0-34-36t40-38q42 0 42 38t-34 36z"/><path fill="#fff" d="M174 216h20v20h-20z"/><path stroke-width="8" d="M188 226h.1M146 282v8M186 282v8"/></g><path fill="#f8b62b" d="M250 236l8 16 18 2-13 12 4 18-17-9-16 9 3-18-13-12 18-2z"/></svg><button type="button" class="u-btn stop" hidden>Pause</button><div class="menu" role="dialog" aria-label="Paused"><h3>Paused</h3><button type="button" class="u-btn">Carry on</button><button type="button" class="u-btn">Start this bit again</button><button type="button" class="u-btn">Sound: on</button><button type="button" class="u-btn">Leave</button><p>Saved 2 minutes ago</p></div></div></section>
<script>
const root = document.querySelector('.u-pause'), game = root.querySelector('.game'), menu = root.querySelector('.menu'), stop = root.querySelector('.stop'), [play, again, sound, leave] = menu.querySelectorAll('button'), note = menu.querySelector('p');
const pause = on => { game.classList.toggle('still', on); menu.hidden = !on; stop.hidden = on; note.textContent = 'Saved just now'; if (on) { leave.textContent = 'Leave'; play.focus({ preventScroll: true }); } else stop.focus({ preventScroll: true }); };
play.addEventListener('click', () => pause(false)); again.addEventListener('click', () => pause(false)); stop.addEventListener('click', () => pause(true)); sound.addEventListener('click', () => { sound.textContent = sound.textContent.endsWith('on') ? 'Sound: off' : 'Sound: on'; }); leave.addEventListener('click', () => { note.textContent = 'It’s all saved. Go and have your tea.'; leave.textContent = 'Bye, then'; });
root.addEventListener('keydown', event => { if (event.key === 'Escape') pause(menu.hidden); const all = [play, again, sound, leave], by = { ArrowDown: 1, ArrowUp: -1 }[event.key]; if (by && !menu.hidden) { event.preventDefault(); all[(all.indexOf(document.activeElement) + by + 4) % 4].focus(); } });
</script>
```

## Difficulty
How many wasps would you like?
> Build the difficulty choice for a game about a picnic.
- Each one says what really changes, not how good you have to be.
- The picture shows it: one wasp, four wasps, all the wasps.
- You can change it later, and it says so before you choose.
- The easy one isn't called anything unkind.
Avoid: "Easy" for the way most people play, skulls, locking you in.
Done: people pick the one they'll enjoy.
Also: game settings, easy normal hard, challenge level
Stage: 500
```html
<style>
/*kit*/
.u-hard > svg { height: 150px; border: 3px solid #17191c; border-radius: 12px; } .u-hard > div { display: grid; gap: 8px; margin: 12px 0; } .u-hard label { display: grid; padding: 9px 14px 10px; color: #17191c; background: #fff; border: 3px solid #17191c; border-radius: 10px; cursor: pointer; } .u-hard label b { font-size: 1.25rem; font-weight: 850; letter-spacing: -.035em; } .u-hard label:has(:checked) { background: #f8b62b; } .u-hard label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; } .u-hard input { position: absolute; opacity: 0; }
</style>
<section class="u-box u-hard"><svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg><div role="radiogroup" aria-label="How hard"><label><input type="radio" name="u-hard"><b>A nice day out</b>One wasp, and it’s shy</label><label><input type="radio" name="u-hard" checked><b>A normal picnic</b>Wasps like jam. Hide the jam</label><label><input type="radio" name="u-hard"><b>August</b>All of them, and they talk to each other</label></div><p>You can change this whenever you like.</p></section>
<script>
const root = document.querySelector('.u-hard'), svg = root.querySelector('svg'), radios = [...root.querySelectorAll('input')], places = [[236, 44], [70, 40], [150, 26], [284, 84], [30, 84], [110, 66], [196, 74], [262, 20], [20, 30], [300, 48], [128, 104], [54, 112], [222, 102]];
const show = () => { const n = [1, 4, 13][radios.findIndex(r => r.checked)]; svg.innerHTML = `<path fill="#8ecbf5" d="M0 0h320v150H0z"/><path fill="#c8dc4b" d="M0 100q160-34 320 0v50H0z"/><g stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#f2542d" d="m70 146 30-32h130l30 32z"/><path stroke="#fff" d="m96 118 134 0M84 130h162"/><path fill="#f78fb3" d="M150 92h26v30h-26z"/><path fill="#fff" d="M146 84h34v10h-34z"/><path fill="#e0a458" d="M190 110h34l6 12h-46z"/></g>${places.slice(0, n).map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 37 % 60 - 30})" stroke="#17191c" stroke-width="2.5"><ellipse cx="-4" cy="-9" rx="6" ry="9" fill="#fff" transform="rotate(-20)"/><ellipse cx="5" cy="-9" rx="6" ry="9" fill="#fff" transform="rotate(20)"/><ellipse rx="14" ry="9" fill="#f8b62b"/><path stroke-width="4" d="M-3-8v16M5-7v14"/></g>`).join('')}`; }; root.addEventListener('change', show); show();
</script>
```

## Save slots
Three goes at the same story.
> Build the saved games screen for a console shared by three sisters.
- Each one has a picture of where you'd got to, and says it in words.
- The newest is first, and "just now" beats a date.
- Saving over somebody asks in that slot, by name.
- The empty one says it's empty and is ready to use.
Avoid: "Slot 1", dates with seconds, a bin next to the play button.
Done: nobody's horse gets deleted.
Also: load game, saved games, continue, checkpoints
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-saves { --w: 28rem; } .u-saves h3 { margin-bottom: 12px; } .u-saves li { display: grid; grid-template-columns: 108px 1fr; gap: 12px; align-items: center; min-height: 104px; padding: 10px; color: #17191c; background: #fff; border: 3px solid #17191c; } .u-saves li + li { border-top: 0; } .u-saves li:first-child { border-radius: 12px 12px 0 0; } .u-saves li:last-child { border-radius: 0 0 12px 12px; } .u-saves img { display: block; width: 108px; height: 78px; object-fit: cover; border: 2px solid #17191c; border-radius: 6px; } .u-saves .none { height: 78px; border: 2px dashed #54595f; border-radius: 6px; } .u-saves b { font-size: 1.125rem; font-weight: 800; letter-spacing: -.03em; } .u-saves li div > div { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; } .u-saves .u-btn { min-height: 40px; --pad: 12px; } .u-saves .ask { background: #f8b62b; } @media (max-width: 26rem) { .u-saves li { grid-template-columns: 72px 1fr; } .u-saves img, .u-saves .none { width: 72px; height: 60px; } }
</style>
<section class="u-box u-saves"><h3 role="status">You’re at the lighthouse</h3><ul></ul></section>
<script>
/*art-js*/
const slots = [[2, 'Bea, at the harbour', '9 hours in, yesterday'], [11, 'Kit, up the mountain', '31 hours in. She has a horse'], null], root = document.querySelector('.u-saves'), list = root.querySelector('ul'); let ask = -1;
const show = () => { list.innerHTML = slots.map((s, i) => `<li class="${i === ask ? 'ask' : ''}">${s ? `<img src="${art(s[0], 300, 220)}" alt="">` : '<span class="none"></span>'}<div><b>${i === ask ? `Save over ${s[1].split(',')[0]}?` : s ? s[1] : 'Nobody yet'}</b><p>${i === ask ? s[2] : s ? s[2] : 'Room for one more'}</p><div>${i === ask ? '<button type="button" class="u-btn main" data-do="yes">Yes, save</button><button type="button" class="u-btn" data-do="no">No</button>' : `<button type="button" class="u-btn" data-do="save">Save here</button>${s ? '<button type="button" class="u-btn" data-do="load">Play this</button>' : ''}`}</div></div></li>`).join(''); };
list.addEventListener('click', event => { const act = event.target.dataset.do, i = [...list.children].indexOf(event.target.closest('li')), say = root.querySelector('h3'); if (!act) return; if (act === 'load') { say.textContent = `Off to ${slots[i][1].split(', ')[1].replace(/^(at|up) /, '')}`; return; } if (act === 'no') ask = -1; else if (act === 'save' && slots[i]) ask = i; else { const name = slots[i]?.[1].split(',')[0] ?? 'You'; ask = -1; slots.splice(i, 1); slots.unshift([5, `${name}, at the lighthouse`, 'Just now']); say.textContent = 'Saved'; } show(); list.querySelector(ask >= 0 ? '.ask button' : 'button').focus(); }); show();
</script>
```

## Turn order
Who's next, and who's after that.
> Build the running order for a game of very slow garden croquet.
- The one whose go it is stands at the front, bigger.
- Looking at a move shows where in the queue it'd put you.
- Everyone slides along when somebody goes. Nobody jumps.
- It's faces and names, and it's never more than five.
Avoid: initiative numbers, a list down the side, coloured rings to mean things.
Done: people plan two goes ahead.
Also: initiative, queue, turn-based, next up, turn queue
Stage: half 420
```html
<style>
/*kit*/
/*btn*/
.u-turns { --w: 27rem; } .u-turns .queue { position: relative; height: 128px; margin: 14px 0 18px; border-bottom: 6px solid #17191c; } .u-turns .queue figure { position: absolute; bottom: 0; left: calc(var(--i) * 20%); width: 18.5%; text-align: center; font-weight: 700; transition: left .4s, scale .4s; transform-origin: 50% 100%; } .u-turns .queue figure img { display: block; width: 100%; border: 3px solid #17191c; border-radius: 12px 12px 0 0; } .u-turns .queue .now { scale: 1.18; } .u-turns .queue .now img { border-color: #17191c; outline: 4px solid #f8b62b; outline-offset: -7px; } .u-turns .ghost { position: absolute; bottom: -20px; left: calc(var(--i) * 20% + 9.25%); translate: -50%; border: 9px solid transparent; border-bottom: 14px solid var(--u-accent); } .u-turns footer { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 26px; }
</style>
<section class="u-box u-turns"><h3 role="status"></h3><div class="queue"></div><footer><button type="button" class="u-btn main">Little tap</button><button type="button" class="u-btn">Big swing</button><button type="button" class="u-btn">Wait and see</button></footer></section>
<script>
/*face-js*/
const all = [['You', 4, 0], ['Aunt Jo', 15, 1.5], ['Ravi', 6, 2.2], ['Bryn', 20, 3], ['Dot', 9, 4.1]].map(([name, f, at]) => ({ name, f, at })), costs = [3, 6, 1.2], root = document.querySelector('.u-turns'), queue = root.querySelector('.queue'), acts = [...root.querySelectorAll('button')]; let busy = false;
queue.innerHTML = `${all.map(p => `<figure><figcaption>${p.name}</figcaption><img src="${face(p.f)}" alt=""></figure>`).join('')}<i class="ghost" hidden></i>`; const ghost = queue.querySelector('.ghost');
const order = () => [...all].sort((a, b) => a.at - b.at), show = () => { const now = order(); all.forEach((p, i) => { const fig = queue.children[i], n = now.indexOf(p); fig.style.setProperty('--i', n); fig.classList.toggle('now', !n); }); const mine = now[0] === all[0]; root.querySelector('h3').textContent = mine ? 'Your go' : `${now[0].name}’s having a go`; for (const b of acts) b.disabled = !mine; };
const peek = i => { const at = all[0].at + costs[i], n = all.slice(1).filter(p => p.at < at).length; ghost.hidden = acts[i].disabled; ghost.style.setProperty('--i', n); }, others = () => { const [p] = order(); if (p === all[0]) { busy = false; show(); return; } setTimeout(() => { p.at += 2.5 + Math.random() * 3; show(); others(); }, 900); };
acts.forEach((b, i) => { for (const t of ['pointerenter', 'focus']) b.addEventListener(t, () => peek(i)); for (const t of ['pointerleave', 'blur']) b.addEventListener(t, () => { ghost.hidden = true; }); b.addEventListener('click', () => { if (busy) return; busy = true; all[0].at += costs[i]; ghost.hidden = true; show(); others(); }); }); show();
</script>
```

## Rhythm lanes
Hit it when it gets to the line.
> Build the clapping game for a school music app.
- Notes fall down four lanes, and each lane is a note you can hear.
- It tells you early or late, because "Miss" doesn't help anyone.
- Keys D, F, J and K work, and so does pressing the lanes.
- It's over in fifteen seconds, and it starts when you say.
Avoid: a score that never stops counting, notes that fall faster than you can see, flashing.
Done: the whole class does it on the tables.
Also: rhythm game, beat game, note highway, timing
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-rhythm { --w: 23rem; } .u-rhythm .lanes { position: relative; margin: 12px 0; border: 4px solid #17191c; border-radius: 12px; overflow: hidden; } .u-rhythm svg text { font: 850 24px var(--u-font); text-anchor: middle; } .u-rhythm .pads { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(4, 1fr); } .u-rhythm .pads button { padding: 0; background: none; border: 0; touch-action: manipulation; cursor: pointer; } .u-rhythm .pads button:active { background: #fff6; } .u-rhythm .pads button:focus-visible { outline: 4px solid #fff; outline-offset: -6px; } .u-rhythm footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
</style>
<section class="u-box u-rhythm"><h3 role="status">Four lanes, two hands</h3><div class="lanes"><svg viewBox="0 0 360 340" aria-hidden="true"></svg><div class="pads"></div></div><footer><button type="button" class="u-btn main">Start</button><b></b></footer></section>
<script>
/*note-js*/
const keys = ['d', 'f', 'j', 'k'], hz = [261.63, 329.63, 392, 523.25], inks = ['#f2542d', '#f8b62b', '#c8dc4b', '#8ecbf5'], tune = [0, 1, 2, 3, 2, 1, 0, 0, 1, 1, 2, 2, 3, 3, 2, 1, 3, 2, 1, 0, 1, 2, 3, 0].map((lane, i) => ({ lane, t: 1.6 + i * .5 + (i > 7 ? .5 : 0) + (i > 15 ? .5 : 0) })), root = document.querySelector('.u-rhythm'), svg = root.querySelector('svg'), pads = root.querySelector('.pads'), say = root.querySelector('h3'), tally = root.querySelector('footer b'), go = root.querySelector('.main'); let began = null, hits = 0, lit = [0, 0, 0, 0];
pads.innerHTML = keys.map(k => `<button type="button" aria-label="Lane ${k.toUpperCase()}"></button>`).join('');
const paint = now => { const t = began === null ? 1.1 : (now - began) / 1000; svg.innerHTML = `${inks.map((k, i) => `<path fill="${i % 2 ? '#1c2f7a' : '#122466'}" d="M${i * 90} 0h90v340h-90z"/>`).join('')}${inks.map((k, i) => `<circle cx="${i * 90 + 45}" cy="284" r="32" fill="${lit[i] > now ? k : 'none'}" stroke="${k}" stroke-width="5"/><text x="${i * 90 + 45}" y="292" fill="${lit[i] > now ? '#17191c' : '#fff'}">${keys[i].toUpperCase()}</text>`).join('')}${tune.filter(n => !n.done && n.t - t < 1.6 && n.t - t > -.4).map(n => `<rect x="${n.lane * 90 + 14}" y="${284 - (n.t - t) * 190 - 14}" width="62" height="28" rx="8" fill="${inks[n.lane]}" stroke="#17191c" stroke-width="4"/>`).join('')}`; if (began === null) return; const lost = tune.find(n => !n.done && t - n.t > .3); if (lost) { lost.done = 'lost'; say.textContent = 'That one got away'; } if (t > tune.at(-1).t + .8) { began = null; go.textContent = 'Again'; say.textContent = hits === tune.length ? 'Every single one' : `${hits} out of ${tune.length}`; tally.textContent = ''; return; } requestAnimationFrame(paint); };
const hit = i => { const now = performance.now(), t = (now - began) / 1000; note(hz[i], { length: .4, loud: .2 }); lit[i] = now + 130; if (began === null) { requestAnimationFrame(paint); setTimeout(() => { if (began === null) paint(performance.now()); }, 160); return; } const n = tune.find(n => !n.done && n.lane === i && Math.abs(n.t - t) < .3); if (!n) { say.textContent = 'Nothing there yet'; return; } n.done = 'hit'; hits++; const off = t - n.t; say.textContent = Math.abs(off) < .09 ? 'Bang on' : off < 0 ? 'A bit early' : 'A bit late'; tally.textContent = `${hits} so far`; };
[...pads.children].forEach((b, i) => { b.addEventListener('pointerdown', () => hit(i)); b.addEventListener('click', event => { if (!event.detail) hit(i); }); }); root.addEventListener('keydown', event => { const i = keys.indexOf(event.key.toLowerCase()); if (i >= 0 && !event.repeat && !event.metaKey) { event.preventDefault(); hit(i); } }); go.addEventListener('click', () => { for (const n of tune) n.done = false; hits = 0; tally.textContent = ''; say.textContent = 'Here they come'; began = performance.now(); pads.children[1].focus({ preventScroll: true }); requestAnimationFrame(paint); go.textContent = 'From the top'; }); paint(0);
</script>
```

## Loot reveal
What's in the box? Slowly.
> Build the treasure screen for a game that never charges you for boxes.
- The lid opens, and things come out one at a time.
- Rare means something: it says how many there are in the whole game.
- You can press again to hurry it up.
- How many boxes you've left is always there, and you can't buy more.
Avoid: a coloured glow for "epic", a near miss, anything with a price on it.
Done: a hamster gets a crown.
Also: loot box, chest, reward, unboxing, prize
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-loot { --w: 25rem; text-align: center; } .u-loot .scene { position: relative; height: 250px; } .u-loot .scene svg { height: 100%; overflow: visible; } .u-loot .lid { transform-origin: 104px 150px; transition: transform .35s cubic-bezier(.3, 1.6, .6, 1); } .u-loot .open .lid { transform: rotate(-62deg); } .u-loot .prize { opacity: 0; transform: translateY(80px) scale(.3); transform-origin: 160px 150px; } .u-loot .prize.out { opacity: 1; transform: none; transition: transform .45s cubic-bezier(.3, 1.5, .6, 1), opacity .1s; } .u-loot h3 { min-height: 1.1em; margin-top: 10px; } .u-loot p { min-height: 1.4em; margin: 4px 0 12px; }
</style>
<section class="u-box u-loot"><div class="scene"></div><div role="status"><h3></h3><p></p></div><button type="button" class="u-btn main"></button></section>
<script>
const things = [['A left sock', 'Everybody gets this. There are thousands', '<path fill="#8ecbf5" d="M140 60h34v44l22 14q10 14-8 18-18 2-34-12l-14-12z"/><path d="M140 72h34"/>'], ['Half a map', 'About one box in ten. The other half’s somewhere', '<path fill="#fffaf0" d="m122 66 28-8v72l-28 8zM150 58l26 10-8 14 10 12-8 14 4 24-24-2z"/><path stroke="#f2542d" d="m134 90 8 8m0-8-8 8M150 102l10 4"/>'], ['A crown for a hamster', 'There are four of these in the whole game', '<path fill="#f8b62b" d="M126 126 120 78l22 18 18-32 18 32 22-18-6 48z"/><circle cx="160" cy="112" r="6" fill="#f2542d"/>'], ['A very good stick', 'One box in three. Dogs love it', '<path stroke-width="15" d="M126 128 190 62M156 98l22 8"/><path stroke="#a5683e" stroke-width="8" d="M126 128 190 62M156 98l22 8"/>']], root = document.querySelector('.u-loot'), scene = root.querySelector('.scene'), name = root.querySelector('h3'), text = root.querySelector('p'), button = root.querySelector('button'); let boxes = 3, queue = [], open = false;
scene.innerHTML = '<svg viewBox="0 0 320 250" aria-hidden="true" stroke="#17191c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="160" cy="238" rx="118" ry="10" fill="#17191c" stroke="none" opacity=".2"/><path fill="#5b3420" d="M96 150h128v26H96z"/><g class="lid"><path fill="#a5683e" d="M96 158v-20q0-32 34-32h60q34 0 34 32v20z"/><path fill="#f8b62b" d="M148 106h24v52h-24z"/></g><g class="prize"></g><path fill="#a5683e" d="M96 164h128v72H96z"/><path fill="#f8b62b" d="M146 158h28v34h-28z"/><path d="M160 170v10"/></svg>'; const svg = scene.firstChild, prize = svg.querySelector('.prize');
const next = () => { if (!queue.length) { open = false; svg.classList.remove('open'); prize.classList.remove('out'); name.textContent = boxes ? 'That was all of it' : 'No more boxes'; text.textContent = boxes ? '' : 'You find these. You can’t buy them.'; show(); return; } const [n, t, art] = queue.shift(); prize.classList.remove('out'); prize.innerHTML = art; void prize.getBoundingClientRect(); prize.classList.add('out'); name.textContent = n; text.textContent = `${t}.`; show(); };
const show = () => { button.textContent = open ? queue.length ? 'What else?' : 'Lovely' : boxes ? `Open a box, ${boxes} left` : 'All open'; button.disabled = !open && !boxes; };
button.addEventListener('click', () => { if (open) { next(); return; } boxes--; open = true; queue = [...things].sort(() => Math.random() - .5).slice(0, 3); svg.classList.add('open'); next(); }); name.textContent = 'You found three boxes'; text.textContent = 'Behind the vicar’s shed.'; show();
</script>
```

## Heading bar
Which way you're looking, along the top.
> Build the direction strip for a walking game set on one small island.
- The strip slides as you turn. The mark in the middle never moves.
- Places sit on it at the angle they really are, with how far.
- Whatever's nearest to straight ahead is said in words as well.
- Drag the view, or use the left and right arrows.
Avoid: a round compass in a corner, degrees as the main thing, a glowing trail to follow.
Done: people say "it's past the lighthouse".
Also: compass bar, bearing, orientation, direction indicator
Stage: wide 440
```html
<style>
/*kit*/
.u-heading-bar { --w: 52rem; } .u-heading-bar .view { position: relative; height: 270px; overflow: hidden; border: 4px solid #17191c; border-radius: 14px; cursor: grab; touch-action: pan-y; } .u-heading-bar .view:focus-visible { outline: 3px solid #2f55e0; outline-offset: 3px; } .u-heading-bar svg { height: 100%; } .u-heading-bar svg text { font: 800 18px var(--u-font); text-anchor: middle; } .u-heading-bar .strip { position: absolute; inset: 0 0 auto; height: 62px; background: #17191c; } .u-heading-bar h3 { margin-top: 12px; }
</style>
<section class="u-box u-heading-bar"><div class="view" tabindex="0" role="slider" aria-label="Which way you’re looking" aria-valuemin="0" aria-valuemax="359"><svg class="land" aria-hidden="true"></svg><div class="strip"><svg aria-hidden="true"></svg></div></div><h3 role="status"></h3></section>
<script>
/*drag-js*/
const places = [[38, 'Lighthouse', 900, '<path fill="#fff" d="m-16 0 6-104h20l6 104z"/><path fill="#f2542d" d="m-13-44 26-1 3 24-31 1zM-11-104v-24L0-140l11 12v24z"/>'], [118, 'Tent', 120, '<path fill="#f8b62b" d="M-46 6 0-54 46 6z"/><path fill="#17191c" d="M-12 6 0-28 12 6z"/>'], [205, 'Windmill', 640, '<path fill="#fffaf0" d="m-20 4 8-76h24l8 76z"/><path stroke-width="8" d="M-34-106 34-40M34-106-34-40"/>'], [300, 'Wreck', 350, '<path fill="#7b1832" d="M-60-22 50-8 38 14h-76z"/><path d="M-10-16-22-74M-22-74l-26 40"/>']], winds = ['North', 'North-east', 'East', 'South-east', 'South', 'South-west', 'West', 'North-west'], short = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'], root = document.querySelector('.u-heading-bar'), view = root.querySelector('.view'), land = root.querySelector('.land'), tape = root.querySelector('.strip svg'); let turn = 62, was;
const P = 5, off = a => ((a - turn + 540) % 360 + 360) % 360 - 180, wave = (base, high, n) => { let d = ''; for (let a = -190; a <= 190; a += 5) { const r = (a + turn) * Math.PI / 180; d += `${d ? 'L' : 'M'}${a * P} ${base - high * Math.sin(r * n) - high * .5 * Math.sin(r * (n + 2) + 1)}`; } return d; };
const show = () => { turn = (turn % 360 + 360) % 360; const w = view.clientWidth, box = `${-w / 2} 0 ${w} 262`; land.setAttribute('viewBox', box); land.innerHTML = `<path fill="#8ecbf5" d="M-2000 0h4000v262h-4000z"/><circle cx="${off(92) * P}" cy="104" r="26" fill="#fffaf0"/><path fill="#2f55e0" d="M-2000 172h4000v90h-4000z"/><path fill="#16794a" d="${wave(186, 14, 3)}V262H-950z"/><g stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${places.map(([a, , , art]) => `<g transform="translate(${off(a) * P} 196)">${art}</g>`).join('')}</g><path fill="#c8dc4b" d="${wave(222, 9, 4)}V262H-950z"/>`; tape.setAttribute('viewBox', `${-w / 2} 0 ${w} 62`); tape.innerHTML = `${Array.from({ length: 24 }, (_, i) => { const x = off(i * 15) * P; return i % 3 ? `<path stroke="#8b9097" stroke-width="2" d="M${x} 8v12"/>` : `<text x="${x}" y="24" fill="#fff">${short[i / 3]}</text>`; }).join('')}${places.map(([a, name, far]) => { const x = off(a) * P; return Math.abs(x) < w / 2 + 60 ? `<path fill="#f8b62b" d="M${x - 7} 32h14l-7 9z"/><text x="${x}" y="57" fill="#f8b62b" style="font-size: 15px">${far} m</text>` : ''; }).join('')}<path stroke="#f2542d" stroke-width="5" d="M0 0v30"/>`; const [a, name, far] = [...places].sort((p, q) => Math.abs(off(p[0])) - Math.abs(off(q[0])))[0], o = off(a), wind = winds[Math.round(turn / 45) % 8]; root.querySelector('h3').textContent = `${wind}. ${Math.abs(o) < 7 ? `${name}, dead ahead` : `${name}, ${o < 0 ? 'left' : 'right'} a bit`}`; view.setAttribute('aria-valuenow', Math.round(turn)); view.setAttribute('aria-valuetext', root.querySelector('h3').textContent); };
drag(view, (event, down) => { turn = was - (event.clientX - down.clientX) / P; show(); }, () => { was = turn; }); view.addEventListener('keydown', event => { const by = { ArrowLeft: -5, ArrowRight: 5 }[event.key]; if (by) { event.preventDefault(); turn += by; show(); } }); new ResizeObserver(show).observe(view);
</script>
```

## Game over
How it went, and one more go.
> Build the end screen for a running game about a runaway cheese.
- It says what happened, like a friend would.
- How far you got is drawn against your best and somebody else's.
- There's one button. It's big, and it says "Again".
- How close you were is the line people read.
Avoid: a red "GAME OVER", an advert, five buttons.
Done: it's ten to twelve and they're still going.
Also: end screen, try again, results, replay, final score
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-over { text-align: left; } .u-over .u-big { display: block; margin-top: 6px; } .u-over .u-big small { font-size: 1.5rem; letter-spacing: -.03em; } .u-over svg { height: 110px; margin: 8px 0 4px; overflow: visible; } .u-over svg text { font: 700 16px var(--u-font); text-anchor: middle; } .u-over p { min-height: 2.8em; } .u-over .u-btn { width: 100%; min-height: 60px; margin-top: 10px; font-size: 1.375rem; }
</style>
<section class="u-box u-over"><h3></h3><b class="u-big"></b><svg viewBox="0 0 320 110" aria-hidden="true"></svg><p role="status"></p><button type="button" class="u-btn main">Again</button></section>
<script>
const ends = ['Rolled into the canal', 'Eaten by a dog', 'Stopped at a red light', 'Went to seed', 'Caught by Mr Alder'], root = document.querySelector('.u-over'), svg = root.querySelector('svg'), again = root.querySelector('button'), still = matchMedia('(prefers-reduced-motion: reduce)'), sam = 286; let best = 241, far = 212, frame;
const draw = at => { const x = m => 14 + m / 320 * 292, flag = (m, name, k, y) => `<path d="M${x(m)} 84V${y}"/><path fill="${k}" d="M${x(m)} ${y}h20l-6 7 6 7h-20z"/><text x="${Math.min(296, x(m) + 6)}" y="${y - 6}" stroke="none" fill="currentColor">${name}</text>`; svg.innerHTML = `<g stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path stroke-width="6" d="M4 88h312"/>${flag(best, 'You', '#f8b62b', 42)}${flag(sam, 'Sam', '#8ecbf5', 22)}<g transform="translate(${x(at)} 70) rotate(${at * 5})"><circle r="15" fill="#f8b62b"/><path fill="#fffaf0" d="M0 0 15 0A15 15 0 0 1 7 13z"/><circle cx="-6" cy="-4" r="1.5"/><circle cx="-2" cy="7" r="1.5"/></g></g>`; root.querySelector('.u-big').innerHTML = `${Math.round(at)}<small> metres</small>`; };
const say = () => { const was = best; best = Math.max(best, far); draw(far); root.querySelector('p').textContent = far > sam && was <= sam ? 'You’ve beaten Sam. Don’t tell Sam.' : far > was ? `Your best yet, by ${far - was}.${sam > far ? ` ${sam - far + 1} more for Sam.` : ''}` : `${was - far + 1} more and it’d have been your best.`; };
again.addEventListener('click', () => { cancelAnimationFrame(frame); far = 60 + Math.round((Math.random() + Math.random()) * 125); const end = ends[Math.random() * ends.length | 0], start = performance.now(), long = still.matches ? 1 : far * 7; root.querySelector('h3').textContent = 'Off it goes'; root.querySelector('p').textContent = ''; const run = now => { const k = Math.min(1, (now - start) / long); draw(far * k * (2 - k)); if (k < 1) frame = requestAnimationFrame(run); else { root.querySelector('h3').textContent = end; say(); } }; frame = requestAnimationFrame(run); }); root.querySelector('h3').textContent = ends[0]; say();
</script>
```

## Controller map
What every button does, and changing it.
> Build the controls screen for a game people play with one hand.
- Pressing a button on the picture says what it does.
- To change one, press the job, then the button you'd like.
- If that button's taken they swap, and it tells you.
- A real controller lights up the picture when you press it.
Avoid: a table of codes, "Press any key", losing the old one without a word.
Done: someone with one hand can jump.
Also: gamepad, key bindings, remap, input settings, controls
Stage: half 580
```html
<style>
/*kit*/
/*btn*/
.u-padmap { --w: 27rem; } .u-padmap svg { margin: 10px 0 14px; } .u-padmap svg text { font: 850 17px var(--u-font); text-anchor: middle; pointer-events: none; } .u-padmap g[role] { cursor: pointer; } .u-padmap g:focus-visible { outline: 3px solid transparent; } .u-padmap g:focus-visible :is(circle, rect) { stroke: #2f55e0; stroke-width: 7; } .u-padmap .jobs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .u-padmap .jobs button { justify-content: space-between; } .u-padmap .jobs kbd { display: grid; place-items: center; min-width: 28px; height: 28px; font: 850 1rem/1 var(--u-font); color: #17191c; background: #f8b62b; border-radius: 8px; }
</style>
<section class="u-box u-padmap"><h3 role="status"></h3><svg viewBox="0 0 420 220" role="group" aria-label="Controller"></svg><div class="jobs" role="group" aria-label="Jobs"></div></section>
<script>
const spots = { A: [318, 124], B: [350, 92], X: [286, 92], Y: [318, 60], L: [96, 26], R: [324, 26] }, order = ['A', 'B', 'X', 'Y', 'L', 'R'], jobs = { Jump: 'A', Bark: 'B', Dig: 'X', Sit: 'Y', Run: 'R', Map: 'L' }, root = document.querySelector('.u-padmap'), svg = root.querySelector('svg'), list = root.querySelector('.jobs'), say = root.querySelector('h3'); let lit = 'A', wait = '';
const job = k => Object.keys(jobs).find(j => jobs[j] === k), show = () => { svg.innerHTML = `<g stroke="#17191c" stroke-width="4" stroke-linejoin="round"><path fill="#fff" d="M92 40h236q56 0 72 80 14 84-28 92-26 4-56-46H104q-30 50-56 46-42-8-28-92 16-80 72-80z"/><path fill="#17191c" d="M88 68h20v18h18v20h-18v18H88v-18H70V86h18z"/><circle cx="164" cy="136" r="22" fill="#cfd4da"/><circle cx="252" cy="136" r="22" fill="#cfd4da"/></g>${order.map(k => { const [x, y] = spots[k], big = 'LR'.includes(k); return `<g role="button" tabindex="0" data-k="${k}" aria-label="Button ${k}, ${job(k)}">${big ? `<rect x="${x - 40}" y="${y - 22}" width="80" height="37" rx="12"` : `<circle cx="${x}" cy="${y}" r="17"`} fill="${k === lit ? '#f8b62b' : '#cfd4da'}" stroke="#17191c" stroke-width="4"/><text x="${x}" y="${y + 6}">${k}</text></g>`; }).join('')}`; list.innerHTML = Object.entries(jobs).map(([j, k]) => `<button type="button" class="u-btn" data-j="${j}" aria-pressed="${j === wait}">${j}<kbd>${k}</kbd></button>`).join(''); };
const press = k => { lit = k; if (wait && jobs[wait] !== k) { const other = job(k); jobs[other] = jobs[wait]; jobs[wait] = k; say.textContent = `${wait} is ${k} now, and ${other.toLowerCase()} is ${jobs[other]}`; } else say.textContent = `${k} is for ${{ Jump: 'jumping', Bark: 'barking', Dig: 'digging', Sit: 'sitting', Run: 'running', Map: 'the map' }[job(k)]}`; wait = ''; show(); };
svg.addEventListener('click', event => { const k = event.target.closest('g[role]')?.dataset.k; if (k) press(k); }); svg.addEventListener('keydown', event => { const { k } = event.target.dataset; if (k && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); press(k); svg.querySelector(`[data-k="${k}"]`).focus(); } }); list.addEventListener('click', event => { const j = event.target.closest('button')?.dataset.j; if (!j) return; wait = wait === j ? '' : j; say.textContent = wait ? `Which button for ${j.toLowerCase()}?` : 'Press a button on the picture'; show(); list.querySelector(`[data-j="${j}"]`).focus(); });
addEventListener('gamepadconnected', () => { let down = ''; const look = () => { const pad = navigator.getGamepads().find(Boolean); if (!pad) return; const k = order[pad.buttons.findIndex((b, i) => i < 6 && b.pressed)] ?? ''; if (k && k !== down) press(k); down = k; requestAnimationFrame(look); }; look(); }); press('A');
</script>
```

## High scores
Three letters, like it used to be.
> Build the score table for a pinball machine in a launderette.
- Your line goes in where it belongs, and you fill in three letters.
- Up and down change a letter. Typing works as well.
- It says who you've just beaten.
- Your line stays lit until you've said who you are.
Avoid: a sign-up before you can put your name, a world ranking, a hundred rows.
Done: DAD is top again.
Also: leaderboard, arcade, initials, ranking, best scores
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-arcade { --w: 25rem; padding: 20px; color: #fff; background: #122466; border: 4px solid #17191c; border-radius: 14px; } .u-arcade h3 { min-height: 1.1em; margin-bottom: 10px; color: #f8b62b; } .u-arcade li { display: grid; grid-template-columns: 2rem 1fr auto; align-items: center; gap: 10px; min-height: 48px; font-size: 1.625rem; font-weight: 800; letter-spacing: -.03em; border-top: 2px solid #3d57b8; } .u-arcade .me { min-height: 116px; margin: 0 -10px; padding: 0 10px; color: #17191c; background: #f8b62b; border-radius: 8px; border: 0; } .u-arcade .me + li { border: 0; } .u-arcade .wheels { display: flex; gap: 6px; } .u-arcade .wheels div { display: grid; justify-items: center; } .u-arcade .wheels button { width: 44px; height: 30px; padding: 0; background: none; border: 0; cursor: pointer; } .u-arcade .wheels button::before { content: ""; display: block; margin: auto; width: 0; border: 9px solid transparent; border-top: 0; border-bottom: 13px solid #17191c; } .u-arcade .wheels button:last-child { rotate: 180deg; } .u-arcade .wheels input { width: 44px; height: 44px; padding: 0; font: 850 1.875rem/1 var(--u-font); text-align: center; color: inherit; background: #fff; border: 3px solid #17191c; border-radius: 8px; } .u-arcade .wheels :focus-visible { outline: 3px solid #2f55e0; } .u-arcade .u-btn { width: 100%; margin-top: 14px; } @media (max-width: 26rem) { .u-arcade li { font-size: 1.375rem; } .u-arcade .wheels { gap: 3px; } .u-arcade .wheels :is(input, button) { width: 36px; } }
</style>
<section class="u-box u-arcade"><h3 role="status">You’ve just beaten MIM</h3><ol></ol><button type="button" class="u-btn">That’s me</button></section>
<script>
const rows = [['DAD', 48210], ['KIT', 41900], ['', 38450], ['MIM', 36020], ['ZZZ', 1200]], root = document.querySelector('.u-arcade'), list = root.querySelector('ol'), done = root.querySelector('.u-btn'), n = v => v.toLocaleString('en-GB'); let mine = 'AMY';
list.innerHTML = rows.map(([name, score], i) => name ? `<li><span>${i + 1}</span><span>${name}</span><span>${n(score)}</span></li>` : `<li class="me"><span>${i + 1}</span><div class="wheels">${[...mine].map((c, k) => `<div><button type="button" data-k="${k}" data-by="1" aria-label="Letter ${k + 1}, next"></button><input data-k="${k}" value="${c}" maxlength="2" autocapitalize="characters" autocomplete="off" aria-label="Letter ${k + 1}"><button type="button" data-k="${k}" data-by="-1" aria-label="Letter ${k + 1}, back"></button></div>`).join('')}</div><span>${n(score)}</span></li>`).join('');
const me = list.querySelector('.me'), boxes = [...me.querySelectorAll('input')], turn = (k, by) => { boxes[k].value = String.fromCharCode((boxes[k].value.charCodeAt(0) - 65 + by + 26) % 26 + 65); };
me.addEventListener('click', event => { const { k, by } = event.target.dataset; if (by) turn(+k, +by); }); me.addEventListener('input', event => { const box = event.target, c = box.value.toUpperCase().replace(/[^A-Z]/g, '').at(-1); box.value = c ?? 'A'; if (c) boxes[+box.dataset.k + 1]?.focus(); }); me.addEventListener('focusin', event => event.target.select?.()); me.addEventListener('keydown', event => { const { k } = event.target.dataset, by = { ArrowUp: 1, ArrowDown: -1 }[event.key], to = { ArrowLeft: -1, ArrowRight: 1 }[event.key]; if (event.target.matches('input') && by) { event.preventDefault(); turn(+k, by); } if (event.target.matches('input') && to && boxes[+k + to]) { event.preventDefault(); boxes[+k + to].focus(); } if (event.key === 'Enter' && event.target.matches('input')) done.click(); });
done.addEventListener('click', () => { mine = boxes.map(b => b.value).join(''); me.className = ''; me.style.background = 'none'; me.querySelector('.wheels').replaceWith(Object.assign(document.createElement('span'), { textContent: mine })); root.querySelector('h3').textContent = mine === 'DAD' ? 'There’s two DADs now' : `${mine}, third. KIT’s next`; done.hidden = true; });
</script>
```

## Pet status
Is it hungry, or is it just looking at you?
> Build the screen for a pet that lives in a phone and can't die.
- You can tell how it is from its face before you read anything.
- It wants one thing at a time and says which.
- Three buttons, and each one does what it says.
- Leave it alone and it gets sad. It never gets worse than sad.
Avoid: a red hunger bar, guilt, a shop.
Done: a grown man says goodnight to it.
Also: virtual pet, needs, companion, mood, creature
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-pet .egg { padding: 22px 22px 20px; color: #17191c; background: #f78fb3; border: 4px solid #17191c; border-radius: 60px 60px 96px 96px; } .u-pet .screen { height: 168px; background: #c8dc4b; border: 4px solid #17191c; border-radius: 16px; overflow: hidden; } .u-pet .screen svg { height: 100%; } .u-pet .bob { animation: u-pet .8s ease-in-out infinite alternate; } .u-pet .sad .bob { animation-duration: 2.2s; } @keyframes u-pet { to { transform: translateY(-9px); } } @media (prefers-reduced-motion: reduce) { .u-pet .bob { animation: none; } } .u-pet nav { display: flex; justify-content: center; gap: 14px; margin-top: 14px; } .u-pet nav button { width: 58px; height: 58px; padding: 9px; background: #fffaf0; border: 4px solid #17191c; border-radius: 50%; box-shadow: 0 4px 0 #17191c; cursor: pointer; } .u-pet nav button:active { translate: 0 4px; box-shadow: none; } .u-pet nav button.want { background: #f8b62b; } .u-pet h3 { margin-top: 14px; text-align: center; min-height: 2.2em; }
</style>
<section class="u-box u-pet"><div class="egg"><div class="screen"></div><nav></nav></div><h3 role="status"></h3></section>
<script>
const needs = { food: 34, sleep: 80, fun: 62 }, acts = { food: ['Feed it', '<path fill="#f2542d" d="M12 14q-6 12 6 20h6q10-8 5-20-6-5-9-1-4-4-8 1z"/><path d="M21 12q0-6 5-8"/>'], sleep: ['Put it to bed', '<path fill="#8ecbf5" d="M26 6a15 15 0 1 0 9 24Q22 28 26 6z"/>'], fun: ['Play with it', '<circle cx="21" cy="21" r="14" fill="#2f55e0"/><path stroke="#fff" d="M8 18q14 8 26 0M21 8v26"/>'] }, root = document.querySelector('.u-pet'), nav = root.querySelector('nav'), screen = root.querySelector('.screen'); let doing = '';
nav.innerHTML = Object.entries(acts).map(([k, [name, art]]) => `<button type="button" data-k="${k}" aria-label="${name}"><svg viewBox="0 0 42 42" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${art}</svg></button>`).join('');
const show = () => { const low = Object.entries(needs).sort((a, b) => a[1] - b[1])[0], sad = low[1] < 45, nap = doing === 'sleep'; const eyes = nap ? '<path d="M74 82q8 6 16 0M110 82q8 6 16 0"/>' : `<circle cx="82" cy="80" r="${doing ? 11 : 9}" fill="#fff"/><circle cx="118" cy="80" r="${doing ? 11 : 9}" fill="#fff"/><path stroke-width="8" d="M${sad && !doing ? '82 84h.1M118 84' : '84 79h.1M120 79'}h.1"/>`, mouth = doing === 'food' ? '<ellipse cx="100" cy="106" rx="13" ry="10" fill="#7b1832"/>' : doing === 'fun' ? '<path fill="#7b1832" d="M84 100h32q-3 18-16 18t-16-18z"/>' : nap ? '<circle cx="100" cy="106" r="5"/>' : sad ? '<path d="M88 110q12-10 24 0"/>' : '<path d="M86 102q14 13 28 0"/>'; screen.innerHTML = `<svg class="${sad && !doing ? 'sad' : ''}" viewBox="0 0 200 160" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="100" cy="148" rx="52" ry="6" fill="#17191c" stroke="none" opacity=".25"/><g class="bob"><path fill="#fffaf0" d="M58 144q-16-6-12-44 2-40 24-46l-2-22 20 18q12-3 24 0l20-18-2 22q22 6 24 46 4 38-12 44z"/>${eyes}${mouth}</g>${nap ? '<path d="M150 40h16l-16 18h16M176 16h10l-10 12h10"/>' : doing === 'fun' ? '<circle cx="164" cy="50" r="11" fill="#2f55e0"/>' : ''}</svg>`; for (const b of nav.children) b.className = sad && !doing && b.dataset.k === low[0] ? 'want' : ''; root.querySelector('h3').textContent = doing ? { food: 'It ate the lot, and a bit of the bowl', sleep: 'Shh', fun: 'It dropped the ball on purpose' }[doing] : sad ? { food: 'It’s hungry. It says it’s always hungry', sleep: 'It’s tired and it won’t admit it', fun: 'It’s bored, and it’s looking at your shoes' }[low[0]] : 'It’s fine. It likes you'; };
nav.addEventListener('click', event => { const k = event.target.closest('button')?.dataset.k; if (!k) return; needs[k] = Math.min(100, needs[k] + 55); doing = k; show(); clearTimeout(nav.wait); nav.wait = setTimeout(() => { doing = ''; show(); }, 2200); }); setInterval(() => { needs.food = Math.max(20, needs.food - 3); needs.sleep = Math.max(20, needs.sleep - 1); needs.fun = Math.max(20, needs.fun - 2); if (!doing) show(); }, 2000); show();
</script>
```

## Ready check
Is everybody here? Is Theo here?
> Build the waiting screen for four friends about to play a game together.
- Everybody's there with a face, and ready is a tick and a word.
- It names who you're waiting for, and says why if they've told you.
- When the last one's ready it counts down, and anyone can stop it.
- You can un-ready. People forget their tea.
Avoid: a spinner, "2/4", starting without somebody.
Done: Theo gets his biscuit.
Also: lobby, party, waiting for players, matchmaking, ready up
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-ready { --w: 28rem; } .u-ready .four { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 14px 0; } .u-ready figure { text-align: center; font-weight: 700; line-height: 1.2; } .u-ready figure div { position: relative; margin-bottom: 6px; border: 3px solid #17191c; border-radius: 12px; overflow: hidden; } .u-ready img { display: block; width: 100%; } .u-ready figure:not(.yes) img { filter: grayscale(1); opacity: .55; } .u-ready .yes div::after { content: ""; position: absolute; right: 6px; bottom: 6px; width: 26px; height: 26px; background: #c8dc4b; border: 3px solid #17191c; border-radius: 50%; } .u-ready .yes div::before { content: ""; position: absolute; z-index: 1; right: 16px; bottom: 15px; width: 7px; height: 12px; border: solid #17191c; border-width: 0 3px 3px 0; rotate: 40deg; } .u-ready figcaption small { display: block; font: 500 1rem/1.2 var(--u-font); } .u-ready .u-btn { width: 100%; min-height: 56px; font-size: 1.25rem; }
</style>
<section class="u-box u-ready"><h3 role="status"></h3><div class="four"></div><button type="button" class="u-btn main"></button></section>
<script>
/*face-js*/
const all = [['You', 7, false], ['Ife', 12, true], ['Theo', 3, false], ['Sam', 18, true]].map(([name, f, ready]) => ({ name, f, ready })), root = document.querySelector('.u-ready'), box = root.querySelector('.four'), button = root.querySelector('button'); let count = 0, timer, late;
const show = () => { box.innerHTML = all.map(p => `<figure class="${p.ready ? 'yes' : ''}"><div><img src="${face(p.f)}" alt=""></div><figcaption>${p.name}<small>${p.ready ? 'ready' : p.name === 'You' ? 'not yet' : 'biscuit'}</small></figcaption></figure>`).join(''); const out = all.filter(p => !p.ready).map(p => p.name); root.querySelector('h3').textContent = count ? `Starting in ${count}` : !out.length ? 'Off you go' : out.length === 1 ? out[0] === 'You' ? 'Just you now' : 'Waiting for Theo, who’s getting a biscuit' : 'Two to go: you and Theo'; button.textContent = !out.length && count ? 'Hang on' : all[0].ready ? 'Actually, wait' : 'I’m ready'; };
const check = () => { clearInterval(timer); count = 0; if (all.every(p => p.ready)) { count = 3; timer = setInterval(() => { count--; show(); if (!count) clearInterval(timer); }, 1000); } show(); };
button.addEventListener('click', () => { all[0].ready = !all[0].ready; clearTimeout(late); if (all[0].ready && !all[2].ready) late = setTimeout(() => { all[2].ready = true; check(); }, 2600); check(); }); show();
</script>
```
