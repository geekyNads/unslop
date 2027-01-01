---
title: Settings
order: 15
group: Accounts and forms
intro: Where people go when something's annoying them. They'd like it to stop, and then they'd like to leave.
ink: sky
cover: speed-test 600
---

## Speed test
How fast it is, and what that's fast enough for.
> Build the "is it the Wi-Fi?" test for a broadband company in the hills.
- One button. The needle climbs while it's testing and settles on the answer.
- The heading says what the number means, in films.
- Underneath it's three things people really do, and whether they'd work.
- The numbers jump further as they go up, because 5 to 20 matters more than 200 to 215.
Avoid: jitter and ping before anything else, three dials, a grade out of ten.
Done: it wasn't the Wi-Fi.
Also: internet speed, bandwidth, broadband, speedometer, connection test
Stage: 600
```html
<style>
/*kit*/
/*btn*/
.u-speed h3 { min-height: 2.2em; font-size: 1.75rem; } .u-speed .dial { margin: 8px 0 2px; stroke-linecap: round; } .u-speed .dial text { font: 700 16px var(--u-font); text-anchor: middle; fill: currentColor; } .u-speed .dial .n { font-size: 54px; font-weight: 850; letter-spacing: -3px; } .u-speed .u-btn { width: 100%; margin-bottom: 8px; } .u-speed li { display: flex; align-items: center; gap: 10px; min-height: 36px; } .u-speed li svg { flex: none; width: 24px; padding: 4px; background: #c8dc4b; border: 1.5px solid #17191c; border-radius: 50%; fill: none; stroke: #17191c; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .u-speed li.no svg { background: #f2542d; }
</style>
<section class="u-box u-speed"><h3 role="status"></h3><svg class="dial" viewBox="0 0 320 224" aria-hidden="true"></svg><button type="button" class="u-btn main">Test it</button><ul></ul></section>
<script>
const stops = [0, 5, 20, 50, 100, 300], uses = [['A video call that doesn’t freeze', 8], ['Four films at once', 40], ['The goat camera, all day, in 4K', 90]], root = document.querySelector('.u-speed'), dial = root.querySelector('.dial'), button = root.querySelector('button');
const angle = v => { const i = Math.max(0, stops.findLastIndex((s, k) => s <= v && k < 5)); return -120 + (i + (v - stops[i]) / (stops[i + 1] - stops[i])) * 48; }, at = (a, r) => `${(160 + Math.sin(a * Math.PI / 180) * r).toFixed(1)} ${(144 - Math.cos(a * Math.PI / 180) * r).toFixed(1)}`, arc = a => `M${at(-120, 112)}A112 112 0 ${a > 60 ? 1 : 0} 1 ${at(a, 112)}`;
const paint = v => { const a = angle(v); dial.innerHTML = `<g fill="none"><path d="${arc(120)}" stroke="#17191c" stroke-width="30"/><path d="${arc(120)}" stroke="#fff" stroke-width="24"/><path d="${arc(a)}" stroke="#f8b62b" stroke-width="24"/></g>${stops.map((s, i) => `<text x="${at(-120 + i * 48, 80).split(' ')[0]}" y="${+at(-120 + i * 48, 80).split(' ')[1] + 6}">${s}</text>`).join('')}<path d="M${at(a - 90, 8)}L${at(a, 100)}L${at(a + 90, 8)}z" fill="#f2542d" stroke="#17191c" stroke-width="3" stroke-linejoin="round"/><circle cx="160" cy="144" r="11" fill="#17191c"/><text class="n" x="160" y="214">${Math.round(v)}</text>`; };
const show = v => { paint(v); root.querySelector('h3').textContent = v >= 90 ? 'Very fast. It isn’t the Wi-Fi' : v >= 40 ? 'Fast enough for four films at once' : v >= 8 ? 'All right, if only one of you’s watching' : 'Slow. Try it nearer the box'; root.querySelector('ul').innerHTML = uses.map(([name, need]) => `<li class="${v < need ? 'no' : ''}"><svg viewBox="0 0 24 24" role="img" aria-label="${v < need ? 'No' : 'Yes'}"><path d="${v < need ? 'M5 5l14 14M19 5L5 19' : 'M4 13l5 6L20 5'}"/></svg>${name}</li>`).join(''); };
button.addEventListener('click', () => { const end = [118, 12, 5, 64][Math.floor(Math.random() * 4)], began = performance.now(); button.disabled = true; root.querySelector('h3').textContent = 'Testing it. Don’t start a film'; const step = now => { const t = Math.min(1, (now - began) / 2800); paint(end * (1 - (1 - t) ** 3) * (1 + Math.sin(t * 34) * .16 * (1 - t))); if (t < 1) return requestAnimationFrame(step); button.disabled = false; button.textContent = 'Test it again'; show(end); }; requestAnimationFrame(step); }); show(64);
</script>
```

## Notification matrix
What's allowed to interrupt you, and how.
> Build the notification settings for an app that looks after a village's goats.
- What happened goes down the side, and how you'd hear goes across the top.
- The heading adds it up: how many buzzes and how many emails that is in a week.
- Press the top of a column to have all of it, or none of it.
- One can't be turned off. It's locked, and it says why.
Avoid: forty switches on five pages, "push", "transactional".
Done: they still hear about the goat, and nothing else.
Also: notification settings, alert settings, preferences grid, channels
Stage: half 560
```html
<style>
/*kit*/
/*tick*/
.u-tell { --w: 32rem; } .u-tell h3 { font-size: 1.75rem; } .u-tell table { width: 100%; margin: 10px 0; border-collapse: collapse; } .u-tell :is(th, td) { height: 54px; padding: 0; text-align: center; border-bottom: 1px solid; } .u-tell tbody th { padding-right: 8px; line-height: 1.15; font-weight: 650; text-align: left; } .u-tell thead th { width: 4.5rem; height: 46px; } .u-tell thead button { height: 36px; padding: 0 8px; font: 750 1rem/1 var(--u-font); color: inherit; text-decoration: underline; text-underline-offset: 4px; background: none; border: 0; border-radius: 6px; cursor: pointer; } .u-tell thead button:focus-visible { outline: 3px solid var(--u-accent); } .u-tell td label { display: grid; place-items: center; height: 100%; cursor: pointer; } @media (max-width: 26rem) { .u-tell h3 { min-height: 2.2em; } .u-tell thead th { width: 3.7rem; } .u-tell thead button { padding: 0 2px; } }
</style>
<section class="u-box u-tell"><h3 role="status"></h3><table><thead><tr><td style="border-bottom: 1px solid"></td></tr></thead><tbody></tbody></table><p>You can’t turn goats off your phone. Somebody has to go and get them.</p></section>
<script>
const ways = ['Phone', 'Email', 'Here'], kinds = [['Somebody replies', 12, [1, 0, 1]], ['A goat gets out', 1, [1, 1, 1]], ['New people join', 4, [0, 1, 1]], ['Friday round-up', 1, [0, 1, 0]], ['Offers on feed', 6, [0, 0, 1]]], root = document.querySelector('.u-tell'), body = root.querySelector('tbody'), locked = (i, j) => i === 1 && j === 0, many = (n, one) => `${n || 'no'} ${one}${n === 1 ? '' : /z$/.test(one) ? 'zes' : 's'}`;
root.querySelector('thead tr').insertAdjacentHTML('beforeend', ways.map(w => `<th scope="col"><button type="button">${w}</button></th>`).join('')); body.innerHTML = kinds.map(([name, , on], i) => `<tr><th scope="row">${name}</th>${on.map((yes, j) => `<td><label><input class="u-tick" type="checkbox" aria-label="${name}: ${ways[j]}" ${yes ? 'checked' : ''} ${locked(i, j) ? 'disabled' : ''}></label></td>`).join('')}</tr>`).join('');
const boxes = j => [...body.rows].map(r => r.querySelectorAll('input')[j]), week = j => boxes(j).reduce((a, b, i) => a + (b.checked ? kinds[i][1] : 0), 0), show = () => { root.querySelector('h3').textContent = `That’s ${many(week(0), 'buz')} and ${many(week(1), 'email')} a week`; };
body.addEventListener('change', show); root.querySelector('thead').addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const all = boxes(ways.indexOf(b.textContent)).filter(x => !x.disabled), on = !all.every(x => x.checked); for (const x of all) x.checked = on; show(); }); show();
</script>
```

