---
title: Feedback
order: 9
group: The basics
intro: Telling people what happened, what's happening and what to do next. Plain words first, then a shape, then colour, and never a colour on its own.
ink: vermilion
cover: error-page 760
---

## Alert
A message that sits right where it matters.
> Build the four messages a tax form can show inside the page.
- Each kind has its own shape and its own first word, so nobody relies on colour.
- The problem comes first, then what to do about it.
- It pushes the content down and never covers it.
- Only a new problem is read out at once. The others wait their turn.
Avoid: a pale box with a stripe down one side, a row of exclamation marks, saying "Oops".
Done: printed in black and white you can still tell the four apart.
Also: callout, notice, message bar, admonition
Stage: half 420
```html
<style>
.u-alert { display: grid; grid-template-columns: 44px 1fr; width: min(29rem, 100%); font: 1rem/1.45 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--c); border-radius: var(--u-r-control); overflow: hidden; }
.u-alert svg { box-sizing: border-box; width: 44px; height: 100%; padding: 10px; background: var(--c); fill: none; stroke: #fff; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.u-alert p { margin: 0; padding: 10px 14px; }
.u-alert a { color: inherit; font-weight: 600; text-underline-offset: 3px; }
</style>
<div class="u-alert" style="--c: var(--u-danger)" role="alert"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7zM9 9l6 6M15 9l-6 6"/></svg><p><b>Problem:</b> the total on page 2 is less than the tax paid. <a href="#page2">Check page 2</a></p></div>
<div class="u-alert" style="--c: var(--u-warn)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 21.5 20h-19zM12 10v5M12 17.5h.01"/></svg><p><b>Careful:</b> you have until 31 January. After that it costs £100.</p></div>
<div class="u-alert" style="--c: var(--u-good)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5"/></svg><p><b>Done:</b> we have your bank details. Nothing more to do here.</p></div>
<div class="u-alert" style="--c: var(--u-ink)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5h.01"/></svg><p><b>Good to know:</b> you can stop now and come back. It saves as you go.</p></div>
```

## Banner
One thing everyone on the page should know.
> Build the banner for a ferry company on a day with no sailings.
- It runs the full width above everything, in one strong colour.
- It says what happened, when it changes, and gives one thing to do.
- Closing it keeps it closed until the news changes.
- On a phone the button goes below the words.
Avoid: moving text, two banners at once, using it for a sale.
Done: someone packing the car sees it before anything else on the page.
Also: system message, notice
Stage: wide 260
```html
<style>
/*btn*/
.u-banner { display: flex; align-items: center; gap: 12px 24px; box-sizing: border-box; width: 100%; padding: 22px 24px; font: 1.0625rem/1.4 var(--u-font); color: #17191c; background: var(--u-mark); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-banner div { flex: 1; }
.u-banner b { display: block; font-size: clamp(1.375rem, 3vw, 1.875rem); line-height: 1.15; font-weight: 800; letter-spacing: -.035em; text-wrap: balance; }
.u-banner .shut { width: 44px; --pad: 0; }
@media (max-width: 560px) { .u-banner { flex-wrap: wrap; padding: 18px; } .u-banner div { flex: 1 0 100%; } .u-banner .go { flex: 1; } }
</style>
<section class="u-banner" aria-label="Service news"><div><b>No sailings to Brodick today</b>The wind should drop overnight. We’ll decide about the 7:00 boat at 5:30.</div><a class="u-btn go" href="/change">Change my ticket</a><button type="button" class="u-btn shut" aria-label="Close this news"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></section>
<script>
const banner = document.querySelector('.u-banner'), news = '2026-12-23'; // change this when the news changes
try { if (sessionStorage.getItem('news-closed') === news) banner.remove(); } catch {}
banner.querySelector('.shut').addEventListener('click', () => { try { sessionStorage.setItem('news-closed', news); } catch {} banner.remove(); });
</script>
```

## Announcement bar
A single line at the very top.
> Build the strip above a bookshop's header that says it's open late on Thursday.
- One line, one message, one link.
- It's plain text on a solid colour, tall enough to tap.
- It scrolls away with the page.
- It has an end date and disappears by itself after that.
Avoid: three messages taking turns, a countdown, sticking to the screen.
Done: nobody has to close it to read the page.
Also: notice bar, top banner, promo bar
Stage: wide 220
```html
<style>
.u-announcement { width: 100%; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-announcement p { margin: 0; padding: 11px 20px; text-align: center; color: #fff; background: #17191c; }
.u-announcement a { font-weight: 700; color: var(--u-mark); text-underline-offset: 4px; }
.u-announcement header { display: flex; justify-content: space-between; align-items: baseline; padding: 20px; font-weight: 600; }
.u-announcement header b { font-size: 1.25rem; letter-spacing: -.03em; }
</style>
<div class="u-announcement"><p data-until="2027-01-07">Open until 21:00 on Thursday, with mulled apple. <a href="/thursday">Who’s reading</a></p><header><b>Second Shelf Books</b><span>Basket</span></header></div>
<script>
const line = document.querySelector('.u-announcement p');
if (new Date(line.dataset.until) < new Date()) line.remove();
</script>
```

## Toast stack
Several small messages that queue politely.
> Build the messages for a file sharing app where several things finish at once.
- New ones arrive at the bottom, and no more than three show.
- They leave after six seconds, but not while the pointer or focus is on them.
- Anything that went wrong stays until it's closed.
- Each can be swiped or closed.
Avoid: toasts for things people can already see, covering the send button, a progress line racing along the edge.
Done: five at once never cover more than a corner of the screen.
Also: sonner, toaster, notification stack
Stage: half 380
```html
<style>
/*btn*/
.u-toasts { position: fixed; right: 16px; bottom: 16px; display: grid; gap: 8px; width: min(20rem, calc(100vw - 32px)); margin: 0; padding: 0; list-style: none; font: 1rem/1.35 var(--u-font); }
.u-toasts li { display: grid; grid-template-columns: 1fr auto; align-items: center; min-height: 56px; box-sizing: border-box; padding: 6px 6px 6px 18px; color: #fff; background: #17191c; border-radius: var(--u-r-panel); animation: u-up .22s ease-out; touch-action: pan-y; }
.u-toasts li.bad { color: #17191c; background: #fff; border: 2px solid var(--u-danger); }
.u-toasts button { display: grid; place-items: center; width: 40px; height: 40px; padding: 0; color: inherit; background: none; border: 0; border-radius: var(--u-r-control); cursor: pointer; outline-color: currentColor; }
.u-toasts svg { width: 20px; height: 20px; stroke: currentColor; stroke-width: 2; }
@keyframes u-up { from { translate: 0 20px; opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .u-toasts li { animation: none; } }
</style>
<div style="align-self: start; justify-self: start"><button type="button" class="u-btn" id="more">Send another file</button></div>
<ol class="u-toasts" role="log" aria-label="Messages"></ol>
<script>
const list = document.querySelector('.u-toasts'), next = ['Floor-plan.pdf is with Mei', 'Photos.zip is with Mei', '!Budget.xlsx is too big to send', 'Contract.pdf is with Joss'];
const say = text => {
  const row = document.createElement('li'), bad = text[0] === '!';
  let timer;
  const go = () => row.remove(), wait = () => { clearTimeout(timer); if (!bad) timer = setTimeout(go, 6000); };
  row.className = bad ? 'bad' : ''; row.innerHTML = '<span></span><button type="button" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
  row.firstChild.textContent = text.replace('!', ''); row.lastChild.addEventListener('click', go);
  for (const type of ['pointerenter', 'focusin']) row.addEventListener(type, () => clearTimeout(timer));
  for (const type of ['pointerleave', 'focusout']) row.addEventListener(type, wait);
  row.addEventListener('pointerdown', down => row.addEventListener('pointerup', up => { if (up.clientX - down.clientX > 60) go(); }, { once: true }));
  list.append(row); if (list.children.length > 3) (list.querySelector('li:not(.bad)') ?? list.firstChild).remove();
  wait();
};
let i = 1;
document.getElementById('more').addEventListener('click', () => say(next[i++ % next.length]));
say(next[2]); say(next[0]);
</script>
```

