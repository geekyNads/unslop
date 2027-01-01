---
title: Documents
order: 50
group: At work
intro: Pages, files and the arguments about them. Changing, checking, printing, signing.
ink: lime
cover: page-thumbnails 660
---

## Page thumbnails
Eight pages you can pick up and put in order.
> Build the page sorter for a print shop that does parish newsletters.
- Every page is recognisable at that size. That's the whole point of it.
- Drag one, or use the arrow buttons, and the others shuffle along.
- You can turn one the right way up, or take it out and put it back.
- It says how many sheets of paper that makes, and warns you about a blank back.
Avoid: page 1, page 2, page 3 with grey rectangles, a separate "Reorder" mode.
Done: the crossword isn't on the front.
Also: page organiser, reorder pages, PDF pages, slide sorter, rotate
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-sheets { --w: 32rem; } .u-sheets h3 { font-size: 1.875rem; } .u-sheets ol { position: relative; aspect-ratio: 400 / 324; margin: 12px -7px 8px; } .u-sheets li { position: absolute; width: 25%; aspect-ratio: 100 / 162; padding: 7px; text-align: center; translate: calc(var(--c) * 100%) calc(var(--r) * 100%); transition: translate .22s; touch-action: none; } .u-sheets li.held { z-index: 1; transition: none; rotate: 3deg; } .u-sheets .page { display: block; width: 100%; padding: 0; background: #fff; border: 2px solid #17191c; border-radius: 4px; cursor: grab; } .u-sheets .page svg { transition: rotate .3s; } .u-sheets .page[aria-pressed="true"] { box-shadow: 0 0 0 4px #17191c; } .u-sheets .page:focus-visible { outline: 3px solid #0d588e; outline-offset: 5px; } .u-sheets footer { display: flex; gap: 6px; } .u-sheets footer .u-btn { --pad: 11px; white-space: nowrap; } @media (prefers-reduced-motion: reduce) { .u-sheets :is(li, svg) { transition: none; } }
</style>
<section class="u-box u-sheets"><h3 role="status"></h3><ol></ol><footer><button type="button" class="u-btn" data-by="-1" aria-label="Earlier"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" class="u-btn" data-by="1" aria-label="Later"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button><button type="button" class="u-btn" data-turn>Turn it</button><button type="button" class="u-btn main" data-out></button></footer></section>
<script>
/*drag-js*/
const text = (x, y, w, n) => `<path stroke="#17191c" stroke-width="1.6" d="${Array.from({ length: n }, (_, i) => `M${x} ${y + i * 6}h${i === n - 1 ? w * .6 : w}`).join('')}"/>`, pages = [['front', `<path fill="#f2542d" d="M8 8h68v21H8z"/><text x="42" y="25" text-anchor="middle" fill="#fff" style="font: 850 18px var(--u-font); letter-spacing: -.04em">DENT</text><path fill="#8ecbf5" d="M8 35h68v34H8z"/><path fill="#16794a" d="M8 69V57q20-14 34 0t34-6v18z"/>${text(8, 78, 68, 6)}`], ['news', `${text(8, 11, 31, 17)}${text(45, 11, 31, 9)}<path fill="#f8b62b" d="M45 68h31v40H45z"/>`], ['photos', '<path fill="#f78fb3" d="M8 8h68v48H8z"/><path fill="#fff" stroke="#17191c" stroke-width="2" d="m42 18 24 20H18zM22 38h40v14H22z"/><path fill="#2f55e0" d="M8 62h32v46H8z"/><path fill="#c8dc4b" d="M44 62h32v46H44z"/>'], ['crossword', `<path fill="#17191c" d="M12 10h60v60H12z"/><path fill="#fff" d="M14 12h16v8H14zM34 12h36v8H34zM14 22h8v36h-8zM24 22h22v8H24zM50 22h8v16h-8zM60 22h10v26H60zM24 34h22v14H24zM50 42h8v14h-8zM24 52h22v16H24zM60 52h10v16H60zM14 60h8v8h-8z"/>${text(12, 80, 27, 5)}${text(45, 80, 27, 5)}`], ['recipe', `<circle cx="42" cy="34" r="23" fill="#8ecbf5" stroke="#17191c" stroke-width="2"/><path fill="#e0ac64" stroke="#17191c" stroke-width="2" d="M26 40q0-18 16-18t16 18z"/>${text(8, 68, 68, 7)}`], ['adverts', '<path fill="#f8b62b" d="M8 8h32v48H8z"/><path fill="#7b1832" d="M44 8h32v48H44z"/><path fill="#16794a" d="M8 60h68v22H8z"/><path fill="#cfd4da" d="M8 86h32v22H8z"/><path fill="#f2542d" d="M44 86h32v22H44z"/>'], ['what’s on', `<path fill="#2f55e0" d="M8 8h68v14H8z"/><path fill="none" stroke="#17191c" stroke-width="1.6" d="M8 28h68v50H8zM8 41h68M8 53h68M8 66h68M22 28v50M35 28v50M49 28v50M62 28v50"/><path fill="#f2542d" d="M36 42h12v10H36zM63 54h12v11H63z"/>${text(8, 88, 68, 4)}`], ['back', '<path fill="#7b1832" d="M0 0h84v118H0z"/><circle cx="42" cy="52" r="24" fill="#f8b62b"/><path stroke="#17191c" stroke-width="3" stroke-linecap="round" fill="none" d="M31 56q11 12 22 0M34 44v3M50 44v3"/>']], root = document.querySelector('.u-sheets'), list = root.querySelector('ol'), out = root.querySelector('[data-out]'); let order = pages.map((_, i) => i), gone = [], turned = new Set([4]), on = 4;
list.innerHTML = pages.map(([, art]) => `<li><button type="button" class="page"><svg viewBox="0 0 84 118" aria-hidden="true">${art}</svg></button><b></b></li>`).join(''); const els = [...list.children];
const show = () => { els.forEach((li, p) => { const at = order.indexOf(p), b = li.firstChild; li.hidden = at < 0; li.style.setProperty('--c', at % 4); li.style.setProperty('--r', at >> 2); li.lastChild.textContent = at + 1; b.ariaPressed = p === on; b.ariaLabel = `Page ${at + 1}, ${pages[p][0]}${turned.has(p) ? ', upside down' : ''}`; b.firstChild.style.rotate = turned.has(p) ? '180deg' : ''; }); const n = order.length, blank = (4 - n % 4) % 4; root.querySelector('h3').textContent = order[0] ? `The ${pages[order[0]][0]} on the front?` : turned.size ? `Page ${order.indexOf([...turned][0]) + 1} is upside down` : blank ? `${n} pages, so ${blank === 1 ? 'one' : blank} will be blank` : `${n} pages, on ${n / 4 === 1 ? 'one sheet' : 'two sheets'}`; out.textContent = gone.length ? 'Put it back' : 'Take it out'; }, move = (p, at) => { at = Math.max(0, Math.min(order.length - 1, at)); order.splice(order.indexOf(p), 1); order.splice(at, 0, p); show(); };
els.forEach((li, p) => { let from; drag(li, (event, down) => { const w = li.clientWidth, h = li.clientHeight, x = from % 4 * w + event.clientX - down.clientX, y = (from >> 2) * h + event.clientY - down.clientY; li.classList.add('held'); li.style.translate = `${x}px ${y}px`; const at = Math.max(0, Math.min(order.length - 1, Math.round(y / h) * 4 + Math.max(0, Math.min(3, Math.round(x / w))))); if (at !== order.indexOf(p)) move(p, at); }, () => { from = order.indexOf(p); on = p; show(); }, () => { li.classList.remove('held'); li.style.translate = ''; }); });
list.addEventListener('click', event => { const li = event.target.closest('li'); if (li) { on = els.indexOf(li); show(); } }); list.addEventListener('keydown', event => { const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -4, ArrowDown: 4 }[event.key]; if (by) { event.preventDefault(); on = els.indexOf(event.target.closest('li')); move(on, order.indexOf(on) + by); } });
root.querySelector('footer').addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.dataset.by) move(on, order.indexOf(on) + +b.dataset.by); else if (b === out) { if (gone.length) { const [p, at] = gone.pop(); order.splice(at, 0, p); on = p; } else { const at = order.indexOf(on); gone.push([on, at]); order.splice(at, 1); turned.delete(on); on = order[Math.min(at, order.length - 1)]; } show(); } else { if (!turned.delete(on)) turned.add(on); show(); } }); show();
</script>
```

## Track changes
What Joss wants to change, one thing at a time.
> Build the "somebody's edited this" view for a village hall's leaflet.
- What's gone is crossed out, what's new is underlined. Colour's extra.
- Under it, one change in a plain sentence, with yes and no.
- Say yes and it goes to the next one by itself.
- You can read it clean at any moment, as if you'd said yes to everything.
Avoid: four people in four colours, balloons in the margin, "Accept all" as the first button.
Done: four changes, a minute, still friends.
Also: suggestions, redline, edits, accept and reject, revision
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-edits { --w: 32rem; } .u-edits h3 { font-size: 1.875rem; } .u-edits .text { margin: 14px 0; padding: 18px 20px; font-size: 1.1875rem; line-height: 1.65; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-edits .text span { padding: 2px 0; border-radius: 3px; cursor: pointer; } .u-edits .text .on { background: #f8b62b; box-shadow: 0 0 0 3px #f8b62b; } .u-edits .text span:focus-visible { outline: 3px solid #0d588e; } .u-edits del { color: #b0300c; text-decoration-thickness: 2px; } .u-edits ins { color: #16794a; font-weight: 650; text-decoration-thickness: 2px; text-underline-offset: 3px; } .u-edits .on :is(del, ins) { color: #17191c; } .u-edits .ask { min-height: 3em; font-weight: 650; text-wrap: balance; } .u-edits footer { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
</style>
<section class="u-box u-edits"><h3 role="status"></h3><p class="text"></p><p class="ask"></p><footer><button type="button" class="u-btn main">Have it</button><button type="button" class="u-btn">Leave mine</button><button type="button" class="u-btn" aria-pressed="false">Read it clean</button></footer></section>
<script>
const parts = ['The hall’s free most evenings. It holds ', ['eighty', 'sixty, or eighty if nobody breathes in'], '. The kitchen has ', ['', 'most of '], 'a cooker. Please ', ['refrain from smoking', 'don’t smoke'], ', and ', ['kindly ensure that you ', ''], 'put the chairs back.'], edits = parts.filter(Array.isArray), root = document.querySelector('.u-edits'), text = root.querySelector('.text'), [yes, no, clean] = root.querySelectorAll('button'), words = ['No', 'One', 'Two', 'Three', 'Four']; let on = 0;
const show = () => { const left = edits.filter(e => !e[2]).length, plain = clean.ariaPressed === 'true'; text.innerHTML = parts.map(p => { if (!Array.isArray(p)) return p; const [was, now, said] = p, i = edits.indexOf(p); if (said || plain) return said === 'no' ? was : now; return `<span role="button" tabindex="0" data-i="${i}" class="${i === on ? 'on' : ''}">${was ? `<del>${was.trim()}</del>` : ''}${was && now ? ' ' : ''}${now ? `<ins>${now.trim()}</ins>` : ''}</span>${/ $/.test(was || now) ? ' ' : ''}`; }).join(''); root.querySelector('h3').textContent = left === 4 ? 'Joss has changed four things' : left ? `${words[left]} more to look at` : 'That’s all of them'; const [was, now] = edits[on]; root.querySelector('.ask').textContent = !left ? `You kept ${words[edits.filter(e => e[2] === 'yes').length].toLowerCase()} of Joss’s. It’s ready to print.` : plain ? 'This is how it’d read if you had them all.' : !was ? `Joss would add “${now.trim()}”.` : !now ? `Joss would take out “${was.trim()}”.` : `Joss would say “${now}”, not “${was}”.`; yes.disabled = no.disabled = !left || plain; clean.disabled = !left; };
const say = word => { edits[on][2] = word; on = Math.max(0, edits.findIndex((e, i) => !e[2] && i > on)) || Math.max(0, edits.findIndex(e => !e[2])); show(); }; yes.addEventListener('click', () => say('yes')); no.addEventListener('click', () => say('no')); clean.addEventListener('click', () => { clean.ariaPressed = clean.ariaPressed !== 'true'; show(); }); const pick = event => { const i = event.target.closest('[data-i]')?.dataset.i; if (i) { on = +i; show(); text.querySelector('.on').focus(); } }; text.addEventListener('click', pick); text.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pick(event); } }); show();
</script>
```