## Quiet hours
When it's to leave you alone, and who's allowed to anyway.
> Build the "do not disturb" settings for a phone that lives by the bed.
- The night's one dark strip across the day. Drag either end of it.
- The heading's the whole rule, the way you'd tell somebody.
- Three things can still get through, and you pick which.
- The arrow keys move an end by a quarter of an hour.
Avoid: two time fields and an am/pm, a schedule with seven rows, a moon icon and nothing else.
Done: it's quiet, and Marnie can still ring.
Also: do not disturb, focus mode, silent, schedule, sleep
Stage: 560
```html
<style>
/*kit*/
/*switch*/
.u-quiet h3 { min-height: 2.2em; font-size: 2rem; } .u-quiet .day { position: relative; height: 72px; margin-top: 14px; background: #fff; border: 2px solid #17191c; border-radius: 12px; touch-action: none; } .u-quiet .dark { position: absolute; top: 0; bottom: 0; left: calc(var(--a) * 100%); right: calc(100% - var(--b) * 100%); display: grid; place-items: center; overflow: hidden; background: #17191c; } .u-quiet .dark svg { width: 26px; fill: #f8b62b; } .u-quiet [role="slider"] { position: absolute; top: -8px; width: 28px; height: 84px; margin-left: -14px; padding: 0; background: #f8b62b; border: 2px solid #17191c; border-radius: 9px; cursor: ew-resize; touch-action: none; } .u-quiet [role="slider"]::before { content: ""; position: absolute; inset: 28px 9px; border: solid #17191c; border-width: 0 2px; } .u-quiet [role="slider"]:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-quiet .hours { display: flex; justify-content: space-between; margin: 14px 0 18px; } .u-quiet li label { display: flex; align-items: center; justify-content: space-between; min-height: 52px; font-weight: 650; border-top: 1px solid; cursor: pointer; } .u-quiet .who { min-height: 4.2em; margin-bottom: 8px; }
</style>
<section class="u-box u-quiet"><h3 role="status"></h3><div class="day"><span class="dark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15A9 9 0 1 1 10 3a7 7 0 0 0 10 12z"/></svg></span><button type="button" role="slider" aria-label="Quiet from"></button><button type="button" role="slider" aria-label="Quiet till"></button></div><div class="hours"><span>noon</span><span>midnight</span><span>noon</span></div><p class="who"></p><ul></ul></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-quiet'), day = root.querySelector('.day'), ends = day.querySelectorAll('button'), at = [600, 1140], who = [['Marnie', true], ['Anybody who rings twice', true], ['The goat alarm', false]], short = ['Marnie', 'anybody who rings twice', 'the goats'];
const say = t => { const m = (t + 720) % 1440, h = Math.floor(m / 60), r = m % 60; return m ? m === 720 ? 'noon' : `${h % 12 || 12}${r ? `:${r}` : ''}` : 'midnight'; }, show = () => { day.style.setProperty('--a', at[0] / 1440); day.style.setProperty('--b', at[1] / 1440); ends.forEach((b, i) => { b.style.left = `${at[i] / 14.4}%`; b.ariaValueMin = 0; b.ariaValueMax = 1440; b.ariaValueNow = at[i]; b.ariaValueText = say(at[i]); }); const long = (at[1] - at[0]) / 60, ok = short.filter((_, i) => who[i][1]); root.querySelector('h3').textContent = `Leave me alone from ${say(at[0])} till ${say(at[1])}`; root.querySelector('.who').textContent = `That’s ${long} hours. ${ok.length ? `You’ll still hear ${ok.length < 2 ? ok[0] : `${ok.slice(0, -1).join(', ')} and ${ok.at(-1)}`}.` : 'Nobody gets through at all.'}`; };
const set = (i, t) => { t = Math.round(t / 15) * 15; at[i] = i ? Math.min(1440, Math.max(at[0] + 60, t)) : Math.max(0, Math.min(at[1] - 60, t)); show(); }; ends.forEach((b, i) => { drag(b, event => { const box = day.getBoundingClientRect(); set(i, (event.clientX - box.left) / box.width * 1440); }); b.addEventListener('keydown', event => { const by = { ArrowLeft: -15, ArrowDown: -15, ArrowRight: 15, ArrowUp: 15 }[event.key]; if (by) { event.preventDefault(); set(i, at[i] + by); } }); });
root.querySelector('ul').innerHTML = who.map(([name, on]) => `<li><label>${name}<input type="checkbox" role="switch" class="u-switch" ${on ? 'checked' : ''}></label></li>`).join(''); root.querySelector('ul').addEventListener('change', event => { who[[...root.querySelectorAll('li')].indexOf(event.target.closest('li'))][1] = event.target.checked; show(); }); show();
</script>
```