## Notification centre
What happened while you were away, sorted by whether you need to act.
> Build the list behind the bell in a housing co-op's app.
- Things that need an answer come first and can be answered here.
- Unread ones have a filled square. Reading one clears it.
- They're grouped by day in words.
- "Mark all as read" can be undone.
Avoid: a red dot that never goes away, "Someone liked something", one line per event when five are the same.
Done: you can clear the whole list in ten seconds and know nothing was missed.
Also: notification center, inbox, notifications menu
Stage: half 460
```html
<style>
/*btn*/
.u-notifications { box-sizing: border-box; width: min(24rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-notifications header { display: flex; justify-content: space-between; align-items: center; padding: 6px 8px 6px 18px; border-bottom: 1px solid var(--u-ink); }
.u-notifications h3 { margin: 0; font-size: 1.25rem; letter-spacing: -.02em; }
.u-notifications header button { min-height: 44px; padding: 0 10px; font: 600 1rem/1 var(--u-font); color: var(--u-accent); text-decoration: underline; text-underline-offset: 4px; background: none; border: 0; cursor: pointer; }
.u-notifications h4 { margin: 0; padding: 12px 18px 4px; font-size: 1rem; font-weight: 400; color: var(--u-muted); }
.u-notifications ul { margin: 0; padding: 0; list-style: none; }
.u-notifications li { position: relative; padding: 9px 18px 11px 42px; }
.u-notifications li::before { content: ""; position: absolute; left: 18px; top: 15px; width: 10px; height: 10px; box-sizing: border-box; border: 1.5px solid var(--u-edge); border-radius: 2px; }
.u-notifications li.new::before { background: var(--u-accent); border-color: var(--u-accent); }
.u-notifications li.new b { font-weight: 750; }
.u-notifications li b { font-weight: 500; }
.u-notifications li div { display: flex; gap: 8px; margin-top: 8px; }
</style>
<section class="u-notifications" aria-label="Notifications"><header><h3></h3><button type="button"></button></header>
  <h4>Needs an answer</h4><ul><li class="new"><b>Can the plumber come on Tuesday at 9?</b><div><button type="button" class="u-btn main">Yes</button><button type="button" class="u-btn">Another day</button></div></li></ul>
  <h4>Today</h4><ul><li class="new"><b>Mrs Oyelaran took in a parcel for you</b></li><li class="new"><b>Bins go out tonight, not tomorrow</b></li></ul>
  <h4>Monday</h4><ul><li><b>Minutes from the meeting are up</b></li></ul>
</section>
<script>
const root = document.querySelector('.u-notifications'), title = root.querySelector('h3'), all = root.querySelector('header button');
let before;
const count = () => { const n = root.querySelectorAll('li.new').length; title.textContent = n ? `${n} new` : 'Nothing new'; all.textContent = before ? 'Undo' : 'Mark all as read'; all.style.visibility = n || before ? '' : 'hidden'; };
all.addEventListener('click', () => {
  if (before) { for (const row of before) row.classList.add('new'); before = null; }
  else { before = [...root.querySelectorAll('li.new:not(:has(.u-btn))')]; for (const row of before) row.classList.remove('new'); }
  count();
});
root.addEventListener('click', event => { const row = event.target.closest('li'); if (!row) return; before = null; if (event.target.matches('.u-btn')) row.querySelector('div').textContent = event.target.textContent === 'Yes' ? 'You said yes' : 'We’ll ask for other days'; if (!row.querySelector('.u-btn')) row.classList.remove('new'); count(); });
count();
</script>
```

## Progress bar
How far along, in things people count.
> Build the progress of copying 1,080 photos to a new phone.
- The words say how many are done and roughly how long is left.
- It never goes backwards, and it doesn't sit at 99%.
- It can be paused and stopped, and says what stopping leaves behind.
- Screen readers hear it every so often, not on each photo.
Avoid: moving stripes, a percentage to two decimals, a bar for something that takes a second.
Done: after ten seconds the time left is close to right.
Also: linear progress, loading bar
```html
<style>
/*btn*/
.u-prog { width: min(20rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-prog h3 { margin: 0 0 10px; font-size: 1.25rem; letter-spacing: -.02em; }
.u-prog progress { appearance: none; display: block; width: 100%; height: 22px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: 5px; overflow: hidden; }
.u-prog progress::-webkit-progress-bar { background: var(--u-ground); }
.u-prog progress::-webkit-progress-value { background: var(--u-accent); border-right: 1px solid var(--u-ink); transition: width .3s linear; }
.u-prog progress::-moz-progress-bar { background: var(--u-accent); }
.u-prog p { margin: 10px 0 14px; min-height: 2.8em; }
.u-prog div { display: flex; gap: 8px; }
</style>
<div class="u-prog"><h3>Copying your photos</h3><progress max="1080" value="214" aria-label="Photos copied"></progress><p></p><span class="u-sr" role="status" style="position: absolute; clip-path: inset(50%)"></span><div><button type="button" class="u-btn">Pause</button><button type="button" class="u-btn">Stop here</button></div></div>
<script>
const root = document.querySelector('.u-prog'), bar = root.querySelector('progress'), text = root.querySelector('p'), quiet = root.querySelector('[role=status]'), [pause, stop] = root.querySelectorAll('button');
let done = 214, running = true, told = 0;
const show = () => {
  const left = Math.ceil((1080 - done) / 6 / 60);
  bar.value = done;
  text.textContent = done >= 1080 ? 'All 1,080 are on your new phone' : `${done.toLocaleString('en-GB')} of 1,080. ${running ? `About ${left} ${left === 1 ? 'minute' : 'minutes'} left` : 'Paused'}`;
  if (Date.now() - told > 20000) { quiet.textContent = text.textContent; told = Date.now(); }
};
const timer = setInterval(() => { if (running) { done = Math.min(1080, done + 6); show(); if (done === 1080) end(); } }, 1000);
const end = () => { clearInterval(timer); running = false; pause.remove(); stop.remove(); };
pause.addEventListener('click', () => { running = !running; pause.textContent = running ? 'Pause' : 'Carry on'; show(); });
stop.addEventListener('click', () => { end(); text.textContent = `Stopped. ${done.toLocaleString('en-GB')} photos are on your new phone, and all of them are still on the old one.`; });
show();
</script>
```

## Progress ring
A small, round version for when there's no room for a bar.
> Build the ring that shows how much of a day's water someone has drunk.
- The amount is written in the middle, in glasses.
- It's thick enough to see at arm's length.
- Going over the goal still looks right.
- Adding one moves it by a clear step.
Avoid: gradients round the ring, a number that spins up from zero, three rings inside each other.
Done: it can be read without knowing what the colours mean.
Also: circular progress, progress circle
Stage: 300
```html
<style>
/*btn*/
.u-ring { display: flex; align-items: center; gap: 24px; font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-ring > div { position: relative; width: 148px; height: 148px; }
.u-ring svg { width: 100%; height: 100%; fill: none; rotate: -90deg; }
.u-ring circle { stroke: var(--u-ink); stroke-width: 20; }
.u-ring circle + circle { stroke: var(--u-ground); stroke-width: 18; }
.u-ring circle + circle + circle { stroke: var(--u-accent); stroke-dasharray: calc(var(--at) * 100) 100; transition: stroke-dasharray .35s ease-out; }
.u-ring b { position: absolute; inset: 0; display: grid; place-content: center; font-size: 2.75rem; line-height: 1; font-weight: 800; letter-spacing: -.05em; text-align: center; }
.u-ring p { margin: 0 0 10px; max-width: 8rem; }
@media (prefers-reduced-motion: reduce) { .u-ring circle { transition: none; } }
</style>
<div class="u-ring"><div role="img"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="38" pathLength="100"/></svg><b></b></div><span><p role="status"></p><button type="button" class="u-btn">Add a glass</button></span></div>
<script>
const root = document.querySelector('.u-ring'), dial = root.querySelector('div'), goal = 8;
let glasses = 5;
const show = () => {
  dial.style.setProperty('--at', Math.min(1, glasses / goal)); dial.ariaLabel = `${glasses} of ${goal} glasses`; dial.querySelector('b').textContent = glasses;
  root.querySelector('p').textContent = glasses < goal ? `glasses, ${goal - glasses} to go` : glasses === goal ? 'glasses. That’s the day done' : `glasses, ${glasses - goal} over`;
};
root.querySelector('button').addEventListener('click', () => { glasses++; show(); });
show();
</script>
```

