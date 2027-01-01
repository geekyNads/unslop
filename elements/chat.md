---
title: Chat
order: 31
group: People
intro: For talking to people, and to assistants. Show who said it, what it's based on and what it's about to do. Leave out the sparkles.
ink: sky
cover: voice-mode 540
---

## Chat thread
People talking, with only as much around the words as they need.
> Build the group chat of a village choir.
- A name and a face appear once for each run of messages, not on every line.
- Days are marked, and the first message of a run has the time.
- New messages scroll into view only if you were already at the bottom. If not, a button says how many there are.
- Your last message says who has read it.
Avoid: tails on bubbles, a time on every line, grey bubbles on grey.
Done: you can tell who said what without reading a name twice.
Also: messages, chat bubbles, conversation
Stage: half 540
```html
<style>
/*btn*/
/*field*/
.u-thread { position: relative; width: min(30rem, 100%); overflow: hidden; font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-thread h3 { margin: 0; padding: 12px 16px 13px; font-size: 1.375rem; line-height: 1.1; letter-spacing: -.04em; border-bottom: 1px solid; }
.u-thread ol { display: flex; flex-direction: column; height: 21rem; margin: 0; padding: 0 16px 14px; box-sizing: border-box; overflow: auto; list-style: none; outline-offset: -4px; }
.u-thread li { flex: none; align-self: start; max-width: 80%; margin: 3px 0 0 46px; padding: 7px 13px 9px; box-sizing: border-box; background: var(--u-tint, #cde9fc); border-radius: var(--u-r-control); }
.u-thread .me { align-self: end; margin-left: 0; color: var(--u-on-accent); background: var(--u-accent); }
.u-thread .first { margin-top: 14px; }
.u-thread :is(.who, .day, .seen) { padding: 0; background: none; }
.u-thread .who { display: flex; align-items: center; gap: 10px; margin: 14px 0 0; }
.u-thread .who img { width: 36px; height: 36px; border-radius: var(--u-r-control); }
.u-thread .day { align-self: center; margin: 16px 0 0; font-weight: 700; }
.u-thread .seen { align-self: end; margin-left: 0; }
.u-thread form { display: grid; grid-template-columns: 1fr auto; gap: 6px; padding: 10px; border-top: 1px solid; }
.u-thread .below { position: absolute; left: 50%; bottom: 78px; translate: -50%; }
.u-thread .below[hidden] { display: none; }
</style>
<section class="u-thread" aria-label="Choir minibus"><h3>Choir minibus</h3><ol tabindex="0" aria-label="Messages" aria-live="polite"></ol><button type="button" class="u-btn below" hidden></button><form><input class="u-input" aria-label="Your message" autocomplete="off" value="I can bring two flasks"><button class="u-btn main">Send</button></form></section>
<script>
/*face-js*/
const faces = { Bea: 3, Idris: 16 }, root = document.querySelector('.u-thread'), list = root.querySelector('ol'), form = root.querySelector('form'), field = form.querySelector('input'), below = root.querySelector('.below');
let last = {}, unseen = 0;
const atEnd = () => list.scrollHeight - list.scrollTop - list.clientHeight < 40;
const row = (kind, text = '') => { const item = Object.assign(document.createElement('li'), { className: kind, textContent: text }); list.append(item); return item; };
const tell = () => { below.hidden = !unseen; below.textContent = unseen === 1 ? 'One new message' : `${unseen} new messages`; };
const add = (who, day, time, text) => {
  const follow = atEnd() || who === 'You', run = last.who === who && last.day === day;
  if (last.day !== day) row('day', day);
  if (!run && who !== 'You') row('who').innerHTML = `<img alt="" src="${face(faces[who])}"><b>${who}</b>${time}`;
  row(`${who === 'You' ? 'me' : ''}${!run && who === 'You' ? ' first' : ''}`, text);
  last = { who, day }; if (follow) list.scrollTop = list.scrollHeight; else unseen++; tell();
};
for (const message of [['Bea', 'Yesterday', '18:02', 'The minibus is booked. 16 seats, and the heater works this year.'], ['Idris', 'Yesterday', '18:05', 'There are 17 of us.'], ['You', 'Yesterday', '', 'I’ll drive behind with the music stands.'], ['Idris', 'Today', '8:31', 'Correction. Colin has a cold, so it’s 16.'], ['Idris', 'Today', '', 'Could someone else do the low bit in the second song?']]) add(...message);
list.addEventListener('scroll', () => { if (atEnd()) { unseen = 0; tell(); } });
below.addEventListener('click', () => { list.scrollTop = list.scrollHeight; });
document.fonts.ready.then(() => { list.scrollTop = list.scrollHeight; });
const replies = [['Bea', 'Perfect. We leave at 9:15 from the library.'], ['Idris', 'I’ll do the low bit. Badly.'], ['Bea', 'That’s settled, then.']]; let seen;
form.addEventListener('submit', event => {
  event.preventDefault(); const text = field.value.trim(); if (!text) return;
  const time = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  seen?.remove(); add('You', 'Today', '', text); field.value = '';
  setTimeout(() => { const end = atEnd(); seen?.remove(); seen = row('seen', 'Read by Bea and Idris'); if (end) list.scrollTop = list.scrollHeight; }, 900);
  const [who, answer] = replies[0]; replies.push(replies.shift()); setTimeout(() => add(who, 'Today', time(), answer), 2400);
});
</script>
```