## Text size
Make it bigger, and watch it get bigger.
> Build the reading settings for a village newsletter that's mostly read by people over sixty.
- The preview's a real page, so you can see what happens to the lines.
- It tells you what size it is in its own words, at its own size.
- Bolder and roomier are separate, because bigger isn't always the problem.
- It never gets so big that a word doesn't fit.
Avoid: S, M, L, a preview that just says "Aa", having to press Save to see it.
Done: the glasses stay in the car.
Also: font size, reading settings, larger text, zoom, legibility
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-size { --w: 30rem; } .u-size .page { height: 312px; padding: 20px; overflow: auto; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; font-size: calc(var(--s) * 1px); line-height: var(--l, 1.35); font-weight: var(--b, 400); } .u-size .page:focus-visible { outline: 3px solid var(--u-accent); } .u-size .page h3 { margin-bottom: .5em; font-size: 1.4em; line-height: 1.1; } .u-size .page p + p { margin-top: .7em; } .u-size .how { display: flex; align-items: center; gap: 14px; margin: 14px 0; font-weight: 800; } .u-size .how .u-range { flex: 1; } .u-size .how span { font-size: 1rem; } .u-size .how span:last-child { font-size: 2rem; } .u-size .two { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
</style>
<section class="u-box u-size"><article class="page" tabindex="0" aria-label="Preview"><h3></h3><p role="status"></p><p>The bus shelter’s been painted again. It’s green now, and so is Bill. Please don’t sit in it till Thursday.</p><p>The goat’s been seen near the chapel. If you’ve got a gate, shut it.</p></article><div class="how"><span aria-hidden="true">A</span><div class="u-range"><input type="range" min="0" max="5" value="2" aria-label="Text size"></div><span aria-hidden="true">A</span></div><div class="two"><button type="button" class="u-btn" aria-pressed="false">Bolder</button><button type="button" class="u-btn" aria-pressed="false">More space</button></div></section>
<script>
const sizes = [[14, 'This is small', 'It’s fine if you’re twenty and it’s sunny.'], [17, 'This is the usual size', 'It’s what most people have, because they’ve never looked.'], [20, 'This is a bit bigger', 'Lots of people like this one. Nobody can tell.'], [24, 'This is big', 'You can leave your glasses in the car.'], [28, 'This is very big', 'Ruth can read it from the gate.'], [32, 'This is huge', 'The goat can read it.']], root = document.querySelector('.u-size'), page = root.querySelector('.page'), slide = root.querySelector('input'), [bold, roomy] = root.querySelectorAll('button');
const show = () => { const [s, title, text] = sizes[slide.value]; page.style.setProperty('--s', s); page.querySelector('h3').textContent = title; page.querySelector('p').textContent = text; slide.parentNode.style.setProperty('--at', slide.value / 5); slide.ariaValueText = `${s} pixels`; }; slide.addEventListener('input', show); const press = (b, name, on) => b.addEventListener('click', () => { const yes = b.ariaPressed !== 'true'; b.ariaPressed = yes; yes ? page.style.setProperty(name, on) : page.style.removeProperty(name); }); press(bold, '--b', 650); press(roomy, '--l', 1.8); show();
</script>
```

## Connected apps
Who else can see your things, and when they last looked.
> Build the "what have I let in?" page for a photo and calendar account that's ten years old.
- Each one says what it can see in plain words. Nobody knows what a scope is.
- When it last looked is next to that, because that's how you decide.
- The heading counts the ones that haven't been near it for months.
- Taking one out is one press. It stays in the list till you leave, so you can put it back.
Avoid: a logo and a date, "read:user", a dialog for each one.
Done: the quiz from 2023 can't post as them any more.
Also: authorised apps, integrations access, third-party access, permissions
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-connected-apps { --w: 32rem; } .u-connected-apps h3 { min-height: 2.2em; font-size: 1.75rem; } .u-connected-apps ul { margin-top: 10px; } .u-connected-apps li { display: grid; grid-template-columns: 46px 1fr auto; align-items: center; gap: 12px; min-height: 84px; padding: 8px 0; border-top: 1px solid; } .u-connected-apps li i { display: grid; place-items: center; height: 46px; font-size: 1.5rem; font-weight: 850; font-style: normal; color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 11px; } .u-connected-apps li b { display: block; font-size: 1.125rem; line-height: 1.2; font-weight: 800; letter-spacing: -.02em; } .u-connected-apps li span { line-height: 1.25; } .u-connected-apps li mark { padding: 0 4px; color: #17191c; background: #f8b62b; border-radius: 3px; } .u-connected-apps li .u-btn { --pad: 10px; } .u-connected-apps .gone :is(i, span) { opacity: .5; } .u-connected-apps .gone b { text-decoration: line-through; } @media (max-width: 26rem) { .u-connected-apps li { grid-template-columns: 1fr auto; } .u-connected-apps li i { display: none; } }
</style>
<section class="u-box u-connected-apps"><h3 role="status"></h3><ul></ul></section>
<script>
const apps = [['Quiz Night 2023', 'Can see your friends, and post as you.', 'Last looked three years ago', 1, '#f78fb3'], ['Print My Jumper', 'Can see all your photos.', 'Last looked in March', 1, '#f8b62b'], ['Goat Tracker', 'Can see where you are.', 'Last looked yesterday', 0, '#c8dc4b'], ['Fridge Notes', 'Can see your shopping list.', 'Last looked this morning', 0, '#fff']], gone = new Set(), root = document.querySelector('.u-connected-apps'), list = root.querySelector('ul');
const show = () => { const old = apps.filter((a, i) => a[3] && !gone.has(i)).length; root.querySelector('h3').textContent = old ? `${old < 2 ? 'One of these hasn’t' : 'Two of these haven’t'} looked in for months` : `${apps.length - gone.size || 'None'} left, and you use ${apps.length - gone.size === 1 ? 'it' : 'them'}`; list.innerHTML = apps.map(([name, can, when, stale, k], i) => `<li class="${gone.has(i) ? 'gone' : ''}" style="--k: ${k}"><i aria-hidden="true">${name[0]}</i><span><b>${name}</b>${gone.has(i) ? 'Can’t see anything now.' : `${can} <br>${stale ? `<mark>${when}</mark>` : when}`}</span><button type="button" class="u-btn" data-i="${i}" aria-label="${gone.has(i) ? 'Put back' : 'Take out'} ${name}">${gone.has(i) ? 'Put back' : 'Take out'}</button></li>`).join(''); };
list.addEventListener('click', event => { const i = event.target.dataset.i; if (!i) return; if (!gone.delete(+i)) gone.add(+i); show(); list.querySelector(`[data-i="${i}"]`).focus({ preventScroll: true }); }); show();
</script>
```

## Wi-Fi list
Which one's yours, and how strong it is from here.
> Build the network picker for a tablet that gets carried round a farmhouse.
- The one you're on is at the top, and the heading says so.
- The rest go from strong to weak. The bars and the padlock are the only pictures.
- The password's typed right there, under its name, and you can look at it.
- An open one says that anybody can listen.
Avoid: a new screen for the password, dots you can't check, "authentication error".
Done: they're on Bill's, and it's better.
Also: networks, wireless, connect, join network, hotspot
Stage: 580
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-wifi h3 { font-size: 2rem; } .u-wifi > ul { margin-top: 12px; } .u-wifi li { border-top: 1px solid; } .u-wifi li > button { display: grid; grid-template-columns: 1fr 22px 30px; align-items: center; gap: 8px; width: 100%; height: 56px; padding: 0; font: 650 1.125rem/1 var(--u-font); text-align: left; color: inherit; background: none; border: 0; cursor: pointer; } .u-wifi li > button:focus-visible { outline: 3px solid var(--u-accent); } .u-wifi li.on > button { font-weight: 850; } .u-wifi li svg { fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; } .u-wifi .no { opacity: .22; } .u-wifi form { padding-bottom: 14px; } .u-wifi form div { display: grid; grid-template-columns: 1fr auto; gap: 6px; } .u-wifi form p { margin: 0 0 8px; } .u-wifi form .show { display: flex; align-items: center; gap: 8px; min-height: 40px; }
/*tick*/
</style>
<section class="u-box u-wifi"><h3 role="status"></h3><ul></ul></section>
<script>
const nets = [['Ruth’s kitchen', 2, 1], ['Bill’s barn', 3, 1], ['Mill Road, free', 2, 0], ['Not yours', 1, 1]], root = document.querySelector('.u-wifi'), list = root.querySelector('ul'); let on = 'Ruth’s kitchen', open = 'Bill’s barn', note = '';
const bars = n => `<svg viewBox="0 0 30 24" role="img" aria-label="${['', 'Weak', 'All right', 'Strong'][n]}"><path d="M15 20h.1" stroke-width="5"/><path class="${n > 1 ? '' : 'no'}" d="M9.5 14.5a8 8 0 0 1 11 0"/><path class="${n > 2 ? '' : 'no'}" d="M4 9a16 16 0 0 1 22 0"/></svg>`, lock = '<svg viewBox="0 0 22 24" role="img" aria-label="Needs a password"><path d="M4 11h14v10H4zM7 11V7a4 4 0 0 1 8 0v4"/></svg>';
const show = () => { root.querySelector('h3').textContent = `You’re on ${on}`; list.innerHTML = [...nets].sort((a, b) => (b[0] === on) - (a[0] === on) || b[1] - a[1]).map(([name, n, locked]) => `<li class="${name === on ? 'on' : ''}"><button type="button" value="${name}" ${name === on ? '' : `aria-expanded="${name === open}"`}>${name}${locked ? lock : '<span></span>'}${bars(n)}</button>${name === open && name !== on ? `<form novalidate>${locked ? `<p class="u-hint ${note ? 'bad' : ''}" id="wifi-note">${note || 'It’s on a sticker on the box.'}</p><div><input class="u-input" type="password" aria-label="Password for ${name}" aria-describedby="wifi-note" autocomplete="off"><button class="u-btn main">Join</button></div><label class="show"><input type="checkbox" class="u-tick">Let me see it</label>` : '<p>There’s no password, so anybody can join, and anybody can listen. Don’t do your banking.</p><button class="u-btn">Join it anyway</button>'}</form>` : ''}</li>`).join(''); };
list.addEventListener('click', event => { const b = event.target.closest('li > button'); if (b && b.value !== on) { open = open === b.value ? '' : b.value; note = ''; show(); list.querySelector(`[value="${b.value}"]`).focus(); } }); list.addEventListener('change', event => { if (event.target.type === 'checkbox') list.querySelector('.u-input').type = event.target.checked ? 'text' : 'password'; }); list.addEventListener('submit', event => { event.preventDefault(); const field = list.querySelector('.u-input'); if (field && field.value.length < 8) { note = 'That’s too short. They’ve all got at least eight letters.'; show(); return list.querySelector('.u-input').focus(); } on = open; open = note = ''; show(); }); show();
</script>
```

## Device pairing
Two things, one number, and it has to match.
> Build the "join my speaker to my phone" step for people with neighbours.
- Both things are drawn with the number on them, so it's obvious what to compare.
- It asks a yes or no question. No is a real answer, and it stops there.
- Looking for things looks like looking: rings going out.
- When it's joined it says what to, and how much battery it's got.
Avoid: "make device discoverable", a list of codes like LE-B07X, a tick you weren't asked about.
Done: it isn't playing next door.
Also: bluetooth, connect device, matching code, pair, sync
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-pair h3 { min-height: 2.2em; font-size: 1.75rem; } .u-pair svg { margin: 4px 0; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; } .u-pair text { font: 850 25px var(--u-font); text-anchor: middle; fill: #17191c; stroke: none; } .u-pair .ring { fill: none; opacity: 0; transform-box: fill-box; transform-origin: center; } .u-pair.look .ring { animation: u-ring 1.8s calc(var(--i) * .6s) infinite; } .u-pair.look :is(.there, .code) { display: none; } .u-pair .link { fill: none; stroke-width: 5; stroke-dasharray: 1 12; stroke-linecap: round; } .u-pair.done .link { stroke-dasharray: none; } .u-pair p { min-height: 2.8em; margin: 8px 0 12px; } .u-pair .two { display: grid; grid-template-columns: 1.4fr 1fr; gap: 8px; min-height: 44px; } .u-pair .two :only-child { grid-column: 1 / -1; } @keyframes u-ring { from { scale: .3; opacity: 1; } to { scale: 1.5; opacity: 0; } }
</style>
<section class="u-box u-pair"><h3 role="status"></h3><svg viewBox="0 0 320 164" aria-hidden="true"><g><circle class="ring" cx="70" cy="82" r="60"/><circle class="ring" style="--i: 1" cx="70" cy="82" r="60"/><circle class="ring" style="--i: 2" cx="70" cy="82" r="60"/></g><path class="link there" d="M116 82h72"/><rect x="28" y="8" width="84" height="148" rx="14" fill="#17191c"/><rect x="35" y="18" width="70" height="126" rx="6" fill="#fffaf0"/><text class="code" x="70" y="90"></text><g class="there"><rect x="192" y="26" width="112" height="112" rx="16" fill="#f2542d"/><circle cx="248" cy="96" r="29" fill="#fffaf0"/><circle cx="248" cy="96" r="10" fill="#17191c"/><rect x="206" y="35" width="84" height="27" rx="5" fill="#fffaf0"/></g><text class="code" x="248" y="57" style="font-size: 22px"></text></svg><p></p><div class="two"></div></section>
<script>
const root = document.querySelector('.u-pair'), two = root.querySelector('.two'), say = (mode, big, small, buttons, code = '') => { root.className = `u-box u-pair ${mode}`; root.querySelector('h3').textContent = big; root.querySelector('p').textContent = small; root.querySelectorAll('.code').forEach(t => { t.textContent = code; }); two.innerHTML = buttons.map((b, i) => `<button type="button" class="u-btn ${i ? '' : 'main'}">${b}</button>`).join(''); };
const ask = n => say('', `Does the speaker say ${n} as well?`, 'It’s to make sure it’s yours, and not next door’s.', ['Yes, it does', 'No'], n), look = () => { say('look', 'Looking for things that want to join in', 'Hold the button on the speaker till it blinks.', []); setTimeout(() => ask(1000 + Math.floor(Math.random() * 9000)), 2600); };
two.addEventListener('click', event => { const b = event.target.textContent; if (b === 'Yes, it does') say('done', 'You’re joined up. Play something', 'Kitchen speaker, 82% battery. It’ll join in by itself next time.', ['Forget this speaker']); else if (b === 'No') say('', 'Not yours, then. We’ve left it alone', 'Hold the button on yours, and we’ll look again.', ['Look again']); else if (b) look(); }); ask(4719);
</script>
```

## Software update
What's new, how long it takes, and when it suits you.
> Build the update screen for a farm's tablet that's needed at six every morning.
- The heading's the one change they'd care about. The rest is three lines.
- Tonight's the main button, with the time. Now's there too, with how long it takes.
- While it's going, the big number fills up, and it says how many minutes are left.
- Afterwards it says what's moved. Usually that's nothing.
Avoid: "various bug fixes", a restart with no warning, asking every day.
Done: it's done by milking time.
Also: upgrade, new version, install, release notes, restart
Stage: 600
```html
<style>
/*kit*/
/*btn*/
.u-update .v { position: relative; height: 136px; overflow: hidden; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-update .v::before { content: ""; position: absolute; inset: 0; background: #f8b62b; transform-origin: 0 0; scale: var(--at, 1) 1; transition: scale .2s linear; } .u-update .v b { position: absolute; left: 16px; bottom: 14px; font-size: 6.5rem; line-height: .74; font-weight: 850; letter-spacing: -.07em; } .u-update .v span { position: absolute; top: 12px; right: 14px; font-weight: 750; } .u-update h3 { min-height: 2.2em; margin-top: 14px; font-size: 1.75rem; } .u-update ul { min-height: 7.4em; margin: 8px 0 12px; } .u-update li { padding: 5px 0 5px 20px; line-height: 1.25; position: relative; } .u-update li::before { content: ""; position: absolute; top: 12px; left: 0; width: 9px; height: 9px; background: #f2542d; border: 1.5px solid var(--u-ink); border-radius: 50%; } .u-update .two { display: grid; gap: 6px; }
</style>
<section class="u-box u-update"><div class="v"><b>8.2</b><span></span></div><h3 role="status"></h3><ul></ul><div class="two"></div></section>
<script>
const root = document.querySelector('.u-update'), two = root.querySelector('.two'), bar = root.querySelector('.v'), news = ['Goats load first, and fields after', 'You can undo a delete for a week', 'It stops asking about the weather'], say = (big, lines, note, buttons) => { root.querySelector('h3').textContent = big; root.querySelector('ul').innerHTML = lines.map(l => `<li>${l}</li>`).join(''); bar.querySelector('span').textContent = note; two.innerHTML = buttons.map((b, i) => `<button type="button" class="u-btn ${i || buttons.length < 2 ? '' : 'main'}">${b}</button>`).join(''); };
const first = () => say('The map uses half as much battery', news, '340 MB', ['Do it tonight, at two', 'Do it now. It takes six minutes']), run = () => { let at = 0; bar.style.setProperty('--at', 0); say('Six minutes left', ['Leave it plugged in', 'It’ll go dark for a bit in the middle'], 'Going in', []); const timer = setInterval(() => { at += .02; bar.style.setProperty('--at', Math.min(1, at)); const left = Math.ceil((1 - at) * 6); if (left > 0) root.querySelector('h3').textContent = `${['', 'One minute', 'Two minutes', 'Three minutes', 'Four minutes', 'Five minutes', 'Six minutes'][left]} left`; else { clearInterval(timer); say('That’s it done. Nothing’s moved', news, 'You’ve got it', ['See it all again']); } }, 120); };
two.addEventListener('click', event => { const b = event.target.textContent; if (b.startsWith('Do it now')) run(); else if (b.startsWith('Do it tonight')) say('It’ll be done before you’re up', ['It starts at two and restarts itself', 'Leave it plugged in', 'If the battery’s low, it waits a day'], 'Tonight, 2:00', ['I’ve changed my mind']); else first(); }); first();
</script>
```

## Backup status
Whether it's safe, and which day you could go back to.
> Build the backup screen for a phone with nine thousand photos of the same goat.
- Every night's copy is a jar on the shelf. Two weeks of them.
- If a night got missed, its jar's empty, and it says why.
- Pick a jar and it says what you'd lose by going back to it.
- The heading's about the newest one: it's safe, up to when.
Avoid: a green cloud with a tick, "last sync 1703347200", restore hidden in help.
Done: they've stopped emailing photos to themselves.
Also: restore, snapshot, copies, sync status, recovery
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-backup { --w: 30rem; } .u-backup h3 { font-size: 1.75rem; } @media (max-width: 26rem) { .u-backup h3 { min-height: 2.2em; } } .u-backup .shelf { display: grid; grid-template-columns: repeat(7, 1fr); margin: 12px 0 14px; } .u-backup .shelf button { display: grid; justify-items: center; padding: 12px 0 0; font: 750 1rem/1 var(--u-font); color: #17191c; background: none; border: 0; border-bottom: 8px solid var(--u-ink); cursor: pointer; } .u-backup .shelf button:focus-visible { outline: 3px solid var(--u-accent); } .u-backup svg { width: 100%; max-width: 48px; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; } .u-backup .jam { fill: #f2542d; } .u-backup [aria-pressed="true"] .jam { fill: #f8b62b; } .u-backup [aria-pressed="true"] .lid { fill: #17191c; } .u-backup .none .jam { fill: none; stroke: none; } .u-backup text { font: 800 18px var(--u-font); text-anchor: middle; fill: #17191c; stroke: none; } .u-backup > p { min-height: 2.8em; margin-bottom: 12px; }
</style>
<section class="u-box u-backup"><h3 role="status"></h3><div class="shelf"></div><p></p><button type="button" class="u-btn"></button></section>
<script>
const root = document.querySelector('.u-backup'), shelf = root.querySelector('.shelf'), button = root.querySelector('.u-btn'), copies = ['9:10', '9:12', '9:08', '9:30', '', '9:11', '9:10', '9:14', '9:09', '', '', '9:15', '9:10', '9:12'], lost = [214, 190, 171, 160, 0, 133, 102, 88, 71, 0, 0, 34, 12, 3], day = i => new Date(Date.now() - (14 - i) * 864e5), name = (i, opt) => day(i).toLocaleDateString('en-GB', opt); let at = 13, fresh = false;
const show = () => { shelf.innerHTML = copies.map((time, i) => `<button type="button" class="${time ? '' : 'none'}" aria-pressed="${i === at}" aria-label="${name(i, { weekday: 'long', day: 'numeric', month: 'long' })}${time ? '' : ', nothing'}"><svg viewBox="0 0 44 58"><path fill="#fff" d="M6 14h32q4 4 4 10v28q0 4-4 4H6q-4 0-4-4V24q0-6 4-10z"/><path class="jam" d="M2 27h40v25q0 4-4 4H6q-4 0-4-4z"/><path class="lid" fill="#fff" d="M5 4h34v10H5z"/><text x="22" y="48">${name(i, { weekday: 'narrow' })}</text></svg></button>`).join(''); const time = copies[at], d = name(at, { weekday: 'long' }), last = at === 13; root.querySelector('h3').textContent = fresh ? 'It’s all safe, up to right now' : last ? `It’s all safe, up to ${time} last night` : time ? `You could go back to ${d}, at ${time}` : `There’s nothing from ${d}`; root.querySelector('p').textContent = fresh ? 'That took nine seconds. It was mostly goats.' : last ? 'You’ve taken three photos since then.' : time ? `You’d lose ${lost[at]} photos and anything you’ve written since.` : 'It wasn’t plugged in, so it didn’t try.'; button.textContent = last ? 'Make another one now' : time ? `Go back to ${d}` : 'Nothing to go back to'; button.disabled = fresh || !time; };
shelf.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { at = [...shelf.children].indexOf(b); fresh = false; show(); shelf.children[at].focus({ preventScroll: true }); } }); button.addEventListener('click', () => { if (at === 13) { fresh = true; show(); } else { root.querySelector('h3').textContent = `Going back to ${name(at, { weekday: 'long' })}`; root.querySelector('p').textContent = 'We’ve kept a copy of today first, in case you change your mind.'; } }); show();
</script>
```

## Display arrangement
Put the screens where they are on the desk.
> Build the "which side's the laptop on?" setting for somebody with two screens and a cat.
- Drag the small one round the big one and it clicks onto the nearest side.
- The red line's where the pointer crosses over, so you can line it up.
- The arrow keys move it round too. One press takes it to that side, and more slide it along.
- The heading says where it is, as a sentence you could check by looking up.
Avoid: numbers for screens you've got to identify, gaps between them, a drop-down for "position".
Done: the pointer goes off the edge you expected.
Also: monitors, multiple screens, dual display, screen layout
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-displays { --w: 32rem; } .u-displays h3 { font-size: 1.75rem; } .u-displays .top { position: relative; aspect-ratio: 400 / 250; margin: 14px 0; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-displays .screen { position: absolute; left: calc(50% + var(--x) * .25%); top: calc(50% + var(--y) * .4%); width: calc(var(--sw) * .25%); height: calc(var(--sh) * .4%); translate: -50% -50%; display: grid; place-items: center; padding: 0; font: 750 1rem/1.1 var(--u-font); color: #17191c; background: #8ecbf5; border: 2px solid #17191c; border-radius: 7px; } .u-displays .screen.main::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 9px; background: #17191c; } .u-displays .small { background: #f8b62b; cursor: grab; touch-action: none; transition: left .16s, top .16s; } .u-displays .small.held { cursor: grabbing; transition: none; } .u-displays .small:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-displays .edge { position: absolute; translate: -50% -50%; background: #f2542d; border-radius: 3px; pointer-events: none; } .u-displays .held ~ .edge { opacity: 0; } @media (prefers-reduced-motion: reduce) { .u-displays .small { transition: none; } }
</style>
<section class="u-box u-displays"><h3 role="status"></h3><div class="top"><div class="screen big" style="--x: 0; --y: 0; --sw: 164; --sh: 98">Big one</div><button type="button" class="screen small" style="--sw: 96; --sh: 62" aria-label="Laptop. Use the arrow keys to move it">Laptop</button><span class="edge"></span></div><button type="button" class="u-btn"></button></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-displays'), board = root.querySelector('.top'), small = root.querySelector('.small'), big = root.querySelector('.big'), edge = root.querySelector('.edge'), swap = root.querySelector('.u-btn'), X = 130, Y = 80; let at = [-X, 14], main = big;
const place = (x, y) => { small.style.setProperty('--x', x); small.style.setProperty('--y', y); }, snap = (x, y) => { const clamp = (n, most) => Math.max(-most, Math.min(most, n)); at = Math.abs(x) / X > Math.abs(y) / Y ? [Math.sign(x) * X, clamp(y, Y - 18)] : [clamp(x, X - 24), Math.sign(y || 1) * Y]; show(); };
const show = () => { place(...at); const [x, y] = at, side = Math.abs(x) === X, from = side ? Math.max(-49, y - 31) : Math.max(-82, x - 48), to = side ? Math.min(49, y + 31) : Math.min(82, x + 48), mid = (from + to) / 2; edge.style.cssText = side ? `left: calc(50% + ${Math.sign(x) * 82 * .25}%); top: calc(50% + ${mid * .4}%); width: 7px; height: ${(to - from) * .4}%` : `left: calc(50% + ${mid * .25}%); top: calc(50% + ${Math.sign(y) * 49 * .4}%); height: 7px; width: ${(to - from) * .25}%`; root.querySelector('h3').textContent = `The laptop’s ${side ? `on the ${x < 0 ? 'left' : 'right'}` : y < 0 ? 'on top' : 'underneath'}`; [big, small].forEach(s => s.classList.toggle('main', s === main)); swap.textContent = main === big ? 'Make the laptop the main one' : 'Make the big one the main one'; };
let grab; drag(small, event => { const box = board.getBoundingClientRect(); grab.now = [grab.x + (event.clientX - grab.px) / box.width * 400, grab.y + (event.clientY - grab.py) / box.height * 250]; place(...grab.now); }, down => { grab = { x: at[0], y: at[1], px: down.clientX, py: down.clientY, now: [...at] }; small.classList.add('held'); }, () => { small.classList.remove('held'); snap(...grab.now); });
small.addEventListener('keydown', event => { const go = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key]; if (!go) return; event.preventDefault(); const side = Math.abs(at[0]) === X; if (go[0] && side || go[1] && !side) snap(go[0] * X, go[1] * Y); else { const next = [at[0] + go[0] * 12, at[1] + go[1] * 12]; if (side ? Math.abs(next[1]) > Y - 18 : Math.abs(next[0]) > X - 24) snap(go[0] * X, go[1] * Y); else snap(...next); } }); swap.addEventListener('click', () => { main = main === big ? small : big; show(); }); show();
</script>
```