## Page loading bar
Shows that the click was heard.
> Build the thin bar across the top while the next page loads.
- It appears only if the page takes more than a fifth of a second.
- It moves quickly at first, then slows down, and finishes when the page is ready.
- The old page stays readable until the new one is there.
- The new page's title is read out when it arrives.
Avoid: a full-screen loader with a logo, a bar on fast pages, glowing ends.
Done: on a fast connection nobody ever sees it.
Also: nprogress, top loader, route progress
Stage: half 320
```html
<style>
/*btn*/
.u-page-load { position: relative; box-sizing: border-box; width: min(27rem, 100%); height: 240px; padding: 22px; overflow: hidden; font: 1rem/1.5 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-page-load i { position: absolute; left: 0; top: 0; width: 100%; height: 7px; background: var(--u-accent); transform-origin: 0; scale: 0 1; }
.u-page-load nav { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.u-page-load nav .u-btn { --pad: 13px; }
.u-page-load h3 { margin: 0 0 4px; font-size: 1.75rem; line-height: 1.1; letter-spacing: -.035em; outline-color: transparent; }
.u-page-load p { margin: 0; }
.u-page-load main { transition: opacity .2s; }
.u-page-load.busy main { opacity: .45; }
</style>
<div class="u-page-load"><i></i><nav aria-label="Pages"><button type="button" class="u-btn">Walks</button><button type="button" class="u-btn">Weather</button><button type="button" class="u-btn">Huts</button></nav><main><h3 tabindex="-1">Walks</h3><p>Fourteen routes, sorted by how wet your feet will get.</p></main></div>
<script>
const root = document.querySelector('.u-page-load'), bar = root.querySelector('i'), main = root.querySelector('main');
const pages = { Walks: 'Fourteen routes, sorted by how wet your feet will get.', Weather: 'Snow above 600 metres tonight. Clear by ten tomorrow.', Huts: 'Three have a fire going. Bring your own matches.' };
const load = name => new Promise(done => setTimeout(done, 1600, `<h3 tabindex="-1">${name}</h3><p>${pages[name]}</p>`)); // stands in for fetch()
root.querySelector('nav').addEventListener('click', async event => {
  const name = event.target.textContent;
  if (!pages[name] || root.matches('.busy')) return;
  let run;
  const late = setTimeout(() => { root.classList.add('busy'); run = bar.animate({ scale: ['0 1', '.6 1', '.85 1', '.95 1'] }, { duration: 8000, easing: 'ease-out', fill: 'forwards' }); }, 200);
  const html = await load(name);
  clearTimeout(late); root.classList.remove('busy');
  if (run) { const now = getComputedStyle(bar).scale; run.cancel(); bar.animate({ scale: [now, '1 1', '1 1'], opacity: [1, 1, 0] }, { duration: 350 }); }
  main.innerHTML = html; main.querySelector('h3').focus();
});
</script>
```

## Spinner
For waits too short to measure.
> Build the waiting mark for a train search that takes one to four seconds.
- It says what it's doing: "Looking for trains".
- It waits half a second before showing, so quick answers don't flash.
- After five seconds the words change to say it's slow today.
- With reduced motion it blinks slowly instead of turning.
Avoid: three bouncing dots, a gradient ring, a spinner where the shape of the answer could be shown.
Done: people know it hasn't frozen, and what it's waiting for.
Also: loader, loading indicator, activity indicator
```html
<style>
/*btn*/
.u-spinner { display: grid; justify-items: center; gap: 16px; font: 600 1.0625rem/1.3 var(--u-font); color: var(--u-ink); }
.u-spinner svg { width: 72px; height: 72px; animation: u-turn 1s steps(12) infinite; }
.u-spinner path { stroke: var(--u-ink); stroke-width: 7; }
.u-spinner path:first-child { stroke: var(--u-accent); stroke-width: 13; }
.u-spinner p { margin: 0; }
@keyframes u-turn { to { rotate: 360deg; } }
@keyframes u-blink { 50% { opacity: .35; } }
@media (prefers-reduced-motion: reduce) { .u-spinner svg { animation: u-blink 2.4s ease-in-out infinite; } }
</style>
<div class="u-spinner" role="status"><svg viewBox="0 0 100 100" aria-hidden="true"></svg><p></p></div>
<script>
const wait = document.querySelector('.u-spinner'), text = wait.querySelector('p');
wait.querySelector('svg').innerHTML = Array.from({ length: 12 }, (_, i) => `<path d="M50 6v${i ? 15 : 25}" transform="rotate(${i * 30} 50 50)"/>`).join('');
text.textContent = 'Looking for trains';
const slow = setTimeout(() => { text.textContent = 'Still looking. It’s slow today'; }, 5000);
// Call clearTimeout(slow) and wait.remove() when the answer arrives. Add it 500ms after asking.
</script>
```

## Skeleton
The outline of what's coming, in the right size.
> Build the loading state for three posts on a village noticeboard.
- The grey shapes match the real rows, so nothing jumps when they arrive.
- They're still. One slow pulse at most.
- It shows only what is always there: no fake pictures.
- Screen readers hear "Loading the noticeboard" once.
Avoid: a shine sweeping across, more rows than will arrive, skeletons for buttons that already work.
Done: when the posts arrive, nothing below them moves by a pixel.
Also: placeholder, shimmer
Stage: 360
```html
<style>
/*btn*/
.u-skeleton { width: 18.5rem; max-width: 100%; margin: 0; padding: 0; list-style: none; font: 1rem/24px var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-skeleton li { display: grid; grid-template-columns: 44px 1fr; gap: 0 14px; padding: 13px 16px; }
.u-skeleton li + li { border-top: 1px solid var(--u-line); }
.u-skeleton img, .u-skeleton i:first-child { grid-row: span 2; width: 44px; height: 44px; border-radius: var(--u-r-control); }
.u-skeleton b { font-weight: 650; }
.u-skeleton i { background: var(--u-line); border-radius: 3px; }
.u-skeleton i:nth-child(2) { width: 85%; height: 14px; margin: 5px 0; } .u-skeleton i:nth-child(3) { width: 50%; height: 14px; margin: 5px 0; }
.u-skeleton[aria-busy="true"] { animation: u-pulse 2.4s ease-in-out infinite; }
@keyframes u-pulse { 50% { background: color-mix(in srgb, var(--u-ground), var(--u-panel)); } }
@media (prefers-reduced-motion: reduce) { .u-skeleton { animation: none !important; } }
</style>
<ul class="u-skeleton" aria-label="Noticeboard"></ul><button type="button" class="u-btn">Load it</button>
<script>
/*face-js*/
const board = document.querySelector('.u-skeleton'), button = document.querySelector('.u-btn');
const posts = [[2, 'Free apples by the gate', 'Bryn, an hour ago'], [7, 'Has anyone seen a grey cat?', 'Nadia, yesterday'], [11, 'Choir needs two basses', 'Tomos, on Sunday']];
const wait = () => { board.ariaBusy = true; board.innerHTML = '<li><i></i><i></i><i></i></li>'.repeat(3); button.textContent = 'Load it'; };
const show = () => { board.ariaBusy = false; board.innerHTML = posts.map(([n, text, who]) => `<li><img alt="" src="${face(n)}"><b>${text}</b><span>${who}</span></li>`).join(''); button.textContent = 'Start again'; };
button.addEventListener('click', () => board.ariaBusy === 'true' ? show() : wait());
wait();
</script>
```

