---
title: Paper
order: 38
group: Reading and media
intro: Things people already know how to hold. Borrow the shape and they know what it's for before they've read a word.
ink: pink
cover: tear-off-calendar 460
---

## Till receipt
It comes out of the slot, a line at a time.
> Build the receipt a corner shop's till shows and emails.
- It feeds out of the slot when you ask for it.
- What you bought is in the words the shop uses, not stock codes.
- The total is the biggest thing on it.
- The torn edge is at the bottom, where it was torn.
Avoid: a table with borders, "Transaction ID", eleven lines about tax.
Done: you can check it on the way to the car.
Also: receipt, proof of purchase, sales slip
Stage: 540
```html
<style>
/*kit*/
/*btn*/
.u-receipt { --w: 18rem; text-align: center; } .u-receipt > i { display: block; position: relative; z-index: 1; height: 24px; background: #17191c; border-radius: 6px; } .u-receipt .out { overflow: hidden; margin: -12px 14px 14px; } .u-receipt .paper { animation: feed 1.4s steps(12); } @keyframes feed { from { transform: translateY(-100%); } } .u-receipt .slip { padding: 34px 16px 14px; color: #17191c; background: #fff; } .u-receipt li { display: flex; justify-content: space-between; gap: 12px; padding: 3px 0; text-align: left; } .u-receipt ul { margin: 12px 0; padding: 8px 0; border-block: 2px dashed #17191c; } .u-receipt .slip > b { display: block; font-size: 3rem; line-height: 1; font-weight: 850; letter-spacing: -.06em; } .u-receipt p { margin-top: 12px; }
</style>
<section class="u-box u-receipt"><i></i><div class="out"></div><button type="button" class="u-btn">Print another</button></section>
<script>
const till = document.querySelector('.u-receipt'), items = [['Milk, two pints', 1.3], ['Six eggs', 2.1], ['Candles, 8', 3.5], ['Candles, 72 more', 9]], pounds = n => `£${n.toFixed(2)}`;
const print = () => { till.querySelector('.out').innerHTML = `<div class="paper"><div class="slip"><h3>The Corner</h3>Mill Lane, since 1974<ul>${items.map(([name, cost]) => `<li><span>${name}</span><span>${pounds(cost)}</span></li>`).join('')}</ul><b>${pounds(items.reduce((sum, [, cost]) => sum + cost, 0))}</b>paid by card at 17:52<p>Joyce served you. She says happy birthday to your nan.</p></div><svg height="9" aria-hidden="true"><pattern id="teeth" width="12" height="9" patternUnits="userSpaceOnUse"><path fill="#fff" d="M0 0h12L6 9z"/></pattern><rect width="100%" height="9" fill="url(#teeth)"/></svg></div>`; };
till.querySelector('button').addEventListener('click', print); print();
</script>
```

## Postcard
Turn it over and there's somebody's writing.
> Build the postcard for an app that prints and posts holiday photos.
- The front is all picture. The back is all words.
- Pressing it turns it over, the way you would in your hand.
- The address goes on ruled lines, and the stamp is where stamps go.
- What you type is what gets printed.
Avoid: a form with a preview next to it, handwriting fonts, a border round everything.
Done: somebody's nan puts it on the fridge.
Also: greetings card, flip card photo, e-card, holiday card
Stage: half 440
```html
<style>
/*kit*/
.u-card-post { --w: 27rem; } .u-card-post > button { display: block; width: 100%; aspect-ratio: 3 / 2; padding: 0; overflow: hidden; font: inherit; text-align: left; color: #17191c; background: #fffaf0; border: 1px solid #17191c; border-radius: 4px; box-shadow: 4px 4px 0 #17191c; cursor: pointer; } .u-card-post .back { display: grid; grid-template-columns: 1.15fr 1fr; height: 100%; padding: clamp(10px, 3.4vw, 18px); } .u-card-post .back > * { font-size: clamp(.9375rem, 3.9vw, 1.0625rem); } .u-card-post .back > :first-child { padding-right: 12px; line-height: 1.35; border-right: 2px solid #17191c; } .u-card-post .to { display: grid; align-content: end; padding-left: 12px; } .u-card-post .to svg { width: 52px; margin: 0 0 auto auto; } .u-card-post .to span { padding-top: 5px; border-bottom: 1px solid #17191c; white-space: nowrap; } .u-card-post p { margin-top: 14px; text-align: center; }
</style>
<section class="u-box u-card-post"><button type="button" aria-live="polite"></button><p>Press the card to turn it over</p></section>
<script>
const front = '<svg viewBox="0 0 360 240" role="img" aria-label="A beach with a striped windbreak. It says Skegness" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#8ecbf5" stroke="none" d="M0 0h360v150H0z"/><circle cx="296" cy="52" r="26" fill="#f8b62b"/><path fill="#2f55e0" d="M-4 118h370v40H-4z"/><path fill="#f4d9a0" d="M-4 150q90-14 180 0t190-4v100H-4z"/><g><path fill="#fff" d="M30 160h100v44H30z"/><path fill="#f2542d" d="M30 160h20v44H30zM70 160h20v44H70zM110 160h20v44h-20z"/><path d="M30 152v66M130 152v66"/></g><path fill="#fff" d="M258 178h52l-26 46z"/><circle cx="272" cy="168" r="15" fill="#f78fb3"/><circle cx="296" cy="168" r="15" fill="#fffaf0"/><path fill="none" d="M182 40q10-12 20 0 10-12 20 0M120 66q8-10 16 0 8-10 16 0"/><text x="180" y="120" text-anchor="middle" textLength="318" lengthAdjust="spacingAndGlyphs" style="font: 850 70px var(--u-font); paint-order: stroke; stroke-width: 9px; fill: #fff">Skegness</text></svg>', back = '<span class="back"><span>Rained Monday. Rained Tuesday. Wednesday a gull had Dad’s pasty. Best holiday yet. Mo x</span><span class="to"><svg viewBox="0 0 52 60" stroke="#17191c" stroke-width="2.5"><path fill="#f8b62b" d="M2 2h48v56H2z"/><path fill="#fff" d="M12 38q0-20 14-20t14 20z"/><path d="M8 38h36M22 28h.1M30 28h.1"/></svg><span>Priya Shah</span><span>4 Mill Lane</span><span>Leeds LS6</span></span></span>';
const card = document.querySelector('.u-card-post button'), still = matchMedia('(prefers-reduced-motion: reduce)'); let over = false; card.innerHTML = front;
const swing = (a, b) => still.matches ? null : card.animate({ transform: [a, b].map(d => `perspective(1100px) rotateY(${d}deg)`) }, 160).finished;
card.addEventListener('click', async () => { await swing(0, 90); over = !over; card.innerHTML = over ? back : front; swing(-90, 0); });
</script>
```

## Envelope
You have to open it.
> Build the opening moment for a wedding stationer's online invitations.
- It arrives shut, with a seal on it.
- Pressing it lifts the flap, and the letter slides up.
- The first line of the letter is the news.
- It can go back in, and it closes in the right order.
Avoid: confetti, a sound, making people open it twice.
Done: people show it to whoever's sitting next to them.
Also: letter, open envelope, reveal, mail
Stage: 440
```html
<style>
/*kit*/
/*btn*/
.u-envelope { --w: 20rem; text-align: center; } .u-envelope > button:first-child { display: block; width: 100%; padding: 0; margin-bottom: 18px; background: none; border: 0; border-radius: 8px; cursor: pointer; } .u-envelope svg { overflow: visible; } .u-envelope .letter { transform: translateY(96px); transition: transform .35s .02s; } .u-envelope :is(.flap, .lid) { transform-origin: 0 120px; transition: transform .16s; } .u-envelope .flap { transition-delay: .5s; } .u-envelope .lid { transform: scaleY(0); transition-delay: .36s; } .u-envelope .open .letter { transform: none; transition-delay: .34s; } .u-envelope .open .flap { transform: scaleY(0); transition-delay: 0s; } .u-envelope .open .lid { transform: none; transition-delay: .16s; } .u-envelope text { text-anchor: middle; fill: #17191c; }
</style>
<section class="u-box u-envelope"><button type="button" aria-expanded="false" aria-label="An envelope, sealed"><svg viewBox="0 0 320 300" stroke="#17191c" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path class="lid" fill="#c9336e" d="M10 120 160 14l150 106z"/><path fill="#7b1832" d="M10 120h300v172H10z"/><clipPath id="inside"><path d="M0-40h320v330H0z"/></clipPath><g clip-path="url(#inside)"><g class="letter"><path fill="#fffaf0" d="M34 40h252v200H34z"/><g stroke="none"><text x="160" y="86" style="font: 850 31px/1 var(--u-font); letter-spacing: -1.4px">We’re doing it</text><text x="160" y="117" style="font: 500 18px var(--u-font)">Saturday 14 June, two o’clock</text><text x="160" y="142" style="font: 500 18px var(--u-font)">Hebden Bridge Town Hall</text></g></g></g><path fill="#f78fb3" d="M10 120l130 96q20 14 40 0l130-96v172H10z"/><path fill="none" d="m12 290 112-86M308 290l-112-86"/><g class="flap"><path fill="#f9b4cb" d="M10 120h300L176 222q-16 11-32 0z"/><circle cx="160" cy="214" r="23" fill="#b0300c"/><path fill="none" stroke="#fffaf0" d="M160 226c-14-10-12-19-6-19 4 0 6 4 6 4s2-4 6-4c6 0 8 9-6 19z"/></g></svg></button><button type="button" class="u-btn">Open it</button></section>
<script>
const [env, word] = document.querySelectorAll('.u-envelope button'), flip = () => { const open = env.classList.toggle('open'); env.ariaExpanded = open; env.ariaLabel = open ? 'We’re doing it. Saturday 14 June, two o’clock, Hebden Bridge Town Hall' : 'An envelope, sealed'; word.textContent = open ? 'Put it back' : 'Open it'; };
env.addEventListener('click', flip); word.addEventListener('click', flip);
</script>
```