## Speaker test
One at a time: did it come from there?
> Build the sound check for a sitting room with five speakers and a lot of cable.
- It's your room from above, with the sofa in it, so left means your left.
- Press a speaker and that one plays. It asks if that's where you heard it.
- If it wasn't, press the one it did come from, and it tells you which two wires to swap.
- The ones you've checked keep a tick.
Avoid: "channel 3: LFE", all five at once, a test that only you can hear is wrong.
Done: the helicopter goes over from front to back.
Also: surround sound, audio test, channels, sound check, stereo
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-sound { --w: 30rem; } .u-sound h3 { min-height: 2.2em; font-size: 1.75rem; } .u-sound svg { margin: 10px 0 14px; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; } .u-sound [role="button"] { cursor: pointer; outline: 3px solid transparent; } .u-sound [role="button"]:focus-visible rect { stroke: #2f55e0; stroke-width: 6; } .u-sound .now rect { fill: #f8b62b; } .u-sound .ok rect { fill: #c8dc4b; } .u-sound .tick { fill: none; stroke-width: 5; stroke-linecap: round; opacity: 0; } .u-sound .ok .tick { opacity: 1; } .u-sound .ok .cone { opacity: 0; } .u-sound .wave { fill: none; opacity: 0; transform-box: fill-box; transform-origin: center; } .u-sound .plays .wave { animation: u-wave .9s ease-out; } .u-sound .two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; min-height: 44px; } @keyframes u-wave { from { scale: .5; opacity: 1; } to { scale: 1.7; opacity: 0; } }
</style>
<section class="u-box u-sound"><h3 role="status"></h3><svg viewBox="0 0 400 250"><rect x="2" y="2" width="396" height="246" rx="10" fill="#fffaf0"/><path fill="#f78fb3" d="M134 158h132v48H134zM134 206h132v22H134zM112 150h22v78h-22zM266 150h22v78h-22z"/><path d="M146 12h108" stroke-width="7"/></svg><div class="two"></div></section>
<script>
const spots = [['front left', 50, 50, -1], ['centre', 200, 50, 0], ['front right', 350, 50, 1], ['back right', 350, 196, .8], ['back left', 50, 196, -.8]], root = document.querySelector('.u-sound'), svg = root.querySelector('svg'), two = root.querySelector('.two'), title = root.querySelector('h3'), ok = new Set([0, 1]); let now = 2, asked = false, ctx;
svg.insertAdjacentHTML('beforeend', spots.map(([name, x, y], i) => `<g role="button" tabindex="0" aria-label="${name} speaker" data-i="${i}"><circle class="wave" cx="${x}" cy="${y}" r="42"/><rect x="${x - 27}" y="${y - 27}" width="54" height="54" rx="9" fill="#fff"/><g class="cone"><circle cx="${x}" cy="${y}" r="16" fill="#fff"/><circle cx="${x}" cy="${y}" r="5" fill="#17191c"/></g><path class="tick" d="M${x - 11} ${y + 1}l8 9 15-19"/></g>`).join('')); const all = [...svg.querySelectorAll('[role="button"]')];
const beep = pan => { ctx ??= new AudioContext(); const o = new OscillatorNode(ctx, { type: 'triangle', frequency: 330 }), g = new GainNode(ctx, { gain: .25 }); o.connect(g).connect(new StereoPannerNode(ctx, { pan })).connect(ctx.destination); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .9); o.start(); o.stop(ctx.currentTime + .9); }, say = (big, buttons = []) => { title.textContent = big; two.innerHTML = buttons.map(b => `<button type="button" class="u-btn">${b}</button>`).join(''); all.forEach((g, i) => { g.setAttribute('class', `${ok.has(i) ? 'ok' : ''} ${i === now ? 'now' : ''}`); }); };
const play = i => { now = i; ok.delete(i); asked = false; say(`Did that come from the ${spots[i][0]}?`, ['Yes', 'No']); beep(spots[i][3]); all[i].classList.add('plays'); }, press = i => { if (asked && i !== now) { const was = now; asked = false; now = -1; say(`Swap the ${spots[was][0]} and ${spots[i][0]} wires`, ['I’ve done that']); } else play(i); };
svg.addEventListener('click', event => { const g = event.target.closest('[role="button"]'); if (g) press(+g.dataset.i); }); svg.addEventListener('keydown', event => { const g = event.target.closest('[role="button"]'); if (g && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); press(+g.dataset.i); } }); two.addEventListener('click', event => { const b = event.target.textContent; if (b === 'No') { asked = true; return say('Then press the one it did come from'); } if (b === 'Yes') ok.add(now); const left = spots.findIndex((_, i) => !ok.has(i)); now = left; say(left < 0 ? 'That’s all five. Go and sit down' : `Now try the ${spots[left][0]}`); }); say('Two are right. Try the front right');
</script>
```

## Shortcut list
All the keys, and you can press them to find out.
> Build the "what does this key do?" sheet for a notes app full of quick keys.
- Press a key and its row lights up. That's quicker than reading.
- Type what you want to do, and it finds the key for it.
- Mac and Windows have different keys. It starts on yours, and you can switch.
- They're sorted by what you'd be doing at the time.
Avoid: a page of thirty in tiny type, a PDF, keys written as "Ctrl+Shift+Z".
Done: they've learned three by accident.
Also: keyboard shortcuts, hotkeys, cheat sheet, key bindings, help
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-shortcuts { --w: 30rem; } .u-shortcuts h3 { font-size: 1.75rem; } .u-shortcuts .bar { display: grid; grid-template-columns: 1fr auto auto; gap: 6px; margin: 14px 0 8px; } .u-shortcuts .bar .u-btn { --pad: 12px; min-height: 46px; } .u-shortcuts .list { height: 364px; overflow-y: auto; } .u-shortcuts .list b { display: block; padding: 14px 0 6px; font-weight: 800; } .u-shortcuts li { display: flex; align-items: center; gap: 5px; min-height: 48px; padding: 0 8px; border-top: 1px solid; } .u-shortcuts li span { margin-right: auto; } .u-shortcuts li.on { color: #17191c; background: #f8b62b; } .u-shortcuts kbd { display: grid; place-items: center; min-width: 34px; height: 34px; padding: 0 8px 3px; font: 700 1rem/1 var(--u-font); color: #17191c; background: #fffaf0; border: 1.5px solid #17191c; border-bottom-width: 4px; border-radius: 7px; } @media (max-width: 26rem) { .u-shortcuts h3 { min-height: 2.2em; } .u-shortcuts .bar .u-btn { --pad: 8px; } }
</style>
<section class="u-box u-shortcuts"><h3 role="status">Press one and see what it does</h3><div class="bar"><input class="u-input" type="search" placeholder="What do you want to do?" aria-label="What do you want to do?"><button type="button" class="u-btn">Mac</button><button type="button" class="u-btn">PC</button></div><div class="list" tabindex="0" role="group" aria-label="Keys"></div></section>
<script>
const groups = { 'Any time': [['Find something', 'mod+k'], ['Start a note', 'mod+enter'], ['Show this list', '?']], 'While you’re writing': [['Undo it', 'mod+z'], ['Put it back', 'shift+mod+z'], ['Make it bold', 'mod+b'], ['Tick it off', 'mod+d']], 'Going through them': [['Next note', 'j'], ['Last note', 'k'], ['Star it', 's'], ['Bin it', 'backspace']] }, root = document.querySelector('.u-shortcuts'), list = root.querySelector('.list'), find = root.querySelector('input'), title = root.querySelector('h3'), which = root.querySelectorAll('button'); let mac = /Mac|iPhone|iPad/.test(navigator.platform), lit = 'mod+z';
const name = k => ({ mod: mac ? '⌘' : 'Ctrl', shift: 'Shift', enter: 'Enter', backspace: mac ? 'Delete' : 'Backspace' }[k] ?? k.toUpperCase()), show = () => { const q = find.value.trim().toLowerCase(); list.innerHTML = Object.entries(groups).map(([g, rows]) => { const hits = rows.filter(r => r[0].toLowerCase().includes(q)); return hits.length ? `<b>${g}</b><ul>${hits.map(([does, combo]) => `<li class="${combo === lit ? 'on' : ''}"><span>${does}</span>${combo.split('+').map(k => `<kbd>${name(k)}</kbd>`).join('')}</li>`).join('')}</ul>` : ''; }).join('') || '<b>Nothing does that. You could ask for it.</b>'; which.forEach((b, i) => { b.ariaPressed = !i === mac; }); };
which.forEach((b, i) => b.addEventListener('click', () => { mac = !i; show(); })); find.addEventListener('input', show); addEventListener('keydown', event => { if (event.target === find && !(event.metaKey || event.ctrlKey) || ['Shift', 'Meta', 'Control', 'Alt', 'Tab'].includes(event.key) || event.target.matches('button') && [' ', 'Enter'].includes(event.key)) return; const key = event.key.toLowerCase(), combo = [event.shiftKey && key !== '?' && 'shift', (event.metaKey || event.ctrlKey) && 'mod', key].filter(Boolean).join('+'), hit = Object.values(groups).flat().find(r => r[1] === combo); if (!hit) { if (key.length < 2 && !(event.metaKey || event.ctrlKey)) title.textContent = `${key.toUpperCase()} doesn’t do anything yet`; return; } event.preventDefault(); lit = combo; find.value = ''; title.textContent = `That one’s “${hit[0]}”`; show(); const li = list.querySelector('.on'); list.scrollTop = li.offsetTop - list.offsetTop - 120; }); show();
</script>
```

