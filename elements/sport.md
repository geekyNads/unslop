---
title: Sport
order: 29
group: Everyday life
intro: Fans know the game better than your page does. Use the marks they already read, get the score big, and don't explain the offside rule.
ink: cobalt
cover: line-up 660
---

## League table
Who's going up, who's going down.
> Build the table for a Sunday football league run by volunteers.
- Points are the big number. Everything else is quieter.
- The last five results sit under each name, newest on the right.
- Lines mark who goes up and who goes down, and say so.
- Your own team is picked out wherever it is.
Avoid: twelve columns, a green and red arrow on every row, club crests as grey circles.
Done: a goalkeeper can find out from the pub how bad it is.
Also: standings, rankings, division, leaderboard
Stage: half 520
```html
<style>
/*kit*/
/*table*/
.u-league { --w: 32rem; } .u-league h3 { margin-bottom: 12px; } .u-league td, .u-league th { padding: 8px 12px !important; } .u-league th b { display: block; } .u-league .form { display: flex; gap: 3px; margin-top: 4px; } .u-league .form i { display: grid; place-items: center; width: 20px; height: 20px; font: 700 14px/1 var(--u-font); color: #17191c; background: #fff; border: 1px solid #17191c; border-radius: 3px; } .u-league .form .W { color: #fff; background: #16794a; } .u-league .form .L { background: #ffbfa8; } .u-league .pts { font-size: 1.5rem; font-weight: 850; letter-spacing: -.04em; } .u-league .you > * { color: #17191c; background: #ffe7a1; } .u-league .line > * { border-bottom: 3px solid #17191c; }
@media (max-width: 30rem) { .u-league tr > :nth-child(3) { display: none; } }
</style>
<section class="u-box u-league"><h3></h3><div class="u-scroll" tabindex="0"><table class="u-table"><thead><tr><th></th><th>Team</th><th class="n">Played</th><th class="n">Points</th></tr></thead><tbody></tbody></table></div></section>
<script>
const teams = [['Harbour Rovers', 11, 2, 1, 'WWDWW'], ['Tarn End', 10, 1, 3, 'WLWWW'], ['The Plough', 7, 4, 3, 'DWDLW'], ['Saltmarsh', 5, 4, 5, 'LDWLD'], ['Cobble Town', 3, 3, 8, 'LLDWL'], ['Old Boys', 1, 2, 11, 'LLLDL']].map(([name, w, d, l, form]) => ({ name, played: w + d + l, points: w * 3 + d, form })).sort((a, b) => b.points - a.points), you = teams.findIndex(t => t.name === 'The Plough'), root = document.querySelector('.u-league');
root.querySelector('h3').textContent = `The Plough are third, ${teams[1].points - teams[you].points} points off going up`;
root.querySelector('tbody').innerHTML = teams.map((t, i) => `<tr class="${i === you ? 'you ' : ''}${i === 1 || i === teams.length - 2 ? 'line' : ''}"><td class="n">${i + 1}</td><th scope="row"><b>${t.name}</b><span class="form" role="img" aria-label="Last five: ${[...t.form].map(f => ({ W: 'won', D: 'drew', L: 'lost' })[f]).join(', ')}">${[...t.form].map(f => `<i class="${f}">${f}</i>`).join('')}</span></th><td class="n">${t.played}</td><td class="n pts">${t.points}</td></tr>`).join('');
</script>
```

## Fixtures
When are we on, and where?
> Build the match list for a netball club's parents.
- The next match is large, with the time you've to be there, not the start.
- Home or away is a word, and away has the postcode.
- Results fill in where the times were.
- Matches that are called off are crossed out and say why.
Avoid: "TBC", kick-off in another time zone, scores in the wrong order.
Done: nobody drives to the wrong sports hall.
Also: match schedule, results, games list, match calendar
Stage: half 500
```html
<style>
/*kit*/
.u-games { --w: 32rem; } .u-games article { padding: 16px 18px 18px; color: #fff; background: #2745bd; border-radius: var(--u-r-panel); } .u-games article h3 { font-size: 2.25rem; } .u-games article b { display: block; margin: 10px 0 2px; font-size: 1.25rem; letter-spacing: -.02em; } .u-games li { display: grid; grid-template-columns: 4.6rem 1fr auto; gap: 12px; align-items: baseline; padding: 11px 2px; border-bottom: 1px solid var(--u-line); } .u-games li b { font-size: 1.25rem; letter-spacing: -.03em; } .u-games .off :is(strong, b) { text-decoration: line-through; } .u-games strong { font-weight: 700; } .u-games li span span { display: block; }
</style>
<section class="u-box u-games"><article><h3>Away at Tarn End</h3><b>Saturday. Be there at 09:15</b><p>We play at 09:45. The hall is behind the swimming pool, TN4 2QA. Bibs are with Priya.</p></article><ul><li><span>14 March</span><span><strong>Saltmarsh</strong>, home</span><b>31–18</b></li><li><span>21 March</span><span><strong>Eastwick</strong>, away</span><b>22–24</b></li><li class="off"><span>28 March</span><span><strong>Old Mill</strong>, home<span>Called off. The roof’s leaking</span></span><b>10:00</b></li><li><span>11 April</span><span><strong>Harbour</strong>, home</span><b>11:30</b></li></ul></section>
```

## Knockout bracket
Eight in, one out.
> Build the draw for a pub's pool tournament.
- Press whoever won and they move along the line.
- Changing your mind clears what came after, so nobody is through by mistake.
- The lines join up, even on a phone.
- The final is bigger than the rest, because it is.
Avoid: a sideways scroll with no end, "Winner of Match 3", tiny grey seeds.
Done: it's on the pub telly and people cheer it.
Also: tournament, draw, playoffs, elimination
Stage: wide 460
```html
<style>
/*kit*/
.u-knockout { --w: 46rem; display: grid; grid-template-columns: 1fr 1fr 1.25fr; gap: 0 26px; } .u-knockout > div { display: grid; grid-auto-rows: 1fr; } .u-knockout article { position: relative; display: grid; align-content: center; padding: 6px 0; } .u-knockout article button { width: 100%; min-height: 38px; padding: 4px 10px; font: 650 1rem/1 var(--u-font); text-align: left; color: #17191c; background: #fff; border: 1px solid #17191c; cursor: pointer; } .u-knockout article button + button { border-top: 0; } .u-knockout article button[aria-pressed="true"] { color: #fff; background: #2745bd; box-shadow: inset 0 0 0 1px #17191c; } .u-knockout article button:disabled { color: #555b63; cursor: default; } .u-knockout > div + div article::before { content: ""; position: absolute; left: -27px; width: 14px; top: 25%; bottom: 25%; border: 2px solid; border-left: 0; } .u-knockout > div + div article::after { content: ""; position: absolute; left: -13px; width: 13px; top: 50%; border-top: 2px solid; } .u-knockout > :last-child button { min-height: 58px; font-size: 1.375rem; font-weight: 800; letter-spacing: -.04em; } .u-knockout p { grid-column: 1 / -1; min-height: 1.4em; margin-top: 14px; font-size: 1.25rem; font-weight: 750; letter-spacing: -.03em; }
@media (max-width: 30rem) { .u-knockout { gap: 0 20px; } .u-knockout article button { padding: 4px 6px; } .u-knockout > :last-child button { font-size: 1.125rem; } .u-knockout > div + div article::before { left: -21px; width: 11px; } .u-knockout > div + div article::after { left: -10px; width: 10px; } }
</style>
<section class="u-box u-knockout"><div></div><div></div><div></div><p role="status"></p></section>
<script>
const rounds = [['Ada', 'Big Col', 'Mina', 'Stu', 'Jo', 'Prav', 'Nana', 'Kit'], ['Ada', 'Stu', 'Prav', 'Nana'], ['Stu', undefined], [undefined]], draw = document.querySelector('.u-knockout'), columns = draw.querySelectorAll('div');
const show = () => { columns.forEach((col, r) => { col.innerHTML = Array.from({ length: 4 >> r }, (_, m) => `<article>${[0, 1].map(s => { const name = rounds[r][m * 2 + s]; return `<button type="button" data-at="${r} ${m} ${s}" aria-pressed="${Boolean(name) && rounds[r + 1][m] === name}" ${name ? '' : 'disabled'}>${name ?? '…'}</button>`; }).join('')}</article>`).join(''); }); draw.querySelector('p').textContent = rounds[3][0] ? `${rounds[3][0]} wins it. Drinks are on Big Col.` : `${7 - rounds.slice(1).flat().filter(Boolean).length} matches to play`; };
draw.addEventListener('click', event => { const at = event.target.dataset.at; if (!at) return; const [r, m, s] = at.split(' ').map(Number), name = rounds[r][m * 2 + s], out = rounds[r + 1][m]; rounds[r + 1][m] = out === name ? undefined : name; for (let k = r + 2, i = m >> 1; k < 4; k++, i >>= 1) if (out && rounds[k][i] === out) rounds[k][i] = undefined; show(); draw.querySelector(`[data-at="${at}"]`).focus(); }); show();
</script>
```

