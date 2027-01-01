---
title: Learning
order: 36
group: Reading and media
intro: Getting it wrong is the useful part. Say why, let them try again, and leave out the confetti.
ink: sky
cover: label-the-diagram 600
---

## Flashcard
Question on the front, answer on the back.
> Build the card for a phrasebook of words that don't translate.
- It turns over like a card, and the back is worth reading.
- You say if you knew it. That decides when it comes back.
- It tells you when: tomorrow, or in nine days.
- Space turns it, and the arrows answer.
Avoid: a streak, a percentage, swiping as the only way.
Done: they remember "cwtch" a month later.
Also: spaced repetition, study card, vocabulary, flip card quiz
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-flash .card { display: grid; align-content: center; gap: 10px; width: 100%; height: 270px; padding: 24px; font: inherit; text-align: center; color: #17191c; background: #fffaf0; border: 1px solid #17191c; border-radius: var(--u-r-panel); box-shadow: 4px 4px 0 #17191c; cursor: pointer; } .u-flash .card b { font-size: 3.25rem; line-height: 1; font-weight: 850; letter-spacing: -.055em; } .u-flash .card.over { background: #f8b62b; } .u-flash .card.over b { font-size: 1.75rem; line-height: 1.1; letter-spacing: -.04em; } .u-flash .acts { display: flex; gap: 8px; margin: 18px 0 8px; } .u-flash .acts button { flex: 1; } .u-flash p { min-height: 1.4em; text-align: center; }
</style>
<section class="u-box u-flash"><button type="button" class="card" aria-live="polite"></button><div class="acts"><button type="button" class="u-btn">Not yet</button><button type="button" class="u-btn main">Knew it</button></div><p role="status">Press the card to turn it over</p></section>
<script>
const cards = [['Cwtch', 'Welsh', 'A hug, and the cupboard under the stairs'], ['Tsundoku', 'Japanese', 'Buying books and never reading them'], ['Sobremesa', 'Spanish', 'Staying at the table, talking, long after lunch'], ['Kummerspeck', 'German', 'The weight you put on by being sad']], root = document.querySelector('.u-flash'), card = root.querySelector('.card'), [no, yes] = root.querySelectorAll('.acts button'), said = root.querySelector('p'), still = matchMedia('(prefers-reduced-motion: reduce)'); let at = 0, over = false;
const show = () => { const [word, from, means] = cards[at]; card.classList.toggle('over', over); card.innerHTML = over ? `<b>${means}</b>` : `<b>${word}</b><span>${from}</span>`; }, swing = (a, b) => still.matches ? null : card.animate({ transform: [a, b].map(d => `perspective(900px) rotateY(${d}deg)`) }, 150).finished;
const turn = async () => { await swing(0, 90); over = !over; show(); swing(-90, 0); }, answer = knew => { said.textContent = knew ? 'Good. You’ll see that again in nine days.' : 'It’ll come back tomorrow.'; at = (at + 1) % cards.length; over = false; show(); };
card.addEventListener('click', turn); no.addEventListener('click', () => answer(false)); yes.addEventListener('click', () => answer(true)); root.addEventListener('keydown', event => { if (event.key === 'ArrowRight') answer(true); if (event.key === 'ArrowLeft') answer(false); }); show();
</script>
```

## Multiple choice
Every wrong answer has a reason.
> Build the question block for a science museum's website.
- One question, four answers, one press.
- A wrong answer explains that particular mistake, and lets you try again.
- The right one says why it's right, in a sentence.
- Letters A to D work from the keyboard.
Avoid: "Incorrect!", a timer, four answers where one is a joke.
Done: they come away knowing something, whichever they pressed.
Also: quiz, question, test, mcq
Stage: 520
```html
<style>
/*kit*/
.u-quiz h3 { margin-bottom: 14px; font-size: 1.875rem; } .u-quiz button { display: grid; grid-template-columns: 34px 1fr; gap: 12px; align-items: center; width: 100%; min-height: 54px; margin-bottom: 8px; padding: 8px 12px 8px 8px; font: 600 1rem/1.25 var(--u-font); text-align: left; color: #17191c; background: #fff; border: 1px solid #17191c; border-radius: var(--u-r-control); cursor: pointer; } .u-quiz button:hover { background: #fff4d6; } .u-quiz button b { display: grid; place-items: center; height: 34px; color: #fff; background: #17191c; border-radius: 4px; } .u-quiz .no { color: #555b63; text-decoration: line-through; background: #dfe3ea; } .u-quiz .yes { color: #fff; background: #16794a; } .u-quiz .yes b { color: #17191c; background: #fff; } .u-quiz p { min-height: 4.2em; padding-top: 6px; font-size: 1.0625rem; }
</style>
<section class="u-box u-quiz"><h3>Why does the moon change shape?</h3><div></div><p role="status"></p></section>
<script>
const answers = [['The Earth’s shadow falls on it', 'That does happen, but only in an eclipse. It’s a couple of times a year, not every month.'], ['We see more or less of its lit side', 'Yes. Half of it is always lit. As it goes round us, we see that half from the side, then face on.', true], ['Clouds get in the way', 'Clouds hide it, but they’d hide the stars next to it as well.'], ['It’s closer some nights', 'It is, a bit. That makes it look bigger, not a different shape.']], root = document.querySelector('.u-quiz'), box = root.querySelector('div');
box.innerHTML = answers.map(([text], i) => `<button type="button"><b>${'ABCD'[i]}</b>${text}</button>`).join('');
const press = i => { const b = box.children[i]; if (!b || box.querySelector('.yes')) return; b.className = answers[i][2] ? 'yes' : 'no'; root.querySelector('p').textContent = answers[i][1] + (answers[i][2] ? '' : ' Try another.'); };
box.addEventListener('click', event => press([...box.children].indexOf(event.target.closest('button')))); root.addEventListener('keydown', event => press('abcd'.indexOf(event.key.toLowerCase())));
</script>
```

## Fill the gaps
Words on the table, holes in the sentence.
> Build the gap exercise for an evening class learning English.
- The words are laid out, and pressing one puts it in the next gap.
- Pressing a filled gap takes the word back.
- Checking marks each gap, and leaves the right ones in.
- It reads as a real story, not five sentences about Peter.
Avoid: typing on a phone, red all over, one mark for the whole thing.
Done: they finish it and laugh at the end.
Also: cloze, gap fill, missing words, language exercise
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-gaps { --w: 34rem; } .u-gaps p { font-size: 1.375rem; line-height: 2.05; } .u-gaps p span { white-space: nowrap; } .u-gaps p button { min-width: 5.5rem; height: 40px; padding: 0 10px; font: 700 1.25rem/1 var(--u-font); color: #17191c; vertical-align: middle; background: #fff; border: 0; border-bottom: 3px solid #17191c; border-radius: 4px 4px 0 0; cursor: pointer; } .u-gaps p .right { background: #b9e3c8; } .u-gaps p .wrong { background: #ffbfa8; text-decoration: line-through; } .u-gaps div { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 12px; } .u-gaps .foot { display: flex; align-items: center; gap: 14px; margin: 0; }
</style>
<section class="u-box u-gaps"><p></p><div class="bank" role="group" aria-label="Words"></div><div class="foot"><button type="button" class="u-btn main">Check it</button><span role="status"></span></div></section>
<script>
const text = 'My neighbour has a parrot that _ like a telephone. Last week I _ out of the bath to answer it. When I got there, wet and _, the bird was _ at me.'.split('_'), right = ['rings', 'ran', 'cold', 'laughing'], bank = ['ran', 'laughing', 'rings', 'runs', 'cold'], put = [null, null, null, null], root = document.querySelector('.u-gaps'), story = root.querySelector('p'), words = root.querySelector('.bank'), said = root.querySelector('[role="status"]'); let marked = false;
const show = () => { story.innerHTML = text.map((t, i) => (i ? t.replace(/^[,.]/, '') : t) + (i < 4 ? `<span><button type="button" data-i="${i}" class="${marked && put[i] ? put[i] === right[i] ? 'right' : 'wrong' : ''}" aria-label="${put[i] ? `Gap ${i + 1}, ${put[i]}. Take it back` : `Gap ${i + 1}, empty`}">${put[i] ?? ''}</button>${/^[,.]/.exec(text[i + 1]) ?? ''}</span>` : '')).join(''); words.innerHTML = bank.filter(w => !put.includes(w)).map(w => `<button type="button" class="u-btn">${w}</button>`).join(''); };
words.addEventListener('click', event => { const i = put.indexOf(null); if (event.target.matches('button') && i >= 0) { put[i] = event.target.textContent; marked = false; show(); } });
story.addEventListener('click', event => { const { i } = event.target.dataset; if (i) { put[i] = null; show(); story.querySelector(`[data-i="${i}"]`).focus(); } });
root.querySelector('.main').addEventListener('click', () => { marked = true; const n = put.filter((w, i) => w === right[i]).length; show(); said.textContent = put.includes(null) ? 'There’s still a gap.' : n === 4 ? 'All four. Poor neighbour.' : `${n} right. Press the crossed ones to take them back.`; }); show();
</script>
```

## Match pairs
Draw a line from one to the other.
> Build the matching game for a class learning animal words.
- You press one on the left and one on the right, and a line joins them.
- Lines can cross, and any of them can be undone.
- A wrong pair stays there with a break in it until you fix it.
- It works with the keyboard, in the same order.
Avoid: dragging only, pairs that vanish, a buzzer.
Done: they can say who lives in a drey.
Also: matching exercise, connect, pair up, draw a line
Stage: half 460
```html
<style>
/*kit*/
.u-pairs { --w: 33rem; } .u-pairs h3 { margin-bottom: 14px; } .u-pairs > div { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 10px clamp(56px, 18vw, 120px); } .u-pairs button { min-height: 52px; padding: 6px 12px; font: 650 1.0625rem/1.2 var(--u-font); color: #17191c; background: #fff; border: 1px solid #17191c; border-radius: var(--u-r-control); cursor: pointer; } .u-pairs button:hover { background: #fff4d6; } .u-pairs [aria-pressed="true"] { background: #f8b62b; } .u-pairs svg { position: absolute; inset: 0; height: 100%; pointer-events: none; fill: none; stroke-width: 4; stroke-linecap: round; } .u-pairs p { min-height: 1.4em; margin-top: 14px; }
</style>
<section class="u-box u-pairs"><h3>Who lives where?</h3><div></div><p role="status">Press an animal, then its home</p></section>
<script>
const left = ['Squirrel', 'Otter', 'Badger', 'Eagle'], places = ['Eyrie', 'Sett', 'Drey', 'Holt'], right = { Squirrel: 'Drey', Otter: 'Holt', Badger: 'Sett', Eagle: 'Eyrie' }, joined = {}, root = document.querySelector('.u-pairs'), box = root.querySelector('div'), said = root.querySelector('p'); let held;
box.innerHTML = left.map((a, i) => `<button type="button" data-side="0">${a}</button><button type="button" data-side="1">${places[i]}</button>`).join('') + '<svg aria-hidden="true"></svg>'; const svg = box.querySelector('svg'), find = word => [...box.querySelectorAll('button')].find(b => b.textContent === word);
const show = () => { svg.setAttribute('viewBox', `0 0 ${box.clientWidth} ${box.clientHeight}`); svg.innerHTML = Object.entries(joined).map(([a, b]) => { const p = find(a), q = find(b), good = right[a] === b; return `<path stroke="${good ? '#16794a' : '#b0300c'}" ${good ? '' : 'stroke-dasharray="2 10"'} d="M${p.offsetLeft + p.offsetWidth} ${p.offsetTop + p.offsetHeight / 2}L${q.offsetLeft} ${q.offsetTop + q.offsetHeight / 2}"/>`; }).join(''); for (const b of box.querySelectorAll('button')) b.ariaPressed = b === held; };
box.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (!held || held.dataset.side === b.dataset.side) held = held === b ? null : b; else { const [a, c] = b.dataset.side === '1' ? [held, b] : [b, held], place = c.textContent; for (const k in joined) if (joined[k] === place) delete joined[k]; joined[a.textContent] = place; held = null; const good = Object.entries(joined).filter(([k, v]) => right[k] === v).length; said.textContent = right[a.textContent] !== place ? `Not the ${place.toLowerCase()}. Try that one again.` : good === 4 ? 'All four. You can go home now.' : `Yes. ${good} of 4.`; } show(); });
new ResizeObserver(show).observe(root); show();
</script>
```

## Put in order
Which came first?
> Build the history question where you put inventions in order.
- You press them from first to last, and each gets a number as you go.
- Pressing one again takes it out, and the rest close up.
- The answer shows the years, and which one surprises everybody.
- Nothing needs dragging.
Avoid: a sortable list with handles, dates in the question, a bare tick or cross.
Done: they tell someone that the fax is older than the telephone.
Also: sequence, sequencing, ordering question, timeline quiz
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-first button.it { display: grid; grid-template-columns: 40px 1fr auto; gap: 12px; align-items: center; width: 100%; min-height: 56px; margin-bottom: 8px; padding: 7px 14px 7px 8px; font: 700 1.125rem/1.2 var(--u-font); text-align: left; color: #17191c; background: #fff; border: 1px solid #17191c; border-radius: var(--u-r-control); cursor: pointer; } .u-first .it i { display: grid; place-items: center; height: 40px; font: 850 1.5rem/1 var(--u-font); border: 2px dashed #17191c80; border-radius: 4px; } .u-first .it.on i { background: #f8b62b; border: 2px solid; } .u-first .it.bad i { background: #ffbfa8; } .u-first .it.good i { color: #fff; background: #16794a; } .u-first h3 { margin-bottom: 14px; } .u-first p { min-height: 2.8em; margin: 4px 0 10px; }
</style>
<section class="u-box u-first"><h3>Oldest first</h3><div></div><p role="status">Press them in order</p><button type="button" class="u-btn main" disabled>Check</button></section>
<script>
const things = [['Telephone', 1876], ['Fax machine', 1843], ['Tin opener', 1855], ['Tin can', 1810]], root = document.querySelector('.u-first'), box = root.querySelector('div'), check = root.querySelector('.main'); let order = [1], seen = false;
const answer = things.map((_, i) => i).sort((a, b) => things[a][1] - things[b][1]);
const show = () => { box.innerHTML = things.map(([name, year], i) => { const n = order.indexOf(i); return `<button type="button" class="it ${n < 0 ? '' : 'on'} ${seen ? answer[n] === i ? 'good' : 'bad' : ''}"><i>${n < 0 ? '' : n + 1}</i>${name}<span>${seen ? year : ''}</span></button>`; }).join(''); check.disabled = order.length < things.length; check.textContent = seen ? 'Again' : 'Check'; };
box.addEventListener('click', event => { const i = [...box.children].indexOf(event.target.closest('button')); if (i < 0 || seen) return; order = order.includes(i) ? order.filter(n => n !== i) : [...order, i]; show(); box.children[i].focus(); });
check.addEventListener('click', () => { if (seen) { order = []; seen = false; } else seen = true; show(); root.querySelector('p').textContent = !seen ? 'Press them in order' : order.every((n, i) => n === answer[i]) ? 'Right. Yes, tins came 45 years before tin openers.' : 'Not quite. For 45 years people opened tins with a chisel.'; }); show();
</script>
```

## Sort into groups
Left or right?
> Build the "will it float?" game for a primary school's tablet.
- One thing at a time, drawn big, and two places to put it.
- It falls in the water and does what it really does.
- The two groups fill up underneath, so you can see the pattern.
- The left and right arrow keys work.
Avoid: ten things on screen, dragging small pictures, stars.
Done: someone goes to try it with an orange in the sink.
Also: categorise, classify, sorting exercise, bucket
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
.u-sort-groups { --w: 32rem; } .u-sort-groups svg { margin: 12px 0; border: 1px solid #17191c; border-radius: var(--u-r-panel); } .u-sort-groups .thing { transition: transform .6s cubic-bezier(.4, 0, .5, 1.3); } .u-sort-groups div { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .u-sort-groups .u-btn { min-height: 56px; font-size: 1.125rem; } .u-sort-groups p { min-height: 2.8em; margin-bottom: 10px; } .u-sort-groups span { display: flex; flex-wrap: wrap; justify-content: center; min-height: 44px; } .u-sort-groups span svg { width: 44px; margin: 0; border: 0; }
</style>
<section class="u-box u-sort-groups"><h3></h3><svg viewBox="0 0 440 220" aria-hidden="true"></svg><p role="status">What will it do?</p><div><button type="button" class="u-btn">Float</button><button type="button" class="u-btn">Sink</button><span aria-hidden="true"></span><span aria-hidden="true"></span></div></section>
<script>
const things = [['An orange', 1, 'There’s air in the peel.', '<circle r="30" fill="#f2924a"/><path d="M-4-30q6-9 14-8" fill="none"/>'], ['The same orange, peeled', 0, 'No peel, no air. Down it goes.', '<circle r="25" fill="#f7b266"/><path d="M0-25V25M-22-12 22 12M22-12-22 12" fill="none"/>'], ['A house brick', 0, 'You knew that one.', '<path fill="#c25a3c" d="M-38-17h76v34h-76z"/><path d="M-38 0h76M-12-17V0M14 0v17" fill="none"/>'], ['A candle', 1, 'Wax is a bit lighter than water.', '<path fill="#fffaf0" d="M-10-30h20v60h-20z"/><path d="M0-30v-9" fill="none"/>'], ['A grape', 0, 'All that sugar makes it heavy.', '<circle r="17" fill="#8fb64a"/>']], root = document.querySelector('.u-sort-groups'), svg = root.querySelector('svg'), said = root.querySelector('p'), [up, down] = root.querySelectorAll('button'), groups = root.querySelectorAll('span'); let at = 0, busy;
svg.innerHTML = '<path fill="#cde9fc" d="M0 0h440v220H0z"/><path fill="#2f55e0" fill-opacity=".75" d="M0 92h440v128H0z"/><path stroke="#17191c" stroke-width="3" d="M0 92h440"/><g class="thing" stroke="#17191c" stroke-width="3" stroke-linejoin="round"></g>'; const thing = svg.querySelector('.thing');
const next = () => { thing.style.transition = 'none'; thing.innerHTML = things[at][3]; thing.style.transform = 'translate(220px, 44px)'; thing.getBoundingClientRect(); thing.style.transition = ''; root.querySelector('h3').textContent = things[at][0]; up.disabled = down.disabled = busy = false; };
const guess = floats => { if (busy) return; busy = up.disabled = down.disabled = true; const [, does, why] = things[at]; thing.style.transform = `translate(220px, ${does ? 88 : 184}px)`; said.textContent = `${floats === Boolean(does) ? 'Yes' : 'No'}, it ${does ? 'floats' : 'sinks'}. ${why}`; groups[does ? 0 : 1].insertAdjacentHTML('beforeend', `<svg viewBox="-44 -44 88 88" stroke="#17191c" stroke-width="4">${things[at][3]}</svg>`); setTimeout(() => { at = (at + 1) % things.length; if (!at) for (const g of groups) g.innerHTML = ''; next(); }, 2200); };
up.addEventListener('click', () => guess(true)); down.addEventListener('click', () => guess(false)); root.addEventListener('keydown', event => { if (event.key === 'ArrowLeft') guess(true); if (event.key === 'ArrowRight') guess(false); }); next();
</script>
```

## Label the diagram
Which bit is that?
> Build the labelling exercise for a geography lesson on volcanoes.
- One part lights up and you choose its name from the words below.
- A right name is written on the picture and stays there.
- A wrong one says what that word really means.
- You can jump to any part by pressing it.
Avoid: dragging tiny words, lines that cross, a photo with arrows.
Done: they can draw it from memory in the test.
Also: diagram quiz, name the parts, hotspot labels
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
.u-label-diagram { --w: 34rem; } .u-label-diagram svg { margin-bottom: 12px; border: 1px solid #17191c; border-radius: var(--u-r-panel); } .u-label-diagram svg text { font: 700 19px var(--u-font); fill: #17191c; } .u-label-diagram g[role] { cursor: pointer; } .u-label-diagram g:focus-visible { outline: 3px solid transparent; } .u-label-diagram g:focus-visible circle { stroke-width: 6; } .u-label-diagram div { display: flex; flex-wrap: wrap; gap: 8px; } .u-label-diagram p { min-height: 1.4em; margin-bottom: 10px; }
</style>
<section class="u-box u-label-diagram"><svg viewBox="0 0 440 280" role="group" aria-label="A volcano, cut in half"></svg><p role="status">What’s the yellow one?</p><div></div></section>
<script>
const parts = [['Crater', 220, 84, 'the dip at the top'], ['Magma', 220, 246, 'melted rock that’s still underground'], ['Vent', 220, 160, 'the pipe it comes up'], ['Lava', 326, 172, 'melted rock once it’s out'], ['Ash cloud', 246, 34, 'rock blown into dust']], done = new Set(), root = document.querySelector('.u-label-diagram'), svg = root.querySelector('svg'), bank = root.querySelector('div'), said = root.querySelector('p'); let on = 0;
bank.innerHTML = ['Vent', 'Lava', 'Crater', 'Ash cloud', 'Magma'].map(w => `<button type="button" class="u-btn">${w}</button>`).join('');
const show = () => { svg.innerHTML = `<path fill="#8ecbf5" d="M0 0h440v280H0z"/><path fill="#c98a52" d="M0 206h440v74H0z"/><path fill="#cfd4da" stroke="#17191c" stroke-width="2.5" d="M196 74q-46-4-34-30 4-24 34-18 14-26 48-16 34-8 40 16 26 2 22 24-4 24-44 22-24 14-66 2z"/><path fill="#7a5640" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="M22 208Q140 180 186 88q34 18 68 0 46 92 164 120z"/><path fill="none" stroke="#17191c" stroke-opacity=".4" stroke-width="2" d="M84 200q82-28 112-92M360 200q-84-28-114-92"/><path fill="#f2542d" stroke="#17191c" stroke-width="3" d="M208 92h24v122q58 4 62 32t-74 26-74-26 62-32z"/><path fill="none" stroke="#17191c" stroke-width="16" stroke-linecap="round" d="M248 94q24 54 76 78 34 14 56 26"/><path fill="none" stroke="#f2542d" stroke-width="10" stroke-linecap="round" d="M248 94q24 54 76 78 34 14 56 26"/>${parts.map(([name, x, y], i) => done.has(i) ? `<g role="button" tabindex="0" data-i="${i}" aria-label="${name}"><rect x="${x - name.length * 5 - 9}" y="${y - 15}" width="${name.length * 10 + 18}" height="29" rx="4" fill="#fff" stroke="#17191c" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle">${name}</text></g>` : `<g role="button" tabindex="0" data-i="${i}" aria-label="Part ${i + 1}, not named yet"><circle cx="${x}" cy="${y}" r="18" fill="${i === on ? '#f8b62b' : '#fff'}" stroke="#17191c" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle">${i === on ? '?' : ''}</text></g>`).join('')}`; for (const b of bank.children) b.disabled = [...done].some(i => parts[i][0] === b.textContent); };
bank.addEventListener('click', event => { const word = event.target.textContent, i = parts.findIndex(p => p[0] === word); if (i < 0 || on < 0) return; if (i === on) { done.add(i); on = parts.findIndex((_, k) => !done.has(k)); said.textContent = on < 0 ? 'That’s all five. Stand well back.' : `Yes: ${parts[i][3]}.`; } else said.textContent = `${word} is ${parts[i][3]}.`; show(); });
const jump = g => { if (g && !done.has(+g.dataset.i)) { on = +g.dataset.i; show(); svg.querySelector(`[data-i="${on}"]`).focus(); } }; svg.addEventListener('click', event => jump(event.target.closest('g[role]'))); svg.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); jump(event.target.closest('g[role]')); } }); show();
</script>
```

## Spelling tiles
Hear it, then build it.
> Build the spelling practice for children who find writing hard.
- It says the word out loud, as often as you ask.
- The letters are tiles, and pressing one puts it on the shelf.
- It marks letter by letter, so "neccessary" is nearly all right.
- There's a trick for remembering it, after you've tried.
Avoid: a text field with a red underline, showing the word first, a clock.
Done: they never forget "one collar, two sleeves".
Also: spelling test, letter tiles, dictation, word builder
Stage: half 420
```html
<style>
/*kit*/
/*btn*/
.u-spell-tiles { --w: 33rem; } .u-spell-tiles .shelf { display: flex; gap: 4px; min-height: 58px; margin: 16px 0; padding-bottom: 6px; border-bottom: 6px solid #17191c; } .u-spell-tiles .tray { display: flex; flex-wrap: wrap; gap: 6px; min-height: 56px; } .u-spell-tiles .tile { flex: 0 1 48px; min-width: 0; height: 52px; padding: 0; font: 850 1.5rem/1 var(--u-font); color: #17191c; background: #ffe7a1; border: 1px solid #17191c; border-radius: 5px; box-shadow: inset 0 -4px #e0b64c; cursor: pointer; } .u-spell-tiles .tile.right { background: #b9e3c8; box-shadow: inset 0 -4px #6fb58a; } .u-spell-tiles .tile.wrong { background: #ffbfa8; box-shadow: inset 0 -4px #e08767; } .u-spell-tiles p { min-height: 2.8em; margin: 14px 0 0; } .u-spell-tiles header .u-btn { flex: none; } .u-spell-tiles header { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
</style>
<section class="u-box u-spell-tiles"><header><h3>Spell what you hear</h3><button type="button" class="u-btn">Say it</button></header><div class="shelf" role="group" aria-label="Your word"></div><div class="tray" role="group" aria-label="Letters"></div><p role="status">Nine letters. “Is it … to feed the cat twice?”</p></section>
<script>
const word = 'necessary', tray = [...'ascnreyse'], shelf = [], root = document.querySelector('.u-spell-tiles'), [top_, bottom] = root.querySelectorAll('.shelf, .tray'), said = root.querySelector('p');
const show = () => { top_.innerHTML = shelf.map((i, n) => `<button type="button" class="tile ${shelf.length === word.length ? tray[i] === word[n] ? 'right' : 'wrong' : ''}" data-n="${n}" aria-label="${tray[i]}, take back">${tray[i]}</button>`).join(''); bottom.innerHTML = tray.map((l, i) => shelf.includes(i) ? '' : `<button type="button" class="tile" data-i="${i}">${l}</button>`).join(''); if (shelf.length === word.length) { const bad = shelf.filter((i, n) => tray[i] !== word[n]).length; said.textContent = bad ? `${bad} in the wrong place. A shirt has one collar and two sleeves: one c, two s.` : 'That’s it. One collar, two sleeves.'; } };
bottom.addEventListener('click', event => { if (event.target.dataset.i) { shelf.push(+event.target.dataset.i); show(); (bottom.querySelector('button') ?? top_.firstChild).focus(); } }); top_.addEventListener('click', event => { if (event.target.dataset.n) { shelf.splice(event.target.dataset.n, 1); show(); } });
root.querySelector('header button').addEventListener('click', () => { speechSynthesis.cancel(); const say = new SpeechSynthesisUtterance(word); say.lang = 'en-GB'; say.rate = .75; speechSynthesis.speak(say); }); show();
</script>
```

## Letter tracing
Start at the dot and follow the road.
> Build the handwriting practice for four-year-olds on a tablet.
- The letter is a road, wide enough for a small finger.
- There's a dot to start at, and it goes the way you'd write it.
- Going off the road doesn't fail. The ink just waits for you.
- "Show me" draws it slowly.
Avoid: dotted lines a millimetre wide, a buzzer, a grown-up's patience.
Done: they write an "a" on paper the same way round.
Also: handwriting, letter formation, draw along, tracing
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-tracing { text-align: center; } .u-tracing svg { margin-bottom: 12px; background: #fffaf0; border: 1px solid #17191c; border-radius: var(--u-r-panel); touch-action: none; cursor: crosshair; fill: none; stroke-linecap: round; stroke-linejoin: round; } .u-tracing div { display: flex; justify-content: center; gap: 8px; } .u-tracing p { min-height: 1.4em; margin-bottom: 10px; font-size: 1.125rem; font-weight: 700; }
</style>
<section class="u-box u-tracing"><svg viewBox="0 0 300 270" aria-hidden="true"><path stroke="#8ecbf5" stroke-width="2" stroke-dasharray="6 8" d="M0 66h300"/><path stroke="#17191c" stroke-opacity=".5" stroke-width="2" d="M0 232h300"/><path class="road" stroke="#17191c" stroke-width="50"/><path class="road" stroke="#fff" stroke-width="45"/><path class="road" stroke="#cfd4da" stroke-width="3" stroke-dasharray="2 12"/><path class="ink" stroke="#f2542d" stroke-width="28"/><circle r="11" fill="#17191c"/></svg><p role="status">Start at the dot</p><div><button type="button" class="u-btn">Show me</button><button type="button" class="u-btn">Another letter</button></div></section>
<script>
/*drag-js*/
const letters = { a: 'M206 92Q186 64 148 66 84 72 84 150T148 234Q206 230 206 156V74V206Q208 232 232 228', c: 'M212 96Q190 64 150 66 84 72 84 150T150 234Q190 236 214 204', s: 'M206 92Q184 62 144 68 100 76 104 108T152 148 204 190 154 234 92 206' }, root = document.querySelector('.u-tracing'), svg = root.querySelector('svg'), roads = svg.querySelectorAll('.road'), ink = svg.querySelector('.ink'), dot = svg.querySelector('circle'), said = root.querySelector('p'); let name = 'a', long, got = 0, timer;
const show = () => { ink.setAttribute('stroke-dasharray', `${Math.max(.01, got)} 9999`); const p = ink.getPointAtLength(got); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); if (got >= long - 4) said.textContent = `That’s a lovely ${name}`; };
const start = to => { clearInterval(timer); name = to; got = 0; for (const p of [...roads, ink]) p.setAttribute('d', letters[name]); long = ink.getTotalLength(); said.textContent = 'Start at the dot'; show(); };
drag(svg, event => { const b = svg.getBoundingClientRect(), x = (event.clientX - b.x) / b.width * 300, y = (event.clientY - b.y) / b.height * 270; let best = got; for (let d = got; d < Math.min(long, got + 46); d += 3) { const p = ink.getPointAtLength(d); if (Math.hypot(p.x - x, p.y - y) < 27) best = d; } if (best > got) { got = Math.min(long, best + 3); show(); } });
const [me, another] = root.querySelectorAll('button'); me.addEventListener('click', () => { start(name); timer = setInterval(() => { got += 4; if (got >= long) { got = long; clearInterval(timer); } show(); }, 24); }); another.addEventListener('click', () => { const all = Object.keys(letters); start(all[(all.indexOf(name) + 1) % all.length]); }); start('a');
</script>
```

## Times table
Seven eights is a rectangle.
> Build the times table for a classroom whiteboard.
- Pointing at a number fills the rectangle it stands for.
- The sum is written large above it, both ways round.
- Square numbers are marked, because they make a diagonal you can see.
- Arrow keys walk around it.
Avoid: a chart to memorise, a hundred small borders, a race against the clock.
Done: they can see why 7 × 8 and 8 × 7 are the same.
Also: multiplication, multiplication grid, maths table
Stage: half 540
```html
<style>
/*kit*/
.u-times { --w: 30rem; } .u-times h3 { margin-bottom: 12px; font-size: 2.75rem; line-height: 1; } .u-times h3 span { font-size: 1.125rem; font-weight: 500; letter-spacing: 0; } .u-times .grid { display: grid; grid-template-columns: repeat(10, 1fr); background: #17191c; border: 2px solid #17191c; gap: 1px; } .u-times button { min-width: 0; aspect-ratio: 1.1; padding: 0; font: 500 clamp(.875rem, 3.4vw, 1.0625rem)/1 var(--u-font); color: #17191c; background: #fff; border: 0; cursor: pointer; } .u-times .square { font-weight: 850; } .u-times .in { background: #f8b62b; } .u-times .on { color: #fff; background: #17191c; font-weight: 850; } .u-times button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -3px; }
</style>
<section class="u-box u-times"><h3 role="status"></h3><div class="grid" role="group" aria-label="Times table"></div></section>
<script>
const times = document.querySelector('.u-times'), grid = times.querySelector('.grid');
grid.innerHTML = Array.from({ length: 100 }, (_, i) => { const a = Math.floor(i / 10) + 1, b = i % 10 + 1; return `<button type="button" tabindex="-1" class="${a === b ? 'square' : ''}" aria-label="${a} times ${b}">${a * b}</button>`; }).join(''); const cells = [...grid.children];
const show = i => { const r = Math.floor(i / 10), c = i % 10; cells.forEach((b, k) => { b.classList.toggle('in', Math.floor(k / 10) <= r && k % 10 <= c); b.classList.toggle('on', k === i); b.tabIndex = k === i ? 0 : -1; }); times.querySelector('h3').innerHTML = `${r + 1} × ${c + 1} = ${(r + 1) * (c + 1)} <span>${r === c ? 'a square' : `and so is ${c + 1} × ${r + 1}`}</span>`; };
for (const type of ['pointerover', 'click']) grid.addEventListener(type, event => { const i = cells.indexOf(event.target); if (i >= 0) show(i); }); grid.addEventListener('keydown', event => { const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 10, ArrowUp: -10 }[event.key], i = cells.indexOf(document.activeElement) + step; if (step && cells[i]) { event.preventDefault(); show(i); cells[i].focus(); } }); show(67 - 1);
</script>
```

## Number line
Adding is just walking.
> Build the number line for a class meeting minus numbers for the first time.
- You choose where to stand and how far to walk, and it hops there.
- Each hop is one, so you can count them.
- Going past nought looks no different from any other step.
- The sum is written out above, as they'd write it.
Avoid: a rule about two minuses, a calculator, red for negatives.
Done: "minus three add seven" stops being frightening.
Also: negative numbers, addition, subtraction, counting on
Stage: half 420
```html
<style>
/*kit*/
/*range*/
.u-walkline { --w: 34rem; } .u-walkline h3 { font-size: 2.75rem; } .u-walkline svg { overflow: visible; margin: 6px 0 8px; } .u-walkline text { fill: currentColor; font: 600 15px var(--u-font); text-anchor: middle; } .u-walkline label { display: flex; justify-content: space-between; font-weight: 700; }
</style>
<section class="u-box u-walkline"><h3 role="status"></h3><svg height="112" aria-hidden="true"></svg><label for="from"><span>Stand at</span><output></output></label><div class="u-range"><input id="from" type="range" min="-8" max="8" value="-3"></div><label for="by"><span>Walk</span><output></output></label><div class="u-range"><input id="by" type="range" min="-8" max="8" value="7"></div></section>
<script>
const root = document.querySelector('.u-walkline'), svg = root.querySelector('svg'), [from, by] = root.querySelectorAll('input'), [a, b] = root.querySelectorAll('output'), neg = n => String(n).replace('-', '−');
const show = () => {
  const s = +from.value, d = +by.value, end = s + d, w = svg.clientWidth, low = Math.min(-8, end), high = Math.max(8, end), x = n => 14 + (n - low) / (high - low) * (w - 28), way = Math.sign(d), gap = Math.abs(x(1) - x(0)), every = gap < 19 ? 2 : 1; svg.setAttribute('viewBox', `0 0 ${w} 112`);
  svg.innerHTML = `<path stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M${x(low)} 76H${x(high)}"/>${Array.from({ length: high - low + 1 }, (_, i) => low + i).map(n => `<path stroke="currentColor" stroke-width="${n ? 2 : 4}" d="M${x(n)} ${n ? 70 : 64}V${n ? 82 : 88}"/>${every > 1 && n !== s && n !== end && (n % 2 || Math.min(Math.abs(n - s), Math.abs(n - end)) < 2) ? '' : `<text x="${x(n)}" y="106" style="font-weight: ${n === end || n === s ? 850 : 500}">${neg(n)}</text>`}`).join('')}${Array.from({ length: Math.abs(d) }, (_, i) => `<path fill="none" stroke="#2f55e0" stroke-width="4" stroke-linecap="round" d="M${x(s + i * way)} 72Q${x(s + (i + .5) * way)} ${72 - gap * 1.5} ${x(s + (i + 1) * way)} 72"/>`).join('')}<circle cx="${x(s)}" cy="76" r="9" fill="#fff" stroke="#17191c" stroke-width="3"/><circle cx="${x(end)}" cy="76" r="11" fill="#f2542d" stroke="#17191c" stroke-width="3"/>`;
  root.querySelector('h3').textContent = `${neg(s)} ${d < 0 ? '−' : '+'} ${Math.abs(d)} = ${neg(end)}`; a.textContent = neg(s); b.textContent = d ? `${Math.abs(d)} ${way > 0 ? 'to the right' : 'to the left'}` : 'nowhere'; for (const i of [from, by]) i.parentNode.style.setProperty('--at', (+i.value + 8) / 16);
};
for (const i of [from, by]) i.addEventListener('input', show); new ResizeObserver(show).observe(svg);
</script>
```

## Fraction bars
Two quarters is a half. Look.
> Build the fraction wall for a school's maths page.
- Every row is the same length, cut into more pieces each time.
- Pressing a piece fills the row up to there, and a line drops down the wall.
- Rows that meet the line exactly light up as well.
- The sentence lists them: "a half is 2 quarters, 3 sixths and 4 eighths".
Avoid: a cut-up pizza, a rule to learn, decimals.
Done: a child says "so they're all just a half".
Also: equivalent fractions, fraction wall, maths
Stage: half 460
```html
<style>
/*kit*/
.u-fractions { --w: 33rem; } .u-fractions h3 { min-height: 2.2em; margin-bottom: 12px; } .u-fractions .rows { position: relative; display: grid; gap: 4px; } .u-fractions .rows > div { display: flex; border: 2px solid #17191c; border-radius: 4px; overflow: hidden; background: #fff; } .u-fractions button { flex: 1; min-width: 0; height: 42px; padding: 0; font: 700 1rem/1 var(--u-font); color: #17191c; background: none; border: 0; border-left: 2px solid #17191c; cursor: pointer; } .u-fractions button:first-child { border-left: 0; } .u-fractions .in { background: #cfd4da; } .u-fractions .same .in { background: #f8b62b; } .u-fractions .rows::after { content: ""; position: absolute; top: -6px; bottom: -6px; left: calc(var(--at) * 100%); margin-left: -2px; border-left: 4px dashed #b0300c; pointer-events: none; transition: left .25s; } .u-fractions button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -4px; }
</style>
<section class="u-box u-fractions"><h3 role="status"></h3><div class="rows"></div></section>
<script>
const cuts = [1, 2, 3, 4, 6, 8], names = { 1: ['whole', 'wholes'], 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'] }, wall = document.querySelector('.u-fractions'), rows = wall.querySelector('.rows'), say = (n, d) => `${n} ${names[d][n > 1 ? 1 : 0]}`;
rows.innerHTML = cuts.map(d => `<div>${Array.from({ length: d }, (_, i) => `<button type="button" data-n="${i + 1}" data-d="${d}" aria-label="${say(i + 1, d)}">${d > 1 ? `¹⁄${'₀₁₂₃₄₅₆₇₈'[d]}` : '1'}</button>`).join('')}</div>`).join('');
const show = (n, d) => { const at = n / d, same = cuts.filter(c => Number.isInteger(at * c) && c !== d); rows.style.setProperty('--at', at); for (const b of rows.querySelectorAll('button')) { const exact = Number.isInteger(at * b.dataset.d); b.parentNode.classList.toggle('same', exact); b.classList.toggle('in', exact && b.dataset.n / b.dataset.d <= at + 1e-9); } wall.querySelector('h3').textContent = same.length ? `${say(n, d)} is the same as ${new Intl.ListFormat('en-GB').format(same.map(c => say(at * c, c)))}` : `Nothing else on the wall makes ${say(n, d)}`; };
rows.addEventListener('click', event => { const { n, d } = event.target.dataset; if (n) show(+n, +d); }); show(2, 4);
</script>
```

## Set the clock
Make it twenty to four.
> Build the telling-the-time exercise for seven-year-olds.
- You turn the big hand and the little one follows, as on a real clock.
- The time to make is in words, the way people say it.
- Getting it wrong tells you what time you made.
- Quarter past and half past are marked on the edge.
Avoid: a digital answer box, both hands the same colour, three goes and out.
Done: they stop saying "the little one's on the three-ish".
Also: tell the time, analogue clock, clock face, drag hands
Stage: 540
```html
<style>
/*kit*/
/*btn*/
.u-hands { text-align: center; } .u-hands svg { width: min(280px, 100%); margin: 12px auto; touch-action: none; cursor: grab; } .u-hands svg:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 4px; border-radius: 50%; } .u-hands text { font: 800 22px var(--u-font); text-anchor: middle; } .u-hands h3 { font-size: 2rem; } .u-hands p { min-height: 1.4em; margin-bottom: 10px; }
</style>
<section class="u-box u-hands"><h3></h3><svg viewBox="-140 -140 280 280" tabindex="0" role="slider" aria-label="Clock" aria-valuemin="0" aria-valuemax="719"></svg><p role="status">Turn the big red hand</p><button type="button" class="u-btn main">That’s it</button></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-hands'), svg = root.querySelector('svg'), said = root.querySelector('p'), button = root.querySelector('button'), hours = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'], bits = { 0: '', 5: 'five past', 10: 'ten past', 15: 'quarter past', 20: 'twenty past', 25: 'twenty-five past', 30: 'half past', 35: 'twenty-five to', 40: 'twenty to', 45: 'quarter to', 50: 'ten to', 55: 'five to' }, asks = [220, 435, 90, 705]; let at = 0, time = 65;
const say = t => { const m = t % 60, h = hours[(Math.floor(t / 60) + (m > 30 ? 1 : 0)) % 12]; return m ? `${bits[m]} ${h}` : `${h} o’clock`; }, hand = (deg, long, wide, k) => `<g transform="rotate(${deg})"><path stroke="#17191c" stroke-width="${wide + 5}" stroke-linecap="round" d="M0 12V${-long}"/><path stroke="${k}" stroke-width="${wide}" stroke-linecap="round" d="M0 12V${-long}"/></g>`;
const show = () => { svg.innerHTML = `<circle r="136" fill="#fffaf0" stroke="#17191c" stroke-width="5"/>${Array.from({ length: 60 }, (_, i) => `<path stroke="#17191c" stroke-width="${i % 5 ? 1.5 : 4}" d="M0-131V-${i % 5 ? 126 : 121}" transform="rotate(${i * 6})"/>`).join('')}${hours.map((_, i) => { const a = i * Math.PI / 6; return `<text x="${Math.sin(a) * 103}" y="${-Math.cos(a) * 103 + 8}">${i || 12}</text>`; }).join('')}${hand(time / 2, 56, 11, '#2f55e0')}${hand(time * 6, 90, 9, '#f2542d')}<circle r="8" fill="#17191c"/>`; root.querySelector('h3').textContent = `Make it ${say(asks[at])}`; svg.ariaValueNow = time; svg.setAttribute('aria-valuetext', say(time)); };
const turn = by => { time = (time + by + 720) % 720; show(); };
drag(svg, event => { const b = svg.getBoundingClientRect(), deg = (Math.atan2(event.clientX - b.x - b.width / 2, b.y + b.height / 2 - event.clientY) * 180 / Math.PI + 360) % 360, to = Math.round(deg / 30) * 5 % 60; let by = to - time % 60; if (by > 30) by -= 60; if (by < -30) by += 60; if (by) turn(by); });
svg.addEventListener('keydown', event => { const by = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5 }[event.key]; if (by) { event.preventDefault(); turn(by); } });
button.addEventListener('click', () => { if (time === asks[at]) { at = (at + 1) % asks.length; said.textContent = 'Yes. Here’s another.'; } else said.textContent = `You’ve made ${say(time)}.`; show(); }); show();
</script>
```

## Dictionary entry
What it means, how it sounds, how to use it.
> Build the entry for a dictionary of Scots words.
- The word is the biggest thing, and how to say it is next to it in plain letters.
- The meaning comes before the grammar.
- There's one sentence somebody would really say.
- Words that nearly mean the same are links, with what's different.
Avoid: phonetic symbols on their own, "adj.", eight meanings in a numbered list.
Done: a visitor uses it properly the same afternoon.
Also: definition, word of the day, meaning, thesaurus
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-word { --w: 32rem; } .u-word header { display: flex; flex-wrap: wrap; align-items: end; gap: 6px 16px; padding-bottom: 14px; border-bottom: 4px solid; } .u-word h3 { font-size: clamp(4rem, 20vw, 5.5rem); line-height: .8; letter-spacing: -.07em; } .u-word header .u-btn { margin-left: auto; } .u-word .means { margin: 16px 0 10px; font-size: 1.5rem; line-height: 1.2; font-weight: 700; letter-spacing: -.03em; text-wrap: balance; } .u-word blockquote { margin: 0 0 16px; padding-left: 14px; border-left: 4px solid #f2542d; font-size: 1.125rem; } .u-word dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 16px; } .u-word dt { font-weight: 700; } .u-word a { color: inherit; text-underline-offset: 3px; }
</style>
<article class="u-box u-word"><header><h3>Dreich</h3><span>say “dreekh”, with the ch in loch</span><button type="button" class="u-btn">Hear it</button></header><p class="means">Long, wet, grey and dull. Said of weather, and of speeches.</p><blockquote>“It’s awfy dreich the day. I’ll no bother with the washing.”</blockquote><dl><dt>Kind of word</dt><dd>Describing</dd><dt>First seen</dt><dd>1420, about a slow job</dd><dt>Nearly</dt><dd><a href="#smirr">Smirr</a>, which is fine rain, and <a href="#haar">haar</a>, which is sea fog</dd></dl></article>
<script>
document.querySelector('.u-word button').addEventListener('click', () => { speechSynthesis.cancel(); const say = new SpeechSynthesisUtterance('dreich'); say.lang = 'en-GB'; say.rate = .7; speechSynthesis.speak(say); });
</script>
```