## Units and formats
How you'd write a date, not what it's called.
> Build the "how do you write things?" settings for a farm app used in three countries.
- It's one sentence with a date, a time, a price and a distance in it. That's the preview.
- Every choice is written as an example. Nobody has to know what ISO means.
- Pick a country and they all change. Then fix the one that's wrong.
- The names of the months stay in your language.
Avoid: "DD/MM/YYYY", a list of 240 locales, "metric or imperial?"
Done: nobody turns up on the seventh of March.
Also: locale, date format, number format, region, measurement
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-formats { --w: 31rem; } .u-formats h3 { min-height: 4.6em; padding: 16px 18px; font-size: 1.625rem; line-height: 1.15; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-formats h3 span { white-space: nowrap; text-decoration: underline #f8b62b 5px; text-underline-offset: 3px; text-decoration-skip-ink: none; } .u-formats .row { display: flex; gap: 6px; } .u-formats .row .u-btn { flex: 1 1 0; --pad: 4px; } .u-formats .lands { margin: 12px 0 14px; } .u-formats dl { display: grid; grid-template-columns: 6rem 1fr; align-items: center; gap: 6px; } .u-formats dt { font-weight: 650; } @media (max-width: 30rem) { .u-formats h3 { min-height: 5.6em; font-size: 1.5rem; } .u-formats dl { grid-template-columns: 1fr; } .u-formats dt { margin-top: 4px; } .u-formats dl .u-btn { font-size: .9375rem; } }
</style>
<section class="u-box u-formats"><h3 role="status"></h3><div class="row lands" role="group" aria-label="Country"></div><dl></dl></section>
<script>
const lands = { Britain: [0, 0, 0, 0], America: [1, 0, 0, 0], Germany: [2, 1, 1, 1] }, kinds = { Dates: ['3 July', 'July 3', '3. July'], Times: ['4:30 pm', '16:30'], Distances: ['8 miles', '13 km'], Numbers: ['1,250.50', '1.250,50'] }, root = document.querySelector('.u-formats'), rows = root.querySelector('dl'), top3 = root.querySelector('.lands'); let set = [...lands.Britain];
top3.innerHTML = Object.keys(lands).map(l => `<button type="button" class="u-btn">${l}</button>`).join(''); rows.innerHTML = Object.entries(kinds).map(([k, ways], i) => `<dt>${k}</dt><dd class="row" role="group" aria-label="${k}">${ways.map((w, j) => `<button type="button" class="u-btn" data-i="${i}" data-j="${j}">${w}</button>`).join('')}</dd>`).join('');
const show = () => { const [d, t, m, n] = Object.values(kinds).map((w, i) => w[set[i]]); root.querySelector('h3').innerHTML = `The vet’s coming on <span>${d}</span> at <span>${t}</span>. It’s <span>${m}</span>, and it’s <span>£${n}</span>.`; for (const b of rows.querySelectorAll('button')) b.ariaPressed = set[b.dataset.i] === +b.dataset.j; for (const b of top3.children) b.ariaPressed = lands[b.textContent].every((v, i) => v === set[i]); };
top3.addEventListener('click', event => { if (event.target.matches('button')) { set = [...lands[event.target.textContent]]; show(); } }); rows.addEventListener('click', event => { if (event.target.matches('button')) { set[event.target.dataset.i] = +event.target.dataset.j; show(); } }); show();
</script>
```

## Screen time
Where the day went, by the hour.
> Build the "how long was I on it?" page for a phone, kindly.
- The whole day's there, an hour to a bar. The app you pick is the coloured part.
- The heading says it plainly: how long, and how much of that was goats.
- The apps are in order, longest first, and each has its own time.
- You can put a stop on one, and it says what'll happen when you get there.
Avoid: a score, "you're in the top 5% of users", red numbers, a badge for doing well.
Done: they've put a stop on the goats, for weekdays.
Also: usage, digital wellbeing, app limits, time spent, activity
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-screen-time { --w: 30rem; } .u-screen-time h3 { min-height: 2.2em; font-size: 1.75rem; } .u-screen-time svg { margin: 8px 0 12px; overflow: visible; } .u-screen-time svg text { font: 600 19px var(--u-font); text-anchor: middle; fill: currentColor; } .u-screen-time .all { fill: #fff; stroke: #17191c; stroke-width: 2; } .u-screen-time .one { fill: #f2542d; stroke: #17191c; stroke-width: 2; } .u-screen-time li button { position: relative; display: flex; align-items: center; justify-content: space-between; width: 100%; height: 48px; padding: 0 12px; font: 650 1.0625rem/1 var(--u-font); color: inherit; background: none; border: 0; border-top: 1px solid; cursor: pointer; } .u-screen-time li button:focus-visible { outline: 3px solid var(--u-accent); outline-offset: -3px; } .u-screen-time li [aria-pressed="true"] { color: #17191c; background: #f8b62b; } .u-screen-time .stop { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 12px; } .u-screen-time .stop .u-btn { --pad: 4px; } .u-screen-time .what { min-height: 1.4em; margin-top: 10px; } @media (max-width: 26rem) { .u-screen-time .what { min-height: 2.8em; } }
</style>
<section class="u-box u-screen-time"><h3 role="status"></h3><svg viewBox="0 0 442 154" aria-hidden="true"></svg><ul></ul><div class="stop" role="group" aria-label="Stop after"><button type="button" class="u-btn">No stop</button><button type="button" class="u-btn">30 min</button><button type="button" class="u-btn">One hour</button></div><p class="what"></p></section>
<script>
const apps = [['Goat videos', 'goats', [0, 5, 0, 0, 0, 10, 5, 0, 0, 0, 0, 0, 4, 8, 22, 20, 4]], ['Messages', 'messages', [6, 3, 2, 0, 1, 4, 3, 0, 2, 1, 5, 3, 2, 6, 3, 2, 0]], ['The map', 'the map', [0, 12, 0, 0, 0, 0, 0, 0, 0, 8, 6, 0, 0, 0, 0, 0, 0]], ['The news', 'the news', [9, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 11]]], stops = [0, 0, 0, 0], root = document.querySelector('.u-screen-time'), list = root.querySelector('ul'), stop = root.querySelector('.stop'), sum = a => a.reduce((x, y) => x + y, 0), long = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60}`, total = sum(apps.flatMap(a => a[2])); let at = 0;
list.innerHTML = apps.map(([name, , mins]) => `<li><button type="button"><span>${name}</span><span>${long(sum(mins))}</span></button></li>`).join(''); const rows = [...list.querySelectorAll('button')], share = p => p > .4 ? 'nearly half' : p > .22 ? 'a quarter' : 'a bit';
const show = () => { const mine = apps[at][2]; root.querySelector('svg').innerHTML = mine.map((m, h) => { const all = sum(apps.map(a => a[2][h])), x = h * 26 + 2; return `<rect class="all" x="${x}" y="${126 - all * 4.3}" width="20" height="${all * 4.3}"/>${m ? `<rect class="one" x="${x}" y="${126 - m * 4.3}" width="20" height="${m * 4.3}"/>` : ''}`; }).join('') + '<path d="M0 126h442" stroke="#17191c" stroke-width="3"/>' + [['7', 0], ['noon', 5], ['5', 10], ['10', 15]].map(([t, h]) => `<text x="${h * 26 + 12}" y="148">${t}</text>`).join(''); root.querySelector('h3').textContent = `${long(total)} today, and ${share(sum(mine) / total)} was ${apps[at][1]}`; rows.forEach((b, i) => { b.ariaPressed = i === at; }); [...stop.children].forEach((b, i) => { b.ariaPressed = i === stops[at]; }); root.querySelector('.what').textContent = ['It’ll go on for as long as you do.', 'After half an hour it’ll ask if you meant to.', 'After an hour it’ll ask if you meant to.'][stops[at]]; };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { at = rows.indexOf(b); show(); } }); stop.addEventListener('click', event => { const i = [...stop.children].indexOf(event.target); if (i >= 0) { stops[at] = i; show(); } }); show();
</script>
```

## Email preferences
Fewer letters, without having to log in.
> Build the page behind the "fewer emails" link for a wool shop that writes too often.
- There's an envelope for every one they'd get in a month, and they go as you turn things off.
- The heading counts them.
- Stopping everything is one button, and it's as big as the others.
- It works straight from the link. No password, and no "are you still there".
Avoid: a login, "manage your communication preferences", a sad picture, a survey.
Done: they've kept Ola's letter and nothing else.
Also: unsubscribe, newsletter settings, mailing list, opt out, marketing emails
Stage: 620
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-post h3 { min-height: 2.2em; font-size: 1.75rem; } .u-post .pile { display: flex; flex-wrap: wrap; align-content: center; gap: 8px; height: 126px; margin: 10px 0 14px; } .u-post .pile svg { width: 46px; fill: #fffaf0; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; } .u-post .pile .out { fill: none; stroke-dasharray: 3 6; } .u-post .pile .out path { opacity: 0; } .u-post li label { display: flex; align-items: center; justify-content: space-between; min-height: 52px; border-top: 1px solid; cursor: pointer; } .u-post li b { display: block; font-weight: 700; } .u-post .u-btn { width: 100%; margin: 12px 0 8px; }
</style>
<section class="u-box u-post"><h3 role="status"></h3><div class="pile" aria-hidden="true"></div><ul></ul><button type="button" class="u-btn"></button><p>You’ll still get a receipt when you buy something.</p></section>
<script>
const kinds = [['New wool', 5, true], ['Things you left in the basket', 3, false], ['“How did we do?”', 3, true], ['Ola’s letter', 1, true]], root = document.querySelector('.u-post'), list = root.querySelector('ul'), all = root.querySelector('button');
list.innerHTML = kinds.map(([name]) => `<li><label>${name}<input type="checkbox" role="switch" class="u-switch"></label></li>`).join(''); const boxes = [...list.querySelectorAll('input')], words = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const show = () => { let n = 0; root.querySelector('.pile').innerHTML = kinds.map(([, many, on]) => { if (on) n += many; return `<svg class="${on ? '' : 'out'}" viewBox="0 0 46 34"><rect x="2" y="2" width="42" height="30" rx="4"/><path d="M4 5l19 15L42 5" fill="none"/></svg>`.repeat(many); }).join(''); boxes.forEach((b, i) => { b.checked = kinds[i][2]; }); root.querySelector('h3').textContent = n ? `You’ll get about ${words[n]} letter${n > 1 ? 's' : ''} a month` : 'That’s it. You won’t hear from us'; all.textContent = n ? 'Stop all of them' : 'Actually, I’ll have Ola’s letter'; };
list.addEventListener('change', event => { kinds[boxes.indexOf(event.target)][2] = event.target.checked; show(); }); all.addEventListener('click', () => { const any = kinds.some(k => k[2]); kinds.forEach((k, i) => { k[2] = !any && i === 3; }); show(); }); show();
</script>
```