## Postage stamp
Small, and somebody still had to draw it.
> Build the stamp chooser for a site that posts letters for you.
- The holes round the edge make it a stamp, so draw them properly.
- First class is a hare and second class is a snail.
- The price is on it, and when it'll get there is under it.
- Postmarking it puts today's date on.
Avoid: a drop-down of services, a picture of a king, an icon of an envelope.
Done: people choose the snail because they like the snail.
Also: stamp, postmark, frank, delivery class
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-stamp { --w: 17rem; text-align: center; } .u-stamp svg { overflow: visible; } .u-stamp .mark { transform-origin: 236px 66px; } .u-stamp .mark.new { animation: thump .2s; } @keyframes thump { from { opacity: 0; transform: scale(1.5); } } .u-stamp p { margin: 12px 0; } .u-stamp div { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .u-stamp div button:last-child { grid-column: 1 / -1; }
</style>
<section class="u-box u-stamp"><svg viewBox="0 0 280 220" role="img"></svg><p role="status"></p><div><button type="button" class="u-btn">First</button><button type="button" class="u-btn">Second</button><button type="button" class="u-btn">Postmark it</button></div></section>
<script>
const kinds = [{ ink: '#f8b62b', price: '£1.70', name: 'A hare', when: 'There tomorrow, probably', art: '<path fill="#a5683e" d="M52 156q-4-30 30-40l52-6q14-2 22-18l6-46q8-14 12 2l2 38 20-34q12-8 8 8l-18 42q14 6 12 20-2 10-18 12-10 26-30 32l8 12h-22l-10-12-34 2-18 12H48l14-18z"/><circle cx="184" cy="108" r="3" fill="#17191c"/><path fill="#fff" d="M50 134q-14-4-14 10t18 10z"/>' }, { ink: '#8ecbf5', price: '87p', name: 'A snail', when: 'There by Friday, if it’s dry', art: '<path fill="#e3ad82" d="M44 166q-8-2 0-10l120-4q16-4 20-30l10-24q14-6 18 6 4 40-20 56-10 6-24 6z"/><path fill="none" d="m198 98 2-26m8 30 14-22"/><circle cx="112" cy="110" r="48" fill="#f2542d"/><path fill="none" d="M112 110q0-12 12-12t16 16-18 28-42-18 14-58 62 6"/>' }], root = document.querySelector('.u-stamp'), [first, second, post] = root.querySelectorAll('button'), svg = root.querySelector('svg'); let on = 1, marked = false;
const show = fresh => { const { ink, price, name, when, art } = kinds[on], day = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); svg.innerHTML = `<rect x="4" y="4" width="272" height="212" fill="#fff" stroke="var(--u-tint)" stroke-width="12" stroke-linecap="round" stroke-dasharray="0 18"/><rect x="20" y="20" width="240" height="180" fill="${ink}"/><g stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${art}</g><text x="30" y="52" style="font: 850 32px var(--u-font); letter-spacing: -1.6px">${price}</text>${marked ? `<g class="mark ${fresh ? 'new' : ''}" fill="none" stroke="#17191c" stroke-width="3"><circle cx="236" cy="66" r="38"/><circle cx="236" cy="66" r="29"/><path d="M196 44q-14-8-28 0t-28 0-28 0M192 60q-14-8-28 0t-28 0-28 0M194 76q-14-8-28 0t-28 0-28 0"/><text x="236" y="72" text-anchor="middle" fill="#17191c" stroke="none" style="font: 800 18px var(--u-font)">${day}</text></g>` : ''}`; svg.ariaLabel = `${name}, ${price}${marked ? ', postmarked' : ''}`; root.querySelector('p').textContent = `${name}. ${when}.`; first.ariaPressed = !on; second.ariaPressed = !!on; post.disabled = marked; post.textContent = marked ? 'Postmarked' : 'Postmark it'; };
[first, second].forEach((b, i) => b.addEventListener('click', () => { on = i; marked = false; show(); })); post.addEventListener('click', () => { marked = true; show(true); }); show();
</script>
```

## Name badge
Readable from the other side of a biscuit.
> Build the badge maker for a village hall's quiz night.
- Your first name fills the badge. Everything else is small.
- A short name gets bigger and a long one gets smaller, so it always fits.
- There's a line for something to talk about.
- What you see is what comes out of the printer.
Avoid: a job title, a logo bigger than the name, "Attendee".
Done: nobody has to say "sorry, what was your name again?"
Also: hello my name is, conference badge, lanyard, label
Stage: 540
```html
<style>
/*kit*/
/*field*/
.u-hello .badge { margin-bottom: 18px; overflow: hidden; text-align: center; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 14px; } .u-hello .badge > b { display: block; padding: 10px; font-size: 1.25rem; color: #fff; background: #ab1c55; } .u-hello .name { display: grid; align-items: center; height: 116px; padding: 0 12px; overflow: hidden; } .u-hello .name span { justify-self: center; font-weight: 850; line-height: 1.1; letter-spacing: -.06em; white-space: nowrap; } .u-hello .ask { min-height: 48px; padding: 11px 12px; font-weight: 650; background: #f8b62b; border-top: 2px solid #17191c; } .u-hello .u-field { width: 100%; margin-top: 10px; }
</style>
<section class="u-box u-hello"><div class="badge"><b>Hello, I’m</b><div class="name"><span></span></div><div class="ask"></div></div><label class="u-field"><span class="u-label">First name</span><input class="u-input" value="Bronwen" maxlength="24" autocomplete="off"></label><label class="u-field"><span class="u-label">Ask me about</span><input class="u-input" value="goats" maxlength="24" autocomplete="off"></label></section>
<script>
const root = document.querySelector('.u-hello'), [who, topic] = root.querySelectorAll('input'), name = root.querySelector('.name span');
const show = () => { name.textContent = who.value.trim() || 'Nobody'; root.querySelector('.ask').textContent = topic.value.trim() ? `Ask me about ${topic.value.trim()}` : 'Ask me anything'; name.style.fontSize = '100px'; name.style.fontSize = `${Math.min(84, 100 * (name.parentNode.clientWidth - 24) / name.offsetWidth)}px`; };
root.addEventListener('input', show); document.fonts.ready.then(show); show();
</script>
```

## Sticky note
Write it, stick it, move it about.
> Build the notes for the side of a family's shared fridge.
- You write straight on the note. There's no form.
- It moves when you drag the top strip, or with the arrow keys.
- The one you touched last is in front.
- They're all a bit crooked, because they were stuck on by hand.
Avoid: a toolbar on every note, a corkboard photo, a grid they snap to.
Done: somebody's drawn a face on one.
Also: post-it, memo, note board, fridge note
Stage: half 440
```html
<style>
/*kit*/
/*btn*/
.u-notes { --w: 27rem; } .u-notes .door { position: relative; height: 330px; margin-bottom: 12px; background: #fff; border: 2px solid #17191c; border-radius: 14px; overflow: hidden; } .u-notes .note { position: absolute; left: var(--x); top: var(--y); width: 136px; rotate: var(--turn); color: #17191c; background: var(--k); border: 1px solid #17191c; border-radius: 0 0 22px 0; } .u-notes .note button { display: block; width: 100%; height: 30px; padding: 0; background: #17191c26; border: 0; cursor: grab; touch-action: none; } .u-notes textarea { display: block; width: 100%; height: 100px; padding: 8px 10px; font: 650 1.0625rem/1.25 var(--u-font); color: inherit; background: none; border: 0; resize: none; }
</style>
<section class="u-box u-notes"><div class="door"></div><button type="button" class="u-btn">Another note</button></section>
<script>
/*drag-js*/
const door = document.querySelector('.u-notes .door'), inks = ['#ffe08a', '#f9b4cb', '#b5dcf8', '#d5e58a']; let made = 0;
const stick = (text, x, y) => { const note = document.createElement('div'); note.className = 'note'; note.style.cssText = `--k: ${inks[made % 4]}; --turn: ${[-3, 2, -1.5, 4][made++ % 4]}deg`; note.innerHTML = '<button type="button" aria-label="Move this note. Arrow keys work too"></button><textarea aria-label="Note"></textarea>'; note.lastChild.value = text; const put = (nx, ny) => { x = Math.max(6, Math.min(door.clientWidth - 142, nx)); y = Math.max(6, Math.min(door.clientHeight - 136, ny)); note.style.setProperty('--x', `${x}px`); note.style.setProperty('--y', `${y}px`); }; let from; note.addEventListener('pointerdown', () => { if (note !== door.lastChild) { door.append(note); } }, { capture: true });
  drag(note.firstChild, (event, down) => put(from[0] + event.clientX - down.clientX, from[1] + event.clientY - down.clientY), () => { from = [x, y]; }); note.firstChild.addEventListener('keydown', event => { const by = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key]; if (by) { event.preventDefault(); put(x + by[0], y + by[1]); } }); door.append(note); put(x, y); return note; };
stick('Who ate the good cheese?', 14, 18); stick('It was the dog. He’s not sorry.', 152, 46); stick('Milk. Bin bags. More cheese.', 74, 182); document.querySelector('.u-notes > .u-btn').addEventListener('click', () => stick('', 40 + made * 23 % 90, 30 + made * 31 % 120).lastChild.focus());
</script>
```

## Seed packet
What it'll look like, and when to bother.
> Build the packet for a seed company's website.
- The picture is what you'll get, drawn honestly, mud and all.
- Sowing and picking are two lines along the same twelve months.
- It knows what month it is, and tells you what to do now.
- How deep and how far apart are in numbers you can measure with a finger.
Avoid: a photo of a perfect one, Latin first, a growing guide to download.
Done: people buy in March and not in August.
Also: plant card, sowing calendar, growing guide, garden
Stage: 540
```html
<style>
/*kit*/
.u-seed { --w: 18rem; color: #17191c; background: #f8b62b; border: 2px solid #17191c; border-radius: 4px 4px 8px 8px; } .u-seed > svg { border-bottom: 2px solid #17191c; } .u-seed > div { padding: 14px 16px 18px; } .u-seed h3 { font-size: 2.75rem; line-height: .9; letter-spacing: -.06em; } .u-seed dl { display: grid; grid-template-columns: auto repeat(12, 1fr); gap: 3px 2px; align-items: center; margin: 14px 0 12px; } .u-seed dt { padding-right: 6px; font-weight: 650; } .u-seed dd { height: 16px; background: #fff; border: 1px solid #17191c; } .u-seed .on { background: #7b1832; } .u-seed .now { box-shadow: 0 0 0 3px #2f55e0; z-index: 1; }
</style>
<article class="u-box u-seed"><svg viewBox="0 0 288 170" role="img" aria-label="Two beetroot with their leaves on, one with a bite out of it" stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path fill="#fffaf0" stroke="none" d="M0 0h288v170H0z"/><path fill="#c98a5b" stroke="none" d="M0 128h288v42H0z"/><path fill="#16794a" d="M96 78Q60 66 52 18q36 6 50 52M104 74Q90 30 118 6q22 32 0 70M112 78q8-40 48-46-4 38-42 52"/><path fill="none" stroke="#c9336e" stroke-width="4" d="M100 80 72 40M106 78l10-44M112 80l28-30"/><path fill="#7b1832" d="M106 76q42 0 42 36 0 30-34 38l-8 18-8-18q-34-8-34-38 0-36 42-36z"/><path fill="none" stroke="#c9336e" d="M80 98q-6 14 2 28"/><path fill="#16794a" d="M206 82q-22-10-22-44 26 6 30 42M216 82q4-36 34-40-2 32-28 46"/><path fill="none" stroke="#c9336e" stroke-width="4" d="M208 84 194 56M216 84l16-24"/><path fill="#7b1832" d="M212 82q36 0 36 32 0 10-4 18-14-4-20 6-4 8 2 14l-8 2-6 14-6-14q-30-8-30-40 0-32 36-32z"/></svg><div><h3>Beetroot</h3><p>Two fingers deep, a hand apart.</p><dl></dl><p role="status"></p></div></article>
<script>
const sow = [2, 6], pick = [5, 9], now = new Date().getMonth(), long = m => new Date(2000, m, 1).toLocaleDateString('en-GB', { month: 'long' }), inside = ([a, b]) => now >= a && now <= b, seed = document.querySelector('.u-seed');
seed.querySelector('dl').innerHTML = [['Sow', sow], ['Pick', pick]].map(([name, [a, b]]) => `<dt>${name}</dt>${Array.from({ length: 12 }, (_, m) => `<dd class="${m >= a && m <= b ? 'on' : ''} ${m === now ? 'now' : ''}" title="${long(m)}"></dd>`).join('')}`).join('');
seed.querySelector('[role="status"]').textContent = `It’s ${long(now)}. ${inside(sow) ? inside(pick) ? 'Pick some, sow some more.' : 'Get sowing.' : inside(pick) ? 'Pick them before they’re as big as your head.' : now < sow[0] ? `Hold on until ${long(sow[0])}.` : `Put your feet up until ${long(sow[0])}.`}`;
</script>
```

## Newspaper front page
Your news, as if it mattered to everyone.
> Build the front page maker for a school's news club.
- The headline fills the page, whatever you write.
- The paper's own name, the date and the price are where they always are.
- The story runs in columns with a drawing in the middle.
- You change it by typing. Nothing else moves.
Avoid: old-paper texture, a blackletter font, "Extra! Extra!"
Done: it goes up on the wall outside the head's office.
Also: newspaper, headline generator, masthead, press
Stage: half 600
```html
<style>
/*kit*/
/*field*/
.u-news { --w: 28rem; } .u-news .page { margin-bottom: 14px; padding: 14px 18px 16px; color: #17191c; background: #fffaf0; border: 1px solid #17191c; } .u-news .page > div:first-child { display: flex; justify-content: space-between; padding-bottom: 6px; } .u-news h3 { padding: 8px 0 12px; font-size: clamp(1.5rem, 7.4vw, 2.6rem); line-height: 1; text-align: center; white-space: nowrap; letter-spacing: -.055em; border-top: 5px solid; border-bottom: 1px solid; } .u-news .big { display: grid; align-items: center; height: 124px; margin: 8px 0; overflow: hidden; font-weight: 850; line-height: .9; letter-spacing: -.055em; text-wrap: balance; } .u-news .text { columns: 2; column-gap: 18px; column-rule: 1px solid #17191c; line-height: 1.35; } .u-news .text svg { margin: 4px 0 8px; } .u-news .u-field { width: 100%; }
</style>
<section class="u-box u-news"><article class="page"><div><span></span><span>20p</span></div><h3>The Mill Lane Bugle</h3><div class="big" role="status"></div><div class="text">There was alarm at the school gates on Tuesday, when it turned out to be true. <svg viewBox="0 0 180 96" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#f9b4cb" stroke="none" d="M0 0h180v96H0z"/><path fill="#f2542d" d="M20 52h96v44H20z"/><path fill="#fff" d="M32 62h20v18H32zM60 62h20v18H60zM88 66h18v30H88zM10 52l58-34 58 34z"/><circle cx="150" cy="34" r="16" fill="#f8b62b"/></svg> “I’ve worked here nineteen years,” said the caretaker, “and that’s a first.” Lunch went ahead.</div></article><label class="u-field"><span class="u-label">What happened?</span><input class="u-input" value="Goat gets into maths" maxlength="60" autocomplete="off"></label></section>
<script>
const news = document.querySelector('.u-news'), big = news.querySelector('.big'), box = news.querySelector('input'); news.querySelector('.page span').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const fit = () => { big.textContent = box.value.trim() || 'Nothing happened'; let size = 92; do big.style.fontSize = `${size -= 2}px`; while (size > 16 && (big.scrollWidth > big.clientWidth || big.scrollHeight > big.clientHeight)); };
box.addEventListener('input', fit); new ResizeObserver(fit).observe(box); document.fonts.ready.then(fit);
</script>
```

## Tear-off calendar
One day at a time, on purpose.
> Build the calendar for the wall of an online allotment society.
- Today is one enormous number.
- Pressing it tears the day off, and tomorrow is underneath.
- It says how far through the year you are, which is always a surprise.
- You can't put a day back. That's how days work.
Avoid: a month grid, a date picker, a list of what's on.
Done: people tear off the days they were away, and feel something.
Also: daily calendar, day block, date display, page a day
Stage: 460
```html
<style>
/*kit*/
.u-tear { --w: 17rem; } .u-tear button { display: block; position: relative; width: 100%; padding: 0; font: inherit; text-align: center; background: none; border: 0; cursor: pointer; } .u-tear .day { display: block; overflow: hidden; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 6px; } .u-tear .day > span { display: block; padding: 24px 0 10px; font-size: 1.5rem; font-weight: 800; letter-spacing: -.04em; color: #fff; background: #b0300c; border-bottom: 2px solid #17191c; } .u-tear .day b { display: block; padding: 16px 0 4px; font-size: 11rem; line-height: .82; font-weight: 850; letter-spacing: -.09em; text-indent: -.06em; } .u-tear .day strong { display: block; font-size: 1.75rem; letter-spacing: -.04em; } .u-tear .day em { display: block; min-height: 4.4rem; padding: 6px 16px 16px; font-style: normal; } .u-tear .stack { position: absolute; inset: 7px 3px -7px; background: #fff; border: 2px solid #17191c; border-radius: 6px; } .u-tear .stack + .day { position: relative; } .u-tear .going { position: absolute; inset: 0; } .u-tear i { position: absolute; z-index: 1; top: 10px; left: 30%; width: 10px; height: 10px; background: #17191c; border-radius: 50%; } .u-tear i + i { left: auto; right: 30%; }
</style>
<section class="u-box u-tear"><button type="button" aria-live="polite"><i></i><i></i><span class="stack"></span></button></section>
<script>
const pad = document.querySelector('.u-tear button'), still = matchMedia('(prefers-reduced-motion: reduce)'); let day = new Date();
const sheet = () => { const say = o => day.toLocaleDateString('en-GB', o), y = day.getFullYear(), n = Math.round((Date.UTC(y, day.getMonth(), day.getDate()) - Date.UTC(y, 0, 0)) / 864e5), left = Math.round((Date.UTC(y, 12, 0) - Date.UTC(y, 0, 0)) / 864e5) - n, el = document.createElement('span'); el.className = 'day'; el.innerHTML = `<span>${say({ month: 'long' })}</span><b>${day.getDate()}</b><strong>${say({ weekday: 'long' })}</strong><em>Day ${n}. ${left === 0 ? 'That’s the lot. Well done.' : left === 1 ? 'One left this year.' : `${left} left this year.`}</em>`; return el; };
pad.append(sheet());
pad.addEventListener('click', () => { const old = pad.lastElementChild; day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1); old.before(sheet()); old.classList.add('going'); old.animate(still.matches ? { opacity: [1, 0] } : { transform: ['none', 'translate(10px, 40px) rotate(8deg)', 'translate(60px, 300px) rotate(38deg)'], opacity: [1, 1, 0] }, { duration: 480, easing: 'ease-in' }).onfinish = () => old.remove(); });
</script>
```

## Label tape
Punched into plastic, one letter at a time.
> Build the label maker for a community workshop's tool wall.
- Letters press into the tape as you type.
- The tape gets longer with the words, and stops when the roll does.
- There are four colours, so spanners can be one and saws another.
- It cuts with a proper edge.
Avoid: a text box with a preview, twelve fonts, rounded corners.
Done: the drill goes back where it lives.
Also: label maker, embossed label, name tape, sticker
Stage: 340
```html
<style>
/*kit*/
/*field*/
.u-tape .strip { display: flex; align-items: center; width: max-content; min-width: 70px; max-width: 100%; height: 52px; margin-bottom: 22px; padding: 0 16px 0 12px; color: #fff; background: var(--k); clip-path: polygon(0 0, 100% 0, calc(100% - 5px) 12%, 100% 25%, calc(100% - 5px) 37%, 100% 50%, calc(100% - 5px) 62%, 100% 75%, calc(100% - 5px) 87%, 100% 100%, 0 100%); } .u-tape .strip span { width: clamp(13px, 5.2vw, 19px); font-size: clamp(1.25rem, 7.4vw, 1.75rem); line-height: 1; font-weight: 700; text-align: center; text-shadow: 1px 2px 0 #00000070; } .u-tape .strip span:last-child { animation: punch .12s; } @keyframes punch { from { transform: translateY(6px); } } .u-tape fieldset { display: flex; gap: 8px; margin-top: 14px; } .u-tape fieldset button { width: 44px; height: 44px; background: var(--k); border: 3px solid #fff; outline: 1px solid #17191c; border-radius: 6px; cursor: pointer; } .u-tape fieldset [aria-pressed="true"] { border-width: 9px; } .u-tape fieldset button:focus-visible { outline: 4px solid #17191c; }
</style>
<section class="u-box u-tape" style="--k: #b0300c"><div class="strip" aria-hidden="true"></div><label class="u-field"><span class="u-label">What’s it for?</span><input class="u-input" value="Mole grips" maxlength="13" autocomplete="off"></label><fieldset><legend class="u-sr">Tape colour</legend></fieldset></section>
<style>
/*sr*/
</style>
<script>
const tape = document.querySelector('.u-tape'), box = tape.querySelector('input'), inks = { Red: '#b0300c', Blue: '#2745bd', Green: '#16794a', Black: '#17191c' };
const punch = () => { tape.querySelector('.strip').innerHTML = [...box.value.toUpperCase()].map((c, i) => `<span style="translate: 0 ${(i * 7 % 3 - 1) * .8}px">${c === ' ' ? '&nbsp;' : c}</span>`).join(''); };
tape.querySelector('fieldset').insertAdjacentHTML('beforeend', Object.entries(inks).map(([name, k], i) => `<button type="button" style="--k: ${k}" aria-label="${name}" aria-pressed="${!i}"></button>`).join('')); tape.addEventListener('click', event => { const k = inks[event.target.ariaLabel]; if (!k) return; tape.style.setProperty('--k', k); for (const b of tape.querySelectorAll('button')) b.ariaPressed = b === event.target; }); box.addEventListener('input', punch); punch();
</script>
```

## Cheque
You write the number and it writes the words.
> Build the cheque printer for a parish council that still pays that way.
- The amount in words is worked out from the number, so they can't disagree.
- The line after the words is ruled off, so nobody can add to it.
- The lines you fill in look like the lines on a real one.
- It says when it stops being any good.
Avoid: a form above a picture of a cheque, capital letters, a fake bank logo.
Done: the bank takes it.
Also: check, amount in words, bank cheque, payment slip
Stage: half 400
```html
<style>
/*kit*/
.u-cheque { --w: 29rem; padding: 16px clamp(12px, 4vw, 20px) 18px; color: #17191c; background: #d8ebd9; border: 2px solid #17191c; border-radius: 6px; } .u-cheque header { display: flex; justify-content: space-between; gap: 12px; } .u-cheque header b { font-size: 1.25rem; line-height: 1.1; letter-spacing: -.03em; } .u-cheque header span { white-space: nowrap; } .u-cheque label { display: grid; grid-template-columns: auto 1fr; gap: 8px; align-items: end; margin-top: 14px; } .u-cheque input { width: 100%; min-height: 36px; padding: 0 2px; font: 700 1.125rem/1.2 var(--u-font); color: inherit; background: none; border: 0; border-bottom: 2px solid; border-radius: 0; } .u-cheque .words { display: flex; align-items: end; min-height: 3.4rem; margin: 10px 0; font-size: 1.125rem; line-height: 1.25; font-weight: 700; } .u-cheque .words i { flex: 1; min-width: 20px; margin: 0 0 8px 10px; border-top: 2px solid; } .u-cheque footer { display: grid; grid-template-columns: 10rem 1fr; gap: 20px; align-items: end; } .u-cheque footer label { margin: 0; padding: 2px 10px 6px; background: #fff; border: 2px solid; } .u-cheque footer input { border: 0; } .u-cheque footer label > span { align-self: center; padding-top: 4px; font-size: 1.25rem; font-weight: 800; } .u-cheque footer svg { max-width: 150px; margin-left: auto; }
</style>
<section class="u-box u-cheque"><header><b>Mill Lane Parish Council</b><span></span></header><label><span>Pay</span><input value="G. Tull, marrow tent" aria-label="Pay who?"></label><p class="words" role="status"><span></span><i></i></p><footer><label><span>£</span><input value="142.50" inputmode="decimal" aria-label="Amount in pounds"></label><svg viewBox="0 0 150 54" role="img" aria-label="Signed by the clerk" fill="none" stroke="#17191c" stroke-width="2.5" stroke-linecap="round"><path d="M6 34C20 4 30 4 24 26s10 10 16-4 8-6 6 6 10 6 14-4 6 10 14 0 8-20 12-14-10 34-20 32 16-26 34-28 14 8 28 2 12 4 12 4"/></svg></footer></section>
<script>
const cheque = document.querySelector('.u-cheque'), box = cheque.querySelector('[inputmode]'), ones = 'nought one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), tens = '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const words = n => n < 20 ? ones[n] : n < 100 ? tens[n / 10 | 0] + (n % 10 ? `-${ones[n % 10]}` : '') : n < 1000 ? `${ones[n / 100 | 0]} hundred${n % 100 ? ` and ${words(n % 100)}` : ''}` : `${words(n / 1000 | 0)} thousand${n % 1000 ? `${n % 1000 < 100 ? ' and' : ''} ${words(n % 1000)}` : ''}`;
const show = () => { const pence = Math.round(parseFloat(box.value.replace(/[^\d.]/g, '')) * 100), ok = pence > 0 && pence < 1e8, whole = Math.floor(pence / 100), text = ok ? `${words(whole)} ${whole === 1 ? 'pound' : 'pounds'}${pence % 100 ? ` and ${pence % 100} pence` : ''} only` : 'write an amount up to 999,999'; cheque.querySelector('.words span').textContent = text[0].toUpperCase() + text.slice(1); };
cheque.querySelector('header span').textContent = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); box.addEventListener('input', show); show();
</script>
```

## Tear-off flyer
Take a number, leave the rest.
> Build the lost-pet poster for a neighbourhood website.
- What's lost is in the biggest type the paper will take.
- The strips along the bottom each have the number on.
- Pressing one tears it off and copies the number for you.
- You can see how many have gone, so you know people are looking.
Avoid: a "Contact owner" button, a form, a red border.
Done: the tortoise comes home.
Also: lost poster, tear strip, noticeboard, copy phone number
Stage: 560
```html
<style>
/*kit*/
.u-flyer { --w: 18rem; text-align: center; } .u-flyer .poster { padding: 16px 16px 12px; color: #17191c; background: #fffaf0; border: 1px solid #17191c; border-bottom: 0; } .u-flyer h3 { font-size: 5rem; line-height: .8; letter-spacing: -.08em; } .u-flyer .poster svg { margin: 14px 0 6px; } .u-flyer .poster p { font-size: 1.125rem; font-weight: 650; line-height: 1.25; } .u-flyer .strips { display: grid; grid-template-columns: repeat(6, 1fr); height: 132px; } .u-flyer .strips button { min-width: 0; padding: 0; font: 650 1.0625rem/1 var(--u-font); color: #17191c; background: #fffaf0; border: 1px solid #17191c; border-top: 2px dashed #17191c; margin-right: -1px; cursor: pointer; transform-origin: 20% 0; } .u-flyer .strips button span { writing-mode: vertical-rl; } .u-flyer .gone { visibility: hidden; } .u-flyer > p { min-height: 2.8em; margin-top: 12px; }
</style>
<section class="u-box u-flyer"><div class="poster"><h3>Lost</h3><svg viewBox="0 0 240 110" role="img" aria-label="A tortoise" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="#c8dc4b" d="M58 84h26v18H62zM140 84h26l-4 18h-20zM170 74q8-30 28-34 16 0 18 14t-16 14l-16 16z"/><path fill="#c8dc4b" d="M46 82 28 90l20 4z"/><path fill="#a5683e" d="M42 86q4-68 68-68t70 68z"/><path fill="none" d="M80 86 92 48h38l12 38M92 48 70 34M130 48l22-14M92 48l19-29M130 48l-19-29"/><path d="M200 52h.1"/></svg><p>One tortoise. Answers to Gordon, but slowly.</p></div><div class="strips"></div><p role="status">Tear off a strip to copy the number</p></section>
<script>
const lost = document.querySelector('.u-flyer'), number = '0113 496 0182', row = lost.querySelector('.strips'), still = matchMedia('(prefers-reduced-motion: reduce)'); let taken = [1, 4];
row.innerHTML = Array.from({ length: 6 }, (_, i) => `<button type="button" aria-label="Copy ${number}" class="${taken.includes(i) ? 'gone' : ''}"><span>${number}</span></button>`).join('');
row.addEventListener('click', async event => { const strip = event.target.closest('button'); if (!strip) return; const left = row.querySelectorAll('button:not(.gone)').length - 1; let copied = true; try { await navigator.clipboard.writeText(number); } catch { copied = false; } lost.querySelector('[role="status"]').textContent = `${copied ? 'Copied' : 'Ring'} ${number}. ${left ? `${left} ${left === 1 ? 'strip' : 'strips'} left.` : 'That was the last one.'}`; await strip.animate(still.matches ? { opacity: [1, 0] } : { transform: ['none', 'rotate(-14deg)', 'translateY(170px) rotate(40deg)'], opacity: [1, 1, 0] }, { duration: 520, easing: 'ease-in' }).finished; strip.classList.add('gone'); });
</script>
```

## Record sleeve
Slide it out and put it on.
> Build the album page for a small record label.
- The sleeve is square and the record's behind it, as it should be.
- Pressing it slides the record out and starts it turning.
- The sleeve art is the biggest thing on the page.
- The songs are listed by side, because there are two sides.
Avoid: a photo of vinyl, a dark page, a heart button.
Done: someone buys the record and doesn't own a player.
Also: vinyl, album cover, LP, music release
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-sleeve { --w: 27rem; } .u-sleeve .shelf { position: relative; aspect-ratio: 1.56; margin-bottom: 16px; } .u-sleeve .shelf svg { position: absolute; top: 0; left: 0; height: 100%; width: auto; aspect-ratio: 1; } .u-sleeve .disc { padding: 2%; translate: 14% 0; transition: translate .4s cubic-bezier(.3, 0, .2, 1); } .u-sleeve .out .disc { translate: 56% 0; } .u-sleeve .disc g { transform-origin: 100px 100px; } .u-sleeve .out .disc g { animation: spin 1.8s .4s linear infinite; } @keyframes spin { to { transform: rotate(1turn); } } .u-sleeve footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; } .u-sleeve ol { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 20px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--u-ink); } .u-sleeve footer p { margin-top: 2px; } .u-sleeve .u-btn { flex: none; }
</style>
<section class="u-box u-sleeve"><div class="shelf"><svg class="disc" viewBox="0 0 200 200" aria-hidden="true"><g><circle cx="100" cy="100" r="99" fill="#17191c"/><g fill="none" stroke="#54595f" stroke-width="1"><circle cx="100" cy="100" r="90"/><circle cx="100" cy="100" r="80"/><circle cx="100" cy="100" r="70"/><circle cx="100" cy="100" r="60"/><circle cx="100" cy="100" r="50"/></g><path fill="none" stroke="#b9bec4" stroke-width="5" d="M38 60a74 74 0 0 1 22-24M162 140a74 74 0 0 1-22 24"/><circle cx="100" cy="100" r="34" fill="#f8b62b"/><path fill="#f2542d" d="M66 100a34 34 0 0 1 68 0z"/><circle cx="100" cy="100" r="5" fill="#fff"/></g></svg><svg viewBox="0 0 200 200" role="img" aria-label="Album cover: a yellow moon over blue hills, seen from a train" stroke="#17191c" stroke-width="2"><path fill="#f2542d" d="M1 1h198v198H1z"/><circle cx="132" cy="70" r="42" fill="#f8b62b"/><path fill="#2f55e0" d="M1 126q40-40 84-8t114-14v95H1z"/><path fill="#17191c" d="M1 160h198v39H1z"/><path fill="#fffaf0" d="M16 168h26v20H16zM54 168h26v20H54zM92 168h26v20H92zM130 168h26v20h-26zM168 168h22v20h-22z"/><text x="14" y="36" stroke="none" style="font: 850 25px/1 var(--u-font); letter-spacing: -1.4px">Last train</text><text x="14" y="59" stroke="none" style="font: 850 25px/1 var(--u-font); letter-spacing: -1.4px">to Goole</text></svg></div><footer><div><h3>Last train to Goole</h3><p>The Reasonable Doubts, 34 minutes</p></div><button type="button" class="u-btn main">Put it on</button></footer><ol><li>A1 Platform three</li><li>B1 Quiet carriage</li><li>A2 Wet coats</li><li>B2 Sorry about Dave</li></ol></section>
<script>
const sleeve = document.querySelector('.u-sleeve'), button = sleeve.querySelector('button');
button.addEventListener('click', () => { button.textContent = sleeve.querySelector('.shelf').classList.toggle('out') ? 'Put it away' : 'Put it on'; });
</script>
```

## Comic strip
Four panels, and the joke's in the last one.
> Build the daily strip for a local paper's website.
- The panels read left to right, and the last one stays shut until you press it.
- The words sit in bubbles above the picture, big enough to read on a phone.
- The same two characters are in every panel, so you can follow them.
- Each picture has a description, or it's not funny to everyone.
Avoid: a slideshow with arrows, comic lettering, speech drawn into an image.
Done: people send it to someone with a dog.
Also: cartoon, comic panels, speech bubbles, storyboard, webcomic
Stage: wide 440
```html
<style>
/*kit*/
.u-strip { --w: 60rem; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; } .u-strip li { position: relative; display: grid; grid-template-rows: 1fr auto; overflow: hidden; color: #17191c; background: var(--k); border: 3px solid #17191c; } .u-strip p { position: relative; align-self: start; margin: 12px 10px 4px; padding: 9px 12px 11px; font-size: 1.0625rem; line-height: 1.2; font-weight: 650; background: #fff; border: 2px solid #17191c; border-radius: 14px; } .u-strip p::after { content: ""; position: absolute; right: 26%; bottom: -10px; width: 14px; height: 14px; background: #fff; border: solid #17191c; border-width: 0 2px 2px 0; rotate: 45deg; } .u-strip li > button { position: absolute; inset: 0; font: 850 2rem/1 var(--u-font); letter-spacing: -.05em; color: #17191c; background: #f8b62b; border: 0; cursor: pointer; } .u-strip li > button:focus-visible { outline: 3px solid #17191c; outline-offset: -9px; }
@media (max-width: 40rem) { .u-strip { grid-template-columns: 1fr 1fr; gap: 6px; } .u-strip p { margin: 8px 6px 4px; padding: 7px 9px 9px; font-size: 1rem; } }
</style>
<ol class="u-box u-strip"></ol>
<script>
const man = (hx, hy) => `<path stroke-width="7" d="M38 104v30M54 104v30"/><path fill="#2f55e0" d="M32 60h28l8 48H26z"/><path stroke-width="13" d="M54 68 ${hx} ${hy}"/><path stroke="#2f55e0" stroke-width="7" d="M54 68 ${hx} ${hy}"/><circle cx="46" cy="42" r="16" fill="#e3ad82"/><path fill="#5b3420" d="M30 38q0-16 16-14 18-4 17 12-16-2-22-6-4 6-11 8z"/><path d="M52 44h.1M60 44h.1"/>`, dog = (x, way, extra = '') => `<g transform="translate(${x} 100) scale(${way} 1)"><path stroke-width="6" d="M8 16v18M18 18v16M34 18v16M42 16v18"/><path fill="none" stroke-width="6" d="M4 4-8-10"/><path fill="#fff" d="M4 0h40q10 0 8 12-2 10-14 10H12Q0 22 4 0z"/><path fill="#a5683e" d="M12 0h18q2 12-10 12T12 0z"/><path fill="#fff" d="M40-22h18l14 12q0 12-14 12H44q-8-8-4-24z"/><path fill="#a5683e" d="M44-24q-14 2-10 20 10 2 12-8z"/><path d="M56-12h.1M71-10h.1"/>${extra}</g>`, stick = '<path stroke-width="10" d="M-20 6 20-6"/><path stroke="#a5683e" stroke-width="5" d="M-20 6 20-6"/>', at = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${stick}</g>`;
const panels = [['#8ecbf5', 'He’s thrown his stick away.', man(82, 38) + at(160, 24, -20) + dog(112, 1), 'A man throws a stick over his dog'], ['#f9b4cb', 'I’ve brought it back. He must have dropped it.', man(78, 84) + dog(158, -1, at(66, -2, 0)), 'The dog brings the stick back'], ['#c8dc4b', 'He’s dropped it again.', man(82, 38) + at(150, 20, 30) + dog(158, -1), 'The man throws the stick again. The dog stares at him'], ['#fffaf0', 'I do worry about him.', man(74, 92) + dog(136, -1), 'The dog sits down beside the man']];
const strip = document.querySelector('.u-strip'); strip.innerHTML = panels.map(([k, words, art, alt], i) => `<li style="--k: ${k}"><p>${words}</p><svg viewBox="0 0 200 150" role="img" aria-label="${alt}" stroke="#17191c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path fill="#16794a" stroke="none" d="M0 128h200v22H0z"/>${art}</svg>${i === 3 ? '<button type="button">And then?</button>' : ''}</li>`).join('');
strip.addEventListener('click', event => { if (event.target.matches('button')) event.target.remove(); });
</script>
```

## Gig poster
Every line pushed out to the edges.
> Build the poster maker for a room above a pub.
- Each line of words is set as big as it'll go, so short words are huge.
- It's two inks on coloured paper, and where they overlap you get a third.
- The date, the door time and the price are all on there.
- Another press gives another colour of paper.
Avoid: a photo with a dark overlay, six fonts, distressed textures.
Done: people take them off the wall to keep.
Also: concert poster, event poster, print, type poster, letterpress
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-gig { --w: 18rem; } .u-gig .sheet { position: relative; overflow: hidden; margin-bottom: 14px; padding: 16px; color: var(--ink); background: var(--paper); } .u-gig .sheet::before { content: ""; position: absolute; left: 24%; top: 21%; width: 92%; aspect-ratio: 1; background: var(--spot); border-radius: 50%; mix-blend-mode: multiply; } .u-gig .lines { position: relative; mix-blend-mode: multiply; } .u-gig .lines span { display: block; width: max-content; font-weight: 850; line-height: .82; letter-spacing: -.06em; white-space: nowrap; } .u-gig p { position: relative; font-size: 1.0625rem; font-weight: 700; line-height: 1.25; } .u-gig p:first-child { margin-bottom: 12px; } .u-gig p:last-child { margin-top: 14px; }
</style>
<section class="u-box u-gig"><div class="sheet"><p>Saturday 9 May, upstairs at the Fox</p><h3 class="lines"><span>Nine</span><span>Wet</span><span>Fridays</span></h3><p>with Dot and the Commas.<br>Doors at seven, £8, bring a coat.</p></div><button type="button" class="u-btn">Other paper</button></section>
<script>
const gig = document.querySelector('.u-gig'), sheet = gig.querySelector('.sheet'), lines = [...gig.querySelectorAll('.lines span')], papers = [['#f8b62b', '#7b1832', '#f2542d'], ['#c8dc4b', '#0c4329', '#8ecbf5'], ['#fffaf0', '#2745bd', '#f78fb3'], ['#f9b4cb', '#17191c', '#f8b62b']]; let on = 0;
const fit = () => { for (const line of lines) { line.style.fontSize = '100px'; line.style.fontSize = `${100 * (sheet.clientWidth - 32) / (line.offsetWidth + 6)}px`; } }, paint = () => { const [paper, ink, spot] = papers[on]; for (const [name, k] of Object.entries({ paper, ink, spot })) sheet.style.setProperty(`--${name}`, k); };
gig.querySelector('button').addEventListener('click', () => { on = (on + 1) % papers.length; paint(); }); new ResizeObserver(fit).observe(gig.querySelector('p')); document.fonts.ready.then(fit); paint();
</script>
```

## Rubber stamp
Thump. Done.
> Build the approvals desk for an allotment society's shed requests.
- You stamp the paper where you press, and it lands a bit crooked.
- The ink gets fainter each time, until you go back to the pad.
- Three stamps cover it: yes, no and not yet.
- The sentence under it says what's been decided, for people who can't see ink.
Avoid: a status badge, a dialog that asks if you're sure, a perfect rectangle.
Done: people find reasons to approve things.
Also: approved stamp, ink stamp, mark as done, seal
Stage: 540
```html
<style>
/*kit*/
/*btn*/
.u-inked .paper { position: relative; overflow: hidden; height: 270px; padding: 18px; color: #17191c; background: #fffaf0; border: 1px solid #17191c; cursor: crosshair; } .u-inked .paper p { padding: 7px 0; border-bottom: 1px solid #17191c55; } .u-inked .mark { position: absolute; padding: 4px 14px 8px; font-size: 2rem; line-height: 1; font-weight: 850; letter-spacing: -.04em; color: var(--k); border: 5px solid var(--k); border-radius: 8px; mix-blend-mode: multiply; pointer-events: none; animation: thump .12s; } @keyframes thump { from { scale: 1.4; opacity: 0; } } .u-inked div + div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; } .u-inked div .wide { grid-column: 1 / -1; } .u-inked > p { min-height: 2.8em; }
</style>
<section class="u-box u-inked"><div class="paper"><h3>Shed, plot 14</h3><p>Asked for by Mrs Okoro</p><p>Two metres by three, green</p><p>“For tools. Not for living in.”</p></div><div role="group" aria-label="Stamp"><button type="button" class="u-btn">Yes</button><button type="button" class="u-btn">Not yet</button><button type="button" class="u-btn">No</button><button type="button" class="u-btn main wide">Stamp it</button></div><p role="status">Pick a stamp, then press the paper</p></section>
<script>
const root = document.querySelector('.u-inked'), paper = root.querySelector('.paper'), picks = [...root.querySelectorAll('[role="group"] button')].slice(0, 3), press = root.querySelector('.main'), kinds = [['Yes', '#16794a', 'Plot 14 can have a shed.'], ['Not yet', '#2745bd', 'Plot 14 will have to wait.'], ['No', '#b0300c', 'No shed for plot 14.']]; let on = 0, ink = 1;
const choose = i => { on = i; picks.forEach((b, n) => { b.ariaPressed = n === i; }); }, stamp = (x, y) => { if (ink < .3) { root.querySelector('[role="status"]').textContent = 'The pad’s dry. Press it on the ink.'; press.textContent = 'Ink the stamp'; return; } const [word, k, means] = kinds[on], mark = document.createElement('span'); mark.className = 'mark'; mark.textContent = word; mark.style.cssText = `--k: ${k}; opacity: ${ink}; rotate: ${Math.round(Math.random() * 24 - 14)}deg`; paper.append(mark); mark.style.left = `${x - mark.offsetWidth / 2}px`; mark.style.top = `${y - mark.offsetHeight / 2}px`; ink -= .16; root.querySelector('[role="status"]').textContent = means; };
picks.forEach((b, i) => b.addEventListener('click', () => choose(i))); paper.addEventListener('click', event => { const box = paper.getBoundingClientRect(); stamp(event.clientX - box.x, event.clientY - box.y); }); press.addEventListener('click', () => { if (ink < .3) { ink = 1; press.textContent = 'Stamp it'; root.querySelector('[role="status"]').textContent = 'Plenty of ink again.'; } else stamp(paper.clientWidth * (.45 + Math.random() * .2), 205 + Math.random() * 20); }); choose(0); stamp(180, 214);
</script>
```

## Rosette
Pinned on, with ribbon.
> Build the prize for a village dog show's results page.
- The pleats are drawn, and the ribbon hangs properly.
- The colour is the place: red for first, blue for second, yellow for third.
- The place is written on it too.
- It says what it was for, and how many were beaten.
Avoid: a trophy, a medal, confetti, "Congratulations!"
Done: it gets printed and pinned to an actual dog.
Also: award, ribbon, prize, winner badge, best in show
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-prize { --w: 17rem; text-align: center; } .u-prize svg { width: 230px; margin: 0 auto 6px; } .u-prize p { min-height: 2.8em; margin: 4px 0 14px; } .u-prize div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
</style>
<section class="u-box u-prize"><svg viewBox="0 0 240 270" role="img"></svg><h3></h3><p></p><div role="group" aria-label="Place"><button type="button" class="u-btn">1st</button><button type="button" class="u-btn">2nd</button><button type="button" class="u-btn">3rd</button></div></section>
<script>
const prizes = [['1st', '#f2542d', '#b0300c', 'Pickle', 'Waggiest tail, out of nineteen tails.'], ['2nd', '#6f8bf0', '#2745bd', 'Sir Barks', 'Lost by about four wags.'], ['3rd', '#f8b62b', '#c98500', 'Kevin', 'Would have won if he’d stayed in the ring.']], root = document.querySelector('.u-prize'), picks = [...root.querySelectorAll('button')], spot = (r, a) => `${120 + r * Math.sin(a)} ${108 - r * Math.cos(a)}`;
const show = n => { const [place, light, dark, who, why] = prizes[n], ring = (r1, r2, count, turn) => Array.from({ length: count }, (_, i) => { const a = i / count * Math.PI * 2 + turn, b = (i + .5) / count * Math.PI * 2 + turn, c = (i + 1) / count * Math.PI * 2 + turn; return `<path fill="${light}" d="M${spot(r1, a)}L${spot(r2, a)} ${spot(r2 + 5, b)} ${spot(r1, b)}z"/><path fill="${dark}" d="M${spot(r1, b)}L${spot(r2 + 5, b)} ${spot(r2, c)} ${spot(r1, c)}z"/>`; }).join(''); root.querySelector('svg').innerHTML = `<g stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="${dark}" d="M92 170 66 262l26-14 16 20 16-86z"/><path fill="${light}" d="m146 170 28 92-26-14-16 20-16-86z"/></g><g stroke="#17191c" stroke-width="1.5" stroke-linejoin="round">${ring(66, 98, 22, 0)}<circle cx="120" cy="108" r="74" fill="#17191c"/>${ring(44, 70, 18, .1)}</g><circle cx="120" cy="108" r="48" fill="#fffaf0" stroke="#17191c" stroke-width="3"/><text x="119" y="121" text-anchor="middle" style="font: 850 42px var(--u-font); letter-spacing: -2.4px">${place}</text>`; root.querySelector('svg').ariaLabel = `${place} prize rosette`; root.querySelector('h3').textContent = who; root.querySelector('p').textContent = why; picks.forEach((b, i) => { b.ariaPressed = i === n; }); };
picks.forEach((b, i) => b.addEventListener('click', () => show(i))); show(0);
</script>
```

## Scratch card
You have to rub it off yourself.
> Build the scratch card for a school fair's website.
- You rub with a finger or the mouse, and what's under it shows.
- Once most of it's off, the rest falls away.
- Three the same wins, and it says what you've won in words.
- There's a button that scratches it for people who can't.
Avoid: a spinning wheel, a countdown, asking for an email address first.
Done: grown adults scratch every last bit.
Also: scratch to reveal, prize, lottery, instant win
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-rub { --w: 18rem; } .u-rub .ticket { padding: 16px; color: #17191c; background: #f8b62b; border: 2px solid #17191c; border-radius: 10px; } .u-rub .ticket h3 { font-size: 2rem; } .u-rub .ticket p { margin: 2px 0 12px; } .u-rub .under { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; padding: 10px; background: #fff; border: 2px solid #17191c; border-radius: 6px; overflow: hidden; } .u-rub canvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: grab; touch-action: none; transition: opacity .3s; } .u-rub canvas.off { opacity: 0; pointer-events: none; } .u-rub > p { min-height: 2.8em; margin: 12px 0; font-weight: 650; } .u-rub footer { display: flex; gap: 8px; } .u-rub footer button { flex: 1; }
</style>
<section class="u-box u-rub"><div class="ticket"><h3>Rub for a prize</h3><p>Three the same wins</p><div class="under"></div></div><p role="status"></p><footer><button type="button" class="u-btn">Do it for me</button><button type="button" class="u-btn">New card</button></footer></section>
<script>
const things = [['teapot', 'teapots', '<path fill="#f2542d" d="M14 26q-10-2-8-12 4 4 9 4 2-6 11-6t13 8q8 0 7 9t-9 7q-3 8-12 8-11 0-11-18z"/><path fill="none" d="M39 24q5 0 4 5t-6 3"/><path d="M22 12h8M26 8v3"/>'], ['goose', 'geese', '<path fill="#fff" d="M14 20V10q0-6 6-6t6 6v14q12-4 20 2-2 14-16 14-14 0-16-10z"/><path fill="#f8b62b" d="m14 9-10 3 10 3z"/><path d="M19 9h.1M26 40v6M32 40v6"/>'], ['boot', 'boots', '<path fill="#16794a" d="M14 4h16v24q14 0 16 8v6H14z"/><path d="M14 36h32M14 12h16"/>']], root = document.querySelector('.u-rub'), under = root.querySelector('.under'), said = root.querySelector('[role="status"]'), [auto, again] = root.querySelectorAll('footer button'); let got, canvas, pen, last, rubs = 0;
const deal = () => { got = Math.random() < .5 || !got ? [0, 0, 0] : [0, 1, 2].map(() => Math.random() * 3 | 0); under.innerHTML = `${got.map(i => `<svg viewBox="0 0 50 50" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${things[i][2]}</svg>`).join('')}<canvas></canvas>`; canvas = under.lastChild; const { clientWidth: w, clientHeight: h } = under; canvas.width = w * 2; canvas.height = h * 2; pen = canvas.getContext('2d'); pen.scale(2, 2); pen.fillStyle = '#8b9097'; pen.fillRect(0, 0, w, h); pen.strokeStyle = '#a9aeb4'; pen.lineWidth = 5; for (let x = -h; x < w; x += 13) { pen.beginPath(); pen.moveTo(x, h); pen.lineTo(x + h, 0); pen.stroke(); } pen.globalCompositeOperation = 'destination-out'; pen.lineWidth = 30; pen.lineCap = 'round'; said.textContent = 'Rub the grey bit'; auto.disabled = false; rubs = 0;
  canvas.addEventListener('pointerdown', event => { canvas.setPointerCapture(event.pointerId); last = null; rub(event); }); canvas.addEventListener('pointermove', event => { if (event.buttons) rub(event); }); };
const rub = event => { const b = canvas.getBoundingClientRect(), x = event.clientX - b.x, y = event.clientY - b.y; pen.beginPath(); pen.moveTo(...last ?? [x, y]); pen.lineTo(x, y + .1); pen.stroke(); last = [x, y]; if (++rubs % 8) return; const { data } = pen.getImageData(0, 0, canvas.width, canvas.height); let clear = 0, all = 0; for (let i = 3; i < data.length; i += 1600) { all++; if (!data[i]) clear++; } if (clear / all > .6) finish(); };
const finish = () => { canvas.classList.add('off'); auto.disabled = true; const same = got.every(i => i === got[0]); said.textContent = same ? `Three ${things[got[0]][1]}. You’ve won a ${things[got[0]][0]}. Ask at the tea tent.` : `No luck. That’s ${new Intl.ListFormat('en-GB').format(got.map(i => `a ${things[i][0]}`))}.`; };
auto.addEventListener('click', finish); again.addEventListener('click', deal); deal();
</script>
```

## Care label
Five little signs, finally explained.
> Build the washing guide for a knitwear shop's product page.
- The signs are the ones sewn into the jumper.
- Pressing one says what it means, and what happens if you don't.
- The one that ruins things most often is open to start with.
- It fits on a phone held up next to the machine.
Avoid: a table of twenty symbols, "refer to garment", Latin for wool.
Done: the jumper's still the same size in March.
Also: laundry symbols, washing instructions, garment care, wool
Stage: 420
```html
<style>
/*kit*/
.u-care { --w: 19rem; } .u-care .tag { padding: 30px 12px 16px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-top: 26px solid #7b1832; } .u-care .tag::before { content: ""; display: block; margin: -42px 0 26px; border-top: 4px dashed #fffaf0; } .u-care h3 { text-align: center; } .u-care .signs { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; margin: 14px 0; } .u-care button { padding: 6px; background: none; border: 2px solid transparent; border-radius: 6px; cursor: pointer; } .u-care button:hover { border-color: #17191c60; } .u-care [aria-pressed="true"] { background: #f8b62b; border-color: #17191c; } .u-care .tag p { min-height: 7em; } .u-care p b { display: block; font-size: 1.25rem; letter-spacing: -.03em; }
</style>
<section class="u-box u-care"><div class="tag"><h3>Pure wool</h3><div class="signs"></div><p role="status"></p></div></section>
<script>
const no = '<path d="m4 4 32 32M36 4 4 36"/>', signs = [['Wash at 30', 'Cooler’s fine. Hotter, and it’ll fit a doll.', '<path d="M3 11l5 22h24l5-22M3 11q4 5 8.5 0t8.5 0 8.5 0 8.5 0"/><text x="20" y="29" text-anchor="middle" stroke="none" fill="#17191c" style="font: 800 15.5px var(--u-font); letter-spacing: -.8px">30</text>'], ['No bleach', 'It goes yellow, then it goes in the bin.', `<path d="M20 5 36 34H4z"/>${no}`], ['No tumble dryer', 'This is the one that shrinks it. Dry it flat, on a towel, away from the cat.', `<path d="M5 5h30v30H5z"/><circle cx="20" cy="20" r="11"/>${no}`], ['Warm iron', 'Two dots, and a damp cloth in between.', '<path d="M4 32h32l-4-18H16Q6 14 4 32zM13 14V8h19"/><path stroke-width="4" d="M17 24h.1M25 24h.1"/>'], ['Dry clean if you like', 'You don’t need to. They’ll be nice about it.', '<circle cx="20" cy="20" r="15"/><text x="20" y="27" text-anchor="middle" stroke="none" fill="#17191c" style="font: 800 19px var(--u-font)">P</text>']], care = document.querySelector('.u-care'), box = care.querySelector('.signs');
box.innerHTML = signs.map(([name, , art]) => `<button type="button" aria-label="${name}"><svg viewBox="0 0 40 40" fill="none" stroke="#17191c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${art}</svg></button>`).join('');
const show = n => { care.querySelector('p').innerHTML = `<b>${signs[n][0]}</b>${signs[n][1]}`; [...box.children].forEach((b, i) => { b.ariaPressed = i === n; }); }; [...box.children].forEach((b, i) => b.addEventListener('click', () => show(i))); show(2);
</script>
```

## Clip-out coupon
The scissors go round, then it's yours.
> Build the money-off voucher for a garden centre's newsletter.
- It has a dotted line and a pair of scissors, so everyone knows what to do.
- Cutting it out is one press, and the scissors go all the way round.
- What you save is the headline. The small print is one honest line.
- Once it's cut, it shows the code for the till.
Avoid: "CLAIM NOW", a countdown, a code you have to scroll for.
Done: people use it on something they were going to buy anyway.
Also: voucher, discount, money off, clip coupon
Stage: half 400
```html
<style>
/*kit*/
/*btn*/
.u-clip { --w: 26rem; } .u-clip .cut { position: relative; margin: 6px 6px 18px; padding: 24px clamp(18px, 6vw, 32px) 26px; text-align: center; color: #17191c; background: #fffaf0; transition: rotate .25s, box-shadow .25s; } .u-clip .cut.done { rotate: -2.5deg; box-shadow: 6px 8px 0 #17191c; } .u-clip .cut svg { position: absolute; inset: 0; height: 100%; overflow: visible; } .u-clip .cut b { display: block; font-size: clamp(3.5rem, 19vw, 5.5rem); line-height: .86; font-weight: 850; letter-spacing: -.07em; } .u-clip .cut p { font-size: 1.125rem; } .u-clip .cut p:last-of-type { margin-top: 10px; font-size: 1rem; }
</style>
<section class="u-box u-clip"><div class="cut"><b>£5 off</b><p>anything with roots</p><p role="status">When you spend £20. Until 31 May.</p><svg aria-hidden="true" fill="none"><path class="line" stroke="#17191c" stroke-width="3" stroke-dasharray="9 8"/><path class="done" stroke="var(--u-tint)" stroke-width="6"/><g class="blades" stroke="#17191c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path fill="#cfd4da" d="M-4-3 26 8q-10 4-18-2zM-4 3 26-8q-10-4-18 2z"/><circle cx="-13" cy="-7" r="7" fill="#f2542d"/><circle cx="-13" cy="7" r="7" fill="#f2542d"/></g></svg></div><button type="button" class="u-btn main">Cut it out</button></section>
<script>
const clip = document.querySelector('.u-clip'), cut = clip.querySelector('.cut'), [line, gap] = cut.querySelectorAll('svg > path'), blades = cut.querySelector('.blades'), button = clip.querySelector('button'), still = matchMedia('(prefers-reduced-motion: reduce)');
const at = t => { const all = line.getTotalLength(), p = line.getPointAtLength(t * all), q = line.getPointAtLength(Math.min(all, t * all + 1)); blades.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${t >= 1 ? -90 : Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI})`); gap.setAttribute('stroke-dasharray', `${t * all} ${all}`); };
new ResizeObserver(() => { const d = `M30 1H${cut.clientWidth - 1}V${cut.clientHeight - 1}H1V1H30`; line.setAttribute('d', d); gap.setAttribute('d', d); if (!cut.classList.contains('done')) at(0); }).observe(cut);
button.addEventListener('click', () => { button.disabled = true; button.textContent = 'Snip, snip'; const begin = performance.now(), step = now => { const t = still.matches ? 1 : Math.max(0, Math.min(1, (now - begin) / 1700)); at(t); if (t < 1) return requestAnimationFrame(step); cut.classList.add('done'); blades.style.display = 'none'; gap.style.display = line.style.display = 'none'; cut.querySelector('[role="status"]').innerHTML = 'Say <strong>marigold</strong> at the till.'; button.textContent = 'It’s yours'; }; requestAnimationFrame(step); });
</script>
```

## Certificate
A border nobody could forge, and one person's name.
> Build the certificate for people who finish a bricklaying course.
- The border is drawn by a sum, like the ones on banknotes.
- The name is the biggest thing, and it's typed in once.
- It says what they can do now, not what they attended.
- It's dated, signed, and prints on one sheet.
Avoid: a gold gradient, a script font, "has successfully completed".
Done: it's in a frame in the hall.
Also: diploma, award certificate, qualification, guilloche
Stage: half 500
```html
<style>
/*kit*/
/*field*/
.u-diploma { --w: 28rem; } .u-diploma .page { position: relative; display: grid; align-content: center; justify-items: center; min-height: 312px; margin-bottom: 14px; padding: 46px 40px 40px; text-align: center; color: #17191c; background: #fffaf0; } .u-diploma .page > svg:first-child { position: absolute; inset: 0; height: 100%; } .u-diploma .who { max-width: 100%; margin: 6px 0 10px; font-size: clamp(2.25rem, 11vw, 3.5rem); line-height: .92; font-weight: 850; letter-spacing: -.06em; text-wrap: balance; overflow-wrap: anywhere; } .u-diploma .sign { width: 120px; margin-top: 12px; } .u-diploma .u-field { width: 100%; }
</style>
<section class="u-box u-diploma"><article class="page"><svg aria-hidden="true" fill="none"></svg><p>The Leeds School of Building says</p><p class="who" role="status"></p><p>can lay a straight wall, and has laid one. It’s round the back.</p><svg class="sign" viewBox="0 0 120 40" role="img" aria-label="Signed" fill="none" stroke="#17191c" stroke-width="2.5" stroke-linecap="round"><path d="M6 28C14 2 26 2 20 20s8 8 12-4 8-4 6 6 10 4 14-6 4 12 12 2 12-22 14-10-12 26-16 22 20-20 32-20 10 6 16 2"/></svg><p class="when"></p></article><label class="u-field"><span class="u-label">Who’s it for?</span><input class="u-input" value="Samira Haddad" maxlength="40" autocomplete="off"></label></section>
<script>
const root = document.querySelector('.u-diploma'), page = root.querySelector('.page'), border = page.querySelector('svg'), box = root.querySelector('input'), show = () => { root.querySelector('.who').textContent = box.value.trim() || 'Somebody'; };
new ResizeObserver(() => { const { clientWidth: w, clientHeight: h } = page, m = 18, round = 2 * (w + h - 4 * m), n = Math.round(round / 6), spots = Array.from({ length: n }, (_, i) => { let d = i / n * round; const a = w - 2 * m, b = h - 2 * m; if (d < a) return [m + d, m]; if ((d -= a) < b) return [w - m, m + d]; if ((d -= b) < a) return [w - m - d, h - m]; return [m, h - m - (d - a)]; }); border.innerHTML = [[11, '#ab1c55'], [6, '#2745bd']].map(([r, k]) => `<path stroke="${k}" stroke-width=".8" d="${spots.map(([x, y]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`).join('')}"/>`).join(''); }).observe(page);
root.querySelector('.when').textContent = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); box.addEventListener('input', show); show();
</script>
```

## Advent calendar
A house with twenty-four windows.
> Build the December page for a street's community website.
- Each day is a window, and the numbers are in the wrong order on purpose.
- You can open today and anything before it.
- Trying a later one tells you how long to wait.
- Behind each is something small and daft.
Avoid: a grid of red squares, chocolate, music that starts by itself.
Done: next door's children come round to see number nine.
Also: countdown calendar, doors, Christmas, daily reveal
Stage: half 560
```html
<style>
/*kit*/
.u-advent { --w: 25rem; text-align: center; } .u-advent > svg { margin-bottom: -3px; } .u-advent .wall { display: grid; grid-template-columns: repeat(6, 1fr); gap: clamp(5px, 1.8vw, 10px); margin: 0 5%; padding: clamp(8px, 3vw, 16px); background: #b0300c; border: 3px solid #17191c; } .u-advent button { aspect-ratio: 4 / 5; min-width: 0; padding: 0; font: 800 1.25rem/1 var(--u-font); letter-spacing: -.04em; color: #17191c; background: #8ecbf5; border: 2px solid #17191c; border-radius: 3px; cursor: pointer; } .u-advent .now { background: #fff; box-shadow: 0 0 0 3px #f8b62b; } .u-advent .open { padding: 10%; background: #ffe08a; } .u-advent p { min-height: 2.8em; margin-top: 12px; font-weight: 650; }
</style>
<section class="u-box u-advent"><svg viewBox="0 0 400 84" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#7b1832" d="M296 6h32v50h-32z"/><path fill="#17191c" d="M4 82 200 8l196 74z"/><path fill="#fff" d="M4 82 200 8l196 74q-20 6-34-6-18 12-36-4-16 14-36-2-18 12-34-4-18 12-34-2-16 12-34-2-16 14-34 0-18 12-36 0-18 14-36 4-16 10-32 6-14 12-36 6-14 8-26 0z"/><path fill="#fff" d="M290 6h44v10h-44z"/></svg><div class="wall"></div><p role="status"></p></section>
<script>
const now = new Date(), today = now.getMonth() === 11 ? now.getDate() : 14, order = [17, 4, 22, 9, 13, 1, 6, 20, 11, 2, 24, 15, 10, 23, 3, 18, 7, 12, 19, 8, 14, 21, 5, 16], finds = [['a mince pie', '<path fill="#e2b06a" d="M4 14h16l-2 7H6z"/><path fill="#f4d9a0" d="M2 14q10-12 20 0z"/>'], ['one sock', '<path fill="#f2542d" d="M8 3h8v10l5 5q-3 5-8 2l-5-5z"/>'], ['a robin', '<path fill="#a5683e" d="M5 14q0-9 8-9t8 9-8 7-8-7z"/><path fill="#f2542d" d="M7 15q5-6 10 0-1 6-5 6t-5-6z"/><path d="M10 10h.1"/>'], ['a satsuma', '<circle cx="12" cy="13" r="8" fill="#f8b62b"/><path d="M12 5V2"/>'], ['a candle', '<path fill="#fff" d="M9 10h6v11H9z"/><path fill="#f2542d" d="M12 2q4 4 0 7-4-3 0-7z"/>'], ['a bell', '<path fill="#f8b62b" d="M5 18q3-2 3-8 0-5 4-5t4 5q0 6 3 8z"/><path d="M11 21h2"/>'], ['a snowball, melting', '<circle cx="12" cy="13" r="8" fill="#fff"/><path d="M4 21h16"/>'], ['a cracker with no joke in it', '<path fill="#c8dc4b" d="M8 8h8v8H8zM3 7l5 2v6l-5 2zM21 7l-5 2v6l5 2z"/>']], root = document.querySelector('.u-advent'), wall = root.querySelector('.wall'), said = root.querySelector('p'), open = new Set([4, 9]);
const show = () => { wall.innerHTML = order.map(n => { const seen = open.has(n), [what, art] = finds[n * 5 % 8]; return `<button type="button" data-n="${n}" class="${seen ? 'open' : n === today ? 'now' : ''}" aria-label="${n}${seen ? `, ${what}` : ''}">${seen ? `<svg viewBox="0 0 24 24" stroke="#17191c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${art}</svg>` : n}</button>`; }).join(''); };
wall.addEventListener('click', event => { const n = +event.target.closest('button')?.dataset.n; if (!n) return; if (n > today) { said.textContent = `Not yet. ${n - today === 1 ? 'One more sleep.' : `${n - today} more sleeps.`}`; return; } open.add(n); show(); said.textContent = `Behind ${n}: ${finds[n * 5 % 8][0]}.`; wall.querySelector(`[data-n="${n}"]`).focus(); }); said.textContent = `It’s the ${today}${['th', 'st', 'nd', 'rd'][today % 10 > 3 || (today > 10 && today < 14) ? 0 : today % 10]}. Find today’s window.`; show();
</script>
```

## Paper fortune teller
Pick a colour, pick a number, find out about your Thursday.
> Build the folded-paper one from the playground, for the back of a wedding menu.
- Pick a colour and it opens and shuts once for every letter.
- Pick a number and it counts that many, first one way and then the other, so you see different numbers each time.
- The last number lifts a flap, and there's your fortune.
- Every fortune is something somebody might really say.
Avoid: a crystal ball, a spinner while it "thinks", horoscopes.
Done: the whole table wants a go.
Also: cootie catcher, chatterbox, origami, fortune, playground game, salt cellar
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-teller { --w: 20rem; text-align: center; } .u-teller .paper { position: relative; aspect-ratio: 1; margin: 16px 0; } .u-teller .flap { position: absolute; display: grid; place-items: center; width: 37%; height: 37%; padding: 0; font: 800 1.125rem/1 var(--u-font); letter-spacing: -.02em; color: var(--on, #17191c); background: #fffaf0; border: 3px solid #17191c; border-radius: 3px; cursor: pointer; transition: translate .2s; } .u-teller .flap::before { content: ""; position: absolute; inset: 0; background: #17191c; opacity: .1; clip-path: polygon(var(--fold)); } .u-teller .flap::after { content: ""; position: absolute; inset: 11% 9%; background: var(--is); clip-path: polygon(6% 12%, 22% 3%, 38% 9%, 57% 1%, 74% 8%, 91% 4%, 97% 24%, 92% 41%, 99% 62%, 93% 80%, 96% 95%, 77% 92%, 61% 99%, 43% 93%, 25% 98%, 8% 92%, 4% 74%, 9% 55%, 1% 36%); } .u-teller .flap:hover::after { inset: 6% 4%; } .u-teller .paper button:focus-visible { z-index: 2; outline: 4px solid var(--u-ink); outline-offset: 2px; } .u-teller .flap span { position: relative; z-index: 1; } .u-teller .flap:nth-of-type(1) { left: 13%; top: 13%; --is: #f2542d; --fold: 100% 0, 100% 100%, 0 100%; } .u-teller .flap:nth-of-type(2) { left: 50%; top: 13%; --is: #7b1832; --on: #fff; --fold: 0 0, 100% 100%, 0 100%; } .u-teller .flap:nth-of-type(3) { left: 13%; top: 50%; --is: #c8dc4b; --fold: 0 0, 100% 0, 100% 100%; } .u-teller .flap:nth-of-type(4) { left: 50%; top: 50%; --is: #8ecbf5; --fold: 0 0, 100% 0, 0 100%; } .u-teller .paper.across .flap:nth-of-type(odd) { translate: -35% 0; } .u-teller .paper.across .flap:nth-of-type(even) { translate: 35% 0; } .u-teller .paper.down .flap:nth-of-type(-n + 2) { translate: 0 -35%; } .u-teller .paper.down .flap:nth-of-type(n + 3) { translate: 0 35%; } .u-teller .in { position: absolute; inset: 13% 37%; display: grid; background: #fffaf0; border: 3px solid #17191c; visibility: hidden; } .u-teller .across .in { visibility: visible; } .u-teller .down .in { inset: 37% 13%; grid-auto-flow: column; visibility: visible; } .u-teller .in button { min-width: 0; padding: 0; font: 850 1.625rem/1 var(--u-font); color: #17191c; background: #fffaf0; border: 0; cursor: pointer; } .u-teller .in button:nth-child(even) { background: #f3dfc4; } .u-teller .in button:hover { background: #f8d778; } .u-teller .says { position: absolute; inset: 16% 6%; z-index: 1; display: grid; place-content: center; gap: 10px; padding: 18px; font-size: 1.5rem; line-height: 1.15; font-weight: 850; letter-spacing: -.035em; color: #17191c; background: #fffaf0; border: 3px solid #17191c; border-radius: 4px; transform-origin: top; animation: u-teller-lift .3s; } .u-teller .says small { font-size: 1rem; font-weight: 600; letter-spacing: 0; } @keyframes u-teller-lift { from { transform: scaleY(0); } }
</style>
<section class="u-box u-teller"><h3 role="status"></h3><div class="paper"><button type="button" class="flap"><span>Coral</span></button><button type="button" class="flap"><span>Plum</span></button><button type="button" class="flap"><span>Lime</span></button><button type="button" class="flap"><span>Sky</span></button><div class="in"></div><p class="says" hidden></p></div><button type="button" class="u-btn">Start again</button></section>
<script>
const root = document.querySelector('.u-teller'), paper = root.querySelector('.paper'), inside = root.querySelector('.in'), says = root.querySelector('.says'), head = root.querySelector('h3'), again = root.querySelector('.u-btn');
const sides = [[3, 4, 7, 8], [1, 2, 5, 6]], fortunes = ['It’s in your other coat.', 'Ring your sister first.', 'Yes, but not on a Tuesday.', 'Somebody’s about to offer you the last one. Take it.', 'You already know. You just want someone to say it.', 'It’ll rain, and you’ll be glad it did.', 'Wear the good shoes.', 'Not the blue one.']; let moves, stage, busy, timer;
const pose = () => { paper.className = `paper${stage === 'colour' && !busy ? '' : moves % 2 ? ' across' : ' down'}`; inside.innerHTML = sides[moves % 2].map(n => `<button type="button" aria-label="Number ${n}">${n}</button>`).join(''); };
const count = (words, then, text) => { busy = true; let i = 0; const next = () => { if (!root.isConnected) return; if (i === words.length) { busy = false; stage = then; head.textContent = text; pose(); inside.firstChild.focus({ preventScroll: true }); return; } moves++; head.textContent = words.slice(0, ++i).join(' '); pose(); timer = setTimeout(next, i === words.length ? 620 : 400); }; next(); };
const reset = () => { clearTimeout(timer); moves = 0; stage = 'colour'; busy = false; says.hidden = true; head.textContent = 'Pick a colour'; again.disabled = true; pose(); };
paper.addEventListener('click', event => { const b = event.target.closest('button'); if (!b || busy) return; again.disabled = false; if (stage === 'colour' && b.classList.contains('flap')) count([...b.textContent.toUpperCase()], 'number', 'Now pick a number'); else if (stage === 'number' && !b.classList.contains('flap')) count(Array.from({ length: +b.textContent }, (_, i) => i + 1), 'last', 'One more, and lift the flap'); else if (stage === 'last' && !b.classList.contains('flap')) { const n = +b.textContent; stage = 'done'; head.textContent = `Number ${n} says`; says.textContent = fortunes[n - 1]; says.hidden = false; again.focus({ preventScroll: true }); } });
again.addEventListener('click', () => { reset(); paper.querySelector('.flap').focus({ preventScroll: true }); }); reset();
</script>
```