## Message composer
A place to write that grows with what you're saying.
> Build the message box on a repairs page for tenants.
- It starts at two lines and grows to seven, then scrolls.
- Enter sends and Shift with Enter makes a new line. On a phone Enter always makes a new line.
- Photos can be chosen, pasted or dropped, and each one shows its name and size.
- What you wrote is still there if you leave and come back.
Avoid: a single line that hides the start of the sentence, a send button that's only an icon, losing the text when sending fails.
Done: a tenant can send a photo of the lift from the lift.
Also: prompt input, chat input, prompt box
Stage: half 380
```html
<style>
/*btn*/
.u-write { width: min(34rem, 100%); box-sizing: border-box; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-write:has(textarea:focus-visible), .u-write.over { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-write textarea { display: block; box-sizing: border-box; width: 100%; field-sizing: content; min-height: calc(2lh + 26px); max-height: calc(7lh + 26px); padding: 14px 18px 12px; font: 1.125rem/1.45 var(--u-font); color: inherit; background: none; border: 0; outline-color: transparent; resize: none; }
.u-write textarea::placeholder { color: var(--u-muted); opacity: 1; }
.u-write ul { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 12px 12px 0; list-style: none; }
.u-write ul:empty { display: none; }
.u-write li { display: flex; align-items: center; gap: 12px; padding: 5px; border: 1px solid var(--u-line); border-radius: var(--u-r-control); }
.u-write li img { width: 52px; height: 44px; object-fit: cover; border-radius: 4px; }
.u-write li b { display: block; }
.u-write li .u-btn { --pad: 9px; min-height: 36px; }
.u-write footer { display: flex; align-items: center; gap: 10px; padding: 0 12px 12px; }
.u-write footer p { flex: 1; margin: 0; color: var(--u-muted); }
.u-write footer .u-btn { flex: none; }
.u-write footer input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.u-write label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
@media (max-width: 480px) { .u-write footer { flex-wrap: wrap; } .u-write footer p { flex-basis: 100%; } .u-write .main { margin-left: auto; } }
</style>
<form class="u-write"><ul aria-label="Photos"></ul><textarea aria-label="What’s broken?" placeholder="What’s broken, and where?">The lift in block C stops between the second and third floor. It did it twice this morning, once with Mr Osei in it.</textarea><footer><p role="status"></p><label class="u-btn">Add a photo<input type="file" accept="image/*" multiple></label><button class="u-btn main">Send</button></footer></form>
<script>
const root = document.querySelector('.u-write'), text = root.querySelector('textarea'), list = root.querySelector('ul'), say = root.querySelector('[role=status]'), send = root.querySelector('.main'), touch = matchMedia('(pointer: coarse)').matches;
const size = n => n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.ceil(n / 1e3)} kB`;
const show = () => { send.disabled = !text.value.trim() && !list.children.length; };
const attach = (name, bytes, src) => {
  const item = document.createElement('li'); item.innerHTML = '<img alt=""><span><b></b></span><button type="button" class="u-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>';
  item.querySelector('img').src = src; item.querySelector('b').textContent = name; item.querySelector('span').append(size(bytes)); item.querySelector('button').ariaLabel = `Remove ${name}`;
  item.querySelector('button').addEventListener('click', () => { item.remove(); show(); text.focus(); }); list.append(item); show();
};
const take = files => { for (const file of files) if (file.type.startsWith('image/')) attach(file.name, file.size, URL.createObjectURL(file)); };
root.querySelector('[type=file]').addEventListener('change', ({ target }) => { take(target.files); target.value = ''; });
text.addEventListener('paste', event => take(event.clipboardData.files));
root.addEventListener('dragover', event => { event.preventDefault(); root.classList.add('over'); });
for (const type of ['dragleave', 'drop']) root.addEventListener(type, event => { event.preventDefault(); root.classList.remove('over'); if (type === 'drop') take(event.dataTransfer.files); });
text.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && !touch) { event.preventDefault(); if (!send.disabled) root.requestSubmit(); } });
text.addEventListener('input', () => { say.textContent = ''; show(); try { sessionStorage.setItem('draft', text.value); } catch {} });
root.addEventListener('submit', event => { event.preventDefault(); text.value = ''; list.replaceChildren(); show(); say.textContent = 'Sent. Dana usually answers within the hour.'; try { sessionStorage.removeItem('draft'); } catch {} text.focus(); });
try { text.value = sessionStorage.getItem('draft') ?? text.value; } catch {}
attach('lift-panel.jpg', 1840000, `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 44"><path fill="#aab1ba" d="M0 0h52v44H0z"/><path fill="#17191c" d="M7 6h16v32H7z"/><path d="M11 14h8v8h-8v8h8" stroke="#f2542d" stroke-width="3" fill="none"/><circle cx="37" cy="13" r="7" fill="#fff"/><circle cx="37" cy="31" r="7" fill="#f8b62b"/><path d="m33 15 4-5 4 5zm0 14 4 5 4-5z"/></svg>')}`); say.textContent = touch ? '' : 'Enter to send';
</script>
```

## Typing indicator
Somebody is writing, and it says who.
> Build the sign that shows who is writing in a group chat.
- It draws a line of handwriting, over and over, next to the name.
- Two names are written out. For more it says how many.
- It has its own row, so nothing jumps when it comes and goes.
- It goes away after ten seconds if nothing arrives.
Avoid: three bouncing dots, a grey bubble that never becomes a message, reading it out again and again.
Done: you know to wait for Nadia.
Also: typing dots, is typing
Stage: 320
```html
<style>
.u-writing { display: grid; align-content: end; gap: 6px; width: min(19rem, 100%); height: 238px; overflow: hidden; font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-writing > p { width: fit-content; margin: 0; padding: 7px 13px 9px; background: var(--u-ground); border-radius: var(--u-r-control); }
.u-writing div { display: flex; align-items: center; gap: 12px; height: 40px; font-weight: 600; }
.u-writing svg { flex: none; width: 84px; fill: none; stroke: var(--u-accent); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100; animation: u-writing 1.7s ease-in-out infinite; }
.u-writing div:not(.on) { visibility: hidden; }
@keyframes u-writing { from { stroke-dashoffset: 100; } 75%, to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .u-writing svg { animation: none; } }
</style>
<section class="u-writing"><div><svg viewBox="0 0 92 30" aria-hidden="true"><path pathLength="100" d="M4 22C8 6 15 5 13 14s-6 12 0 5 9-10 8-2-3 9 3 2 9-10 8-2-3 9 3 2 9-10 8-2-2 9 4 3 9-12 9-4-6 9 0 5 9-14 9-15-4 14 1 16 8-6 11-8"/></svg><span role="status"></span></div></section>
<script>
const root = document.querySelector('.u-writing'), sign = root.querySelector('div'), words = sign.querySelector('span');
let timer;
// Call writing() with everyone who is writing now. Call it again when that changes.
const writing = (...names) => {
  clearTimeout(timer); sign.classList.toggle('on', names.length > 0); if (names.length) timer = setTimeout(writing, 10000);
  words.textContent = names.length > 2 ? `${names.length} people are writing` : names.length ? `${names.join(' and ')} ${names.length > 1 ? 'are' : 'is'} writing` : '';
};
const say = text => { sign.before(Object.assign(document.createElement('p'), { textContent: text })); if (root.children.length > 5) root.firstChild.remove(); };
say('Who has the key to the hall?'); say('Not me');
const scene = [[2600, () => writing('Nadia')], [2400, () => writing('Nadia', 'Tom')], [2600, () => writing('Nadia', 'Tom', 'Femi')], [1800, () => { say('I gave it to Tom'); writing('Tom'); }], [2600, () => { say('I gave it to Nadia'); writing('Nadia'); }], [3200, () => { say('Oh no'); writing(); }]];
let at = 0; const next = () => { const [wait, act] = scene[at++ % scene.length]; act(); setTimeout(next, wait); }; next();
</script>
```

## Streaming reply
An answer that arrives a few words at a time.
> Build the part of a gardening assistant where the answer comes in.
- Words are added at the end. Nothing already written moves.
- "Stop" is always in the same place, and what has arrived stays.
- It scrolls along, and stops doing that as soon as you scroll up.
- Screen readers hear the whole answer once, at the end.
Avoid: a block cursor that blinks, letters that fade in one by one, jumping to the bottom while someone reads.
Done: you can start reading at once and stop it when you've seen enough.
Also: streaming text, response, text stream
Stage: half 460
```html
<style>
/*btn*/
/*talk*/
.u-reply .text { height: 16.5rem; padding-right: 12px; overflow: auto; font-size: 1.1875rem; outline-offset: 4px; }
.u-reply .text p { margin: 0 0 .7em; text-wrap: wrap; }
.u-reply .text p:first-child { font-size: 1.625rem; line-height: 1.15; font-weight: 800; letter-spacing: -.04em; }
.u-reply.busy .text p:last-child::after { content: ""; display: inline-block; width: .6em; height: .18em; margin-left: .25em; background: var(--u-accent); }
.u-reply .u-btn { justify-self: start; min-width: 7rem; }
</style>
<section class="u-reply u-talk"><p class="me">Can I still plant anything in December?</p><div class="text" tabindex="0" aria-label="The answer"></div><button type="button" class="u-btn"></button></section>
<script>
const root = document.querySelector('.u-reply'), text = root.querySelector('.text'), button = root.querySelector('button');
// Call write() with each piece as it arrives. A blank line starts a new paragraph.
const write = piece => {
  const follow = text.scrollHeight - text.scrollTop - text.clientHeight < 40;
  piece.split(/(\n\n)/).forEach(part => { if (part === '\n\n' || !text.lastChild) text.append(document.createElement('p')); if (part !== '\n\n') text.lastChild.append(part); });
  if (follow) text.scrollTop = text.scrollHeight;
};
// Stand-in for the reply from a server.
const answer = 'Yes, if the ground isn’t frozen.\n\nPlant garlic first. Push single cloves in, about a thumb deep and a hand apart. It needs the cold to split into cloves.\n\nRhubarb is next. Put a crown in now and leave it alone next year. You can start picking in 2028.\n\nRaspberry canes are cheap this month because they’re sold with bare roots. Soak the roots for an hour first.\n\nIf you only do one of them, do the garlic. You can forget about it until July.';
const pieces = answer.match(/\n\n|\S+ ?/g); let at = 0, timer;
const show = busy => { root.classList.toggle('busy', busy); text.ariaBusy = busy; button.textContent = busy ? 'Stop' : at < pieces.length ? 'Carry on' : 'Ask again'; };
const run = () => { write(pieces[at++]); if (at < pieces.length) timer = setTimeout(run, 45); else { show(false); text.setAttribute('aria-live', 'polite'); } };
const start = () => { if (at >= pieces.length) { at = 0; text.replaceChildren(); text.removeAttribute('aria-live'); } show(true); run(); };
button.addEventListener('click', () => { if (root.classList.contains('busy')) { clearTimeout(timer); show(false); } else start(); });
start();
</script>
```

## Reasoning
How it got to the answer, if you want to know.
> Build the fold that shows how an assistant for a council worked something out.
- The answer comes first in size and the steps are folded into one line above it.
- While it works, the line says what it's doing now in plain words.
- When it's done, the line says how many steps it took. Press it to read them.
- Each step is a sentence someone could check.
Avoid: "Thinking…" with a shine moving over it, pages of notes to itself, a brain icon.
Done: you can see that it knew about the bank holiday.
Also: thinking, chain of thought
Stage: half 460
```html
<style>
/*btn*/
/*talk*/
.u-why details { border-block: 1px solid; }
.u-why summary { display: flex; align-items: center; gap: 12px; padding: 10px 0 12px; font-weight: 650; list-style: none; cursor: pointer; }
.u-why summary::-webkit-details-marker { display: none; }
.u-why summary svg { width: 18px; margin-left: auto; fill: none; stroke: currentColor; stroke-width: 2.5; transition: rotate .15s; }
.u-why [open] summary svg { rotate: 180deg; }
.u-why summary i { width: 14px; height: 14px; margin-right: -6px; border: 1px solid; border-radius: 3px; }
.u-why summary i.on { background: var(--u-accent); }
.u-why ol { margin: 0; padding: 0 0 14px 1.75em; }
.u-why li { padding-left: 4px; margin-top: 6px; }
.u-why li::marker { font-weight: 800; font-variant-numeric: normal; }
.u-why .answer { font-size: 1.75rem; line-height: 1.12; font-weight: 800; letter-spacing: -.045em; text-wrap: balance; }
.u-why .answer:empty { min-height: 2.24em; }
.u-why .u-btn { justify-self: start; }
</style>
<section class="u-why u-talk"><p class="me">Which bin goes out on Monday?</p><details open><summary><span role="status"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg></summary><ol></ol></details><p class="answer"></p><button type="button" class="u-btn">Ask again</button></section>
<script>
const steps = [['Checking the date', 'Monday is 28 December, which is a bank holiday this year.'], ['Reading the collection rules', 'When there’s a bank holiday, every round that week moves one day later.'], ['Looking up your street', 'Mill Lane had glass and food last week, so this week is paper.']], answer = 'The blue one. But they come on Tuesday this week, so put it out on Monday night.';
const root = document.querySelector('.u-why'), fold = root.querySelector('details'), line = root.querySelector('summary'), say = line.querySelector('span'), list = root.querySelector('ol'), result = root.querySelector('.answer'), again = root.querySelector('button');
line.insertAdjacentHTML('afterbegin', '<i></i>'.repeat(steps.length));
const show = (done, doing) => {
  line.querySelectorAll('i').forEach((mark, i) => mark.classList.toggle('on', i < done)); say.textContent = doing ?? `Worked it out in ${steps.length} steps`;
  list.replaceChildren(...steps.slice(0, done).map(([, text]) => Object.assign(document.createElement('li'), { textContent: text }))); result.textContent = doing ? '' : answer; again.disabled = !!doing;
};
again.addEventListener('click', async () => { fold.open = false; for (const [i, [doing]] of steps.entries()) { show(i, doing); await new Promise(done => setTimeout(done, 1300)); } show(steps.length); });
show(steps.length);
</script>
```

## Tool call
What it did with other programs, and what came back.
> Build the list of things an assistant did to answer a question about a delivery van.
- Each one is a line in plain words, with what it found.
- Opening a line shows exactly what was asked and what came back.
- When one fails it says why, and there's a button to try it again.
- The answer waits until everything it needs is there.
Avoid: the name of a function as the title, a spinner on finished lines, hiding a failure and guessing instead.
Done: you can see that it never got the weather, before you trust it.
Also: function call, tool use
Stage: half 480
```html
<style>
/*btn*/
/*talk*/
.u-did ul { padding: 0; list-style: none; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-did li + li { border-top: 1px solid var(--u-line); }
.u-did li { position: relative; }
.u-did summary { display: grid; grid-template-columns: 26px 1fr; gap: 0 12px; padding: 12px 16px 13px; list-style: none; border-radius: var(--u-r-panel); cursor: pointer; }
.u-did summary::-webkit-details-marker { display: none; }
.u-did summary svg { grid-row: span 2; width: 26px; fill: none; stroke: #17191c; stroke-width: 3; }
.u-did summary rect { fill: var(--u-mark); stroke-width: 1; }
.u-did .bad summary rect { fill: #f2542d; }
.u-did .busy summary rect { fill: none; stroke-dasharray: 5 4; animation: u-did .5s linear infinite; }
.u-did dl { display: grid; grid-template-columns: auto 1fr; gap: 6px 14px; margin: 0; padding: 0 16px 14px 54px; }
.u-did dd { min-width: 0; margin: 0; font: .9375rem/1.6 ui-monospace, Menlo, monospace; overflow-wrap: anywhere; }
.u-did li > .u-btn { position: absolute; right: 12px; top: 12px; }
.u-did .bad summary { padding-right: 116px; }
@media (max-width: 480px) { .u-did li > .u-btn { position: static; margin: 0 0 14px 54px; } .u-did .bad summary { padding-right: 16px; } }
.u-did .answer { font-size: 1.375rem; line-height: 1.2; font-weight: 750; letter-spacing: -.035em; }
@keyframes u-did { to { stroke-dashoffset: -9; } }
</style>
<section class="u-did u-talk"><p class="me">Can the van do one more trip on Thursday?</p><ul></ul><p class="answer" role="status"></p></section>
<script>
const marks = { done: 'm7 13 4 4 8-9', bad: 'm8 8 10 10M18 8 8 18', busy: '' };
const calls = [{ did: 'Read Thursday’s bookings', state: 'done', found: '3 found. The last one ends at 14:20', asked: 'bookings, 24 December', got: '3 rows, last end 14:20' }, { did: 'Asked how long the moor road takes', state: 'done', found: '35 minutes each way', asked: 'Orrin to Whitgate, by van', got: '35 min, 21 miles' }, { did: 'Looked for the weather', state: 'bad', found: 'The forecast didn’t answer', asked: 'snow on the moor, Thursday', got: 'no answer after 10 s' }];
const root = document.querySelector('.u-did'), list = root.querySelector('ul'), answer = root.querySelector('.answer');
const show = () => {
  list.innerHTML = calls.map(({ did, state, found, asked, got }, i) => `<li class="${state}"><details><summary><svg viewBox="0 0 26 26" role="img" aria-label="${{ done: 'Done', bad: 'Failed', busy: 'Working' }[state]}"><rect x=".5" y=".5" width="25" height="25" rx="5"/><path d="${marks[state]}"/></svg><b>${did}</b><span>${found}</span></summary><dl><dt>Asked</dt><dd>${asked}</dd><dt>Got</dt><dd>${got}</dd></dl></details>${state === 'bad' ? `<button type="button" class="u-btn" data-i="${i}">Try again</button>` : ''}</li>`).join('');
  answer.textContent = calls.every(call => call.state === 'done') ? 'Yes. It can leave at 14:30 and be back by 15:40, before dark.' : calls.some(call => call.state === 'busy') ? 'One moment.' : 'Probably, but I can’t tell if there’s snow on the moor.';
};
list.addEventListener('click', event => {
  const call = calls[event.target.closest('[data-i]')?.dataset.i]; if (!call) return;
  Object.assign(call, { state: 'busy', found: 'Asking again', got: 'nothing yet' }); show();
  setTimeout(() => { Object.assign(call, { state: 'done', found: 'Dry, 3 degrees', got: 'dry, 3 °C, wind 12 mph' }); show(); }, 1600);
});
show();
</script>
```

## Sources and citations
Every claim points at the page it came from.
> Build the answers of an assistant for a town archive.
- A number after a sentence points at its source. Pressing it opens the exact passage.
- Pointing at a source marks the sentences that rely on it.
- The passage is shown as it was written, with where to find it.
- A sentence with no source says so.
Avoid: a row of tiny website icons, numbers that lead to a front page, ten sources for one fact.
Done: you can check the date in the newspaper without leaving the answer.
Also: references, inline citation
Stage: half 500
```html
<style>
/*talk*/
.u-cited .text { font-size: 1.3125rem; line-height: 1.45; letter-spacing: -.01em; }
.u-cited .text span { transition: background .12s; }
.u-cited .text span.on { color: #17191c; background: var(--u-mark); box-shadow: 0 0 0 3px var(--u-mark); }
.u-cited sup { line-height: 0; }
.u-cited sup button { width: 25px; height: 25px; margin: 0 0 0 3px; padding: 0; font: 700 .9375rem/1 var(--u-font); color: var(--u-ink); vertical-align: 2px; background: var(--u-ground); border: 1px solid; border-radius: 4px; cursor: pointer; }
.u-cited sup button.on { color: var(--u-on-accent); background: var(--u-accent); }
.u-cited ol { padding: 0; list-style: none; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-cited li + li { border-top: 1px solid var(--u-line); }
.u-cited summary { display: flex; gap: 12px; padding: 10px 16px 12px; font-weight: 650; list-style: none; border-radius: var(--u-r-panel); cursor: pointer; }
.u-cited summary::-webkit-details-marker { display: none; }
.u-cited blockquote { margin: 0; padding: 0 16px 14px 38px; font-size: 1.125rem; }
</style>
<section class="u-cited u-talk"><p class="me">When did the pier burn down?</p><p class="text"></p><ol aria-label="Sources"></ol></section>
<script>
const said = [['On the night of 3 March 1911.', [1]], ['It started above the tea room, where a stove had been left lit.', [1, 2]], ['Nobody was hurt, but the band lost everything except one drum.', [3]]];
const sources = [['Orrin Gazette, 4 March 1911, page 2', '“Flames were first seen above the tea room at ten minutes to eleven on Friday night.”'], ['Harbour master’s report, 1911, page 14', '“The stove was found with its door open and the kettle still upon it.”'], ['Letter from the bandmaster, 9 March 1911', '“We have saved one drum, and it is not the good one.”']];
const root = document.querySelector('.u-cited'), text = root.querySelector('.text'), list = root.querySelector('ol');
text.innerHTML = said.map(([words, from]) => `<span data-from="${from}">${words}</span><sup>${from.map(n => `<button type="button" data-n="${n}" aria-label="Source ${n}">${n}</button>`).join('')}</sup> `).join('');
list.innerHTML = sources.map(([where, passage], i) => `<li data-n="${i + 1}"><details name="source"><summary><span>${i + 1}</span>${where}</summary><blockquote>${passage}</blockquote></details></li>`).join('');
const mark = n => { for (const part of text.querySelectorAll('span')) part.classList.toggle('on', part.dataset.from.split(',').includes(String(n))); for (const button of text.querySelectorAll('button')) button.classList.toggle('on', button.dataset.n === String(n)); };
const open = () => list.querySelector('[open]')?.parentElement.dataset.n;
text.addEventListener('click', event => { const { n } = event.target.dataset; if (n) list.children[n - 1].firstChild.open = true; });
list.addEventListener('toggle', () => mark(open()), true);
for (const item of list.children) { item.addEventListener('pointerenter', () => mark(item.dataset.n)); item.addEventListener('pointerleave', () => mark(open())); }
list.children[0].firstChild.open = true;
</script>
```

## Suggested prompts
Things to ask, written the way people ask them.
> Build the empty state of an assistant in a public library.
- Each one is a whole question about something it can really do.
- Choosing one puts it in the box. It isn't sent yet.
- The word you'd want to change is already selected, so typing replaces it.
- There are four, and they change with the time of day.
Avoid: "How can I help you today?", six cards with icons, suggestions that lead to "I can't do that".
Done: somebody books a room without having to think of the words.
Also: suggestions, starter questions
Stage: half 460
```html
<style>
/*btn*/
/*field*/
.u-ask { width: min(34rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-ask h3 { margin: 0 0 14px; font-size: clamp(2.25rem, 9vw, 3.5rem); line-height: .92; font-weight: 850; letter-spacing: -.065em; }
.u-ask form { display: grid; grid-template-columns: 1fr auto; gap: 6px; }
.u-ask .u-input { min-height: 52px; font-size: 1.125rem; }
.u-ask ul { margin: 18px 0 0; padding: 0; list-style: none; border-top: 1px solid; }
.u-ask li { border-bottom: 1px solid; }
.u-ask li button { width: 100%; padding: 11px 8px 13px 0; font: 600 1.1875rem/1.25 var(--u-font); letter-spacing: -.02em; color: inherit; text-align: left; background: none; border: 0; cursor: pointer; }
.u-ask li button:hover { color: #17191c; background: var(--u-mark); }
.u-ask li u { text-decoration-thickness: 2px; text-underline-offset: 4px; }
.u-ask [role="status"] { min-height: 1.4em; margin: 8px 0 0; }
</style>
<section class="u-ask"><h3>Ask the library</h3><form><input class="u-input" aria-label="Your question" placeholder="Rooms, books, hours" autocomplete="off"><button class="u-btn main">Ask</button></form><p role="status"></p><ul></ul></section>
<script>
const ideas = ['Is the study room free on {Thursday}?', 'Which books by {Muriel Spark} are in today?', 'What’s on for {under-fives} this week?', 'Can I bring back {a DVD} at another branch?'];
const root = document.querySelector('.u-ask'), form = root.querySelector('form'), field = root.querySelector('input'), list = root.querySelector('ul'), say = root.querySelector('[role=status]');
list.innerHTML = ideas.map(idea => `<li><button type="button">${idea.replace(/{(.+)}/, '<u>$1</u>')}</button></li>`).join('');
list.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button) return;
  const idea = ideas[[...list.children].indexOf(button.parentElement)], from = idea.indexOf('{'); field.value = idea.replace(/[{}]/g, ''); say.textContent = 'Change the marked part, or ask it as it is.';
  field.focus(); field.setSelectionRange(from, idea.indexOf('}') - 1);
});
form.addEventListener('submit', event => { event.preventDefault(); if (!field.value.trim()) return field.focus(); say.textContent = `Looking that up: ${field.value.trim()}`; field.value = ''; });
</script>
```

## Model picker
Which one answers, and what you get for waiting.
> Build the choice between three models in a writing app.
- Each one says what it's good at, how long it takes and what it costs, in words.
- The one you have now is on the button.
- Changing it applies to the next message and says so.
- The names are easy to say out loud.
Avoid: version numbers as names, "Pro" and "Max", a list of twelve.
Done: someone who's never heard of a model picks the right one.
Also: model selector, llm picker
Stage: half 500
Show: #birds
```html
<style>
/*btn*/
/*menu*/
.u-bird { font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-bird > .u-btn { gap: 10px; min-height: 56px; padding-block: 4px 8px; font-size: 1.125rem; anchor-name: --bird; }
.u-bird svg.bird { width: 44px; height: 44px; }
.u-bird .u-menu { max-height: none; position-anchor: --bird; position-area: bottom; justify-self: anchor-center; margin: 8px 0 0; width: min(25rem, 100vw - 32px); }
.u-bird label { position: relative; display: grid; grid-template-columns: 64px 1fr; align-items: center; gap: 0 14px; padding: 10px 14px 12px 8px; border-radius: var(--u-r-control); cursor: pointer; }
.u-bird label .bird { grid-row: span 2; width: 64px; height: 64px; }
.u-bird label b { align-self: end; font-size: 1.375rem; line-height: 1.1; letter-spacing: -.04em; }
.u-bird label span { align-self: start; text-wrap: pretty; }
.u-bird label:hover { background: var(--u-panel); }
.u-bird label:has(:checked) { color: #17191c; background: var(--u-mark); }
.u-bird label:has(:focus-visible) { outline: 3px solid var(--u-ink); outline-offset: -3px; }
.u-bird input { position: absolute; opacity: 0; }
</style>
<div class="u-bird"><button type="button" class="u-btn" popovertarget="birds"></button><div class="u-menu" id="birds" popover role="radiogroup" aria-label="Who answers"></div></div>
<script>
const birds = [
  ['Wren', 'Quick. Good for spelling and short questions. About two seconds, and it’s free', '<path fill="#5b3420" d="M17 33 8 9l15 15z"/><path fill="#a4662f" d="M14 35c0-12 10-19 21-19 9 0 15 6 15 14 0 12-10 19-21 19-9 0-15-6-15-14z"/><path fill="#fbe3c0" d="M27 46c9 0 17-5 20-13 2 11-7 16-18 16z"/><circle cx="42" cy="26" r="2.6" fill="#17191c"/><path fill="#17191c" d="m49 26 10 3-10 3z"/><path d="M28 49v8M34 48v9" stroke="#17191c" stroke-width="2.4"/>'],
  ['Heron', 'Patient. Good for plans and hard sums. About half a minute, 4p an answer', '<path d="M27 40v18M33 39v19" stroke="#17191c" stroke-width="2.4"/><path d="M36 32q-13-3-7-13t3-10" stroke="#5f8fb5" stroke-width="6.5" fill="none"/><path fill="#3d6d94" d="M8 44c5-16 20-20 33-13-2 14-18 20-33 13z"/><circle cx="33" cy="9" r="5.5" fill="#fff"/><path d="M34 5q-11-3-18 2" stroke="#17191c" stroke-width="3" fill="none"/><path fill="#f8b62b" d="m37 7 23 4-23 4z"/><circle cx="34" cy="9" r="1.7" fill="#17191c"/>'],
  ['Owl', 'Well read. Good for long documents, up to 900 pages. About a minute, 20p an answer', '<path fill="#7b1832" d="m13 25 1-18 12 7h12l12-7 1 18v13c0 13-8 20-19 20s-19-7-19-20z"/><path fill="#f7b3ca" d="M23 41q9-6 18 0v8q-9 9-18 0z"/><circle cx="23" cy="25" r="9.5" fill="#fff"/><circle cx="41" cy="25" r="9.5" fill="#fff"/><circle cx="24" cy="25" r="4.2" fill="#17191c"/><circle cx="40" cy="25" r="4.2" fill="#17191c"/><path fill="#f8b62b" d="m32 29 4 6-4 6-4-6z"/>'],
];
const root = document.querySelector('.u-bird'), button = root.querySelector('button'), list = root.querySelector('.u-menu'), draw = art => `<svg class="bird" viewBox="0 0 64 64" style="stroke: none; fill: none" aria-hidden="true">${art}</svg>`;
list.innerHTML = birds.map(([name, text, art], i) => `<label>${draw(art)}<b>${name}</b><span>${text}</span><input type="radio" name="bird" value="${i}" ${i ? '' : 'checked'}></label>`).join('');
const show = said => { const [name, , art] = birds[list.querySelector(':checked').value]; button.innerHTML = `${draw(art)}<span>${name} ${said}</span>`; };
list.addEventListener('change', () => show('answers next')); show('answers');
list.addEventListener('click', event => { if (event.detail && event.target.matches('input')) list.hidePopover(); });
</script>
```

## Approval card
Asks before it does something that can't be undone.
> Build the moment where an assistant wants to text everyone who has a swimming lesson.
- It says exactly what will happen, to how many people, and what it costs.
- The message can be changed right there. The cost follows.
- The button repeats the number, so nobody presses "OK" by habit.
- Saying no is just as easy, and it's asked again every time.
Avoid: "Allow always" as the main button, the details behind a link, a countdown.
Done: nobody texts 214 people by accident.
Also: tool approval, confirm action, human in the loop
Stage: half 540
```html
<style>
/*btn*/
/*talk*/
.u-ok form { padding: 18px 20px 20px; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-ok h3 { margin: 0 0 12px; font-size: 2rem; line-height: .98; font-weight: 850; letter-spacing: -.055em; }
.u-ok textarea { display: block; box-sizing: border-box; width: 100%; field-sizing: content; min-height: calc(3lh + 24px); padding: 10px 14px 12px; font: 1.0625rem/1.45 var(--u-font); color: inherit; background: var(--u-tint, #cde9fc); border: 1px solid; border-radius: var(--u-r-panel) var(--u-r-panel) var(--u-r-panel) 2px; resize: none; }
.u-ok form p { margin: 10px 0 16px; }
.u-ok footer { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-ok u-talk"><p class="me">Tell the parents there’s no swimming on Thursday</p><form><h3>Send this to 214 people?</h3><textarea aria-label="The message" required>Hello from Orrin Pool. There are no lessons this Thursday, 24 December. We’re back on 7 January. Your card won’t be charged.</textarea><p role="status"></p><footer><button class="u-btn main">Text 214 people</button><button type="button" class="u-btn">Don’t send it</button></footer></form></section>
<script>
const root = document.querySelector('.u-ok'), form = root.querySelector('form'), text = root.querySelector('textarea'), say = form.querySelector('p'), people = 214, price = .04;
const show = () => { const parts = Math.max(1, Math.ceil(text.value.length / 160)); say.textContent = `£${(people * parts * price).toFixed(2)}, ${parts > 1 ? `because it’s ${parts} texts long` : `with ${160 - text.value.length} characters to spare`}. A text can’t be taken back.`; };
text.addEventListener('input', show); show();
const end = words => { form.replaceWith(Object.assign(document.createElement('p'), { textContent: words, tabIndex: -1 })); root.lastChild.style.outlineColor = 'transparent'; root.lastChild.focus(); };
form.addEventListener('submit', event => { event.preventDefault(); end(`Sent to ${people} people at ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}. I’ll tell you if any of them bounce.`); });
form.querySelector('[type=button]').addEventListener('click', () => end('Not sent. The text is saved if you want it later.'));
</script>
```

## Agent plan
What it's going to do, step by step, while it does it.
> Build the panel for an assistant that's moving a choir's website.
- Done, doing and still to come look different without colour.
- The step it's on shows how far it is.
- Steps that haven't started can be skipped and put back.
- One button stops everything. It says what state things are left in.
Avoid: a spinner next to every step, "Processing…", a plan that changes without saying so.
Done: you can go and make tea, and stop it before the last step.
Also: task list, to-do list, todo list, steps
Stage: half 520
```html
<style>
/*btn*/
.u-plan { width: min(32rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-plan h3 { margin: 0; font-size: 2rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; }
.u-plan > p { margin: 6px 0 14px; }
.u-plan ol { margin: 0 0 14px; padding: 0; list-style: none; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); overflow: hidden; }
.u-plan li { display: grid; grid-template-columns: 28px 1fr auto; align-items: center; gap: 0 14px; min-height: 40px; padding: 10px 14px 11px 16px; }
.u-plan li + li { border-top: 1px solid var(--u-line); }
.u-plan li > b { font-size: 1.625rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; }
.u-plan li svg { width: 24px; fill: none; stroke: currentColor; stroke-width: 3.5; }
.u-plan li strong { display: block; font-size: 1.125rem; letter-spacing: -.02em; }
.u-plan li.now { color: #17191c; grid-template-columns: 28px 1fr; background: var(--u-mark); border-block: 1px solid; }
.u-plan li.now + li { border-top: 0; }
.u-plan li.now i { grid-column: 2; height: 10px; margin-top: 9px; overflow: hidden; background: var(--u-ground); border: 1px solid; border-radius: 4px; }
.u-plan li.now i::before { content: ""; display: block; height: 100%; background: var(--u-ink); transform: scaleX(var(--n)); transform-origin: 0; }
.u-plan li.skip strong { text-decoration: line-through; text-decoration-thickness: 2px; }
.u-plan li .u-btn { --pad: 11px; min-height: 36px; }
</style>
<section class="u-plan"><h3>Moving the choir’s website</h3><p role="status"></p><ol></ol><button type="button" class="u-btn main"></button></section>
<script>
const steps = [{ do: 'Copy the pages', note: '62 of them' }, { do: 'Copy the recordings', note: '3 were already damaged' }, { do: 'Check every link', note: '', of: 240 }, { do: 'Point the address at the new one', note: 'I’ll ask you first' }, { do: 'Switch off the old one', note: 'It can come back for 30 days' }];
const root = document.querySelector('.u-plan'), list = root.querySelector('ol'), say = root.querySelector('p'), stop = root.querySelector('.main'); let now = 2, count = 118, going = true;
const draw = () => {
  list.innerHTML = steps.map((step, i) => i < now ? `<li><svg viewBox="0 0 24 24" role="img" aria-label="Done"><path d="m3 13 6 6L21 5"/></svg><span><strong>${step.do}</strong>${step.note}</span></li>` : i === now ? `<li class="now" aria-current="step"><b>${i + 1}</b><span><strong>${step.do}</strong><span></span></span><i></i></li>` : `<li class="${step.skip ? 'skip' : ''}"><b>${i + 1}</b><span><strong>${step.do}</strong>${step.skip ? 'Skipped' : step.note}</span><button type="button" class="u-btn" data-i="${i}" aria-label="${step.skip ? 'Put back' : 'Skip'}: ${step.do}">${step.skip ? 'Put back' : 'Skip'}</button></li>`).join(''); tick();
};
const tick = () => {
  const row = list.querySelector('.now'); if (row) { row.querySelector('span span').textContent = steps[now].of ? `${count} of ${steps[now].of}` : 'Waiting for your yes'; row.querySelector('i').style.setProperty('--n', steps[now].of ? count / steps[now].of : 0); }
  const said = going ? `Step ${now + 1} of ${steps.length}. Nothing has changed for visitors yet` : 'Stopped. The old website is still up and nothing is lost'; if (say.textContent !== said) say.textContent = said; stop.textContent = going ? 'Stop' : 'Carry on';
};
list.addEventListener('click', event => { const step = steps[event.target.dataset.i]; if (!step) return; const { i } = event.target.dataset; step.skip = !step.skip; draw(); list.querySelector(`[data-i="${i}"]`).focus(); });
stop.addEventListener('click', () => { going = !going; tick(); });
setInterval(() => { if (!going || !steps[now].of || document.hidden) return; count++; if (count > steps[now].of) { steps[now].note = 'All 240 work'; now++; draw(); } else tick(); }, 350);
draw();
</script>
```

## Context meter
How much it can still keep in mind.
> Build the part of a legal assistant that shows how full the conversation is.
- It's drawn as a box of paper, and it's counted in pages.
- Each thing in it has a colour, a name and its number of pages.
- You can take things out, and the pile gets lower.
- Before it's full it says what will be forgotten first.
Avoid: "78% of context window", a ring that turns red, forgetting without a word.
Done: a lawyer takes out the wrong contract without asking what a token is.
Also: token counter, context window
Stage: 480
```html
<style>
/*btn*/
.u-context-meter { width: min(19rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-context-meter svg.box { display: block; width: 100%; }
.u-context-meter .box path.sheet { stroke-width: 4; }
.u-context-meter h3 { margin: 12px 0 0; font-size: 1.75rem; line-height: 1.05; font-weight: 850; letter-spacing: -.055em; }
.u-context-meter p { margin: 4px 0 10px; }
.u-context-meter ul { margin: 0; padding: 0; list-style: none; border-top: 1px solid; }
.u-context-meter li { display: grid; grid-template-columns: 16px 1fr auto; align-items: center; gap: 10px; min-height: 48px; border-bottom: 1px solid; }
.u-context-meter li i { height: 16px; background: var(--k); border: 1px solid; border-radius: 3px; }
.u-context-meter li .u-btn { --pad: 10px; min-height: 36px; }
</style>
<section class="u-context-meter"><svg class="box" viewBox="0 0 304 172" aria-hidden="true"></svg><h3 role="status"></h3><p></p><ul></ul></section>
<script>
const holds = 500, things = [['The lease', 210, '#2745bd'], ['Old contract', 96, '#f2542d'], ['This conversation', 104, '#f8b62b', true]];
const root = document.querySelector('.u-context-meter'), box = root.querySelector('svg'), list = root.querySelector('ul');
const show = () => {
  const used = things.reduce((sum, [, n]) => sum + n, 0), sheets = things.flatMap(([, n, k]) => Array(Math.round(n / 20)).fill(k));
  box.innerHTML = `${sheets.map((k, i) => `<path class="sheet" stroke="${k}" d="M${18 + i * 37 % 7} ${160 - i * 6}h${262 + i * 23 % 9}"/>`).join('')}<path d="M4 2v166h296V2" fill="none" stroke="#17191c" stroke-width="4"/>`;
  root.querySelector('h3').textContent = `Room for ${holds - used} more pages`; root.querySelector('p').textContent = used > 400 ? 'When it’s full, the start of this conversation goes first.' : `${used} of ${holds} are used.`;
  list.innerHTML = things.map(([name, n, k, stays], i) => `<li style="--k: ${k}"><i></i><span><b>${name}</b>, ${n}</span>${stays ? '' : `<button type="button" class="u-btn" data-i="${i}" aria-label="Take out ${name}">Take out</button>`}</li>`).join('');
};
list.addEventListener('click', event => { const { i } = event.target.dataset; if (i === undefined) return; things.splice(i, 1); show(); });
show();
</script>
```

## Artifact panel
The thing it made, next to the talk about it.
> Build the side panel where an assistant shows the poster it's making.
- The conversation is on one side and the poster on the other. On a phone the poster comes first.
- Every change makes a new version, and the old ones stay.
- A message about a version opens that version.
- It can be printed or copied without the conversation.
Avoid: writing the whole thing again in the chat, one version that keeps changing, a panel that covers what you're typing.
Done: you go back to the pink one in one press.
Also: canvas, preview panel
Stage: wide 600
```html
<style>
/*btn*/
/*talk*/
.u-artifact { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 24rem); gap: clamp(20px, 5vw, 64px); align-items: center; width: 100%; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-artifact .u-talk button:not(.u-btn) { justify-self: start; padding: 0 0 3px; font: 750 1.375rem/1.2 var(--u-font); letter-spacing: -.035em; color: inherit; text-align: left; background: none; border: 0; border-bottom: 2px solid; cursor: pointer; }
.u-artifact .u-talk button[aria-pressed="true"] { border-bottom-width: 6px; padding-bottom: 0; }
.u-artifact aside > svg { display: block; width: 100%; border: 1px solid; box-sizing: border-box; }
.u-artifact footer { display: flex; align-items: center; gap: 6px; margin-top: 12px; }
.u-artifact footer .u-btn { --pad: 14px; }
.u-artifact footer [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-ink); box-shadow: none; }
.u-artifact footer .u-btn:last-child { margin-left: auto; }
@media (max-width: 760px) { .u-artifact { grid-template-columns: 100%; } .u-artifact aside { order: -1; } }
@media print { .u-artifact .u-talk, .u-artifact footer { display: none; } }
</style>
<section class="u-artifact"><div class="u-talk"></div><aside aria-label="The poster"></aside></section>
<script>
const looks = [{ asked: 'Make a poster for the jumble sale', said: 'Here’s the first one', back: '#f8b62b', pot: '#7b1832', size: .74 }, { asked: 'Bigger teapot', said: 'It’s 60% bigger', back: '#f8b62b', pot: '#7b1832', size: 1.18 }, { asked: 'Less mustard', said: 'Now it’s pink', back: '#f78fb3', pot: '#2745bd', size: 1.18 }];
const poster = ({ back, pot, size }) => `<svg viewBox="0 0 300 400" role="img" aria-label="Poster: Jumble sale, Saturday 9 January, 10 until 2, St Olave’s hall"><path fill="${back}" d="M0 0h300v400H0z"/><g font-family="var(--u-font)" fill="#17191c"><text x="16" y="66" font-size="62" font-weight="850" letter-spacing="-4.5">Jumble</text><text x="16" y="116" font-size="62" font-weight="850" letter-spacing="-4.5">sale</text><text x="18" y="364" font-size="19" font-weight="750" letter-spacing="-.5">Saturday 9 January, 10 until 2</text><text x="18" y="386" font-size="16" font-weight="500">St Olave’s hall. Tea is 50p</text></g><g transform="translate(150 236) scale(${size})"><path d="M52-22q44-14 40 18-6 26-44 24" stroke="${pot}" stroke-width="13" fill="none"/><path fill="${pot}" d="M-48-18q-34 0-40-36l-18 4q6 56 58 74z"/><path fill="${pot}" d="M-60-10q8-40 60-40t60 40q8 62-34 74h-52q-42-12-34-74z"/><path fill="#fff" d="M-60-2q60 22 120 0l1 16q-60 22-122 0z"/><path fill="${pot}" d="M-34-50q34-18 68 0zM-8-62a8 8 0 1 1 16 0 8 8 0 0 1-16 0z"/></g></svg>`;
const root = document.querySelector('.u-artifact'), talk = root.querySelector('.u-talk'), aside = root.querySelector('aside');
talk.innerHTML = looks.map(({ asked, said }, i) => `<p class="me">${asked}</p><button type="button" data-i="${i}">${said}</button>`).join('');
aside.innerHTML = `<div></div><footer>${looks.map((_, i) => `<button type="button" class="u-btn" data-i="${i}" aria-label="Version ${i + 1}">${i + 1}</button>`).join('')}<button type="button" class="u-btn">Print it</button></footer>`.replace('<div></div>', '<svg></svg>');
const show = at => { aside.firstChild.outerHTML = poster(looks[at]); for (const button of root.querySelectorAll('[data-i]')) button.ariaPressed = +button.dataset.i === at; };
root.addEventListener('click', event => { const { i } = event.target.dataset; if (i !== undefined) show(+i); else if (event.target.matches('footer .u-btn')) print(); });
show(looks.length - 1);
</script>
```

## Reactions
A one-word answer that doesn't start a new message.
> Build the short answers under a message in a volunteers' chat.
- They're words, like "Thank you" and "On my way", so nobody has to guess what a face means.
- Each one shows who said it.
- Pressing one adds you. Pressing it again takes you away.
- There are six to choose from, and the ones in use come first.
Avoid: three hundred little pictures, a number with no names, a sound for each one.
Done: Bea knows that four people are coming, and which four.
Also: emoji reactions, react
Stage: half 400
```html
<style>
/*btn*/
/*talk*/
.u-reactions .said { padding: 14px 18px 16px; font-size: 1.5rem; line-height: 1.2; font-weight: 700; letter-spacing: -.035em; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-reactions .said b { display: block; margin-bottom: 6px; font-size: 1.0625rem; letter-spacing: 0; }
.u-reactions div { display: flex; flex-wrap: wrap; gap: 6px; }
.u-reactions .u-btn { gap: 7px; --pad: 12px; }
.u-reactions .u-btn img { width: 26px; margin-right: -13px; border: 1px solid var(--u-ink); border-radius: 5px; }
.u-reactions .u-btn img:last-of-type { margin-right: 0; }
.u-reactions .u-btn[aria-pressed="true"] { color: #17191c; background: var(--u-mark); }
.u-reactions .none { background: none; border-style: dashed; border-color: var(--u-ink); box-shadow: none; }
</style>
<section class="u-reactions u-talk"><p class="said"><b>Bea</b>I’ve put the chairs out, all 140 of them. Now I need people to sit on them.</p><div role="group" aria-label="Short answers"></div><p role="status"></p></section>
<script>
/*face-js*/
const faces = { Idris: 16, Nadia: 12, Tom: 20, Femi: 2, You: 8 }, words = { 'On my way': ['Idris', 'Nadia', 'Femi'], 'Thank you': ['Tom'], 'Ha': ['Idris', 'Tom'], 'Yes': [], 'No': [], 'Sorry': [] };
const root = document.querySelector('.u-reactions'), row = root.querySelector('div'), say = root.querySelector('[role=status]'), names = list => list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : list[0];
const order = Object.keys(words).sort((a, b) => words[b].length - words[a].length);
const show = () => { row.innerHTML = order.map(word => `<button type="button" class="u-btn ${words[word].length ? '' : 'none'}" aria-pressed="${words[word].includes('You')}" aria-label="${word}${words[word].length ? `, said by ${names(words[word])}` : ''}">${word}${words[word].map(name => `<img alt="" src="${face(faces[name])}">`).join('')}</button>`).join(''); };
const tell = word => { say.textContent = words[word].length ? `“${word}” from ${names(words[word])}` : `Nobody has said “${word}”`; };
row.addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; const i = [...row.children].indexOf(button), list = words[order[i]], at = list.indexOf('You'); if (at < 0) list.push('You'); else list.splice(at, 1); show(); tell(order[i]); row.children[i].focus(); });
row.addEventListener('pointerover', event => { const button = event.target.closest('button'); if (button) tell(order[[...row.children].indexOf(button)]); });
show(); tell('On my way');
</script>
```

## Answer feedback
Finds out what was wrong, not just that it was.
> Build the question under an answer from a bus company's assistant.
- It asks one thing: did that answer it?
- "Not really" asks what was wrong, with four reasons in plain words.
- Writing more is allowed and never required.
- It says who reads it, and offers the next step: a person.
Avoid: five stars, thumbs with no question, "Thanks for your feedback!" and nothing else.
Done: the bus company learns that its Sunday times are out of date.
Also: thumbs up, thumbs down, message actions, rate this answer
Stage: half 460
```html
<style>
/*btn*/
/*field*/
/*talk*/
.u-right .answer { font-size: 1.375rem; line-height: 1.25; letter-spacing: -.02em; }
.u-right form { padding-top: 14px; border-top: 1px solid; }
.u-right fieldset { margin: 0; padding: 0; border: 0; }
.u-right legend { padding: 0 0 8px; font-weight: 750; }
.u-right fieldset div { display: flex; flex-wrap: wrap; gap: 6px; }
.u-right .u-btn input { position: absolute; opacity: 0; }
.u-right .u-btn:has(:checked) { color: var(--u-on-accent); background: var(--u-accent); box-shadow: none; }
.u-right .u-btn:has(:focus-visible) { outline: 3px solid var(--u-ink); outline-offset: 2px; }
.u-right .more { display: grid; gap: 12px; margin-top: 16px; }
.u-right form:not(:has([value="no"]:checked)) .more { display: none; }
.u-right .more .u-field { width: auto; }
.u-right .more > .u-btn { justify-self: start; }
</style>
<section class="u-right u-talk"><p class="me">When’s the last bus to Whitgate on a Sunday?</p><p class="answer">The last 14 leaves the station at 21:40.</p><form><fieldset><legend>Did that answer it?</legend><div><label class="u-btn"><input type="radio" name="right" value="yes">Yes</label><label class="u-btn"><input type="radio" name="right" value="no" checked>Not really</label></div></fieldset><div class="more"><fieldset><legend>What was wrong?</legend><div><label class="u-btn"><input type="radio" name="why" value="wrong" checked>It’s not true</label><label class="u-btn"><input type="radio" name="why" value="old">It’s out of date</label><label class="u-btn"><input type="radio" name="why" value="other">I asked something else</label><label class="u-btn"><input type="radio" name="why" value="long">It’s too long</label></div></fieldset><button class="u-btn main">Send</button></div></form></section>
<script>
const root = document.querySelector('.u-right'), form = root.querySelector('form'), next = { wrong: 'Shall I ask someone at the depot to check?', old: 'What time does it say at the stop?', other: 'Ask it again in other words, and I’ll try harder.', long: 'In short: 21:40, from the station.' };
const end = text => { const line = Object.assign(document.createElement('p'), { textContent: text, tabIndex: -1 }); line.style.outlineColor = 'transparent'; form.replaceWith(line); line.focus(); };
form.addEventListener('change', event => { if (event.target.value === 'yes') end('Good. Have a nice Sunday.'); });
form.addEventListener('submit', event => { event.preventDefault(); end(`Thanks. Maureen in timetables reads these every morning. ${next[form.why.value]}`); });
</script>
```

## Branch picker
Several answers to one question, all kept.
> Build the way to try again in an assistant that names boats.
- "Another one" adds an answer. The ones before it stay.
- It says which one you're looking at and how many there are.
- Changing the question starts a new set and keeps the old one too.
- The arrow keys move between them.
Avoid: replacing an answer someone liked, a tree nobody can read, tiny "2/3" with no words.
Done: you go back to the second name after seeing five.
Also: versions, regenerate, other replies
Stage: half 420
```html
<style>
/*btn*/
/*talk*/
.u-branches { text-align: left; }
.u-branches .name { min-height: 1.75em; padding: 4px 0 6px; font-size: clamp(3rem, 12vw, 5.25rem); line-height: .86; font-weight: 850; letter-spacing: -.07em; word-spacing: .08em; text-wrap: balance; overflow-wrap: anywhere; }
.u-branches footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.u-branches footer span { min-width: 5.5rem; font-weight: 600; text-align: center; }
.u-branches footer .u-btn:nth-child(-n + 3) { --pad: 11px; }
.u-branches footer .main { margin-left: auto; }
</style>
<section class="u-branches u-talk" aria-label="Names for a boat"><p class="me">What should we call the boat? It leaks a bit</p><p class="name" aria-live="polite"></p><footer><button type="button" class="u-btn" aria-label="The one before"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><span></span><button type="button" class="u-btn" aria-label="The next one"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button><button type="button" class="u-btn main">Another one</button></footer></section>
<script>
const ideas = ['Mostly Harbour', 'Second Bucket', 'Damp Hope', 'Bail Money', 'Still Here', 'Wet Weather Friend', 'Not Today, Sea'], root = document.querySelector('.u-branches'), [back, next, more] = root.querySelectorAll('footer button');
let count = 3, at = 1;
const show = () => { root.querySelector('.name').textContent = ideas[at]; root.querySelector('footer span').textContent = `${at + 1} of ${count}`; back.disabled = at === 0; next.disabled = at === count - 1; more.disabled = count === ideas.length; };
const go = by => { at = Math.max(0, Math.min(count - 1, at + by)); show(); };
back.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
more.addEventListener('click', () => { count++; at = count - 1; show(); });
root.addEventListener('keydown', event => { const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key]; if (by) { event.preventDefault(); go(by); } });
show();
</script>
```

## Conversation list
Everything you've talked about, easy to find again.
> Build the list of past conversations in an assistant for a small garage.
- They're grouped by when, with the last thing said under each name.
- Names can be changed in place, because the first ones are never right.
- Deleting can be undone in the same spot.
- Searching looks inside the conversations, not only at the names.
Avoid: "New chat" ten times, three dots on every row, deleting for good on one press.
Done: you find the clutch conversation by typing "clutch", even though it's called "Mrs Pike's van".
Also: chat history, thread list, inbox
Stage: 560
```html
<style>
/*btn*/
/*field*/
.u-chats { width: min(20rem, 100%); overflow: hidden; font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-chats header { padding: 12px; border-bottom: 1px solid; }
.u-chats > div { height: 24.5rem; overflow: auto; }
.u-chats h3 { margin: 0; padding: 14px 16px 4px; font-size: 1rem; }
.u-chats ul { margin: 0; padding: 0; list-style: none; }
.u-chats li { display: flex; flex-wrap: wrap; align-items: center; gap: 0 6px; }
.u-chats .open { flex: 0 0 100%; min-width: 0; padding: 8px 16px 10px; font: inherit; color: inherit; text-align: left; background: none; border: 0; outline-offset: -4px; cursor: pointer; }
.u-chats .open :is(b, span) { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.u-chats .open b { font-size: 1.125rem; letter-spacing: -.02em; }
.u-chats li:hover { background: var(--u-panel); }
.u-chats li:has([aria-current]) { color: #17191c; background: var(--u-mark); }
.u-chats li > .u-btn { --pad: 11px; min-height: 36px; margin-bottom: 12px; }
.u-chats .open + .u-btn { margin-left: 16px; }
.u-chats li:not(:has([aria-current]), .gone) > .u-btn { display: none; }
.u-chats li.gone { justify-content: space-between; padding: 8px 8px 8px 16px; }
.u-chats li.gone .u-btn { margin: 0; }
.u-chats li .u-input { width: calc(100% - 20px); margin: 8px 10px; }
.u-chats p { margin: 0; padding: 16px; }
</style>
<nav class="u-chats" aria-label="Conversations"><header><input class="u-input" type="search" placeholder="Search" aria-label="Search conversations"></header><div></div></nav>
<script>
const all = [{ when: 'Today', name: 'Mrs Pike’s van', last: 'So it’s the clutch after all.' }, { when: 'Today', name: 'Parts for the 2009 Fiesta', last: 'The left one is £14 cheaper.' }, { when: 'Last week', name: 'Letter about the unpaid bill', last: 'Make it sound less angry.' }, { when: 'Last week', name: 'Christmas opening hours', last: 'Shut from the 24th to the 3rd.' }, { when: 'November', name: 'What’s that smell', last: 'It was the heater. Mice.' }, { when: 'November', name: 'Names for the new dog', last: 'Gasket it is.' }];
const root = document.querySelector('.u-chats'), list = root.querySelector('div'), search = root.querySelector('input'); let now = all[0], naming;
const show = () => {
  const find = search.value.trim().toLowerCase(), some = all.filter(({ name, last }) => `${name} ${last}`.toLowerCase().includes(find)); list.replaceChildren(); let when, group;
  for (const one of some) {
    if (one.when !== when) { when = one.when; group = document.createElement('ul'); list.append(Object.assign(document.createElement('h3'), { textContent: when }), group); }
    const row = document.createElement('li'); group.append(row);
    if (one.gone) { row.className = 'gone'; row.append(`“${one.name}” is gone`, button('Undo', () => { one.gone = false; show(); })); continue; }
    if (naming === one) { const field = Object.assign(document.createElement('input'), { className: 'u-input', value: one.name, ariaLabel: 'New name' }); const done = keep => { if (naming !== one) return; naming = null; if (keep && field.value.trim()) one.name = field.value.trim(); show(); list.querySelector('[aria-current]')?.focus(); }; field.addEventListener('keydown', event => { if (event.key === 'Enter') done(true); if (event.key === 'Escape') done(false); }); field.addEventListener('blur', () => done(true)); row.append(field); field.select(); continue; }
    const open = document.createElement('button'); open.type = 'button'; open.className = 'open'; open.append(Object.assign(document.createElement('b'), { textContent: one.name }), Object.assign(document.createElement('span'), { textContent: one.last })); if (one === now) open.ariaCurrent = 'true';
    open.addEventListener('click', () => { now = one; show(); list.querySelector('[aria-current]').focus(); });
    row.append(open, button('Rename', () => { naming = one; show(); }), button('Delete', () => { one.gone = true; show(); list.querySelector('.gone .u-btn').focus(); }));
  }
  if (!some.length) list.append(Object.assign(document.createElement('p'), { textContent: `Nothing about “${search.value.trim()}”. Try the name of the car.` }));
};
const button = (text, act) => { const one = Object.assign(document.createElement('button'), { type: 'button', className: 'u-btn', textContent: text }); one.addEventListener('click', act); return one; };
search.addEventListener('input', show); show();
</script>
```

## Voice mode
Talking out loud, with something to look at.
> Build the screen for talking to an assistant in a zoo's app.
- You can see whether it's listening, working or speaking, from the other side of the room.
- What you said and what it says are also written down.
- Pressing the button while it speaks interrupts it at once.
- The microphone is only on while it says "Listening".
Avoid: a glowing ball, a voice with no text, having to wait until it has finished.
Done: a child asks when the penguins eat, and interrupts the answer.
Also: voice chat, orb, speaking
Stage: half 540
```html
<style>
/*btn*/
.u-parrot { display: grid; justify-items: center; width: min(30rem, 100%); font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); text-align: center; }
.u-parrot > svg { width: 236px; max-width: 80%; overflow: visible; }
.u-parrot .bird { transform-origin: 130px 214px; transition: rotate .3s ease-out; }
.u-parrot[data-now="listening"] .bird { rotate: -9deg; }
.u-parrot[data-now="working"] .eye { transform: translate(3px, -3px); }
.u-parrot .jaw { transform-origin: 84px 106px; rotate: calc(var(--open, 0) * -26deg); }
.u-parrot h3 { margin: 6px 0 4px; font-size: 2.5rem; line-height: 1; font-weight: 850; letter-spacing: -.06em; }
.u-parrot p { min-height: 2.8em; max-width: 25rem; margin: 0 0 14px; font-size: 1.1875rem; text-wrap: balance; }
.u-parrot .main { min-width: 11rem; min-height: 54px; font-size: 1.125rem; }
</style>
<section class="u-parrot" data-now="ready"><svg viewBox="0 0 240 244" role="img" aria-label="A green parrot"><g class="bird"><path fill="#2745bd" d="m118 196-12 48h20l6-26 4 26h18l6-52z"/><path fill="#16794a" d="M124 28c42 0 66 32 66 76 0 58-26 108-66 108-38 0-62-38-62-88 0-54 22-96 62-96z"/><path fill="#c8dc4b" d="M78 122c8 6 20 8 30 4 10 34 4 60-4 84-26-14-34-52-26-88z"/><path fill="#0c4329" d="M150 104c34 26 34 78-10 102-26-28-28-80 10-102z"/><path fill="#f2542d" d="M84 44c12-14 32-20 52-14-8 16-30 26-54 22z"/><path fill="#fff" d="M72 76c2-18 18-26 32-20 14 7 14 32 0 40-12 6-30 0-32-20z"/><circle class="eye" cx="98" cy="74" r="7" fill="#17191c"/><path class="jaw" fill="#17191c" d="M84 104q-20 0-26 18 18 6 30-8z"/><path fill="#f8b62b" d="M78 64q-42 0-46 48 16-14 34-10 14 2 20-10z"/></g><path d="M30 214h184" stroke="#7a4a2c" stroke-width="12" stroke-linecap="round"/><path d="M106 206v14m12-14v14m20-14v14m12-14v14" stroke="#17191c" stroke-width="6" stroke-linecap="round"/></svg><h3 role="status">Ask me something</h3><p>I know every animal here, and when it eats.</p><button type="button" class="u-btn main">Talk</button></section>
<script>
const root = document.querySelector('.u-parrot'), title = root.querySelector('h3'), words = root.querySelector('p'), button = root.querySelector('button'); let run = 0;
const wait = ms => new Promise(done => setTimeout(done, ms));
const state = (now, heading, press) => { root.dataset.now = now; title.textContent = heading; button.textContent = press; if (now !== 'speaking') root.style.setProperty('--open', 0); };
// Stand-in for the microphone and the server: one question and one answer.
const asked = 'When do the penguins eat?', answer = 'At eleven and at half past two. Stand on the left, by the rocks. The one called Kevin throws his fish back.';
const speak = async (text, mine) => {
  if ('speechSynthesis' in window) { speechSynthesis.cancel(); speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(text), { lang: 'en-GB', rate: 1.05 })); }
  words.textContent = ''; for (const word of text.split(' ')) { if (run !== mine) return; words.append(`${word} `); for (const open of [1, .3, .8, 0].slice(0, 2 + word.length / 3)) { if (run === mine) root.style.setProperty('--open', open); await wait(85); } }
};
button.addEventListener('click', async () => {
  const mine = ++run; if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (root.dataset.now === 'listening') return state('ready', 'Ask me something', 'Talk');
  state('listening', 'Listening', 'Stop'); words.textContent = ''; for (const word of asked.split(' ')) { await wait(330); if (run !== mine) return; words.append(`${word} `); }
  await wait(700); if (run !== mine) return; state('working', 'Let me think', 'Interrupt'); await wait(1100); if (run !== mine) return;
  state('speaking', 'Squawk', 'Interrupt'); await speak(answer, mine); if (run === mine) state('ready', 'Anything else?', 'Talk');
});
addEventListener('pagehide', () => window.speechSynthesis?.cancel());
</script>
```

## Memory list
What it remembers about you, and how to make it forget.
> Build the page that shows what a cooking helper's remembered about somebody.
- Each thing's a whole sentence, with when you said it.
- What it worked out by itself is marked, and you can say whether it's true.
- Forget something and it's crossed out. You can put it back while you're still here.
- One switch stops it picking up anything new.
Avoid: "personalisation data", a page you can only reach through settings, forgetting that needs an email.
Done: it's stopped thinking Marnie doesn't like onions.
Also: saved facts, what it knows about you, personalisation, user memory, forget
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-memory { --w: 33rem; } .u-memory h3 { font-size: 2.125rem; } .u-memory ul { margin-top: 12px; border-bottom: 1px solid; } .u-memory li { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 4px 14px; min-height: 76px; padding: 10px 0; border-top: 1px solid; } .u-memory li b { font-size: 1.125rem; line-height: 1.25; font-weight: 750; letter-spacing: -.02em; } .u-memory li span { display: block; } .u-memory mark { padding: 1px 6px 2px; font-weight: 700; color: #17191c; background: #f8b62b; border-radius: 4px; } .u-memory .gone b { text-decoration: line-through 2px; opacity: .6; } .u-memory .do { display: flex; gap: 6px; } .u-memory label { display: flex; align-items: center; gap: 12px; margin-top: 16px; font-weight: 650; } @media (max-width: 26rem) { .u-memory h3 { font-size: 1.75rem; min-height: 2.2em; } .u-memory .guess { grid-template-columns: 1fr; } .u-memory .guess .u-btn { flex: 1; } }
</style>
<section class="u-box u-memory"><h3 role="status"></h3><ul></ul><label><input type="checkbox" role="switch" class="u-switch" checked><span></span></label></section>
<script>
const facts = [{ text: 'You don’t eat fish', from: 'You said so on 4 March' }, { text: 'There are five of you on Sundays', from: 'You said so in June' }, { text: 'You can’t get coriander in Dent', from: 'You’ve said so twice' }, { text: 'You don’t like onions', from: 'because you left them out of the soup', guess: true }], root = document.querySelector('.u-memory'), list = root.querySelector('ul'), learn = root.querySelector('input'), number = ['nothing', 'one thing', 'two things', 'three things', 'four things'];
const show = (i = -1) => { root.querySelector('h3').textContent = `It knows ${number[facts.filter(f => !f.gone).length]} about you`; list.innerHTML = facts.map((f, n) => `<li class="${f.gone ? 'gone' : f.guess ? 'guess' : ''}"><div><b>${f.text}</b><span>${f.gone ? 'Forgotten.' : f.guess ? `<mark>A guess</mark> ${f.from}` : f.from}</span></div><div class="do">${(f.gone ? ['Put it back'] : f.guess ? ['It’s true', 'It isn’t'] : ['Forget it']).map(t => `<button type="button" class="u-btn" data-n="${n}">${t}</button>`).join('')}</div></li>`).join(''); learn.nextElementSibling.textContent = learn.checked ? 'Remember new things' : 'It won’t pick up anything new'; list.children[i]?.querySelector('button').focus(); };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const f = facts[b.dataset.n]; if (b.textContent === 'It’s true') { f.guess = false; f.from = 'You said it was true just now'; } else f.gone = !f.gone; show(+b.dataset.n); }); learn.addEventListener('change', () => show()); show();
</script>
```

## Hand over to a person
When it's out of its depth, and somebody real picks it up.
> Build the moment a washing machine firm's helper gives up and fetches Priya.
- It says who you're getting, how long it'll be and how many are in front.
- What you've already said goes with you, so you don't say it again. You can put it right first.
- You can be rung instead of waiting.
- When she's there the heading says so, and her first question's the next one, not the first one.
Avoid: "an agent will be with you shortly", starting again from your name, pretending the helper's a person.
Done: she's asked about the drawer, because she already knew about the filter.
Also: live agent, escalate, talk to a human, transfer, customer support, queue
Stage: 660
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-human h3 { font-size: 2rem; } .u-human .soon { min-height: 1.4em; } .u-human .line { display: flex; align-items: end; gap: 6px; height: 84px; margin: 12px 0 14px; border-bottom: 3px solid; } .u-human .line img { display: block; width: 52px; height: 52px; border: 2px solid #17191c; border-radius: 50%; transition: opacity .3s, width .3s; } .u-human .line .her { width: 78px; height: 78px; margin-right: auto; border-radius: 12px 12px 0 0; border-bottom: 0; } .u-human .line .went { width: 0; opacity: 0; border-width: 0; } .u-human .line img:last-child { margin: 0 4px 4px 0; box-shadow: 0 0 0 4px #f8b62b; } .u-human .notes { padding: 12px; color: #17191c; background: #fffaf0; border: 2px solid; border-radius: 10px; } .u-human .notes > b { display: block; margin-bottom: 6px; } .u-human .notes input { min-height: 40px; margin-top: 5px; } .u-human .notes p { font-size: 1.125rem; font-weight: 600; } .u-human > .u-btn { width: 100%; margin-top: 12px; } @media (prefers-reduced-motion: reduce) { .u-human img { transition: none; } }
</style>
<section class="u-box u-human"><h3 role="status"></h3><p class="soon"></p><div class="line"><img class="her" alt="Priya" width="78" height="78"><img alt="Somebody waiting" width="52" height="52"><img alt="Somebody waiting" width="52" height="52"><img alt="You" width="52" height="52"></div><div class="notes"></div><button type="button" class="u-btn"></button></section>
<script>
/*face-js*/
const root = document.querySelector('.u-human'), [her, first, second, me] = root.querySelectorAll('img'), notes = root.querySelector('.notes'), button = root.querySelector('button'); let ahead = 2, ring = false;
her.src = face(7); first.src = face(3); second.src = face(6); me.src = face(4); const ask = () => { notes.innerHTML = `<b>She’ll have this in front of her</b>${['It’s the WM200', 'It leaks from the front', 'I’ve cleaned the filter'].map((t, i) => `<input class="u-input" value="${t}" aria-label="Thing ${i + 1} you’ve told us">`).join('')}`; };
const show = () => { const here = ahead < 0; root.querySelector('h3').textContent = here ? 'Priya’s here' : ring ? 'She’ll ring you' : ['You’re next', 'One in front of you', 'Two in front of you'][ahead]; root.querySelector('.soon').textContent = here ? 'She’s read what you said.' : ring ? '07700 900142, in about four minutes. You can shut this.' : ['Priya, any second now.', 'Priya, in about two minutes.', 'Priya, in about four minutes.'][ahead]; first.classList.toggle('went', ahead < 2); second.classList.toggle('went', ahead < 1); button.textContent = here ? 'Start again' : ring ? 'I’ll wait instead' : 'Ring me instead'; };
const next = () => { if (!ring) ahead--; if (ahead < 0) { const model = notes.querySelector('input').value; notes.innerHTML = '<b>Priya</b><p></p>'; notes.lastChild.textContent = `Hello. ${model.replace(/\.$/, '')}, and it’s leaking. Is there water in the soap drawer?`; } else setTimeout(next, 4e3); show(); };
button.addEventListener('click', () => { if (ahead < 0) { ahead = 2; ask(); setTimeout(next, 4e3); } else ring = !ring; show(); }); ask(); show(); setTimeout(next, 4e3);
</script>
```

## Rewrite options
Shorter, plainer or kinder, and you can see what's changed.
> Build the part of a neighbour's email that offers to put it another way.
- Your words stay in the box until you choose something else.
- What's gone is crossed out, and what's new is marked. You never have to spot the difference.
- It counts the words, before and after.
- Keep the new one or put yours back. Nothing's sent.
Avoid: a sparkle, "Improve", swapping your words without showing you, six tones of voice.
Done: Bill's got his ladder back.
Also: tone changer, rephrase, improve writing, summarise, make it shorter
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-rewrite { --w: 32rem; } .u-rewrite h3 { font-size: 2rem; } .u-rewrite .text { min-height: 196px; margin: 12px 0; padding: 16px 18px; font-size: 1.1875rem; line-height: 1.5; color: #17191c; background: #fffaf0; border: 2px solid; border-radius: 10px; text-wrap: wrap; } .u-rewrite del { opacity: .55; } .u-rewrite ins { padding: 1px 3px 2px; font-weight: 700; text-decoration: none; background: #f8b62b; border-radius: 3px; } .u-rewrite div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-rewrite div + div { grid-template-columns: 1fr 1fr; margin-top: 14px; } .u-rewrite .u-btn { --pad: 6px; } @media (max-width: 26rem) { .u-rewrite .text { min-height: 300px; } }
</style>
<section class="u-box u-rewrite"><h3 role="status"></h3><p class="text"></p><div role="group" aria-label="Put it another way"></div><div><button type="button" class="u-btn main">Keep this one</button><button type="button" class="u-btn">Put mine back</button></div></section>
<script>
const mine = 'I am writing to ask whether it might at some point be possible for you to return the ladder that you borrowed from me in the spring.', ways = { Shorter: 'Can I have the ladder that you borrowed in the spring?', Plainer: 'Please could you return the ladder that you borrowed from me in the spring.', Kinder: 'I am writing to ask whether it might at some point be possible for you to return the ladder that you borrowed from me in the spring. There’s no rush. I hope the roof’s all right.' }; // A real one would ask the model for these.
const root = document.querySelector('.u-rewrite'), box = root.querySelector('.text'), [pick, end] = root.querySelectorAll('div'), [keep, back] = end.children, count = t => t.split(' ').length; let now = mine, way = 'Shorter'; pick.innerHTML = Object.keys(ways).map(w => `<button type="button" class="u-btn">${w}</button>`).join('');
// The longest run of words the two have in common stays. Everything else is crossed out or marked.
const compare = (a, b) => { const t = [...Array(a.length + 1)].map(() => Array(b.length + 1).fill(0)), out = []; for (let i = a.length; i--;) for (let j = b.length; j--;) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]); let i = 0, j = 0; const add = (tag, word) => out.at(-1)?.tag === tag ? out.at(-1).words.push(word) : out.push({ tag, words: [word] }); while (i < a.length || j < b.length) if (a[i] === b[j]) { add('', a[i++]); j++; } else if (j >= b.length || (i < a.length && t[i + 1][j] >= t[i][j + 1])) add('del', a[i++]); else add('ins', b[j++]); return out; };
const show = () => { const next = way && ways[way]; box.replaceChildren(...compare(now.split(' '), (next || now).split(' ')).flatMap(({ tag, words }) => { const e = tag ? document.createElement(tag) : document.createTextNode(''); e.textContent = words.join(' '); return [e, ' ']; })); root.querySelector('h3').textContent = next ? `${count(next)} words, not ${count(now)}` : now === mine ? 'What you wrote' : 'What you’ll send'; [...pick.children].forEach(b => { b.ariaPressed = b.textContent === way; }); keep.disabled = !next; back.disabled = !next && now === mine; };
pick.addEventListener('click', event => { if (event.target.matches('button')) { now = mine; way = way === event.target.textContent ? '' : event.target.textContent; show(); } }); keep.addEventListener('click', () => { now = ways[way]; way = ''; show(); }); back.addEventListener('click', () => { now = mine; way = ''; show(); }); show();
</script>
```

## Symbol board
Press the pictures and it says the sentence.
> Build the talking board for a six-year-old who doesn't speak, on the family tablet.
- Each picture says its word when it's pressed, and one button says the whole sentence.
- Pictures never move, because hands learn where they are.
- People are yellow, doing words are green, things are orange.
- In one-button mode it steps through the rows by itself, so a single switch is enough.
Avoid: pictures that shuffle, a keyboard, a baby voice, shrinking everything to fit more in.
Done: the first sentence is "I want more biscuit".
Also: AAC, communication board, talking board, speech board, switch access, picture exchange
Stage: half 680
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-say { --w: 31rem; } .u-say .line { display: flex; align-items: center; gap: 4px; min-height: 92px; padding: 6px 10px; overflow-x: auto; color: #17191c; background: #fff; border: 3px solid #17191c; border-radius: 12px; } .u-say .line.now { background: #fff3c4; } .u-say .line li { flex: none; width: 66px; font-weight: 750; line-height: 1.1; text-align: center; } .u-say .line svg { width: 44px; margin: 0 auto 2px; } .u-say .line .none { width: auto; padding-left: 6px; font-weight: 500; text-align: left; } .u-say .acts, .u-say .board { display: grid; gap: 8px; margin-top: 8px; } .u-say .acts { grid-template-columns: 2fr 1fr; } .u-say .board { grid-template-columns: repeat(4, 1fr); } .u-say .board button { padding: 8px 2px 9px; font: 750 1.0625rem/1.1 var(--u-font); color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 12px; cursor: pointer; } .u-say .board button:active { translate: 0 2px; } .u-say .board svg { width: min(62px, 82%); margin: 0 auto 4px; } .u-say .here { outline: 5px solid #2f55e0; outline-offset: 1px; } .u-say label { display: flex; justify-content: space-between; align-items: center; margin-top: 14px; font-weight: 650; } .u-say .only { width: 100%; min-height: 64px; margin-top: 10px; font-size: 1.25rem; }
</style>
<section class="u-box u-say"><ol class="line" aria-label="Your sentence" aria-live="polite"></ol><div class="acts"><button type="button" class="u-btn main">Say it</button><button type="button" class="u-btn">Take one off</button></div><div class="board"></div><label>One button does everything<input type="checkbox" class="u-switch" role="switch"></label><button type="button" class="u-btn main only" hidden>Press when it’s blue</button></section>
<script>
const people = '#ffd84d', doing = '#a9d66b', like = '#8ecbf5', things = '#fbb164', other = '#f9b6cb', who = (x, k) => `<circle cx="${x}" cy="17" r="10" fill="${k}"/><path fill="${k}" d="M${x - 14} 55q0-24 14-24t14 24z"/>`;
const words = [['I', people, who(30, '#fff') + '<path fill="#fff" d="M47 55V43q0-6-6-6H30"/><circle cx="28" cy="38" r="4.5" fill="#f2542d"/>'], ['want', doing, '<path fill="#fff" d="M15 55V38l-6-8q2-5 7-2l5 5V15q6-4 8 1v11-14q6-4 8 1v14-9q6-3 7 2v10-4q6-2 6 3-1 15-9 25z"/>'], ['more', like, '<path stroke-width="10" d="M30 11v38M11 30h38"/>'], ['biscuit', things, '<path fill="#d6a56c" d="M36 9q0 9 8 8 0 8 8 7A23 23 0 1 1 36 9z"/><path stroke-width="7" d="M22 24v.1M33 33v.1M21 41v.1M41 42v.1"/>'], ['you', people, who(15, '#fff') + who(46, '#f2542d') + '<path d="M19 42h13"/>'], ['like', doing, '<path fill="#f2542d" d="M30 53Q6 36 8 22q3-12 13-11 7 1 9 8 3-7 10-8 11 0 12 12 0 14-22 30z"/>'], ['big', like, '<path fill="#fff" d="M7 7h33v47H7z"/><path fill="#fff" d="M46 41h9v13h-9z"/>'], ['drink', things, '<path fill="#fff" d="M14 19h32l-5 36H19z"/><path fill="#2f55e0" d="M16 33h28l-3 22H19z"/><path d="m32 19 5-14h10"/>'], ['not', other, '<path stroke="#b0300c" stroke-width="10" d="m13 13 34 34m0-34L13 47"/>'], ['go', doing, '<path fill="#fff" d="M6 22h23V9l25 21-25 21V38H6z"/>'], ['all done', other, '<path stroke="#125f3a" stroke-width="10" d="m9 32 14 14 28-31"/>'], ['outside', things, '<circle cx="47" cy="13" r="8" fill="#ffe7a1"/><path d="M23 36v19"/><path fill="#16794a" d="M23 7q18 1 16 17 1 15-16 15T7 24Q5 8 23 7z"/>']];
const root = document.querySelector('.u-say'), line = root.querySelector('.line'), acts = [...root.querySelectorAll('.acts button')], board = root.querySelector('.board'), one = root.querySelector('input'), only = root.querySelector('.only'), draw = art => `<svg viewBox="0 0 60 60" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`; let said = [], row = 0, col = -1, idle = 0, timer;
const speak = text => { if (!window.speechSynthesis || !text) return; speechSynthesis.cancel(); const voice = new SpeechSynthesisUtterance(text); voice.lang = 'en-GB'; voice.rate = .9; speechSynthesis.speak(voice); };
const show = () => { line.classList.remove('now'); line.innerHTML = said.map(i => `<li>${draw(words[i][2])}${words[i][0]}</li>`).join('') || '<li class="none">Press a picture</li>'; line.scrollLeft = line.scrollWidth; acts.forEach(b => { b.disabled = !said.length; }); };
board.innerHTML = words.map(([word, k, art], i) => `<button type="button" data-i="${i}" style="--k: ${k}">${draw(art)}${word}</button>`).join('');
board.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { said.push(+b.dataset.i); speak(words[b.dataset.i][0]); show(); } });
acts[0].addEventListener('click', () => { speak(said.map(i => words[i][0]).join(' ')); line.classList.add('now'); }); acts[1].addEventListener('click', () => { said.pop(); show(); });
const rows = [acts, ...[0, 4, 8].map(at => [...board.children].slice(at, at + 4))], light = () => { root.querySelectorAll('.here').forEach(b => b.classList.remove('here')); if (one.checked) (col < 0 ? rows[row] : [rows[row][col]]).forEach(b => b.classList.add('here')); };
const step = () => { if (col < 0) row = (row + 1) % 4; else if (++idle > 8) { col = -1; idle = 0; } else col = (col + 1) % rows[row].length; light(); }, run = () => { clearInterval(timer); if (one.checked) timer = setInterval(step, 1100); light(); };
only.addEventListener('click', () => { if (col < 0) col = 0; else { rows[row][col].click(); col = -1; row = 1; } idle = 0; run(); });
one.addEventListener('change', () => { only.hidden = !one.checked; row = 1; col = -1; run(); }); said = [0, 1]; show();
</script>
```