## Cancel subscription
As easy to leave as it was to join.
> Build the "stop paying" page for a goat alarm that costs £4 a month.
- The heading says when it stops. The button says it again.
- It's clear what stays, what goes and when. There's nothing to work out.
- You can say why. You don't have to, and it doesn't hold up the button.
- Afterwards it tells you it's done, and you can start again from the same place.
Avoid: "are you sure you want to lose your benefits?", a phone number, a pale grey "continue to cancel".
Done: they left, and they'd come back.
Also: unsubscribe, end plan, churn, leaving, offboarding
Stage: 640
```html
<style>
/*kit*/
/*btn*/
.u-cancel h3 { min-height: 2.2em; font-size: 2rem; } .u-cancel ol { margin: 14px 0 16px; } .u-cancel li { position: relative; min-height: 62px; padding: 0 0 12px 34px; line-height: 1.25; } .u-cancel li b { display: block; font-size: 1.0625rem; font-weight: 800; } .u-cancel li::before { content: ""; position: absolute; left: 0; top: 1px; width: 20px; height: 20px; background: var(--k); border: 2px solid #17191c; border-radius: 50%; } .u-cancel li:first-child::after { content: ""; position: absolute; left: 9px; top: 21px; bottom: -1px; width: 2px; background: var(--u-ink); } .u-cancel fieldset { min-height: 82px; } .u-cancel legend { margin-bottom: 8px; font-size: 1rem; font-weight: 650; letter-spacing: 0; } .u-cancel .why { display: flex; flex-wrap: wrap; gap: 6px; } .u-cancel .why .u-btn { --pad: 9px; } .u-cancel > .u-btn { width: 100%; min-height: 50px; margin-top: 14px; }
</style>
<section class="u-box u-cancel"><h3 role="status"></h3><ol></ol><fieldset><legend>Tell us why, if you like</legend><div class="why"><button type="button" class="u-btn" aria-pressed="false">Too dear</button><button type="button" class="u-btn" aria-pressed="false">Too loud</button><button type="button" class="u-btn" aria-pressed="false">Sold the goat</button></div></fieldset><button type="button" class="u-btn main"></button></section>
<script>
const root = document.querySelector('.u-cancel'), why = root.querySelector('.why'), go = root.querySelector('.main'), end = new Date(Date.now() + 19 * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }); let gone = false;
const show = () => { root.querySelector('h3').textContent = gone ? 'It’s stopped. We won’t take another penny' : `You can stop it now, and keep it till ${end}`; root.querySelector('ol').innerHTML = [[`Until ${end}`, 'Nothing changes. You’ve paid for that bit.', '#c8dc4b'], ['After that', 'The alarm goes quiet. Your maps and photos stay.', '#fff']].map(([a, b, k]) => `<li style="--k: ${k}"><b>${a}</b>${b}</li>`).join(''); root.querySelector('legend').textContent = gone ? 'It’s in an email too, so you’ve got it in writing' : 'Tell us why, if you like'; why.hidden = gone; go.textContent = gone ? 'Start it again' : `Stop it on ${end}`; go.className = `u-btn ${gone ? '' : 'main'}`; };
why.addEventListener('click', event => { for (const b of why.children) b.ariaPressed = b === event.target && b.ariaPressed !== 'true'; }); go.addEventListener('click', () => { gone = !gone; show(); }); show();
</script>
```