## Meter
How full, how strong, how much is left.
> Build the storage meter for a shared photo account with 50 GB.
- It's marked in parts, so you can see what takes the space.
- The parts are told apart by pattern and label as well as shade.
- When it's nearly full it says what will happen, not only that it's red.
- The numbers use the same units throughout.
Avoid: a ring for a single number, "82% used" with no size, an upgrade button and no way to free up space.
Done: someone can tell which things to delete first.
Also: usage bar, battery, quota
Stage: half 300
```html
<style>
/*btn*/
.u-full { width: min(28rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-full h3 { margin: 0 0 12px; font-size: 1.625rem; line-height: 1.1; letter-spacing: -.035em; }
.u-full > div { display: flex; height: 44px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); overflow: hidden; }
.u-full > div i { width: calc(var(--n) * 2%); border-right: 1px solid var(--u-ink); }
.u-full .a { background: var(--u-accent); } .u-full .b { background: var(--u-mark); } .u-full .c { background: var(--u-ground) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Cpath d='M-2 10 10-2M-2 2 2-2M6 10l4-4' stroke='%2317191c' stroke-width='1.5'/%3E%3C/svg%3E"); }
.u-full ul { display: flex; flex-wrap: wrap; gap: 4px 22px; margin: 12px 0 16px; padding: 0; list-style: none; }
.u-full li { display: flex; align-items: center; gap: 8px; }
.u-full li i { width: 16px; height: 16px; border: 1px solid var(--u-ink); border-radius: 3px; }
</style>
<div class="u-full"><h3>9 GB left of 50</h3><div role="meter" aria-label="Storage used" aria-valuemin="0" aria-valuemax="50" aria-valuenow="41" aria-valuetext="41 of 50 gigabytes used"><i class="a" style="--n: 24"></i><i class="b" style="--n: 13"></i><i class="c" style="--n: 4"></i></div><ul><li><i class="a"></i>Videos, 24 GB</li><li><i class="b"></i>Photos, 13 GB</li><li><i class="c"></i>Bin, 4 GB</li></ul><button type="button" class="u-btn">Empty the bin</button></div>
<script>
const root = document.querySelector('.u-full');
root.querySelector('button').addEventListener('click', event => { for (const el of root.querySelectorAll('.c')) (el.closest('li') ?? el).remove(); root.querySelector('h3').textContent = '13 GB left of 50'; const bar = root.querySelector('[role=meter]'); bar.ariaValueNow = 37; bar.ariaValueText = '37 of 50 gigabytes used'; event.target.remove(); });
</script>
```

## Error page
You're lost, and here are three ways out.
> Build the page a library shows when an address doesn't exist.
- The headline says what happened in the library's own voice.
- It guesses what was meant from the address, and offers a search with it filled in.
- The normal header and footer are still there.
- It sends a real 404 code.
Avoid: a broken robot, "Oops! Something went wrong", a single button to the front page.
Done: someone with a misspelt link gets to the right book without going back.
Also: 404, not found, page not found, 500
Stage: wide 420
```html
<style>
/*btn*/
/*field*/
.u-error-page { display: grid; grid-template-columns: auto 1fr; gap: 20px 48px; align-items: center; width: min(56rem, 100%); font: 1.0625rem/1.45 var(--u-font); color: var(--u-ink); }
.u-error-page > svg { width: 250px; height: 300px; }
.u-error-page h2 { margin: 0 0 10px; font-size: clamp(2.25rem, 6vw, 3.5rem); line-height: .98; font-weight: 850; letter-spacing: -.055em; text-wrap: balance; }
.u-error-page p { margin: 0 0 18px; }
.u-error-page form { display: flex; gap: 8px; width: min(26rem, 100%); }
.u-error-page a { color: inherit; font-weight: 650; text-underline-offset: 4px; }
.u-error-page p:last-child { margin: 16px 0 0; }
@media (max-width: 680px) { .u-error-page { grid-template-columns: 1fr; } .u-error-page > svg { width: 130px; height: 156px; } }
</style>
<section class="u-error-page">
  <svg viewBox="0 0 250 300" aria-hidden="true"><path d="M8 292h234" stroke="currentColor" stroke-width="4"/><g stroke="#17191c" stroke-width="2"><path fill="#f2542d" d="M14 60h36v230H14z"/><path fill="#fff" d="M50 34h28v256H50z"/><path fill="#17191c" d="M78 82h42v208H78z"/><path fill="none" stroke="currentColor" stroke-dasharray="7 7" d="M122 50h40v238h-40z"/><path fill="#ffd6c9" d="m166 288 44-219 33 7-44 219z" transform="translate(-4 -4)"/></g><path d="M20 90h24M20 100h24M56 64h16M85 112h28M85 122h28M85 262h28" stroke="#fff" stroke-width="4"/><path d="M56 64h16M56 250h16" stroke="#f2542d" stroke-width="4"/><text x="142" y="190" text-anchor="middle" font-family="var(--u-font)" font-weight="850" font-size="54" style="fill: var(--u-danger)">?</text></svg>
  <div><h2>This one isn’t on the shelf</h2><p>The page has moved, or it never existed. Were you looking for this?</p><form role="search"><input class="u-input" type="search" name="q" value="the salt road" aria-label="Search the library"><button class="u-btn main">Search</button></form><p>Or try <a href="/new">new books</a>, <a href="/hours">opening hours</a> or <a href="/ask">ask a librarian</a></p></div>
</section>
<script>
// Turn the address into a guess: /boks/the-salt-road becomes "the salt road".
const words = location.pathname.split('/').at(-1).replace(/\.\w+$/, '').replaceAll(/[-_]+/g, ' ').trim();
if (words && !words.startsWith('src')) document.querySelector('.u-error-page input').value = words;
</script>
```

## Error boundary
One part broke, and the rest still works.
> Build what shows when the map on a delivery page fails to load.
- It takes up the same space the map would have.
- It says what's missing and gives the same facts in words.
- "Try again" tries only this part.
- The details for support are folded away and easy to copy.
Avoid: replacing the whole page, a stack of red text, blaming the reader's connection without checking.
Done: someone can still see where the van is and when it'll come.
Also: error state, retry, something went wrong
Stage: 380
```html
<style>
/*btn*/
.u-broke { display: grid; align-content: center; box-sizing: border-box; width: 18.5rem; max-width: 100%; min-height: 310px; padding: 22px; font: 1rem/1.45 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 2px dashed var(--u-edge); border-radius: var(--u-r-panel); }
.u-broke h3 { margin: 0 0 6px; font-size: 1.375rem; line-height: 1.15; letter-spacing: -.025em; }
.u-broke p { margin: 0 0 16px; }
.u-broke .u-btn { justify-self: start; }
.u-broke details { margin-top: 14px; }
.u-broke summary { width: fit-content; padding: 4px 0; cursor: pointer; text-decoration: underline dotted; text-underline-offset: 4px; }
.u-broke code { display: block; margin-top: 6px; padding: 10px; font: .9375rem/1.4 ui-monospace, Menlo, Consolas, monospace; background: var(--u-panel); border-radius: 4px; user-select: all; }
</style>
<section class="u-broke" role="status"><h3>The map didn’t load</h3><p>Your van is in Leith, 4 stops away. It should reach you around 15:20.</p><button type="button" class="u-btn">Try the map again</button><details><summary>For support</summary><code>map-tiles 503, 14:52, ref 7KQ2</code></details></section>
<script>
const retry = document.querySelector('.u-broke button');
retry.addEventListener('click', () => { retry.textContent = 'Trying'; retry.setAttribute('aria-disabled', 'true'); setTimeout(() => { retry.textContent = 'Still down. Try in a minute'; retry.removeAttribute('aria-disabled'); }, 1200); }); // load the map here
</script>
```