## Document versions
Go back to how it was on Thursday.
> Build the history view for an app people write speeches in.
- Pull along the line and the page changes to how it was then.
- What was new that time is marked, so you can see what you did.
- Each one has a day, a time and who, not a number.
- Going back doesn't lose anything. The one you left is still at the end.
Avoid: "v1.0.3", a list of 200 autosaves, a warning in red.
Done: the goat's back in the speech.
Also: version history, revisions, restore, time travel, snapshots
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-then { --w: 32rem; } .u-then h3 { font-size: 1.875rem; } .u-then .text { min-height: 13.2rem; margin: 14px 0 12px; padding: 18px 20px; font-size: 1.1875rem; line-height: 1.55; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-then mark { padding: 1px 0; color: inherit; background: #c8dc4b; } .u-then .days { display: flex; justify-content: space-between; margin: 2px 0 14px; } .u-then .days span:last-child { text-align: right; }
@media (max-width: 26rem) { .u-then .text { min-height: 16.5rem; font-size: 1.0625rem; } }
</style>
<section class="u-box u-then"><h3></h3><p class="who" role="status"></p><p class="text"></p><div class="u-range"><input type="range" min="0" aria-label="Go back to"></div><p class="days" aria-hidden="true"></p><button type="button" class="u-btn main">Bring this one back</button></section>
<script>
const all = [['Tue', 'Tuesday, twenty to ten', 'You started it', 'I’ve known Tom for thirty years. He is a good friend. Please raise your glasses.'], ['Wed', 'Wednesday, quarter past eight', 'You remembered the tenner', 'I’ve known Tom for thirty years, and he’s owed me a tenner for twenty of them. He is a good friend. Please raise your glasses.'], ['Thu', 'Thursday, ten to midnight', 'You put the goat in', 'I’ve known Tom for thirty years, and he’s owed me a tenner for twenty of them. He is a good friend. He once drove a goat to Leeds, in a taxi, and got a receipt. Please raise your glasses.'], ['Now', 'Friday, just now', 'Ines read it, and took the goat out', 'I’ve known Tom for thirty years, and he’s owed me a tenner for twenty of them. He is the best friend I’ve got. Please raise your glasses.']], root = document.querySelector('.u-then'), range = root.querySelector('input'), back = root.querySelector('.main'); let at = 2;
const fresh = (a, b) => { const t = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)), out = []; for (let i = a.length; i--;) for (let j = b.length; j--;) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]); for (let i = 0, j = 0; j < b.length;) if (a[i] === b[j]) { out.push(b[j++]); i++; } else if (i < a.length && t[i + 1][j] >= t[i][j + 1]) i++; else out.push(`<mark>${b[j++]}</mark>`); return out.join(' ').replace(/<\/mark> <mark>/g, ' '); };
const show = () => { const [, when, who, text] = all[at], last = all.length - 1; root.querySelector('h3').textContent = when; root.querySelector('.who').textContent = who; root.querySelector('.text').innerHTML = at ? fresh(all[at - 1][3].split(' '), text.split(' ')) : text; range.max = last; range.value = at; range.setAttribute('aria-valuetext', when); range.parentNode.style.setProperty('--at', at / last); root.querySelector('.days').innerHTML = all.map(v => `<span>${v[0]}</span>`).join(''); back.disabled = at === last; back.textContent = at === last ? 'This is the one you’ve got' : 'Bring this one back'; }; range.addEventListener('input', () => { at = +range.value; show(); }); back.addEventListener('click', () => { const [day, , , text] = all[at]; if (all.at(-1)[2].startsWith('You brought')) all.pop(); all.at(-1)[0] = 'Fri'; all.push(['Now', 'Friday, just now', `You brought ${{ Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'the last one' }[day]} back`, text]); at = all.length - 1; show(); }); show();
</script>
```

## Signature request
Who's signed, and who's still got it in a drawer.
> Build the page where three people sign for an allotment.
- It's the real page, with a line for each of them. Signed ones have signatures on.
- Yours has a yellow tab stuck next to it. You can't miss it.
- Press the tab and your name's written on the line.
- For anyone who hasn't, there's a button to nudge them, once a day.
Avoid: "Envelope status: sent", eleven boxes to initial, a certificate nobody opens.
Done: it's signed before the kettle's boiled.
Also: e-signature, sign here, contract, signers, countersign
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-signs { --w: 29rem; } .u-signs .paper { margin-top: 14px; padding: 24px 24px 22px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 4px; } .u-signs .paper h4 { font-size: 1.375rem; font-weight: 800; letter-spacing: -.03em; } .u-signs .paper > p { margin-top: 6px; line-height: 1.45; } .u-signs li { position: relative; margin-top: 12px; } .u-signs .line { display: flex; align-items: flex-end; height: 54px; border-bottom: 2px solid #17191c; } .u-signs .line svg { width: 168px; fill: none; stroke: #2745bd; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; } .u-signs .line path { stroke-dasharray: 600; } .u-signs .fresh path { animation: u-signs 1.3s ease-out; } @keyframes u-signs { from { stroke-dashoffset: 600; } } .u-signs li p { display: flex; justify-content: space-between; padding-top: 4px; } .u-signs li button { position: absolute; right: -44px; bottom: 28px; } .u-signs .tab { width: 148px; height: 48px; padding: 0 14px 0 34px; font: 750 1.0625rem/1 var(--u-font); text-align: left; color: #17191c; background: #f8b62b; border: 0; clip-path: polygon(0 50%, 24px 0, 100% 0, 100% 100%, 24px 100%); cursor: pointer; } .u-signs .tab:focus-visible { background: #17191c; color: #fff; } .u-signs li .u-btn { right: 0; bottom: 36px; } @media (prefers-reduced-motion: reduce) { .u-signs .fresh path { animation: none; } } @media (max-width: 30rem) { .u-signs .paper { padding: 18px 16px; } .u-signs .tab { right: -26px; } .u-signs li button.tab { right: -26px; } .u-signs .line svg { width: 136px; } }
</style>
<section class="u-box u-signs"><h3 role="status"></h3><div class="paper"><h4>Plot 14, Mill Road allotments</h4><p>We’ll share it, we’ll weed it, and nobody plants mint without asking the other two.</p><ol></ol></div></section>
<script>
const people = [['Ola', 'M8 34q8-28 20-16T14 36q22 4 26-20 4-16 4 2t10 8q8-14 14-4t12 2 16-6 18 2', 'Monday'], ['Marnie', 'M4 38 16 8l8 24L36 8l6 30q8-14 14-4t10 2q4-12 10-2t12-2q6-10 12 0t24-8', ''], ['Bill', 'M12 6v32M10 9q20-5 16 7t-14 7q24-2 18 11T8 38m38-14v14m-1-24h.5M58 6q-5 28 2 32M74 6q-5 28 2 32l28-5', '']], root = document.querySelector('.u-signs'), list = root.querySelector('ol'); let fresh = -1, nudged = false;
const show = () => { const left = people.filter(p => !p[2]); list.innerHTML = people.map(([name, path, when], i) => `<li><div class="line ${i === fresh ? 'fresh' : ''}">${when ? `<svg viewBox="0 0 130 44" role="img" aria-label="${name}’s signature"><path d="${path}"/></svg>` : ''}</div>${when ? '' : i === 1 ? '<button type="button" class="tab">Sign here</button>' : `<button type="button" class="u-btn" ${nudged ? 'disabled' : ''}>${nudged ? 'Nudged today' : 'Nudge Bill'}</button>`}<p><span>${name}</span><span>${when}</span></p></li>`).join(''); root.querySelector('h3').textContent = left.length === 2 ? 'It’s your turn, Marnie' : left.length ? nudged ? 'Bill’s had a nudge' : 'Just Bill to go' : 'It’s yours. Get digging'; };
list.addEventListener('click', event => { if (event.target.matches('.tab')) { people[1][2] = 'Just now'; fresh = 1; show(); list.querySelector('.u-btn').focus(); fresh = -1; } else if (event.target.matches('.u-btn')) { nudged = true; show(); setTimeout(() => { if (!people[1][2]) return; people[2][2] = 'Just now'; fresh = 2; show(); }, 3500); } }); show();
</script>
```