## Wallpaper picker
See it behind the clock before you've got to live with it.
> Build the "change the picture" screen for a phone that's looked at eighty times a day.
- The phone's there with the clock on it, because that's what'll be in the way.
- The clock turns black or white by itself, whichever you can read.
- Pick a picture and it's on. There's nothing to save.
- Hold it down to see it without the clock.
Avoid: thumbnails with no phone, white text on snow, "set as wallpaper, lock screen, both?"
Done: it's the harbour, and you can tell the time.
Also: background, lock screen picture, theme, background picture, home screen
Stage: half 560
```html
<style>
/*kit*/
.u-wallpaper { --w: 30rem; display: grid; grid-template-columns: 11.5rem 1fr; gap: 20px; align-items: center; } .u-wallpaper .phone { position: relative; aspect-ratio: 9 / 18; overflow: hidden; padding: 0; font: inherit; text-align: center; color: var(--on); background: #17191c; border: 7px solid #17191c; border-radius: 26px; cursor: pointer; touch-action: manipulation; } .u-wallpaper .phone img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; } .u-wallpaper .phone span { position: absolute; top: 34px; left: 0; right: 0; display: grid; gap: 4px; font-weight: 700; } .u-wallpaper .phone b { font-size: 3.75rem; line-height: .9; font-weight: 850; letter-spacing: -.06em; } .u-wallpaper .phone:active span { opacity: 0; } .u-wallpaper .phone:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 2px; } .u-wallpaper h3 { min-height: 2.2em; margin-bottom: 12px; } .u-wallpaper .all { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; } .u-wallpaper .all button { aspect-ratio: 3 / 4; padding: 0; overflow: hidden; background: none; border: 2px solid #17191c; border-radius: 9px; cursor: pointer; } .u-wallpaper .all img { display: block; width: 100%; height: 100%; object-fit: cover; } .u-wallpaper .all [aria-pressed="true"] { outline: 4px solid #f2542d; outline-offset: 1px; } .u-wallpaper .all button:focus-visible { outline: 4px solid var(--u-accent); outline-offset: 1px; } @media (max-width: 26rem) { .u-wallpaper { grid-template-columns: 8.75rem minmax(0, 1fr); gap: 14px; } .u-wallpaper .phone b { font-size: 2.875rem; } .u-wallpaper h3 { min-height: 3.3em; font-size: 1.25rem; } }
</style>
<section class="u-box u-wallpaper"><button type="button" class="phone" aria-label="Preview. Hold to hide the clock"><img alt=""><span>Friday, 9 May<b>7:42</b></span></button><div><h3 role="status"></h3><div class="all"></div></div></section>
<script>
/*art-js*/
const pics = [[2, 'The harbour'], [4, 'Blue hills'], [7, 'Orange hills'], [9, 'Green houses'], [5, 'The boat'], [14, 'Pink hills']], root = document.querySelector('.u-wallpaper'), phone = root.querySelector('.phone'), all = root.querySelector('.all'), look = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
all.innerHTML = pics.map(([n, name]) => `<button type="button" aria-label="${name}"><img src="${art(n, 180, 240)}" alt=""></button>`).join('');
const light = img => { look.drawImage(img, 0, 0, 8, 16); const d = look.getImageData(0, 1, 8, 5).data; let sum = 0; for (let i = 0; i < d.length; i += 4) sum += d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; return sum / (d.length / 4) > 140; }, pick = i => { const [n, name] = pics[i], img = phone.querySelector('img'); [...all.children].forEach((b, j) => { b.ariaPressed = i === j; }); img.onload = () => { const dark = light(img); phone.style.setProperty('--on', dark ? '#17191c' : '#fff'); root.querySelector('h3').textContent = `${name}, with a ${dark ? 'black' : 'white'} clock`; }; img.src = art(n, 300, 600); root.querySelector('h3').textContent = name; }; all.addEventListener('click', event => { const b = event.target.closest('button'); if (b) pick([...all.children].indexOf(b)); }); pick(0);
</script>
```

