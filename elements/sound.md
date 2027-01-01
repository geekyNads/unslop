---
title: Sound
order: 40
group: Reading and media
intro: Tools for making, shaping and playing sound. Every one of these makes a noise when you press it, and none of them makes one until you do.
ink: maroon
cover: metronome 480
---

## Drum pads
Nine noises, named after the noise.
> Build the drum pads for a music lesson app.
- Each pad is big enough to hit without looking.
- They're named after what they sound like, so nobody has to know what a hi-hat is.
- The left side of the keyboard plays them too, in the same shape.
- The sound starts when you press, not when you let go.
Avoid: glowing edges, a photo of a drum machine, a loading bar for the sounds.
Done: the whole class is banging.
Also: drum machine, beat pad, sampler, finger drumming
Stage: 440
```html
<style>
/*kit*/
.u-pads { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .u-pads button { display: grid; align-content: space-between; justify-items: start; aspect-ratio: 1; padding: 10px 12px 12px; font: 850 1.375rem/1 var(--u-font); letter-spacing: -.05em; color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 10px; box-shadow: 0 5px 0 #17191c; cursor: pointer; touch-action: manipulation; user-select: none; -webkit-user-select: none; } .u-pads button.hit { translate: 0 5px; box-shadow: none; background: #fff; } .u-pads small { font: 650 1rem/1 var(--u-font); letter-spacing: 0; }
</style>
<div class="u-box u-pads" role="group" aria-label="Drum pads"></div>
<script>
/*note-js*/
const hiss = (cut, length, loud = .5) => { note(20, { loud: 0, length: .01 }); const size = audio.sampleRate * length | 0, buffer = new AudioBuffer({ length: size, sampleRate: audio.sampleRate }), data = buffer.getChannelData(0); for (let i = 0; i < size; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / size) ** 3 * loud; const from = new AudioBufferSourceNode(audio, { buffer }); from.connect(new BiquadFilterNode(audio, { type: 'highpass', frequency: cut })).connect(audio.destination); from.start(); }, thud = (hz, length = .35, loud = .6) => note(hz, { kind: 'sine', length, loud }).frequency.exponentialRampToValueAtTime(hz / 4, audio.currentTime + length);
const pads = [['Tss', 'q', '#f8b62b', () => hiss(7000, .08)], ['Tssss', 'w', '#f8b62b', () => hiss(6500, .5)], ['Clonk', 'e', '#c8dc4b', () => { note(560, { kind: 'square', length: .22, loud: .1 }); note(845, { kind: 'square', length: .22, loud: .1 }); }], ['Crack', 'a', '#f78fb3', () => { hiss(1400, .2); note(190, { length: .12 }); }], ['Clap', 's', '#f78fb3', () => { hiss(1100, .16); setTimeout(hiss, 24, 1100, .2); }], ['Tick', 'd', '#c8dc4b', () => note(1700, { kind: 'square', length: .03, loud: .14 })], ['Boom', 'z', '#f2542d', () => thud(150)], ['Doom', 'x', '#8ecbf5', () => thud(210, .5)], ['Dum', 'c', '#8ecbf5', () => thud(340, .4)]], box = document.querySelector('.u-pads');
box.innerHTML = pads.map(([name, key, k]) => `<button type="button" style="--k: ${k}" aria-keyshortcuts="${key}">${name}<small>${key.toUpperCase()}</small></button>`).join('');
const hit = i => { const pad = box.children[i]; pads[i][3](); pad.classList.add('hit'); setTimeout(() => pad.classList.remove('hit'), 90); };
[...box.children].forEach((pad, i) => { pad.addEventListener('pointerdown', () => hit(i)); pad.addEventListener('click', event => { if (!event.detail) hit(i); }); }); document.addEventListener('keydown', event => { const i = pads.findIndex(p => p[1] === event.key.toLowerCase()); if (i >= 0 && !event.repeat && !event.metaKey && !event.ctrlKey && !event.target.closest('input, textarea')) hit(i); });
</script>
```