## Line-up
Eleven shirts on the grass.
> Build the team sheet a school coach sends on Friday night.
- The players stand where they'll play, on a drawn pitch.
- Changing the formation walks them to their new places.
- Pressing a shirt tells you who it is and what they're there to do.
- Whoever's on the bench is named too.
Avoid: a list of eleven names, photos in circles, a 3D stadium.
Done: every parent finds their own child in two seconds.
Also: formation, team sheet, squad, starting eleven
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-team .pick { display: flex; gap: 8px; margin-bottom: 12px; } .u-team svg { border: 2px solid #17191c; border-radius: 8px; } .u-team g[role] { cursor: pointer; transition: transform .5s cubic-bezier(.3, 1.2, .5, 1); } .u-team g:focus-visible { outline: 3px solid transparent; } .u-team g:focus-visible path { stroke: #fff; stroke-width: 5; } .u-team text { font: 800 18px var(--u-font); text-anchor: middle; } .u-team p { min-height: 2.8em; margin-top: 12px; }
</style>
<section class="u-box u-team"><div class="pick" role="group" aria-label="Formation"></div><svg viewBox="0 0 320 380" role="group" aria-label="Pitch"></svg><p role="status"></p></section>
<script>
const shapes = { '4-4-2': [4, 4, 2], '4-3-3': [4, 3, 3], '3-5-2': [3, 5, 2] }, squad = [['Noor', 'in goal, and in charge'], ['Femi', 'stays back'], ['Isla', 'heads everything'], ['Tomás', 'heads the rest'], ['Bea', 'runs up and down'], ['Kofi', 'wins it back'], ['Mei', 'takes the corners'], ['Ravi', 'passes, please'], ['Ella', 'takes them on'], ['Sam', 'shoots on sight'], ['Zuza', 'takes the penalties']], root = document.querySelector('.u-team'), pick = root.querySelector('.pick'), pitch = root.querySelector('svg'); let shape = '4-3-3', on = 9;
pick.innerHTML = Object.keys(shapes).map(s => `<button type="button" class="u-btn">${s}</button>`).join('');
pitch.innerHTML = `<path fill="#16794a" d="M0 0h320v380H0z"/><path fill="#125f3a" d="M0 0h320v54H0zM0 108h320v54H0zM0 216h320v54H0zM0 324h320v56H0z"/><path fill="none" stroke="#fff" stroke-width="2" d="M12 12h296v356H12zM12 190h296M88 12v48h144V12M88 368v-48h144v48M204 190a44 44 0 1 1-88 0 44 44 0 0 1 88 0z"/>${squad.map(([name], i) => `<g role="button" tabindex="0" aria-label="${i + 1}, ${name}"><path fill="${i ? '#f8b62b' : '#8ecbf5'}" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" d="M-9-17-23-9l5 11 6-3v19h24V-1l6 3 5-11L9-17Q0-10-9-17z"/><text y="11">${i + 1}</text></g>`).join('')}`; const shirts = [...pitch.querySelectorAll('g')];
const show = () => { const spots = [[160, 344]]; shapes[shape].forEach((n, line) => { for (let i = 0; i < n; i++) spots.push([160 + (i - (n - 1) / 2) * (n > 4 ? 60 : n > 3 ? 74 : 88), 272 - line * 98 + (n > 2 && (i === 0 || i === n - 1) ? -14 : 0)]); }); shirts.forEach((g, i) => { g.style.transform = `translate(${spots[i][0]}px, ${spots[i][1]}px)`; g.firstChild.setAttribute('fill', i === on ? '#fff' : i ? '#f8b62b' : '#8ecbf5'); }); for (const b of pick.children) b.ariaPressed = b.textContent === shape; root.querySelector('p').textContent = `${on + 1} is ${squad[on][0]}: ${squad[on][1]}. On the bench: Otis, Lena and Ade.`; };
pick.addEventListener('click', event => { if (shapes[event.target.textContent]) { shape = event.target.textContent; show(); } }); const choose = g => { const i = shirts.indexOf(g); if (i >= 0) { on = i; show(); } }; pitch.addEventListener('click', event => choose(event.target.closest('g'))); pitch.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(event.target.closest('g')); } }); show();
</script>
```

## Match timeline
Ninety minutes on one line.
> Build the "what did I miss?" strip for a football app.
- Your side is above the line, theirs is below.
- Goals are the biggest thing on it. Cards and changes are smaller.
- Pointing at anything says who and when.
- The score is a sentence, with the bit that mattered.
Avoid: a list of forty events, times as "67:12", kick-off as an event.
Done: you walk in at half past four and know why everyone's cross.
Also: match events, play by play, goals and cards
Stage: half 360
```html
<style>
/*chart*/
</style>
<figure class="u-chart" style="--wide: 34rem"><figcaption>Harbour 2, Tarn End 1, and it took till the 88th</figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const events = [[12, 1, 'goal', 'Okafor, from a corner'], [31, 0, 'card', 'Yellow for Prentice'], [44, 0, 'goal', 'Lindqvist, on the rebound'], [58, 1, 'red', 'Marsh is off, second yellow'], [70, 0, 'swap', 'Adeyemi comes on'], [79, 1, 'swap', 'Hale comes on'], [88, 0, 'goal', 'Adeyemi, with his first touch']], art = { goal: '<circle r="15" fill="#fff" stroke="#17191c" stroke-width="2.5"/><path fill="#17191c" d="m0-7 6.600 5-2.500 8h-8.200l-2.500-8zM-1.500-14h3v7h-3z"/>', card: '<rect x="-7" y="-10" width="14" height="20" rx="2" fill="#f8b62b" stroke="#17191c" stroke-width="2"/>', red: '<rect x="-7" y="-10" width="14" height="20" rx="2" fill="#f2542d" stroke="#17191c" stroke-width="2"/>', swap: '<path fill="none" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="M-6 8V-7M-10-3l4-5 4 5M6-8V7M2 3l4 5 4-5"/>' };
chart(document.querySelector('.u-chart'), 196, w => {
  const x = m => 16 + m / 90 * (w - 32), y = [72, 140];
  return `<path stroke="#17191c" stroke-width="4" d="M${x(0)} 106H${x(90)}"/>${[0, 45, 90].map(m => `<path stroke="#17191c" stroke-width="2" d="M${x(m)} 98v16"/><text x="${x(m)}" y="188" text-anchor="${m ? m > 45 ? 'end' : 'middle' : 'start'}">${m ? m > 45 ? 'Full time' : 'Half time' : 'Kick-off'}</text>`).join('')}` + events.map(([m, side, kind, who]) => `<path stroke="#17191c" stroke-opacity=".35" stroke-width="2" d="M${x(m)} 106V${y[side]}"/><g transform="translate(${x(m)} ${y[side]})" data-tip="${m} minutes. ${who}"><circle r="18" fill="#fff" fill-opacity="0"/>${art[kind]}</g>`).join('');
}, 6);
</script>
```

## Shot map
Where they shot from, and what they should have scored.
> Build the half-time graphic for a women's football broadcast.
- It's half a pitch from above, with the goal at the top.
- A bigger circle was a better chance. A filled one went in.
- The sentence compares the chances with the score.
- Pointing at one names the player and says how likely it was.
Avoid: "xG 1.84" with no explanation, a heat cloud, arrows for every shot.
Done: the pundit points at the big empty circle and groans.
Also: expected goals, chances, pitch map
Stage: half 460
```html
<style>
/*chart*/
</style>
<figure class="u-chart" style="--wide: 30rem"><figcaption>Nine shots, one goal<span>From chances like these you’d usually score two</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const shots = [[.5, .1, .62, 'Bakker', 0], [.42, .16, .38, 'Bakker', 1], [.6, .2, .22, 'Oyelaran', 0], [.33, .3, .1, 'Ito', 0], [.7, .34, .07, 'Oyelaran', 0], [.5, .4, .06, 'Ferreira', 0], [.27, .14, .14, 'Ito', 0], [.55, .62, .03, 'Ferreira', 0], [.66, .11, .26, 'Bakker', 0]];
chart(document.querySelector('.u-chart'), 270, w => {
  const x = n => n * w, y = n => 16 + n * 300;
  return `<path fill="#16794a" d="M0 8h${w}v262H0z"/><g fill="none" stroke="#fff" stroke-width="2"><path d="M${x(.2)} 8v108h${x(.6)}V8M${x(.36)} 8v40h${x(.28)}V8M${x(.4)} 116q${x(.1)} 34 ${x(.2)} 0"/><path stroke-width="6" d="M${x(.43)} 6h${x(.14)}"/></g>${shots.map(([a, b, chance, who, goal]) => `<circle cx="${x(a)}" cy="${y(b)}" r="${8 + Math.sqrt(chance) * 24}" fill="${goal ? '#f8b62b' : '#fff'}" fill-opacity="${goal ? 1 : .25}" stroke="#fff" stroke-width="2.5" data-tip="${who}. ${goal ? 'Goal' : 'No goal'}, scored ${Math.round(chance * 100)} times in 100"/>`).join('')}`;
}, 7);
</script>
```

## Golf scorecard
Circles are good, squares aren't.
> Build the scorecard for a nine-hole course on a hill.
- It uses the marks golfers use: a ring for one under, a box for one over.
- You tap a score in with a glove on.
- The running total is against par, in the words you'd say.
- It opens on the hole you're playing.
Avoid: a leaderboard, red numbers, asking for your handicap first.
Done: the paper card stays in the bag.
Also: golf score, par, round, holes
Stage: half 440
```html
<style>
/*kit*/
/*btn*/
.u-golf { --w: 33rem; } .u-golf .holes { display: grid; grid-template-columns: repeat(9, 1fr); margin: 14px 0; background: #fffaf0; border: 1px solid #17191c; border-radius: 6px; overflow: hidden; } .u-golf .holes button { min-width: 0; padding: 8px 0 10px; font: inherit; color: #17191c; background: none; border: 0; border-left: 1px solid #17191c40; cursor: pointer; } .u-golf .holes button:first-child { border: 0; } .u-golf .holes [aria-pressed="true"] { background: #ffe08a; } .u-golf .holes b { display: grid; place-items: center; width: 28px; height: 28px; margin: 6px auto 0; font-size: 1.125rem; border: 2px solid transparent; } .u-golf .under { border-color: #16794a !important; border-radius: 50%; } .u-golf .two { outline: 2px solid; outline-offset: 2px; } .u-golf .over { border-color: #b0300c !important; } .u-golf .put { display: flex; align-items: center; gap: 10px; white-space: nowrap; } .u-golf .put output { min-width: 1.3em; font-size: 3rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; text-align: center; } .u-golf .put .main { margin-left: auto; }
@media (max-width: 30rem) { .u-golf .holes { grid-template-columns: repeat(5, 1fr); } }
</style>
<section class="u-box u-golf"><h3 role="status"></h3><div class="holes"></div><div class="put"><button type="button" class="u-btn" aria-label="One fewer">−</button><output></output><button type="button" class="u-btn" aria-label="One more">+</button><button type="button" class="u-btn main">Next hole</button></div></section>
<script>
const par = [4, 3, 4, 5, 4, 3, 4, 4, 5], hits = [5, 3, 3, 7, 4], root = document.querySelector('.u-golf'), holes = root.querySelector('.holes'), [less, more, next] = root.querySelectorAll('.put button'); let at = 5;
holes.innerHTML = par.map((p, i) => `<button type="button" aria-label="Hole ${i + 1}, par ${p}"><span>${i + 1}</span><b></b></button>`).join('');
const show = () => { [...holes.children].forEach((b, i) => { const n = hits[i], off = n - par[i], mark = b.lastChild; b.ariaPressed = i === at; mark.textContent = n ?? ''; mark.className = n === undefined || !off ? '' : `${off < 0 ? 'under' : 'over'}${Math.abs(off) > 1 ? ' two' : ''}`; }); root.querySelector('output').textContent = hits[at] ?? par[at]; const total = hits.reduce((sum, n, i) => sum + (n === undefined ? 0 : n - par[i]), 0); root.querySelector('h3').textContent = `Hole ${at + 1}, par ${par[at]}. You’re ${total ? `${Math.abs(total)} ${total > 0 ? 'over' : 'under'}` : 'level'}`; next.textContent = at > 7 ? 'Done' : 'Next hole'; };
const change = by => { hits[at] = Math.max(1, (hits[at] ?? par[at]) + by); show(); }; less.addEventListener('click', () => change(-1)); more.addEventListener('click', () => change(1)); next.addEventListener('click', () => { hits[at] ??= par[at]; at = Math.min(8, at + 1); show(); }); holes.addEventListener('click', event => { at = [...holes.children].indexOf(event.target.closest('button')); show(); }); show();
</script>
```

## Bowling scorecard
Ten frames, and the maths done for you.
> Build the overhead score screen for a bowling alley.
- You knock pins down and it does the adding, bonuses and all.
- A strike is an X and a spare is a slash, as on every screen since 1970.
- A frame stays blank until its score is certain.
- It tells you what you could still get.
Avoid: an animation of a turkey, explaining the rules, a score that goes back down.
Done: nobody argues about frame seven.
Also: ten-pin, frames, strike, spare
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-bowl { --w: 34rem; } .u-bowl ol { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin: 14px 0; } .u-bowl li { min-height: 74px; background: #fff; border: 1px solid #17191c; border-radius: 4px; color: #17191c; } .u-bowl li.now { box-shadow: 0 0 0 3px #f8b62b, 0 0 0 4px #17191c; } .u-bowl li p { display: flex; justify-content: flex-end; border-bottom: 1px solid; min-height: 30px; } .u-bowl li p i { font-style: normal; display: grid; place-items: center; width: 28px; font-weight: 750; border-left: 1px solid; } .u-bowl li b { display: block; padding: 6px 0; font-size: 1.5rem; line-height: 1.2; text-align: center; letter-spacing: -.04em; } .u-bowl .pins { display: flex; flex-wrap: wrap; gap: 6px; } .u-bowl .pins .u-btn { --pad: 0; flex: 1 1 42px; }
@media (max-width: 26rem) { .u-bowl ol { gap: 4px; } .u-bowl li p i { width: 24px; } }
</style>
<section class="u-box u-bowl"><h3 role="status"></h3><ol></ol><div class="pins" role="group" aria-label="Pins knocked down"></div></section>
<script>
let rolls = [10, 7, 3, 6, 2, 10, 10, 4]; const root = document.querySelector('.u-bowl'), pins = root.querySelector('.pins');
const read = () => { const frames = []; let i = 0, total = 0; for (let f = 0; f < 10; f++) { const [a, b, c] = rolls.slice(i), strike = a === 10, spare = !strike && a + b === 10, need = strike || spare ? 3 : 2, sure = rolls.length >= i + need, last = f === 9; if (sure) total += a + b + (need > 2 ? c : 0); frames.push({ throws: last ? rolls.slice(i, i + need) : strike ? [10] : rolls.slice(i, i + 2), sum: sure ? total : '', full: last ? sure : strike || b !== undefined, start: i }); i += strike ? 1 : 2; } return frames; };
const mark = (t, k) => t[k] === 10 && (!k || t[k - 1] === 10 || t[k - 1] + t[k - 2] === 10) ? 'X' : k && t[k] + t[k - 1] === 10 && t[k - 1] !== 10 && k < 2 ? '/' : t[k] || '–';
const show = () => { const frames = read(), at = frames.findIndex(f => !f.full), now = frames[at], had = now?.throws ?? [], up = !now ? -1 : had.length === 1 && had[0] < 10 ? 10 - had[0] : had.length === 2 && at === 9 && had[1] < 10 && had[0] === 10 ? 10 - had[1] : 10; root.querySelector('ol').innerHTML = frames.map((f, i) => `<li class="${i === at ? 'now' : ''}"><p>${f.throws.map((_, k) => `<i>${mark(f.throws, k)}</i>`).join('')}</p><b>${f.sum}</b></li>`).join(''); pins.innerHTML = (now ? Array.from({ length: 11 }, (_, n) => `<button type="button" class="u-btn" ${n > up ? 'disabled' : ''}>${n}</button>`).join('') : '') + '<button type="button" class="u-btn" style="flex-basis: 100%">Undo</button>'; root.querySelector('h3').textContent = now ? `Frame ${at + 1}, ${up} ${up === 1 ? 'pin' : 'pins'} standing` : `${frames[9].sum}. Shoes back, please`; };
pins.addEventListener('click', event => { const word = event.target.textContent; if (!event.target.matches('button')) return; word === 'Undo' ? rolls.pop() : rolls.push(+word); show(); }); show();
</script>
```

## Darts checkout
What do I need?
> Build the screen above a dartboard in a working men's club.
- You put in what's left and it shows the way out on a drawn board.
- The route ends on a double, because that's the rule.
- The beds you need are lit, in the order you throw.
- If you can't get out in three, it says so and sets you up.
Avoid: a table of finishes, a photo of a board, sound effects.
Done: they stop doing sums and throw.
Also: dartboard, out shot, finish, score calculator
Stage: half 480
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-darts { --w: 34rem; display: grid; grid-template-columns: 1.15fr 1fr; gap: 22px; align-items: center; } .u-darts .left { font-size: 1.25rem; font-weight: 700; } .u-darts .set { display: flex; gap: 8px; margin: 6px 0 16px; } .u-darts .set input { width: 92px; min-height: 58px; font-size: 2rem; font-weight: 850; letter-spacing: -.05em; } .u-darts .set .u-btn { --pad: 14px; } .u-darts li { padding: 5px 0; font-size: 1.5rem; font-weight: 800; letter-spacing: -.04em; } .u-darts li::before { content: counter(list-item) ". "; font-weight: 400; } .u-darts svg text { font: 700 15px var(--u-font); text-anchor: middle; }
@media (max-width: 30rem) { .u-darts { grid-template-columns: 1fr; } }
</style>
<section class="u-box u-darts"><svg viewBox="-128 -128 256 256" aria-hidden="true"></svg><div><label class="left" for="need">Left to get</label><div class="set"><button type="button" class="u-btn" aria-label="Ten fewer">−</button><input id="need" class="u-input" inputmode="numeric" value="121"><button type="button" class="u-btn" aria-label="Ten more">+</button></div><ol role="status"></ol></div></section>
<script>
const ring = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5], beds = [['T', 3], ['', 1], ['D', 2]].flatMap(([k, by]) => ring.toSorted((a, b) => b - a).map(n => [k + n, n * by])).concat([['25', 25], ['Bull', 50]]), root = document.querySelector('.u-darts'), field = root.querySelector('input'), names = { T: 'Treble ', D: 'Double ' };
const out = n => { const doubles = beds.filter(b => b[0][0] === 'D' || b[0] === 'Bull'), end = m => doubles.find(d => d[1] === m); if (end(n)) return [end(n)]; for (const a of beds) if (end(n - a[1])) return [a, end(n - a[1])]; for (const a of beds) for (const b of beds) if (end(n - a[1] - b[1])) return [a, b, end(n - a[1] - b[1])]; };
const bed = (i, r1, r2, fill) => { const a = (i * 18 - 99) * Math.PI / 180, b = a + Math.PI / 10, p = (t, r) => `${Math.cos(t) * r} ${Math.sin(t) * r}`; return `<path fill="${fill}" d="M${p(a, r1)}L${p(a, r2)}A${r2} ${r2} 0 0 1 ${p(b, r2)}L${p(b, r1)}A${r1} ${r1} 0 0 0 ${p(a, r1)}z"/>`; };
const show = () => {
  const n = parseInt(field.value) || 0, way = n > 1 && n <= 170 ? out(n) : null, lit = new Set(way?.map(w => w[0]));
  root.querySelector('svg').innerHTML = `<circle r="126" fill="#17191c"/><g stroke="#17191c" stroke-width="1">${ring.map((num, i) => { const [a, b] = i % 2 ? ['#fffaf0', '#16794a'] : ['#3a3f45', '#b0300c'], one = k => lit.has(k + num) ? '#f8b62b' : k ? b : a; return bed(i, 16, 56, one('')) + bed(i, 56, 68, one('T')) + bed(i, 68, 94, one('')) + bed(i, 94, 106, one('D')); }).join('')}<circle r="16" fill="${lit.has('25') ? '#f8b62b' : '#16794a'}"/><circle r="8" fill="${lit.has('Bull') ? '#f8b62b' : '#b0300c'}"/></g>${ring.map((num, i) => { const a = (i * 18 - 90) * Math.PI / 180; return `<text x="${Math.cos(a) * 116}" y="${Math.sin(a) * 116 + 5}" fill="#fff">${num}</text>`; }).join('')}`;
  root.querySelector('ol').innerHTML = way ? way.map(([k]) => `<li>${(names[k[0]] ?? '') + k.replace(/^[TD]/, '')}</li>`).join('') : `<p>${n > 170 ? 'Not in three. Aim for treble 20.' : 'You can’t finish on that. Leave an even number.'}</p>`;
};
field.addEventListener('input', show); root.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => { field.value = Math.max(2, Math.min(501, (parseInt(field.value) || 0) + (i ? 10 : -10))); show(); })); show();
</script>
```

## Lap times
Where the race was won.
> Build the after-race page for a karting track.
- Laps are drawn against your own average: above is quicker, below is slower.
- Your best lap is filled in and named.
- The sentence says what happened, not just the total.
- Each lap's time is a point away.
Avoid: a table of thirty times to a thousandth, your lap in a stranger's colour, "Personal best!" fireworks.
Done: they can see that lap 6 was the spin.
Also: splits, stopwatch laps, race analysis
Stage: half 420
```html
<style>
/*chart*/
</style>
<figure class="u-chart" style="--wide: 34rem"><figcaption>Quickest on lap 9, after the spin on lap 5<span>Up is faster than your average of 47.9 seconds</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const laps = [49.2, 48.1, 47.4, 47.2, 52.6, 48.3, 47.1, 46.9, 46.2, 46.6, 47.3], mean = laps.reduce((a, b) => a + b) / laps.length, best = Math.min(...laps);
chart(document.querySelector('.u-chart'), 256, w => {
  const step = w / laps.length, y0 = 104, tall = s => (mean - s) * 28;
  return `${laps.map((s, i) => { const h = tall(s); return `<rect x="${i * step + 3}" y="${h > 0 ? y0 - h : y0}" width="${step - 6}" height="${Math.abs(h)}" fill="${s === best ? '#f8b62b' : h > 0 ? '#2f55e0' : '#fff'}" stroke="#17191c" stroke-width="1.5"/><rect x="${i * step}" y="44" width="${step}" height="190" fill="#fff" fill-opacity="0" data-tip="Lap ${i + 1}, ${s.toFixed(1)} seconds"/><text x="${(i + .5) * step}" y="${h > 0 ? y0 + 20 : y0 - 8}" text-anchor="middle" style="font-weight: 650">${i + 1}</text>`; }).join('')}<path stroke="#17191c" stroke-width="2" d="M0 ${y0}H${w}"/>`;
}, 8);
</script>
```

## Pace calculator
Two out of three gets you the third.
> Build the pace tool for people training for their first half marathon.
- Distance and pace are sliders, and the finish time is the headline.
- You can also set the time you want and get the pace.
- It says what that feels like, and when you'll cross the line.
- The splits you'd write on your hand are underneath.
Avoid: three empty boxes and a Calculate button, "min/km" with no example, decimals of a minute.
Done: they set off slower than they wanted to, and finish.
Also: running calculator, splits, marathon time
Stage: half 480
```html
<style>
/*kit*/
/*range*/
.u-pace { --w: 32rem; } .u-pace .u-big { margin-bottom: 4px; } .u-pace label { display: flex; justify-content: space-between; margin-top: 14px; font-weight: 700; } .u-pace ol { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 14px; border: 1px solid; border-radius: 6px; } .u-pace ol li { padding: 8px 7px; border-left: 1px solid; } .u-pace ol li:first-child { border: 0; } .u-pace ol b { display: block; font-size: 1.125rem; letter-spacing: -.05em; }
</style>
<section class="u-box u-pace"><p class="u-big"></p><p role="status"></p><label for="far"><span>How far</span><output></output></label><div class="u-range"><input id="far" type="range" min="5" max="42" value="21"></div><label for="fast"><span>How fast</span><output></output></label><div class="u-range"><input id="fast" type="range" min="240" max="540" step="5" value="390"></div><ol></ol></section>
<script>
/*clock-js*/
const pace = document.querySelector('.u-pace'), [far, fast] = pace.querySelectorAll('input'), [km, per] = pace.querySelectorAll('output'), long = s => s < 3600 ? clock(s) : `${Math.floor(s / 3600)}:${clock(s % 3600).padStart(5, '0')}`;
const show = () => { const d = +far.value === 21 ? 21.1 : +far.value === 42 ? 42.2 : +far.value, s = 660 - fast.value - 0, each = Math.max(180, s), all = d * each, feel = each < 270 ? 'You won’t be able to talk.' : each < 330 ? 'You’ll manage a few words.' : each < 400 ? 'You can chat, just about.' : 'You can chat all the way round.', at = new Date(2026, 3, 12, 9, 30, all); pace.querySelector('.u-big').textContent = long(all); pace.querySelector('[role]').textContent = `Start at 09:30 and you’re done by ${at.toTimeString().slice(0, 5)}. ${feel}`; km.textContent = d === 21.1 ? 'A half marathon' : d === 42.2 ? 'A marathon' : `${d} km`; per.textContent = `${clock(each)} for each km`; pace.querySelector('ol').innerHTML = [.25, .5, .75, 1].map(p => `<li>${Math.round(d * p * 10) / 10} km<b>${long(all * p)}</b></li>`).join(''); for (const i of [far, fast]) i.parentNode.style.setProperty('--at', (i.value - i.min) / (i.max - i.min)); };
for (const i of [far, fast]) i.addEventListener('input', show); show();
</script>
```

## Elevation profile
The hill, before you meet it.
> Build the climb chart for a cycling club's Sunday route.
- It's the shape of the ride, and the steep bits are darker.
- Pointing anywhere says how far in, how high, and how steep it is there.
- The café is marked, and so is the last climb.
- It names the worst bit in a sentence.
Avoid: a stretched-out chart that makes a bump look like an Alp, metres with no distance.
Done: people save something for the last hill.
Also: route profile, gradient, climb, hills
Stage: half 420
```html
<style>
/*chart*/
</style>
<figure class="u-chart" style="--wide: 36rem"><figcaption>It’s all fine until 38 km<span>Then two kilometres at one in eight</span></figcaption><svg></svg></figure>
<script>
/*tips-js*/
/*chart-js*/
const road = [[0, 40], [4, 62], [8, 130], [11, 210], [14, 190], [18, 96], [22, 74], [26, 118], [30, 160], [34, 92], [38, 80], [40, 330], [43, 290], [48, 120], [52, 40]], high = km => { const i = Math.max(1, road.findIndex(p => p[0] >= km)), [a, b] = [road[i - 1], road[i]], t = (km - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * t * t * (3 - 2 * t); };
chart(document.querySelector('.u-chart'), 230, w => {
  const x = km => km / 52 * w, y = m => 190 - m * .4, steps = Array.from({ length: 52 }, (_, i) => i);
  return steps.map(k => { const rise = Math.round((high(k + 1) - high(k)) / 10), fill = rise > 9 ? '#b0300c' : rise > 3 ? '#f2542d' : rise > 1 ? '#f8b62b' : '#fff'; return `<path fill="${fill}" stroke="${fill}" d="M${x(k)} 190V${y(high(k))}L${x(k + .5)} ${y(high(k + .5))}L${x(k + 1)} ${y(high(k + 1))}V190z"/><rect x="${x(k)}" y="44" width="${x(1)}" height="146" fill="#fff" fill-opacity="0" data-tip="${k} km, ${Math.round(high(k))} m high${rise > 1 ? `, up ${rise}%` : rise < -1 ? ', downhill' : ''}"/>`; }).join('') + `<path fill="none" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="M${Array.from({ length: 105 }, (_, i) => `${x(i / 2)} ${y(high(i / 2))}`).join('L')}"/><path stroke="#17191c" stroke-width="2" d="M0 190H${w}M${x(22)} ${y(74)}V126"/><rect x="${x(22) - 27}" y="102" width="54" height="25" rx="4" fill="#17191c"/><text x="${x(22)}" y="119" text-anchor="middle" style="fill: #fff; font-weight: 650">Cake</text>${[0, 20, 40].map(k => `<text x="${x(k)}" y="214">${k} km</text>`).join('')}`;
}, 38);
</script>
```

## Medal table
Gold first, then an argument.
> Build the results board for a primary school's sports day.
- Four houses, with their medals stacked up as real discs.
- You can count by golds or by points, and the order changes when you do.
- Winning a race adds a disc, and it lands.
- Last place still looks like a place.
Avoid: flags, a table of numbers, trophies with sparkle.
Done: Year 3 are pointing at it from the back.
Also: leaderboard, results, podium, school houses
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-medals { --w: 32rem; } .u-medals .pick { display: flex; gap: 8px; margin: 12px 0 8px; } .u-medals li { display: grid; grid-template-columns: 5rem 1fr auto; gap: 14px; align-items: center; min-height: 62px; border-top: 1px solid var(--u-line); } .u-medals li b { font-size: 1.25rem; letter-spacing: -.03em; } .u-medals li b:last-child { font-size: 2.25rem; font-weight: 850; letter-spacing: -.05em; } .u-medals span { display: flex; flex-wrap: wrap; row-gap: 4px; padding-left: 12px; } .u-medals i { width: 32px; height: 32px; margin-left: -12px; background: var(--k); border: 2px solid #17191c; border-radius: 50%; box-shadow: inset 0 0 0 4px var(--k), inset 0 0 0 5px #17191c60; } .u-medals .new { animation: land .3s; } @keyframes land { from { translate: 0 -40px; opacity: 0; } }
</style>
<section class="u-box u-medals"><h3 role="status"></h3><div class="pick"><button type="button" class="u-btn" aria-pressed="true">Most golds</button><button type="button" class="u-btn" aria-pressed="false">Most points</button></div><ol></ol><button type="button" class="u-btn main">Next race</button></section>
<script>
const inks = ['#f8b62b', '#cfd4da', '#c98a52'], houses = [['Oak', [3, 1, 1]], ['Elm', [2, 5, 2]], ['Ash', [2, 1, 4]], ['Yew', [1, 1, 1]]], races = [['Yew', 'Oak', 'Elm'], ['Elm', 'Ash', 'Yew'], ['Ash', 'Elm', 'Oak']], root = document.querySelector('.u-medals'), pick = [...root.querySelectorAll('.pick button')], next = root.querySelector('.main'); let by = 0, ran = 0;
const points = m => m[0] * 3 + m[1] * 2 + m[2], show = fresh => { const order = houses.toSorted(([, a], [, b]) => by ? points(b) - points(a) : b[0] - a[0] || b[1] - a[1] || b[2] - a[2]); root.querySelector('ol').innerHTML = order.map(([name, m]) => `<li><b>${name}</b><span role="img" aria-label="${m[0]} gold, ${m[1]} silver, ${m[2]} bronze">${m.map((n, k) => Array.from({ length: n }, (_, i) => `<i class="${fresh?.[k] === name && i === n - 1 ? 'new' : ''}" style="--k: ${inks[k]}"></i>`).join('')).join('')}</span><b>${by ? points(m) : m[0]}</b></li>`).join(''); root.querySelector('h3').textContent = `${order[0][0]} are winning`; pick.forEach((b, i) => { b.ariaPressed = i === by; }); };
pick.forEach((b, i) => b.addEventListener('click', () => { by = i; show(); })); next.addEventListener('click', () => { const race = races[ran++ % races.length]; race.forEach((name, k) => { houses.find(h => h[0] === name)[1][k]++; }); show(race); }); show();
</script>
```

## Head to head
Two players, one question.
> Build the comparison a tennis site shows before a final.
- Every line is one bar with two ends, so the longer side wins it.
- The lines are questions a fan would ask, not column names.
- The better side is solid and the other is an outline.
- It finishes with who won the last time they met.
Avoid: two tables side by side, radar charts, twenty statistics.
Done: they've picked a side by the time the coin is tossed.
Also: player comparison, versus, matchup, statistics
Stage: half 460
```html
<style>
/*kit*/
.u-versus { --w: 33rem; } .u-versus header { display: grid; grid-template-columns: 1fr auto 1fr; align-items: end; gap: 12px; padding-bottom: 12px; border-bottom: 3px solid; } .u-versus header h3 { font-size: 1.75rem; line-height: .95; } .u-versus header h3:last-child { text-align: right; } .u-versus li { padding: 11px 0; border-bottom: 1px solid var(--u-line); } .u-versus li p { text-align: center; } .u-versus li div { display: grid; grid-template-columns: 3rem 1fr 1fr 3rem; align-items: center; gap: 4px; } .u-versus li b { font-size: 1.25rem; font-weight: 800; letter-spacing: -.04em; } .u-versus li b:last-child { text-align: right; } .u-versus li i { width: var(--n); height: 18px; background: var(--k); border: 2px solid; border-radius: 3px; } .u-versus li i:nth-of-type(1) { justify-self: end; } .u-versus > p { margin-top: 12px; }
</style>
<section class="u-box u-versus"><header><h3>Amara Nkemelu</h3><span>v</span><h3>Lotte Brandt</h3></header><ul></ul><p>Brandt won in Ghent in October. It took her three hours.</p></section>
<script>
const lines = [['How often does her first serve go in?', 71, 58, '%'], ['Points won when she comes to the net', 62, 74, '%'], ['Break points saved', 49, 66, '%'], ['Matches won this year', 41, 38, '']];
document.querySelector('.u-versus ul').innerHTML = lines.map(([what, a, b, unit]) => { const most = Math.max(a, b); return `<li><p>${what}</p><div><b>${a}${unit}</b><i style="--n: ${a / most * 100}%; --k: ${a > b ? '#f8b62b' : 'transparent'}"></i><i style="--n: ${b / most * 100}%; --k: ${b > a ? '#f8b62b' : 'transparent'}"></i><b>${b}${unit}</b></div></li>`; }).join('');
</script>
```

## Interval timer
Go, rest, go.
> Build the timer that a circuits class can see from the floor.
- The whole panel changes between work and rest, so you know without reading.
- The number is as big as the screen allows.
- It says what's next before you need to know.
- Three short beeps before each change, and they can be turned off.
Avoid: a ring with small numbers in the middle, a settings screen first, motivational quotes.
Done: twelve people on the floor all stop at the same time.
Also: hiit timer, tabata, circuit training, workout timer
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-circuit { padding: 20px; color: var(--on); background: var(--k); border: 2px solid #17191c; border-radius: var(--u-r-panel); transition: background-color .15s; } .u-circuit h3 { font-size: 2.5rem; } .u-circuit .num { font-size: clamp(8rem, 48vw, 12rem); line-height: .8; font-weight: 850; letter-spacing: -.07em; margin: 22px 0 26px -4px; } .u-circuit .rounds { display: flex; gap: 5px; margin: 14px 0; } .u-circuit .rounds i { flex: 1; height: 12px; border: 2px solid; border-radius: 3px; } .u-circuit .rounds .on { background: currentColor; } .u-circuit .acts { display: flex; gap: 8px; }
</style>
<section class="u-box u-circuit"><h3></h3><p class="num" role="timer"></p><p class="next"></p><div class="rounds" role="img"></div><div class="acts"><button type="button" class="u-btn">Start</button><button type="button" class="u-btn" aria-pressed="true">Beeps</button></div></section>
<script>
/*note-js*/
const moves = ['Squats', 'Press-ups', 'Star jumps', 'Plank', 'Lunges', 'Rope'], root = document.querySelector('.u-circuit'), [go, beeps] = root.querySelectorAll('.acts button'); let step = 0, left = 40, timer;
const show = () => { const work = step % 2 === 0, at = step >> 1, done = at >= moves.length; root.style.cssText = done ? '--k: #16794a; --on: #fff' : work ? '--k: #f2542d; --on: #17191c' : '--k: #8ecbf5; --on: #17191c'; root.querySelector('h3').textContent = done ? 'That’s it' : work ? moves[at] : 'Rest'; root.querySelector('.num').textContent = done ? '0' : left; root.querySelector('.next').textContent = done ? 'Lie down for a bit.' : work ? moves[at + 1] ? `Then rest, then ${moves[at + 1].toLowerCase()}` : 'Last one' : `Next: ${moves[at + 1]?.toLowerCase()}`; const bar = root.querySelector('.rounds'); bar.ariaLabel = `Round ${Math.min(at + 1, moves.length)} of ${moves.length}`; bar.innerHTML = moves.map((_, i) => `<i class="${i < at || i === at && !work ? 'on' : ''}"></i>`).join(''); };
const tick = () => { left--; if (left < 4 && left > 0 && beeps.ariaPressed === 'true') note(880, { length: .15, kind: 'square', loud: .08 }); if (left < 1) { step++; if (step === moves.length * 2 - 1) step++; left = step % 2 ? 15 : 40; if (beeps.ariaPressed === 'true') note(1320, { length: .4, kind: 'square', loud: .08 }); if (step >= moves.length * 2) { clearInterval(timer); timer = 0; go.textContent = 'Again'; } } show(); };
go.addEventListener('click', () => { if (step >= moves.length * 2) { step = 0; left = 40; } if (timer) { clearInterval(timer); timer = 0; } else timer = setInterval(tick, 1000); go.textContent = timer ? 'Pause' : 'Carry on'; show(); }); beeps.addEventListener('click', () => { beeps.ariaPressed = beeps.ariaPressed !== 'true'; }); show();
</script>
```

## Gym log
What did I lift last time?
> Build the lifting diary for someone with chalk on their hands.
- Last time's numbers are already there. You only change what changed.
- A set is done with one press, and the next one comes up.
- If you beat last time, it says by how much.
- Weights go up in the steps the plates come in.
Avoid: typing on a phone keyboard, a 1RM estimate, charts between sets.
Done: they add 2.5 kg every week and never look it up.
Also: workout log, sets and reps, strength training, exercise tracker
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-gym .set { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 14px 0; } .u-gym .set > div { padding: 12px; color: #17191c; background: #fff; border: 1px solid #17191c; border-radius: var(--u-r-panel); } .u-gym .set output { display: block; margin: 4px 0 12px; font-size: 3.25rem; line-height: 1; font-weight: 850; letter-spacing: -.06em; } .u-gym .set div div { display: flex; gap: 6px; } .u-gym .set .u-btn { --pad: 0; flex: 1; } .u-gym .main { width: 100%; min-height: 56px; font-size: 1.125rem; } .u-gym ol { margin-top: 10px; } .u-gym li { display: flex; justify-content: space-between; padding: 9px 0; border-bottom: 1px solid var(--u-line); } .u-gym li b { font-weight: 750; }
</style>
<section class="u-box u-gym"><h3>Deadlift</h3><p role="status"></p><div class="set"><div><span>Weight</span><output></output><div><button type="button" class="u-btn" aria-label="2.5 kg lighter">−</button><button type="button" class="u-btn" aria-label="2.5 kg heavier">+</button></div></div><div><span>Times</span><output></output><div><button type="button" class="u-btn" aria-label="One fewer">−</button><button type="button" class="u-btn" aria-label="One more">+</button></div></div></div><button type="button" class="u-btn main"></button><ol></ol></section>
<script>
const last = [[80, 5], [80, 5], [80, 4]], done = [[82.5, 5]], root = document.querySelector('.u-gym'), [kg, reps] = root.querySelectorAll('output'), main = root.querySelector('.main'); let now = [82.5, 5];
const show = () => { kg.textContent = now[0]; reps.textContent = now[1]; const n = done.length, all = done.reduce((s, [a, b]) => s + a * b, 0) - last.slice(0, n).reduce((s, [a, b]) => s + a * b, 0); root.querySelector('[role]').textContent = n > 2 ? `That’s the lot. ${all > 0 ? `${all} kg more than last week` : 'Same again next week'}.` : `Set ${n + 1} of 3. Last week you did ${last[n][0]} kg, ${last[n][1]} times.`; main.textContent = n > 2 ? 'On to rows' : 'Done that set'; main.disabled = n > 2; root.querySelector('ol').innerHTML = done.map(([a, b], i) => { const more = a * b - last[i][0] * last[i][1]; return `<li><b>${a} kg × ${b}</b><span>${more > 0 ? 'better than last week' : more < 0 ? 'a bit less' : 'the same'}</span></li>`; }).join(''); };
root.querySelectorAll('.set button').forEach((b, i) => b.addEventListener('click', () => { const k = i >> 1; now[k] = Math.max(k ? 1 : 20, now[k] + (i % 2 ? 1 : -1) * (k ? 1 : 2.5)); show(); })); main.addEventListener('click', () => { done.push([...now]); show(); }); show();
</script>
```

## Plate calculator
Which discs go on each side.
> Build the bar loader for a gym with mismatched plates.
- You choose the weight and the bar loads itself, one side drawn.
- The plates are the right size and colour against each other.
- It says it in words too: "a 20 and a 5 each side".
- If the gym hasn't got the plates, it gives the nearest you can make.
Avoid: a sum, both sides drawn, pounds and kilos mixed up.
Done: nobody lifts a lopsided bar.
Also: barbell loader, weight plates, gym calculator
Stage: half 420
```html
<style>
/*kit*/
/*range*/
.u-plates { --w: 33rem; } .u-plates svg { height: 170px; } .u-plates text { font: 800 16px var(--u-font); text-anchor: middle; fill: #17191c; } .u-plates p:not(.u-big) { min-height: 1.4em; margin: 4px 0; font-size: 1.125rem; }
</style>
<section class="u-box u-plates"><p class="u-big"></p><svg preserveAspectRatio="xMinYMid meet" viewBox="0 0 330 170" aria-hidden="true"></svg><p role="status"></p><div class="u-range"><input type="range" min="20" max="180" step="2.5" value="107.5" aria-label="Weight"></div></section>
<script>
const discs = [[20, 160, 30, '#2f55e0', '#fff'], [15, 136, 28, '#f8b62b', '#17191c'], [10, 112, 26, '#16794a', '#fff'], [5, 82, 24, '#fff', '#17191c'], [2.5, 62, 34, '#f2542d', '#17191c'], [1.25, 48, 38, '#cfd4da', '#17191c']], root = document.querySelector('.u-plates'), slider = root.querySelector('input');
const show = () => {
  const total = +slider.value; let left = (total - 20) / 2, x = 74; const on = []; for (const d of discs) while (left >= d[0]) { on.push(d); left -= d[0]; }
  root.querySelector('svg').innerHTML = `<g stroke="#17191c" stroke-width="2.5"><path fill="#8b9097" d="M0 78h330v14H0z"/><path fill="#cfd4da" d="M58 66h14v38H58z"/>${on.map(([n, tall, wide, fill, ink]) => { const at = x; x += wide + 2; return `<rect x="${at}" y="${85 - tall / 2}" width="${wide}" height="${tall}" rx="5" fill="${fill}"/><text x="${at + wide / 2}" y="91" stroke="none" style="fill: ${ink}">${n}</text>`; }).join('')}<path fill="#17191c" d="M${x + 1} 68h10v34h-10z"/></g>`;
  const count = [...new Set(on.map(d => d[0]))].map(n => { const many = on.filter(d => d[0] === n).length; return many > 1 ? `${['', '', 'two', 'three', 'four'][many]} ${n}s` : `a ${n}`; }); root.querySelector('.u-big').textContent = `${total} kg`; root.querySelector('[role]').textContent = on.length ? `Put ${new Intl.ListFormat('en-GB').format(count)} on each side.` : 'Just the bar. It’s 20 kg on its own.'; slider.parentNode.style.setProperty('--at', (total - 20) / 160);
};
slider.addEventListener('input', show); show();
</script>
```

## Piste status
What's open, and is it any good?
> Build the snow report for a small ski hill with five runs.
- Runs keep the shapes and colours painted on the poles.
- Open or shut is a word, and so is what the snow's like.
- The mountain is drawn, with shut runs dashed.
- It says when the wind might close the top lift.
Avoid: a table of lift numbers, "Conditions: Good", a weather widget.
Done: a beginner doesn't end up on a black.
Also: ski report, slopes, lifts, trail status
Stage: half 540
```html
<style>
/*kit*/
.u-pistes { --w: 33rem; } .u-pistes svg.hill { margin: 12px 0 4px; border: 1px solid #17191c; border-radius: var(--u-r-panel); } .u-pistes li button { display: grid; grid-template-columns: 26px 1fr auto; gap: 12px; align-items: center; width: 100%; min-height: 44px; padding: 4px 6px; font: inherit; text-align: left; color: inherit; background: none; border: 0; border-bottom: 1px solid var(--u-line); cursor: pointer; } .u-pistes li button:is(:hover, :focus-visible) { background: var(--u-ground); } .u-pistes li i { width: 22px; height: 22px; background: var(--k); border: 2px solid #17191c; border-radius: 50%; } .u-pistes li .shut { opacity: .75; } .u-pistes li .shut b { text-decoration: line-through; }
</style>
<section class="u-box u-pistes"><h3>Four open, and the top might shut at three</h3><svg class="hill" viewBox="0 0 440 190" aria-hidden="true"></svg><ul></ul></section>
<script>
const runs = [['Nursery', '#16794a', 'M150 118Q130 150 96 172', 'Soft and slow'], ['Long Way Down', '#2f55e0', 'M226 30Q150 60 170 108T140 174', 'Groomed last night'], ['Chapel', '#2f55e0', 'M236 34Q240 90 214 120T206 174', 'A bit icy before 11'], ['The Drop', '#b0300c', 'M250 34Q300 80 280 118T300 174', 'Deep on the left'], ['Widow', '#17191c', 'M258 32Q352 78 340 120T372 174', '']], root = document.querySelector('.u-pistes'); let on;
const show = () => { root.querySelector('.hill').innerHTML = `<path fill="#8ecbf5" d="M0 0h440v190H0z"/><path fill="#fff" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" d="M-4 194V130L70 84l50 26L236 18l66 50 40-18 104 92v52z"/><path fill="none" stroke="#17191c" stroke-width="1.5" d="M60 172 236 30"/><path fill="#16794a" stroke="#17191c" stroke-width="1.5" d="m30 172 12-30 12 30zM392 174l12-32 12 32zM364 118l8-22 8 22z"/>${runs.map(([, k, d, snow], i) => `<path fill="none" stroke-linecap="round" stroke="${k}" stroke-width="${on === i ? 11 : 5}" ${snow ? '' : 'stroke-dasharray="2 11"'} d="${d}"/>`).join('')}`; };
root.querySelector('ul').innerHTML = runs.map(([name, k, , snow]) => `<li><button type="button" class="${snow ? '' : 'shut'}" style="--k: ${k}"><i></i><b>${name}</b><span>${snow || 'Shut, too windy'}</span></button></li>`).join('');
root.querySelectorAll('li button').forEach((b, i) => { for (const type of ['pointerenter', 'focus', 'click']) b.addEventListener(type, () => { on = i; show(); }); }); show();
</script>
```

## Surf report
Is it worth getting up for?
> Build the morning report for a cold beach.
- The answer comes first, as advice from someone who'd know.
- The wave is drawn at its real height next to a person.
- The best two hours are picked out of the day.
- Wind says whether it helps: blowing out to sea is good.
Avoid: a table of swell periods, stars, a tropical photo.
Done: they turn the alarm off, or they don't.
Also: wave height, swell, tide, sea conditions
Stage: half 500
```html
<style>
/*kit*/
.u-surf { --w: 33rem; } .u-surf h3 { font-size: 2rem; } .u-surf svg { margin: 12px 0 10px; border: 1px solid #17191c; border-radius: var(--u-r-panel); } .u-surf text { font: 750 19px var(--u-font); } .u-surf .day { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; } .u-surf .day button { min-width: 0; min-height: 52px; padding: 4px 0; font: inherit; color: #17191c; background: var(--k); border: 1px solid #17191c; border-radius: 5px; cursor: pointer; } .u-surf .day [aria-pressed="true"] { box-shadow: 0 0 0 2px var(--u-tint), 0 0 0 5px #17191c; } .u-surf .day b { display: block; font-size: 1.125rem; }
</style>
<section class="u-box u-surf"><h3 role="status"></h3><svg viewBox="0 0 440 170" aria-hidden="true"></svg><div class="day" role="group" aria-label="Time of day"></div></section>
<script>
const hours = [[6, .7, 1, 'Too small. Stay in bed'], [8, 1.1, 1, 'Worth it if you’re awake'], [10, 1.6, 1, 'Go. This is the one'], [12, 1.7, 1, 'Still good, but busy'], [14, 1.5, 0, 'The wind’s turned. It’s a mess'], [16, 1.2, 0, 'Choppy. Fine for a splash'], [18, .8, 0, 'Flat and cold']], root = document.querySelector('.u-surf'), day = root.querySelector('.day'); let at = 2;
day.innerHTML = hours.map(([h, m, clean]) => `<button type="button" aria-label="${h}:00, ${m} metres" style="--k: ${m > 1.4 && clean ? '#f8b62b' : clean ? '#fff' : '#dfe3ea'}">${String(h).padStart(2, '0')}<b>${m}</b></button>`).join('');
const show = () => { const [, m, clean, say] = hours[at], top = 146 - m * 58, wob = clean ? 0 : 5; root.querySelector('h3').textContent = say; root.querySelector('svg').innerHTML = `<path fill="#cde9fc" d="M0 0h440v170H0z"/><path fill="#2f55e0" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="M-4 174V${146 - wob}Q90 ${146 + wob} 150 ${118 - wob}T250 ${top}q46-8 62 24-34-16-46 8-12 26 26 ${146 - top - 36}Q370 150 444 ${146 + wob}V174z"/><path fill="#fff" stroke="#17191c" stroke-width="2.5" d="M250 ${top}q46-8 62 24-10-6-20-5-12-14-42-19z"/><g stroke="#17191c" stroke-width="2.5"><circle cx="388" cy="52" r="10" fill="#e3ad82"/><path fill="#17191c" d="M378 66h20v44h-5v36h-10v-36h-5z"/></g><path stroke="#17191c" stroke-width="2" d="M348 ${top}V146M342 ${top}h12M342 146h12"/><text x="336" y="${(top + 146) / 2 + 6}" text-anchor="end">${m} m</text><path fill="none" stroke="#17191c" stroke-width="4" stroke-linejoin="round" d="${clean ? 'M96 34H34m12-11L34 34l12 11' : 'M34 34h62M84 23l12 11-12 11'}"/><text x="34" y="70">${clean ? 'Wind helping' : 'Wind against'}</text>`; [...day.children].forEach((b, i) => { b.ariaPressed = i === at; }); };
day.addEventListener('click', event => { const i = [...day.children].indexOf(event.target.closest('button')); if (i >= 0) { at = i; show(); } }); show();
</script>
```