## Changed settings
Only the ones you've touched.
> Build the "what have I done?" page for a phone with 84 settings and somebody's nephew.
- It lists the changes and nothing else, newest first, with what each one was before.
- If one of them's probably the trouble, that one's marked and says why.
- Each has its own way back. There's no need to reset the lot.
- You can copy the list, for whoever's helping.
Avoid: "restore factory defaults" as the only way out, a search through all 84.
Done: it was the alarm. It's back on.
Also: modified settings, defaults, reset, overrides, differences
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-undone { --w: 31rem; } .u-undone h3 { min-height: 2.2em; font-size: 1.75rem; } .u-undone ul { margin: 8px 0 14px; } .u-undone li { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 2px 12px; min-height: 66px; padding: 8px 10px; border-top: 1px solid; } .u-undone li b { font-weight: 800; } .u-undone li p { grid-column: 1; } .u-undone li s { opacity: .72; } .u-undone li .u-btn { grid-area: 1 / 2 / span 2; --pad: 11px; } .u-undone li.maybe { color: #17191c; background: #f8b62b; } .u-undone .none { min-height: 200px; }
</style>
<section class="u-box u-undone"><h3 role="status"></h3><ul></ul><button type="button" class="u-btn">Copy the list for whoever’s helping</button></section>
<script>
let rows = [['Goat alarm', 'Loud', 'Off', 'That’ll be why it’s quiet.'], ['Map', 'Roads', 'Fields'], ['Text size', 'Usual', 'Big'], ['Weeks start on', 'Monday', 'Sunday']]; const root = document.querySelector('.u-undone'), list = root.querySelector('ul'), copy = root.querySelector(':scope > .u-btn'), words = ['none', 'one', 'two', 'three', 'four'];
const show = () => { root.querySelector('h3').textContent = rows.length ? `You’ve changed ${words[rows.length]} of the 84 settings` : 'It’s all how it came out of the box'; list.innerHTML = rows.map(([name, was, now, why]) => `<li class="${why ? 'maybe' : ''}"><b>${name}</b><p>${now}, was ${was.toLowerCase().replace('monday', 'Monday')}${why ? `. ${why}` : ''}</p><button type="button" class="u-btn" aria-label="Put ${name} back to ${was}">Put back</button></li>`).join(''); copy.hidden = !rows.length; copy.textContent = 'Copy the list for whoever’s helping'; };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { rows = rows.filter((_, i) => list.children[i] !== b.closest('li')); show(); list.querySelector('button')?.focus({ preventScroll: true }); } }); copy.addEventListener('click', async () => { const text = rows.map(r => `${r[0]}: ${r[2]} (was ${r[1]})`).join('\n'); try { await navigator.clipboard.writeText(text); copy.textContent = 'Copied. Now send it to them'; } catch { copy.textContent = 'It wouldn’t copy. Take a picture instead'; } }); show();
</script>
```