## Result page
It worked, and here's what happens next.
> Build the page after someone pays a gas bill.
- The headline is the fact: how much, to whom.
- Then what happens next and when, and what to keep.
- It looks like a receipt, and prints as one.
- The next likely action is offered once.
Avoid: a green tick in a circle, confetti, "Thank you for your purchase!", a survey.
Done: a screenshot of it is enough to prove the payment.
Also: success page, thank you, confirmation page
Stage: 440
```html
<style>
/*btn*/
.u-paid { width: 18rem; max-width: 100%; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-paid > div { padding: 26px 22px 34px; background: var(--u-ground); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 10px), 95% 100%, 90% calc(100% - 10px), 85% 100%, 80% calc(100% - 10px), 75% 100%, 70% calc(100% - 10px), 65% 100%, 60% calc(100% - 10px), 55% 100%, 50% calc(100% - 10px), 45% 100%, 40% calc(100% - 10px), 35% 100%, 30% calc(100% - 10px), 25% 100%, 20% calc(100% - 10px), 15% 100%, 10% calc(100% - 10px), 5% 100%, 0 calc(100% - 10px)); }
.u-paid h2 { margin: 0 0 4px; font-size: 3rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; }
.u-paid p { margin: 0 0 18px; }
.u-paid dl { display: grid; grid-template-columns: auto 1fr; margin: 0; border-top: 2px solid var(--u-ink); }
.u-paid dl > * { margin: 0; padding: 9px 0; border-bottom: 1px solid var(--u-line); }
.u-paid dd { text-align: right; font-weight: 600; }
.u-paid .u-btn { width: 100%; margin-top: 14px; }
@media print { .u-paid .u-btn { display: none; } }
</style>
<section class="u-paid"><div><h2 tabindex="-1" style="outline-color: transparent">£48.20</h2><p>paid to Northern Gas</p><dl><dt>Date</dt><dd>Wed 23 December</dd><dt>From</dt><dd>Account ending 4417</dd><dt>Reference</dt><dd>NG 2208 519</dd><dt>Next bill</dt><dd>About 22 January</dd></dl></div><button type="button" class="u-btn" onclick="print()">Print or save this</button></section>
```

## Status indicator
Working, slow or down, in one look.
> Build the status list for a small hosting company.
- Each state has its own shape: a full block, a half block, an empty one.
- The word is always there.
- The time of the last check is shown.
- One line at the top sums it up.
Avoid: dots told apart only by red and green, a pulsing light, "All systems operational" while something is down.
Done: it makes sense on a black and white printout.
Also: status dot, presence, online dot
```html
<style>
.u-state { width: min(18.5rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-state h3 { margin: 0 0 10px; font-size: 1.375rem; line-height: 1.15; letter-spacing: -.025em; }
.u-state ul { margin: 0; padding: 0; list-style: none; border-top: 2px solid var(--u-ink); }
.u-state li { display: grid; grid-template-columns: 1fr auto 24px; gap: 10px; align-items: center; padding: 9px 0; border-bottom: 1px solid var(--u-edge); }
.u-state li i { height: 16px; box-sizing: border-box; border: 1.5px solid var(--c); border-radius: 3px; clip-path: inset(0 round 3px); }
.u-state li i::before { content: ""; display: block; width: var(--w); height: 100%; background: var(--c); }
.u-state p { margin: 10px 0 0; color: var(--u-muted); }
</style>
<div class="u-state"><h3>Email is slow. The rest is fine.</h3><ul><li>Websites<span>Working</span><i style="--c: var(--u-good); --w: 100%"></i></li><li>Email<span>Slow</span><i style="--c: var(--u-warn); --w: 50%"></i></li><li>Backups<span>Working</span><i style="--c: var(--u-good); --w: 100%"></i></li><li>Old control panel<span>Down</span><i style="--c: var(--u-danger); --w: 0"></i></li></ul><p>Checked 2 minutes ago</p></div>
```

## Badge
A small number that means "look here".
> Build the badges for a school's inbox, bookings and noticeboard buttons.
- It counts things that need this person, not everything that's new.
- Above 99 it says "99+", and at nought it goes away.
- It sits on the corner without covering the icon or the word.
- The button's name includes it: "Inbox, 4 unread".
Avoid: a red dot on every button, a badge that bounces, words such as "New!" for a month.
Done: with the numbers at 4, 128 and 0 nothing changes size or moves.
Also: counter, count, notification dot
```html
<style>
/*btn*/
.u-counts { display: flex; flex-wrap: wrap; gap: 22px 30px; justify-content: center; }
.u-counts .u-btn { position: relative; }
.u-counts b { position: absolute; left: calc(100% - 15px); top: -13px; min-width: 28px; padding: 4px 6px; box-sizing: border-box; font-size: .9375rem; line-height: 1.2; text-align: center; color: var(--u-on-accent); background: var(--u-accent); border: 2px solid var(--u-tint); border-radius: 7px; }
</style>
<div class="u-counts"><button type="button" class="u-btn" data-n="4" data-of="unread">Inbox</button><button type="button" class="u-btn" data-n="128" data-of="to confirm">Bookings</button><button type="button" class="u-btn" data-n="0" data-of="new">Noticeboard</button></div>
<script>
const badge = (button, n) => { button.querySelector('b')?.remove(); button.ariaLabel = n ? `${button.textContent}, ${n} ${button.dataset.of}` : null; if (n) button.insertAdjacentHTML('beforeend', `<b aria-hidden="true">${n > 99 ? '99+' : n}</b>`); };
for (const button of document.querySelectorAll('.u-counts button')) { badge(button, +button.dataset.n); button.addEventListener('click', () => badge(button, 0)); }
</script>
```

## Pull to refresh
Pull the list down, let go, and it's new.
> Build the pull gesture on a list of departures.
- The list follows the finger with some resistance.
- Words say when it's far enough: "Let go to refresh".
- There's a button that does the same.
- When it's done it says what's new, or that nothing is.
Avoid: taking over the browser's own gesture on a page that scrolls, a spinner with no words, refreshing on a tiny pull.
Done: a short pull does nothing and springs back.
Also: swipe to refresh, refresh control
Stage: 400
```html
<style>
/*btn*/
.u-dep { width: 18rem; max-width: 100%; height: 330px; overflow: hidden; font: 1.0625rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-accent); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-dep > p { height: 0; margin: 0; padding-top: 17px; text-align: center; color: var(--u-on-accent); font-weight: 600; }
.u-dep > div { position: relative; height: 100%; margin-top: -17px; background: var(--u-ground); translate: 0 var(--pull, 0); transition: translate .25s; touch-action: none; cursor: grab; }
.u-dep.held > div { transition: none; }
.u-dep header { display: flex; align-items: center; justify-content: space-between; padding: 8px 8px 8px 18px; font-weight: 750; border-bottom: 2px solid var(--u-ink); }
.u-dep ul { margin: 0; padding: 0; list-style: none; }
.u-dep li { display: grid; grid-template-columns: 4rem 1fr auto; padding: 12px 18px; border-bottom: 1px solid var(--u-line); }
.u-dep li b { font-weight: 700; }
</style>
<div class="u-dep"><p role="status">Pull down to refresh</p><div><header>Trams from here<button type="button" class="u-btn" style="--pad: 12px">Refresh</button></header><ul><li><b>4 min</b>Harbour<span>5</span></li><li><b>9 min</b>Airport<span>2</span></li><li><b>11 min</b>Harbour<span>7</span></li><li><b>16 min</b>University<span>4</span></li><li><b>21 min</b>Airport<span>2</span></li></ul></div></div>
<script>
/*drag-js*/
const root = document.querySelector('.u-dep'), [note, list] = root.children, rows = [...list.querySelectorAll('li b')];
let far = 0;
const pull = to => { far = to; root.style.setProperty('--pull', `${to}px`); };
const refresh = () => {
  pull(54); note.textContent = 'Asking for new times';
  setTimeout(() => { rows.forEach((row, i) => { row.textContent = `${Math.max(1, parseInt(row.textContent) - 1)} min`; }); note.textContent = 'Up to date'; setTimeout(pull, 900, 0); }, 1100);
};
drag(list, (event, down) => { pull(Math.max(0, (event.clientY - down.clientY) * .5)); note.textContent = far > 60 ? 'Let go to refresh' : 'Pull down to refresh'; }, event => { if (event.target.closest('button')) return false; root.classList.add('held'); }, () => { root.classList.remove('held'); far > 60 ? refresh() : pull(0); });
root.querySelector('button').addEventListener('click', refresh);
</script>
```