## Lesson path
Where you are, and what's round the bend.
> Build the course map for a site that teaches people to sew.
- The lessons are stops on a path, and you can see the whole way.
- Done, next and later look different without a key.
- The next one says what you'll have made by the end of it.
- Nothing's locked. Later ones just say what they need first.
Avoid: padlocks, a percentage, a level number.
Done: people come back because the next stop is a cushion.
Also: course map, learning journey, progress path, curriculum
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-path svg { overflow: visible; } .u-path svg text { fill: currentColor; font: 700 17px var(--u-font); } .u-path g[role] { cursor: pointer; } .u-path g:focus-visible { outline: 3px solid transparent; } .u-path g:focus-visible .stop { stroke: #2f55e0; stroke-width: 7; } .u-path footer { min-height: 6.4em; margin-top: 6px; padding-top: 12px; border-top: 3px solid; }
</style>
<section class="u-box u-path"><svg viewBox="0 0 352 330" role="group" aria-label="Lessons"></svg><footer role="status"><h3></h3><p></p></footer></section>
<script>
const stops = [['Thread the needle', 60, 30, 'You can do this in the dark now.'], ['A straight seam', 236, 62, 'You made a bookmark.'], ['Corners', 96, 134, 'Turn a corner without a lump. You’ll make a cushion.'], ['Buttons', 262, 186, 'You’ll need a straight seam first. You’ll make a pencil case.'], ['A zip', 88, 244, 'You’ll need corners first. It’s less hard than they say.'], ['A whole shirt', 250, 300, 'Give yourself two weekends.']], next = 2, path = document.querySelector('.u-path'), svg = path.querySelector('svg'); let on = next;
const road = `M${stops.map(([, x, y], i) => i ? `C${stops[i - 1][1] + (i % 2 ? 90 : -90)} ${stops[i - 1][2]} ${x + (i % 2 ? 90 : -90)} ${y} ${x} ${y}` : `${x} ${y}`).join('')}`;
const show = () => { svg.innerHTML = `<path fill="none" stroke="#17191c" stroke-width="15" stroke-linecap="round" d="${road}"/><path fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" d="${road}"/><path fill="none" stroke="#17191c" stroke-width="2" stroke-dasharray="7 7" d="${road}"/>${stops.map(([name, x, y], i) => `<g role="button" tabindex="0" data-i="${i}" aria-label="${name}, ${i < next ? 'done' : i === next ? 'next' : 'later'}"><circle class="stop" cx="${x}" cy="${y}" r="${i === next ? 22 : 16}" fill="${i < next ? '#16794a' : i === next ? '#f8b62b' : '#fff'}" stroke="#17191c" stroke-width="${i === on ? 5 : 3}"/>${i < next ? `<path fill="none" stroke="#fff" stroke-width="4" d="m${x - 7} ${y} 5 6 9-11"/>` : ''}<text x="${x + (i % 2 ? -24 : 28)}" y="${y + (i === next ? 6 : 6)}" text-anchor="${i % 2 ? 'end' : 'start'}" style="paint-order: stroke; stroke: var(--u-tint); stroke-width: 7px">${name}</text></g>`).join('')}`; path.querySelector('h3').textContent = `${on < next ? 'Done: ' : on === next ? 'Next: ' : 'Later: '}${stops[on][0].toLowerCase()}`; path.querySelector('p').textContent = stops[on][3]; };
const pick = g => { if (!g) return; on = +g.dataset.i; show(); svg.querySelector(`[data-i="${on}"]`).focus(); }; svg.addEventListener('click', event => pick(event.target.closest('g[role]'))); svg.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pick(event.target.closest('g[role]')); } }); show();
</script>
```

## Attendance register
Everyone's here until you say they're not.
> Build the morning register for a class of thirty, taken while they take their coats off.
- Everyone starts as here, so you only press the few who aren't.
- One press is late, two is away, three is back again.
- The top line says what the office wants to know.
- Someone whose parents have already rung is marked for you.
Avoid: a row of radio buttons for each child, alphabetical codes, saving by hand.
Done: it takes less time than finding a pen.
Also: roll call, class register, absence, check-in list
Stage: 540
```html
<style>
/*kit*/
/*btn*/
.u-attendance h3 { min-height: 2.2em; } .u-attendance div { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 12px 0; } .u-attendance div button { display: flex; justify-content: space-between; align-items: center; gap: 6px; min-height: 48px; padding: 4px 12px; font: 650 1.0625rem/1.1 var(--u-font); text-align: left; color: #17191c; background: #fff; border: 1px solid #17191c; border-radius: var(--u-r-control); cursor: pointer; } .u-attendance div span { font-weight: 500; } .u-attendance .late { background: #ffe08a !important; } .u-attendance .away { background: #cfd4da !important; } .u-attendance .away b { text-decoration: line-through; }
</style>
<section class="u-box u-attendance"><h3 role="status"></h3><div></div><button type="button" class="u-btn main">Send to the office</button></section>
<script>
const kids = ['Aoife', 'Bilal', 'Chidi', 'Dilys', 'Ezra', 'Freya', 'Gwil', 'Hana', 'Iona', 'Jacek'].map(name => ({ name, is: name === 'Dilys' ? 2 : name === 'Gwil' ? 1 : 0, rung: name === 'Dilys' })), words = ['here', 'late', 'away'], roll = document.querySelector('.u-attendance'), box = roll.querySelector('div');
const show = () => { box.innerHTML = kids.map(k => `<button type="button" class="${words[k.is]}" aria-label="${k.name}, ${words[k.is]}"><b>${k.name}</b><span>${k.is ? words[k.is] : ''}</span></button>`).join(''); const away = kids.filter(k => k.is === 2), silent = away.filter(k => !k.rung); roll.querySelector('h3').textContent = `${kids.length - away.length} of ${kids.length} here. ${silent.length ? `Nobody’s rung about ${new Intl.ListFormat('en-GB').format(silent.map(k => k.name))}` : away.length ? `${new Intl.ListFormat('en-GB').format(away.map(k => k.name))}’s mum has rung` : 'Full house'}`; };
box.addEventListener('click', event => { const i = [...box.children].indexOf(event.target.closest('button')); if (i < 0) return; kids[i].is = (kids[i].is + 1) % 3; show(); box.children[i].focus(); }); roll.querySelector('.main').addEventListener('click', event => { event.target.textContent = 'Sent at 08:52'; event.target.disabled = true; }); show();
</script>
```

## Timetable
What have I got now, and where?
> Build the week's timetable for a secondary school pupil.
- The week is one grid, and now is marked on it.
- The next lesson is written out above, with the room and what to bring.
- Double lessons are one tall block, not two.
- Subjects keep their colour all year.
Avoid: a list for each day, teacher codes, a scroll to reach Friday.
Done: nobody stands in the corridor looking lost.
Also: school schedule, class schedule, week grid
Stage: half 500
```html
<style>
/*kit*/
.u-timetable { --w: 34rem; } .u-timetable h3 { margin-bottom: 2px; } .u-timetable .grid { display: grid; grid-template: auto repeat(5, minmax(50px, auto)) / repeat(5, 1fr); gap: 3px; margin-top: 14px; } .u-timetable .grid b { padding: 4px 0; text-align: center; } .u-timetable button { min-width: 0; padding: 4px 2px; font: 650 clamp(.875rem, 3.6vw, 1rem)/1.1 var(--u-font); color: #17191c; background: var(--k); border: 1px solid #17191c; border-radius: 4px; cursor: pointer; } .u-timetable [aria-pressed="true"] { box-shadow: inset 0 0 0 3px #17191c; } .u-timetable .now::after { content: "now"; display: block; width: max-content; margin: 4px auto 0; padding: 1px 6px 2px; color: #fff; background: #17191c; border-radius: 3px; }
</style>
<section class="u-box u-timetable"><div role="status"><h3></h3><p></p></div><div class="grid"></div></section>
<script>
const inks = { Maths: '#8fa8f5', Art: '#f78fb3', French: '#f8b62b', PE: '#c8dc4b', History: '#e2b48c', Science: '#7fc9a0', English: '#ffbfa8', Music: '#d6bdf0' }, rooms = { Maths: 'Room 12. Bring a protractor', Art: 'The hut. Wear something old', French: 'Room 4. There’s a test', PE: 'The field. Yes, even if it rains', History: 'Room 9', Science: 'Lab 2. Tie your hair back', English: 'Library', Music: 'Hall. Bring your cello' }, week = [['Maths', 'Maths', 'Art', 'French', 'PE'], ['English', 'Science', 'Science', 'Music', 'Maths'], ['French', 'History', 'Maths', 'English', 'English'], ['PE', 'PE', 'Science', 'Art', 'French'], ['History', 'English', 'Music', 'Maths', 'Science']], days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], root = document.querySelector('.u-timetable'), grid = root.querySelector('.grid'), now = '1-1'; let on = '1-1';
grid.innerHTML = days.map(d => `<b>${d}</b>`).join('') + week.map((day, d) => day.map((s, i) => day[i - 1] === s ? '' : `<button type="button" data-k="${d}-${i}" class="${now === `${d}-${i}` ? 'now' : ''}" style="--k: ${inks[s]}; grid-area: ${i + 2} / ${d + 1} / span ${day[i + 1] === s ? 2 : 1}">${s}</button>`).join('')).join('');
const show = () => { const [d, i] = on.split('-').map(Number), s = week[d][i], double = week[d][i + 1] === s; root.querySelector('h3').textContent = `${on === now ? 'Now: ' : `${days[d]}: `}${double ? 'double ' : ''}${s}`; root.querySelector('p').textContent = `${rooms[s]}. ${['09:00', '09:55', '11:10', '12:05', '14:00'][i]} to ${['09:50', '10:45', '12:00', '12:55', '14:50'][i + double]}`; for (const b of grid.querySelectorAll('button')) b.ariaPressed = b.dataset.k === on; };
grid.addEventListener('click', event => { if (event.target.dataset.k) { on = event.target.dataset.k; show(); } }); show();
</script>
```

## Marking rubric
Four levels, one press each, and the comment writes itself.
> Build the marking sheet for a teacher with sixty essays and one evening.
- Each thing you mark is a row of four, in words a pupil can read.
- Pressing one marks it and adds its sentence to the comment.
- The comment is yours to change before it goes.
- The mark adds up on its own.
Avoid: numbers with no meaning, twelve criteria, "Needs improvement".
Done: the pupil knows what to do differently next time.
Also: grading, assessment criteria, feedback form, scoring
Stage: half 560
```html
<style>
/*kit*/
/*field*/
.u-marks { --w: 34rem; } .u-marks header { display: flex; justify-content: space-between; align-items: end; margin-bottom: 8px; } .u-marks header b { font-size: 2.5rem; line-height: .9; letter-spacing: -.05em; } .u-marks fieldset { margin-top: 16px; } .u-marks legend { padding: 0; margin-bottom: 6px; font-size: 1.0625rem; font-weight: 700; letter-spacing: -.01em; } .u-marks .four { display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid #17191c; border-radius: var(--u-r-control); overflow: hidden; } .u-marks .four button { min-width: 0; min-height: 50px; padding: 4px; font: 600 1rem/1.1 var(--u-font); color: #17191c; background: #fff; border: 0; border-left: 1px solid #17191c; cursor: pointer; } .u-marks .four button:first-child { border: 0; } .u-marks .four .on { background: #f8b62b; } .u-marks textarea { height: 7rem; margin-top: 6px; padding-top: 10px; resize: vertical; } .u-marks label { display: block; margin-top: 16px; font-weight: 700; }
</style>
<section class="u-box u-marks"><header><h3>Ezra, “The Lighthouse”</h3><b role="status"></b></header><div></div><label>What Ezra will read<textarea class="u-input"></textarea></label></section>
<script>
const rows = [['Makes a point', ['Not yet', 'Half of one', 'Yes', 'A sharp one'], ['Decide what you think before you start.', 'You nearly say something here. Say it.', 'I can tell what you think.', 'I hadn’t thought of that, and now I do.']], ['Backs it up', ['No', 'Once', 'Often', 'Every time'], ['Show me the line in the book.', 'Good quote. I want two more like it.', 'Your quotes do the work.', 'Every claim has its proof.']], ['Easy to read', ['Hard going', 'In places', 'Mostly', 'A pleasure'], ['Read it out loud and cut what trips you.', 'Shorter sentences in the middle.', 'It reads well.', 'It reads like someone talking.']]], got = [2, 1, 2], root = document.querySelector('.u-marks'), box = root.querySelector('div');
box.innerHTML = rows.map(([name, levels], r) => `<fieldset><legend>${name}</legend><div class="four">${levels.map((l, i) => `<button type="button" data-r="${r}" data-i="${i}">${l}</button>`).join('')}</div></fieldset>`).join('');
const show = () => { for (const b of box.querySelectorAll('button')) { const on = got[b.dataset.r] === +b.dataset.i; b.classList.toggle('on', on); b.ariaPressed = on; } root.querySelector('header b').textContent = `${got.reduce((a, b) => a + b, 0) + 3}/12`; root.querySelector('textarea').value = got.map((i, r) => rows[r][2][i]).join(' '); };
box.addEventListener('click', event => { const { r, i } = event.target.dataset; if (r) { got[r] = +i; show(); } }); show();
</script>
```

## Periodic table
A hundred and eighteen things everything's made of.
> Build the periodic table for a museum of science.
- It keeps the shape people know, so you can find your way round.
- Families are coloured, and pressing one brings up what it's for.
- On a phone it slides sideways. The squares never shrink.
- Arrow keys go from one to the next.
Avoid: atomic weights to four places, electron shells spinning, a key with ten colours.
Done: people look up what's in their phone.
Also: elements, chemistry, chemical elements
Stage: wide 620
```html
<style>
/*kit*/
.u-periodic-table { --w: 60rem; } .u-periodic-table header { display: flex; align-items: center; gap: 16px; min-height: 76px; margin-bottom: 12px; } .u-periodic-table header b { display: grid; place-items: center; flex: none; width: 76px; height: 76px; font-size: 2.5rem; font-weight: 850; letter-spacing: -.05em; color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 6px; } .u-periodic-table .slide { overflow-x: auto; padding: 4px; } .u-periodic-table .grid { min-width: 810px; display: grid; grid-template-columns: repeat(18, minmax(42px, 1fr)); gap: 3px; } .u-periodic-table button { height: 44px; padding: 0; font: 700 1.0625rem/1 var(--u-font); color: #17191c; background: var(--k); border: 1px solid #17191c; border-radius: 4px; cursor: pointer; } .u-periodic-table .on { color: #fff; background: #17191c; }
</style>
<section class="u-box u-periodic-table"><header role="status"></header><div class="slide" tabindex="-1"><div class="grid" role="group" aria-label="Periodic table"></div></div></section>
<script>
const all = 'H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,Al Aluminium,Si Silicon,P Phosphorus,S Sulphur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium,Sc Scandium,Ti Titanium,V Vanadium,Cr Chromium,Mn Manganese,Fe Iron,Co Cobalt,Ni Nickel,Cu Copper,Zn Zinc,Ga Gallium,Ge Germanium,As Arsenic,Se Selenium,Br Bromine,Kr Krypton,Rb Rubidium,Sr Strontium,Y Yttrium,Zr Zirconium,Nb Niobium,Mo Molybdenum,Tc Technetium,Ru Ruthenium,Rh Rhodium,Pd Palladium,Ag Silver,Cd Cadmium,In Indium,Sn Tin,Sb Antimony,Te Tellurium,I Iodine,Xe Xenon,Cs Caesium,Ba Barium,La Lanthanum,Ce Cerium,Pr Praseodymium,Nd Neodymium,Pm Promethium,Sm Samarium,Eu Europium,Gd Gadolinium,Tb Terbium,Dy Dysprosium,Ho Holmium,Er Erbium,Tm Thulium,Yb Ytterbium,Lu Lutetium,Hf Hafnium,Ta Tantalum,W Tungsten,Re Rhenium,Os Osmium,Ir Iridium,Pt Platinum,Au Gold,Hg Mercury,Tl Thallium,Pb Lead,Bi Bismuth,Po Polonium,At Astatine,Rn Radon,Fr Francium,Ra Radium,Ac Actinium,Th Thorium,Pa Protactinium,U Uranium,Np Neptunium,Pu Plutonium,Am Americium,Cm Curium,Bk Berkelium,Cf Californium,Es Einsteinium,Fm Fermium,Md Mendelevium,No Nobelium,Lr Lawrencium,Rf Rutherfordium,Db Dubnium,Sg Seaborgium,Bh Bohrium,Hs Hassium,Mt Meitnerium,Ds Darmstadtium,Rg Roentgenium,Cn Copernicium,Nh Nihonium,Fl Flerovium,Mc Moscovium,Lv Livermorium,Ts Tennessine,Og Oganesson'.split(',').map(s => s.split(' ')), uses = { H: 'Most of the universe', He: 'Balloons, and cooling hospital scanners', Li: 'The battery you’re reading this on', C: 'You, mostly, and pencils', N: 'Most of the air', O: 'The bit of the air you need', Ne: 'Signs over bars', Al: 'Foil, cans and window frames', Si: 'Sand, glass and every chip', Fe: 'Blood, bridges and frying pans', Cu: 'Wires, pipes and the Statue of Liberty', In: 'What makes a touchscreen feel your finger', Nd: 'The tiny magnet in your phone’s speaker', Au: 'Rings, and the contacts on a SIM card', Hg: 'The only metal that’s runny at room temperature', Am: 'Smoke alarms' }, ends = [2, 10, 18, 36, 54, 86, 118], root = document.querySelector('.u-periodic-table'), grid = root.querySelector('.grid'); let on = 59;
const place = z => { const row = ends.findIndex(e => z <= e), first = row ? ends[row - 1] + 1 : 1, n = z - first, left = ends[row] - z; if (row > 4 && n > 1 && n < 17) return [row + 3, n + 1, 'rare']; const col = n < (row ? 2 : 1) ? n + 1 : 18 - left; return [row + 1, col, z === 1 ? 'air' : col === 18 ? 'noble' : col === 17 ? 'salty' : col < 3 ? 'fizzy' : col < 13 ? 'metal' : [6, 7, 8, 15, 16, 34].includes(z) ? 'air' : 'soft']; }, kinds = { fizzy: ['#f7917a', 'Goes off in water'], metal: ['#f8b62b', 'A hard, shiny metal'], rare: ['#d6bdf0', 'Rare, or only made in a lab'], soft: ['#cfd4da', 'A soft metal, or nearly one'], air: ['#c8dc4b', 'Living things are full of it'], salty: ['#7fc9a0', 'Makes salts'], noble: ['#8ecbf5', 'A gas that keeps itself to itself'] };
grid.innerHTML = all.map(([s, name], i) => { const [r, c, kind] = place(i + 1); return `<button type="button" tabindex="-1" aria-label="${name}" style="grid-area: ${r} / ${c}; --k: ${kinds[kind][0]}${r === 8 ? '; margin-top: 12px; height: 44px' : ''}">${s}</button>`; }).join('');
const show = focus => { const [s, name] = all[on], [k, what] = kinds[place(on + 1)[2]]; root.querySelector('header').innerHTML = `<b style="--k: ${k}">${s}</b><div><h3>${name}</h3><p>Number ${on + 1}. ${uses[s] ?? what}.</p></div>`; [...grid.children].forEach((b, i) => { b.classList.toggle('on', i === on); b.tabIndex = i === on ? 0 : -1; }); if (focus) grid.children[on].focus(); };
grid.addEventListener('click', event => { const i = [...grid.children].indexOf(event.target); if (i >= 0) { on = i; show(true); } });
grid.addEventListener('keydown', event => { const move = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[event.key]; if (!move) return; event.preventDefault(); let [r, c] = place(on + 1); for (let k = 0; k < 18; k++) { r += move[0]; c += move[1]; const i = all.findIndex((_, n) => { const p = place(n + 1); return p[0] === r && p[1] === c; }); if (i >= 0) { on = i; show(true); return; } } }); show();
</script>
```

## Snap-together blocks
Instructions that click onto each other.
> Build the first programming lesson for an after-school club with one tortoise.
- Press an instruction and it clicks on under the one you've picked.
- "Repeat" is a bracket, so you can see what's inside it.
- Each block lights up as the tortoise does it.
- When it goes wrong it says where it got to, and what it hit.
Avoid: typing, "syntax error", confetti, a new idea on every level.
Done: somebody puts a repeat inside a repeat to see what happens.
Also: visual programming, block coding, coding for kids, turtle, algorithm
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
.u-snap { --w: 34rem; } .u-snap > div { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 20px; margin-top: 12px; } .u-snap .yard { border: 2px solid #17191c; border-radius: 10px; } .u-snap .shy { transition: transform .3s linear; } .u-snap .add { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 10px; } .u-snap ol ol { min-height: 30px; padding: 0 0 0 16px; background: var(--k); border: solid #17191c; border-width: 0 2px 0 2px; } .u-snap .code li { position: relative; margin-bottom: -2px; } .u-snap .block { position: relative; display: block; width: 100%; min-height: 42px; padding: 0 12px 2px; font: 700 1rem/1 var(--u-font); color: #17191c; text-align: left; background: var(--k); border: 2px solid #17191c; border-radius: 7px; cursor: pointer; } .u-snap .block::after { content: ""; position: absolute; z-index: 1; left: 22px; bottom: -8px; width: 26px; height: 8px; background: var(--k); border: solid #17191c; border-width: 0 2px 2px; border-radius: 0 0 6px 6px; } .u-snap .loop > .block { border-radius: 7px 7px 0 0; } .u-snap .loop > i { display: block; height: 16px; background: var(--k); border: solid #17191c; border-width: 0 2px 2px; border-radius: 0 0 7px 7px; } .u-snap .block[aria-pressed="true"] { box-shadow: inset 0 0 0 3px #fff; } .u-snap .block.now { background: #17191c; color: #fff; } .u-snap .none { padding: 7px 10px; } .u-snap ol ol .none { color: #17191c; } .u-snap .tools { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 18px; } .u-snap .tools .u-btn { --pad: 11px; } @media (max-width: 30rem) { .u-snap > div { grid-template-columns: 1fr; } }
</style>
<section class="u-box u-snap"><h3 role="status">Get the tortoise to the lettuce</h3><div><div><svg class="yard" viewBox="0 0 240 200" role="img" aria-label="A garden, six squares by five. The tortoise is bottom left and the lettuce is three across and three up"></svg><div class="add"><button type="button" class="u-btn" data-k="walk">Walk</button><button type="button" class="u-btn" data-k="loop">Repeat</button><button type="button" class="u-btn" data-k="left">Turn left</button><button type="button" class="u-btn" data-k="right">Turn right</button></div></div><div><ol class="code" aria-label="Your instructions"></ol><div class="tools"><button type="button" class="u-btn main" data-do="run">Go</button><button type="button" class="u-btn" data-do="up">Up</button><button type="button" class="u-btn" data-do="down">Down</button><button type="button" class="u-btn" data-do="out">Take out</button><button type="button" class="u-btn" data-do="less">One fewer</button><button type="button" class="u-btn" data-do="most">One more</button></div></div></div></section>
<script>
const looks = { walk: ['Walk one square', '#a9d66b'], left: ['Turn left', '#8ecbf5'], right: ['Turn right', '#f9b6cb'], loop: ['', '#f8b62b'] }, faces = ['right', 'down', 'left', 'up'], pond = ['3,4', '4,4', '4,3'], root = document.querySelector('.u-snap'), yard = root.querySelector('.yard'), code = root.querySelector('.code'), title = root.querySelector('h3'); let made = 0, picked, busy;
const block = (k, ...inside) => ({ id: ++made, k, n: 3, inside: k === 'loop' ? inside : null }), all = [block('loop', block('walk'), block('left'), block('walk'))]; picked = all[0].id;
yard.innerHTML = `<path fill="#cfe6c0" d="M0 0h240v200H0z"/><path stroke="#17191c" stroke-opacity=".18" stroke-width="1.5" d="M40 0v200M80 0v200M120 0v200M160 0v200M200 0v200M0 40h240M0 80h240M0 120h240M0 160h240"/><path fill="#8ecbf5" stroke="#17191c" stroke-width="2.5" d="M126 164h34v-38q22-8 36 2 6 34 2 66-36 8-70 0-6-14-2-30z"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M142 180q8-5 16 0M172 150q8-5 16 0"/><g transform="translate(140 60)" stroke="#17191c" stroke-width="2.5"><path fill="#16794a" d="M0-15q7-3 9 4 8 2 5 10-2 14-14 15-13-1-14-15-3-8 5-10 2-7 9-4z"/><path fill="none" stroke="#c8dc4b" d="M0 10V-6M0 3l7-7M0 3l-7-7"/></g><path class="trail" fill="none" stroke="#7b1832" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/><g class="shy" stroke="#17191c" stroke-width="2.5"><path fill="#d6a56c" d="M12-6q9-1 9 6t-9 6zM-8-13l9 1-2 6zM-8 13l9-1-2-6zM8-13 4-6l7 1zM8 13 4 6l7-1z"/><ellipse rx="13" ry="11" fill="#7a5a2e"/><path fill="none" stroke="#f8b62b" d="M-6-5h12M-6 5h12M0-10V10"/></g>`;
const find = (id, list = all, up) => { for (const [i, b] of list.entries()) { if (b.id === id) return { b, list, i, up }; const deep = b.inside && find(id, b.inside, { list, i }); if (deep) return deep; } }, draw = list => list.map(b => { const [name, k] = looks[b.k], top = `<button type="button" class="block" data-id="${b.id}" aria-pressed="${b.id === picked}">${b.inside ? `Repeat ${b.n} times` : name}</button>`; return b.inside ? `<li class="loop" style="--k: ${k}">${top}<ol>${draw(b.inside) || '<li class="none">Nothing in here yet</li>'}</ol><i></i></li>` : `<li style="--k: ${k}">${top}</li>`; }).join('');
const show = focus => { code.innerHTML = draw(all) || '<li class="none">Press Walk to begin</li>'; const at = find(picked); for (const b of root.querySelectorAll('[data-do]')) { const { do: what } = b.dataset; b.disabled = what === 'run' ? !all.length : !at; b.hidden = (what === 'less' || what === 'most') && !at?.b.inside; } if (focus) code.querySelector(`[data-id="${focus}"]`)?.focus(); };
let x, y, way, path; const put = () => { yard.querySelector('.shy').style.transform = `translate(${x * 40 + 20}px, ${y * 40 + 20}px) rotate(${way * 90}deg) scale(1.2)`; yard.querySelector('.trail').setAttribute('d', path); }, home = () => { x = 0; y = 4; way = 0; path = 'M20 180'; put(); };
function* steps(list) { for (const b of list) if (b.inside) for (let i = 0; i < b.n; i++) { yield b; yield* steps(b.inside); } else yield b; }
const run = async () => { const mine = busy = {}, nap = () => new Promise(done => setTimeout(done, 330)); home(); title.textContent = 'Off it goes'; let n = 0; await nap(); for (const b of steps(all)) { if (busy !== mine) return; if (++n > 150) break; code.querySelectorAll('.now').forEach(e => e.classList.remove('now')); code.querySelector(`[data-id="${b.id}"]`)?.classList.add('now'); if (b.k === 'left') way--; if (b.k === 'right') way++; if (b.k === 'walk') { const face = (way % 4 + 4) % 4, to = [x + [1, 0, -1, 0][face], y + [0, 1, 0, -1][face]]; if (to[0] < 0 || to[0] > 5 || to[1] < 0 || to[1] > 4) { title.textContent = `That’s the fence. It was facing ${faces[face]}`; return; } [x, y] = to; path += `L${x * 40 + 20} ${y * 40 + 20}`; if (pond.includes(`${x},${y}`)) { put(); title.textContent = 'That’s the pond. Tortoises don’t swim'; return; } } put(); await nap(); if (x === 3 && y === 1) { title.textContent = 'Lunch'; return; } } if (busy === mine) title.textContent = `It stopped here, facing ${faces[(way % 4 + 4) % 4]}`; };
root.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const { k, id, do: what } = b.dataset; if (what === 'run') { run(); return; } busy = null; home(); title.textContent = 'Get the tortoise to the lettuce'; if (id) { picked = +id; show(id); return; } const at = find(picked);
  if (k) { const fresh = block(k); if (!at) all.push(fresh); else if (at.b.inside) at.b.inside.push(fresh); else at.list.splice(at.i + 1, 0, fresh); picked = fresh.id; }
  else if (at) { const { b: it, list, i, up } = at; if (what === 'less') it.n = Math.max(2, it.n - 1); else if (what === 'most') it.n = Math.min(9, it.n + 1); else { list.splice(i, 1); if (what === 'out') picked = (list[i - 1] ?? list[i] ?? up?.list[up.i] ?? {}).id; else if (what === 'up') { if (i) list[i - 1].inside ? list[i - 1].inside.push(it) : list.splice(i - 1, 0, it); else up ? up.list.splice(up.i, 0, it) : list.unshift(it); } else if (i < list.length) list[i].inside ? list[i].inside.unshift(it) : list.splice(i + 1, 0, it); else up ? up.list.splice(up.i + 1, 0, it) : list.push(it); } } show(); }); home(); show();
</script>
```

## Forgetting curve
It's leaking out already.
> Build the "when should I look at this again?" chart for somebody revising Welsh.
- The line is how much is still in their head. It drops, and each look back lifts it.
- Drag the three looks back to other days, or move them with the arrow keys.
- It says what they'd know on the day of the test, and a fortnight later.
- One press leaves it all to the end, so they can see what that costs.
Avoid: streaks, guilt, a curve with no days on it, two decimal places.
Done: somebody moves Thursday's revision to Tuesday.
Also: spaced repetition, revision planner, memory, review schedule, Ebbinghaus
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-forgetting { --w: 34rem; } .u-forgetting h3 + p { min-height: 1.4em; margin-top: 5px; } @media (max-width: 30rem) { .u-forgetting h3 { min-height: 2.16em; } .u-forgetting h3 + p { min-height: 2.8em; } } .u-forgetting svg { height: 270px; margin: 8px 0 14px; overflow: visible; touch-action: pan-y; } .u-forgetting svg text { font: 650 16px var(--u-font); fill: var(--u-ink); } .u-forgetting .look { cursor: ew-resize; } .u-forgetting .look:focus-visible { outline: 3px solid transparent; } .u-forgetting .look:focus-visible circle { stroke: #2f55e0; stroke-width: 6; } .u-forgetting .look text { font-weight: 800; text-anchor: middle; fill: #fff; } .u-forgetting footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
</style>
<section class="u-box u-forgetting"><h3 role="status"></h3><p></p><svg role="group" aria-label="How much is left, over five weeks"></svg><footer><button type="button" class="u-btn" data-to="1,5,13">Spread them out</button><button type="button" class="u-btn" data-to="18,19,20">All at the end</button></footer></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-forgetting'), svg = root.querySelector('svg'), test = 21, after = 35, high = 26, floor = 214; let looks = [1, 5, 13];
// A rule of thumb: it fades by the same share each day, and looking back helps most when it's half gone.
const left = day => { let strong = 3, last = 0, now; for (const at of [...looks].sort((a, b) => a - b)) { if (at >= day) break; now = Math.exp((last - at) / strong); strong *= 1 + 7.6 * now * (1 - now); last = at; } return Math.exp((last - day) / strong); };
const tenth = n => ['hardly a word', '1 word in 10', '2 words in 10', '3 words in 10', '4 words in 10', 'about half the words', '6 words in 10', '7 words in 10', '8 words in 10', '9 words in 10', 'nearly every word'][Math.round(n * 10)];
const show = focus => { const w = svg.clientWidth, x = day => 4 + day / after * (w - 8), y = n => floor - n * (floor - high), order = [...looks].sort((a, b) => a - b); svg.setAttribute('viewBox', `0 0 ${w} 270`); let line = `M${x(0)} ${y(1)}`; for (let day = .25; day <= after; day += .25) line += `L${x(day).toFixed(1)} ${y(left(day)).toFixed(1)}${order.includes(day) ? `V${y(1)}` : ''}`;
  svg.innerHTML = `<path fill="#fff" stroke="#17191c" stroke-width="2" d="M${x(0)} ${high}H${x(after)}V${floor}H${x(0)}z"/><path fill="#8ecbf5" d="${line}V${floor}H${x(0)}z"/><path fill="none" stroke="#17191c" stroke-width="4" stroke-linejoin="round" d="${line}"/><path stroke="#b0300c" stroke-width="4" d="M${x(test)} ${high - 6}V${floor}"/><text x="${x(test)}" y="14" text-anchor="middle">The test</text><circle cx="${x(test)}" cy="${y(left(test))}" r="8" fill="#b0300c" stroke="#fff" stroke-width="2.5"/><circle cx="${x(after)}" cy="${y(left(after))}" r="8" fill="#17191c" stroke="#fff" stroke-width="2.5"/><text x="${x(0)}" y="264">Today</text><text x="${x(after)}" y="264" text-anchor="end">A fortnight after</text>${looks.map((day, i) => `<g class="look" role="slider" tabindex="0" data-i="${i}" aria-label="Look back ${i + 1}" aria-valuemin="1" aria-valuemax="20" aria-valuenow="${day}" aria-valuetext="Day ${day}" transform="translate(${x(day)} ${floor + 16})"><path stroke="#17191c" stroke-width="2" stroke-dasharray="3 5" d="M0-16V${high - floor - 16}"/><circle r="15" fill="#2745bd" stroke="#17191c" stroke-width="2.5"/><text y="6">${i + 1}</text></g>`).join('')}`;
  const [day, later] = [left(test), left(after)]; root.querySelector('h3').textContent = `On the day you’d know ${tenth(day)}`; root.querySelector('h3 + p').textContent = `A fortnight later, ${tenth(later)}. ${later < .45 ? 'That’s the trouble with the night before.' : 'It’s a rule of thumb. Heads vary.'}`; root.querySelectorAll('[data-to]').forEach(b => { b.ariaPressed = b.dataset.to === order.join(); }); if (focus !== undefined) svg.querySelector(`[data-i="${focus}"]`).focus({ preventScroll: true }); };
const put = (i, day) => { day = Math.max(1, Math.min(20, day)); if (looks.some((d, j) => j !== i && d === day)) return; looks[i] = day; show(i); }; let held;
drag(svg, event => { const b = svg.getBoundingClientRect(); put(held, Math.round((event.clientX - b.x - 4) / (b.width - 8) * after)); }, event => { const g = event.target.closest('.look'); if (!g) return false; held = +g.dataset.i; });
svg.addEventListener('keydown', event => { const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key], i = +event.target.dataset?.i; if (!by || Number.isNaN(i)) return; event.preventDefault(); let to = looks[i] + by; while (looks.includes(to)) to += by; put(i, to); });
root.querySelector('footer').addEventListener('click', event => { const { to } = event.target.dataset; if (to) { looks = to.split(',').map(Number); show(); } }); new ResizeObserver(() => show()).observe(svg); show();
</script>
```

## Braille writer
Six keys, pressed together, the way the machine works.
> Build the first lesson for people learning braille because someone in the family needs it.
- There's a key for each dot. Press the ones you want, then write the letter.
- On a keyboard, hold S, D, F and J, K, L together and let go, the way it's done on a real braille writer.
- The dots come up on the paper as you press, big enough to learn from.
- Get one wrong and it tells you which letter you wrote, and which dots you wanted.
Avoid: a chart to memorise, a buzzer, dots so small you can't count them.
Done: they can write a label for the jam.
Also: perkins, brailler, raised dots, accessibility, blind, tactile, six-key
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-braille { --w: 30rem; } .u-braille .paper { display: flex; gap: 8px; min-height: 172px; margin: 14px 0; padding: 14px; color: #17191c; background: #fffaf0; border: 3px solid #17191c; border-radius: 6px; } .u-braille .cell { display: grid; justify-items: center; gap: 6px; flex: 0 1 88px; min-width: 0; padding: 6px 0; border-radius: 6px; } .u-braille .cell.now { background: #f8d778; } .u-braille .cell svg { width: min(56px, 100%); } .u-braille .cell circle { fill: #17191c; fill-opacity: .13; transition: r .1s; } .u-braille .cell circle.up { fill-opacity: 1; } .u-braille .cell b { min-height: 1.2em; font-size: 1.5rem; line-height: 1.2; font-weight: 850; } .u-braille .keys { display: grid; grid-template-columns: repeat(3, 1fr) 1.7fr repeat(3, 1fr); gap: 6px; } .u-braille .keys button { display: grid; place-content: center; height: 92px; padding: 0 0 8px; font: inherit; color: #fff; text-align: center; background: #17191c; border: 0; border-radius: 8px 8px 16px 16px; box-shadow: inset 0 -8px #4b5058; cursor: pointer; touch-action: manipulation; user-select: none; -webkit-user-select: none; } .u-braille .keys button[aria-pressed="true"], .u-braille .keys button:active { padding: 8px 0 0; background: #0d588e; box-shadow: inset 0 8px #083a5f; } .u-braille .keys b { font-size: 1.5rem; line-height: 1.1; font-weight: 850; } .u-braille .keys .write { color: #17191c; font-weight: 700; line-height: 1.15; background: #fff; border: 2px solid #17191c; box-shadow: inset 0 -8px #c9cdd3; } .u-braille .keys .write:active { background: #f0f1f3; box-shadow: inset 0 8px #c9cdd3; } .u-braille p { margin-top: 12px; min-height: 2.8em; } .u-braille .keys button:focus-visible { outline-color: var(--u-ink); } @media (hover: none) { .u-braille .keys button span { display: none; } }
</style>
<section class="u-box u-braille"><h3></h3><div class="paper"></div><div class="keys"></div><p role="status"></p></section>
<script>
const root = document.querySelector('.u-braille'), head = root.querySelector('h3'), paper = root.querySelector('.paper'), keys = root.querySelector('.keys'), say = root.querySelector('p');
const dots = Object.fromEntries('a1 b12 c14 d145 e15 f124 g1245 h125 i24 j245 k13 l123 m134 n1345 o135 p1234 q12345 r1235 s234 t2345 u136 v1236 w2456 x1346 y13456 z1356'.split(' ').map(x => [x[0], x.slice(1)])), words = ['tea', 'jam', 'milk', 'toast'], hands = { s: 3, d: 2, f: 1, j: 4, k: 5, l: 6 }; let word = 0, done = '', down = new Set(), held = new Set();
const cell = list => `<svg viewBox="0 0 56 84" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map(n => `<circle class="${list.includes(n) ? 'up' : ''}" cx="${n > 3 ? 42 : 14}" cy="${14 + (n - 1) % 3 * 28}" r="${list.includes(n) ? 11 : 6}"/>`).join('')}</svg>`, and = list => list.length < 2 ? `dot ${list[0]}` : `dots ${list.slice(0, -1).join(', ')} and ${list.at(-1)}`, an = c => `${'aefhilmnorsx'.includes(c) ? 'an' : 'a'} ${c}`;
keys.innerHTML = ['s', 'd', 'f', '', 'j', 'k', 'l'].map(k => k ? `<button type="button" data-dot="${hands[k]}" aria-label="Dot ${hands[k]}" aria-pressed="false"><b>${hands[k]}</b><span>${k.toUpperCase()}</span></button>` : '<button type="button" class="write">Write</button>').join('');
const show = text => { const now = words[word]; head.textContent = now ? `Write “${now}”` : 'That’s breakfast, written down'; paper.innerHTML = [...now ?? words.at(-1)].map((c, i) => `<div class="cell${now && i === done.length ? ' now' : ''}">${cell(!now || i < done.length ? [...dots[c]].map(Number) : i === done.length ? [...down] : [])}<b>${!now || i <= done.length ? c : ''}</b></div>`).join(''); for (const b of keys.children) if (b.dataset.dot) b.ariaPressed = down.has(+b.dataset.dot); keys.querySelector('.write').textContent = now ? 'Write' : 'Again'; if (text !== undefined) say.textContent = text; };
const need = () => and([...dots[words[word][done.length]]]), write = () => { if (!words[word]) { word = 0; done = ''; return show(`The first one’s t. It’s ${need()}.`); } const want = words[word][done.length], made = [...down].sort().join(''); down = new Set(); if (!made) return show(`Press ${need()}, then write it.`); if (made === dots[want]) { done += want; if (done === words[word]) { const was = words[word++]; done = ''; return show(words[word] ? `That’s “${was}”. Next one.` : 'Now try it with your eyes shut.'); } return show(`That’s ${an(want)}. Now ${an(words[word][done.length])}.`); } const got = Object.keys(dots).find(c => dots[c] === made); show(`${got ? `That’s ${an(got)}.` : 'That isn’t a letter.'} ${an(want).replace(/^a/, 'A')} is ${need()}.`); };
keys.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.className === 'write') return write(); const n = +b.dataset.dot; if (!words[word]) return; if (down.has(n)) down.delete(n); else down.add(n); show(); });
root.addEventListener('keydown', event => { const n = hands[event.key.toLowerCase()]; if (!n || event.repeat || event.metaKey || event.ctrlKey || !words[word]) return; held.add(n); down.add(n); show(); }); root.addEventListener('keyup', event => { const n = hands[event.key.toLowerCase()]; if (!held.delete(n)) return; if (!held.size) write(); }); show(`The first one’s t. It’s ${need()}.`);
</script>
```

## Dance steps
Footprints on the floor, one step at a time.
> Build the page people practise with in the kitchen, the night before a wedding.
- It says which foot and where, and the foot goes there.
- Go one step at a time, or let it count you through slowly.
- Switch between leading and following, and every step turns round to suit.
- The prints ahead are only outlines, so you can see what's coming.
Avoid: a video you have to keep winding back, arrows with no feet, left and right told apart only by colour.
Done: two people get round the kitchen without looking down.
Also: waltz, cha-cha, footwork, dance lesson, choreography, first dance
Stage: half 680
```html
<style>
/*kit*/
/*btn*/
.u-dance { --w: 27rem; } .u-dance header { display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: center; min-height: 64px; } .u-dance header b { min-width: .62em; font-size: 4rem; line-height: .8; font-weight: 850; letter-spacing: -.06em; } .u-dance .floor { margin: 12px 0; background: #e9b98a; border: 3px solid #17191c; border-radius: 10px; } .u-dance .floor .board { stroke: #17191c; stroke-opacity: .16; stroke-width: 1.5; } .u-dance .floor .next { fill: #fffaf0; fill-opacity: .55; stroke: #17191c; stroke-width: 2; stroke-dasharray: 5 4; } .u-dance .floor .foot { transition: translate .35s; } .u-dance .floor .foot path { stroke: #17191c; stroke-width: 3; stroke-linejoin: round; } .u-dance .floor text { font: 800 15px var(--u-font); text-anchor: middle; } .u-dance .floor .foot text { fill: #fff; } .u-dance .floor .foot.R text { fill: #17191c; } .u-dance .row + .row .u-btn[aria-pressed="true"] { color: var(--u-ground); background: var(--u-ink); border-color: var(--u-ink); box-shadow: none; } .u-dance .row { display: flex; flex-wrap: wrap; gap: 8px; } .u-dance .row + .row { margin-top: 10px; }
</style>
<section class="u-box u-dance"><header><b aria-hidden="true"></b><h3 role="status"></h3></header><svg class="floor" viewBox="0 0 340 290" role="img" aria-label="Footprints on a wooden floor"></svg><div class="row"><button type="button" class="u-btn main">Next step</button><button type="button" class="u-btn"></button></div><div class="row"><button type="button" class="u-btn" data-dance="Waltz">Waltz</button><button type="button" class="u-btn" data-dance="Cha-cha">Cha-cha</button><button type="button" class="u-btn" data-follow>I’m following</button></div></section>
<script>
const root = document.querySelector('.u-dance'), floor = root.querySelector('svg'), say = root.querySelector('h3'), big = root.querySelector('header b'), [step, play] = root.querySelectorAll('.row button');
// Written for whoever's leading: foot, where it goes, how, and how many beats it lasts.
const dances = { Waltz: { start: { L: [110, 190], R: [160, 190] }, beat: 760, part: 6, steps: [['L', 110, 100, 'forward', 1], ['R', 230, 100, 'to the side', 1], ['L', 180, 100, 'closes', 1], ['R', 230, 190, 'back', 1], ['L', 110, 190, 'to the side', 1], ['R', 160, 190, 'closes', 1]] }, 'Cha-cha': { start: { L: [170, 145], R: [220, 145] }, beat: 640, part: 5, steps: [['L', 170, 65, 'forward', 1], ['R', 220, 145, 'on the spot', 1], ['L', 120, 145, 'to the side', .5, 'Cha'], ['R', 170, 145, 'closes', .5, 'Cha'], ['L', 70, 145, 'to the side', 1, 'Cha'], ['R', 120, 225, 'back', 1], ['L', 70, 145, 'on the spot', 1], ['R', 170, 145, 'to the side', .5, 'Cha'], ['L', 120, 145, 'closes', .5, 'Cha'], ['R', 220, 145, 'to the side', 1, 'Cha']] } };
let dance = 'Waltz', follow = false, at = -1, timer; const flip = { L: 'R', R: 'L', forward: 'back', back: 'forward' }, turn = ([foot, x, y, how, ...more]) => follow ? [flip[foot], 340 - x, 290 - y, flip[how] ?? how, ...more] : [foot, x, y, how, ...more], sole = 'M2-33c10 2 12 13 10 25-1 8-4 12-4 19h-17c0-7-4-13-5-21-2-14 4-25 16-23zM-9 16H8c1 11-1 18-8 18s-10-7-9-18z', shoe = foot => `<path d="${sole}"${foot === 'R' ? ' transform="scale(-1 1)"' : ''}/>`;
floor.innerHTML = `<path class="board" d="${[58, 116, 174, 232].map(y => `M0 ${y}H340`).join('')}M90 0v58M250 58v58M130 116v58M290 174v58M60 232v58"/><g class="ahead"></g>${['L', 'R'].map(f => `<g class="foot ${f}"><g fill="${f === 'L' ? '#b0300c' : '#f8b62b'}">${shoe(f)}</g><text y="-6">${f}</text></g>`).join('')}`; const feet = { L: floor.querySelector('.foot.L'), R: floor.querySelector('.foot.R') };
const show = () => { const { start, steps, part } = dances[dance], list = steps.map(turn), here = follow ? { L: [340 - start.R[0], 290 - start.R[1]], R: [340 - start.L[0], 290 - start.L[1]] } : { ...start }; list.slice(0, at + 1).forEach(([f, x, y]) => { here[f] = [x, y]; }); for (const f of 'LR') feet[f].style.translate = `${here[f][0]}px ${here[f][1]}px`;
  const from = Math.floor((at + 1) / part) * part; floor.querySelector('.ahead').innerHTML = list.slice(from, from + part).map(([f, x, y], i) => from + i > at && !(here[f][0] === x && here[f][1] === y) ? `<g transform="translate(${x} ${y})"><g class="next">${shoe(f)}</g><text y="-6">${i + 1}</text></g>` : '').join(''); const now = list[at]; big.textContent = now ? now[5] ? '' : at % part % (dance === 'Waltz' ? 3 : 5) + 1 : ''; big.hidden = !big.textContent; say.textContent = now ? `${now[5] ? `${now[5]}. ` : ''}${now[0] === 'L' ? 'Left' : 'Right'} foot ${now[3]}` : 'Feet together. Here we go';
  play.textContent = timer ? 'Stop' : 'Count me through'; for (const b of root.querySelectorAll('[data-dance]')) b.ariaPressed = b.dataset.dance === dance; root.querySelector('[data-follow]').ariaPressed = follow; };
const go = () => { at = (at + 1) % dances[dance].steps.length; show(); }, run = () => { go(); timer = setTimeout(run, dances[dance].steps[at][4] * dances[dance].beat); }, halt = () => { clearTimeout(timer); timer = 0; };
step.addEventListener('click', () => { halt(); go(); }); play.addEventListener('click', () => { if (timer) { halt(); show(); } else { run(); show(); } }); root.addEventListener('click', event => { const b = event.target; if (b.dataset.dance) { halt(); dance = b.dataset.dance; at = -1; show(); } else if ('follow' in b.dataset) { halt(); follow = !follow; at = -1; show(); } }); show();
</script>
```
