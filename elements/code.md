---
title: Code
order: 51
group: At work
intro: Tools for people who build things. Commits, tests, requests, and finding out what broke.
ink: ink
cover: commit-graph 640
---

## Commit graph
Who changed what, and which bit of string it's on.
> Build the history page for a small team's code, where three people work at once.
- Each branch keeps its own colour from where it starts to where it joins.
- A branch's name is written on its newest commit, not in a separate list.
- Press one and its branch stays bright while the others fade.
- Up and down arrows go through them, and it says what changed.
Avoid: a row of seven-letter codes, every branch grey, lines you can't follow with a finger.
Done: you can see that oat milk never got merged.
Also: git graph, branches, history, commits, merge
Stage: half 600
```html
<style>
/*kit*/
.u-commits { --w: 32rem; } .u-commits h3 { font-size: 1.875rem; } .u-commits .tree { position: relative; margin: 12px 0 10px; } .u-commits .tree svg { position: absolute; top: 0; left: 0; width: 84px; pointer-events: none; } .u-commits .tree svg g { transition: opacity .15s; } .u-commits li button { display: block; width: 100%; height: 52px; padding: 0 12px 0 92px; font: 500 1rem/1.25 var(--u-font); text-align: left; color: inherit; background: none; border: 0; border-radius: 10px; cursor: pointer; } .u-commits li b { display: block; font-size: 1.0625rem; font-weight: 750; letter-spacing: -.02em; } .u-commits li em { padding: 0 6px; font-style: normal; font-weight: 700; color: var(--on); background: var(--k); border-radius: 5px; } .u-commits [aria-pressed="true"] { color: #17191c; background: #f8b62b; } .u-commits li button:focus-visible { outline: 3px solid #2f55e0; } .u-commits > p { min-height: 2.8em; }
</style>
<section class="u-box u-commits"><h3>Eight changes since Sunday</h3><div class="tree"><svg viewBox="0 0 84 416" aria-hidden="true" fill="none" stroke-width="6" stroke-linecap="round"></svg><ol></ol></div><p role="status"></p></section>
<script>
const inks = ['currentColor', '#f2542d', 'light-dark(#2f55e0, #8ecbf5)'], names = ['main', 'goats', 'oat-milk'], X = [16, 42, 68], commits = [[0, 'Goats are live', 'Marnie', 'just now', 'Joined goats on to main. Nothing clashed'], [1, 'Give the goats names', 'Ines', '11:20', '41 lines more, 12 fewer, in three files'], [2, 'Try oat milk', 'Joss', '10:05', 'One line. It hasn’t been joined on yet'], [0, 'Mend the kettle', 'Ola', '9:40', '3 lines more, 88 fewer. Good'], [1, 'Put goats on the map', 'Ines', 'Monday', '210 lines more, and a picture of a goat'], [2, 'Ask about milk', 'Joss', 'Monday', '6 lines more, in one file'], [0, 'Count the sheep', 'Marnie', 'Sunday', '19 lines more, 19 fewer'], [0, 'First go', 'Marnie', 'Sunday', 'Everything. It had to start somewhere']], paths = ['M16 26V390', 'M16 338C16 312 42 312 42 286V78C42 52 16 52 16 26', 'M16 390C16 356 68 364 68 330V130'], root = document.querySelector('.u-commits'), svg = root.querySelector('svg'), list = root.querySelector('ol'); let on = 1;
list.innerHTML = commits.map(([lane, what, who, when], i) => `<li><button type="button"><b>${what}</b>${commits.findIndex(c => c[0] === lane) === i ? `<em style="--k: ${lane ? inks[lane] : 'var(--u-ink)'}; --on: ${lane === 1 ? '#17191c' : lane ? 'light-dark(#fff, #17191c)' : 'var(--u-ground)'}">${names[lane]}</em> ` : ''}${who}, ${when}</button></li>`).join(''); const rows = [...list.querySelectorAll('button')];
const show = () => { const lane = commits[on][0]; rows.forEach((b, i) => { b.ariaPressed = i === on; }); svg.innerHTML = [2, 1, 0].map(l => `<g stroke="${inks[l]}" opacity="${l === lane ? 1 : .35}"><path d="${paths[l]}"/>${commits.map((c, i) => c[0] === l ? `<circle cx="${X[l]}" cy="${i * 52 + 26}" r="${i === on ? 10 : 7}" fill="${i === on ? '#f8b62b' : l ? inks[l] : 'currentColor'}" stroke-width="4" ${i === on ? 'stroke="#17191c"' : ''}/>` : '').join('')}</g>`).join(''); const [, , who, , did] = commits[on]; root.querySelector('p').textContent = `${who}, on ${names[lane]}. ${did}.`; };
list.addEventListener('click', event => { const i = rows.indexOf(event.target.closest('button')); if (i >= 0) { on = i; show(); } }); list.addEventListener('keydown', event => { const by = { ArrowUp: -1, ArrowDown: 1 }[event.key]; if (by) { event.preventDefault(); on = Math.max(0, Math.min(rows.length - 1, on + by)); show(); rows[on].focus(); } }); show();
</script>
```