## Upload list
Every file with its own state and its own way out.
> Build the list of files being sent to a print shop.
- Each has a name, a size, its progress and one button.
- A failed one says why and what to do about it.
- Finished ones collapse to one short line.
- The heading sums it up: "2 of 4 sent".
Avoid: one bar for everything, hiding the failure at the bottom, losing the list when the page changes.
Done: you can retry the one that failed without touching the others.
Also: upload progress, upload queue, file list
Stage: half 420
```html
<style>
/*btn*/
.u-uploads { width: min(27rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-uploads h3 { margin: 0; padding: 14px 18px; font-size: 1.25rem; letter-spacing: -.02em; border-bottom: 1px solid var(--u-ink); }
.u-uploads ul { margin: 0; padding: 0; list-style: none; }
.u-uploads li { display: grid; grid-template-columns: 1fr auto; gap: 2px 12px; align-items: center; padding: 10px 10px 10px 18px; }
.u-uploads li + li { border-top: 1px solid var(--u-line); }
.u-uploads b { overflow: hidden; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
.u-uploads span { grid-column: 1; color: var(--u-muted); }
.u-uploads .bad span { color: var(--u-danger); }
.u-uploads .u-btn { grid-column: 2; grid-row: 1 / span 2; --pad: 12px; }
.u-uploads i { grid-column: 1; height: 8px; border: 1px solid var(--u-edge); border-radius: 3px; overflow: hidden; }
.u-uploads i::before { content: ""; display: block; width: calc(var(--at) * 1%); height: 100%; background: var(--u-accent); transition: width .3s linear; }
</style>
<section class="u-uploads" aria-label="Files"><h3 role="status"></h3><ul></ul></section>
<script>
const root = document.querySelector('.u-uploads'), list = root.querySelector('ul');
let files = [{ name: 'Menu, front.pdf', size: 4.2, at: 100 }, { name: 'Menu, back.pdf', size: 3.9, at: 46 }, { name: 'Logo.tif', size: 81, at: 0, bad: 'Too big. The limit is 50 MB, so try a PDF' }, { name: 'Notes for the printer.txt', size: .1, at: 100 }];
const draw = () => {
  root.querySelector('h3').textContent = files.every(file => file.at === 100) ? 'All sent' : `${files.filter(file => file.at === 100).length} of ${files.length} sent`;
  list.innerHTML = files.map((file, i) => `<li class="${file.bad ? 'bad' : ''}"><b>${file.name}</b>${file.bad ? `<span>${file.bad}</span>` : file.at === 100 ? '' : `<i style="--at: ${file.at}" role="progressbar" aria-label="${file.name}" aria-valuenow="${file.at}"></i>`}${file.at === 100 ? `<span>Sent, ${file.size} MB</span>` : ''}<button type="button" class="u-btn" data-i="${i}" aria-label="${file.bad ? 'Choose another file for' : file.at === 100 ? 'Remove' : 'Stop'} ${file.name}">${file.bad ? 'Replace' : file.at === 100 ? 'Remove' : 'Stop'}</button></li>`).join('');
};
list.addEventListener('click', event => { const file = files[event.target.dataset.i]; if (!file) return; if (file.bad) Object.assign(file, { name: 'Logo.pdf', size: 6.3, bad: '', at: 0 }); else files = files.filter(other => other !== file); draw(); });
setInterval(() => { const file = files.find(other => !other.bad && other.at < 100); if (!file) return; file.at = Math.min(100, file.at + 4); const bar = list.children[files.indexOf(file)].querySelector('i'); if (file.at === 100 || !bar) draw(); else { bar.style.setProperty('--at', file.at); bar.ariaValueNow = file.at; } }, 400);
draw();
</script>
```

## Connection notice
You're offline, and your work is safe.
> Build the notice for a stock-taking app used in a warehouse with bad signal.
- It says what still works and how many changes are waiting.
- It appears after a few seconds offline, so a blink doesn't set it off.
- When the signal returns it sends the changes and says so once.
- It never blocks the screen.
Avoid: "No internet connection" with a dinosaur, a dialog, turning every button grey.
Done: someone can count a whole aisle offline without worrying.
Also: offline, network status, reconnecting
```html
<style>
/*btn*/
.u-net { display: grid; grid-template-columns: auto 1fr; gap: 4px 14px; width: min(19rem, 100%); box-sizing: border-box; padding: 16px 18px; font: 1rem/1.4 var(--u-font); color: #fff; background: #17191c; border-radius: var(--u-r-panel); }
.u-net svg { grid-row: span 2; width: 34px; height: 30px; margin-top: 2px; }
.u-net path { fill: none; stroke: #fff; stroke-width: 6; }
.u-net path.off { stroke: #fff; stroke-dasharray: 3 3; opacity: .55; }
.u-net b { font-size: 1.125rem; }
</style>
<div class="u-net" role="status"><svg viewBox="0 0 40 34" aria-hidden="true"><path d="M5 34V24"/><path d="M15 34V17"/><path d="M25 34V10"/><path d="M35 34V2"/></svg><b></b><span></span></div>
<button type="button" class="u-btn"></button>
<script>
const net = document.querySelector('.u-net'), [title, text] = [net.querySelector('b'), net.querySelector('span')], button = document.querySelector('.u-btn'), waiting = 12;
let timer;
const show = online => {
  net.querySelectorAll('path').forEach(path => path.classList.toggle('off', !online));
  title.textContent = online ? 'Back online' : 'No signal in here'; text.textContent = online ? `All ${waiting} counts have been sent` : `Keep counting. ${waiting} counts are saved on this phone`;
  button.textContent = online ? 'Lose the signal' : 'Find the signal';
};
// Real changes in the connection. Wait a little before saying it's gone.
addEventListener('offline', () => { timer = setTimeout(show, 4000, false); });
addEventListener('online', () => { clearTimeout(timer); show(true); });
button.addEventListener('click', () => show(button.textContent === 'Find the signal'));
show(false);
</script>
```