## Metronome
Tick, and the arm goes with it.
> Build the metronome for a violin teacher's website.
- The arm swings once for every beat, and the click comes at the end of each swing.
- The weight slides down as it gets faster, like a real one.
- The speed is a number and also something you can picture.
- You can tap the speed you want.
Avoid: a flashing screen, Italian on its own, twelve sounds to pick from.
Done: it sits on the music stand and nobody argues with it.
Also: tempo, bpm, beat, tap tempo, click track
Stage: 540
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-metro { --w: 17rem; text-align: center; } .u-metro > svg { width: 180px; margin: 0 auto 6px; overflow: visible; } .u-metro .arm { transform-origin: 90px 168px; } .u-metro.on .arm { animation: tick var(--beat) ease-in-out infinite alternate; } @keyframes tick { from { transform: rotate(-26deg); } to { transform: rotate(26deg); } } .u-metro h3 { font-size: 3.5rem; line-height: .9; letter-spacing: -.07em; } .u-metro footer { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
</style>
<section class="u-box u-metro"><svg viewBox="0 0 180 200" aria-hidden="true" stroke="#17191c" stroke-width="4" stroke-linejoin="round"><path fill="#a5683e" d="M62 14h56l42 170H20z"/><path fill="#f8b62b" d="M70 34h40l28 116H42z"/><path stroke-width="2.5" d="M80 56h20M78 74h24M75 92h30M73 110h34M70 128h40"/><g class="arm"><path stroke-width="5" stroke-linecap="round" d="M90 168V10"/><path class="weight" fill="#cfd4da" d="M78 0h24l-5 20H83z"/></g><path fill="#7b1832" d="M20 184h140l-7-32H27z"/><path fill="#17191c" d="M16 184h148v12H16z"/></svg><h3></h3><p></p><div class="u-range"><input type="range" min="40" max="200" value="92" aria-label="Beats a minute"></div><footer><button type="button" class="u-btn main">Start</button><button type="button" class="u-btn">Tap it</button></footer></section>
<script>
/*note-js*/
const metro = document.querySelector('.u-metro'), speed = metro.querySelector('input'), [go, tap] = metro.querySelectorAll('button'), words = [[56, 'a slow walk'], [76, 'walking home'], [108, 'walking to work'], [138, 'late for work'], [170, 'running for a bus'], [201, 'being chased']]; let taps = [];
const show = () => { const n = +speed.value; metro.querySelector('h3').textContent = n; metro.querySelector('p').textContent = `beats a minute, ${words.find(([most]) => n < most)[1]}`; metro.style.setProperty('--beat', `${60 / n}s`); metro.querySelector('.weight').setAttribute('transform', `translate(0 ${22 + (n - 40) * .58})`); speed.parentNode.style.setProperty('--at', (n - 40) / 160); };
const click = () => note(1300, { kind: 'square', length: .04, loud: .16 });
metro.querySelector('.arm').addEventListener('animationiteration', click); go.addEventListener('click', () => { const on = metro.classList.toggle('on'); go.textContent = on ? 'Stop' : 'Start'; if (on) click(); });
tap.addEventListener('click', event => { taps = [...taps.filter(t => event.timeStamp - t < 6000), event.timeStamp].slice(-5); click(); if (taps.length < 2) return; speed.value = 60000 * (taps.length - 1) / (taps.at(-1) - taps[0]); show(); }); speed.addEventListener('input', show); show();
</script>
```

## Tuner
Tighten it a bit. That's it.
> Build the guitar tuner for a site that teaches beginners.
- It tells you which way to turn the peg, in words.
- The needle has a middle, and the middle is a good wide target.
- You pick the string, so it never guesses the wrong one.
- When it's right, everything goes green and it stops talking.
Avoid: cents and hertz, a spinning strobe, a red and green needle with no words.
Done: the guitar's in tune before the first lesson.
Also: guitar tuner, pitch, needle, tuning
Stage: 460
```html
<style>
/*kit*/
/*range*/
.u-tune { text-align: center; } .u-tune svg { max-width: 270px; margin: 0 auto; } .u-tune svg .hand { transform-origin: 130px 130px; transition: transform .15s; } .u-tune h3 { min-height: 1.1em; margin-top: 8px; } .u-tune .strings { display: grid; grid-template-columns: repeat(6, 1fr); margin: 14px 0 12px; border: 1px solid #17191c; border-radius: var(--u-r-control); overflow: hidden; } .u-tune .strings button { height: 46px; padding: 0; font: 800 1.25rem/1 var(--u-font); color: #17191c; background: #fff; border: 0; border-left: 1px solid #17191c; cursor: pointer; } .u-tune .strings button:first-child { border-left: 0; } .u-tune .strings [aria-pressed="true"] { background: #f8b62b; } .u-tune label { display: block; font-weight: 650; }
</style>
<section class="u-box u-tune"><svg viewBox="0 0 260 146" aria-hidden="true"></svg><h3 role="status"></h3><div class="strings" role="group" aria-label="String"></div><label for="peg">Turn the peg</label><div class="u-range"><input id="peg" type="range" min="-50" max="50"></div></section>
<script>
/*note-js*/
const strings = [['E', 82.41, -28], ['A', 110, 6], ['D', 146.83, 22], ['G', 196, -9], ['B', 246.94, 1], ['e', 329.63, -41]], root = document.querySelector('.u-tune'), svg = root.querySelector('svg'), peg = root.querySelector('input'), row = root.querySelector('.strings'); let on = 0;
row.innerHTML = strings.map(([name], i) => `<button type="button" aria-label="${['Low E', 'A', 'D', 'G', 'B', 'High E'][i]}">${name.toUpperCase()}</button>`).join('');
// The slider stands in for a microphone. Replace off with how far out the note you hear is, in hundredths of a semitone.
const show = () => { const off = strings[on][2], fine = Math.abs(off) < 4, spot = (r, a) => `${130 + r * Math.sin(a)} ${130 - r * Math.cos(a)}`, arc = (a, b, k) => `<path fill="${k}" d="M${spot(118, a)}A118 118 0 0 1 ${spot(118, b)}L${spot(84, b)}A84 84 0 0 0 ${spot(84, a)}z"/>`; svg.innerHTML = `<g stroke="#17191c" stroke-width="3" stroke-linejoin="round">${arc(-1.35, -.24, fine ? '#fff' : '#f78fb3')}${arc(.24, 1.35, fine ? '#fff' : '#f78fb3')}${arc(-.2, .2, fine ? '#7fc9a0' : '#fff')}<g class="hand" style="transform: rotate(${off * 1.5}deg)"><path stroke-width="7" stroke-linecap="round" d="M130 130V26"/></g><circle cx="130" cy="130" r="13" fill="#17191c"/></g>`; root.querySelector('h3').textContent = fine ? 'That’s it.' : `${Math.abs(off) > 24 ? 'Much' : 'A bit'} too ${off < 0 ? 'low. Tighten it.' : 'high. Loosen it.'}`; [...row.children].forEach((b, i) => { b.ariaPressed = i === on; }); peg.value = off; peg.parentNode.style.setProperty('--at', (off + 50) / 100); };
const pluck = () => note(strings[on][1] * 2 ** (strings[on][2] / 1200), { length: 1.4 }); let wait;
row.addEventListener('click', event => { const i = [...row.children].indexOf(event.target); if (i >= 0) { on = i; show(); pluck(); } }); peg.addEventListener('input', () => { strings[on][2] = +peg.value; show(); clearTimeout(wait); wait = setTimeout(pluck, 90); }); show();
</script>
```

## Chord diagram
Where to put your fingers.
> Build the chord page for a ukulele and guitar shop.
- It's drawn the way chord books draw it: strings down, frets across.
- Each dot has the number of the finger that goes there.
- Strings you leave alone are crossed out.
- Strumming it plays it, so you know if yours is right.
Avoid: a photo of a hand, forty chords at once, theory.
Done: somebody plays G, C and D, and that's most songs.
Also: guitar chord, chord box, fingering, tablature
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-chord { --w: 17rem; text-align: center; } .u-chord nav { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; } .u-chord nav .u-btn { --pad: 2px; font-weight: 800; } .u-chord svg { width: 220px; margin: 12px auto 14px; cursor: pointer; } .u-chord svg text { font: 800 19px var(--u-font); text-anchor: middle; } .u-chord .main { width: 100%; }
</style>
<section class="u-box u-chord"><nav aria-label="Chord"></nav><svg viewBox="0 0 220 252" role="img"></svg><button type="button" class="u-btn main">Strum it</button></section>
<script>
/*note-js*/
const chords = { G: ['320003', '210003'], C: ['x32010', '032010'], D: ['xx0232', '000132'], Em: ['022000', '023000'], Am: ['x02210', '002310'] }, open = [82.41, 110, 146.83, 196, 246.94, 329.63], root = document.querySelector('.u-chord'), nav = root.querySelector('nav'), svg = root.querySelector('svg'); let on = 'G';
nav.innerHTML = Object.keys(chords).map(name => `<button type="button" class="u-btn">${name}</button>`).join('');
const show = () => { const [frets, fingers] = chords[on], x = i => 25 + i * 34, y = f => 40 + f * 48; svg.innerHTML = `<path fill="#a5683e" stroke="#17191c" stroke-width="3" d="M25 40h170v202H25z"/>${[1, 2, 3, 4].map(f => `<path stroke="#fffaf0" stroke-width="4" d="M26.5 ${y(f)}h167"/>`).join('')}<path stroke="#17191c" stroke-width="9" d="M21 38h178"/>${[...frets].map((f, i) => `<path stroke="${f === 'x' ? '#17191c60' : '#17191c'}" stroke-width="${4.5 - i * .5}" d="M${x(i)} 42v200"/>`).join('')}${[...frets].map((f, i) => f === 'x' ? `<path stroke="#17191c" stroke-width="3.5" d="m${x(i) - 6} 11 12 12m0-12-12 12"/>` : f === '0' ? `<circle cx="${x(i)}" cy="17" r="7" fill="none" stroke="#17191c" stroke-width="3"/>` : `<circle cx="${x(i)}" cy="${y(f) - 24}" r="16" fill="#f8b62b" stroke="#17191c" stroke-width="3"/><text x="${x(i)}" y="${y(f) - 17}">${fingers[i]}</text>`).join('')}`; svg.ariaLabel = `${on}: ${[...frets].map((f, i) => `string ${6 - i} ${f === 'x' ? 'not played' : f === '0' ? 'open' : `fret ${f}, finger ${fingers[i]}`}`).join('; ')}`; for (const b of nav.children) b.ariaPressed = b.textContent === on; };
const strum = () => { note(20, { loud: 0, length: .01 }); [...chords[on][0]].filter((f, i) => f !== 'x').forEach((f, i, all) => note(open[i + 6 - all.length] * 2 ** (f / 12), { at: audio.currentTime + i * .045, length: 1.9, loud: .13 })); };
nav.addEventListener('click', event => { if (chords[event.target.textContent]) { on = event.target.textContent; show(); strum(); } }); svg.addEventListener('click', strum); root.querySelector('.main').addEventListener('click', strum); show();
</script>
```

## Guitar tab
Six lines and some numbers.
> Build the tab player for a site of tunes everybody knows.
- The lines are the strings and the number is the fret. That's all there is to it.
- Playing it lights each number as you hear it.
- You can press any number to start from there.
- Half speed is one press, because that's what everyone needs.
Avoid: full music notation underneath, a scroll that runs ahead, a paywall on bar three.
Done: someone gets to the end without stopping.
Also: tablature, guitar tabs, music player, follow along
Stage: wide 380
```html
<style>
/*kit*/
/*btn*/
.u-tab { --w: 56rem; } .u-tab svg { overflow: visible; } .u-tab svg text { font: 800 18px var(--u-font); text-anchor: middle; cursor: pointer; } .u-tab footer { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
</style>
<section class="u-box u-tab"><h3>Ode to Joy</h3><p>Two strings, one finger at a time</p><svg role="img" aria-label="Tab for the first four bars of Ode to Joy"></svg><footer><button type="button" class="u-btn main">Play it</button><button type="button" class="u-btn" aria-pressed="false">Half speed</button></footer></section>
<script>
/*note-js*/
const tune = [[0, 0], [0, 0], [0, 1], [0, 3], [0, 3], [0, 1], [0, 0], [1, 3], [1, 1], [1, 1], [1, 3], [0, 0], [0, 0, 1.5], [1, 3, .5], [1, 3, 2]], open = [329.63, 246.94], tab = document.querySelector('.u-tab'), svg = tab.querySelector('svg'), [play, slow] = tab.querySelectorAll('button'); let at = -1, timer;
// Four bars on one line, or two lines of two when there isn't room.
const show = () => { const w = svg.clientWidth, lines = w < 560 ? 2 : 1, per = 16 / lines, y = (s, line = 0) => 20 + s * 21 + line * 136, tall = lines * 136; let beat = 0; svg.style.height = `${tall}px`; svg.setAttribute('viewBox', `0 0 ${w} ${tall}`); svg.innerHTML = `${Array.from({ length: lines }, (_, line) => `${[0, 1, 2, 3, 4, 5].map(s => `<path stroke="currentColor" stroke-width="${1.2 + s * .3}" d="M0 ${y(s, line)}H${w}"/>`).join('')}${Array.from({ length: per / 4 + 1 }, (_, b) => `<path stroke="currentColor" stroke-width="${b === per / 4 && line === lines - 1 ? 5 : 2.5}" d="M${Math.max(1, Math.min(w - 2, b * 4 / per * w))} ${y(0, line)}v105"/>`).join('')}`).join('')}${tune.map(([s, f, long = 1], i) => { const x = (beat % per + .5) / per * w, line = beat / per | 0; beat += long; return `<g data-i="${i}"><circle cx="${x}" cy="${y(s, line)}" r="${lines > 1 ? 11 : 14}" fill="${i === at ? '#f8b62b' : 'var(--u-tint)'}" ${i === at ? 'stroke="#17191c" stroke-width="2"' : ''}/><text x="${x}" y="${y(s, line) + 6.5}" fill="${i === at ? '#17191c' : 'currentColor'}">${f}</text></g>`; }).join('')}`; };
const step = () => { if (at < 0 || at >= tune.length) { at = -1; play.textContent = 'Play it'; show(); return; } const [s, f, long = 1] = tune[at], pace = slow.ariaPressed === 'true' ? 900 : 450; note(open[s] * 2 ** (f / 12), { length: 1.2 }); show(); timer = setTimeout(() => { at++; step(); }, long * pace); };
play.addEventListener('click', () => { clearTimeout(timer); if (play.textContent === 'Stop') { at = -1; step(); } else { at = 0; play.textContent = 'Stop'; step(); } }); slow.addEventListener('click', () => { slow.ariaPressed = slow.ariaPressed !== 'true'; }); svg.addEventListener('click', event => { const i = event.target.closest('g')?.dataset.i; if (i) { clearTimeout(timer); at = +i; play.textContent = 'Stop'; step(); } }); new ResizeObserver(show).observe(tab.querySelector('h3'));
</script>
```

## Sheet music
The dots, and what they're called.
> Build the music page for a choir that mostly can't read music.
- It's proper notation, drawn sharp at any size.
- One press writes the name of every note under it.
- Playing it moves along the line, so you can follow with a finger.
- It fits the phone without shrinking. The notes just sit closer.
Avoid: a PDF in a frame, a photo of a page, a treble clef from a font nobody has.
Done: the back row comes in at the right time.
Also: notation, score, staff, notes, music reading
Stage: wide 360
```html
<style>
/*kit*/
/*btn*/
.u-sheet-music { --w: 56rem; } .u-sheet-music svg { margin: 6px 0 4px; overflow: visible; } .u-sheet-music svg text { font: 700 17px var(--u-font); text-anchor: middle; } .u-sheet-music footer { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-sheet-music"><h3>Frère Jacques</h3><svg role="img" aria-label="The first four bars: G A B G, G A B G, B C D, B C D"></svg><footer><button type="button" class="u-btn main">Play it</button><button type="button" class="u-btn" aria-pressed="false">Name the notes</button></footer></section>
<script>
/*note-js*/
const tune = [2, 3, 4, 2, 2, 3, 4, 2, 4, 5, [6, 2], 4, 5, [6, 2]].map(n => [n].flat()), names = 'EFGABCDEF', pitch = [329.63, 369.99, 392, 440, 493.88, 523.25, 587.33], score = document.querySelector('.u-sheet-music'), svg = score.querySelector('svg'), [play, name] = score.querySelectorAll('button'); let at = -1, timer;
// Four bars on one line, or two lines of two when there isn't room.
const show = () => { const w = svg.clientWidth, left = 56, lines = w < 560 ? 2 : 1, per = 16 / lines, step = (w - left - 8) / per, y = s => 90 - s * 6.5, tall = 138; let beat = 0; svg.style.height = `${lines * tall}px`; svg.setAttribute('viewBox', `0 0 ${w} ${lines * tall}`); svg.innerHTML = Array.from({ length: lines }, (_, line) => `<g fill="none" stroke="currentColor" transform="translate(0 ${line * tall})">${[0, 2, 4, 6, 8].map(s => `<path stroke-width="1.5" d="M0 ${y(s)}H${w}"/>`).join('')}<path stroke-width="3.4" stroke-linecap="round" transform="translate(4 38) scale(1.08)" d="M20 40c-5 0-7-4-6-8 1-5 9-7 13-3 5 5 3 17-9 18C6 48-1 40 1 30 3 18 22 10 23-6c0-10-7-10-9 2-2 14 8 40 8 58 0 9-11 9-12 2"/><path stroke-width="2.2" d="M40 27v24M46 25v24M37 36l12-4M37 44l12-4"/>${Array.from({ length: per / 4 }, (_, b) => `<path stroke-width="${b === per / 4 - 1 && line === lines - 1 ? 6 : 2}" d="M${b === per / 4 - 1 ? w - 3 : left + (b + 1) * 4 * step} ${y(8)}v52"/>`).join('')}</g>`).join('') + tune.map(([s, long = 1], i) => { const x = left + (beat % per + .55) * step, line = beat / per | 0; beat += long; const k = i === at ? '#b0300c' : 'currentColor', up = s < 4; return `<g transform="translate(0 ${line * tall})">${i === at ? `<rect x="${x - step / 2}" y="12" width="${step}" height="94" rx="4" fill="#f8b62b"/>` : ''}<g fill="${long > 1 ? 'none' : k}" stroke="${k}" stroke-width="2.5"><ellipse cx="${x}" cy="${y(s)}" rx="7" ry="5" transform="rotate(-20 ${x} ${y(s)})"/><path d="M${x + (up ? 6.5 : -6.5)} ${y(s)}v${up ? -38 : 38}"/></g>${name.ariaPressed === 'true' ? `<text x="${x}" y="130" fill="currentColor">${names[s]}</text>` : ''}</g>`; }).join(''); };
const go = () => { if (at < 0 || at >= tune.length) { at = -1; play.textContent = 'Play it'; show(); return; } const [s, long = 1] = tune[at]; note(pitch[s], { length: .5 * long + .3 }); show(); timer = setTimeout(() => { at++; go(); }, long * 430); };
play.addEventListener('click', () => { clearTimeout(timer); const stop = at >= 0; at = stop ? -1 : 0; play.textContent = stop ? 'Play it' : 'Stop'; go(); }); name.addEventListener('click', () => { name.ariaPressed = name.ariaPressed !== 'true'; show(); }); new ResizeObserver(show).observe(score.querySelector('h3'));
</script>
```

## Envelope editor
How a note arrives, and how it leaves.
> Build the note-shape control for a browser synthesiser.
- The shape is drawn, and you drag its corners.
- What it'll sound like is written in words above it.
- Three shapes to start from: plucked, blown and bowed.
- Every change plays, so your ears decide.
Avoid: four knobs called A, D, S and R, a graph with a grid, numbers in milliseconds first.
Done: someone makes a flute by accident.
Also: ADSR, attack decay sustain release, synth, amplitude
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-adsr { --w: 29rem; } .u-adsr svg { height: 190px; margin: 14px 0; background: #fffaf0; border: 1px solid #17191c; border-radius: var(--u-r-panel); touch-action: none; } .u-adsr circle { cursor: grab; } .u-adsr circle:focus-visible { outline: 3px solid transparent; stroke: #2f55e0; stroke-width: 6; } .u-adsr footer { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-adsr"><h3 role="status"></h3><svg role="group" aria-label="Shape of the note"></svg><footer><button type="button" class="u-btn">Plucked</button><button type="button" class="u-btn">Blown</button><button type="button" class="u-btn">Bowed</button><button type="button" class="u-btn main">Hear it</button></footer></section>
<script>
/*drag-js*/
/*note-js*/
const presets = [[.02, .3, .15, .5], [.14, .16, .8, .2], [.5, .2, .9, .6]], root = document.querySelector('.u-adsr'), svg = root.querySelector('svg'), buttons = root.querySelectorAll('button'); let v = [...presets[2]];
const seconds = 2.4, clamp = (n, a, b) => Math.max(a, Math.min(b, n)), spots = () => { const w = svg.clientWidth - 24, x = t => 12 + t / seconds * w, y = l => 172 - l * 146, [a, d, s, r] = v, hold = .5; return { start: [x(0), y(0)], peak: [x(a), y(1)], hold: [x(a + d), y(s)], leave: [x(a + d + hold), y(s)], end: [x(a + d + hold + r), y(0)], w }; };
const show = () => { const p = spots(), at = q => q.join(' '), focus = document.activeElement?.dataset?.i; svg.setAttribute('viewBox', `0 0 ${svg.clientWidth} 190`); svg.innerHTML = `<path fill="#f78fb3" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="M${at(p.start)}L${at(p.peak)} ${at(p.hold)} ${at(p.leave)} ${at(p.end)}z"/>${[['peak', 'How fast it starts'], ['hold', 'Where it settles'], ['end', 'How long it takes to go']].map(([name, label], i) => `<circle data-i="${i}" tabindex="0" role="slider" aria-label="${label}" aria-valuenow="${Math.round([v[0], v[2], v[3]][i] * 100)}" cx="${p[name][0]}" cy="${p[name][1]}" r="13" fill="#f8b62b" stroke="#17191c" stroke-width="3"/>`).join('')}`; if (focus) svg.querySelector(`[data-i="${focus}"]`).focus(); root.querySelector('h3').textContent = `${v[0] < .06 ? 'Hits you straight away' : v[0] < .3 ? 'Breathes in first' : 'Creeps up on you'}, ${v[3] < .3 ? 'then stops' : v[3] < .6 ? 'then fades' : 'then hangs about'}`; };
const play = () => { const [a, d, s, r] = v, tone = note(261.63, { loud: 0, length: 3, kind: 'sawtooth' }), gain = new GainNode(audio, { gain: 0 }), t = audio.currentTime + .02, g = gain.gain; tone.disconnect(); tone.connect(new BiquadFilterNode(audio, { frequency: 1400 })).connect(gain).connect(audio.destination); g.setValueAtTime(0, t); g.linearRampToValueAtTime(.2, t + a); g.linearRampToValueAtTime(.2 * s, t + a + d); g.setValueAtTime(.2 * s, t + a + d + .5); g.linearRampToValueAtTime(0, t + a + d + .5 + r); };
const move = (i, dx, dy, from) => { const [a, d, s, r] = from; if (i === 0) v[0] = clamp(a + dx, .01, .7); if (i === 1) { v[1] = clamp(d + dx, .02, .6); v[2] = clamp(s - dy, 0, 1); } if (i === 2) v[3] = clamp(r + dx, .03, .6); show(); }; let grip, from;
drag(svg, (event, down) => move(grip, (event.clientX - down.clientX) / spots().w * seconds, (event.clientY - down.clientY) / 146, from), down => { const i = down.target.dataset.i; if (!i) return false; grip = +i; from = [...v]; }, () => play());
svg.addEventListener('keydown', event => { const by = { ArrowRight: [.04, 0], ArrowLeft: [-.04, 0], ArrowUp: [0, -.06], ArrowDown: [0, .06] }[event.key]; if (!by) return; event.preventDefault(); move(+event.target.dataset.i, ...by, [...v]); play(); });
buttons.forEach((b, i) => b.addEventListener('click', () => { if (presets[i]) { v = [...presets[i]]; show(); } play(); })); new ResizeObserver(show).observe(svg);
</script>
```

## EQ curve
Pull the line up where you want more.
> Build the tone control for a site that hosts community radio shows.
- There's one line. Pull a point up for more of that, down for less.
- The points are named after what they do: rumble, body, words, air.
- You hear it change while it plays.
- "Fix a phone call" is a button, because that's usually the problem.
Avoid: thirty-one sliders, decibels in the headline, a spectrum dancing behind it.
Done: you can hear what the guest is saying.
Also: equaliser, tone, filter, bass and treble, frequency
Stage: wide 440
```html
<style>
/*kit*/
/*btn*/
.u-tone { --w: 52rem; } .u-tone svg { height: 230px; margin: 12px 0; background: #fffaf0; border: 1px solid #17191c; border-radius: var(--u-r-panel); touch-action: none; } .u-tone svg text { font: 700 16px var(--u-font); text-anchor: middle; } .u-tone circle { cursor: ns-resize; } .u-tone circle:focus-visible { outline: 3px solid transparent; stroke: #2f55e0; stroke-width: 6; } .u-tone footer { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-tone"><h3 role="status"></h3><svg role="group" aria-label="Tone"></svg><footer><button type="button" class="u-btn main">Play</button><button type="button" class="u-btn">Fix a phone call</button><button type="button" class="u-btn">Leave it alone</button></footer></section>
<script>
/*drag-js*/
/*song-js*/
const bands = [['Rumble', 90, 'less of the lorry outside', 'more boom'], ['Body', 420, 'less mud', 'a warmer voice'], ['Words', 2300, 'softer words', 'clearer words'], ['Air', 8000, 'less hiss', 'more sparkle']], root = document.querySelector('.u-tone'), svg = root.querySelector('svg'), [play, fix, flat] = root.querySelectorAll('button'); let db = [-4, 2, 5, 0], audio, filters, player;
const x = hz => Math.log(hz / 30) / Math.log(16000 / 30) * svg.clientWidth, y = d => 104 - d * 6.2, lift = hz => bands.reduce((sum, [, mid], i) => sum + db[i] * Math.exp(-((Math.log2(hz / mid) / 1.15) ** 2)), 0);
const show = () => { const w = svg.clientWidth, focus = document.activeElement?.dataset?.i, line = Array.from({ length: 81 }, (_, i) => { const hz = 30 * (16000 / 30) ** (i / 80); return `${i / 80 * w} ${y(lift(hz)).toFixed(1)}`; }).join('L'); svg.setAttribute('viewBox', `0 0 ${w} 230`); svg.innerHTML = `<path fill="#f8b62b" d="M0 ${y(0)}L${line}L${w} ${y(0)}z"/><path stroke="#17191c" stroke-width="1.5" stroke-dasharray="4 6" d="M0 ${y(0)}H${w}"/><path fill="none" stroke="#17191c" stroke-width="4" d="M${line}"/>${bands.map(([name, hz], i) => `<circle data-i="${i}" tabindex="0" role="slider" aria-orientation="vertical" aria-label="${name}" aria-valuemin="-12" aria-valuemax="12" aria-valuenow="${db[i]}" cx="${x(hz)}" cy="${y(lift(hz))}" r="14" fill="#f2542d" stroke="#17191c" stroke-width="3"/><text x="${x(hz)}" y="216">${name}</text>`).join('')}`; if (focus) svg.querySelector(`[data-i="${focus}"]`).focus(); filters?.forEach((f, i) => { f.gain.value = db[i] * 1.6; }); const most = db.map(Math.abs).indexOf(Math.max(...db.map(Math.abs))), said = bands[most][db[most] < 0 ? 2 : 3]; root.querySelector('h3').textContent = db.every(d => !d) ? 'Just as it was recorded' : said[0].toUpperCase() + said.slice(1); };
const set = (i, d) => { db[i] = Math.round(Math.max(-12, Math.min(12, d))); show(); }; let grip, from;
drag(svg, (event, down) => set(grip, from - (event.clientY - down.clientY) / 6.2), down => { const i = down.target.dataset.i; if (!i) return false; grip = +i; from = db[grip]; }); svg.addEventListener('keydown', event => { const by = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[event.key]; if (by) { event.preventDefault(); set(+event.target.dataset.i, db[event.target.dataset.i] + by); } });
play.addEventListener('click', () => { if (!player) { audio = new AudioContext(); player = Object.assign(new Audio(song().url), { loop: true }); filters = bands.map(([, hz], i) => new BiquadFilterNode(audio, { type: 'peaking', frequency: hz, Q: .8, gain: db[i] * 1.6 })); [new MediaElementAudioSourceNode(audio, { mediaElement: player }), ...filters, audio.destination].reduce((a, b) => a.connect(b)); } if (player.paused) player.play().catch(() => {}); else player.pause(); play.textContent = player.paused ? 'Play' : 'Pause'; }); fix.addEventListener('click', () => { db = [-12, -5, 8, -3]; show(); }); flat.addEventListener('click', () => { db = [0, 0, 0, 0]; show(); }); new ResizeObserver(show).observe(svg);
</script>
```

## XY pad
One finger, two things at once.
> Build the play surface for a synth that children can use.
- Across changes the note, up changes how bright it is.
- It only has notes that sound nice together, so it can't go wrong.
- It plays while you're touching it and stops when you let go.
- The arrow keys play it as well.
Avoid: two sliders, a grid of numbers, a trail of glowing particles.
Done: a five-year-old plays it for twenty minutes.
Also: touchpad, two axis control, theremin, kaoss, joystick pad
Stage: 460
```html
<style>
/*kit*/
.u-pad-xy .pad { position: relative; height: 270px; display: grid; grid-template-columns: repeat(8, 1fr); overflow: hidden; border: 3px solid #17191c; border-radius: 12px; touch-action: none; cursor: crosshair; user-select: none; -webkit-user-select: none; } .u-pad-xy .pad i { background: var(--k); } .u-pad-xy .pad i.on { background: #fff; } .u-pad-xy .pad b { position: absolute; left: calc(var(--x) * 100%); top: calc(var(--y) * 100%); width: 44px; height: 44px; margin: -22px; background: #17191c; border: 5px solid #fff; border-radius: 50%; outline: 3px solid #17191c; pointer-events: none; } .u-pad-xy .pad:focus-visible { outline: 3px solid #2f55e0; outline-offset: 3px; } .u-pad-xy p { margin-top: 12px; font-size: 1.25rem; font-weight: 800; letter-spacing: -.03em; }
</style>
<section class="u-box u-pad-xy"><div class="pad" tabindex="0" role="application" aria-label="Play surface. Left and right change the note, up and down the brightness"><b></b></div><p role="status">Put a finger on it</p></section>
<script>
/*note-js*/
const names = ['C', 'D', 'E', 'G', 'A', 'high C', 'high D', 'high E'], pitch = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25], inks = ['#7b1832', '#b0300c', '#f2542d', '#f8b62b', '#c8dc4b', '#16794a', '#2f55e0', '#8ecbf5'], pad = document.querySelector('.u-pad-xy .pad'), said = document.querySelector('.u-pad-xy p'); let x = .44, y = .4, voice;
pad.insertAdjacentHTML('afterbegin', inks.map(k => `<i style="--k: ${k}"></i>`).join('')); const bars = [...pad.querySelectorAll('i')];
const show = () => { pad.style.setProperty('--x', x); pad.style.setProperty('--y', y); const n = Math.min(7, x * 8 | 0); bars.forEach((b, i) => b.classList.toggle('on', !!voice && i === n)); said.textContent = `${names[n][0].toUpperCase()}${names[n].slice(1)}, ${y < .33 ? 'bright' : y < .66 ? 'warm' : 'dull'}`; if (!voice) return; voice.tone.frequency.setTargetAtTime(pitch[n], audio.currentTime, .012); voice.filter.frequency.setTargetAtTime(300 * 14 ** (1 - y), audio.currentTime, .03); };
const start = () => { note(20, { loud: 0, length: .01 }); stop(); const tone = new OscillatorNode(audio, { type: 'sawtooth' }), filter = new BiquadFilterNode(audio, { Q: 4 }), gain = new GainNode(audio, { gain: 0 }); tone.connect(filter).connect(gain).connect(audio.destination); gain.gain.setTargetAtTime(.16, audio.currentTime, .02); tone.start(); voice = { tone, filter, gain }; }, stop = () => { if (!voice) return; voice.gain.gain.setTargetAtTime(0, audio.currentTime, .06); voice.tone.stop(audio.currentTime + .5); voice = null; };
const place = event => { const b = pad.getBoundingClientRect(); x = Math.max(0, Math.min(1, (event.clientX - b.x) / b.width)); y = Math.max(0, Math.min(1, (event.clientY - b.y) / b.height)); show(); };
pad.addEventListener('pointerdown', event => { pad.setPointerCapture(event.pointerId); start(); place(event); }); pad.addEventListener('pointermove', event => { if (voice && event.buttons) place(event); }); pad.addEventListener('lostpointercapture', () => { stop(); show(); }); let wait;
pad.addEventListener('keydown', event => { const by = { ArrowRight: [.125, 0], ArrowLeft: [-.125, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12] }[event.key]; if (!by) return; event.preventDefault(); x = Math.max(.06, Math.min(.94, x + by[0])); y = Math.max(.05, Math.min(.95, y + by[1])); if (!voice) start(); show(); clearTimeout(wait); wait = setTimeout(() => { stop(); show(); }, 320); }); show(); said.textContent = 'Put a finger on it';
</script>
```

## Oscilloscope
What the note looks like.
> Build the wave viewer for a science museum's sound room.
- The line is the sound, drawn, and it moves while you hear it.
- Four waves to choose from, named after how they sound.
- Turning the pitch up squeezes the wave, so you see why.
- It stays quiet until you ask.
Avoid: a green glow, numbers in hertz as the headline, a fake circuit board.
Done: a child says "high ones are squashed".
Also: scope, sine wave, signal, wave viewer
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-scope { --w: 28rem; } .u-scope > svg { height: 190px; background: #17191c; border-radius: 14px; } .u-scope nav { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 12px 0 8px; } .u-scope nav .u-btn { --pad: 2px; } .u-scope footer { display: grid; grid-template-columns: 1fr auto; gap: 16px; align-items: center; }
</style>
<section class="u-box u-scope"><svg role="img"></svg><nav aria-label="Wave"></nav><footer><div class="u-range"><input type="range" min="0" max="24" value="9" aria-label="Pitch"></div><button type="button" class="u-btn main">Hear it</button></footer></section>
<script>
/*note-js*/
const waves = { Smooth: ['sine', t => Math.sin(t * 6.2832)], Soft: ['triangle', t => 1 - 4 * Math.abs(((t + .25) % 1 + 1) % 1 - .5)], Hollow: ['square', t => (t % 1 + 1) % 1 < .5 ? .8 : -.8], Buzzy: ['sawtooth', t => 2 * ((t % 1 + 1) % 1) - 1] }, root = document.querySelector('.u-scope'), svg = root.querySelector('svg'), nav = root.querySelector('nav'), pitch = root.querySelector('input'), play = root.querySelector('.main'); let on = 'Soft', voice, shift = 0;
nav.innerHTML = Object.keys(waves).map(n => `<button type="button" class="u-btn">${n}</button>`).join('');
const hz = () => 130.81 * 2 ** (pitch.value / 12), draw = () => { const w = svg.clientWidth, turns = 2.2 * hz() / 130.81, f = waves[on][1]; svg.setAttribute('viewBox', `0 0 ${w} 190`); svg.innerHTML = `<path fill="none" stroke="#54595f" d="${[1, 2, 3, 4, 5, 6, 7].map(i => `M${i * w / 8} 0v190`).join('')}${[1, 2, 3].map(i => `M0 ${i * 47.5}h${w}`).join('')}"/><path fill="none" stroke="#c8dc4b" stroke-width="5" stroke-linejoin="round" d="M${Array.from({ length: 401 }, (_, i) => `${(i / 400 * w).toFixed(1)} ${(95 - f(i / 400 * turns + shift) * 64).toFixed(1)}`).join('L')}"/>`; };
const show = () => { for (const b of nav.children) b.ariaPressed = b.textContent === on; pitch.parentNode.style.setProperty('--at', pitch.value / 24); pitch.setAttribute('aria-valuetext', `${Math.round(hz())} hertz`); svg.ariaLabel = `A ${on.toLowerCase()} wave at ${Math.round(hz())} hertz`; if (voice) { voice.tone.type = waves[on][0]; voice.tone.frequency.value = hz(); } draw(); };
const run = () => { if (!voice) return; shift += .012; draw(); requestAnimationFrame(run); }; nav.addEventListener('click', event => { if (waves[event.target.textContent]) { on = event.target.textContent; show(); } }); pitch.addEventListener('input', show);
play.addEventListener('click', () => { if (voice) { voice.gain.gain.setTargetAtTime(0, audio.currentTime, .04); voice.tone.stop(audio.currentTime + .3); voice = null; } else { note(20, { loud: 0, length: .01 }); const tone = new OscillatorNode(audio), gain = new GainNode(audio, { gain: 0 }); tone.connect(gain).connect(audio.destination); gain.gain.setTargetAtTime(.1, audio.currentTime, .03); tone.start(); voice = { tone, gain }; show(); run(); } play.textContent = voice ? 'Quiet' : 'Hear it'; }); new ResizeObserver(show).observe(svg);
</script>
```

## Radio dial
Turn it until somebody's talking.
> Build the dial for a site that streams small local stations.
- You drag along the scale and stations come up out of the hiss.
- What's on is a sentence, not a category.
- Between stations it says so, and tells you which way the next one is.
- The buttons go straight to the next station, for people in a hurry.
Avoid: a grid of logos, a list to search, a round knob on a phone.
Done: people find a station they weren't looking for.
Also: tuning, FM, station finder, frequency scale
Stage: half 420
```html
<style>
/*kit*/
/*btn*/
.u-dial-fm { --w: 28rem; } .u-dial-fm .face { position: relative; margin: 14px 0 12px; background: #fffaf0; border: 3px solid #17191c; border-radius: 12px; overflow: hidden; } .u-dial-fm .face svg { height: 118px; } .u-dial-fm .face svg text { font: 700 16px var(--u-font); text-anchor: middle; } .u-dial-fm .face input { appearance: none; position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; background: none; cursor: ew-resize; } .u-dial-fm .face input::-webkit-slider-thumb { appearance: none; width: 44px; height: 118px; } .u-dial-fm .face input::-moz-range-thumb { width: 44px; height: 118px; background: none; border: 0; } .u-dial-fm .face input:focus-visible { outline: 3px solid #2f55e0; outline-offset: -6px; } .u-dial-fm header { min-height: 3.7rem; } .u-dial-fm footer { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-dial-fm"><header role="status"><h3></h3><p></p></header><div class="face"><svg aria-hidden="true"></svg><input type="range" min="88" max="108" step="0.1" value="94.6" aria-label="Frequency"></div><footer><button type="button" class="u-btn main">Switch on</button><button type="button" class="u-btn">Back</button><button type="button" class="u-btn">Next station</button></footer></section>
<script>
/*note-js*/
const stations = [[89.3, 'Radio Allotment', 'Slugs, and what to do about them', 0], [94.6, 'Coast', 'The shipping forecast, read slowly', 3], [99.1, 'Late Jazz', 'Someone’s very good at the clarinet', 5], [104.8, 'Goole Local', 'The bypass, part nine', 7]], root = document.querySelector('.u-dial-fm'), svg = root.querySelector('svg'), dial = root.querySelector('input'), [power, back, next] = root.querySelectorAll('button'); let hiss, beat = 0;
const near = () => stations.map(s => [Math.abs(s[0] - dial.value), s]).sort((a, b) => a[0] - b[0])[0], show = () => { const w = svg.clientWidth, x = f => 22 + (f - 88) / 20 * (w - 44), [far, [f, name, about]] = near(), here = far < .5; svg.setAttribute('viewBox', `0 0 ${w} 118`); svg.innerHTML = `${Array.from({ length: 41 }, (_, i) => `<path stroke="#17191c" stroke-width="${i % 8 ? 1.5 : 3}" d="M${x(88 + i / 2)} 0v${i % 8 ? 16 : 30}"/>${i % 8 ? '' : `<text x="${x(88 + i / 2)}" y="50">${88 + i / 2}</text>`}`).join('')}${stations.map(([s]) => `<rect x="${x(s) - 6}" y="78" width="12" height="24" fill="${here && s === f ? '#f8b62b' : '#cfd4da'}" stroke="#17191c" stroke-width="2"/>`).join('')}<path stroke="#f2542d" stroke-width="6" d="M${x(+dial.value)} 0v118"/>`; root.querySelector('h3').textContent = here ? name : 'Hiss'; root.querySelector('p').textContent = here ? `${about}. ${f} FM` : `Something at ${f}. Go ${f > dial.value ? 'right' : 'left'}.`; dial.setAttribute('aria-valuetext', `${(+dial.value).toFixed(1)}, ${here ? name : 'no station'}`); if (hiss) hiss.gain.setTargetAtTime(Math.min(.05, far * .04), audio.currentTime, .05); };
const tick = () => { const [far, s] = near(); beat++; if (hiss && far < .5) note(196 * 2 ** ((s[3] + [0, 4, 7, 12, 7, 4, 9, 7][beat % 8]) / 12), { length: .5, loud: .1 * (1 - far) }); };
power.addEventListener('click', () => { if (hiss) { clearInterval(power.timer); hiss.gain.setTargetAtTime(0, audio.currentTime, .05); hiss = null; } else { note(20, { loud: 0, length: .01 }); if (!power.hiss) { const buffer = new AudioBuffer({ length: audio.sampleRate * 2, sampleRate: audio.sampleRate }), data = buffer.getChannelData(0); for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1; const from = new AudioBufferSourceNode(audio, { buffer, loop: true }); power.hiss = new GainNode(audio, { gain: 0 }); from.connect(power.hiss).connect(audio.destination); from.start(); } hiss = power.hiss; power.timer = setInterval(tick, 330); show(); } power.textContent = hiss ? 'Switch off' : 'Switch on'; });
const hop = way => { const at = stations.map(s => s[0]), to = way > 0 ? at.find(f => f > +dial.value + .05) ?? at[0] : at.findLast(f => f < dial.value - .05) ?? at.at(-1); dial.value = to; show(); }; back.addEventListener('click', () => hop(-1)); next.addEventListener('click', () => hop(1)); dial.addEventListener('input', show); new ResizeObserver(show).observe(svg);
</script>
```

## Piano roll
Draw a tune with blocks.
> Build the tune editor for a browser music app.
- Up is higher, across is later, and longer blocks last longer.
- Press an empty square to add one. Drag it to move it, or its right end to stretch it.
- It plays round and round while you fiddle.
- With the keyboard, arrows move a block, plus and minus stretch it, and Delete takes it away.
Avoid: a toolbar of pencils and erasers, every note there is, tiny blocks on a phone.
Done: someone writes the tune that's been in their head.
Also: MIDI editor, note grid, sequencer, tune maker
Stage: wide 500
```html
<style>
/*kit*/
/*btn*/
.u-roll-midi { --w: 58rem; } .u-roll-midi .view { overflow-x: auto; border: 2px solid #17191c; border-radius: var(--u-r-panel); background: #fffaf0; } .u-roll-midi svg { min-width: 720px; height: 288px; touch-action: pan-x; } .u-roll-midi svg text { font: 700 15px var(--u-font); } .u-roll-midi g[role] { cursor: grab; } .u-roll-midi g:focus-visible { outline: 3px solid transparent; } .u-roll-midi g:focus-visible rect:first-child { stroke: #2f55e0; stroke-width: 4; } .u-roll-midi footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 12px; }
</style>
<section class="u-box u-roll-midi"><div class="view"><svg role="group" aria-label="Tune"></svg></div><footer><button type="button" class="u-btn main">Play</button><button type="button" class="u-btn">Wipe it</button><p>Press an empty square to add a note</p></footer></section>
<script>
/*drag-js*/
/*note-js*/
const names = ['C', 'B', 'A', 'G', 'F', 'E', 'D', 'C'], pitch = [523.25, 493.88, 440, 392, 349.23, 329.63, 293.66, 261.63], root = document.querySelector('.u-roll-midi'), svg = root.querySelector('svg'), [play, wipe] = root.querySelectorAll('button'); let notes = [[0, 3, 2], [2, 5, 1], [3, 5, 1], [4, 3, 2], [6, 2, 1], [7, 3, 1], [8, 0, 3], [12, 3, 2], [14, 7, 2]].map(([s, r, l]) => ({ s, r, l })), at = -1, timer, held;
const left = 40, cell = () => (Math.max(720, svg.clientWidth) - left) / 16, hold = (n, a, b) => Math.max(a, Math.min(b, n)), tall = 36;
const show = focus => { const c = cell(); svg.setAttribute('viewBox', `0 0 ${left + c * 16} 288`); svg.innerHTML = `${names.map((n, r) => `<rect x="0" y="${r * tall}" width="${left + c * 16}" height="${tall}" fill="${r % 2 ? '#efe7d2' : '#fffaf0'}"/><text x="14" y="${r * tall + 24}">${n}</text>`).join('')}${at >= 0 ? `<rect x="${left + at * c}" y="0" width="${c}" height="288" fill="#f8b62b"/>` : ''}<path stroke="#17191c" stroke-width="2" d="M${left} 0v288"/>${Array.from({ length: 15 }, (_, i) => `<path stroke="#17191c" stroke-opacity="${(i + 1) % 4 ? .18 : .7}" d="M${left + (i + 1) * c} 0v288"/>`).join('')}${notes.map((n, i) => `<g role="button" tabindex="0" data-i="${i}" aria-label="${names[n.r]}, beat ${n.s + 1}, ${n.l} long"><rect x="${left + n.s * c + 2}" y="${n.r * tall + 3}" width="${n.l * c - 4}" height="30" rx="5" fill="${n.s <= at && at < n.s + n.l ? '#fff' : '#f78fb3'}" stroke="#17191c" stroke-width="2.5"/><rect data-end="1" x="${left + (n.s + n.l) * c - 18}" y="${n.r * tall + 3}" width="16" height="30" fill="transparent" style="cursor: ew-resize"/><path stroke="#17191c" stroke-width="2.5" pointer-events="none" d="M${left + (n.s + n.l) * c - 10} ${n.r * tall + 11}v14"/></g>`).join('')}`; if (focus !== undefined) svg.querySelector(`[data-i="${focus}"]`)?.focus(); };
const sing = n => note(pitch[n.r], { length: .16 * n.l + .25 }), spot = event => { const b = svg.getBoundingClientRect(); return [(event.clientX - b.x - left) / cell(), (event.clientY - b.y) / tall | 0]; };
drag(svg, event => { const [x, r] = spot(event), n = held.n, was = `${n.s} ${n.r} ${n.l}`; if (held.end) n.l = hold(Math.round(x) - n.s, 1, 16 - n.s); else { n.s = hold(Math.round(x - held.by), 0, 16 - n.l); n.r = hold(r, 0, 7); } if (was !== `${n.s} ${n.r} ${n.l}`) { held.moved = true; show(); } }, down => { const g = down.target.closest('g[role]'), [x, r] = spot(down); if (g) held = { n: notes[g.dataset.i], end: down.target.dataset.end, by: x - notes[g.dataset.i].s }; else { if (x < 0) return false; const n = { s: hold(x | 0, 0, 15), r, l: 1 }; notes.push(n); held = { n, by: x - n.s }; show(); } sing(held.n); });
svg.addEventListener('dblclick', event => { const i = event.target.closest('g[role]')?.dataset.i; if (i) { notes.splice(i, 1); show(); } }); svg.addEventListener('keydown', event => { const i = +event.target.dataset.i, n = notes[i]; if (!n) return; if (event.key === 'Delete' || event.key === 'Backspace') { notes.splice(i, 1); show(Math.max(0, i - 1)); return; } const by = { ArrowLeft: [-1, 0, 0], ArrowRight: [1, 0, 0], ArrowUp: [0, -1, 0], ArrowDown: [0, 1, 0], '+': [0, 0, 1], '=': [0, 0, 1], '-': [0, 0, -1] }[event.key]; if (!by) return; event.preventDefault(); n.l = hold(n.l + by[2], 1, 16 - n.s); n.s = hold(n.s + by[0], 0, 16 - n.l); n.r = hold(n.r + by[1], 0, 7); sing(n); show(i); });
const step = () => { at = (at + 1) % 16; for (const n of notes) if (n.s === at) sing(n); if (!held?.moving && !svg.contains(document.activeElement)) show(); else show(document.activeElement?.dataset?.i); }; play.addEventListener('click', () => { if (timer) { clearInterval(timer); timer = null; at = -1; show(); } else { step(); timer = setInterval(step, 190); } play.textContent = timer ? 'Stop' : 'Play'; }); wipe.addEventListener('click', () => { notes = []; show(); }); new ResizeObserver(() => show()).observe(svg);
</script>
```

## Circle of fifths
Which chords get on with each other.
> Build the chord finder for people writing their first song.
- You pick a key and the chords that go with it light up around it.
- They're always neighbours, which is the whole trick.
- Every chord plays when you press it.
- It says which ones to use, in words, underneath.
Avoid: key signatures, Roman numerals, a poster with everything on it.
Done: they write a song with four chords, like everybody else.
Also: key finder, key wheel, harmony, scale
Stage: 520
```html
<style>
/*kit*/
.u-fifths { text-align: center; } .u-fifths svg { max-width: 300px; margin: 0 auto 10px; } .u-fifths svg text { font: 800 21px var(--u-font); text-anchor: middle; letter-spacing: -.5px; pointer-events: none; } .u-fifths g[role] { cursor: pointer; } .u-fifths g:focus-visible { outline: 3px solid transparent; } .u-fifths g:focus-visible path { stroke: #2f55e0; stroke-width: 6; }
</style>
<section class="u-box u-fifths"><svg viewBox="0 0 300 300" role="group" aria-label="Chords"></svg><h3 role="status"></h3></section>
<script>
/*note-js*/
const majors = ['C', 'G', 'D', 'A', 'E', 'B', 'F♯', 'D♭', 'A♭', 'E♭', 'B♭', 'F'], minors = ['Am', 'Em', 'Bm', 'F♯m', 'C♯m', 'G♯m', 'E♭m', 'B♭m', 'Fm', 'Cm', 'Gm', 'Dm'], root = document.querySelector('.u-fifths'), svg = root.querySelector('svg'); let key = 1;
const spot = (r, a) => `${(150 + r * Math.sin(a)).toFixed(1)} ${(150 - r * Math.cos(a)).toFixed(1)}`, slice = (r1, r2, i) => { const a = (i - .5) * Math.PI / 6, b = (i + .5) * Math.PI / 6; return `M${spot(r2, a)}A${r2} ${r2} 0 0 1 ${spot(r2, b)}L${spot(r1, b)}A${r1} ${r1} 0 0 0 ${spot(r1, a)}z`; };
const show = focus => { const near = i => [0, 1, 11].includes((i - key + 12) % 12); svg.innerHTML = [[majors, 96, 147, 121], [minors, 46, 94, 74]].map(([names, r1, r2, mid], ring) => names.map((name, i) => { const [x, y] = spot(mid, i * Math.PI / 6).split(' '); return `<g role="button" tabindex="${i === key ? 0 : -1}" data-n="${ring * 12 + i}" aria-label="${name}"><path d="${slice(r1, r2, i)}" fill="${i === key && !ring ? '#7b1832' : near(i) ? '#f8b62b' : '#fff'}" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round"/><text x="${x}" y="${+y + 7}" fill="${i === key && !ring ? '#fff' : '#17191c'}" ${ring ? 'style="font-size: 16.5px; font-weight: 700"' : ''}>${name}</text></g>`; }).join('')).join(''); const at = i => (key + i + 12) % 12; root.querySelector('h3').textContent = `In ${majors[key]}, try ${majors[key]}, ${majors[at(-1)]}, ${majors[at(1)]} and ${minors[key]}`; if (focus !== undefined) svg.querySelector(`[data-n="${focus}"]`).focus(); };
const strum = n => { const minor = n > 11, base = 130.81 * 2 ** ((((n % 12) * 7 + (minor ? 9 : 0)) % 12) / 12); [0, minor ? 3 : 4, 7, 12].forEach((step, i) => note(base * 2 ** (step / 12), { length: 1.4, loud: .12 })); };
const pick = n => { if (n < 12) key = n; show(n); strum(n); }; svg.addEventListener('click', event => { const g = event.target.closest('g'); if (g) pick(+g.dataset.n); }); svg.addEventListener('keydown', event => { const n = +event.target.dataset.n, by = { ArrowRight: 1, ArrowLeft: -1 }[event.key]; if (by) { event.preventDefault(); pick((n % 12 + by + 12) % 12 + (n > 11 ? 12 : 0)); } if (['ArrowUp', 'ArrowDown'].includes(event.key)) { event.preventDefault(); const to = (n + 12) % 24; show(to); strum(to); } if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pick(n); } }); show();
</script>
```

## Ambient mixer
Rain, a fire, and a fridge if you like.
> Build the background-noise page for people who can't work in silence.
- Each noise has its own picture and its own level.
- What you've made is written as a place: "a fire, with rain outside".
- They're all quiet noises. Nothing in it can make you jump.
- It remembers what you had on last time.
Avoid: a photo of a cabin, thirty sounds, a timer you didn't ask for.
Done: it's on all afternoon and nobody notices.
Also: white noise, soundscape, background sound, focus sounds, rain sounds
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-ambient { --w: 28rem; } .u-ambient header { display: flex; justify-content: space-between; align-items: start; gap: 14px; min-height: 3.6rem; } .u-ambient header .u-btn { flex: none; } .u-ambient ul { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px; } .u-ambient li { padding: 12px 14px 4px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 10px; } .u-ambient li svg { height: 74px; width: 100%; opacity: calc(.25 + var(--at) * .75); } .u-ambient label { display: block; font-weight: 700; }
</style>
<section class="u-box u-ambient"><header><h3 role="status"></h3><button type="button" class="u-btn main">Play</button></header><ul></ul></section>
<script>
const noises = [['Rain', .7, '<path fill="#cfd4da" d="M22 34q-12 0-12-10t12-10q4-10 16-8 10-6 18 4 14 0 14 12t-12 12z"/><path stroke="#2f55e0" d="m24 44-6 14M38 44l-6 14M52 44l-6 14"/>'], ['Fire', .45, '<path fill="#f2542d" d="M40 4q22 20 18 40-4 14-18 14T22 44q-2-10 8-18 2 6 6 6 8-10 4-28z"/><path fill="#f8b62b" d="M40 34q10 10 6 18-3 6-8 5-8-2-6-10z"/><path stroke-width="5" d="m16 62 48-6M16 56l48 6"/>'], ['Sea', 0, '<path fill="#2f55e0" d="M2 40q12-22 24-6 12 14 26 0t26 2v24H2z"/><path fill="none" d="M2 24q12-14 24 0t24 0 24 0"/>'], ['Fridge', 0, '<rect x="24" y="4" width="32" height="56" rx="4" fill="#fffaf0"/><path d="M24 24h32M50 12v6M50 30v12"/>']], root = document.querySelector('.u-ambient'), list = root.querySelector('ul'), button = root.querySelector('button'); let audio, gains;
list.innerHTML = noises.map(([name, level, art]) => `<li><svg viewBox="0 0 80 66" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${art}</svg><label for="n-${name}">${name}</label><div class="u-range"><input id="n-${name}" type="range" min="0" max="1" step="0.01" value="${level}"></div></li>`).join(''); const inputs = [...list.querySelectorAll('input')];
const show = () => { inputs.forEach((i, n) => { i.closest('li').style.setProperty('--at', i.value); gains?.[n].gain.setTargetAtTime(i.value ** 2, audio.currentTime, .1); }); const [rain, fire, sea, fridge] = inputs.map(i => i.value > .05), place = [fire && 'a fire', sea && 'the sea', fridge && 'a fridge'].filter(Boolean), text = place.length ? `${new Intl.ListFormat('en-GB').format(place)}${rain ? ', with rain outside' : ''}` : rain ? 'rain on a window' : 'nothing at all'; root.querySelector('h3').textContent = text[0].toUpperCase() + text.slice(1); };
const build = () => { audio = new AudioContext(); const buffer = new AudioBuffer({ length: audio.sampleRate * 4, sampleRate: audio.sampleRate }), data = buffer.getChannelData(0); for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1; const hiss = (type, frequency) => { const from = new AudioBufferSourceNode(audio, { buffer, loop: true }), filter = new BiquadFilterNode(audio, { type, frequency }); from.connect(filter); from.start(0, Math.random() * 3); return filter; }, wave = (node, hz, depth, base) => { const slow = new OscillatorNode(audio, { frequency: hz }), much = new GainNode(audio, { gain: depth }), out = new GainNode(audio, { gain: base }); slow.connect(much).connect(out.gain); slow.start(); return node.connect(out); }, hum = new OscillatorNode(audio, { type: 'triangle', frequency: 98 }); hum.start(); const quiet = new GainNode(audio, { gain: .16 }); hum.connect(quiet); gains = [wave(hiss('highpass', 2200), 3, .02, .14), wave(hiss('lowpass', 420), 5.3, .3, .5), wave(hiss('lowpass', 700), .11, .28, .34), quiet].map(node => { const g = new GainNode(audio, { gain: 0 }); node.connect(g).connect(audio.destination); return g; }); setInterval(() => { if (Math.random() < .5 || inputs[1].value < .05) return; const pop = new AudioBufferSourceNode(audio, { buffer }), loud = new GainNode(audio, { gain: .25 * inputs[1].value }); pop.connect(loud).connect(audio.destination); pop.start(0, Math.random() * 3, .006); }, 120); };
button.addEventListener('click', () => { if (!audio) build(); else if (audio.state === 'running') audio.suspend(); else audio.resume(); const on = button.textContent === 'Play'; button.textContent = on ? 'Quiet' : 'Play'; show(); }); list.addEventListener('input', show); show();
</script>
```

## Podcast chapters
Get to the good bit.
> Build the player for a two-hander about local history.
- The bar is cut into chapters, as long as they really are.
- Each one says what they talk about, not "Part 2".
- Adverts are marked as adverts, and one press skips them.
- Pressing a chapter goes to its beginning.
Avoid: a waveform, a picture of a microphone, times without names.
Done: people share the bit about the well.
Also: episode, chapter markers, show notes, timestamps, skip
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
.u-episode { --w: 28rem; } .u-episode h3 + p { margin: 4px 0 14px; } .u-episode .bar { display: flex; gap: 3px; height: 26px; margin-bottom: 12px; } .u-episode .bar i { flex: var(--long); position: relative; overflow: hidden; background: #fff; border: 1px solid #17191c; border-radius: 3px; } .u-episode .bar i::before { content: ""; position: absolute; inset: 0; width: calc(var(--done) * 100%); background: #7b1832; } .u-episode .bar .ad::before { background: #17191c; } .u-episode ol button { display: grid; grid-template-columns: 3.4rem 1fr auto; gap: 8px; align-items: center; width: 100%; min-height: 44px; padding: 6px 10px; font: inherit; text-align: left; color: inherit; background: none; border: 0; border-top: 1px solid var(--u-line); cursor: pointer; } .u-episode ol .now { color: #17191c; background: #f8b62b; font-weight: 700; } .u-episode ol .ad:not(.now) { color: var(--u-muted); } .u-episode footer { display: flex; gap: 8px; margin-top: 14px; }
</style>
<section class="u-box u-episode"><h3>What’s under the Co-op</h3><p>Old Leeds, episode 41</p><div class="bar" aria-hidden="true"></div><ol></ol><footer><button type="button" class="u-btn main">Play</button><button type="button" class="u-btn">Skip the advert</button></footer></section>
<script>
/*clock-js*/
const parts = [['Who dug it, and why at night', 512], ['A mattress company', 74, 1], ['The well, and what was in it', 805], ['Dave goes down', 623], ['We’re sorry about Dave', 166]], starts = parts.map((_, i) => parts.slice(0, i).reduce((sum, p) => sum + p[1], 0)), end = starts.at(-1) + parts.at(-1)[1], root = document.querySelector('.u-episode'), bar = root.querySelector('.bar'), list = root.querySelector('ol'), [play, skip] = root.querySelectorAll('footer button'); let at = 488, timer;
bar.innerHTML = parts.map(([, long, ad]) => `<i class="${ad ? 'ad' : ''}" style="--long: ${long}"></i>`).join(''); list.innerHTML = parts.map(([name, long, ad], i) => `<li><button type="button" class="${ad ? 'ad' : ''}"><span>${clock(starts[i])}</span><span>${ad ? `Advert: ${name[0].toLowerCase()}${name.slice(1)}` : name}</span><span>${ad ? '1 min' : `${Math.round(long / 60)} min`}</span></button></li>`).join('');
// The timer stands in for the recording. Set your audio's currentTime where at changes.
const show = () => { const now = starts.findLastIndex(s => at >= s); [...bar.children].forEach((b, i) => b.style.setProperty('--done', Math.max(0, Math.min(1, (at - starts[i]) / parts[i][1])))); [...list.querySelectorAll('button')].forEach((b, i) => { b.classList.toggle('now', i === now); b.ariaCurrent = i === now ? 'true' : null; }); skip.disabled = !parts[now][2] && !parts[now + 1]?.[2]; }, stop = () => { clearInterval(timer); timer = null; play.textContent = 'Play'; };
play.addEventListener('click', () => { if (timer) return stop(); play.textContent = 'Pause'; timer = setInterval(() => { at += 4; if (at >= end) { at = 0; stop(); } show(); }, 200); }); skip.addEventListener('click', () => { at = starts[parts.findIndex(p => p[2]) + 1]; show(); }); list.addEventListener('click', event => { const i = [...list.querySelectorAll('button')].indexOf(event.target.closest('button')); if (i >= 0) { at = starts[i]; show(); } }); show();
</script>
```

## Practice loop
Round and round, a bit slower.
> Build the practice player for people learning tunes by ear.
- You drag two handles round the hard bit and it repeats.
- It slows down without going low.
- After a few goes round it speeds up a little, and says so.
- The whole tune stays in view, so you know where you are.
Avoid: typing in times, a loop button with no loop shown, a menu for the speed.
Done: bar fourteen stops being a problem.
Also: AB loop, slow down, repeat section, learn by ear
Stage: wide 420
```html
<style>
/*kit*/
/*btn*/
.u-loop { --w: 54rem; } .u-loop .wave { position: relative; height: 150px; margin: 14px 0; touch-action: none; } .u-loop .wave svg { height: 100%; } .u-loop .wave > i { position: absolute; inset: 0 calc(100% - var(--b) * 100%) 0 calc(var(--a) * 100%); background: #f8b62b; border: 3px solid #17191c; border-radius: 6px; } .u-loop .wave > button { position: absolute; top: 0; bottom: 0; width: 28px; margin-left: -14px; padding: 0; background: #17191c; border: 0; border-radius: 6px; cursor: ew-resize; touch-action: none; } .u-loop .wave > button::before { content: ""; display: block; width: 4px; height: 40px; margin: auto; background: #fff; border-radius: 2px; } .u-loop .wave > button:focus-visible { outline: 3px solid #2f55e0; } .u-loop .head { position: absolute; top: -6px; bottom: -6px; left: calc(var(--now) * 100%); border-left: 4px solid #b0300c; } .u-loop footer { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-loop"><h3 role="status"></h3><div class="wave"><i></i><svg preserveAspectRatio="none" viewBox="0 0 160 100" aria-hidden="true" style="position: relative"></svg><span class="head"></span><button type="button" aria-label="Start of the loop"></button><button type="button" aria-label="End of the loop"></button></div><footer><button type="button" class="u-btn main">Play it round</button><button type="button" class="u-btn">Half speed</button><button type="button" class="u-btn">Three quarters</button><button type="button" class="u-btn">Full speed</button></footer></section>
<script>
/*drag-js*/
/*song-js*/
const root = document.querySelector('.u-loop'), wave = root.querySelector('.wave'), grips = wave.querySelectorAll('button'), [play, ...paces] = root.querySelectorAll('footer button'), tune = song(24), player = new Audio(tune.url), speeds = [.5, .75, 1]; let loop = [.34, .56], pace = .75, rounds = 0;
wave.querySelector('svg').innerHTML = tune.slices(160).map((n, i) => `<path stroke="#17191c" stroke-width=".7" d="M${i + .5} ${50 - n * 40}V${50 + n * 40 + 1}"/>`).join('');
const show = () => { grips.forEach((g, i) => { wave.style.setProperty(i ? '--b' : '--a', loop[i]); g.style.left = `${loop[i] * 100}%`; }); wave.style.setProperty('--now', player.currentTime / tune.seconds || loop[0]); paces.forEach((b, i) => { b.ariaPressed = speeds[i] === pace; }); player.playbackRate = pace; const long = Math.round((loop[1] - loop[0]) * tune.seconds); root.querySelector('h3').textContent = `${long} ${long === 1 ? 'second' : 'seconds'}, ${pace === 1 ? 'at full speed' : `at ${Math.round(pace * 100)}% speed`}${rounds ? `, ${rounds === 1 ? 'once' : `${rounds} times`} round` : ''}`; };
const set = (i, x) => { loop[i] = i ? Math.max(loop[0] + .05, Math.min(1, x)) : Math.max(0, Math.min(loop[1] - .05, x)); rounds = 0; show(); }; grips.forEach((g, i) => { drag(g, event => { const b = wave.getBoundingClientRect(); set(i, (event.clientX - b.x) / b.width); }); g.addEventListener('keydown', event => { const by = { ArrowRight: .01, ArrowLeft: -.01 }[event.key]; if (by) { event.preventDefault(); set(i, loop[i] + by); } }); });
const run = () => { if (player.paused) return; const t = player.currentTime / tune.seconds; if (t >= loop[1] || t < loop[0] - .02 || player.ended) { player.currentTime = loop[0] * tune.seconds; rounds++; if (rounds % 4 === 0 && pace < 1) pace = Math.min(1, pace + .05); show(); } wave.style.setProperty('--now', player.currentTime / tune.seconds); requestAnimationFrame(run); };
play.addEventListener('click', () => { if (player.paused) { player.currentTime = loop[0] * tune.seconds; player.play().then(run, () => {}); play.textContent = 'Stop'; } else { player.pause(); play.textContent = 'Play it round'; } }); paces.forEach((b, i) => b.addEventListener('click', () => { pace = speeds[i]; rounds = 0; show(); })); show();
</script>
```

## Stereo balance
Put the sound where you want it.
> Build the placement control for a browser sound mixer.
- That's your head from above. You drag the speaker round it.
- Closer is louder, further is quieter.
- Where it is comes out as words: "behind you, on the left".
- Headphones make it work properly, so it says so.
Avoid: a left-right slider, numbers from minus one hundred, a 3D model of a head.
Done: someone puts a drum behind them and turns round.
Also: pan, panning, spatial audio, surround, left and right
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-around { text-align: center; } .u-around svg { max-width: 300px; margin: 0 auto 10px; touch-action: none; } .u-around .box { cursor: grab; } .u-around .box:focus-visible { outline: 3px solid transparent; } .u-around .box:focus-visible rect { stroke: #2f55e0; stroke-width: 6; } .u-around h3 { min-height: 2.2em; } .u-around p { margin: 4px 0 12px; }
</style>
<section class="u-box u-around"><svg viewBox="0 0 300 300"></svg><h3 role="status"></h3><p>Best with headphones on</p><button type="button" class="u-btn main">Play</button></section>
<script>
/*drag-js*/
/*note-js*/
const root = document.querySelector('.u-around'), svg = root.querySelector('svg'), button = root.querySelector('button'); let x = -78, y = -62, side, loud, timer, beat = 0;
svg.innerHTML = '<g fill="none" stroke="#17191c" stroke-opacity=".3" stroke-width="2" stroke-dasharray="5 7"><circle cx="150" cy="150" r="142"/><circle cx="150" cy="150" r="96"/></g><g stroke="#17191c" stroke-width="4" stroke-linejoin="round"><path fill="#e3ad82" d="m138 114 12-16 12 16z"/><ellipse cx="108" cy="150" rx="9" ry="15" fill="#e3ad82"/><ellipse cx="192" cy="150" rx="9" ry="15" fill="#e3ad82"/><ellipse cx="150" cy="150" rx="42" ry="44" fill="#a4551f"/><path fill="none" d="M150 122q-22 14-14 42M150 122q22 14 14 42M150 122v52"/></g><g class="box" tabindex="0" role="application" aria-label="Speaker. Arrow keys move it"><rect x="-24" y="-24" width="48" height="48" rx="8" fill="#f8b62b" stroke="#17191c" stroke-width="4"/><circle r="14" fill="#17191c"/><circle r="6" fill="#f2542d"/></g>'; const box = svg.querySelector('.box');
const show = () => { const far = Math.hypot(x, y), hold = far > 118 ? 118 / far : far < 62 ? 62 / (far || 1) : 1; x *= hold; y *= hold; box.setAttribute('transform', `translate(${150 + x} ${150 + y})`); const lr = Math.abs(x) < 32 ? '' : x < 0 ? 'on your left' : 'on your right', fb = Math.abs(y) < 32 ? '' : y < 0 ? 'in front' : 'behind you', near = Math.hypot(x, y) < 82 ? 'Close, ' : ''; const said = near + [fb, lr].filter(Boolean).join(', '); root.querySelector('h3').textContent = said[0].toUpperCase() + said.slice(1); if (side) { side.pan.setTargetAtTime(x / 118, audio.currentTime, .03); loud.gain.setTargetAtTime(1.7 - Math.hypot(x, y) / 90 + (y > 0 ? -.1 : 0), audio.currentTime, .03); } };
let from; drag(box, (event, down) => { const k = 300 / svg.clientWidth; x = from[0] + (event.clientX - down.clientX) * k; y = from[1] + (event.clientY - down.clientY) * k; show(); }, () => { from = [x, y]; }); box.addEventListener('keydown', event => { const by = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, -14], ArrowDown: [0, 14] }[event.key]; if (by) { event.preventDefault(); x += by[0]; y += by[1]; show(); } });
const tick = () => { const tone = note([392, 523.25, 440, 587.33][beat++ % 4], { length: .4, loud: 0 }), hush = new GainNode(audio, { gain: .3 }), t = audio.currentTime; tone.disconnect(); hush.gain.exponentialRampToValueAtTime(.001, t + .38); tone.connect(hush).connect(loud); }; button.addEventListener('click', () => { if (timer) { clearInterval(timer); timer = null; } else { note(20, { loud: 0, length: .01 }); if (!side) { side = new StereoPannerNode(audio); loud = new GainNode(audio); loud.connect(side).connect(audio.destination); } show(); tick(); timer = setInterval(tick, 420); } button.textContent = timer ? 'Stop' : 'Play'; }); show();
</script>
```

## Patch bay
Plug this into that.
> Build the routing screen for a community radio studio.
- Sounds are on top, places are underneath, and a cable joins them.
- You drag a cable from one to the other, or press one and then the other.
- Cables hang, and each one has its own colour, so you can follow it.
- What's going where is written out underneath.
Avoid: a table of ticks, straight lines, a "Save routing" button.
Done: the guest is in the headphones and not on air.
Also: routing matrix, cables, audio routing, connections, wiring
Stage: half 480
```html
<style>
/*kit*/
.u-patch { --w: 28rem; } .u-patch .rack { position: relative; padding: 14px 10px; color: #17191c; background: #cfd4da; border: 3px solid #17191c; border-radius: 12px; } .u-patch .row { display: grid; grid-template-columns: repeat(4, 1fr); } .u-patch .row + .row { margin-top: 110px; } .u-patch button { display: grid; justify-items: center; gap: 6px; padding: 4px 0; font: 700 1rem/1.1 var(--u-font); color: inherit; background: none; border: 0; border-radius: 8px; cursor: pointer; touch-action: none; } .u-patch button::before { content: ""; width: 38px; height: 38px; background: #17191c; border: 8px solid #fff; border-radius: 50%; outline: 2px solid #17191c; } .u-patch .row:first-child button::before { order: 1; } .u-patch .on::before { border-color: #f8b62b; } .u-patch svg { position: absolute; inset: 0; height: 100%; pointer-events: none; } .u-patch p { min-height: 4.2em; margin-top: 12px; }
</style>
<section class="u-box u-patch"><div class="rack"><div class="row" role="group" aria-label="Sounds"></div><div class="row" role="group" aria-label="Places"></div><svg aria-hidden="true" fill="none" stroke-linecap="round"></svg></div><p role="status"></p></section>
<script>
const sounds = ['Desk', 'Guest', 'Music', 'Phone'], places = ['On air', 'Ears', 'Tape', 'Office'], inks = ['#f2542d', '#2f55e0', '#16794a', '#ab1c55'], root = document.querySelector('.u-patch'), rack = root.querySelector('.rack'), svg = root.querySelector('svg'), [top_, low] = root.querySelectorAll('.row'); let links = [[0, 0], [1, 1], [2, 0]], held = null, loose;
top_.innerHTML = sounds.map(n => `<button type="button">${n}</button>`).join(''); low.innerHTML = places.map(n => `<button type="button">${n}</button>`).join('');
const middle = (row, i) => { const r = rack.getBoundingClientRect(), b = row.children[i].getBoundingClientRect(); return [b.x + b.width / 2 - r.x - 3, (row === top_ ? b.bottom - 23 : b.y + 23) - r.y - 3]; }, cable = ([x1, y1], [x2, y2], k) => { const sag = Math.max(y1, y2) + 34, d = `M${x1} ${y1}C${x1} ${sag} ${x2} ${sag - 60} ${x2} ${y2}`; return `<path stroke="#17191c" stroke-width="11" d="${d}"/><path stroke="${k}" stroke-width="6" d="${d}"/><circle cx="${x1}" cy="${y1}" r="9" fill="${k}" stroke="#17191c" stroke-width="2.5"/><circle cx="${x2}" cy="${y2}" r="9" fill="${k}" stroke="#17191c" stroke-width="2.5"/>`; };
const show = () => { svg.innerHTML = links.map(([a, b]) => cable(middle(top_, a), middle(low, b), inks[a])).join('') + (loose && held !== null ? cable(middle(top_, held), loose, inks[held]) : ''); [...top_.children].forEach((b, i) => b.classList.toggle('on', i === held)); root.querySelector('p').textContent = held !== null && !loose ? `Now press where ${sounds[held].toLowerCase()} should go.` : places.map((place, i) => [place, links.filter(l => l[1] === i).map(l => sounds[l[0]].toLowerCase())]).filter(([, all]) => all.length).map(([place, all]) => `${place}: ${new Intl.ListFormat('en-GB').format(all)}.`).join(' ') || 'Nothing’s plugged in.'; };
const join = (a, b) => { const at = links.findIndex(l => l[0] === a && l[1] === b); if (at < 0) links.push([a, b]); else links.splice(at, 1); held = null; loose = null; show(); };
rack.addEventListener('pointerdown', event => { const i = [...top_.children].indexOf(event.target); if (i < 0) return; const from = [event.clientX, event.clientY]; const go = e => { if (Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 8 && !loose) return; const r = rack.getBoundingClientRect(); held = i; loose = [e.clientX - r.x - 3, e.clientY - r.y - 3]; show(); }, stop = e => { removeEventListener('pointermove', go); removeEventListener('pointerup', stop); if (!loose) return; const over = [...low.children].indexOf(document.elementFromPoint(e.clientX, e.clientY)); rack.dataset.dragged = '1'; setTimeout(() => delete rack.dataset.dragged); if (over >= 0) join(i, over); else { held = null; loose = null; show(); } }; addEventListener('pointermove', go); addEventListener('pointerup', stop); });
top_.addEventListener('click', event => { const i = [...top_.children].indexOf(event.target); if (i < 0 || rack.dataset.dragged) return; held = held === i ? null : i; show(); }); low.addEventListener('click', event => { const i = [...low.children].indexOf(event.target); if (i < 0 || rack.dataset.dragged) return; if (held !== null) join(held, i); else { links = links.filter(l => l[1] !== i); show(); } }); new ResizeObserver(show).observe(rack);
</script>
```

## Sleep timer
It stops after you do.
> Build the sleep timer for an audiobook app.
- You pick how long, and it says what time it'll stop.
- "End of this chapter" is on the list, because that's what people want.
- It gets quieter for the last minute. It doesn't just stop.
- The moon goes down as it runs, so a glance is enough.
Avoid: a wheel of minutes, a bright screen, an alarm at the end.
Done: nobody loses their place in chapter nine again.
Also: bedtime, auto stop, turn off after
Stage: 440
```html
<style>
/*kit*/
/*btn*/
.u-nod .sky { position: relative; overflow: hidden; height: 150px; margin-bottom: 14px; background: #122466; border: 2px solid #17191c; border-radius: 12px; } .u-nod .sky svg { position: absolute; inset: 0; height: 100%; } .u-nod .moon { transform: translateY(var(--drop)); transition: transform 1s linear; } .u-nod p { margin: 4px 0 14px; } .u-nod div + h3 + p + div { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
</style>
<section class="u-box u-nod"><div class="sky"><svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#fffaf0"><circle cx="40" cy="34" r="2"/><circle cx="92" cy="20" r="1.5"/><circle cx="246" cy="28" r="2"/><circle cx="212" cy="66" r="1.5"/><circle cx="66" cy="72" r="1.5"/></g><g class="moon"><circle cx="150" cy="46" r="26" fill="#fff3c4"/><circle cx="160" cy="40" r="22" fill="#122466"/></g><path fill="#0a1540" d="M0 118q70-30 150-6t150-8v50H0z"/><path fill="#17191c" d="M112 92l22-18 22 18v26h-44z"/><path fill="#f8b62b" d="M128 98h12v12h-12z"/></svg></div><h3 role="status"></h3><p></p><div role="group" aria-label="Stop after"></div></section>
<script>
const choices = [['10 minutes', 10], ['25 minutes', 25], ['This chapter', 17], ['Don’t stop', 0]], root = document.querySelector('.u-nod'), box = root.querySelector('[role="group"]'), moon = root.querySelector('.moon'), sky = root.querySelector('.sky'); let stop = 0, long = 0, on = 2;
box.innerHTML = choices.map(([name]) => `<button type="button" class="u-btn">${name}</button>`).join('');
const show = () => { const left = Math.max(0, stop - Date.now()) / 6e4; root.querySelector('h3').textContent = !long ? 'Plays until morning' : `Stops at ${new Date(stop).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`; root.querySelector('p').textContent = !long ? 'You’ll lose your place, though.' : on === 2 ? 'That’s the end of chapter nine.' : 'Quieter and quieter for the last minute.'; moon.style.setProperty('--drop', `${long ? (1 - left / long) * 90 + 26 : 0}px`); [...box.children].forEach((b, i) => { b.ariaPressed = i === on; }); };
box.addEventListener('click', event => { const i = [...box.children].indexOf(event.target); if (i < 0) return; on = i; long = choices[i][1]; stop = Date.now() + long * 6e4; show(); }); long = 17; stop = Date.now() + 17 * 6e4; setInterval(show, 5000); show();
</script>
```

## Playback speed
Faster, and when you'll be done.
> Build the speed control for a lecture recording.
- One slider, and the number is big.
- It tells you what time you'll finish, and how much you save.
- The words underneath squash up as it speeds up, so you can see it.
- Normal speed has a notch, so it's easy to get back to.
Avoid: a menu of nine speeds, "1.75x" with nothing after it, chipmunk jokes.
Done: people settle on one and a quarter and never touch it again.
Also: speed control, 1.5x, faster playback, slow down
Stage: 380
```html
<style>
/*kit*/
/*range*/
.u-faster .said { height: 5.4em; margin: 12px 0 4px; font-size: 1.125rem; font-weight: 600; line-height: 1.3; letter-spacing: calc((1.25 - var(--v)) * .16em); word-spacing: calc((1.4 - var(--v)) * .4em); } .u-faster .u-range { background: none; } .u-faster .ends { display: flex; justify-content: space-between; } .u-faster .u-range i { position: absolute; z-index: 1; left: calc(14px + (1 - .8) / 1.2 * (100% - 28px)); top: 10px; height: 24px; border-left: 3px solid #17191c; }
</style>
<section class="u-box u-faster"><div role="status"><b class="u-big"></b><p></p></div><p class="said">“And then, if you can believe it, he sold the boat and bought a second boat.”</p><div class="u-range"><i></i><input type="range" min="0.8" max="2" step="0.05" value="1.25" aria-label="Speed"></div><div class="ends"><span>Slower</span><span>Faster</span></div></section>
<script>
const root = document.querySelector('.u-faster'), slider = root.querySelector('input'), minutes = 52, time = t => new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
const show = () => { if (Math.abs(slider.value - 1) < .04) slider.value = 1; const v = +slider.value, saved = Math.round(minutes - minutes / v); root.style.setProperty('--v', v); slider.parentNode.style.setProperty('--at', (v - .8) / 1.2); root.querySelector('.u-big').textContent = `${v.toFixed(2).replace(/0$/, '').replace(/\.0$/, '')}×`; root.querySelector('[role="status"] p').textContent = `Done at ${time(Date.now() + minutes / v * 6e4)}${saved > 0 ? `, ${saved} minutes sooner` : saved < 0 ? `, ${-saved} minutes later` : ', as it was given'}`; };
slider.addEventListener('input', show); show();
</script>
```

## Spectrogram
A sound you can look at.
> Build the birdsong screen for the dawn walk at a nature reserve.
- High notes are at the top, low ones at the bottom, and it says so.
- Every bird has its own shape, colour and name. Press a name to hear just that bird.
- A line crosses as it plays, so your eyes and ears agree.
- Two birds at once are easy to tell apart, which is the point.
Avoid: rainbow colours, hertz with no explanation, playing before anybody's asked.
Done: somebody hears the second bird.
Also: sonogram, sound picture, frequency over time, voiceprint, birdsong, waterfall plot
Stage: wide 520
```html
<style>
/*kit*/
/*btn*/
.u-song { --w: 56rem; } .u-song .plot { display: grid; grid-template-columns: max-content 1fr; margin: 14px 0 12px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-song .names { position: relative; width: 9.2rem; border-right: 2px solid #17191c; } .u-song .time { position: relative; min-width: 0; } .u-song .time span { position: absolute; left: 12px; font-weight: 600; } .u-song svg { height: 310px; } .u-song .bird { fill: none; stroke: var(--k); stroke-width: var(--fat); stroke-linecap: round; stroke-linejoin: round; } .u-song .faint { stroke-opacity: .28; stroke-width: calc(var(--fat) * .7); } .u-song .dim { opacity: .16; } .u-song .names button { position: absolute; left: 8px; right: 8px; min-height: 40px; padding: 0 6px 1px; font: 750 1.0625rem/1 var(--u-font); letter-spacing: -.02em; color: #fff; background: var(--k); border: 2px solid #17191c; border-radius: 8px; cursor: pointer; translate: 0 -50%; } .u-song .names button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-song .time > i { position: absolute; top: -6px; bottom: -6px; left: calc(var(--at) * 100%); width: 4px; margin-left: -2px; background: #17191c; } .u-song p { min-height: 1.4em; margin-bottom: 12px; } @media (max-width: 40rem) { .u-song .plot { grid-template-columns: 1fr; } .u-song .names { display: grid; grid-template-columns: 1.1fr 1fr 1fr; gap: 6px; width: auto; padding: 8px; border: 0; border-bottom: 2px solid #17191c; } .u-song .names button { position: static; translate: none; min-height: 44px; } .u-song svg { height: 230px; } .u-song .bird { stroke-width: calc(var(--fat) * .5); stroke-linecap: butt; } .u-song .faint { stroke-width: calc(var(--fat) * .35); } }
</style>
<section class="u-box u-song"><h3 role="status">Three birds, all at once</h3><div class="plot" style="--at: 0"><div class="names"></div><div class="time"><span style="top: 6px">High</span><span style="bottom: 6px">Low</span><svg viewBox="0 0 900 310" preserveAspectRatio="none" aria-hidden="true"></svg><i></i></div></div><p>Six seconds, from left to right.</p><button type="button" class="u-btn main">Play it</button></section>
<script>
const coo = [.1, .55, 1.25, 1.75, 2.1], birds = [
  { name: 'Chiffchaff', k: '#b0300c', says: 'It spends all day saying its own name.', y: 20, wide: 8, notes: Array.from({ length: 16 }, (_, i) => [.25 + i * .355, .1, i % 2 ? [5200, 3900] : [6600, 4500]]) },
  { name: 'Blackbird', k: '#2745bd', says: 'It’s the one that sounds like it’s thinking.', y: 43, wide: 10, notes: [[.5, .3, [2100, 2500, 2100]], [.9, .25, [1900, 1700]], [1.2, .4, [2300, 2900, 2500]], [2.9, .35, [1800, 2200, 2000]], [3.35, .3, [2600, 2300]], [3.7, .25, [2000, 2500]], [4.05, .4, [2900, 2400, 2700]], [4.6, .2, [3300, 3000]]] },
  { name: 'Wood pigeon', k: '#125f3a', says: 'It’s the low one: my toe HURTS, Betty.', y: 79, wide: 22, notes: [0, 2.9].flatMap(from => coo.map((t, i) => [from + t + .05, [.32, .55, .36, .26, .4][i], [470, 500, 460]])) }];
const root = document.querySelector('.u-song'), plot = root.querySelector('.plot'), svg = plot.querySelector('svg'), play = root.querySelector('.u-btn'), title = root.querySelector('h3'), text = root.querySelector('p'), y = hz => 296 - (Math.log(hz / 330) / Math.log(8400 / 330)) * 280, curve = ([t, long, hz], up = 1) => { const p = hz.map((f, j) => [(t + long * j / (hz.length - 1)) * 150, y(f * up)]); return p[2] ? `M${p[0]}Q${p[1][0]} ${2 * p[1][1] - (p[0][1] + p[2][1]) / 2} ${p[2]}` : `M${p[0]}Q${p[0][0] + (p[1][0] - p[0][0]) * .2} ${p[0][1] + (p[1][1] - p[0][1]) * .8} ${p[1]}`; }; let audio, live, begun;
svg.innerHTML = [1, 2, 3, 4, 5].map(s => `<path stroke="#17191c" stroke-opacity=".16" stroke-width="2" d="M${s * 150} 0V310"/>`).join('') + birds.map((b, i) => `<g class="bird" data-i="${i}" style="--k: ${b.k}; --fat: ${b.wide}px">${b.notes.map(n => `${i ? `<path class="faint" vector-effect="non-scaling-stroke" d="${curve(n, 2)}"/>` : ''}<path vector-effect="non-scaling-stroke" d="${curve(n)}"/>`).join('')}</g>`).join('');
plot.querySelector('.names').insertAdjacentHTML('beforeend', birds.map((b, i) => `<button type="button" data-i="${i}" style="--k: ${b.k}; top: ${b.y}%">${b.name}</button>`).join(''));
const stop = () => { live?.close(); live = null; play.textContent = 'Play it'; plot.style.setProperty('--at', 0); svg.querySelectorAll('.dim').forEach(g => g.classList.remove('dim')); };
const run = () => { if (!live) return; const at = (live.currentTime - begun) / 6; if (at >= 1) { stop(); title.textContent = 'Three birds, all at once'; text.textContent = 'Now press one and listen for it.'; return; } plot.style.setProperty('--at', Math.max(0, at)); requestAnimationFrame(run); };
const sing = only => { stop(); live = new AudioContext(); live.resume().catch(() => {}); begun = live.currentTime + .1; birds.forEach((b, i) => { const mute = only !== undefined && i !== only; svg.querySelector(`[data-i="${i}"]`).classList.toggle('dim', mute); if (mute) return; for (const [t, long, hz] of b.notes) { const tone = new OscillatorNode(live, { type: 'sine' }), loud = new GainNode(live, { gain: 0 }), at = begun + t; hz.forEach((f, j) => tone.frequency[j ? 'linearRampToValueAtTime' : 'setValueAtTime'](f, at + long * j / (hz.length - 1))); loud.gain.setValueAtTime(0, at); loud.gain.linearRampToValueAtTime([.05, .09, .22][i], at + long * .25); loud.gain.linearRampToValueAtTime(0, at + long); tone.connect(loud).connect(live.destination); tone.start(at); tone.stop(at + long + .02); } }); play.textContent = 'Stop'; title.textContent = only === undefined ? 'Three birds, all at once' : birds[only].name; text.textContent = only === undefined ? 'Six seconds, from left to right.' : birds[only].says; requestAnimationFrame(run); };
play.addEventListener('click', () => live ? stop() : sing()); plot.addEventListener('click', event => { const i = event.target.closest('button')?.dataset.i; if (i) sing(+i); });
</script>
```

## Two decks
Get the second record in step with the first, then slide across.
> Build the beat-matching lesson for a youth club that's been given a pair of turntables.
- Two rows of beats run past a line. When the marks meet, the records are in step.
- Slide the speed until they stop drifting apart, then nudge the record until they line up.
- It says what's wrong in words: slower, faster, behind, ahead.
- You hear both while you're lining them up, the way you would in headphones.
- Slide across once they're locked, and only you know there were two.
Avoid: a sync button, forty knobs, a wall of flashing lights.
Done: they turn the screen round and do it by ear.
Also: DJ, turntable, mixer, crossfader, beat matching, vinyl, tempo
Stage: half 700
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-decks { --w: 34rem; } .u-decks h3 { min-height: 2.2em; } .u-decks .discs { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 10px 0; } .u-decks .disc { display: grid; justify-items: center; gap: 6px; font-weight: 600; } .u-decks .disc svg { max-width: 170px; } .u-decks .beats { height: 92px; background: #17191c; border-radius: 8px; } .u-decks .beats .a { stroke: #f2542d; } .u-decks .beats .b { stroke: #8ecbf5; } .u-decks .beats path { stroke-width: 7; stroke-linecap: round; } .u-decks .beats .mark { stroke: #fff; stroke-width: 3; } .u-decks .set { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 14px; align-items: end; margin: 12px 0; } .u-decks .set > div:first-child { grid-column: 1 / -1; } .u-decks label { display: flex; justify-content: space-between; font-weight: 600; } .u-decks .do { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; } .u-decks .do .u-btn { --pad: 6px; } .u-decks .do .main { grid-column: span 1; } @media (max-width: 420px) { .u-decks .do { grid-template-columns: 1fr 1fr; } .u-decks .do .main { grid-column: 1 / -1; order: -1; } }
</style>
<section class="u-box u-decks"><h3 role="status"></h3><div class="discs"><div class="disc"><svg viewBox="-60 -60 120 120" aria-hidden="true"></svg><span>Playing now</span></div><div class="disc"><svg viewBox="-60 -60 120 120" aria-hidden="true"></svg><span>Coming next</span></div></div><svg class="beats" viewBox="0 0 480 92" preserveAspectRatio="none" aria-hidden="true"></svg><div class="set"><div><label for="u-decks-speed"><span>Speed</span><span></span></label><div class="u-range"><input id="u-decks-speed" aria-label="Speed of the second record" type="range" min="100" max="130" step="0.5" value="112"></div></div><div style="grid-column: 1 / -1"><label for="u-decks-fade"><span>Playing now</span><span>Coming next</span></label><div class="u-range"><input id="u-decks-fade" type="range" min="0" max="100" value="0" aria-label="Slide from one record to the other"></div></div></div><div class="do"><button type="button" class="u-btn">Hold it back</button><button type="button" class="u-btn main">Play both</button><button type="button" class="u-btn">Push it on</button></div></section>
<script>
/*note-js*/
const root = document.querySelector('.u-decks'), say = root.querySelector('h3'), discs = root.querySelectorAll('.disc svg'), beats = root.querySelector('.beats'), [speed, fade] = root.querySelectorAll('input'), [slow, play, push] = root.querySelectorAll('.do button'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const decks = [{ bpm: 120, from: 0, since: 0, next: 0 }, { bpm: 112, from: .36, since: 0, next: 0 }], secs = () => performance.now() / 1000, pos = (d, t = secs()) => on ? d.from + (t - d.since) * d.bpm / 60 : d.from; let on = false, timer, mixed = false;
discs.forEach((svg, i) => { const c = ['#f2542d', '#8ecbf5'][i]; svg.innerHTML = `<circle r="58" fill="#17191c"/><circle r="47" fill="none" stroke="#5d636c"/><circle r="39" fill="none" stroke="#5d636c"/><circle r="31" fill="none" stroke="#5d636c"/><g><circle r="22" fill="${c}"/><path d="M0-22V-9" stroke="#17191c" stroke-width="5"/><path d="M-12 8H12M-8 14H8" stroke="#17191c" stroke-width="2.5"/><path d="M0-55v10" stroke="${c}" stroke-width="4" stroke-linecap="round"/></g><circle r="3" fill="#fff"/>`; });
beats.innerHTML = `${['a', 'b'].map(c => `<g class="${c}">${'<path/>'.repeat(8)}</g>`).join('')}<path class="mark" d="M240 4V88" vector-effect="non-scaling-stroke"/>`; const rows = beats.querySelectorAll('g');
const gap = () => { const d = pos(decks[1]) - pos(decks[0]); return d - Math.round(d); }, level = i => { const x = fade.value / 100 * Math.PI / 2; return i ? Math.max(.45, Math.sin(x)) : Math.cos(x); };
const paint = () => { decks.forEach((d, i) => { const p = pos(d), whole = Math.floor(p); if (!still) discs[i].querySelector('g').setAttribute('transform', `rotate(${p * 45 % 360})`); [...rows[i].children].forEach((m, k) => { const beat = whole - 3 + k, x = 240 + (beat - p) * 78, tall = beat % 4 === 0 ? 34 : 20; m.setAttribute('d', x > 4 && x < 476 ? i ? `M${x} 50v${tall}` : `M${x} 42v${-tall}` : ''); }); }); };
const tell = () => { const off = decks[1].bpm - decks[0].bpm, g = gap(), x = +fade.value, good = !off && Math.abs(g) < .05; let text; if (!on) text = mixed ? 'Mixed. Nobody noticed a thing' : 'Two records at two speeds. Play both and listen'; else if (x > 97 && good) { mixed = true; text = 'Mixed. Nobody noticed a thing'; } else if (x > 8 && x < 97 && !good) text = 'That sounds like two horses on a staircase'; else if (off) text = `The second one’s ${Math.abs(off) < 2 ? 'a touch ' : ''}${off < 0 ? 'slower. It keeps falling behind' : 'faster. It keeps running ahead'}`; else if (!good) text = `Same speed, but it’s ${g < 0 ? 'behind. Push it on' : 'ahead. Hold it back'}`; else text = x > 8 ? 'Keep going, nice and steady' : 'Locked. Now slide it across'; if (say.textContent !== text) say.textContent = text; root.querySelector('label span + span').textContent = `${decks[1].bpm} beats a minute`; for (const r of [speed, fade]) r.parentElement.style.setProperty('--at', (r.value - r.min) / (r.max - r.min)); play.textContent = on ? 'Stop' : 'Play both'; slow.disabled = push.disabled = !on; };
const sound = () => { const t = secs(), lag = audio.currentTime - t; decks.forEach((d, i) => { for (;;) { const when = d.since + (d.next / 2 - d.from) * 60 / d.bpm; if (when > t + .14) break; if (when > t - .02) { const at = Math.max(audio.currentTime, when + lag), v = level(i), beat = d.next / 2; if (Number.isInteger(beat)) note(i ? 62 : 54, { length: .17, loud: .5 * v + .001, kind: 'sine', at }); else if (i) note(1568, { length: .05, loud: .05 * v + .001, kind: 'square', at }); else note([110, 110, 131, 98][Math.floor(beat) & 3], { length: .16, loud: .13 * v + .001, kind: 'sawtooth', at }); if (i && beat % 4 === 0) for (const hz of [330, 392, 494]) note(hz, { length: .34, loud: .06 * v + .001, at }); } d.next++; } }); };
const reset = d => { const t = secs(); d.from = pos(d, t); d.since = t; d.next = Math.ceil(d.from * 2); }, frame = () => { if (!on || !root.isConnected) return; paint(); requestAnimationFrame(frame); };
const stop = () => { decks.forEach(d => { d.from = pos(d) % 32; }); on = false; clearInterval(timer); tell(); };
play.addEventListener('click', () => { if (on) return stop(); mixed = false; note(40, { loud: .0002, length: .02 }); const t = secs(); decks.forEach(d => { d.since = t; d.next = Math.ceil(d.from * 2); }); on = true; timer = setInterval(() => { sound(); tell(); }, 60); tell(); frame(); });
speed.addEventListener('input', () => { reset(decks[1]); decks[1].bpm = +speed.value; tell(); }); fade.addEventListener('input', tell); [[slow, -1], [push, 1]].forEach(([b, way]) => b.addEventListener('click', () => { reset(decks[1]); decks[1].from += way * .04; decks[1].next = Math.ceil(decks[1].from * 2); tell(); paint(); })); paint(); tell();
</script>
```