## Merge conflict
You both changed that line. Which one do you want?
> Build the screen for sorting out a clash, for a team that mostly gets on.
- The rest of the file's there, so you can see what it's part of.
- Each version's a whole button, with whose it is written on it.
- Pick one and the lines close up. You can change your mind.
- It says how many are left, and Save waits until there are none.
Avoid: <<<<<<< HEAD, "incoming" and "current", three columns on a laptop.
Done: it's three minutes, and milk goes in last.
Also: git conflict, resolve, ours and theirs, three-way merge
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-clash { --w: 31rem; } .u-clash h3 { min-height: 2.2em; font-size: 1.75rem; } .u-clash ol { margin: 12px 0 14px; padding: 12px 0; font: 1rem/1.4 ui-monospace, Menlo, monospace; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-clash li > p { display: flex; align-items: center; min-height: 34px; padding: 0 14px 0 20px; white-space: pre; } .u-clash li.sorted > p { padding-right: 6px; background: var(--k); } .u-clash li.sorted button { margin-left: auto; padding: 5px 8px; font: 650 1rem/1 var(--u-font); color: inherit; background: none; border: 0; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; } .u-clash .pair { display: grid; margin: 6px 0; border: solid #17191c; border-width: 2px 0; } .u-clash .pair button { display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 14px 0 20px; font: inherit; font-weight: 600; white-space: pre; color: inherit; background: var(--k); border: 0; cursor: pointer; } .u-clash .pair button + button { border-top: 2px dashed #17191c; } .u-clash .pair button span { font: 750 1rem/1 var(--u-font); } .u-clash button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -4px; }
</style>
<section class="u-box u-clash"><h3 role="status"></h3><ol></ol><button type="button" class="u-btn main">Save the file</button></section>
<script>
const file = ['const tea = {', ['  minutes: 3,', '  minutes: 5,'], '  pot: ‘brown’,', ['  milk: ‘first’,', '  milk: ‘last’,'], '  biscuits: 2', '}'].map(l => Array.isArray(l) ? { was: l, pick: -1 } : l), clashes = file.filter(l => l.was), whose = ['Yours', 'Joss’s'], inks = ['#8ecbf5', '#f78fb3'], root = document.querySelector('.u-clash'), list = root.querySelector('ol'), save = root.querySelector('.main');
const show = focus => { list.innerHTML = file.map((l, i) => typeof l === 'string' ? `<li><p>${l}</p></li>` : l.pick < 0 ? `<li class="pair">${l.was.map((t, k) => `<button type="button" data-i="${i}" data-k="${k}" style="--k: ${inks[k]}">${t}<span>${whose[k]}</span></button>`).join('')}</li>` : `<li class="sorted" style="--k: ${inks[l.pick]}"><p>${l.was[l.pick]}<button type="button" data-i="${i}" data-k="-1">Change</button></p></li>`).join(''); const left = clashes.filter(c => c.pick < 0).length; root.querySelector('h3').textContent = left === 2 ? 'You and Joss both changed two of these' : left ? 'One more to sort out' : 'That’s sorted. It all fits together'; save.disabled = !!left; save.textContent = 'Save the file'; if (focus) (list.querySelector('.pair button') ?? save).focus({ preventScroll: true }); };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { file[b.dataset.i].pick = +b.dataset.k; show(true); } }); save.addEventListener('click', () => { save.textContent = 'Saved'; }); show();
</script>
```

## Build pipeline
Water going through pipes, until one of them leaks.
> Build the "is it live yet?" picture for a team that ships on a Friday.
- Each step's a tank. It fills while it's working, then runs into the next.
- If one breaks it leaks, right there, and the ones after stay dry.
- It says which test, in the test's own words.
- You start again from the broken one, not from the beginning.
Avoid: nine green ticks and one red one, a spinner for four minutes, "Job failed: exit code 1".
Done: everyone can see it's stuck at Test.
Also: CI, deploy, stages, build status, continuous integration
Stage: half 480
```html
<style>
/*kit*/
/*btn*/
.u-pipes { --w: 31rem; } .u-pipes h3 { min-height: 2.2em; font-size: 1.75rem; } .u-pipes svg { margin: 6px 0 12px; } .u-pipes text { font: 750 17px var(--u-font); fill: currentColor; text-anchor: middle; } .u-pipes .drip { animation: u-pipes .7s cubic-bezier(.5, 0, 1, .6) infinite; } .u-pipes .drip:nth-of-type(2) { animation-delay: .35s; } @keyframes u-pipes { from { transform: none; } to { transform: translateY(58px); opacity: 0; } } @media (prefers-reduced-motion: reduce) { .u-pipes .drip { animation: none; } }
</style>
<section class="u-box u-pipes"><h3 role="status"></h3><svg viewBox="0 0 400 186" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"></svg><button type="button" class="u-btn main">Mend it and carry on</button></section>
<script>
const steps = [['Fetch', 'Fetching the code'], ['Check', 'Reading it through'], ['Test', 'Trying 212 things'], ['Build', 'Putting it together'], ['Send', 'Sending it out']], root = document.querySelector('.u-pipes'), svg = root.querySelector('svg'), go = root.querySelector('button'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let at = 2, fill = .55, state = 'broke', timer;
const show = () => { const x = i => 6 + i * 82; svg.innerHTML = `${steps.slice(1).map((_, i) => { const wet = i < at; return `<path stroke="#17191c" stroke-width="20" stroke-linecap="butt" d="M${x(i) + 58} 122h26"/><path stroke="${wet ? '#2f55e0' : '#fff'}" stroke-width="12" stroke-linecap="butt" d="M${x(i) + 56} 122h30"/>`; }).join('')}${steps.map(([name], i) => { const f = i < at ? 1 : i === at ? fill : 0, broke = state === 'broke' && i === at; return `<rect x="${x(i)}" y="34" width="60" height="106" rx="12" fill="#fff"/>${f > .14 ? `<path fill="${broke ? '#f2542d' : '#2f55e0'}" d="M${x(i)} ${140 - f * 90}h60V128q0 12-12 12h-36q-12 0-12-12z"/>` : ''}<rect x="${x(i)}" y="34" width="60" height="106" rx="12" fill="none" stroke="#17191c" stroke-width="4"/><text x="${x(i) + 30}" y="22">${name}</text>${broke ? `<path fill="none" stroke="#17191c" stroke-width="3.5" d="m${x(i) + 60} 92-14 9 8 7-13 10"/><path class="drip" fill="#f2542d" stroke="#17191c" stroke-width="2" d="M${x(i) + 66} 116q8 12 0 15t0-15z"/><path class="drip" fill="#f2542d" stroke="#17191c" stroke-width="2" d="M${x(i) + 56} 142q8 12 0 15t0-15z"/>` : ''}`; }).join('')}`; root.querySelector('h3').textContent = state === 'broke' ? 'It’s leaking at Test. “A goat has a name” didn’t work' : at === steps.length ? 'It’s live. That took four minutes' : steps[at][1]; go.textContent = state === 'broke' ? 'Mend it and carry on' : 'Send another one'; go.disabled = state === 'on'; };
const run = () => { state = 'on'; clearInterval(timer); timer = setInterval(() => { fill += still ? 1 : .045; if (fill >= 1) { at++; fill = 0; } if (at === steps.length) { clearInterval(timer); state = 'done'; } show(); }, still ? 700 : 50); show(); }; go.addEventListener('click', () => { if (state === 'done') { at = 0; fill = 0; } else fill = 0; run(); }); show();
</script>
```

## Environment variables
Which settings are where, and the one you forgot on Live.
> Build the settings page for a small app with three places it runs.
- Each one says which places it's set in. Press a place to change that.
- If one's missing from Live, the heading says its name.
- What it's set to is hidden until you press Show, one at a time.
- Adding or changing one says what'll have to restart.
Avoid: a box to paste a whole file into, everything visible on a shared screen, "Production (Encrypted)".
Done: nobody finds out about KETTLE_URL at midnight.
Also: env vars, secrets, config, dotenv, settings per environment
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-env { --w: 32rem; } .u-env h3 { min-height: 1.1em; font-size: 1.875rem; } .u-env ul { margin: 12px 0; border-bottom: 1px solid; } .u-env li { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 6px 12px; padding: 12px 0; border-top: 1px solid; } .u-env li > b { font: 700 1.0625rem/1.2 ui-monospace, Menlo, monospace; } .u-env code { font: 1rem/1.3 ui-monospace, Menlo, monospace; overflow-wrap: anywhere; } .u-env .in { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-env .in button { display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 10px; font: 650 1rem/1 var(--u-font); color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-env .in button::before { content: ""; width: 14px; height: 14px; border: 2px solid #17191c; border-radius: 50%; } .u-env .in [aria-pressed="true"] { background: #c8dc4b; } .u-env .in [aria-pressed="true"]::before { background: #17191c; } .u-env .in .gap { background: #f2542d; } .u-env button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-env li > button { padding: 6px 0; font: 650 1rem/1 var(--u-font); color: inherit; background: none; border: 0; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
</style>
<section class="u-box u-env"><h3 role="status"></h3><ul></ul><p></p></section>
<script>
const vars = [['KETTLE_URL', 'https://kettle.example', [true, true, false]], ['TEAPOT_KEY', 'brown-with-a-chip-in-it', [true, true, true]], ['GOATS', 'on', [true, false, true]]], places = ['Mine', 'Test', 'Live'], root = document.querySelector('.u-env'), list = root.querySelector('ul'); let open = -1, said = 'Nothing’s changed since Tuesday.';
const show = () => { const gap = vars.find(v => !v[2][2]); root.querySelector('h3').textContent = gap ? `${gap[0]} isn’t on Live` : 'Live’s got everything it needs'; list.innerHTML = vars.map(([name, value, on], i) => `<li><b>${name}</b><button type="button" data-open="${i}">${open === i ? 'Hide' : 'Show'}</button><code>${open === i ? value : '•'.repeat(12)}</code><div class="in" role="group" aria-label="${name} is set on">${places.map((p, j) => `<button type="button" data-i="${i}" data-j="${j}" aria-pressed="${on[j]}" class="${j === 2 && !on[j] ? 'gap' : ''}">${p}</button>`).join('')}</div></li>`).join(''); root.querySelector('p').textContent = said; };
list.addEventListener('click', event => { const b = event.target.closest('button'), { open: o, i, j } = b?.dataset ?? {}; if (o) open = open === +o ? -1 : +o; else if (i) { vars[i][2][j] = !vars[i][2][j]; said = +j ? `${places[j]} has to restart. It takes about a minute.` : 'Yours will have it next time you start.'; } else return; show(); list.querySelector(o ? `[data-open="${o}"]` : `[data-i="${i}"][data-j="${j}"]`).focus({ preventScroll: true }); }); show();
</script>
```

## Feature flag
Turn it on for a few people, then a few more.
> Build the "who can see it?" control for a team trying out goat tracking.
- There are 100 people, and the ones who can see it are coloured in.
- Slide up and more join. The ones who had it keep it.
- Your own team can always see it, whatever the slider says.
- "Off for everyone" is one press, and it's always on the screen.
Avoid: a true or false in a file, "Rollout: 12.5%", a new release to turn it off.
Done: it goes to 5, then 20, then everyone, by Thursday.
Also: rollout, toggle, canary release, percentage, experiment, kill switch
Stage: 560
```html
<style>
/*kit*/
/*btn*/
/*range*/
/*switch*/
.u-flag h3 { min-height: 2.2em; font-size: 1.75rem; } .u-flag > svg { margin: 8px 0 14px; } .u-flag svg path { transition: fill .15s; } .u-flag label.team { display: flex; align-items: center; justify-content: space-between; min-height: 56px; margin: 12px 0; font-weight: 650; border: solid; border-width: 1px 0; } .u-flag .u-btn { width: 100%; }
</style>
<section class="u-box u-flag"><h3 role="status"></h3><svg viewBox="0 0 300 158" aria-hidden="true" stroke="#17191c" stroke-width="1.6" stroke-linejoin="round"></svg><div class="u-range"><input type="range" min="0" max="100" value="20" aria-label="How many people in 100"></div><label class="team">The five of us, always<input type="checkbox" role="switch" class="u-switch" checked></label><button type="button" class="u-btn main">Off for everyone</button></section>
<script>
const root = document.querySelector('.u-flag'), svg = root.querySelector('svg'), range = root.querySelector('[type="range"]'), team = root.querySelector('.u-switch'), off = root.querySelector('button'); let was = 20; svg.innerHTML = Array.from({ length: 100 }, (_, i) => { const x = i % 20 * 15 + 1, y = (i / 20 | 0) * 32 + 1; return `<path d="M${x + 6.5} ${y}a4.5 4.5 0 0 1 3 7.9q3.5 1.5 3.5 6v11.1h-13V${y + 13.9}q0-4.5 3.5-6a4.5 4.5 0 0 1 3-7.9z"/>`; }).join('');
const show = () => { const n = +range.value; let seen = 0; [...svg.children].forEach((p, i) => { const ours = i >= 80 && i < 85, on = (i * 37 + 11) % 100 < n; if (on || ours && team.checked) seen++; p.setAttribute('fill', ours && team.checked ? '#f2542d' : on ? '#2f55e0' : '#fff'); }); range.parentNode.style.setProperty('--at', n / 100); root.querySelector('h3').textContent = !seen ? 'Nobody can see the goats' : seen === 100 ? 'Everybody can see the goats' : n ? `${seen} in 100 can see the goats` : 'Just the five of us can see the goats'; off.textContent = seen ? 'Off for everyone' : 'Back how it was'; };
root.addEventListener('input', show); off.addEventListener('click', () => { if (off.textContent.startsWith('Back')) { range.value = was; team.checked = true; } else { was = +range.value || 20; range.value = 0; team.checked = false; } show(); }); show();
</script>
```

## Request builder
Ask it something, and see what it says back.
> Build the "try it" box for a tea shop's API.
- A verb, an address and Send. The answer's right underneath.
- The number's there, and what the number means is next to it.
- When it goes wrong it says what to change, not just 404.
- Three to press first, so you're not looking at an empty box.
Avoid: eleven tabs, headers before you've sent anything, a wall of brackets in one colour.
Done: someone gets their first answer in ten seconds.
Also: API client, REST, HTTP, playground, try it out, response
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-api-call { --w: 32rem; } .u-api-call form { display: grid; grid-template-columns: 7.2rem 1fr auto; gap: 6px; } .u-api-call .u-input { font: 600 1rem/1 ui-monospace, Menlo, monospace; } .u-api-call select.u-input { padding-left: 10px; } .u-api-call .try { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0 14px; } .u-api-call .try button { min-height: 36px; padding: 0 11px; font: 1rem/1 ui-monospace, Menlo, monospace; color: inherit; background: none; border: 1px solid; border-radius: 8px; cursor: pointer; } .u-api-call .try button:hover { text-decoration: underline; } .u-api-call .try button:focus-visible { outline: 3px solid #2f55e0; } .u-api-call .back { color: #fff; background: #17191c; border: 2px solid #17191c; border-radius: 12px; overflow: hidden; } .u-api-call .back header { display: flex; align-items: baseline; gap: 10px; padding: 12px 16px; color: #17191c; background: var(--k); border-bottom: 2px solid #17191c; } .u-api-call .back header b { font-size: 1.75rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; } .u-api-call .back header span:last-child { margin-left: auto; white-space: nowrap; } .u-api-call pre { min-height: 214px; margin: 0; padding: 14px 16px; font: 1rem/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; } .u-api-call pre i { font-style: normal; color: #f8b62b; } .u-api-call pre u { color: #8ecbf5; text-decoration: none; }
@media (max-width: 30rem) { .u-api-call form { grid-template-columns: 6.6rem 1fr; } .u-api-call form .main { grid-column: 1 / -1; } }
</style>
<section class="u-box u-api-call"><form><select class="u-input" aria-label="Verb"><option>GET</option><option>POST</option><option>DELETE</option></select><input class="u-input" aria-label="Address" value="/teas/3" autocomplete="off" autocapitalize="none" spellcheck="false"><button class="u-btn main">Send</button></form><div class="try" role="group" aria-label="Try one of these"><button type="button">/teas</button><button type="button">/teas/3</button><button type="button">/goats</button></div><div class="back" aria-live="polite"><header><b></b><span></span><span></span></header><pre></pre></div></section>
<script>
const teas = [{ id: 1, name: 'Yorkshire', minutes: 4 }, { id: 2, name: 'Earl Grey', minutes: 3 }, { id: 3, name: 'Builder’s', minutes: 5, sugar: 2 }], root = document.querySelector('.u-api-call'), form = root.querySelector('form'), [verb, path] = form.elements, words = { 200: 'Here you are', 201: 'Made it', 204: 'It’s gone', 404: 'Not here', 405: 'It won’t do that' }; let sent = 0;
const answer = () => { const [, set, id] = path.value.trim().split('/'), tea = teas.find(t => t.id === +id); if (set !== 'teas') return [404, { problem: `There’s nothing at /${set ?? ''}`, try: '/teas' }]; if (verb.value === 'POST') { if (id) return [405, { problem: 'You can only add to the whole list', try: 'POST /teas' }]; teas.push({ id: teas.at(-1).id + 1, name: 'Something new', minutes: 4 }); return [201, teas.at(-1)]; } if (!id) return verb.value === 'GET' ? [200, teas] : [405, { problem: 'That’d be all the tea. Pick one', try: 'DELETE /teas/2' }]; if (!tea) return [404, { problem: `There’s no tea ${id}`, try: `/teas/${teas[0]?.id ?? ''}` }]; if (verb.value === 'DELETE') { teas.splice(teas.indexOf(tea), 1); return [204, null]; } return [200, tea]; };
const send = () => { const [code, body] = answer(), back = root.querySelector('.back'), json = body ? JSON.stringify(body, null, 2).replace(/[&<]/g, c => ({ '&': '&amp;', '<': '&lt;' })[c]) : ''; back.style.setProperty('--k', code < 300 ? '#c8dc4b' : '#f2542d'); const [n, what, time] = back.querySelectorAll('header > *'); n.textContent = code; what.textContent = words[code]; time.textContent = `${24 + (sent++ * 17 + 14) % 40} ms`; back.querySelector('pre').innerHTML = json.replace(/"(\w+)":/g, '<u>"$1"</u>:').replace(/: ("[^"]*"|\d+)/g, ': <i>$1</i>') || 'Nothing else to say.'; };
form.addEventListener('submit', event => { event.preventDefault(); send(); }); root.querySelector('.try').addEventListener('click', event => { if (event.target.matches('button')) { verb.value = 'GET'; path.value = event.target.textContent; send(); } }); send();
</script>
```

## Entity diagram
How the tables hang together, one at a time.
> Build the "what's in the database" page for people joining a tea shop's team.
- Four tables, and the lines go from the exact field to the exact field.
- One end of a line's plain, and the "lots of" end has three toes.
- Press a table and its lines go bold, and a sentence says what they mean.
- The colours match the ones the rest of the tools use for them.
Avoid: 60 tables at once, lines that cross everything, arrows nobody can explain.
Done: "an order's got lots of lines", said on day one.
Also: ERD, schema, database diagram, relationships, foreign keys
Stage: half 640
```html
<style>
/*kit*/
.u-schema { --w: 29rem; } .u-schema h3 { min-height: 2.2em; font-size: 1.75rem; } .u-schema svg { margin-top: 10px; } .u-schema .t { cursor: pointer; } .u-schema .t:focus-visible { outline: 3px solid transparent; } .u-schema .t:focus-visible .edge { stroke: #2f55e0; stroke-width: 6; } .u-schema text { font: 17px ui-monospace, Menlo, monospace; fill: #17191c; } .u-schema .name { font: 800 19px var(--u-font); letter-spacing: -.02em; }
</style>
<section class="u-box u-schema"><h3 role="status"></h3><svg viewBox="0 0 404 366"></svg></section>
<script>
const tables = { customers: [2, 242, ['id', 'name', 'town'], '#f8b62b', 'A customer can have lots of orders'], orders: [232, 142, ['id', 'customer_id', 'placed'], '#8ecbf5', 'An order’s got one customer, and lots of lines'], lines: [2, 2, ['tea_id', 'order_id', 'how_many'], '#f78fb3', 'A line is one tea, on one order'], teas: [232, 2, ['id', 'name', 'price'], '#c8dc4b', 'A tea can be on lots of lines'] }, links = [['customers', 0, 'orders', 1], ['orders', 0, 'lines', 1], ['teas', 0, 'lines', 0]], root = document.querySelector('.u-schema'), svg = root.querySelector('svg'); let on = 'orders';
const show = () => { const end = (t, r) => { const [x, y] = tables[t]; return [x < 100 ? x + 170 : x, y + 34 + r * 28 + 14, x < 100 ? 1 : -1]; }; svg.innerHTML = `${links.map(([a, r, b, s]) => { const [x1, y1, d1] = end(a, r), [x2, y2, d2] = end(b, s), mine = a === on || b === on; return `<g fill="none" stroke="currentColor" stroke-width="${mine ? 5 : 2}" stroke-linecap="round" opacity="${mine ? 1 : .45}"><path d="M${x1} ${y1}C${x1 + d1 * 34} ${y1} ${x2 + d2 * 34} ${y2} ${x2 + d2 * 13} ${y2}H${x2}M${x2 + d2 * 13} ${y2}l${-d2 * 13}-8M${x2 + d2 * 13} ${y2}l${-d2 * 13} 8"/></g>`; }).join('')}${Object.entries(tables).map(([name, [x, y, fields, k]]) => `<g class="t" data-t="${name}" role="button" tabindex="0" aria-pressed="${name === on}" aria-label="${name}: ${fields.join(', ')}" transform="translate(${x} ${y})"><rect width="170" height="122" rx="10" fill="#fff"/><path fill="${k}" d="M0 34V10Q0 0 10 0h150q10 0 10 10v24z"/><path stroke="#17191c" stroke-width="2" d="M0 34h170"/><rect class="edge" width="170" height="122" rx="10" fill="none" stroke="#17191c" stroke-width="${name === on ? 5 : 2}"/><text class="name" x="13" y="24">${name}</text>${fields.map((f, i) => `<text x="13" y="${54 + i * 28}">${f}</text>`).join('')}</g>`).join('')}`; root.querySelector('h3').textContent = tables[on][4]; };
const pick = event => { const t = event.target.closest('.t')?.dataset.t; if (t) { on = t; show(); svg.querySelector(`[data-t="${t}"]`).focus({ preventScroll: true }); } }; svg.addEventListener('click', pick); svg.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pick(event); } }); show();
</script>
```

## Regex tester
Type the pattern, and it tells you what you've just said.
> Build a pattern checker for people who write one a year and dread it.
- What it catches is marked in the text while you type.
- Under it, the pattern's read back in plain words.
- When it's broken it says which bit isn't finished.
- Buttons put in the ones nobody remembers.
Avoid: a cheat sheet the size of a wall, red with no reason, "Match 1, Group 0".
Done: it catches 9:52 as well as 10:31.
Also: regular expression, pattern, match, find, text search
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-pattern { --w: 32rem; } .u-pattern h3 { font-size: 1.875rem; } .u-pattern .u-input { width: 100%; margin: 12px 0 8px; font: 700 1.25rem/1 ui-monospace, Menlo, monospace; } .u-pattern .put { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; } .u-pattern .put .u-btn { --pad: 2px; } .u-pattern .text { min-height: 9.5rem; margin: 14px 0 10px; padding: 16px 18px; font-size: 1.1875rem; line-height: 1.65; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-pattern mark { padding: 2px 1px; font-weight: 700; color: #17191c; background: #f8b62b; border-radius: 4px; } .u-pattern mark:nth-of-type(even) { background: #8ecbf5; } .u-pattern .said { min-height: 2.8em; }
</style>
<section class="u-box u-pattern"><h3 role="status"></h3><input class="u-input" aria-label="Pattern" value="\d?\d:\d\d" autocomplete="off" autocapitalize="none" spellcheck="false"><div class="put" role="group" aria-label="Put in"><button type="button" class="u-btn" data-put="\d">Number</button><button type="button" class="u-btn" data-put="[a-z]">Letter</button><button type="button" class="u-btn" data-put="+">Or more</button><button type="button" class="u-btn" data-put="?">Maybe</button></div><p class="text"></p><p class="said"></p></section>
<script>
const text = 'The 10:31 had a goat on it, the 9:52 was late, and nobody’s seen the 14:07 since platform 3 flooded.', root = document.querySelector('.u-pattern'), field = root.querySelector('input'), page = root.querySelector('.text'), names = { '\\d': 'a number', '\\w': 'a letter or number', '\\s': 'a space', '\\b': 'the edge of a word', '.': 'anything', '[a-z]': 'a letter', '^': 'the start', '$': 'the end', '|': 'or' };
const words = source => { const out = []; for (const t of source.match(/\\.|\[[^\]]*\]|\{\d+\}|[\s\S]/g) ?? []) { const last = out.length - 1; if (t === '?' && out.length) out[last] = `maybe ${out[last]}`; else if (t === '+' && out.length) out[last] += ' or more'; else if (t === '*' && out.length) out[last] = `any amount of ${out[last]}`; else if (/^\{/.test(t) && out.length) out[last] = `${t.slice(1, -1)} of ${out[last]}`; else if (!/[()]/.test(t)) out.push(names[t] ?? (t[0] === '[' ? `one of “${t.slice(1, -1)}”` : `“${t.replace('\\', '')}”`)); } return out.join(', '); };
const show = () => { let find; try { find = new RegExp(field.value, 'gi'); } catch (error) { page.textContent = text; root.querySelector('h3').textContent = 'It isn’t finished'; root.querySelector('.said').textContent = /\)|group|paren/i.test(error.message) ? 'There’s a bracket that hasn’t been shut.' : /\]|class/i.test(error.message) ? 'There’s a square bracket that hasn’t been shut.' : 'There’s nothing for the last bit to repeat.'; return; } const hits = field.value ? [...text.matchAll(find)].filter(m => m[0]) : []; let at = 0, html = ''; for (const m of hits) { html += `${text.slice(at, m.index)}<mark>${m[0]}</mark>`; at = m.index + m[0].length; } page.innerHTML = html + text.slice(at); root.querySelector('h3').textContent = hits.length ? `It catches ${hits.length}` : 'It doesn’t catch anything'; const said = words(field.value).replace(/[&<]/g, c => ({ '&': '&amp;', '<': '&lt;' })[c]); root.querySelector('.said').innerHTML = said ? `<b>You’ve asked for</b> ${said}.` : 'Start with what you’d look for by eye.'; };
field.addEventListener('input', show); root.querySelector('.put').addEventListener('click', event => { const { put } = event.target.dataset; if (put) { field.setRangeText(put, field.selectionStart, field.selectionEnd, 'end'); field.focus(); show(); } }); show();
</script>
```

## Stack trace
What broke, in your bit, with the rest folded up.
> Build the error page for a booking app's own developers.
- The message comes first, in type you can read from the door.
- Your lines are open, with the one that broke marked.
- Everybody else's code is folded into one line you can open.
- It says how many people it's happened to, so you know how fast to run.
Avoid: 47 lines the same grey, node_modules at the top, a red screen.
Done: it's line 41, and it's a missing cup.
Also: error, exception, traceback, crash report, debug
Stage: half 620
```html
<style>
/*kit*/
.u-trace { --w: 32rem; } .u-trace h3 { font-size: 1.875rem; } .u-trace ol { margin-top: 14px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; overflow: hidden; } .u-trace li + li { border-top: 2px solid #17191c; } .u-trace li button { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; min-height: 48px; padding: 0 14px; font: 750 1.0625rem/1.2 var(--u-font); text-align: left; color: inherit; background: none; border: 0; cursor: pointer; } .u-trace li button span { font-weight: 500; } .u-trace li.theirs { background: #dfe1e4; } .u-trace li.theirs button { font-weight: 500; } .u-trace button::after { content: ""; flex: none; width: 9px; height: 9px; margin: -4px 4px 0 auto; border: solid; border-width: 0 2.5px 2.5px 0; rotate: 45deg; } .u-trace button[aria-expanded="true"]::after { rotate: 225deg; margin-top: 4px; } .u-trace button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -4px; } .u-trace pre { margin: 0; padding: 0 0 10px; font: 1rem/1.7 ui-monospace, Menlo, monospace; overflow-x: auto; } .u-trace pre span { display: block; min-width: max-content; padding: 0 14px; } .u-trace pre .bad { font-weight: 700; background: #f2542d; } .u-trace pre i { display: inline-block; width: 2.4rem; font-style: normal; opacity: .7; } .u-trace .bad i { opacity: 1; }
</style>
<section class="u-box u-trace"><h3>There isn’t a cup to fill</h3><p>12 people since lunch. The last one was four minutes ago.</p><ol></ol></section>
<script>
const steps = [['pour', 'tea.js', 41, ['cup = cups.find(clean)', 'cup.fill(pot)', 'return cup']], ['Six steps in the framework', ['dispatch', 'runWithPriority', 'flushWork', 'performWork', 'commitRoot', 'invoke']], ['serve', 'table.js', 12, ['if (guest.thirsty) {', '  guest.tea = pour(pot)', '}']], ['Three steps in the browser', ['handleClick', 'dispatchEvent', 'callback']]], root = document.querySelector('.u-trace'), list = root.querySelector('ol');
list.innerHTML = steps.map((s, i) => { const ours = s.length > 2, open = i === 0; const body = ours ? s[3].map((line, k) => `<span class="${k === 1 ? 'bad' : ''}"><i>${s[2] - 1 + k}</i>${line.replace('>', '&gt;')}</span>`).join('') : s[1].map(line => `<span>${line}</span>`).join(''); return `<li class="${ours ? '' : 'theirs'}"><button type="button" aria-expanded="${open}" aria-controls="u-step-${i}">${ours ? `${s[0]} <span>${s[1]}, line ${s[2]}</span>` : s[0]}</button><pre id="u-step-${i}" ${open ? '' : 'hidden'}>${body}</pre></li>`; }).join('');
list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const open = b.ariaExpanded !== 'true'; b.ariaExpanded = open; b.nextElementSibling.hidden = !open; });
</script>
```

## Flame graph
Everything it did, as wide as it took.
> Build the "why's it slow?" picture for a tea shop's website that takes 1.2 seconds.
- Wide is slow. What's underneath is what it was doing in that time.
- Press a block and it fills the width, so you can see inside.
- The block you came from stays on top. Press it to go back out.
- The heading says how long, and how much of the whole that is.
Avoid: four thousand slivers, random oranges, function names from inside the engine.
Done: it's counting goats, and it's a third of the wait.
Also: profiler, performance, icicle, call stack, timing
Stage: wide 440
```html
<style>
/*kit*/
.u-flame { --w: 48rem; } .u-flame h3 { min-height: 1.1em; font-size: 2rem; } .u-flame .all { position: relative; height: 224px; margin: 14px 0 10px; } .u-flame .all button { position: absolute; top: calc(var(--d) * 56px); left: calc(var(--x) * 100%); width: calc(var(--n) * 100%); height: 56px; padding: 0 10px; font: 750 1.0625rem/1 var(--u-font); letter-spacing: -.02em; text-align: left; white-space: nowrap; color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 5px; overflow: hidden; cursor: pointer; transition: left .3s, width .3s; } .u-flame .all button.up { background: #fff; } .u-flame .all button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -5px; } @media (max-width: 40rem) { .u-flame h3 { min-height: 2.2em; font-size: 1.5rem; } .u-flame .all button { padding: 0 6px; } } @media (prefers-reduced-motion: reduce) { .u-flame .all button { transition: none; } }
</style>
<section class="u-box u-flame"><h3 role="status"></h3><div class="all"></div><p>Press a block to look inside it.</p></section>
<script>
const jobs = [['Everything', 'Opening the shop', 0, 1240, 0], ['Teas', 'Getting the teas', 0, 640, 1], ['Draw', 'Drawing the page', 640, 440, 1], ['Hello', 'Saying hello', 1080, 160, 1], ['Database', 'Asking the database', 0, 500, 2], ['Sort', 'Sorting them', 500, 140, 2], ['Photos', 'Getting the photos', 640, 330, 2], ['Words', 'Putting the words in', 970, 110, 2], ['Goats', 'Counting the goats', 0, 410, 3], ['Shrink', 'Shrinking the big photo', 640, 270, 3]], inks = ['#fff', '#f8b62b', '#f78fb3', '#f2542d'], root = document.querySelector('.u-flame'), box = root.querySelector('.all'); let on = 0;
box.innerHTML = jobs.map(([, long, , ms, d], i) => `<button type="button" data-i="${i}" style="--d: ${d}; --k: ${inks[d]}" aria-label="${long}, ${ms} milliseconds"></button>`).join(''); const blocks = [...box.children], part = f => f > .95 ? 'all of it' : f > .45 && f < .55 ? 'half of it' : f > .3 && f < .37 ? 'a third of it' : f > .22 && f < .28 ? 'a quarter of it' : `${Math.round(f * 100)}% of it`;
const show = () => { const [, long, from, all, deep] = jobs[on]; blocks.forEach((b, i) => { const [name, , x, n, d] = jobs[i], over = d < deep && x <= from && x + n >= from + all, inside = d >= deep && x >= from && x + n <= from + all, w = over ? 1 : inside ? n / all : 0; b.hidden = !w; b.className = over ? 'up' : ''; b.style.setProperty('--x', over ? 0 : (x - from) / all); b.style.setProperty('--n', w); b.textContent = w * box.clientWidth > name.length * 9.6 + 14 ? name : ''; }); root.querySelector('h3').textContent = `${long}: ${all} ms${on ? `, ${part(all / 1240)}` : ''}`; }; box.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { on = +b.dataset.i; show(); } }); new ResizeObserver(show).observe(root); show();
</script>
```

## Request waterfall
What your page asked for, and what kept it waiting.
> Build the loading report for people who run small shop websites.
- One bar for each thing. Pale is waiting, solid is arriving.
- There's a line where you could start reading it.
- The heading blames one thing, by name.
- Switch it to a train and see what it's like for everyone else.
Avoid: 140 rows, six colours to learn, a score out of 100.
Done: the photo of the teapot's four times too big.
Also: network, page speed, loading, HAR, timing chart
Stage: half 560
```html
<style>
/*kit*/
/*switch*/
.u-requests { --w: 32rem; } .u-requests h3 { min-height: 2.2em; font-size: 1.75rem; } .u-requests ul { position: relative; margin: 10px 0 0; } .u-requests li button { display: grid; grid-template-columns: 6rem 1fr; align-items: center; gap: 8px; width: 100%; height: 42px; padding: 0; font: 500 1rem/1 var(--u-font); text-align: left; color: inherit; background: none; border: 0; border-top: 1px solid; cursor: pointer; } .u-requests li [aria-pressed="true"] { font-weight: 800; } .u-requests li button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -2px; } .u-requests li span { display: flex; height: 22px; } .u-requests li i:first-child { margin-left: calc(var(--a) * 100%); } .u-requests li i { flex: none; width: calc(var(--b) * 100%); background: #fff; border: 2px solid #17191c; border-right: 0; border-radius: 5px 0 0 5px; } .u-requests li i + i { width: max(8px, var(--c) * 100%); background: var(--k); border-right: 2px solid #17191c; border-radius: 0 5px 5px 0; } .u-requests .mark { position: absolute; z-index: 1; top: 0; bottom: -8px; left: calc(6.5rem + (100% - 6.5rem) * var(--m)); border-left: 3px dotted #2f55e0; pointer-events: none; } .u-requests .when { margin: 10px 0 0 calc(6.5rem + (100% - 6.5rem) * var(--m) - 4rem); font-weight: 700; white-space: nowrap; } .u-requests label { display: flex; align-items: center; justify-content: space-between; min-height: 54px; margin-top: 12px; font-weight: 650; border-top: 1px solid; }
</style>
<section class="u-box u-requests"><h3 role="status"></h3><ul></ul><p class="when"></p><label>On a train<input type="checkbox" role="switch" class="u-switch"></label></section>
<script>
const asks = [['The page', 0, 120, 60, '#c8dc4b'], ['Colours', 180, 60, 60, '#8ecbf5'], ['Letters', 240, 70, 150, '#f78fb3'], ['Teapot.jpg', 250, 80, 1290, '#f2542d'], ['Teas', 260, 380, 60, '#f8b62b'], ['The clever bits', 270, 100, 330, '#2f55e0']], root = document.querySelector('.u-requests'), list = root.querySelector('ul'), slow = root.querySelector('input'); asks[5][0] = 'Clever bits'; let on = 3; const time = ms => ms < 1000 ? `${Math.round(ms / 10) * 10} ms` : `${(ms / 1000).toFixed(1)} seconds`;
list.innerHTML = `${asks.map(([name], i) => `<li><button type="button" data-i="${i}">${name}<span><i></i><i></i></span></button></li>`).join('')}<li class="mark" aria-hidden="true"></li>`; const show = () => { const k = slow.checked ? [2.4, 5.2] : [1, 1]; let end = 0, read = 0; const all = asks.map(([, a, b, c]) => { const row = [a * k[1], b * k[0], c * k[1]], last = row[0] + row[1] + row[2]; end = Math.max(end, last); return row; }); read = all[2][0] + all[2][1] + all[2][2]; all.forEach(([a, b, c], i) => { const el = list.children[i], s = el.querySelector('span').style; el.firstChild.ariaPressed = i === on; s.setProperty('--a', a / end); s.setProperty('--b', b / end); s.setProperty('--c', c / end); s.setProperty('--k', asks[i][4]); }); root.style.setProperty('--m', read / end); root.querySelector('.when').textContent = `You can read it at ${time(read)}`; const [, wait, got] = all[on]; root.querySelector('h3').textContent = on === 3 ? `The teapot photo takes ${time(got)}. Nothing else comes close` : `${asks[on][0]}: ${time(wait)} waiting, ${time(got)} arriving`; };
list.addEventListener('click', event => { const i = event.target.closest('button')?.dataset.i; if (i) { on = +i; show(); } }); slow.addEventListener('change', show); show();
</script>
```

## Test report
212 little squares, and one of them's red.
> Build the test report for a farm app, for people who only look when it's red.
- Every test's a square. You can see how bad it is from across the room.
- The one that broke is open: what it wanted, and what it got.
- Run just that one again, not the whole lot.
- When it's all green it says one line and gets out of the way.
Avoid: a list of 211 things that worked, a percentage, "AssertionError".
Done: the goat's called Gerald again.
Also: unit tests, test runner, test results, pass and fail, assertions
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-tests { --w: 31rem; } .u-tests h3 { font-size: 1.875rem; } .u-tests > svg { margin: 12px 0; } .u-tests .bad { padding: 16px 18px 18px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-tests .bad b { font-size: 1.1875rem; letter-spacing: -.02em; } .u-tests dl { display: grid; grid-template-columns: 4.6rem 1fr; gap: 6px; margin: 10px 0 14px; } .u-tests dd { padding: 2px 9px; font: 1rem/1.5 ui-monospace, Menlo, monospace; background: var(--k); border-radius: 5px; } .u-tests dt { line-height: 1.75; } .u-tests .all { padding: 16px 18px; font-weight: 650; color: #17191c; background: #c8dc4b; border: 2px solid #17191c; border-radius: 12px; }
</style>
<section class="u-box u-tests"><h3 role="status"></h3><svg viewBox="0 0 448 142" aria-hidden="true" stroke="#17191c" stroke-width="1.5"></svg><div class="card"></div></section>
<script>
const root = document.querySelector('.u-tests'), svg = root.querySelector('svg'), card = root.querySelector('.card'), odd = 97; let state = 'broke', at = 212, timer;
const show = () => { svg.innerHTML = Array.from({ length: 212 }, (_, i) => { const bad = i === odd && state !== 'fine', x = i % 28 * 16 + 1, y = (i / 28 | 0) * 18 + 1; return `<rect x="${x}" y="${y}" width="13" height="14" rx="2.5" fill="${i >= at || bad && state === 'on' ? '#fff' : bad ? '#f2542d' : '#16794a'}"${bad ? ' stroke-width="3.5"' : ''}/>`; }).join(''); root.querySelector('h3').textContent = state === 'on' ? at < 212 ? `${at} so far` : 'Trying that one again' : state === 'fine' ? 'All 212 are fine' : 'One of 212 broke'; card.innerHTML = state === 'fine' ? '<p class="all">Four seconds. You can go home.</p><button type="button" class="u-btn" style="margin-top: 12px">Run them all again</button>' : `<div class="bad"><b>A goat has a name</b><p>goats.test.js, line 14</p><dl><dt>Wanted</dt><dd style="--k: #c8dc4b">“Gerald”</dd><dt>Got</dt><dd style="--k: #f7b0a0">nothing at all</dd></dl><button type="button" class="u-btn main" ${state === 'on' ? 'disabled' : ''}>Try that one again</button></div>`; };
card.addEventListener('click', event => { if (!event.target.closest('button')) return; clearInterval(timer); if (state === 'broke') { state = 'on'; show(); setTimeout(() => { state = 'fine'; show(); card.querySelector('button').focus({ preventScroll: true }); }, 1100); } else { state = 'on'; at = 0; show(); timer = setInterval(() => { at = Math.min(212, at + 7); if (at === 212) { clearInterval(timer); state = 'broke'; } show(); }, 60); } }); show();
</script>
```

## Install command
One line to copy, whichever one you use.
> Build the first box on the page of a tiny library called tea-from-dent.
- Four ways to install it, one line at a time, always in the same place.
- Copy takes the line and nothing else. No dollar sign.
- The next thing to type is under it, so nobody's left guessing.
- It says how big it is and what it brings with it.
Avoid: four boxes on top of each other, a dollar sign you have to delete, a badge wall.
Done: it's installed before they've finished reading.
Also: package manager, npm, copy command, quick start, terminal snippet
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-install .set { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 14px; } .u-install .set button { height: 46px; padding: 0; font: 700 1rem/1 ui-monospace, Menlo, monospace; color: inherit; background: none; border: 2px solid transparent; border-bottom: 0; border-radius: 10px 10px 0 0; cursor: pointer; } .u-install .set [aria-pressed="true"] { color: #fff; background: #17191c; border-color: #17191c; } .u-install .set button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -4px; } .u-install .line { padding: 18px 16px; color: #fff; background: #17191c; border-radius: 0 0 12px 12px; } .u-install code { display: block; font: 1rem/1.5 ui-monospace, Menlo, monospace; white-space: nowrap; } .u-install code b { color: #f8b62b; } .u-install .line .u-btn { width: 100%; margin-top: 12px; color: #17191c; background: #f8b62b; border-color: #f8b62b; } .u-install > p { margin-top: 12px; } .u-install p code { display: inline; font-size: 1rem; }
</style>
<section class="u-box u-install"><h3>Tea, from Dent</h3><div class="set" role="group" aria-label="What do you use?"></div><div class="line"><code></code><button type="button" class="u-btn">Copy it</button></div><p>Then it’s <code>brew(‘strong’)</code>. It’s 4&nbsp;KB, and it doesn’t bring any friends.</p></section>
<script>
const ways = { npm: 'install', pnpm: 'add', yarn: 'add', bun: 'add' }, root = document.querySelector('.u-install'), set = root.querySelector('.set'), line = root.querySelector('.line code'), copy = root.querySelector('.line .u-btn'); let on = 'npm'; set.innerHTML = Object.keys(ways).map(w => `<button type="button">${w}</button>`).join('');
const show = () => { for (const b of set.children) b.ariaPressed = b.textContent === on; line.innerHTML = `${on} ${ways[on]} <b>tea-from-dent</b>`; copy.textContent = 'Copy it'; }; set.addEventListener('click', event => { if (event.target.matches('button')) { on = event.target.textContent; show(); } }); copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(line.textContent); copy.textContent = 'Copied'; } catch { copy.textContent = 'Select it and copy it'; } }); show();
</script>
```

## Contrast checker
Can you actually read that?
> Build the colour check for a sign writer's website tool.
- Two colours, and the words are set in them, big and small.
- It says what it's good enough for: headings, small print, or neither.
- One press nudges the words until you can read them. It keeps the colour.
- The number's there for people who need the number.
Avoid: "AA Pass, AAA Fail" with no explanation, grey on grey in the checker itself.
Done: the pale orange goes two shades darker, and it still looks orange.
Also: accessibility, colour contrast, WCAG, legibility, readable
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-legible .see { padding: 20px 18px; color: var(--a); background: var(--b); border: 2px solid #17191c; border-radius: 12px; } .u-legible .see b { display: block; font-size: 2.5rem; line-height: .95; font-weight: 850; letter-spacing: -.05em; } .u-legible .see p { margin-top: 10px; } .u-legible h3 { min-height: 2.2em; margin-top: 14px; } .u-legible .two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 12px 0; } .u-legible label { display: flex; align-items: center; gap: 10px; height: 56px; padding: 0 10px; font-weight: 650; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 11px; } .u-legible label:focus-within { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-legible input { appearance: none; width: 36px; height: 36px; padding: 0; background: none; border: 0; cursor: pointer; } .u-legible input::-webkit-color-swatch-wrapper { padding: 0; } .u-legible input::-webkit-color-swatch, .u-legible input::-moz-color-swatch { border: 2px solid #17191c; border-radius: 7px; } .u-legible .u-btn { width: 100%; } .u-legible > p { margin-top: 10px; }
</style>
<section class="u-box u-legible"><div class="see"><b>Fresh fish, Fridays</b><p>Round the back, after ten, until it’s gone.</p></div><h3 role="status"></h3><div class="two"><label><input type="color" value="#e8862e">Words</label><label><input type="color" value="#fff6e0">Behind</label></div><button type="button" class="u-btn main">Nudge it until I can</button><p></p></section>
<script>
const root = document.querySelector('.u-legible'), [a, b] = root.querySelectorAll('input'), nudge = root.querySelector('button'), rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)), light = hex => { const [r, g, bl] = rgb(hex).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * bl; }, ratio = (x, y) => { const [hi, lo] = [light(x), light(y)].sort((p, q) => q - p); return (hi + .05) / (lo + .05); };
const show = () => { const r = ratio(a.value, b.value); root.style.setProperty('--a', a.value); root.style.setProperty('--b', b.value); root.querySelector('h3').textContent = r >= 4.5 ? 'You can read all of it' : r >= 3 ? 'The heading’s fine. The small print isn’t' : 'You can’t really read any of it'; root.querySelector(':scope > p').textContent = `It’s ${(Math.floor(r * 10) / 10).toFixed(1)} to 1. Headings need 3, and small print needs 4.5.`; nudge.disabled = r >= 4.5; nudge.textContent = r >= 4.5 ? 'Nothing to do' : 'Nudge it until I can'; }; root.addEventListener('input', show); nudge.addEventListener('click', () => { const to = light(b.value) > .18 ? 0 : 255; let k = 0, hex = a.value; const from = rgb(a.value); while (ratio(hex, b.value) < 4.5 && k < 1) { k += .02; hex = `#${from.map(v => Math.round(v + (to - v) * k).toString(16).padStart(2, '0')).join('')}`; } a.value = hex; show(); }); show();
</script>
```

## File permissions
Who can read it, change it and run it. And what 754 means.
> Build the permissions box for a file server run by a choir.
- Three people down the side, three things along the top. Press a square.
- The number and the letters change as you do, and you can type the number.
- One sentence says what it adds up to.
- If anybody at all could change it, it says so in red.
Avoid: nine tick boxes in a row, "chmod" with no help, a number you have to add up yourself.
Done: somebody finally knows what 644 is.
Also: chmod, rwx, access, unix, octal
Stage: 540
```html
<style>
/*kit*/
/*field*/
.u-perms h3 { min-height: 3.3em; } .u-perms h3.bad { color: var(--u-danger); } .u-perms table { table-layout: fixed; width: 100%; margin: 12px 0; border-collapse: separate; border-spacing: 6px; } .u-perms th { font-weight: 650; } .u-perms tbody th { text-align: left; } .u-perms td { padding: 0; } .u-perms tr > :first-child { width: 5.2rem; } .u-perms td button { display: block; width: 100%; height: 54px; padding: 0; font: 750 1.375rem/1 ui-monospace, Menlo, monospace; color: transparent; background: #fff; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-perms td [aria-pressed="true"] { color: #17191c; background: var(--k); } .u-perms td button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-perms .as { display: flex; align-items: center; gap: 14px; font: 700 1.25rem/1 ui-monospace, Menlo, monospace; } .u-perms .as input { width: 5.6rem; font: 800 1.5rem/1 ui-monospace, Menlo, monospace; text-align: center; }
</style>
<section class="u-box u-perms"><h3 role="status"></h3><table><thead><tr><td></td><th scope="col">Read</th><th scope="col">Change</th><th scope="col">Run</th></tr></thead><tbody></tbody></table><p class="as"><input class="u-input" inputmode="numeric" maxlength="3" aria-label="As a number"><span></span></p></section>
<script>
const who = ['You', 'The choir', 'Anyone'], inks = ['#8ecbf5', '#f8b62b', '#c8dc4b'], letters = 'rwx', does = ['Read', 'Change', 'Run'], root = document.querySelector('.u-perms'), body = root.querySelector('tbody'), field = root.querySelector('input'); let set = [7, 5, 4];
body.innerHTML = who.map((w, i) => `<tr><th scope="row">${w}</th>${[0, 1, 2].map(j => `<td><button type="button" data-i="${i}" data-j="${j}" style="--k: ${inks[j]}" aria-label="${w}: ${does[j].toLowerCase()}">${letters[j]}</button></td>`).join('')}</tr>`).join(''); const has = (i, j) => set[i] & 4 >> j;
const show = typing => { body.querySelectorAll('button').forEach(b => { b.ariaPressed = !!has(b.dataset.i, b.dataset.j); }); if (!typing) field.value = set.join(''); root.querySelector('.as span').textContent = set.map((_, i) => [...letters].map((l, j) => has(i, j) ? l : '-').join('')).join(''); const most = j => has(2, j) ? 'Anyone' : has(1, j) ? 'The choir' : has(0, j) ? 'Only you' : 'Nobody', h = root.querySelector('h3'), bad = !!has(2, 1), [read, change] = [most(0), most(1)]; h.className = bad ? 'bad' : ''; h.textContent = bad ? 'Anyone at all could change this. That’s how you lose a file' : read === change ? `${read} can read it and change it` : `${read} can read it. ${change} can change it`; };
body.addEventListener('click', event => { const { i, j } = event.target.dataset; if (i) { set[i] ^= 4 >> j; show(); } }); field.addEventListener('input', () => { field.value = field.value.replace(/[^0-7]/g, ''); if (field.value.length === 3) { set = [...field.value].map(Number); show(true); } }); field.addEventListener('blur', () => show()); show();
</script>
```

## Box model
You asked for 160 wide. Here's why it isn't.
> Build the box inspector for a course that teaches people to make websites.
- It's a real box, with every layer in its own colour.
- Three layers, and each has a plus and a minus. It moves as you press.
- The ruler underneath says how wide it's really come out.
- One switch counts it all in, and the ruler goes back to 160.
Avoid: a diagram that never moves, twelve number boxes, "box-sizing" with no picture.
Done: someone says "oh, it's the padding", out loud.
Also: margin, padding, border, inspector, layout, CSS
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-box-model { --w: 28rem; } .u-box-model h3 { font-size: 1.875rem; } .u-box-model .stage { display: grid; place-items: center; height: 236px; margin: 12px 0 10px; } .u-box-model .m { background: #f8b62b; padding: var(--margin); } .u-box-model .b { border: var(--border) solid #17191c; width: var(--outer); background: #c8dc4b; padding: var(--padding); transition: width .15s; } .u-box-model .c { display: grid; place-items: center; height: 60px; font-weight: 750; color: #17191c; background: #fff; overflow: hidden; } .u-box-model .ruler { display: flex; align-items: center; gap: 8px; width: var(--real); margin-top: 10px; font-weight: 800; } .u-box-model .ruler::before, .u-box-model .ruler::after { content: ""; flex: 1; height: 12px; border: solid; border-width: 0 0 2px 2px; translate: 0 -5px; } .u-box-model .ruler::after { border-width: 0 2px 2px 0; } .u-box-model .row { display: grid; grid-template-columns: 22px 1fr 44px 2.4rem 44px; align-items: center; gap: 8px; min-height: 52px; border-top: 1px solid; font-weight: 650; } .u-box-model .row i { width: 22px; height: 22px; background: var(--k); border: 2px solid #17191c; border-radius: 5px; } .u-box-model .row output { font-size: 1.125rem; font-weight: 800; text-align: center; } .u-box-model .row .u-btn { --pad: 0; } .u-box-model label { display: flex; align-items: center; justify-content: space-between; min-height: 54px; font-weight: 650; border-top: 1px solid; }
</style>
<section class="u-box u-box-model"><h3 role="status"></h3><div class="stage"><div><div class="m"><div class="b"><div class="c">160 wide</div></div></div><p class="ruler" style="margin-inline: auto"></p></div></div><div class="rows"></div><label>Count it all in the 160<input type="checkbox" role="switch" class="u-switch"></label></section>
<script>
const set = { Margin: [20, 28, 4, '#f8b62b'], Border: [4, 12, 2, '#17191c'], Padding: [16, 28, 4, '#c8dc4b'] }, root = document.querySelector('.u-box-model'), rows = root.querySelector('.rows'), all = root.querySelector('.u-switch');
rows.innerHTML = Object.entries(set).map(([name, [, , , k]]) => `<div class="row"><i style="--k: ${k}"></i>${name}<button type="button" class="u-btn" data-n="${name}" data-by="-1" aria-label="Less ${name.toLowerCase()}">−</button><output></output><button type="button" class="u-btn" data-n="${name}" data-by="1" aria-label="More ${name.toLowerCase()}">+</button></div>`).join('');
const show = () => { const [m, b, p] = Object.values(set).map(s => s[0]), real = all.checked ? 160 : 160 + (b + p) * 2; root.style.cssText = `--margin: ${m}px; --border: ${b}px; --padding: ${p}px; --outer: ${real}px; --real: ${real}px`; root.querySelector('.ruler').innerHTML = `<span>${real}</span>`; root.querySelector('h3').textContent = real === 160 ? all.checked && b + p ? 'It’s 160, whatever you do' : 'It’s 160, like you asked' : `It’s ${real} wide, not 160`; Object.values(set).forEach(([v, most], i) => { const [less, more] = rows.children[i].querySelectorAll('button'); rows.children[i].querySelector('output').textContent = v; less.disabled = !v; more.disabled = v >= most; }); }; rows.addEventListener('click', event => { const { n, by } = event.target.dataset; if (n) { const s = set[n]; s[0] = Math.max(0, Math.min(s[1], s[0] + by * s[2])); show(); } }); all.addEventListener('change', show); show();
</script>
```

## Debugger
One line at a time, and what changed.
> Build the "watch it run" view for a site that teaches programming to adults.
- The line it's about to do is marked, and said in plain words.
- What it's remembering is next to it. What just changed lights up.
- Press a line's number to put a dot on it, and Run stops there.
- You can start again as often as you like.
Avoid: eleven panels, "Step over", "Step into", a call stack on day one.
Done: they see why it's four cups and not five.
Also: breakpoint, step through, watch, variables, trace
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-debug { --w: 31rem; } .u-debug h3 { min-height: 2.2em; font-size: 1.75rem; } .u-debug ol { margin: 10px 0; padding: 8px 0; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-debug li { display: flex; align-items: center; height: 38px; font: 1rem/1 ui-monospace, Menlo, monospace; white-space: pre; } .u-debug li.now { font-weight: 700; background: #f8b62b; } .u-debug li button { position: relative; width: 46px; height: 38px; margin-right: 8px; padding: 0; font: inherit; color: #5d646c; background: none; border: 0; cursor: pointer; } .u-debug li.now button { color: inherit; } .u-debug li button[aria-pressed="true"] { color: #fff; } .u-debug li [aria-pressed="true"]::before { content: ""; position: absolute; z-index: -1; inset: 5px 9px; background: #b0300c; border-radius: 50%; } .u-debug li { position: relative; z-index: 0; } .u-debug li button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -3px; } .u-debug dl { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; } .u-debug dl div { display: flex; align-items: center; justify-content: space-between; height: 58px; padding: 0 14px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 11px; } .u-debug dl .new { background: #c8dc4b; } .u-debug dt { font: 700 1rem/1 ui-monospace, Menlo, monospace; } .u-debug dd { font-size: 1.75rem; font-weight: 850; } .u-debug footer { display: flex; gap: 8px; } .u-debug footer .u-btn { --pad: 12px; }
</style>
<section class="u-box u-debug"><h3 role="status"></h3><ol></ol><dl></dl><footer><button type="button" class="u-btn main">Next line</button><button type="button" class="u-btn">Run</button><button type="button" class="u-btn">Start again</button></footer></section>
<script>
const code = ['let pot = 4', 'let cups = 0', 'while (pot > 0) {', '  cups = cups + 1', '  pot = pot - 1', '}', 'say(cups)'], says = { 1: 'Next, it fills the pot', 2: 'Next, it starts counting from nought', 3: 'Next, is there any left in the pot?', 4: 'Next, that’s one more cup', 5: 'Next, the pot goes down by one', 7: 'Next, it says how many' }, root = document.querySelector('.u-debug'), list = root.querySelector('ol'), [step, run, again] = root.querySelectorAll('footer button'), dots = new Set([5]); let trace, line, mem, was;
function* go() { const v = {}; yield 1; v.pot = 4; mem = { ...v }; yield 2; v.cups = 0; mem = { ...v }; for (;;) { yield 3; if (v.pot <= 0) break; yield 4; v.cups++; mem = { ...v }; yield 5; v.pot--; mem = { ...v }; } yield 7; }
const show = () => { list.innerHTML = code.map((text, i) => `<li class="${i + 1 === line ? 'now' : ''}"><button type="button" data-n="${i + 1}" aria-pressed="${dots.has(i + 1)}" aria-label="Stop at line ${i + 1}">${i + 1}</button>${text.replace('>', '&gt;')}</li>`).join(''); root.querySelector('dl').innerHTML = ['pot', 'cups'].map(k => `<div class="${mem[k] !== was[k] ? 'new' : ''}"><dt>${k}</dt><dd>${mem[k] ?? '?'}</dd></div>`).join(''); root.querySelector('h3').textContent = line ? says[line] : `It says “${mem.cups}”, and that’s the end`; step.disabled = run.disabled = !line; }, next = () => { was = mem; line = trace.next().value; }, begin = () => { mem = {}; trace = go(); next(); };
step.addEventListener('click', () => { next(); show(); }); run.addEventListener('click', () => { const from = mem; do next(); while (line && !dots.has(line)); was = from; show(); }); again.addEventListener('click', () => { begin(); show(); }); list.addEventListener('click', event => { const n = +event.target.dataset.n; if (n) { if (!dots.delete(n)) dots.add(n); show(); list.querySelector(`[data-n="${n}"]`).focus({ preventScroll: true }); } }); begin(); for (let i = 0; i < 7; i++) next(); show();
</script>
```

## Server rack
What's in the cupboard, and what would fit.
> Build the map of the server cupboard at a small college.
- It's drawn the way the cupboard looks, and numbered from the bottom.
- Press a box to see what it does and who to ring about it.
- Say how tall the new one is, and only the gaps that would take it light up.
- The one that needs a look is striped as well as red, and says why.
Avoid: a table of serial numbers, a wall of green lights, "asset".
Done: nobody unplugs the phones.
Also: data centre, rack elevation, rack unit, network cabinet, equipment map
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-rack { --w: 33rem; } .u-rack > div { display: grid; grid-template-columns: 1.35fr 1fr; gap: 22px; } .u-rack svg { overflow: visible; } .u-rack g[role] { cursor: pointer; } .u-rack g[role]:focus-visible { outline: 3px solid transparent; } .u-rack g[role]:focus-visible .edge, .u-rack .on .edge { stroke: #2f55e0; stroke-width: 6; } .u-rack text { font: 700 15px var(--u-font); fill: #17191c; } .u-rack .no { font-weight: 500; text-anchor: end; fill: var(--u-ink); } .u-rack h3 { min-height: 2.16em; } .u-rack p { min-height: 5.6em; margin: 8px 0 16px; } .u-rack fieldset { margin: 0; padding: 0; border: 0; } .u-rack legend { margin-bottom: 8px; font-size: 1rem; font-weight: 650; letter-spacing: 0; } .u-rack .size { display: flex; gap: 6px; } .u-rack .size .u-btn { flex: 1; --pad: 0; } @media (max-width: 30rem) { .u-rack > div { grid-template-columns: 1fr; } .u-rack h3 { min-height: 0; } .u-rack p { min-height: 2.8em; } .u-rack .tell { grid-row: 1; } }
</style>
<section class="u-box u-rack"><div><svg viewBox="-34 -12 306 488" role="group" aria-label="The cupboard, from the top"></svg><div class="tell"><h3 role="status"></h3><p></p><fieldset><legend>I’ve got a new one that’s</legend><div class="size"><button type="button" class="u-btn" data-size="1">1 high</button><button type="button" class="u-btn" data-size="2">2 high</button><button type="button" class="u-btn" data-size="3">3 high</button></div></fieldset></div></div></section>
<script>
const root = document.querySelector('.u-rack'), svg = root.querySelector('svg'), tall = 29, units = 16, kit = [{ at: 16, high: 1, kind: 'ports', name: 'Where the cables come in', says: 'Every socket in the building ends up here. Don’t tidy it.' }, { at: 15, high: 1, kind: 'ports', name: 'The phones', says: 'All of them, and the lift alarm. Ring Marta first, on a mobile.' }, { at: 13, high: 1, kind: 'thin', name: 'Door locks', says: 'If this goes off the doors stay locked. Ring the caretaker.' }, { at: 12, high: 1, kind: 'thin', name: 'Email', says: 'Staff only. The students have never opened theirs.' }, { at: 10, high: 2, kind: 'box', name: 'Timetables', says: 'Quiet all year and then very busy in September. Ring Ife.' }, { at: 4, high: 4, kind: 'disks', name: 'The film students’ work', says: 'Disk six is dying. There’s a spare in the drawer. Ring Joel.', bad: true }, { at: 1, high: 2, kind: 'battery', name: 'Batteries', says: 'Eleven minutes’ worth, which is long enough to switch off nicely.' }]; let picked = kit[5], size = 0, made = 0;
const y = (at, high) => (units - at - high + 1) * tall, art = { ports: h => Array.from({ length: 12 }, (_, i) => `<path fill="#17191c" d="M${74 + i * 15} 9h10v11h-10z"/>`).join('') + '<path fill="#f8b62b" d="M12 11h42v7H12z"/>', thin: () => '<path stroke="#17191c" stroke-width="3" stroke-linecap="round" d="M70 11h92M70 18h92"/><circle cx="20" cy="14.5" r="5" fill="#c8dc4b"/><path fill="#17191c" d="M196 10h46v9h-46z"/>', box: h => `<path stroke="#17191c" stroke-width="3" stroke-linecap="round" d="M70 14h170M70 23h170M70 32h170M70 41h170"/><circle cx="26" cy="${h / 2}" r="11" fill="#fff" stroke="#17191c" stroke-width="3"/>`, disks: (h, b) => Array.from({ length: 8 }, (_, i) => `<g transform="translate(${10 + i % 4 * 61} ${12 + (i > 3) * 47})"><rect width="55" height="40" rx="4" fill="${b.bad && i === 5 ? 'url(#u-bad)' : '#fff'}" stroke="#17191c" stroke-width="2.5"/><path stroke="${b.bad && i === 5 ? '#fff' : '#17191c'}" stroke-width="3" stroke-linecap="round" d="M9 31h22"/></g>`).join(''), battery: h => `<rect x="16" y="12" width="92" height="${h - 26}" rx="4" fill="#17191c"/><path fill="#c8dc4b" d="M22 18h14v20H22zm18 0h14v20H40zm18 0h14v20H58zm18 0h14v20H76z"/><path fill="none" stroke="#17191c" stroke-width="3" d="M150 16h90v22h-90z"/>` }, inks = { ports: '#8ecbf5', thin: '#fffaf0', box: '#c8dc4b', disks: '#cfd4da', battery: '#f8b62b' };
const free = high => { const used = new Set(kit.flatMap(b => Array.from({ length: b.high }, (_, i) => b.at + i))), out = []; for (let at = units; at >= 1; at--) { if (used.has(at)) continue; let run = 1; while (at - run >= 1 && !used.has(at - run)) run++; if (run >= high) out.push(at - run + 1); at -= run; } return out; };
const show = focus => { const gaps = size ? free(size) : []; svg.innerHTML = `<defs><pattern id="u-bad" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path fill="#b0300c" d="M0 0h10v10H0z"/><path fill="#17191c" d="M0 0h4v10H0z"/></pattern></defs><rect x="-10" y="-10" width="280" height="${units * tall + 20}" rx="8" fill="#17191c"/><path fill="#54595f" d="M0 0h260v${units * tall}H0z"/>${Array.from({ length: units }, (_, i) => `<text class="no" x="-16" y="${i * tall + 20}">${units - i}</text>`).join('')}${kit.map((b, i) => { const h = b.high * tall - 2; return `<g role="button" tabindex="0" data-i="${i}" class="${b === picked ? 'on' : ''}" aria-pressed="${b === picked}" aria-label="${b.name}, ${b.high} high, at ${b.at}" transform="translate(0 ${y(b.at, b.high) + 1})"><rect class="edge" x="1" width="258" height="${h}" rx="4" fill="${inks[b.kind]}" stroke="#17191c" stroke-width="2"/>${art[b.kind](h, b)}</g>`; }).join('')}${gaps.map(at => `<g role="button" tabindex="0" data-gap="${at}" aria-label="Put it at ${at}" transform="translate(0 ${y(at, size) + 1})"><rect class="edge" x="2" y="1" width="256" height="${size * tall - 4}" rx="4" fill="#fff" stroke="#17191c" stroke-width="3" stroke-dasharray="8 6"/><text x="130" y="${size * tall / 2 + 4}" text-anchor="middle">It’d go here</text></g>`).join('')}`;
  root.querySelector('h3').textContent = size ? gaps.length ? gaps.length === 1 ? 'There’s one gap for that' : `There are ${gaps.length} gaps for that` : 'Nowhere’s big enough' : picked.name; root.querySelector('p').textContent = size ? gaps.length ? 'Press the one you want.' : 'Something’ll have to move, and it won’t be the phones.' : picked.says; root.querySelectorAll('[data-size]').forEach(b => { b.ariaPressed = +b.dataset.size === size; }); if (focus) svg.querySelector(focus)?.focus(); };
const press = g => { if (g.dataset.gap) { kit.push(picked = { at: +g.dataset.gap, high: size, kind: size > 1 ? 'box' : 'thin', name: `New one, number ${++made}`, says: 'Write down who to ring before you forget.' }); size = 0; show(`[data-i="${kit.length - 1}"]`); } else { picked = kit[g.dataset.i]; size = 0; show(`[data-i="${g.dataset.i}"]`); } };
svg.addEventListener('click', event => { const g = event.target.closest('g[role]'); if (g) press(g); }); svg.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('g[role]')) { event.preventDefault(); press(event.target); } });
root.querySelector('.size').addEventListener('click', event => { const n = +event.target.dataset.size; if (n) { size = size === n ? 0 : n; show(); } }); show();
</script>
```