## Session timeout
A warning with enough time to do something about it.
> Build the "still there?" message for an online bank.
- It comes up two minutes before signing out, and says why.
- One button keeps you signed in, and any key does too.
- The time left is read out at the start, at one minute and at ten seconds.
- What was typed is kept for when you sign back in.
Avoid: signing out with no warning, a bare countdown in red, asking for a code to stay.
Done: someone who looked away for a minute loses nothing.
Also: idle timeout, stay signed in
Stage: 340
```html
<style>
/*btn*/
.u-still { box-sizing: border-box; width: min(19rem, 100%); padding: 24px; font: 1rem/1.45 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-still h3 { margin: 0 0 6px; font-size: 1.625rem; line-height: 1.1; letter-spacing: -.035em; }
.u-still p { margin: 0 0 18px; }
.u-still b { display: inline-block; min-width: 2.6em; }
.u-still .main { width: 100%; }
.u-still .main + button { width: 100%; min-height: 44px; margin-top: 6px; font: inherit; color: inherit; text-decoration: underline; text-underline-offset: 4px; background: none; border: 0; cursor: pointer; }
</style>
<section class="u-still" role="alertdialog" aria-labelledby="still" aria-describedby="why-out"><h3 id="still">Still there?</h3><p id="why-out">You haven’t touched anything for a while, so we’ll sign you out in <b></b></p><button type="button" class="u-btn main">Stay signed in</button><button type="button">Sign out now</button><span role="status" style="position: absolute; clip-path: inset(50%)"></span></section>
<script>
const root = document.querySelector('.u-still'), clock = root.querySelector('b'), quiet = root.querySelector('[role=status]'), title = root.querySelector('h3'), [stay, leave] = root.querySelectorAll('button');
let left = 118;
const show = () => { clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; if (left === 60 || left === 10) quiet.textContent = `${left} seconds left`; };
const timer = setInterval(() => { left--; show(); if (!left) out(); }, 1000);
const end = (heading, text) => { clearInterval(timer); title.textContent = heading; root.querySelector('p').textContent = text; stay.remove(); leave.remove(); };
const out = () => end('Signed out', 'The form you were filling in is saved for when you’re back.');
stay.addEventListener('click', () => end('Welcome back', 'You’re still signed in. Carry on.')); leave.addEventListener('click', out);
show();
</script>
```

## Autosave status
Quiet proof that nothing will be lost.
> Build the saving line under the title of a shared document.
- It says when it last saved, in words.
- "Saving" only shows if it takes longer than a second.
- If it fails it says so clearly and keeps trying.
- It's always in the same place, and the text never jumps.
Avoid: a save button as well, a toast for each save, a cloud icon with no words.
Done: pulling the plug at any moment loses at most a few words.
Also: saving, saved, unsaved changes
```html
<style>
/*field*/
.u-save { width: min(19rem, 100%); gap: 4px; }
.u-save input { padding: 0; font: 800 1.75rem/1.2 var(--u-font); letter-spacing: -.035em; color: inherit; background: none; border: 0; border-bottom: 2px solid transparent; }
.u-save input:hover { border-color: var(--u-edge); }
.u-save p { display: flex; align-items: center; gap: 8px; min-height: 28px; margin: 0; }
.u-save i { width: 12px; height: 12px; box-sizing: border-box; border: 1.5px solid var(--u-ink); border-radius: 2px; }
.u-save .kept i { background: var(--u-ink); }
.u-save textarea { margin-top: 10px; padding-top: 10px; resize: vertical; }
</style>
<div class="u-field u-save"><input value="Letter to the landlord" aria-label="Title"><p role="status" class="kept"><i></i><span>Saved at 14:02</span></p><textarea class="u-input" rows="3" aria-label="Text">Dear Mr Achterberg, the boiler has</textarea></div>
<script>
const root = document.querySelector('.u-save'), line = root.querySelector('p'), said = line.querySelector('span');
let typing, slow;
const store = () => new Promise(done => setTimeout(done, 1500)); // stands in for sending it to the server
const say = (text, kept) => { said.textContent = text; line.className = kept ? 'kept' : ''; };
const save = async () => {
  slow = setTimeout(say, 1000, 'Saving');
  try { await store(); clearTimeout(slow); say(`Saved at ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`, true); }
  catch { clearTimeout(slow); say('Not saved yet. Trying again'); setTimeout(save, 3000); }
};
root.addEventListener('input', () => { line.className = ''; if (said.textContent !== 'Saving') said.textContent = 'Not saved yet'; clearTimeout(typing); typing = setTimeout(save, 600); });
</script>
```

## Did you mean
It knows what you were after, and says what it changed.
> Build the search for a seed shop, where half the names are hard to spell.
- If nothing's called that, it shows the nearest thing straight away.
- The letters it changed are marked, so you can see what it did.
- "No, I meant that" looks for exactly what you typed.
- If there's truly nothing, it offers the three nearest.
Avoid: "No results found", quietly changing what they typed, a joke instead of a cauliflower.
Done: they typed "coliflour" and bought two packets.
Also: spelling correction, search suggestion, no results, fuzzy search, typo tolerance
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-seeds { --w: 30rem; } .u-seeds h3 { min-height: 2.2em; margin-top: 16px; font-size: 1.875rem; } .u-seeds mark { padding: 0 1px; color: #17191c; background: #f8b62b; border-radius: 3px; } .u-seeds .no { min-height: 44px; } .u-seeds .no button { min-height: 32px; padding: 0; font: inherit; font-weight: 700; color: inherit; text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; } .u-seeds .no button:focus-visible { outline: 3px solid var(--u-accent); } .u-seeds li { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; border-top: 1px solid; } .u-seeds li b { font-weight: 750; } .u-seeds ul { min-height: 146px; } .u-seeds .try { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 14px; border-top: 1px solid; } @media (min-width: 26.1rem) { .u-seeds h3 { min-height: 1.1em; } }
</style>
<section class="u-box u-seeds"><input class="u-input" type="search" aria-label="Look for seeds" value="coliflour" autocomplete="off" spellcheck="false"><h3 role="status"></h3><p class="no"></p><ul></ul><div class="try" role="group" aria-label="Try one"><button type="button" class="u-btn">rubarb</button><button type="button" class="u-btn">nastershum</button><button type="button" class="u-btn">leek</button></div></section>
<script>
const seeds = { cauliflower: ['All the Year Round, £2.40', 'Purple. It goes green, £2.90', 'Romanesco, £3.10'], rhubarb: ['Victoria, £2.20', 'Glaskin’s Perpetual, £2.60'], nasturtium: ['Empress of India, £1.90', 'Climbing. Mind the shed, £2.10'], leek: ['Musselburgh, £2.10', 'Blue Solaise, £2.80'], beetroot: ['Boltardy, £1.80'], chrysanthemum: ['Rainbow, £2.50'], courgette: ['Defender, £3.20'], parsnip: ['Tender and True, £2.20'], kohlrabi: ['Purple Vienna, £2.40'], aubergine: ['Black Beauty, £2.70'] }, names = Object.keys(seeds), root = document.querySelector('.u-seeds'), field = root.querySelector('input'), title = root.querySelector('h3'), no = root.querySelector('.no'), cap = t => t[0].toUpperCase() + t.slice(1), safe = t => t.replace(/[&<>]/g, c => `&#${c.charCodeAt()};`);
// How many letters you'd change to get from a to b, and which letters of b are the new ones.
const compare = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i && j ? 0 : i + j)); for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); let i = a.length, j = b.length, out = ''; while (j) { if (i && a[i - 1] === b[j - 1] && d[i][j] === d[i - 1][j - 1]) { out = b[--j] + out; i--; } else if (i && d[i][j] === d[i - 1][j - 1] + 1) { out = `<mark>${b[--j]}</mark>${out}`; i--; } else if (d[i][j] === d[i][j - 1] + 1) out = `<mark>${b[--j]}</mark>${out}`; else i--; } return [d[a.length][b.length], out.replaceAll('</mark><mark>', '')]; };
const list = name => { root.querySelector('ul').innerHTML = seeds[name].map(t => { const at = t.lastIndexOf(','); return `<li><b>${t.slice(0, at)}</b><span>${t.slice(at + 1)}</span></li>`; }).join(''); }, show = strict => { const typed = field.value.trim().toLowerCase(), exact = names.find(n => typed && n.startsWith(typed)), near = names.map(n => [...compare(typed, n), n]).sort((a, b) => a[0] - b[0]); no.innerHTML = ''; if (!typed) { title.textContent = 'What are you planting?'; root.querySelector('ul').innerHTML = ''; } else if (exact) { title.textContent = cap(exact); list(exact); } else if (!strict && near[0][0] <= Math.max(2, typed.length * .5)) { title.innerHTML = `${near[0][1].replace(/^(<mark>)?(.)/, (_, m, c) => `${m ?? ''}${c.toUpperCase()}`)}, we think`; no.innerHTML = `<button type="button">No, I meant “${safe(typed)}”</button>`; list(near[0][2]); } else { title.textContent = `Nothing’s called “${typed}”`; no.textContent = 'These are the nearest we’ve got.'; root.querySelector('ul').innerHTML = near.slice(0, 3).map(([, , n]) => `<li><b>${cap(n)}</b><button type="button" class="u-btn" value="${n}">Look</button></li>`).join(''); } };
field.addEventListener('input', () => show()); root.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.closest('.no')) return show(true); field.value = b.value || b.textContent; show(); }); show();
</script>
```

## Planned maintenance
When it's shut, and what to do about it.
> Build the notice for a village shop whose website's going off for an hour on Sunday night.
- The evening's drawn as a line, with the hour that's missing and where you are now.
- It says the hour, why, and what'll still work.
- It says something different before, during and after, because you need different things.
- While it's off it says when it's back, and that your basket's safe.
Avoid: "scheduled maintenance window 23:00 to 00:00 UTC", a cog, "we apologise for any inconvenience".
Done: Bill ordered his eggs at ten to eleven.
Also: scheduled downtime, maintenance window, service notice, outage, back soon
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
.u-off { --w: 32rem; } .u-off article { padding: 20px; color: var(--on); background: var(--k); border: 2px solid #17191c; border-radius: 14px; } .u-off h3 { font-size: 2rem; } .u-off article p { min-height: 2.8em; margin: 8px 0 12px; } .u-off svg { overflow: visible; } .u-off text { font: 700 24px var(--u-font); fill: currentColor; } .u-off .now { transition: translate .5s; } .u-off .when { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 12px; } .u-off .when .u-btn { --pad: 4px; } @media (max-width: 26rem) { .u-off h3 { min-height: 2.2em; font-size: 1.75rem; } .u-off article p { min-height: 4.2em; } } @media (prefers-reduced-motion: reduce) { .u-off .now { transition: none; } }
</style>
<section class="u-box u-off"><article><h3 role="status"></h3><p></p><svg viewBox="0 0 440 106" role="img" aria-label="Sunday evening, with the hour from eleven to midnight marked as shut"><path d="M4 58H436" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M64 48v20M184 48v20" stroke="currentColor" stroke-width="3"/><rect x="304" y="38" width="62" height="40" fill="#f2542d" stroke="#17191c" stroke-width="3"/><text x="64" y="98" text-anchor="middle">7</text><text x="184" y="98" text-anchor="middle">9</text><text x="304" y="98" text-anchor="middle">11</text><text x="366" y="98" text-anchor="middle">12</text><text x="335" y="64" text-anchor="middle" style="fill: #17191c; font-weight: 850; font-size: 21px">Shut</text><g class="now"><path d="M0 58V24" stroke="currentColor" stroke-width="5"/><circle cy="58" r="10" fill="#fff" stroke="#17191c" stroke-width="4"/><text y="16" text-anchor="middle">Now</text></g></svg></article><div class="when" role="group" aria-label="See it at"><button type="button" class="u-btn">Teatime</button><button type="button" class="u-btn">Half eleven</button><button type="button" class="u-btn">Midnight</button></div></section>
<script>
const says = [['#f8b62b', '#17191c', 34, 'We’re shut for an hour tonight', 'From eleven till midnight, while Bill moves the computer. You can order right up till then.'], ['#17191c', '#fff', 335, 'We’ll be back at midnight', 'Your basket’s safe. If it’s eggs you’re after, there’s a box on the wall.'], ['#c8dc4b', '#17191c', 382, 'We’re back, by the window', 'It took Bill the whole hour. Your basket’s how you left it.']], root = document.querySelector('.u-off'), when = root.querySelector('.when');
const show = i => { const [k, on, x, title, text] = says[i], card = root.querySelector('article'); card.style.setProperty('--k', k); card.style.setProperty('--on', on); root.querySelector('.now').style.translate = `${x}px 0`; root.querySelector('h3').textContent = title; root.querySelector('p').textContent = text; [...when.children].forEach((b, j) => { b.ariaPressed = i === j; }); }; when.addEventListener('click', event => { const i = [...when.children].indexOf(event.target); if (i >= 0) show(i); }); show(0);
</script>
```