## Print preview
What'll come out, before it comes out.
> Build the print window for a library's one printer, at 4p a side.
- You see the sheets, and they change as you change things.
- Both sides, two to a page, grey: each one makes the pile smaller or cheaper.
- The heading's how many sheets, and the button's what it costs.
- It starts with the cheapest sensible choice, not the dearest.
Avoid: "Finishing options", a preview the size of a stamp, finding out at the machine.
Done: three sheets and 24p, not twelve and £1.80.
Also: print settings, copies, double-sided, page layout, paper
Stage: half 660
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-print { --w: 31rem; } .u-print h3 { font-size: 1.875rem; } .u-print > svg { margin: 8px 0 12px; } .u-print .row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 56px; border-top: 1px solid #17191c; font-weight: 650; } .u-print .row > div { display: flex; align-items: center; gap: 6px; } .u-print .row output { min-width: 34px; font-size: 1.25rem; font-weight: 850; text-align: center; } .u-print .main { width: 100%; margin-top: 6px; }
</style>
<section class="u-box u-print"><h3 role="status"></h3><svg viewBox="0 0 420 210" aria-hidden="true"></svg><div class="row">Copies<div><button type="button" class="u-btn" data-n="-1" aria-label="One fewer">−</button><output></output><button type="button" class="u-btn" data-n="1" aria-label="One more">+</button></div></div><div class="row"><span id="u-per">Pages on a side</span><div role="group" aria-labelledby="u-per"><button type="button" class="u-btn" data-per="1">1</button><button type="button" class="u-btn" data-per="2">2</button><button type="button" class="u-btn" data-per="4">4</button></div></div><label class="row">Both sides<input type="checkbox" role="switch" class="u-switch" name="both" checked></label><label class="row">Colour<input type="checkbox" role="switch" class="u-switch" name="ink"></label><button type="button" class="u-btn main"></button></section>
<script>
const root = document.querySelector('.u-print'), svg = root.querySelector('svg'), inks = ['#f2542d', '#8ecbf5', '#f8b62b', '#16794a', '#f78fb3', '#2f55e0'], greys = ['#8b9097', '#cfd4da', '#b9bfc6', '#5d646c', '#c4c9cf', '#747b83'], [both, ink] = root.querySelectorAll('input'), pages = 6; let copies = 1, per = 1, sent = false;
const mini = (p, x, y, w) => { if (p >= pages) return ''; const h = w * 1.38, k = ink.checked ? inks[p] : greys[p], up = p % 2; return `<path fill="${k}" d="M${x} ${y + (up ? h * .5 : 0)}h${w}v${h * .42}h-${w}z"/><path stroke="#17191c" stroke-width="${Math.max(1, w / 34)}" d="${[0, 1, 2, 3, 4].map(i => `M${x} ${y + (up ? 0 : h * .52) + i * h * .1}h${i === 4 ? w * .55 : w}`).join('')}"/>`; };
const show = () => { const side = Math.ceil(pages / per), sheets = Math.ceil(side / (both.checked ? 2 : 1)), wide = per === 2, w = wide ? 184 : 130, h = wide ? 130 : 184, step = sheets > 1 ? Math.min(w + 12, (412 - w) / (sheets - 1)) : 0, start = (420 - w - step * (sheets - 1)) / 2; svg.innerHTML = Array.from({ length: sheets }, (_, s) => { const x = start + s * step, y = 105 - h / 2, first = s * per * (both.checked ? 2 : 1), last = both.checked && s * 2 + 1 < side; const art = per === 1 ? mini(first, x + 15, y + 16, w - 30) : per === 2 ? mini(first, x + 12, y + 14, 73) + mini(first + 1, x + 99, y + 14, 73) : [0, 1, 2, 3].map(i => mini(first + i, x + 12 + i % 2 * 56, y + 14 + (i >> 1) * 82, 49)).join(''); return `<path fill="#fff" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" d="M${x} ${y}h${w}v${h - (last ? 30 : 0)}${last ? 'l-30 30' : ''}h-${w - (last ? 30 : 0)}z"/>${art}${last ? `<path fill="${ink.checked ? inks[(first + per) % 6] : '#cfd4da'}" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" d="M${x + w} ${y + h - 30}h-30v30z"/>` : ''}`; }).join(''); const all = sheets * copies, cost = side * copies * (ink.checked ? 15 : 4); root.querySelector('h3').textContent = sent ? 'It’s coming out now' : `${['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][all] ?? all} sheet${all > 1 ? 's' : ''} of paper`; root.querySelector('output').textContent = copies; root.querySelector('[data-n="-1"]').disabled = copies < 2; root.querySelectorAll('[data-per]').forEach(b => { b.ariaPressed = +b.dataset.per === per; }); root.querySelector('.main').textContent = sent ? 'It’s on its way' : `Print it for ${cost < 100 ? `${cost}p` : `£${(cost / 100).toFixed(2)}`}`; };
root.addEventListener('click', event => { const { n, per: p } = event.target.dataset ?? {}; if (n) copies = Math.max(1, copies + +n); else if (p) per = +p; else if (event.target.matches('.main')) sent = true; else return; if (n || p) sent = false; show(); }); root.addEventListener('change', () => { sent = false; show(); }); show();
</script>
```

## Mail merge
One letter, four people, no "Dear {FIRST_NAME}".
> Build the "same letter to everyone" page for a school fête committee.
- You're always reading a real one. The bits that change are marked.
- Step through people, and only those bits change.
- If somebody's missing something, it stops there and you type it in.
- It won't send until nobody's letter has a hole in it.
Avoid: curly brackets, sending a test to yourself, finding out from the replies.
Done: Ruth's letter says "the raffle", and not nothing.
Also: personalised letters, bulk email, template variables, batch letters, placeholders
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-dear { --w: 31rem; } .u-dear h3 { min-height: 1.1em; font-size: 1.75rem; } .u-dear .letter { min-height: 246px; margin: 14px 0; padding: 22px 24px; font-size: 1.125rem; line-height: 1.6; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 4px; } .u-dear .letter p + p { margin-top: 9px; } .u-dear mark { padding: 1px 5px; font-weight: 700; color: #17191c; background: #c8dc4b; border-radius: 5px; } .u-dear .letter input { width: 10.5rem; min-height: 36px; padding: 0 8px; background: #f8b62b; } .u-dear footer { display: flex; align-items: center; gap: 8px; } .u-dear footer .main { margin-left: auto; } .u-dear footer b { min-width: 3.6rem; text-align: center; }
@media (max-width: 30rem) { .u-dear .letter { padding: 16px; font-size: 1.0625rem; } .u-dear footer .u-btn { --pad: 13px; } }
</style>
<section class="u-box u-dear"><h3 role="status"></h3><div class="letter"></div><footer><button type="button" class="u-btn" data-by="-1" aria-label="Last one"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><b></b><button type="button" class="u-btn" data-by="1" aria-label="Next one"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button><button type="button" class="u-btn main">Send all four</button></footer></section>
<script>
const people = [['Ola', 'the lemon cake', 38], ['Ruth', '', 64], ['Bill', 'the tombola', 212], ['Mei', 'the pony', 310]], root = document.querySelector('.u-dear'), letter = root.querySelector('.letter'), send = root.querySelector('.main'); let at = 0, sent = false; const say = () => { const hole = people.findIndex(p => !p[1].trim()); root.querySelector('h3').textContent = sent ? 'Gone. All four of them' : !people[at][1].trim() ? `What did ${people[at][0]} do?` : hole >= 0 ? `This one’s fine. ${people[hole][0]}’s isn’t` : 'They all read properly'; send.disabled = hole >= 0 || sent; };
const show = () => { const [name, thing, made] = people[at]; letter.innerHTML = `<p>Dear <mark>${name}</mark>,</p><p>Thank you for ${thing ? `<mark>${thing}</mark>` : '<input class="u-input" placeholder="Nothing here" aria-label="What Ruth did">'} on Saturday. We made £1,204, and <mark>£${made}</mark> of that was you.</p><p>Same again next year? You’re allowed to say no, but not by email.</p><p>Priya, and the committee</p>`; root.querySelector('footer b').textContent = `${at + 1} of ${people.length}`; say(); }; letter.addEventListener('input', event => { people[at][1] = event.target.value; say(); }); root.addEventListener('click', event => { const { by } = event.target.dataset ?? {}; if (by) { at = (at + +by + people.length) % people.length; show(); } else if (event.target === send) { sent = true; say(); } }); show();
</script>
```

## Citation builder
Fill in the book, and it puts the commas in.
> Build the reference maker for students writing their first proper essay.
- Fill in four things. The reference writes itself underneath.
- Go to a box and the part it makes lights up in the reference.
- Change the style and the same book's written the other way.
- It gives you the short one for the middle of a sentence as well.
Avoid: 28 kinds of source, "Container title", a blank line where the answer should be.
Done: a whole bibliography, and nobody's googled "ibid".
Also: reference generator, bibliography, Harvard, APA, MLA
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-cite { --w: 31rem; } .u-cite .set { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin: 12px 0; } .u-cite .card { min-height: 148px; padding: 18px 20px; font-size: 1.3125rem; line-height: 1.4; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-cite .card p { padding-left: 1.5em; text-indent: -1.5em; } .u-cite .card p + p { margin-top: 10px; padding: 10px 0 0; font-size: 1rem; text-indent: 0; border-top: 1px solid #17191c; } .u-cite .card span { padding: 1px 0; border-radius: 4px; } .u-cite .card .on { background: #f8b62b; box-shadow: 0 0 0 3px #f8b62b; } .u-cite form { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 10px; margin: 14px 0; } .u-cite .u-field { width: 100%; } .u-cite .u-field:nth-child(3) { grid-column: 1 / -1; }
</style>
<section class="u-box u-cite"><h3>How does it go in the list?</h3><div class="set" role="group" aria-label="Style"><button type="button" class="u-btn">Harvard</button><button type="button" class="u-btn">APA</button><button type="button" class="u-btn">MLA</button></div><div class="card" aria-live="polite"><p></p><p></p></div><form><label class="u-field"><span class="u-label">Who wrote it</span><input class="u-input" name="who" value="Ruth Achebe"></label><label class="u-field"><span class="u-label">When</span><input class="u-input" name="year" inputmode="numeric" maxlength="4" value="2019"></label><label class="u-field"><span class="u-label">What it’s called</span><input class="u-input" name="book" value="Bread without tears"></label><label class="u-field"><span class="u-label">Who published it</span><input class="u-input" name="from" value="Mill Road Press"></label><label class="u-field"><span class="u-label">Which page</span><input class="u-input" name="page" inputmode="numeric" maxlength="4" value="14"></label></form><button type="button" class="u-btn main">Copy it</button></section>
<script>
const root = document.querySelector('.u-cite'), form = root.querySelector('form'), styles = [...root.querySelectorAll('.set button')], copy = root.querySelector('.main'), small = /^(a|an|the|and|or|of|in|on|to|for|with|without|at|by)$/i; let style = 0; const safe = s => s.trim().replace(/[&<]/g, c => ({ '&': '&amp;', '<': '&lt;' })[c]);
const show = () => { const v = Object.fromEntries(new FormData(form)), names = safe(v.who).split(/\s+/), last = names.pop() || 'Who?', first = names.join(' '), dots = names.map(n => `${n[0]}.`).join(' '), focus = document.activeElement?.name, on = (key, text) => `<span class="${focus === key ? 'on' : ''}">${text}</span>`, book = safe(v.book) || 'What?', year = safe(v.year) || 'no date', from = safe(v.from) || 'Who by?', page = safe(v.page), title = book.split(' ').map((w, i, all) => i && i < all.length - 1 && small.test(w) ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1)).join(' '); const [long, brief] = [[`${on('who', `${last}${dots ? `, ${dots}` : ''}`)} (${on('year', year)}) <i>${on('book', book)}</i>. ${on('from', from)}.`, `(${on('who', last)}, ${on('year', year)}, p. ${on('page', page)})`], [`${on('who', `${last}${dots ? `, ${dots}` : ''}`)} (${on('year', year === 'no date' ? 'n.d.' : year)}). <i>${on('book', book)}</i>. ${on('from', from)}.`, `(${on('who', last)}, ${on('year', year === 'no date' ? 'n.d.' : year)}, p. ${on('page', page)})`], [`${on('who', `${last}${first ? `, ${first}` : ''}`)}. <i>${on('book', title)}</i>. ${on('from', from)}, ${on('year', year === 'no date' ? 'n.d.' : year)}.`, `(${on('who', last)} ${on('page', page)})`]][style]; const [a, b] = root.querySelectorAll('.card p'); a.innerHTML = long; b.innerHTML = `In the middle of a sentence: <b>${brief}</b>`; styles.forEach((s, i) => { s.ariaPressed = i === style; }); copy.textContent = 'Copy it'; };
styles.forEach((b, i) => b.addEventListener('click', () => { style = i; show(); })); form.addEventListener('input', show); for (const type of ['focusin', 'focusout']) form.addEventListener(type, () => requestAnimationFrame(show)); copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(root.querySelector('.card p').textContent); copy.textContent = 'Copied'; } catch { copy.textContent = 'Select it and copy it'; } }); show();
</script>
```

## Find and replace
See what it'll do before it does it.
> Build find and replace for a text editor used by people who write newsletters.
- Every one it's found is marked, and it says which one you're on.
- The new word's shown next to the old one, before you've pressed anything.
- "Whole words" is on the front, because of robins.
- One press undoes the lot.
Avoid: a regular expression as the first box, "0 results" with no reason, a window that hides the text.
Done: Rob's a Bill now, and the robin's still a robin.
Also: search, substitute, find in page, change all
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
/*field*/
/*switch*/
.u-replace { --w: 32rem; } .u-replace .two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 12px 0; } .u-replace .u-field { width: 100%; } .u-replace .text { min-height: 12.6rem; padding: 18px 20px; font-size: 1.1875rem; line-height: 1.6; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-replace .hit { padding: 1px 2px; background: #f0f3c9; border-radius: 4px; } .u-replace .hit.on { background: #f8b62b; } .u-replace ins { font-weight: 750; color: #16794a; text-decoration: none; } .u-replace .on ins { color: inherit; } .u-replace .hit ins { margin-left: 3px; } .u-replace label.whole { display: flex; align-items: center; justify-content: space-between; min-height: 52px; font-weight: 650; } .u-replace footer { display: flex; flex-wrap: wrap; gap: 6px; }
</style>
<section class="u-box u-replace"><h3 role="status"></h3><div class="two"><label class="u-field"><span class="u-label">Find</span><input class="u-input" value="Rob" autocomplete="off"></label><label class="u-field"><span class="u-label">Change it to</span><input class="u-input" value="Bill" autocomplete="off"></label></div><p class="text"></p><label class="whole">Whole words only<input type="checkbox" role="switch" class="u-switch"></label><footer><button type="button" class="u-btn" data-by="-1" aria-label="Last one"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" class="u-btn" data-by="1" aria-label="Next one"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button><button type="button" class="u-btn" data-one>This one</button><button type="button" class="u-btn main" data-all></button></footer></section>
<script>
const first = 'Rob found a robin in the shed on Sunday. Rob’s wife says robins are lucky. Rob says it’s eaten the seeds, the string and most of a sandwich, and he’d like his shed back.', root = document.querySelector('.u-replace'), [find, to] = root.querySelectorAll('.two input'), whole = root.querySelector('.whole input'), all = root.querySelector('[data-all]'), safe = s => s.replace(/[&<]/g, c => ({ '&': '&amp;', '<': '&lt;' })[c]); let text = first, on = 0, was = null, count = 0;
const hits = () => { const word = find.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return word ? [...text.matchAll(new RegExp(whole.checked ? `\\b${word}\\b` : word, 'gi'))] : []; };
const show = () => { const found = hits(), inside = found.filter(m => /[a-z]/i.test(text[m.index + m[0].length] ?? '') || /[a-z]/i.test(text[m.index - 1] ?? '')).length; on = found.length ? (on + found.length) % found.length : 0; let at = 0, html = ''; found.forEach((m, i) => { html += `${safe(text.slice(at, m.index))}<span class="hit ${i === on ? 'on' : ''}"><del>${safe(m[0])}</del>${to.value ? `<ins>${safe(to.value)}</ins>` : ''}</span>`; at = m.index + m[0].length; }); root.querySelector('.text').innerHTML = html + safe(text.slice(at)); root.querySelector('h3').textContent = was !== null ? `Changed ${count}` : !find.value ? 'What are you looking for?' : !found.length ? `There’s no “${find.value}” in it` : inside ? `Careful. ${inside === 1 ? 'One’s' : `${inside} are`} inside another word` : `That’s ${on + 1} of ${found.length}`; all.textContent = was !== null ? 'Undo that' : `All ${found.length}`; all.disabled = was === null && !found.length; root.querySelectorAll('footer button:not([data-all])').forEach(b => { b.disabled = !found.length; }); };
root.addEventListener('input', () => { was = null; show(); }); root.querySelector('footer').addEventListener('click', event => { const b = event.target.closest('button'), found = hits(); if (!b) return; if (b.dataset.by) { was = null; on += +b.dataset.by; } else if (b === all && was !== null) { text = was; was = null; } else { const pick = b === all ? found : [found[on]]; was = text; count = pick.length; for (const m of pick.toReversed()) text = text.slice(0, m.index) + to.value + text.slice(m.index + m[0].length); } show(); }); show();
</script>
```

## Spelling suggestions
A wavy line, a few guesses, and "leave it alone".
> Build the spell checker for a village magazine's editor.
- Red and wavy is spelt wrong. Blue and dotted is a real word in the wrong place.
- The guesses open under the word, with the likeliest one first.
- When there's a reason, it's one short line, not a rule of grammar.
- "It's right" teaches it the word, so Merdith never gets corrected again.
Avoid: a score for your writing, rewriting the sentence, a red box round everything.
Done: "a grate success" never went to print.
Also: spell check, grammar, autocorrect, proofreading, typo
Stage: 500
```html
<style>
/*kit*/
.u-spell .text { position: relative; margin-top: 12px; padding: 16px 16px 164px; font-size: 1.1875rem; line-height: 1.7; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-spell .bad { padding: 0 1px; font: inherit; color: inherit; background: none; border: 0; border-radius: 4px; text-decoration: underline wavy #d8301f 2px; text-underline-offset: 4px; cursor: pointer; } .u-spell .bad.odd { text-decoration: underline dotted #2745bd 3px; } .u-spell .bad[aria-expanded="true"] { background: #f8b62b; } .u-spell .bad:focus-visible { outline: 3px solid #0d588e; } .u-spell .box { position: absolute; width: 216px; padding: 6px; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; box-shadow: 4px 5px #17191c; line-height: 1.25; } .u-spell .box p { padding: 6px 10px; font-size: 1rem; } .u-spell .box button { display: block; width: 100%; min-height: 40px; padding: 0 10px; font: 500 1rem/1.2 var(--u-font); text-align: left; color: inherit; background: none; border: 0; border-radius: 7px; cursor: pointer; } .u-spell .box .guess { font-size: 1.25rem; font-weight: 800; letter-spacing: -.02em; } .u-spell .box button:is(:hover, :focus-visible) { background: #c8dc4b; outline: 3px solid transparent; } .u-spell .box hr { margin: 5px 4px; border: 0; border-top: 1px solid #17191c; }
</style>
<section class="u-box u-spell"><h3 role="status"></h3><div class="text"></div></section>
<script>
const bits = ['The fête was a ', { was: 'grate', to: ['great'], why: 'A grate’s for cheese.' }, ' success. Bill ', { was: 'one', to: ['won'], why: 'One’s a number.' }, ' the raffle, we sold all the ', { was: 'chutny', to: ['chutney', 'chunky'] }, ', and ', { was: 'Merdith', to: ['Meredith'], name: true }, ' lent us her pony.'], bad = bits.filter(b => b.was), root = document.querySelector('.u-spell'), page = root.querySelector('.text'); let on = bad[0];
const show = () => { const left = bad.filter(b => !b.said).length; page.innerHTML = bits.map(b => typeof b === 'string' ? b : b.said ? b.said : `<button type="button" class="bad ${b.why ? 'odd' : ''}" data-i="${bad.indexOf(b)}" aria-expanded="${b === on}" aria-label="${b.was}, ${b.why ? 'maybe the wrong word' : 'maybe spelt wrong'}">${b.was}</button>`).join(''); root.querySelector('h3').textContent = left ? `${['', 'One', 'Two', 'Three', 'Four'][left]} to look at` : 'Not a wobble in it'; if (!on) return; const word = page.querySelector('[aria-expanded="true"]'); page.insertAdjacentHTML('beforeend', `<div class="box" role="group" aria-label="Instead of ${on.was}">${on.why || on.name ? `<p>${on.why ?? 'Is that a name?'}</p>` : ''}${on.to.map(w => `<button type="button" class="guess" data-to="${w}">${w}</button>`).join('')}<hr><button type="button" data-to="${on.was}">It’s right. ${on.why ? 'Leave it' : 'Learn it'}</button></div>`); const box = page.lastChild; box.style.left = `${Math.max(8, Math.min(word.offsetLeft - 8, page.clientWidth - box.offsetWidth - 12))}px`; box.style.top = `${word.offsetTop + word.offsetHeight + 6}px`; };
page.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.dataset.i) on = on === bad[b.dataset.i] ? null : bad[b.dataset.i]; else { on.said = b.dataset.to; on = bad.find(w => !w.said); } show(); (page.querySelector('.box button') ?? page.querySelector('.bad'))?.focus({ preventScroll: true }); }); page.addEventListener('keydown', event => { if (event.key === 'Escape' && on) { const i = bad.indexOf(on); on = null; show(); page.querySelector(`[data-i="${i}"]`).focus(); } }); document.fonts.ready.then(show); show();
</script>
```

## File request
What we've got, what we haven't, and what came out blurry.
> Build the page where a nursery asks new parents for paperwork.
- One row for each thing, in the words a parent would use.
- What's arrived is drawn in. What hasn't is an empty outline.
- If one's no good it says why, and what to do about it.
- You can add them in any order, on different days, from your phone.
Avoid: "Document type", one big box for everything, "invalid file" and nothing else.
Done: it's all in by Thursday, and nobody rang.
Also: document upload, checklist, evidence, paperwork, collect files
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
.u-papers { --w: 30rem; } .u-papers h3 { font-size: 1.875rem; } .u-papers ul { margin-top: 14px; border-bottom: 1px solid #17191c; } .u-papers li { display: grid; grid-template-columns: 62px 1fr auto; align-items: center; gap: 14px; padding: 11px 0; border-top: 1px solid #17191c; line-height: 1.25; } .u-papers li svg { height: 74px; } .u-papers li b { display: block; font-size: 1.125rem; letter-spacing: -.02em; } .u-papers li p { overflow-wrap: anywhere; } .u-papers li .no { font-weight: 650; color: var(--u-danger); } .u-papers label { position: relative; overflow: hidden; } .u-papers label:focus-within { outline: 3px solid #0d588e; outline-offset: 2px; } .u-papers input { position: absolute; inset: 0; width: 100%; opacity: 0; font-size: 1rem; cursor: pointer; }
</style>
<section class="u-box u-papers"><h3 role="status"></h3><ul></ul></section>
<script>
const things = [['Birth certificate', 'A photo of it’s fine', 'got', 'Came on Monday', '<path fill="#f78fb3" d="M12 12h30v8H12z"/><path d="M12 28h30M12 36h30M12 44h18"/><circle cx="37" cy="52" r="7" fill="#f2542d"/>'], ['A photo of them', 'So we know who’s who', 'got', 'She’s blinking, but it’s lovely', '<path fill="#8ecbf5" d="M9 9h36v48H9z"/><path fill="#f8b62b" d="M13 57q0-15 14-15t14 15z"/><circle cx="27" cy="30" r="11" fill="#e0ac64"/><path d="M21 30h4M29 30h4M23 36q4 3 8 0"/>'], ['The red book', 'The page with the jabs on', 'bad', 'The corner’s cut off. Try it flat on a table', '<path fill="#f2542d" d="M9 9h36v48H9z"/><path stroke="#fff" d="M16 20h22M16 28h22M16 36h12"/>'], ['Who else can collect them', 'Names and a phone number', '', '', '']], root = document.querySelector('.u-papers'), list = root.querySelector('ul');
const show = () => { list.innerHTML = things.map(([name, hint, is, note, art], i) => `<li><svg viewBox="0 0 54 66" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${is === 'bad' ? `<g transform="rotate(-7 27 33)"><path fill="#fff" d="M3 3h48v42L34 63H3z"/>${art}</g><path fill="#c8dc4b" stroke="none" d="m56 38-26 32h26z"/>` : is ? `<path fill="#fff" d="M3 3h48v60H3z"/>${art}` : '<path stroke-dasharray="5 6" d="M3 3h48v60H3z"/><path d="M27 25v16M19 33h16"/>'}</svg><div><b>${name}</b><p class="${is === 'bad' ? 'no' : ''}">${note || hint}</p></div>${is === 'got' ? '' : `<label class="u-btn ${is ? '' : 'main'}">${is ? 'Again' : 'Add it'}<input type="file" data-i="${i}" aria-label="${name}, choose a file"></label>`}</li>`).join(''); const left = things.filter(t => t[2] !== 'got').length; root.querySelector('h3').textContent = left ? `${['', 'One more thing', 'Two more things'][left]}, please` : 'That’s everything. See you Monday'; };
list.addEventListener('change', event => { const t = things[event.target.dataset.i], [file] = event.target.files; if (!file) return; t[2] = 'got'; t[3] = `Got it: ${file.name}`; t[4] ||= '<path d="M12 16h30M12 25h30M12 34h30M12 43h18"/>'; show(); }); show();
</script>
```

## File conflict
There's one called that already. Look at them both.
> Build the "same name" question for an app that copies photos off a camera.
- Both pictures, side by side and big enough to tell apart.
- Newer and bigger are said in words, next to the one they're about.
- Three answers: this one, that one, or both with a new name.
- "Same for the other 11" is there, and it's off until you want it.
Avoid: "Replace? Yes / No / Cancel", file names as the only clue, losing one without a word.
Done: the good one of the barn is still there.
Also: overwrite, replace or keep both, duplicate file, copy
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-same { --w: 32rem; } .u-same h3 { font-size: 1.75rem; } .u-same .two { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 14px 0; } .u-same .two button { display: flex; flex-direction: column; padding: 0; font: inherit; line-height: 1.3; text-align: left; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; overflow: hidden; cursor: pointer; } .u-same .two img { display: block; width: 100%; aspect-ratio: 1.3; object-fit: cover; border-bottom: 2px solid #17191c; } .u-same .two span { display: block; padding: 10px 12px 12px; } .u-same .two b { display: block; font-size: 1.125rem; letter-spacing: -.02em; } .u-same .two [aria-pressed="true"] { background: #f8b62b; box-shadow: 0 0 0 3px #17191c; } .u-same .two [aria-pressed="false"] img { filter: grayscale(1); opacity: .55; } .u-same .two button:focus-visible { outline: 3px solid #0d588e; outline-offset: 5px; } .u-same .say { min-height: 2.8em; } .u-same label { display: flex; align-items: center; justify-content: space-between; min-height: 54px; margin: 8px 0 12px; font-weight: 650; border: solid #17191c; border-width: 1px 0; }
</style>
<section class="u-box u-same"><h3>There’s already a “Barn roof” in here</h3><div class="two" role="group" aria-label="Which one do you want?"><button type="button"><img alt="Green hills" data-n="11"><span><b>The new one</b>Today, 4.1&nbsp;MB. Sharper</span></button><button type="button"><img alt="Orange hills" data-n="7"><span><b>The one that’s here</b>From June, 2.8&nbsp;MB</span></button></div><p class="say" role="status"></p><label>Do the same for the other 11<input type="checkbox" role="switch" class="u-switch"></label><button type="button" class="u-btn main"></button></section>
<script>
/*art-js*/
const root = document.querySelector('.u-same'), cards = [...root.querySelectorAll('.two button')], more = root.querySelector('.u-switch'), go = root.querySelector('.main'), kept = [true, true]; root.querySelectorAll('img').forEach(i => { i.src = art(+i.dataset.n, 400, 300); });
const show = () => { const both = kept[0] && kept[1], n = more.checked ? 12 : 1; cards.forEach((c, i) => { c.ariaPressed = kept[i]; }); root.querySelector('.say').textContent = both ? 'You’ll have both. The new one’s going to be called “Barn roof 2”.' : kept[0] ? 'The old one goes in the bin, and you’ve got 30 days to change your mind.' : 'The new one stays on the camera. Nothing changes in here.'; go.textContent = both ? n > 1 ? 'Keep all 24' : 'Keep them both' : `${kept[0] ? 'Use the new' : 'Keep the old'} one${n > 1 ? 's, all 12' : ''}`; };
cards.forEach((c, i) => c.addEventListener('click', () => { kept[i] = !kept[i]; if (!kept[0] && !kept[1]) kept[1 - i] = true; show(); })); more.addEventListener('change', show); go.addEventListener('click', () => { go.textContent = 'Done'; }); show();
</script>
```

## Storage breakdown
A suitcase that won't shut until you take something out.
> Build the "you're out of space" page for a photo and file app.
- Everything you've got is in the case, and big things look big.
- The lid sits up when there's too much. It drops when it fits.
- The list's in order of size, because that's where the space is.
- Taking something out is one press, and so is putting it back.
Avoid: "14.9 GB of 15 GB used" and a shop, forty categories, a pie.
Done: the old phone backup goes, and nobody pays for more.
Also: disk usage, quota, free up space, cloud storage, clean up
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-storage { --w: 30rem; } .u-storage h3 { min-height: 2.2em; font-size: 1.875rem; } .u-storage .bag { position: relative; margin: 30px 0 14px; } .u-storage .lid { height: 34px; background: #a5713c; border: 3px solid #17191c; border-radius: 16px 16px 0 0; transform-origin: 0 100%; transition: transform .35s cubic-bezier(.5, 0, .6, 1.4); } .u-storage .lid::before { content: ""; position: absolute; left: calc(50% - 40px); top: -20px; width: 80px; height: 20px; border: 6px solid #17191c; border-bottom: 0; border-radius: 12px 12px 0 0; } .u-storage .full .lid { transform: rotate(-3.5deg); } .u-storage .in { display: flex; height: 116px; padding: 4px; background: #5f3f1f; border: 3px solid #17191c; border-top: 0; border-radius: 0 0 16px 16px; } .u-storage .in i { flex: 0 1 calc(var(--n) * 6.66%); min-width: 4px; background: var(--k); border: 2px solid #17191c; border-radius: 5px; transition: flex-basis .3s, opacity .3s; } .u-storage .in i.out { flex-basis: 0; min-width: 0; border-width: 0; opacity: 0; } .u-storage li { display: grid; grid-template-columns: 20px 1fr auto 5.5rem; align-items: center; gap: 9px; min-height: 52px; border-top: 1px solid #17191c; } .u-storage li i { width: 20px; height: 20px; background: var(--k); border: 2px solid #17191c; border-radius: 5px; } .u-storage li b { font-weight: 700; } .u-storage li .u-btn { --pad: 6px; } .u-storage li.out :is(b, span) { text-decoration: line-through; } @media (prefers-reduced-motion: reduce) { .u-storage :is(.lid, .in i) { transition: none; } }
</style>
<section class="u-box u-storage"><h3 role="status"></h3><div class="bag"><div class="lid"></div><div class="in" aria-hidden="true"></div></div><ul></ul></section>
<script>
const files = [['Wedding video', 6.2, '#f78fb3'], ['Photos', 4.1, '#8ecbf5'], ['Your old phone', 3.4, '#f2542d'], ['Music', 1.2, '#f8b62b'], ['Letters', .3, '#fff']].map(f => [...f, false]), room = 15, root = document.querySelector('.u-storage'), list = root.querySelector('ul'), inside = root.querySelector('.in'); inside.innerHTML = files.map(([, n, k]) => `<i style="--n: ${n}; --k: ${k}"></i>`).join(''); list.innerHTML = files.map(([name, n, k], i) => `<li><i style="--k: ${k}"></i><b>${name}</b><span>${n} GB</span><button type="button" class="u-btn" data-i="${i}"></button></li>`).join('');
const show = () => { const used = files.reduce((a, f) => a + (f[3] ? 0 : f[1]), 0), left = room - used; root.querySelector('.bag').classList.toggle('full', left < 0); files.forEach(([name, , , out], i) => { const li = list.children[i], b = li.querySelector('button'); inside.children[i].classList.toggle('out', out); li.classList.toggle('out', out); b.textContent = out ? 'Put back' : 'Take out'; b.ariaLabel = `${b.textContent}: ${name}`; }); root.querySelector('h3').textContent = left < 0 ? `It won’t shut. You’re ${(-left).toFixed(1)} GB over` : used === 0 ? 'Well, that’s one way to do it' : `It shuts, with ${left.toFixed(1)} GB to spare`; }; list.addEventListener('click', event => { const { i } = event.target.dataset; if (i) { files[i][3] = !files[i][3]; show(); } }); show();
</script>
```

## Shared link
Who's opened it, and the one person you don't know.
> Build the "who's got this link?" page for a family photo album.
- It counts who's opened it, and shows you their faces.
- Somebody it can't name gets a place and a day, not a blank.
- A new link stops the old one working, and it says so before you press.
- You can turn it off, and turn it on again.
Avoid: "Anyone with the link can view" and nothing else, a log of 400 rows, a padlock.
Done: the one in Hull was Auntie Jean.
Also: share link, access, link sharing, views, revoke, permissions
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-opened h3 { min-height: 2.2em; font-size: 1.75rem; } .u-opened .link { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 12px 0; padding: 5px 5px 5px 14px; font-weight: 650; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 11px; } .u-opened .link span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; } .u-opened ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px 8px; margin: 14px 0; text-align: center; line-height: 1.25; } .u-opened li :is(img, i) { display: grid; place-items: center; width: 72px; height: 72px; margin: 0 auto 5px; font: 850 2.25rem/1 var(--u-font); color: #17191c; background: #f8b62b; border: 2px solid #17191c; border-radius: 50%; } .u-opened.off :is(ul, .link span) { opacity: .4; } .u-opened footer { display: flex; gap: 8px; } .u-opened footer .u-btn { flex: 1; --pad: 6px; } .u-opened > p { min-height: 2.8em; margin-bottom: 12px; }
</style>
<section class="u-box u-opened"><h3 role="status"></h3><div class="link"><span></span><button type="button" class="u-btn">Copy</button></div><ul></ul><p></p><footer><button type="button" class="u-btn main">Make a new link</button><button type="button" class="u-btn"></button></footer></section>
<script>
/*face-js*/
const root = document.querySelector('.u-opened'), [copy, fresh, stop] = root.querySelectorAll('button'), codes = ['barn-7qk2', 'goat-m41x', 'plum-9dd3'], all = [['Ruth', 1], ['Tom', 6], ['Mei', 11], ['Priya', 7], ['Ola', 2], ['Hull, Tuesday', 0]]; let n = 0, off = false, seen = all;
const show = () => { root.classList.toggle('off', off); const odd = seen.some(p => !p[1]); root.querySelector('h3').textContent = off ? 'It’s off. Nobody can get in' : !seen.length ? 'Nobody’s opened the new one yet' : odd ? 'Six people have opened it. You know five' : `${seen.length} people have opened it`; root.querySelector('.link span').textContent = `album.example/${codes[n % 3]}`; root.querySelector('ul').innerHTML = seen.map(([name, f]) => `<li>${f ? `<img src="${face(f)}" alt="">` : '<i aria-hidden="true">?</i>'}${name}</li>`).join(''); root.querySelector('p').textContent = off ? 'Anyone who tries gets a polite no. The photos are still here.' : seen.length ? 'A new link stops this one working. You’d have to send it round again.' : 'The old one’s stopped. Send this to the people you meant.'; stop.textContent = off ? 'Turn it on' : 'Turn it off'; fresh.disabled = copy.disabled = off; copy.textContent = 'Copy'; };
fresh.addEventListener('click', () => { n++; seen = []; show(); }); stop.addEventListener('click', () => { off = !off; show(); }); copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(`https://${root.querySelector('.link span').textContent}`); copy.textContent = 'Copied'; } catch { copy.textContent = 'Can’t'; } }); show();
</script>
```

## Insert table
Drag out the size you want, and there it is.
> Build the "add a table" picker for a notes app for people who run raffles.
- Move over the squares and it says "3 across, 4 down".
- The real table's underneath, growing as you go.
- Arrow keys do the same. Press to keep it.
- Up to six by five. Bigger than that and you want a spreadsheet.
Avoid: a box with two number fields, "Insert table…" and then a window, 20 by 20.
Done: four seconds, and it's the right size first time.
Also: table picker, grid size, rows and columns, add table
Stage: 580
```html
<style>
/*kit*/
.u-grid .pick { display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px; margin: 12px -2px 16px; touch-action: none; } .u-grid .pick button { height: 40px; padding: 0; background: #fff; border: 2px solid #17191c; border-radius: 7px; cursor: pointer; } .u-grid .pick .on { background: #f8b62b; } .u-grid .pick .kept { background: #17191c; } .u-grid .pick button:focus-visible { outline: 3px solid #0d588e; outline-offset: 2px; } .u-grid table { width: 100%; height: 172px; border-collapse: collapse; table-layout: fixed; color: #17191c; background: #fff; border: 2px solid #17191c; } .u-grid :is(td, th) { padding: 0 8px; font-weight: 500; line-height: 1.1; text-align: left; border: 1px solid #17191c; overflow: hidden; white-space: nowrap; } .u-grid th { font-weight: 800; background: #17191c; color: #fff; border-color: #fff; border-top-color: #17191c; } .u-grid table.many :is(td, th) { padding: 0 4px; font-size: .9375rem; letter-spacing: -.03em; }
</style>
<section class="u-box u-grid"><h3 role="status"></h3><div class="pick" role="group" aria-label="How big?"></div><table></table></section>
<script>
const root = document.querySelector('.u-grid'), pick = root.querySelector('.pick'), table = root.querySelector('table'), words = [['Who', 'What', 'Paid', 'Seat', 'Tea', 'Pie'], ['Ola', 'Ham', '£5', '4', 'Yes', 'No'], ['Bill', 'Wine', '£2', '7', 'No', 'Two'], ['Mei', 'Soap', '£5', '9', 'Yes', 'Yes'], ['Tom', 'Socks', 'No', '1', 'Yes', 'No']]; let across = 3, down = 4, kept = false;
pick.innerHTML = Array.from({ length: 30 }, (_, i) => `<button type="button" data-x="${i % 6 + 1}" data-y="${(i / 6 | 0) + 1}" aria-label="${i % 6 + 1} across, ${(i / 6 | 0) + 1} down"></button>`).join(''); const cells = [...pick.children];
const show = () => { root.querySelector('h3').textContent = kept ? `Done. It’s ${across} by ${down}` : `${across} across, ${down} down`; cells.forEach((c, i) => { const on = i % 6 < across && (i / 6 | 0) < down; c.className = on ? kept ? 'kept' : 'on' : ''; c.tabIndex = i === (down - 1) * 6 + across - 1 ? 0 : -1; }); table.className = across > 4 ? 'many' : ''; table.innerHTML = words.slice(0, down).map((row, y) => `<tr>${row.slice(0, across).map(w => y ? `<td>${w}</td>` : `<th scope="col">${w}</th>`).join('')}</tr>`).join(''); };
const to = c => { if (!c?.dataset?.x) return; across = +c.dataset.x; down = +c.dataset.y; kept = false; show(); }; pick.addEventListener('pointermove', event => { const c = document.elementFromPoint(event.clientX, event.clientY); if (!kept || event.pressure) to(c?.closest('.pick button')); }); pick.addEventListener('click', event => { const c = event.target.closest('button'); if (c) { to(c); kept = true; show(); } }); pick.addEventListener('keydown', event => { const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key]; if (by) { event.preventDefault(); across = Math.max(1, Math.min(6, across + by[0])); down = Math.max(1, Math.min(5, down + by[1])); kept = false; show(); cells[(down - 1) * 6 + across - 1].focus(); } }); show();
</script>
```

## Writing goal
A pencil that gets shorter as you write.
> Build the daily word count for an app for people writing a first novel.
- The pencil's what's left. Write, and it wears down.
- It counts what you type as you type it, and never says "well done".
- You choose how many. A hundred's a perfectly good number.
- At nought it's a stub, and it tells you to stop if you like.
Avoid: a streak, a ring closing, confetti at 500.
Done: 100 words on a bad day, and 900 on a good one.
Also: word count, target, progress, daily goal, writing tracker
Stage: 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-pencil h3 { font-size: 2rem; } .u-pencil > svg { margin: 14px 0 6px; } .u-pencil .shaft { transition: transform .3s; } .u-pencil textarea { width: 100%; height: 168px; padding: 12px 14px; font-size: 1.125rem; line-height: 1.5; resize: none; } .u-pencil .set { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 12px; } .u-pencil .u-label { display: block; margin-top: 12px; } @media (prefers-reduced-motion: reduce) { .u-pencil .shaft { transition: none; } }
</style>
<section class="u-box u-pencil"><h3 role="status"></h3><svg viewBox="0 0 320 74" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path stroke-width="2" d="M0 62h320"/><g class="shaft"><path fill="#f2542d" d="M0 28h270v28H0z"/><path fill="none" stroke-width="2" d="M0 42h270"/><path fill="#f3d894" d="m270 28 38 14-38 14z"/><path fill="#17191c" d="m297 38 11 4-11 4z"/></g><path class="bits" fill="#f3d894" stroke-width="2"/></svg><textarea class="u-input" aria-label="Today’s writing" spellcheck="false">Nobody in Dent had ever stolen a bus before, and Marnie was fairly sure that nobody would have started with the number seven.</textarea><span class="u-label">Today I’ll do</span><div class="set"><button type="button" class="u-btn">50</button><button type="button" class="u-btn">100</button><button type="button" class="u-btn">500</button></div></section>
<script>
const root = document.querySelector('.u-pencil'), page = root.querySelector('textarea'), sets = [...root.querySelectorAll('.set button')]; let goal = 50; const show = () => { const n = (page.value.match(/\S+/g) ?? []).length, left = goal - n, part = Math.min(1, n / goal); root.querySelector('h3').textContent = left > 0 ? `${left} word${left > 1 ? 's' : ''} to go` : left > -20 ? 'That’s it. Stop if you like' : `${n}. Nobody’s stopping you`; root.querySelector('.shaft').style.transform = `translateX(${-part * 246}px)`; root.querySelector('.bits').setAttribute('d', Array.from({ length: Math.round(part * 14) }, (_, i) => `M${306 - i * 19 % 62 - (i % 3) * 4} ${61 - (i / 4 | 0) * 6}q-9-12-17-1 8-3 17 1z`).join('')); sets.forEach(b => { b.ariaPressed = +b.textContent === goal; }); }; page.addEventListener('input', show); sets.forEach(b => b.addEventListener('click', () => { goal = +b.textContent; show(); })); show();
</script>
```

## Equation editor
Type it like you'd say it. See it like it's printed.
> Build the maths box for a homework app used on old laptops.
- You type "a/b" and "x^2", and it's set properly as you go.
- Anything that's missing is an empty box, so you can see where.
- Four buttons put in the ones that aren't on the keyboard.
- It's the browser's own maths, so a screen reader can read it out.
Avoid: a palette of 200 symbols, a picture of an equation, making people learn a language.
Done: the quadratic formula, in one go, on a bus.
Also: formula, maths input, MathML, LaTeX
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-maths { --w: 31rem; } .u-maths .sum { display: grid; place-items: center; min-height: 176px; margin: 12px 0; padding: 14px 6px; overflow-x: auto; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; } .u-maths math { font-size: 2.5rem; } .u-maths .hole { border: 2px dashed #b0300c; } .u-maths .u-field { width: 100%; } .u-maths .u-input { font-size: 1.25rem; font-weight: 600; letter-spacing: .01em; } .u-maths .keys { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-top: 10px; } .u-maths .keys .u-btn { --pad: 2px; }
@media (max-width: 30rem) { .u-maths math { font-size: 1.75rem; } .u-maths .keys .u-btn { font-size: .9375rem; } }
</style>
<section class="u-box u-maths"><h3 role="status"></h3><div class="sum"></div><label class="u-field"><span class="u-label">Type it here</span><input class="u-input" value="x = (-b ± sqrt(b^2 - 4ac)) / 2a" autocomplete="off" autocapitalize="none" spellcheck="false"></label><div class="keys"><button type="button" class="u-btn" data-put=" / ">Over</button><button type="button" class="u-btn" data-put="^2">Square</button><button type="button" class="u-btn" data-put="sqrt(">Root</button><button type="button" class="u-btn" data-put=" ± ">±</button><button type="button" class="u-btn main">Next</button></div></section>
<script>
const root = document.querySelector('.u-maths'), field = root.querySelector('input'), more = ['a^2 + b^2 = c^2', 'A = pi r^2', 'v = d / t', 't = 2 pi sqrt(l / g)', 'x = (-b ± sqrt(b^2 - 4ac)) / 2a']; let next = 0;
const set = text => { const t = text.match(/sqrt|pi|\d+(?:\.\d+)?|[a-z]|[-+±*/^=()]/gi) ?? []; let i = 0, holes = 0; const row = n => `<mrow>${n.in ?? n.m}</mrow>`, hole = () => { holes++; return { m: '<mrow class="hole"><mspace width=".6em" height=".7em"/></mrow>' }; };
  const atom = () => { const c = t[i]; if (c === undefined || /^[+±*/^=)]$/.test(c)) return hole(); i++; if (c === '(') { const e = sum(); if (t[i] === ')') i++; else holes++; return { m: `<mrow><mo>(</mo>${e}<mo>)</mo></mrow>`, in: e }; } if (c === '-') return { m: `<mrow><mo form="prefix">−</mo>${power().m}</mrow>` }; if (/^sqrt$/i.test(c)) return { m: `<msqrt>${row(atom())}</msqrt>` }; if (/^pi$/i.test(c)) return { m: '<mi>π</mi>' }; return { m: /\d/.test(c) ? `<mn>${c}</mn>` : `<mi>${c}</mi>` }; };
  const power = () => { const a = atom(); if (t[i] !== '^') return a; i++; return { m: `<msup><mrow>${a.m}</mrow>${row(atom())}</msup>` }; }, product = () => { let a = power(); while (/^(sqrt|pi|[a-z\d(].*)$/i.test(t[i] ?? '')) a = { m: a.m + power().m }; return a; }, term = () => { let a = product(); while (t[i] === '/' || t[i] === '*') { const over = t[i++] === '/', b = product(); a = { m: over ? `<mfrac>${row(a)}${row(b)}</mfrac>` : `${a.m}<mo>×</mo>${b.m}` }; } return a; }, sum = () => { let m = term().m; while (/^[-+±=]$/.test(t[i] ?? '')) m += `<mo>${t[i++].replace('-', '−')}</mo>${term().m}`; return m; };
  let out = sum(); while (i < t.length) { i++; holes++; out += i < t.length ? sum() : ''; } root.querySelector('.sum').innerHTML = `<math display="block">${out}</math>`; root.querySelector('h3').textContent = !t.length ? 'Start with a letter' : holes ? 'There’s something missing' : 'That reads properly'; };
field.addEventListener('input', () => set(field.value)); root.querySelector('.keys').addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.dataset.put) { field.setRangeText(b.dataset.put, field.selectionStart, field.selectionEnd, 'end'); field.focus(); } else field.value = more[next++ % more.length]; set(field.value); }); set(field.value);
</script>
```

## Reading age
A letter from the council, and how old you'd have to be to follow it.
> Build the check a clinic runs on its letters before they go out.
- The age is the biggest thing on the page, and it drops as you write more plainly.
- Hard words come with an easy one. Press it and it's swapped in the letter.
- A sentence that goes on too long is counted, and pressing it takes you there.
- It's a real text box. Type what you like and it keeps up.
Avoid: a score out of 100 nobody can picture, red wavy lines, grammar lessons.
Done: the letter gets read once, by the person it's for.
Also: readability, plain English, Flesch-Kincaid, reading level, easy read, content design
Stage: half 760
```html
<style>
/*kit*/
/*btn*/
/*field*/
/*sr*/
.u-plain { --w: 33rem; } .u-plain .age { display: grid; grid-template-columns: auto 1fr; gap: 18px; align-items: center; margin-bottom: 12px; } .u-plain .age > b { min-width: 1.2em; font-size: 6rem; line-height: .8; font-weight: 850; letter-spacing: -.03em; font-variant-numeric: tabular-nums; } .u-plain .rule { height: 40px; margin: 4px 0 16px; overflow: visible; } .u-plain .rule text { font: 600 .9375rem var(--u-font); fill: var(--u-ink); text-anchor: middle; } .u-plain textarea { display: block; min-height: 208px; padding: 12px 14px; line-height: 1.5; resize: vertical; } .u-plain ul { display: flex; flex-wrap: wrap; gap: 8px; min-height: 100px; align-content: start; margin-top: 12px; } .u-plain ul button { display: flex; gap: 8px; align-items: center; min-height: 40px; padding: 4px 12px; font: inherit; color: #17191c; text-align: left; background: #fff; border: 2px solid #17191c; border-radius: 8px; cursor: pointer; } .u-plain ul button:hover { background: #f8d778; } .u-plain ul button.long { background: #f8b62b; font-weight: 600; } .u-plain ul s { text-decoration-thickness: 2px; text-decoration-color: #b0300c; }
</style>
<section class="u-box u-plain"><div class="age"><b></b><h3 role="status"></h3></div><svg class="rule" aria-hidden="true"></svg><label class="u-sr" for="u-plain-text">The letter</label><textarea class="u-input" id="u-plain-text" spellcheck="false"></textarea><ul></ul></section>
<script>
const root = document.querySelector('.u-plain'), big = root.querySelector('.age b'), head = root.querySelector('h3'), rule = root.querySelector('.rule'), box = root.querySelector('textarea'), list = root.querySelector('ul');
const easy = [['We are writing to inform you that, in the event that', 'If'], ['in the event that', 'if'], ['are required to', 'must'], ['prior to the commencement of the works', 'before you start'], ['prior to', 'before'], ['wish to', 'want to'], ['commence', 'start'], ['alterations', 'changes'], ['obtain', 'get'], ['authorisation', 'permission'], ['failure to do so may result in the council utilising its powers to request that the', 'if you don’t, we can ask you to take the'], ['utilise', 'use'], ['utilising', 'using'], ['be removed at your own expense', 'down, and you’d have to pay'], ['retain', 'keep'], ['regarding', 'about'], ['purchase', 'buy'], ['assistance', 'help'], ['additional', 'more'], ['approximately', 'about'], ['endeavour', 'try'], ['terminate', 'end'], ['sufficient', 'enough'], ['require', 'need'], ['property', 'home'], ['for your records', 'somewhere safe']];
box.value = 'We are writing to inform you that, in the event that you wish to commence any alterations to your property, you are required to obtain written authorisation prior to the commencement of the works, and failure to do so may result in the council utilising its powers to request that the alterations be removed at your own expense. Please retain this letter for your records.';
const beats = w => { const s = w.toLowerCase().replace(/[^a-z]/g, '').replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, m => m === 'ed' ? '' : m[0]).replace(/^y/, ''); return Math.max(1, (s.match(/[aeiouy]{1,2}/g) ?? []).length); }, sentences = t => [...t.matchAll(/[^.!?\n]+[.!?]*/g)].filter(m => /[a-z]/i.test(m[0])), words = t => t.match(/[\w’']+/g) ?? [];
const measure = t => { const s = sentences(t), w = words(t); if (w.length < 5) return 0; return Math.max(5, Math.min(22, Math.round(.39 * w.length / s.length + 11.8 * w.reduce((n, x) => n + beats(x), 0) / w.length - 15.59 + 5))); };
const show = () => { const t = box.value, age = measure(t), w = rule.clientWidth || 500, x = a => 10 + (Math.max(6, Math.min(20, a)) - 6) / 14 * (w - 20); big.textContent = age ? age > 21 ? '22' : age : '–'; head.textContent = !age ? 'Write a bit more and it’ll have a go' : age > 17 ? 'You’d want a degree to get through this' : age > 13 ? 'Hard going for most people' : age > 11 ? 'Getting there. Aim for eleven or under' : 'Nearly everybody can read this';
  rule.setAttribute('viewBox', `0 0 ${w} 40`); rule.innerHTML = `<path d="M${x(6)} 8H${x(20)}" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M${x(7)} 8H${x(11)}" stroke="#16794a" stroke-width="14"/>${[7, 9, 11, 14, 17, 20].map(a => `<text x="${x(a)}" y="36">${a}</text>`).join('')}${age ? `<rect x="${x(age) - 7}" y="-4" width="14" height="24" rx="4" fill="#f2542d" stroke="#17191c" stroke-width="3"/>` : ''}`;
  const low = t.toLowerCase(), taken = [], found = easy.filter(([hard]) => { const i = low.search(new RegExp(`\\b${hard.toLowerCase()}\\b`)); if (i < 0 || taken.some(([a, b]) => i < b && i + hard.length > a)) return false; taken.push([i, i + hard.length]); return true; }), long = sentences(t).filter(m => words(m[0]).length > 25); list.innerHTML = [...long.map(m => `<li><button type="button" class="long" data-at="${m.index}" data-to="${m.index + m[0].length}">${words(m[0]).length} words in one sentence. Break it up</button></li>`), ...found.map(([hard, soft]) => `<li><button type="button" data-hard="${hard}" aria-label="Change ${hard} to ${soft}"><s>${hard.length > 24 ? `${hard.slice(0, 20).trim()}…` : hard}</s><b>${soft}</b></button></li>`)].slice(0, 8).join('') || '<li>Nothing left to change. Read it out loud to be sure.</li>'; };
box.addEventListener('input', show); list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.dataset.at) { const from = +b.dataset.at + box.value.slice(b.dataset.at).search(/\S/); box.focus({ preventScroll: true }); box.setSelectionRange(from, +b.dataset.to); return; } const { hard } = b.dataset, [, soft] = easy.find(e => e[0] === hard), i = [...list.querySelectorAll('button')].indexOf(b); box.value = box.value.replace(new RegExp(`\\b${hard}\\b`, 'gi'), (m, at, all) => /(^|[.!?]\s+)$/.test(all.slice(0, at)) ? soft[0].toUpperCase() + soft.slice(1) : soft); show(); const left = [...list.querySelectorAll('button')]; (left[Math.min(i, left.length - 1)] ?? box).focus({ preventScroll: true }); });
new ResizeObserver(() => requestAnimationFrame(show)).observe(rule); show();
</script>
```