## Read-only notice
You can look. Somebody else has got the pen.
> Build the bar across the top of a village newsletter that only one person can write in at a time.
- It says who's got it and that you can still read. There's nothing greyed out.
- Try to type and the bar answers. It doesn't just ignore you.
- You can ask for a turn. It says when it's yours, and the whole bar changes colour.
- When you've done, you give it back.
Avoid: a padlock in the corner, a message after you've written a page, "contact your administrator".
Done: Priya's finishing a sentence. Then it's you.
Also: view only, locked, someone is editing, checked out, no permission, edit lock
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-pen { --w: 33rem; border: 2px solid #17191c; border-radius: 14px; overflow: hidden; color: #17191c; background: #fffaf0; } .u-pen .bar { display: grid; grid-template-columns: 52px 1fr auto; align-items: center; gap: 12px; min-height: 84px; padding: 12px 14px; background: var(--k); border-bottom: 2px solid #17191c; } .u-pen img { width: 52px; height: 52px; border: 2px solid #17191c; border-radius: 50%; } .u-pen .bar span span { display: block; text-wrap: balance; } .u-pen .bar b { display: block; font-size: 1.1875rem; line-height: 1.15; font-weight: 850; letter-spacing: -.03em; } .u-pen textarea { display: block; width: 100%; height: 230px; padding: 18px 20px; font: 1.125rem/1.5 var(--u-font); color: inherit; background: none; border: 0; resize: none; } .u-pen textarea:focus-visible { outline: 3px solid var(--u-accent); outline-offset: -5px; border-radius: 10px; } @media (max-width: 26rem) { .u-pen .bar { grid-template-columns: 52px 1fr; min-height: 142px; } .u-pen .bar .u-btn { grid-column: 1 / -1; } .u-pen textarea { height: 300px; } }
</style>
<section class="u-box u-pen"><div class="bar"><img alt=""><span role="status"><b></b><span></span></span><button type="button" class="u-btn"></button></div><textarea aria-label="The newsletter" readonly>The hall’s got a new boiler. It’s in the old boiler’s place, and the old boiler’s in the car park. If you want it, bring four friends.

The goat was seen on Tuesday, going the other</textarea></section>
<script>
/*face-js*/
const root = document.querySelector('.u-pen'), bar = root.querySelector('.bar'), [big, small] = bar.querySelectorAll('span > *'), button = bar.querySelector('button'), text = root.querySelector('textarea'); let state;
const says = { look: ['Priya’s got the pen', 'You can still read it.', 'Ask for a turn', '#f8b62b', 7], asked: ['She knows you’re waiting', 'She’s finishing a sentence.', 'Never mind', '#f8b62b', 7], mine: ['You’ve got the pen', 'It’s yours till you give it back.', 'Give it back', '#c8dc4b', 4] }, show = to => { state = to; const [a, b, c, k, n] = says[to]; big.textContent = a; small.textContent = b; button.textContent = c; bar.style.setProperty('--k', k); bar.querySelector('img').src = face(n); text.readOnly = to !== 'mine'; }; let timer;
button.addEventListener('click', () => { clearTimeout(timer); if (state === 'look') { show('asked'); timer = setTimeout(() => { text.value += ' way.'; show('mine'); }, 2400); } else show('look'); }); text.addEventListener('keydown', event => { if (state === 'mine' || event.key.length > 1 && event.key !== 'Backspace' || event.metaKey || event.ctrlKey) return; small.textContent = state === 'asked' ? 'Nearly. Give her a second.' : 'You can’t write till she’s done.'; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) bar.animate([0, -9, 7, -4, 0].map(x => ({ translate: `${x}px 0` })), 260); }); show('look');
</script>
```
