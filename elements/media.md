---
title: Media
order: 39
group: Reading and media
intro: Things that play, record or show. Keep the controls outside the picture, give them words, and never start anything by yourself.
ink: ink
cover: audio-player 460
---

## Audio player
Plays one recording and shows how far through it is.
> Build the player for a radio play that's sold on cassette.
- Play is the biggest control. Next to it are ten seconds back and the speed.
- The tape moves from one reel to the other as it plays, so the picture tells the time too.
- The bar can be dragged, and moved with the arrow keys.
- It remembers where you stopped.
Avoid: starting by itself, a spinning record that means nothing, a volume slider on a phone.
Done: you can hear the last ten seconds again without looking.
Also: music player, media player, now playing
Stage: half 500
```html
<style>
/*btn*/
/*range*/
.u-audio-player { width: min(26rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-audio-player > svg { display: block; width: 100%; }
.u-audio-player .reel { transform-box: fill-box; transform-origin: center; animation: u-reel 4s linear infinite paused; }
.u-audio-player.on .reel { animation-play-state: running; }
.u-audio-player footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; white-space: nowrap; }
.u-audio-player footer .main { min-width: 7rem; min-height: 52px; font-size: 1.125rem; }
.u-audio-player footer span { margin-left: auto; font-weight: 600; }
@keyframes u-reel { to { rotate: -360deg; } }
</style>
<section class="u-audio-player" aria-label="The Night Ferry, side B">
  <svg viewBox="0 0 400 252" aria-hidden="true"><rect width="400" height="252" rx="16" fill="#17191c"/><rect x="22" y="20" width="356" height="150" rx="8" fill="#f8b62b"/><path fill="#f2542d" d="M22 128h356v18H22z"/><path fill="#2745bd" d="M22 146h356v16q0 8-8 8H30q-8 0-8-8z"/><text x="38" y="62" font-family="var(--u-font)" font-weight="850" font-size="34" letter-spacing="-2" word-spacing="3" fill="#17191c">The Night Ferry</text><text x="360" y="60" text-anchor="end" font-family="var(--u-font)" font-weight="700" font-size="20" fill="#17191c">side B</text><clipPath id="tape-window"><rect x="96" y="82" width="208" height="68" rx="34"/></clipPath><rect x="96" y="82" width="208" height="68" rx="34" fill="#17191c"/><g clip-path="url(#tape-window)"><circle class="pack" cx="134" cy="116" fill="#7a4a2c"/><circle class="pack" cx="266" cy="116" fill="#7a4a2c"/></g><g class="reel"><circle cx="134" cy="116" r="22" fill="#fff"/><path d="M134 98v8m0 20v8m-18-18h8m20 0h8" stroke="#17191c" stroke-width="6"/></g><g class="reel"><circle cx="266" cy="116" r="22" fill="#fff"/><path d="M266 98v8m0 20v8m-18-18h8m20 0h8" stroke="#17191c" stroke-width="6"/></g><path fill="#3a3e45" d="m82 252 12-50h212l12 50z"/><g fill="#17191c"><circle cx="128" cy="232" r="7"/><circle cx="272" cy="232" r="7"/><path d="M186 224h28v28h-28z"/></g></svg>
  <div class="u-range"><input type="range" min="0" max="1000" value="0" aria-label="Position"></div>
  <footer><button type="button" class="u-btn main">Play</button><button type="button" class="u-btn">Back 10 s</button><button type="button" class="u-btn" aria-label="Speed">1×</button><span></span></footer>
</section>
<script>
/*song-js*/
/*clock-js*/
const root = document.querySelector('.u-audio-player'), tape = song(38), player = new Audio(tape.url), [play, back, speed] = root.querySelectorAll('button'), bar = root.querySelector('input'), packs = root.querySelectorAll('.pack');
const show = () => {
  const at = player.currentTime / tape.seconds;
  bar.value = at * 1000; bar.parentElement.style.setProperty('--at', at); bar.setAttribute('aria-valuetext', `${clock(player.currentTime)} of ${clock(tape.seconds)}`);
  root.querySelector('span').textContent = `${clock(player.currentTime)} of ${clock(tape.seconds)}`;
  [1 - at, at].forEach((share, i) => packs[i].setAttribute('r', Math.sqrt(26 ** 2 + share * (72 ** 2 - 26 ** 2))));
  root.classList.toggle('on', !player.paused); play.textContent = player.paused ? 'Play' : 'Pause';
  try { sessionStorage.setItem('tape', player.currentTime); } catch {}
};
play.addEventListener('click', () => player.paused ? player.play().catch(() => {}) : player.pause());
back.addEventListener('click', () => { player.currentTime = Math.max(0, player.currentTime - 10); });
speed.addEventListener('click', () => { const all = [1, 1.25, 1.5, 2]; player.playbackRate = all[(all.indexOf(player.playbackRate) + 1) % all.length]; speed.textContent = `${player.playbackRate}×`; });
bar.addEventListener('input', () => { player.currentTime = bar.value / 1000 * tape.seconds; });
for (const type of ['timeupdate', 'play', 'pause', 'ended', 'seeked']) player.addEventListener(type, show);
let saved = 9; try { saved = +(sessionStorage.getItem('tape') ?? saved); } catch {}
player.currentTime = saved; show();
</script>
```

## Video player
A film with its controls underneath.
> Build the player for a two-minute film about a ferry crossing.
- The controls sit below the picture, so nothing covers it.
- Chapters are marked on the bar, and pointing at the bar shows that moment.
- Captions are on from the start and can be turned off.
- Space plays, the arrows skip five seconds, C is captions and F is full screen.
Avoid: starting by itself, a huge play button over a face, controls that vanish while you're using them.
Done: someone who can't hear it gets the whole story.
Also: media controls, video controls
Stage: wide 640
```html
<style>
/*btn*/
/*range*/
.u-film { width: min(54rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); outline-offset: 6px; }
.u-film .screen { position: relative; overflow: hidden; border-radius: var(--u-r-panel); }
.u-film .screen svg { display: block; width: 100%; }
.u-film .screen p { position: absolute; left: 50%; bottom: 5%; width: max-content; max-width: 88%; margin: 0; padding: 6px 14px 8px; box-sizing: border-box; font-size: clamp(1rem, 2.4vw, 1.5rem); font-weight: 600; text-align: center; color: #fff; background: #17191c; border-radius: 4px; translate: -50%; }
.u-film .screen p:empty, .u-film .peek[hidden] { display: none; }
.u-film .sky { fill: color-mix(in srgb, #122466 calc(var(--t) * 100%), #8ecbf5); }
.u-film .far { fill: color-mix(in srgb, #0a1540 calc(var(--t) * 100%), #5f9fc9); }
.u-film .sea { fill: color-mix(in srgb, #0f1c52 calc(var(--t) * 100%), #2c6f8f); }
.u-film .sun { transform: translate(calc(80px + var(--t) * 420px), calc(250px - sin(var(--t) * 200deg + 10deg) * 190px)); }
.u-film .boat { transform: translate(calc(var(--t) * 470px - 40px), calc(sin(var(--t) * 3600deg) * 3px)); }
.u-film .night { opacity: clamp(0, calc(var(--t) * 4 - 2.4), 1); }
.u-film .bar { position: relative; }
.u-film .bar > i { position: absolute; top: 34px; left: calc(14px + var(--c) * (100% - 28px)); width: 3px; height: 8px; margin-left: -1px; background: currentColor; }
.u-film .peek { position: absolute; bottom: 40px; left: calc(var(--x) * 1px); width: 168px; margin-left: -84px; padding: 5px 5px 7px; z-index: 1; font-weight: 600; text-align: center; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-control); pointer-events: none; }
.u-film .peek svg { display: block; width: 100%; margin-bottom: 5px; border-radius: 3px; }
.u-film footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.u-film footer .main { min-width: 6rem; }
.u-film footer span { margin: 0 auto 0 6px; font-weight: 600; }
.u-film [aria-pressed="true"] { box-shadow: inset 0 3px var(--u-line); background: var(--u-panel); }
@media (max-width: 480px) { .u-film .screen p { position: static; width: auto; max-width: none; min-height: 3.6em; border-radius: 0; translate: none; } .u-film .screen p:empty { display: block; } }
.u-film:fullscreen { box-sizing: border-box; width: 100%; padding: 16px; background: var(--u-tint); overflow: auto; }
.u-film:fullscreen .screen { width: min(100%, calc((100vh - 140px) * 16 / 9)); margin: 0 auto; }
</style>
<section class="u-film" tabindex="0" aria-label="Film: The last crossing">
  <div class="screen"><p aria-live="off"></p></div>
  <div class="bar u-range"><input type="range" min="0" max="1000" value="0" aria-label="Position"><div class="peek" hidden><span></span></div></div>
  <footer><button type="button" class="u-btn main">Play</button><span></span><button type="button" class="u-btn" aria-pressed="true">Captions</button><button type="button" class="u-btn">Full screen</button></footer>
</section>
<script>
/*clock-js*/
// Stand-in for a film: a drawing that follows --t from 0 to 1. With a real <video>, use its currentTime, play() and pause() instead.
const picture = '<svg viewBox="0 0 640 360" aria-hidden="true"><path class="sky" d="M0 0h640v360H0z"/><g class="night" fill="#fff"><circle cx="60" cy="50" r="2"/><circle cx="150" cy="96" r="2.5"/><circle cx="262" cy="38" r="2"/><circle cx="350" cy="84" r="2"/><circle cx="430" cy="30" r="2.5"/><circle cx="498" cy="104" r="2"/></g><circle class="sun" r="34" fill="#f8b62b"/><path class="far" d="M0 220q90-60 190-26t170-14 280 30v80H0z"/><path class="night" fill="#fff3c4" d="m566 116-566-70v110z" opacity=".5"/><path fill="#fff" d="m552 128 6 116h28l6-116z"/><path fill="#f2542d" d="m553 150 1 24h34l1-24zm2 48 1 24h30l1-24zM548 104h48v24h-48z"/><path fill="#17191c" d="m544 104 28-22 28 22z"/><path fill="#fff3c4" d="M560 108h24v16h-24z"/><path fill="#17191c" d="M508 240h132v44H494z"/><path class="sea" d="M0 256h640v104H0z"/><g class="boat"><path fill="#fff" d="M34 224h92v30H34zM52 200h52v24H52z"/><path fill="#f2542d" d="M84 172h20v28H84z"/><path fill="#17191c" d="M8 250h150l-18 34H30z"/><path fill="#8ecbf5" d="M42 232h12v10H42zm20 0h12v10H62zm20 0h12v10H82zm20 0h12v10h-12z"/></g><path d="M0 310q40-10 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none"/></svg>';
const long = 122, chapters = [[0, 'Harbour'], [44, 'Open water'], [92, 'The light']], lines = [[2, 'We left at five, because we always leave at five.'], [16, 'There were six of us, and a piano.'], [34, 'Nobody asked about the piano.'], [52, 'Out here you stop looking at your phone.'], [70, 'Then Margit began to play.'], [96, 'They could hear us from the lighthouse.'], [110, 'They turned it on early.']];
const root = document.querySelector('.u-film'), screen = root.querySelector('.screen'), said = screen.querySelector('p'), bar = root.querySelector('.bar'), slider = bar.querySelector('input'), peek = bar.querySelector('.peek'), [play, words, full] = root.querySelectorAll('footer button');
let at = 17, playing = false, before;
screen.insertAdjacentHTML('afterbegin', picture); peek.insertAdjacentHTML('afterbegin', picture);
bar.insertAdjacentHTML('beforeend', chapters.slice(1).map(([s]) => `<i style="--c: ${s / long}"></i>`).join(''));
const chapter = s => chapters.findLast(([from]) => from <= s)[1];
const show = () => {
  screen.style.setProperty('--t', at / long); bar.style.setProperty('--at', at / long); slider.value = at / long * 1000; slider.setAttribute('aria-valuetext', `${clock(at)}, ${chapter(at)}`);
  said.textContent = words.ariaPressed === 'true' ? lines.findLast(([from]) => from <= at && at < from + 9)?.[1] ?? '' : '';
  root.querySelector('footer span').textContent = `${clock(at)} of ${clock(long)}`; play.textContent = playing ? 'Pause' : 'Play';
};
const run = now => { if (!playing) return; at = Math.min(long, at + (now - (before ?? now)) / 1000); before = now; if (at === long) playing = false; show(); requestAnimationFrame(run); };
const toggle = () => { playing = !playing; before = undefined; if (playing && at === long) at = 0; show(); requestAnimationFrame(run); };
const skip = by => { at = Math.max(0, Math.min(long, at + by)); show(); };
play.addEventListener('click', toggle); screen.addEventListener('click', toggle);
words.addEventListener('click', () => { words.ariaPressed = words.ariaPressed !== 'true'; show(); });
full.addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen?.());
slider.addEventListener('input', () => { at = slider.value / 1000 * long; show(); });
bar.addEventListener('pointermove', event => { const box = bar.getBoundingClientRect(), share = Math.max(0, Math.min(1, (event.clientX - box.x - 14) / (box.width - 28))); peek.hidden = event.pointerType === 'touch'; peek.style.setProperty('--x', Math.max(84, Math.min(box.width - 84, event.clientX - box.x))); peek.style.setProperty('--t', share); peek.querySelector('span').textContent = `${clock(share * long)}, ${chapter(share * long)}`; });
bar.addEventListener('pointerleave', () => { peek.hidden = true; });
root.addEventListener('keydown', event => {
  if (event.target.matches('button') && event.key === ' ' || event.metaKey || event.ctrlKey) return;
  const act = { ' ': toggle, ArrowLeft: () => skip(-5), ArrowRight: () => skip(5), c: () => words.click(), f: () => full.click() }[event.key];
  if (act) { event.preventDefault(); act(); }
});
show();
</script>
```

## Waveform
The shape of a sound, with notes pinned to moments.
> Build the view where a band leaves notes on a recording.
- You can see the quiet parts and the loud parts, and press anywhere to go there.
- Each note is pinned to a moment, with the face of whoever wrote it.
- The played part is a solid colour, the rest is lighter.
- The arrow keys move one second. The notes can be reached with Tab.
Avoid: a shape that has nothing to do with the sound, notes that pop open while you listen, a rainbow.
Done: you can find the wrong chord by its note.
Also: audio visualizer, audio visualiser, sound wave
Stage: half 400
```html
<style>
/*btn*/
.u-wave { width: min(34rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-wave .pins { position: relative; height: 46px; }
.u-wave .pins button { position: absolute; left: calc(var(--at) * 100%); top: 0; width: 34px; height: 34px; margin-left: -17px; padding: 0; background: none; border: 0; border-radius: var(--u-r-control); cursor: pointer; }
.u-wave .pins button::after { content: ""; position: absolute; left: 16px; top: 34px; width: 2px; height: 12px; background: currentColor; }
.u-wave .pins img { display: block; width: 100%; border-radius: var(--u-r-control); }
.u-wave .pins [aria-pressed="true"] { outline: 3px solid var(--u-ink); outline-offset: 0; }
.u-wave .shape { position: relative; height: 112px; cursor: pointer; touch-action: pan-y; }
.u-wave .shape svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.u-wave .shape path { stroke: #f2542d; stroke-width: 3.4; }
.u-wave .shape svg:first-child path { stroke: #8b919a; }
.u-wave .shape svg + svg { clip-path: inset(0 calc(100% - var(--at) * 100%) 0 0); }
.u-wave .shape::after { content: ""; position: absolute; left: calc(var(--at) * 100%); top: -4px; bottom: -4px; width: 2px; background: var(--u-ink); }
.u-wave footer { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 16px; margin-top: 18px; }
.u-wave footer .u-btn { min-width: 6rem; min-height: 52px; }
.u-wave footer p { margin: 0; }
.u-wave footer b { display: block; }
</style>
<section class="u-wave" aria-label="Practice, Thursday"><div class="pins"></div><div class="shape" tabindex="0" role="slider" aria-label="Position" aria-valuemin="0"></div><footer><button type="button" class="u-btn main">Play</button><p aria-live="polite"><b></b><span></span></p></footer></section>
<script>
/*song-js*/
/*face-js*/
/*clock-js*/
const notes = [[3.2, 'Bea', 'Can we come in softer here?', 3], [10.6, 'Tunde', 'That’s my chair, not the drum.', 14], [17.4, 'Mags', 'Wrong chord. It’s me. Sorry.', 10]];
const take = song(24), player = new Audio(take.url), root = document.querySelector('.u-wave'), shape = root.querySelector('.shape'), pins = root.querySelector('.pins'), play = root.querySelector('footer button');
pins.innerHTML = notes.map(([s, who, , n]) => `<button type="button" aria-label="Note from ${who} at ${clock(s)}" aria-pressed="false" style="--at: ${s / take.seconds}"><img alt="" src="${face(n)}"></button>`).join('');
const draw = () => { const wide = shape.clientWidth, count = Math.floor(wide / 6), bars = take.slices(count).map((n, i) => `M${i * 6 + 3} ${56 - Math.max(2, n * 54)}V${56 + Math.max(2, n * 54)}`).join(''); shape.innerHTML = `<svg viewBox="0 0 ${wide} 112" aria-hidden="true"><path d="${bars}"/></svg>`.repeat(2); };
const read = i => { const [s, who, text] = notes[i]; root.querySelector('footer b').textContent = `${who}, at ${clock(s)}`; root.querySelector('footer span').textContent = text; [...pins.children].forEach((pin, k) => { pin.ariaPressed = k === i; }); };
const show = () => { const at = player.currentTime; shape.style.setProperty('--at', at / take.seconds); shape.ariaValueMax = take.seconds; shape.ariaValueNow = Math.round(at); shape.setAttribute('aria-valuetext', clock(at)); play.textContent = player.paused ? 'Play' : 'Pause'; };
const follow = () => { show(); if (!player.paused) requestAnimationFrame(follow); };
const go = s => { player.currentTime = Math.max(0, Math.min(take.seconds, s)); };
play.addEventListener('click', () => player.paused ? player.play().catch(() => {}) : player.pause());
shape.addEventListener('click', event => { const box = shape.getBoundingClientRect(); go((event.clientX - box.x) / box.width * take.seconds); });
shape.addEventListener('keydown', event => { const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key]; if (by) { event.preventDefault(); go(player.currentTime + by); } });
pins.addEventListener('click', event => { const i = [...pins.children].indexOf(event.target.closest('button')); if (i >= 0) { read(i); go(notes[i][0]); } });
player.addEventListener('play', follow); for (const type of ['pause', 'seeked', 'ended']) player.addEventListener(type, show);
draw(); addEventListener('resize', draw); read(2); player.currentTime = notes[2][0]; show();
</script>
```

## Voice recorder
Press, talk, listen back, keep it or try again.
> Build the recorder for leaving a message at a museum desk.
- One button starts and stops. The time and your own voice show that it's working.
- When you stop you can hear it before anything is sent.
- "Try again" never needs an answer to "Are you sure?".
- If the microphone is off, it says how to turn it on, and lets you type instead.
Avoid: asking for the microphone before it's needed, a red dot as the only sign, sending as soon as you stop.
Done: nobody leaves an empty message.
Also: audio recorder, voice input, microphone, dictation
Stage: 440
```html
<style>
/*btn*/
.u-speak { width: min(19rem, 100%); font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); text-align: center; }
.u-speak .go { position: relative; display: grid; place-items: center; width: 132px; height: 132px; margin: 0 auto 18px; background: #f2542d; border: 1px solid #17191c; border-radius: 50%; box-shadow: inset 0 -9px #b0300c; cursor: pointer; }
.u-speak .go:active, .u-speak.live .go { box-shadow: inset 0 9px #b0300c; }
.u-speak .go svg { width: 54px; fill: #17191c; }
.u-speak .go rect { display: none; }
.u-speak.live .go path { display: none; } .u-speak.live .go rect { display: block; }
.u-speak b { display: block; font-size: 3rem; line-height: 1; font-weight: 850; letter-spacing: -.06em; }
.u-speak canvas { display: block; width: 100%; height: 56px; margin: 12px 0; }
.u-speak p { margin: 0 0 14px; }
.u-speak footer { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.u-speak footer[hidden] { display: none; }
</style>
<section class="u-speak"><button type="button" class="go" aria-label="Record"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4a8 8 0 0 0-8 8v11a8 8 0 0 0 16 0V12a8 8 0 0 0-8-8zM9 22h4a11 11 0 0 0 22 0h4a15 15 0 0 1-13 14.8V44h-4v-7.2A15 15 0 0 1 9 22z"/><rect x="12" y="12" width="24" height="24" rx="3"/></svg></button><b>0:00</b><canvas width="600" height="112" aria-hidden="true"></canvas><p role="status">Press and tell us what you saw. Up to a minute.</p><footer hidden><button type="button" class="u-btn">Listen</button><button type="button" class="u-btn">Try again</button><button type="button" class="u-btn main" style="grid-column: 1 / -1">Send it to the desk</button></footer></section>
<script>
/*clock-js*/
const root = document.querySelector('.u-speak'), go = root.querySelector('.go'), time = root.querySelector('b'), say = root.querySelector('[role=status]'), after = root.querySelector('footer'), [listen, again, send] = after.querySelectorAll('button'), pen = root.querySelector('canvas').getContext('2d'), wide = 600, most = 60;
let recorder, sound, levels = [], began;
const draw = () => { pen.clearRect(0, 0, wide, 112); pen.fillStyle = '#17191c'; const some = levels.length ? levels.slice(-75) : Array(75).fill(0); some.forEach((n, i) => { const tall = Math.max(4, n * 110); pen.fillRect(i * 8, 56 - tall / 2, 5, tall); }); };
const start = async () => {
  let mic; try { mic = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { say.innerHTML = 'We can’t hear you. Allow the microphone next to the address bar, or <a href="/write" style="color: inherit">write it down instead</a>.'; return; }
  const parts = [], context = new AudioContext(), ear = context.createAnalyser(), data = new Uint8Array(ear.fftSize = 512); context.createMediaStreamSource(mic).connect(ear);
  recorder = new MediaRecorder(mic); levels = []; began = Date.now(); root.classList.add('live'); go.ariaLabel = 'Stop'; after.hidden = true; say.textContent = 'We’re listening. Press again to stop.';
  recorder.addEventListener('dataavailable', event => parts.push(event.data));
  recorder.addEventListener('stop', () => { for (const track of mic.getTracks()) track.stop(); context.close(); sound = new Audio(URL.createObjectURL(new Blob(parts, { type: recorder.mimeType }))); sound.addEventListener('ended', () => { listen.textContent = 'Listen'; }); root.classList.remove('live'); go.ariaLabel = 'Record again'; after.hidden = false; say.textContent = Math.max(...levels) < .05 ? 'That was very quiet. Listen before you send it.' : 'Listen to it, or send it as it is.'; });
  recorder.start();
  const step = () => { if (recorder.state !== 'recording') return; ear.getByteTimeDomainData(data); levels.push(Math.min(1, Math.max(...data.map(n => Math.abs(n - 128))) / 90)); const s = (Date.now() - began) / 1000; time.textContent = clock(s); draw(); if (s >= most) recorder.stop(); else setTimeout(step, 60); };
  step();
};
go.addEventListener('click', () => recorder?.state === 'recording' ? recorder.stop() : start());
listen.addEventListener('click', () => { if (sound.paused) { sound.play().catch(() => {}); listen.textContent = 'Stop'; } else { sound.pause(); sound.currentTime = 0; listen.textContent = 'Listen'; } });
again.addEventListener('click', () => { sound?.pause(); after.hidden = true; levels = []; time.textContent = '0:00'; say.textContent = 'Press and tell us what you saw. Up to a minute.'; draw(); go.focus(); });
send.addEventListener('click', () => { after.hidden = true; say.textContent = 'Thank you. Someone will play it this afternoon.'; });
draw();
</script>
```

## Camera capture
Takes the picture you need, not just any picture.
> Build the step where people photograph their gas meter.
- It shows an example first, with the part that matters framed.
- The camera only starts when you press the button.
- After taking it you can compare and take it again.
- Choosing a photo you already have is always possible.
Avoid: a black square with no explanation, a mirrored picture from the back camera, sending it straight away.
Done: all five numbers can be read.
Also: webcam, take a photo, qr scanner
Stage: half 460
```html
<style>
/*btn*/
.u-camera { width: min(28rem, 100%); font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-camera .view { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #17191c; border-radius: var(--u-r-panel); }
.u-camera .view > * { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.u-camera .view > [hidden] { display: none; }
.u-camera .view i { inset: 31% 15% 40%; width: auto; height: auto; box-sizing: border-box; border: 5px solid #f8b62b; border-radius: var(--u-r-control); }
.u-camera p { margin: 12px 0; }
.u-camera div + p + div { display: flex; flex-wrap: wrap; gap: 8px; }
.u-camera input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.u-camera label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
</style>
<section class="u-camera"><div class="view"><svg viewBox="0 0 400 300" role="img" aria-label="An example: a meter with its five numbers inside the frame"><path fill="#cfd4da" d="M0 0h400v300H0z"/><path fill="#aab1ba" d="M0 236h400v64H0z"/><rect x="36" y="26" width="328" height="230" rx="20" fill="#fff"/><path fill="#8b919a" d="M96 256h40v44H96zm168 0h40v44h-40z"/><text x="200" y="70" text-anchor="middle" font-family="var(--u-font)" font-weight="700" font-size="20" fill="#17191c">Gas, cubic metres</text><rect x="74" y="104" width="252" height="64" rx="6" fill="#17191c"/><g font-family="var(--u-font)" font-weight="800" font-size="46" fill="#fff" text-anchor="middle"><text x="104" y="153">0</text><text x="152" y="153">4</text><text x="200" y="153">7</text><text x="248" y="153">1</text><text x="296" y="153">9</text></g><circle cx="200" cy="212" r="24" fill="none" stroke="#17191c" stroke-width="4"/><path d="m200 212 12-14" stroke="#f2542d" stroke-width="5" stroke-linecap="round"/></svg><video playsinline muted hidden></video><img alt="Your photo" hidden><i></i></div><p role="status">Like this one: all five numbers inside the yellow frame.</p><div><button type="button" class="u-btn main">Turn on the camera</button><label class="u-btn"><input type="file" accept="image/*">Choose a photo</label></div></section>
<script>
const root = document.querySelector('.u-camera'), [example, video, photo] = root.querySelector('.view').children, say = root.querySelector('p'), button = root.querySelector('button');
let camera;
const only = which => { for (const one of [example, video, photo]) one.toggleAttribute('hidden', one !== which); };
const stop = () => { for (const track of camera?.getTracks() ?? []) track.stop(); camera = null; };
const keep = address => { photo.src = address; only(photo); stop(); button.textContent = 'Take it again'; say.textContent = 'Can you read all five numbers? If so, you’re done.'; };
button.addEventListener('click', async () => {
  if (camera) { const paper = Object.assign(document.createElement('canvas'), { width: video.videoWidth, height: video.videoHeight }); paper.getContext('2d').drawImage(video, 0, 0); keep(paper.toDataURL('image/jpeg', .9)); return; }
  try { camera = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); } catch { say.textContent = 'The camera is turned off for this page. Allow it next to the address bar, or choose a photo.'; return; }
  video.srcObject = camera; await video.play(); only(video); button.textContent = 'Take the photo'; say.textContent = 'Move closer until the numbers fill the frame.';
});
root.querySelector('input').addEventListener('change', ({ target }) => { if (target.files[0]) keep(URL.createObjectURL(target.files[0])); });
addEventListener('pagehide', stop);
</script>
```

## Drawing canvas
A sheet of paper and a pen.
> Build the drawing sheet a vet gives to children in the waiting room.
- It draws with a finger, a mouse or a pen, and a pen that feels pressure draws thicker.
- Four colours, two widths, and undo for every line.
- "New sheet" can be undone too.
- The drawing can be saved as a picture.
Avoid: twenty tools, a colour wheel, losing the drawing when the window changes size.
Done: a five-year-old gives you a cat.
Also: whiteboard, sketch pad, paint
Stage: half 520
```html
<style>
/*btn*/
.u-draw { width: min(33.5rem, 100%); font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-draw canvas { display: block; box-sizing: border-box; width: 100%; aspect-ratio: 3 / 2; background: #fff; border: 1px solid; border-radius: var(--u-r-panel); touch-action: none; cursor: crosshair; }
.u-draw footer { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; }
.u-draw fieldset { display: flex; gap: 6px; margin: 0 10px 0 0; padding: 0; border: 0; }
.u-draw label { position: relative; display: grid; place-items: center; box-sizing: border-box; width: 42px; height: 42px; background: var(--c, var(--u-ground)); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); box-shadow: inset 0 -4px rgb(0 0 0 / .2); }
.u-draw label:has(:checked) { outline: 3px solid var(--u-ink); outline-offset: 1px; box-shadow: none; }
.u-draw label:has(:focus-visible) { outline-offset: 3px; }
.u-draw label i { width: var(--w); height: var(--w); background: var(--u-ink); border-radius: 50%; }
.u-draw input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-draw div { display: flex; gap: 6px; }
.u-draw .u-btn { --pad: 13px; }
</style>
<section class="u-draw"><canvas width="1200" height="800" aria-label="Drawing sheet"></canvas><footer><fieldset aria-label="Colour"></fieldset><fieldset aria-label="Width"><label><input type="radio" name="wide" value="7" aria-label="Thin" checked><i style="--w: 7px"></i></label><label><input type="radio" name="wide" value="26" aria-label="Thick"><i style="--w: 20px"></i></label></fieldset><div><button type="button" class="u-btn">Undo</button><button type="button" class="u-btn">New sheet</button><button type="button" class="u-btn">Save</button></div></footer></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-draw'), sheet = root.querySelector('canvas'), pen = sheet.getContext('2d'), [undo, fresh, save] = root.querySelectorAll('button'), [colours, widths] = root.querySelectorAll('fieldset');
colours.innerHTML = [['Black', '#17191c'], ['Orange', '#f2542d'], ['Blue', '#2745bd'], ['Yellow', '#f8b62b']].map(([name, c], i) => `<label style="--c: ${c}"><input type="radio" name="ink" value="${c}" aria-label="${name}" ${i ? '' : 'checked'}></label>`).join('');
// Each line is { c, w, dots: [[x, y, press]] }. null means a new sheet.
let lines = [
  { c: '#f8b62b', w: 26, dots: [[450, 300], [500, 350], [640, 345], [715, 300], [440, 400], [470, 372], [715, 372], [440, 432], [450, 425], [730, 415], [430, 475], [440, 468], [735, 462], [430, 520], [440, 512], [735, 508], [455, 560], [470, 550], [705, 548], [560, 590], [640, 586]] }, { c: '#17191c', w: 9, dots: [[430, 380], [420, 250], [500, 320], [640, 320], [730, 250], [735, 380], [750, 480], [700, 580], [580, 610], [450, 580], [405, 480], [430, 380]] },
  { c: '#17191c', w: 13, dots: [[505, 420], [506, 424]] }, { c: '#17191c', w: 13, dots: [[655, 420], [656, 424]] }, { c: '#f2542d', w: 14, dots: [[565, 480], [600, 480], [582, 498], [566, 481]] }, { c: '#17191c', w: 7, dots: [[582, 500], [580, 530], [545, 545]] }, { c: '#17191c', w: 7, dots: [[582, 530], [615, 545]] },
  ...[[330, 460, 480, 485], [330, 520, 482, 505], [840, 455, 690, 485], [842, 525, 692, 505]].map(([a, b, c, d]) => ({ c: '#17191c', w: 6, dots: [[a, b], [(a + c) / 2, (b + d) / 2 - 6], [c, d]] })), { c: '#2745bd', w: 7, dots: [[880, 180], [960, 150], [1040, 180], [1000, 230], [900, 230], [880, 180]] }, { c: '#2745bd', w: 7, dots: [[880, 190], [840, 160], [842, 220], [880, 200]] },
];
const stroke = ({ c, w, dots }) => { pen.strokeStyle = c; pen.lineCap = pen.lineJoin = 'round'; for (let i = 1; i < dots.length; i++) { const [a, b, p = .5] = dots[i], [x, y] = dots[i - 1], [m, n] = dots[i - 2] ?? dots[i - 1]; pen.lineWidth = w * (.5 + p); pen.beginPath(); pen.moveTo((m + x) / 2, (n + y) / 2); pen.quadraticCurveTo(x, y, (x + a) / 2, (y + b) / 2); if (i === dots.length - 1) pen.lineTo(a, b); pen.stroke(); } };
const draw = () => { pen.clearRect(0, 0, 1200, 800); for (const line of lines.slice(lines.lastIndexOf(null) + 1)) stroke(line); undo.disabled = !lines.length; };
const dot = event => { const box = sheet.getBoundingClientRect(); return [(event.clientX - box.x) / box.width * 1200, (event.clientY - box.y) / box.height * 800, event.pressure || .5]; };
let line;
drag(sheet, event => { const all = event.getCoalescedEvents?.() ?? []; for (const one of all.length ? all : [event]) line.dots.push(dot(one)); draw(); }, event => { const [x, y, p] = dot(event); line = { c: colours.querySelector(':checked').value, w: +widths.querySelector(':checked').value, dots: [[x, y, p], [x + 1, y, p]] }; lines.push(line); draw(); });
undo.addEventListener('click', () => { lines.pop(); draw(); }); fresh.addEventListener('click', () => { lines.push(null); draw(); });
save.addEventListener('click', () => Object.assign(document.createElement('a'), { href: sheet.toDataURL(), download: 'drawing.png' }).click());
draw();
</script>
```

## PDF viewer
A document you can read without opening another program.
> Build the viewer for the manual of a boiler.
- The page number follows as you scroll, and you can type one to go there.
- Bigger and smaller keep the same spot in view. On a phone the text fits the screen instead of the page.
- Small pages at the side show where you are.
- There's a plain download, for people who prefer their own program.
Avoid: showing one page at a time, a toolbar with twenty icons, text that can't be selected.
Done: you find "it won't light" on page 3 in ten seconds.
Also: document viewer, pdf reader
Stage: wide 560
```html
<style>
/*btn*/
/*field*/
.u-pdf { display: grid; grid-template: "bar bar" auto "small pages" 26rem / 8.5rem 1fr; box-sizing: border-box; width: min(56rem, 100%); overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-panel); border: 1px solid; border-radius: var(--u-r-panel); }
.u-pdf header { grid-area: bar; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 8px 10px; background: var(--u-ground); border-bottom: 1px solid; }
.u-pdf header label { display: flex; align-items: center; gap: 8px; margin-right: auto; font-weight: 600; }
.u-pdf header .u-input { width: 3.25rem; text-align: center; padding-inline: 4px; }
.u-pdf header .u-btn { --pad: 12px; }
.u-pdf nav { grid-area: small; display: grid; align-content: start; justify-items: center; gap: 12px; padding: 14px 0; overflow: auto; border-right: 1px solid; }
.u-pdf nav button { position: relative; width: 76px; height: 104px; padding: 58px 0 0; font: 700 1rem/1 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-edge); cursor: pointer; }
.u-pdf nav button::before { content: ""; position: absolute; inset: 14px 12px auto; height: 8px; background: currentColor; box-shadow: 0 18px 0 -2.5px var(--u-edge), 0 26px 0 -2.5px var(--u-edge), 0 34px 0 -2.5px var(--u-edge); }
.u-pdf nav [aria-current] { border: 0; outline: 4px solid var(--u-ink); }
.u-pdf main { grid-area: pages; padding: 18px; overflow: auto; outline-offset: -4px; }
.u-pdf article { color: #17191c; box-sizing: border-box; width: 34em; min-height: 46em; margin: 0 auto 18px; padding: 3em; font-size: calc(var(--z, 1) * 14px); line-height: 1.5; background: #fff; border: 1px solid var(--u-edge); }
.u-pdf h3 { margin: 0 0 .5em; font-size: 2.6em; line-height: .95; font-weight: 850; letter-spacing: -.055em; }
.u-pdf article p { margin: 0 0 1em; font-size: 1.15em; }
.u-pdf article svg { display: block; width: 100%; margin: 1.5em 0; }
@media (max-width: 640px) { .u-pdf { grid-template: "bar" auto "pages" 24rem / 100%; } .u-pdf nav { display: none; } .u-pdf main { padding: 8px; } .u-pdf article { width: auto; min-height: 0; padding: 1.8em 1.4em; } .u-pdf header .get { display: none; } }
</style>
<section class="u-pdf" aria-label="Boiler manual"><header><label>Page <input class="u-input" inputmode="numeric" value="1"><span></span></label><button type="button" class="u-btn" aria-label="Smaller"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><button type="button" class="u-btn" aria-label="Bigger"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button><a class="u-btn get" href="/boiler.pdf" download>Download, 2 MB</a></header><nav aria-label="Pages"></nav>
  <main tabindex="0" aria-label="The document">
    <article><h3>Your boiler, and how to get on with it</h3><p>Keep this near the boiler. Somebody will need it on a cold night.</p><svg viewBox="0 0 300 240" role="img" aria-label="A boiler with two dials"><rect x="60" y="6" width="180" height="200" rx="12" fill="#f2542d"/><path d="M96 206v34M130 206v34M170 206v34M204 206v34" stroke="#17191c" stroke-width="9"/><circle cx="116" cy="150" r="22" fill="#fff"/><circle cx="184" cy="150" r="22" fill="#fff"/><path d="m116 150 10-13M184 150v-16" stroke="#17191c" stroke-width="5" stroke-linecap="round"/><rect x="96" y="40" width="108" height="60" rx="6" fill="#17191c"/><path fill="#f8b62b" d="M150 92c-20-12 2-20 0-42 16 12 26 32 0 42z"/></svg></article>
    <article><h3>Every day</h3><p>The left dial is for the water. The right one is for the rooms. Turn the right one down before you open a window.</p><p>Once a month, look at the pressure. It should be between 1 and 2 bar when everything is cold.</p></article>
    <article><h3>It won’t light</h3><p>Look at the window on the front. If the flame has gone out, turn the left dial to zero and wait three minutes.</p><p>Turn it back and hold it in for ten seconds. If it goes out twice more, stop and ring us.</p></article>
    <article><h3>Who to ring</h3><p>01632 960733, until ten at night. Have the number from the bottom of the boiler ready. It starts with a K.</p></article>
  </main></section>
<script>
const root = document.querySelector('.u-pdf'), view = root.querySelector('main'), pages = [...view.children], field = root.querySelector('input'), nav = root.querySelector('nav'), [smaller, bigger] = root.querySelectorAll('header button');
let zoom = 1, now;
nav.innerHTML = pages.map((_, i) => `<button type="button" aria-label="Page ${i + 1}">${i + 1}</button>`).join('');
root.querySelector('label span').textContent = `of ${pages.length}`;
const show = () => { const line = view.getBoundingClientRect().top + view.clientHeight / 2, i = Math.max(0, pages.findLastIndex(page => page.getBoundingClientRect().top < line)); if (i === now) return; now = i; field.value = i + 1; [...nav.children].forEach((small, k) => { small.ariaCurrent = k === i ? 'page' : null; }); };
const go = i => { view.scrollTop += pages[i].getBoundingClientRect().top - view.getBoundingClientRect().top - 10; };
const size = to => { const spot = (view.scrollTop + view.clientHeight / 2) / view.scrollHeight; zoom = Math.max(.5, Math.min(2.4, to)); view.style.setProperty('--z', zoom); view.scrollTop = spot * view.scrollHeight - view.clientHeight / 2; };
view.addEventListener('scroll', show, { passive: true });
nav.addEventListener('click', event => { const i = [...nav.children].indexOf(event.target); if (i >= 0) go(i); });
field.addEventListener('change', () => { const i = Math.max(1, Math.min(pages.length, parseInt(field.value) || now + 1)) - 1; field.value = i + 1; go(i); });
smaller.addEventListener('click', () => size(zoom / 1.2)); bigger.addEventListener('click', () => size(zoom * 1.2));
show();
</script>
```

## Video call
Everyone the same size, and the one speaking marked.
> Build the call window for a village council of four.
- Whoever is speaking gets a thick frame. The pictures don't jump about.
- Names are always on, and so is "muted".
- If you talk while muted, it tells you.
- Leaving asks nothing and lets you come straight back.
Avoid: a big picture that swaps with every cough, controls that hide, three dots with everything useful inside.
Done: nobody says "you're on mute".
Also: meeting, conference, participants
Stage: wide 560
```html
<style>
/*btn*/
.u-call { width: min(60rem, 100%); overflow: hidden; font: 1rem/1.3 var(--u-font); color: #fff; background: #17191c; border-radius: var(--u-r-panel); }
.u-call ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(max(8rem, 22%), 1fr)); gap: 8px; margin: 0; padding: 8px 8px 0; list-style: none; }
.u-call li { position: relative; aspect-ratio: 4 / 5; overflow: hidden; border-radius: var(--u-r-control); }
.u-call li img { width: 100%; height: 100%; object-fit: cover; }
.u-call li.on::after { content: ""; position: absolute; inset: 0; border: 7px solid #f8b62b; border-radius: inherit; box-shadow: inset 0 0 0 2px #17191c; }
.u-call li b { position: absolute; left: 14px; bottom: 14px; z-index: 1; padding: 4px 9px 5px; font-weight: 600; background: #17191c; border-radius: 4px; }
.u-call li.off { display: grid; place-items: center; background: #3a3e45; }
.u-call li.off img { display: none; }
.u-call footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px; }
.u-call footer p { flex: 1 1 12rem; margin: 0 0 0 6px; }
.u-call .u-btn { outline-color: #fff; }
.u-call .u-btn[aria-pressed="true"] { color: #17191c; background: #f8b62b; border-color: #f8b62b; box-shadow: inset 0 3px #c98a0c; }
.u-call .leave { color: #fff; background: #a8231b; border-color: #a8231b; box-shadow: inset 0 -3px #6d130d; }
@media (max-width: 520px) { .u-call li { aspect-ratio: 1; } .u-call li b { left: 8px; bottom: 8px; padding: 2px 7px 3px; } .u-call li.on::after { border-width: 5px; } .u-call footer p { order: -1; flex-basis: 100%; } .u-call footer .u-btn { --pad: 11px; } .u-call .leave { margin-left: auto; } }
</style>
<section class="u-call" aria-label="Council call"><ul></ul><footer><button type="button" class="u-btn" aria-pressed="true">Muted</button><button type="button" class="u-btn" aria-pressed="false">Camera on</button><p role="status"></p><button type="button" class="u-btn leave">Leave</button></footer></section>
<script>
/*face-js*/
const people = [['Mrs Adeyemi', 2], ['Tom Pike', 20], ['Lotte', 11], ['You', 8]], root = document.querySelector('.u-call'), list = root.querySelector('ul'), [mute, camera, leave] = root.querySelectorAll('button'), say = root.querySelector('[role=status]');
list.innerHTML = people.map(([name, n]) => `<li><img alt="" src="${face(n)}"><b>${name}</b></li>`).join('');
const tiles = [...list.children];
const turns = [0, 0, 1, 0, 2, 3, 1]; let at = 0, inCall = true;
const show = () => {
  const who = turns[at % turns.length], muted = mute.ariaPressed === 'true'; tiles.forEach((tile, i) => tile.classList.toggle('on', inCall && i === who && !(i === 3 && muted)));
  tiles[3].querySelector('b').textContent = muted ? 'You, muted' : 'You'; mute.textContent = muted ? 'Muted' : 'Mute'; camera.textContent = camera.ariaPressed === 'true' ? 'Camera off' : 'Camera on'; tiles[3].classList.toggle('off', camera.ariaPressed === 'true');
  say.textContent = !inCall ? 'You’ve left. The others are still talking.' : who === 3 && muted ? 'You’re talking, but you’re muted.' : 'Item 4, the bench';
};
for (const button of [mute, camera]) button.addEventListener('click', () => { button.ariaPressed = button.ariaPressed !== 'true'; show(); });
leave.addEventListener('click', () => { inCall = !inCall; leave.textContent = inCall ? 'Leave' : 'Go back in'; list.style.opacity = inCall ? '' : '.35'; show(); });
setInterval(() => { at++; show(); }, 3500); show();
</script>
```

## Stories
A few pictures, one after another, at your pace.
> Build the week at a lighthouse as five full pictures with a line of text.
- Bars at the top show how many there are and how long this one stays.
- Press the right side for the next one and the left side to go back. Holding it stops the clock.
- The arrow keys and Space do the same.
- It ends with something to do, not with someone else's story.
Avoid: text baked into the picture, five seconds for forty words, sound that starts by itself.
Done: you can read every line, even slowly.
Also: story viewer, status updates
Stage: 560
```html
<style>
.u-stories { position: relative; width: min(17.5rem, 100%); aspect-ratio: 9 / 16; overflow: hidden; font: 700 1.5rem/1.1 var(--u-font); letter-spacing: -.035em; color: #fff; background: #17191c; border-radius: 16px; user-select: none; touch-action: manipulation; }
.u-stories img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 88%; }
.u-stories ol { position: absolute; inset: 10px 10px auto; z-index: 1; display: flex; gap: 4px; margin: 0; padding: 0; list-style: none; }
.u-stories li { flex: 1; height: 6px; overflow: hidden; background: #fff; border: 1px solid #17191c; border-radius: 3px; }
.u-stories li::before { content: ""; display: block; height: 100%; background: #17191c; transform: scaleX(var(--n, 0)); transform-origin: 0; }
.u-stories p { position: absolute; inset: auto 0 0; margin: 0; padding: 18px 20px 24px; background: #17191c; }
.u-stories p span { display: block; margin-bottom: 4px; font-size: 1rem; letter-spacing: 0; font-weight: 600; }
.u-stories button { position: absolute; top: 0; bottom: 0; z-index: 2; width: 34%; background: none; border: 0; outline-offset: -6px; outline-color: #fff; cursor: pointer; }
.u-stories button + button { right: 0; width: 66%; }
</style>
<section class="u-stories" aria-label="A week at the lighthouse"><img alt=""><ol aria-hidden="true"></ol><p aria-live="polite"><span></span><b></b></p><button type="button" aria-label="Back"></button><button type="button" aria-label="Next"></button></section>
<script>
/*art-js*/
const days = [['Monday', 'The supply boat came on time, which never happens.', 18], ['Tuesday', 'Fog. I played cards against myself and lost.', 23], ['Thursday', 'Cleaned all 1,008 pieces of glass.', 10], ['Friday', 'Walked to the far end. The seals looked away.', 26], ['Sunday', 'Come and stay. There’s a spare bed in May.', 12]], each = 6000;
const root = document.querySelector('.u-stories'), bars = root.querySelector('ol'), [back, next] = root.querySelectorAll('button'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
bars.innerHTML = '<li></li>'.repeat(days.length);
let at = 0, gone = 0, held = still, before;
const show = () => { const [day, text, n] = days[at]; root.querySelector('img').src = art(n, 1200, 900); root.querySelector('span').textContent = day; root.querySelector('b').textContent = text; };
const bar = () => [...bars.children].forEach((one, i) => one.style.setProperty('--n', i < at ? 1 : i === at ? still ? 1 : gone / each : 0));
const go = by => { const to = at + by; if (to >= days.length) { gone = each; held = true; } else { at = Math.max(0, to); gone = 0; held = still; } show(); bar(); };
const run = now => { if (!held && !document.hidden) { gone += Math.min(100, now - (before ?? now)); if (gone >= each) go(1); bar(); } before = now; requestAnimationFrame(run); };
back.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
root.addEventListener('pointerdown', () => { held = true; }); for (const type of ['pointerup', 'pointercancel', 'pointerleave']) root.addEventListener(type, () => { held = still || gone >= each; });
root.addEventListener('keydown', event => { const act = { ArrowRight: () => go(1), ArrowLeft: () => go(-1), ' ': () => { held = !held; } }[event.key]; if (act) { event.preventDefault(); act(); } });
show(); bar(); if (!still) requestAnimationFrame(run);
</script>
```

## Level meter
How loud it is, before it's too loud.
> Build the meter for checking microphones in a community radio studio.
- Two microphones side by side, each with its name.
- The scale is in words: quiet, right, too loud.
- The loudest moment stays marked for two seconds.
- The top part has a different pattern as well as a different colour.
Avoid: a needle that shakes, green fading into red, numbers nobody has explained.
Done: a guest who's never been on the radio can set their own level.
Also: vu meter, sound level
Stage: 420
```html
<style>
/*btn*/
.u-loud { width: min(18rem, 100%); font: 1rem/1.2 var(--u-font); color: var(--u-ink); }
.u-loud > div { display: grid; grid-template-columns: 5.25rem 1fr 1fr; gap: 0 12px; height: 262px; margin-bottom: 18px; }
.u-loud ol { position: relative; margin: 0; padding: 0; list-style: none; font-weight: 600; }
.u-loud li { position: absolute; left: 0; bottom: calc(var(--y) * 100%); translate: 0 50%; }
.u-loud svg { display: block; width: 100%; height: 100%; }
.u-loud svg rect { fill: #fff; stroke: #17191c; }
.u-loud svg .on { fill: #17191c; } .u-loud svg .hot.on { fill: #f2542d; }
.u-loud footer { display: grid; grid-template-columns: 5.25rem 1fr 1fr; gap: 0 12px; margin: -12px 0 18px; font-weight: 600; text-align: center; }
.u-loud .u-btn { width: 100%; }
</style>
<section class="u-loud"><div><ol><li style="--y: .12">Quiet</li><li style="--y: .55">Right</li><li style="--y: .91">Too loud</li></ol><svg viewBox="0 0 80 262" preserveAspectRatio="none" role="meter" aria-label="Host" aria-valuemin="0" aria-valuemax="100"></svg><svg viewBox="0 0 80 262" preserveAspectRatio="none" role="meter" aria-label="Guest" aria-valuemin="0" aria-valuemax="100"></svg></div><footer><span></span><span>Host</span><span>Guest</span></footer><button type="button" class="u-btn main">Play the test</button></section>
<script>
/*song-js*/
const root = document.querySelector('.u-loud'), meters = root.querySelectorAll('svg'), button = root.querySelector('button'), steps = 20, hot = 16, take = song(24), player = new Audio(take.url), loud = take.slices(24 * 20);
for (const meter of meters) meter.innerHTML = Array.from({ length: steps }, (_, i) => `<rect class="${i >= hot ? 'hot' : ''}" x="${i >= hot ? 1 : 8}" y="${252 - i * 13}" width="${i >= hot ? 78 : 64}" height="9" rx="2"/>`).join('');
const peaks = [[0, 0], [0, 0]];
const show = (levels, now = 0) => levels.forEach((level, m) => {
  if (level >= peaks[m][0] || now - peaks[m][1] > 2000) peaks[m] = [level, now];
  const top = Math.ceil(peaks[m][0] * steps) - 1; meters[m].ariaValueNow = Math.round(level * 100); [...meters[m].children].forEach((bar, i) => bar.classList.toggle('on', i < level * steps || i === top));
});
const run = now => { const i = Math.floor(player.currentTime * 20); show([loud[i] ?? 0, (loud[(i + 90) % loud.length] ?? 0) * .74], now); if (!player.paused) requestAnimationFrame(run); };
button.addEventListener('click', () => player.paused ? player.play().catch(() => {}) : player.pause());
for (const type of ['play', 'pause']) player.addEventListener(type, () => { button.textContent = player.paused ? 'Play the test' : 'Stop'; if (!player.paused) requestAnimationFrame(run); });
show([.88, .52]);
</script>
```

## Mixer fader
Four sounds, and how much of each.
> Build a small mixer for a band's practice recording.
- Each sound has a fader, a name and a way to switch it off.
- "Only this" plays one alone, and pressing it again brings the rest back.
- Moving a fader is heard at once, without a click or a jump.
- They are real sliders, so the arrow keys work.
Avoid: knobs where a fader would do, a fake metal look, decibels with two decimals.
Done: you can turn the drummer down.
Also: volume slider, vertical slider, equaliser, equalizer
Stage: half 460
```html
<style>
/*btn*/
.u-mix { width: min(28rem, 100%); font: 1rem/1.2 var(--u-font); color: var(--u-ink); }
.u-mix > div { display: grid; grid-template-columns: repeat(4, 1fr); margin-bottom: 12px; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); overflow: hidden; }
.u-mix fieldset { display: grid; justify-items: center; gap: 6px; min-width: 0; margin: 0; padding: 14px 6px 12px; border: 0; }
.u-mix fieldset + fieldset { border-left: 1px solid; }
.u-mix b { font-size: 1.125rem; letter-spacing: -.02em; }
.u-mix input { appearance: none; writing-mode: vertical-lr; direction: rtl; width: 48px; height: 176px; margin: 4px 0; background: none; cursor: pointer; }
.u-mix input::-webkit-slider-runnable-track { width: 8px; margin: 0 auto; background: var(--u-ink); border-radius: 4px; }
.u-mix input::-moz-range-track { width: 8px; background: var(--u-ink); border-radius: 4px; }
.u-mix input::-webkit-slider-thumb { appearance: none; width: 44px; height: 30px; margin-left: -18px; background: var(--k); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); box-shadow: inset 0 -5px rgb(0 0 0 / .2), inset 0 12px var(--k), inset 0 15px var(--u-ink); }
.u-mix input::-moz-range-thumb { box-sizing: border-box; width: 44px; height: 30px; background: var(--k); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); box-shadow: inset 0 -5px rgb(0 0 0 / .2), inset 0 12px var(--k), inset 0 15px var(--u-ink); }
.u-mix fieldset .u-btn { --pad: 4px; width: calc(100% - 4px); min-height: 38px; }
.u-mix [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-ink); box-shadow: none; }
.u-mix > .u-btn { width: 100%; }
</style>
<section class="u-mix" aria-label="Mixer"><div></div><button type="button" class="u-btn main">Play</button></section>
<script>
const parts = { Drums: [72, '#f2542d'], Bass: [64, '#8ecbf5'], Organ: [46, '#f8b62b'], Room: [18, '#f78fb3'] }, root = document.querySelector('.u-mix'), names = Object.keys(parts), play = root.querySelector('.main');
root.querySelector('div').innerHTML = names.map(name => `<fieldset style="--k: ${parts[name][1]}"><b>${name}</b><input type="range" min="0" max="100" value="${parts[name][0]}" aria-label="${name}"><button type="button" class="u-btn" aria-pressed="false" data-act="off" aria-label="${name} off">Off</button><button type="button" class="u-btn" aria-pressed="false" data-act="only" aria-label="Only ${name}">Only</button></fieldset>`).join('');
const strips = [...root.querySelectorAll('fieldset')], pressed = act => strips.map(strip => strip.querySelector(`[data-act=${act}]`).ariaPressed === 'true');
// Four two-second loops worked out in code. With real recordings, load each file into a buffer instead.
const loops = rate => { const n = rate * 2, make = fill => { const data = new Float32Array(n); fill(data); return data; }, hit = (data, at, long, wave) => { for (let k = 0, from = at * n | 0; k < long * rate; k++) data[(from + k) % n] += wave(k / rate) * Math.exp(-k / rate * 5 / long); }; return [
  make(d => { for (const at of [0, .5, .625]) hit(d, at, .3, t => .9 * Math.sin(300 * Math.exp(-t * 18) * t)); for (const at of [.25, .75]) hit(d, at, .2, () => .5 * (Math.random() - .5)); for (let i = 0; i < 8; i++) hit(d, i / 8, .06, () => .24 * (Math.random() - .5)); }),
  make(d => [[0, 55], [.375, 55], [.5, 73.4], [.75, 65.4]].forEach(([at, hz]) => hit(d, at, .7, t => .5 * Math.sin(6.283 * hz * t) + .2 * Math.sin(12.566 * hz * t)))),
  make(d => { for (let k = 0; k < n; k++) { const t = k / rate, chord = t < 1 ? [220, 261.6, 329.6] : [196, 246.9, 293.7]; d[k] = chord.reduce((sum, hz) => sum + Math.sin(6.283 * hz * t) + .5 * Math.sin(12.566 * hz * t), 0) * .1; } }),
  make(d => { let low = 0; for (let k = 0; k < n; k++) { low += (Math.random() - .5 - low) * .06; d[k] = low * 1.6; } }),
]; };
let sound, volumes;
const set = () => { const off = pressed('off'), only = pressed('only'); strips.forEach((strip, i) => { const n = strip.querySelector('input').value / 100, silent = off[i] || only.includes(true) && !only[i]; strip.style.opacity = silent ? .45 : ''; volumes?.[i].gain.setTargetAtTime(silent ? 0 : n * n, sound.currentTime, .02); }); };
play.addEventListener('click', () => {
  if (!sound) { sound = new AudioContext(); volumes = loops(sound.sampleRate).map(data => { const buffer = sound.createBuffer(1, data.length, sound.sampleRate); buffer.copyToChannel(data, 0); const source = new AudioBufferSourceNode(sound, { buffer, loop: true }), volume = new GainNode(sound); source.connect(volume).connect(sound.destination); source.start(); return volume; }); set(); play.textContent = 'Stop'; return; }
  if (sound.state === 'running') { sound.suspend(); play.textContent = 'Play'; } else { sound.resume(); play.textContent = 'Stop'; }
});
root.addEventListener('input', set);
root.addEventListener('click', ({ target }) => { const { act } = target.dataset; if (!act) return; const on = target.ariaPressed !== 'true'; if (act === 'only') for (const strip of strips) strip.querySelector('[data-act=only]').ariaPressed = 'false'; target.ariaPressed = on; set(); });
</script>
```

## Piano keyboard
An octave and a bit that you can play.
> Build a small piano for a music teacher's page.
- It plays with a finger, with several, with the mouse and with the computer's own keys.
- Sliding across the keys plays each one.
- The letters on the keys say which computer key plays it.
- A button plays the tune of the week and shows which keys to press.
Avoid: sound before the first press, keys too thin for a finger, a glossy grand piano.
Done: someone plays a tune within a minute.
Also: midi keyboard, synth keys
Stage: half 420
```html
<style>
/*btn*/
.u-piano { width: min(34rem, 100%); font: 1rem/1.2 var(--u-font); color: var(--u-ink); }
.u-piano > div { --n: 10; position: relative; display: grid; grid-template-columns: repeat(var(--n), 1fr); height: 210px; margin-bottom: 14px; padding: 12px 8px 8px; background: #17191c; border-radius: var(--u-r-panel); touch-action: none; user-select: none; }
.u-piano > div button { position: relative; display: grid; align-content: end; justify-items: center; padding: 0 0 14px; font: 700 1rem/1 var(--u-font); color: #17191c; background: #fff; border: 1px solid #17191c; border-top: 0; border-radius: 0 0 6px 6px; box-shadow: inset 0 -7px var(--u-line); outline-offset: -5px; cursor: pointer; }
.u-piano > div button.black { position: absolute; top: 12px; left: calc(8px + var(--x) * (100% - 16px) / var(--n)); z-index: 1; width: calc((100% - 16px) / var(--n) * .7); height: 118px; padding-bottom: 12px; color: #fff; background: #17191c; border-radius: 0 0 5px 5px; box-shadow: inset 0 -7px #3a3e45; translate: -50%; }
.u-piano > div button.on { color: #17191c; background: #f2542d; box-shadow: inset 0 5px #b0300c; }
@media (max-width: 480px) { .u-piano > div { --n: 8; height: 190px; } .u-piano > div button.black { height: 106px; } .u-piano > div button:nth-child(n + 14) { display: none; } }
@media (pointer: coarse) { .u-piano > div button { font-size: 0; } }
</style>
<section class="u-piano" aria-label="Piano"><div></div><button type="button" class="u-btn main">Play this week’s tune</button></section>
<script>
/*note-js*/
const root = document.querySelector('.u-piano'), board = root.querySelector('div'), tune = root.querySelector('.main');
const names = ['C', 'C sharp', 'D', 'D sharp', 'E', 'F', 'F sharp', 'G', 'G sharp', 'A', 'A sharp', 'B'], letters = 'awsedftgyhujkolp;'; let white = 0;
board.innerHTML = Array.from({ length: 17 }, (_, i) => { const dark = names[i % 12].includes('sharp'); if (!dark) white++; return `<button type="button" data-i="${i}" class="${dark ? 'black' : ''}" style="--x: ${white}" aria-label="${names[i % 12]}">${letters[i].toUpperCase()}</button>`; }).join('');
const keys = [...board.children], fingers = new Map();
const press = i => { if (!keys[i]) return; note(261.63 * 2 ** (i / 12), { length: 1.4, loud: .3 }); keys[i].classList.add('on'); }, lift = i => keys[i]?.classList.remove('on');
const under = event => { const key = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-i]'); return key ? +key.dataset.i : undefined; };
board.addEventListener('pointerdown', event => { const i = under(event); event.preventDefault(); fingers.set(event.pointerId, i); press(i); });
addEventListener('pointermove', event => { if (!fingers.has(event.pointerId)) return; const i = under(event), was = fingers.get(event.pointerId); if (i !== was) { lift(was); press(i); fingers.set(event.pointerId, i); } });
for (const type of ['pointerup', 'pointercancel']) addEventListener(type, event => { lift(fingers.get(event.pointerId)); fingers.delete(event.pointerId); });
root.addEventListener('keydown', event => { const i = event.key === 'Enter' || event.key === ' ' ? +event.target.dataset.i : letters.indexOf(event.key.toLowerCase()); if (event.repeat || event.metaKey || event.ctrlKey || !keys[i]) return; event.preventDefault(); press(i); });
root.addEventListener('keyup', event => { lift(event.key === 'Enter' || event.key === ' ' ? +event.target.dataset.i : letters.indexOf(event.key.toLowerCase())); });
board.addEventListener('pointerenter', () => { if (!root.contains(document.activeElement)) keys[0].focus({ preventScroll: true }); });
tune.addEventListener('click', async () => { tune.disabled = true; for (const [i, beats] of [[0, 1], [4, 1], [7, 1], [12, 2], [11, 1], [9, 2], [7, 1], [5, 1], [4, 1], [2, 1], [4, 1], [0, 3]]) { press(i); await new Promise(done => setTimeout(done, beats * 260 - 40)); lift(i); await new Promise(done => setTimeout(done, 40)); } tune.disabled = false; tune.focus(); });
</script>
```

## Step sequencer
A beat you build by filling in squares.
> Build a drum machine with four sounds and sixteen steps.
- Every square is one moment. Filling it in makes a sound there.
- Dragging across squares fills or clears them all.
- The step that's playing is marked, and every other four steps are darker, so you can count.
- It starts with a beat that's already good, so there's something to change.
Avoid: starting by itself, neon, eight rows of controls before the first sound.
Done: someone changes one square and hears it.
Also: drum machine, beat maker
Stage: wide 440
```html
<style>
/*btn*/
/*range*/
.u-beat { width: min(58rem, 100%); font: 1rem/1.2 var(--u-font); color: var(--u-ink); }
.u-beat table { width: 100%; table-layout: fixed; border-spacing: 4px; margin: 0 0 14px -4px; touch-action: none; user-select: none; }
.u-beat th { width: 4.25rem; font-size: 1.125rem; text-align: left; letter-spacing: -.02em; }
.u-beat td { padding: 0; }
.u-beat td button { display: block; width: 100%; height: 56px; padding: 0; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: 4px; box-shadow: inset 0 -4px var(--u-line); cursor: pointer; }
.u-beat td:is(:nth-child(8n + 6), :nth-child(8n + 7), :nth-child(8n + 8), :nth-child(8n + 9)) button { background: #fbe3a8; box-shadow: inset 0 -4px rgb(0 0 0 / .14); }
.u-beat td button[aria-pressed="true"][type] { background: var(--k); box-shadow: inset 0 4px rgb(0 0 0 / .22); }
.u-beat td.now button { outline: 3px solid var(--u-ink); outline-offset: -1px; }
.u-beat footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
.u-beat footer .main { min-width: 7rem; min-height: 52px; }
.u-beat footer label { display: flex; align-items: center; gap: 12px; flex: 1 1 14rem; max-width: 24rem; font-weight: 600; white-space: nowrap; }
.u-beat footer .u-range { flex: 1; }
@media (max-width: 640px) { .u-beat table { border-spacing: 2px 4px; margin-left: -2px; } .u-beat th { width: 2.6rem; font-size: 1rem; } .u-beat td:nth-child(n + 10) { display: none; } .u-beat td button { height: 46px; } }
</style>
<section class="u-beat"><table aria-label="Beat"></table><footer><button type="button" class="u-btn main">Play</button><label><span></span><span class="u-range"><input type="range" min="70" max="160" value="104" aria-label="Beats a minute"></span></label><button type="button" class="u-btn">Clear</button></footer></section>
<script>
/*note-js*/
const rows = { Kick: ['#f2542d', 'x..x..x.x..x..x.'], Snap: ['#f8b62b', '....x.......x..x'], Hat: ['#8ecbf5', 'x.x.x.x.x.x.x.xx'], Bell: ['#f78fb3', '..x....x..x.....'] };
const root = document.querySelector('.u-beat'), table = root.querySelector('table'), [play, clear] = root.querySelectorAll('footer button'), speed = root.querySelector('input'), names = Object.keys(rows);
table.innerHTML = names.map(name => `<tr style="--k: ${rows[name][0]}"><th scope="row">${name}</th>${[...rows[name][1]].map((x, i) => `<td><button type="button" aria-pressed="${x === 'x'}" aria-label="${name}, step ${i + 1}"></button></td>`).join('')}</tr>`).join('');
const cell = (r, i) => table.rows[r].cells[i + 1], count = () => getComputedStyle(cell(0, 15)).display === 'none' ? 8 : 16;
const noise = (at, long, loud) => { const buffer = audio.createBuffer(1, audio.sampleRate * long, audio.sampleRate), data = buffer.getChannelData(0); for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3 * loud; const source = new AudioBufferSourceNode(audio, { buffer }), high = new BiquadFilterNode(audio, { type: 'highpass', frequency: long > .1 ? 900 : 6000 }); source.connect(high).connect(audio.destination); source.start(at); };
const sounds = [at => { note(130, { kind: 'sine', length: .32, loud: .8, at }).frequency.exponentialRampToValueAtTime(42, at + .16); }, at => noise(at, .18, .5), at => noise(at, .05, .35), at => note(880, { length: .7, loud: .12, at })];
let timer, step, next;
// Sounds are planned a little ahead, so the beat stays even when the page is busy.
const plan = () => { while (next < audio.currentTime + .12) { const now = step % count(), at = next; names.forEach((_, r) => { if (cell(r, now).firstChild.ariaPressed === 'true') sounds[r](at); }); setTimeout(() => { if (timer) mark(now); }, Math.max(0, (at - audio.currentTime) * 1000)); next += 15 / speed.value; step++; } };
const mark = now => { for (const row of table.rows) [...row.cells].forEach((one, i) => one.classList.toggle('now', i === now + 1)); };
play.addEventListener('click', () => { if (timer) { clearInterval(timer); timer = null; mark(-5); play.textContent = 'Play'; return; } audio ??= new AudioContext(); audio.resume(); step = 0; next = audio.currentTime + .06; timer = setInterval(plan, 30); play.textContent = 'Stop'; });
const tempo = () => { root.querySelector('label span').textContent = `${speed.value} beats a minute`; speed.parentElement.style.setProperty('--at', (speed.value - speed.min) / (speed.max - speed.min)); };
speed.addEventListener('input', tempo); tempo();
clear.addEventListener('click', () => { for (const one of table.querySelectorAll('button')) one.ariaPressed = 'false'; });
let fill;
table.addEventListener('pointerdown', event => { const one = event.target.closest('button'); if (!one) return; event.preventDefault(); one.focus({ preventScroll: true }); fill = one.ariaPressed !== 'true'; one.ariaPressed = fill; });
addEventListener('pointermove', event => { if (fill === undefined) return; const one = document.elementFromPoint(event.clientX, event.clientY)?.closest('.u-beat td button'); if (one) one.ariaPressed = fill; }); addEventListener('pointerup', () => { fill = undefined; });
table.addEventListener('keydown', event => { const one = event.target.closest('td'); if (!one) return; if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); event.target.ariaPressed = event.target.ariaPressed !== 'true'; return; } const by = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[event.key]; if (by) { event.preventDefault(); table.rows[one.parentElement.rowIndex + by[0]]?.cells[one.cellIndex + by[1]]?.querySelector('button')?.focus(); } });
</script>
```

## Transcript
Every word that was said, and when.
> Build the transcript of an interview with a retired lighthouse keeper.
- The line being spoken is marked, and pressing any line plays from there.
- You can search it, and the matches are marked in place.
- Each line has a name and a time.
- It scrolls along, and stops doing that when you scroll yourself.
Avoid: one long block of text, a new line for every breath, times down to the millisecond.
Done: you find what he said about the storm without listening to it all.
Also: captions, subtitles, lyrics
Stage: half 520
```html
<style>
/*btn*/
/*field*/
.u-words { display: grid; width: min(32rem, 100%); font: 1.0625rem/1.5 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-words header { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 8px; padding: 12px; border-bottom: 1px solid; }
.u-words header .u-btn { min-width: 6rem; }
.u-words ol { height: 332px; margin: 0; padding: 8px 0; overflow: auto; list-style: none; outline-offset: -5px; }
.u-words li button { display: grid; grid-template-columns: 3.25rem 1fr; gap: 0 8px; width: 100%; padding: 9px 18px 11px; font: inherit; color: inherit; text-align: left; background: none; border: 0; outline-offset: -4px; cursor: pointer; }
.u-words li button:hover { background: var(--u-panel); }
.u-words li [aria-current] { color: #17191c; background: #f8b62b; }
.u-words li b { grid-column: 2; }
.u-words li p { grid-column: 2; margin: 0; }
.u-words mark { color: #fff; background: #17191c; border-radius: 2px; box-shadow: 0 0 0 2px #17191c; }
.u-words footer { padding: 8px 18px 10px; border-top: 1px solid; }
</style>
<section class="u-words" aria-label="Interview with Arthur Penrose"><header><button type="button" class="u-btn main">Play</button><input class="u-input" type="search" placeholder="Search" aria-label="Search the interview"></header><ol></ol><footer role="status"></footer></section>
<script>
/*clock-js*/
const lines = [[0, 'Ruth', 'How long were you out there?'], [3, 'Arthur', 'Twenty-two years. Six weeks on, two weeks off. My wife said it was the right way round.'], [11, 'Ruth', 'What did you do all day?'], [14, 'Arthur', 'Polish. You polish the glass, then the brass, then you’d look at the sea and start on the glass again.'], [23, 'Ruth', 'Were you there for the storm in January 1987?'], [27, 'Arthur', 'I was. The waves went over the top. You could hear stones hitting the tower, and I thought, well, the bread will be late.'], [38, 'Ruth', 'Were you frightened?'], [40, 'Arthur', 'Not in the storm. You’re busy in a storm. It’s the first night in a quiet house that frightens you.']], long = 50;
const root = document.querySelector('.u-words'), list = root.querySelector('ol'), play = root.querySelector('button'), search = root.querySelector('input'), foot = root.querySelector('footer'), safe = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let at = 28, playing = false, before, follow = true, now;
const write = () => {
  const find = search.value.trim(), match = find && new RegExp(`(${safe(find)})`, 'gi'); let found = 0;
  list.innerHTML = lines.map(([s, who, text], i) => `<li><button type="button" data-i="${i}"><span>${clock(s)}</span><b>${who}</b><p>${match ? text.replace(match, word => { found++; return `<mark>${word}</mark>`; }) : text}</p></button></li>`).join('');
  now = undefined; mark(); foot.textContent = find ? found ? `“${find}” was said ${found === 1 ? 'once' : `${found} times`}` : `Nobody said “${find}”` : `${clock(at)} of ${clock(long)}`;
  if (found) list.querySelector('mark').scrollIntoView({ block: 'nearest' });
};
const mark = () => { const i = lines.findLastIndex(([s]) => s <= at); if (i === now) return; now = i; [...list.children].forEach((item, k) => { item.firstChild.ariaCurrent = k === i ? 'true' : null; }); if (follow) { const item = list.children[i]; list.scrollTop = item.offsetTop - list.offsetTop - (list.clientHeight - item.offsetHeight) / 2; } };
const show = () => { mark(); play.textContent = playing ? 'Pause' : 'Play'; if (!search.value) foot.textContent = `${clock(at)} of ${clock(long)}`; };
// Stand-in for a recording. With a real one, listen to timeupdate and set currentTime.
const run = time => { if (!playing) return; at = Math.min(long, at + (time - (before ?? time)) / 1000); before = time; if (at === long) { playing = false; at = 0; } show(); requestAnimationFrame(run); };
const go = on => { playing = on; before = undefined; show(); requestAnimationFrame(run); };
play.addEventListener('click', () => { follow = true; now = undefined; go(!playing); });
list.addEventListener('click', event => { const line = event.target.closest('button'); if (line) { at = lines[line.dataset.i][0]; go(true); } });
for (const type of ['wheel', 'touchmove']) list.addEventListener(type, () => { follow = false; }, { passive: true });
search.addEventListener('input', write);
write();
</script>
```

## Map
Places on a map, and the same places in a list.
> Build the map of bakeries in a small town.
- The list and the map show the same things, and choosing in one chooses in the other.
- Drag to move, press plus and minus to zoom. The page still scrolls past it.
- Only the streets you need are named.
- Everything on the map can be reached from the list with the keyboard.
Avoid: trapping the scroll wheel, pins that all look alike, asking where people are before they've done anything.
Done: you know which one is open and on your way.
Also: map pins, leaflet, places
Stage: wide 520
```html
<style>
/*btn*/
.u-town { display: grid; grid-template-columns: minmax(0, 18rem) 1fr; box-sizing: border-box; width: 100%; height: 460px; overflow: hidden; font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-town ul { margin: 0; padding: 0; overflow: auto; list-style: none; border-right: 1px solid; }
.u-town li button { display: grid; grid-template-columns: 34px 1fr; gap: 0 12px; width: 100%; padding: 13px 18px; font: inherit; color: inherit; text-align: left; background: none; border: 0; border-bottom: 1px solid var(--u-line); outline-offset: -5px; cursor: pointer; }
.u-town li button:hover { background: var(--u-panel); }
.u-town li [aria-pressed="true"] { color: #17191c; background: #f8b62b; border-color: var(--u-ink); }
.u-town li i { display: grid; place-items: center; grid-row: span 2; width: 34px; height: 34px; font-style: normal; font-weight: 800; color: #fff; background: #17191c; border-radius: var(--u-r-control); }
.u-town li b { font-size: 1.125rem; letter-spacing: -.02em; }
.u-town > div { position: relative; min-width: 0; overflow: hidden; }
.u-town svg.map { display: block; width: 100%; height: 100%; touch-action: pan-y; cursor: grab; }
.u-town .map text { font: 600 calc(15px / var(--zoom, 1)) var(--u-font); fill: #17191c; paint-order: stroke; stroke: #fff; stroke-width: calc(4px / var(--zoom, 1)); }
.u-town .far .near { display: none; }
.u-town .pin { cursor: pointer; } .u-town .pin rect { fill: #17191c; } .u-town .pin path { fill: #17191c; } .u-town .map .pin text { font-weight: 800; font-size: 19px; fill: #fff; stroke: none; text-anchor: middle; }
.u-town .pin.on :is(rect, path) { fill: #f2542d; } .u-town .map .pin.on text { fill: #17191c; }
.u-town .zoom { position: absolute; right: 12px; bottom: 12px; display: grid; gap: 6px; }
.u-town .zoom .u-btn { --pad: 11px; }
@media (max-width: 700px) { .u-town { grid-template: 280px 1fr / 100%; height: 560px; } .u-town .zoom { right: auto; left: 12px; } .u-town > div { order: -1; border-bottom: 1px solid; } .u-town ul { border: 0; } }
</style>
<section class="u-town" aria-label="Bakeries in Orrin"><ul></ul><div><svg class="map" role="img" aria-label="Map of Orrin"><path fill="#eef0f2" d="M-900-700h2800v2100H-900z"/><path fill="#c9e8d5" d="M560 60h210l40 120-120 70-150-60zM90 420l150-30 60 120-120 90-120-50z"/><path d="M-900 260q500 120 860 60t420 90 420 60 1100-160" stroke="#8ecbf5" stroke-width="62" fill="none"/><g fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round"><path d="M-900 120q700 60 1300 30t1500 40M380-700q-30 700 10 1100t-40 1000M-900 600q800-60 1300-40t1500-90M680-700q60 800 20 1300t60 800"/></g><g fill="none" stroke="#fff" stroke-width="12"><path d="M40-700q60 700 40 1000t40 1000M200 130l20 420M520 160l20 380M380 30l320-30M120 0h250M80 700l620-40M820 180l-20 380M1000 180l20 400M-300 100l40 500M860 40l300 20"/></g><text x="410" y="118">Market Street</text><text class="near" x="731" y="290" transform="rotate(91 731 290)">Station Road</text><text class="near" x="60" y="596">Mill Lane</text><text x="476" y="505" style="fill: #0d588e; stroke: #8ecbf5">River Orr</text><text class="near" x="632" y="146">The Park</text></svg><div class="zoom"><button type="button" class="u-btn" aria-label="Closer"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button><button type="button" class="u-btn" aria-label="Further away"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button></div></div></section>
<script>
/*drag-js*/
const places = [['Fallow’s', 'Open until 16:00. Rye on Wednesdays', 240, 140], ['The Bread Shed', 'Open until 13:00. Cash only', 545, 330], ['Nan Olsen', 'Shut today. Back tomorrow at 7:00', 702, 560], ['Loaf', 'Open until 18:00. Good for buns', 392, 610], ['Station Kiosk', 'Open now. Rolls, and strong tea', 812, 196]];
const root = document.querySelector('.u-town'), map = root.querySelector('.map'), list = root.querySelector('ul'), [closer, further] = root.querySelectorAll('.zoom button'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
list.innerHTML = places.map(([name, text], i) => `<li><button type="button" aria-pressed="false"><i>${i + 1}</i><b>${name}</b><span>${text}</span></button></li>`).join('');
map.insertAdjacentHTML('beforeend', places.map(([, , x, y], i) => `<g class="pin" data-i="${i}" transform="translate(${x} ${y})"><g><rect x="-17" y="-46" width="34" height="34" rx="6"/><path d="M-9-13H9L0 0z"/><text y="-22">${i + 1}</text></g></g>`).join(''));
let view = { x: 525, y: 352, zoom: Math.min(1, map.clientWidth / 720, map.clientHeight / 620) }, frame;
const show = () => { const { clientWidth: w, clientHeight: h } = map; map.style.setProperty('--zoom', view.zoom); map.classList.toggle('far', view.zoom < .6); map.setAttribute('viewBox', `${view.x - w / 2 / view.zoom} ${view.y - h / 2 / view.zoom} ${w / view.zoom} ${h / view.zoom}`); for (const pin of map.querySelectorAll('.pin > g')) pin.setAttribute('transform', `scale(${1 / view.zoom})`); };
const glide = to => { cancelAnimationFrame(frame); const from = { ...view }, start = performance.now(), end = { ...view, ...to }; const step = now => { const t = still ? 1 : Math.min(1, (now - start) / 320), ease = 1 - (1 - t) ** 3; for (const key of ['x', 'y', 'zoom']) view[key] = from[key] + (end[key] - from[key]) * ease; show(); if (t < 1) frame = requestAnimationFrame(step); }; step(start); };
const choose = (i, move = true) => { [...list.children].forEach((item, k) => { item.firstChild.ariaPressed = k === i; }); for (const pin of map.querySelectorAll('.pin')) pin.classList.toggle('on', +pin.dataset.i === i); map.append(map.querySelector(`.pin[data-i="${i}"]`)); if (move) glide({ x: places[i][2], y: places[i][3] - 20 }); };
const zoom = by => glide({ zoom: Math.max(.35, Math.min(3, view.zoom * by)) });
list.addEventListener('click', event => { const item = event.target.closest('li'); if (item) choose([...list.children].indexOf(item)); });
closer.addEventListener('click', () => zoom(1.5)); further.addEventListener('click', () => zoom(1 / 1.5));
let from;
drag(map, (event, down) => { view.x = from.x - (event.clientX - down.clientX) / view.zoom; view.y = from.y - (event.clientY - down.clientY) / view.zoom; from.far ||= Math.hypot(event.clientX - down.clientX, event.clientY - down.clientY) > 5; show(); }, () => { cancelAnimationFrame(frame); from = { ...view }; }, event => { const pin = document.elementFromPoint(event.clientX, event.clientY)?.closest('.pin'); if (pin && !from.far) choose(+pin.dataset.i); });
map.addEventListener('wheel', event => { if (!event.ctrlKey && !event.metaKey) return; event.preventDefault(); view.zoom = Math.max(.35, Math.min(3, view.zoom * (event.deltaY < 0 ? 1.1 : 1 / 1.1))); show(); }, { passive: false });
new ResizeObserver(show).observe(map); choose(1, false);
</script>
```

## Lighting cues
Somebody in the dark, listening for a line, with one finger over Go.
> Build the screen a volunteer uses to run the lights for the village play.
- The next cue is the biggest thing here: what you're listening for, and what'll happen.
- Go is huge and nothing else is near it. Even after Back, Space means Go.
- The stage shows what the audience can see, and it fades at the speed it says.
- Pressed it too soon? Back puts the last one back at once.
- It's dark, so it doesn't light up whoever's sitting behind it.
Avoid: sixty sliders, a white screen in a dark hall, a Go button the size of the others.
Done: a retired postman runs the whole second act.
Also: stage lighting, theatre, lighting desk, show control, cue list, stage manager
Stage: wide 620
```html
<style>
/*kit*/
/*btn*/
.u-cues { --w: 58rem; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 22px 28px; padding: 22px; color: #fff; background: #17191c; border: 1px solid #5d636c; border-radius: 14px; } .u-cues .stage { border-radius: 6px; } .u-cues .stage [data-l] { transition: fill var(--fade, 0s), opacity var(--fade, 0s), transform var(--fade, 0s); } .u-cues .next { padding-top: 16px; color: #c9cdd3; } .u-cues h3 { margin: 2px 0 6px; font-size: 2.125rem; min-height: 2.2em; } .u-cues h3 + p { font-size: 1.125rem; font-weight: 600; color: #f8d778; } .u-cues .go { width: 100%; height: 124px; margin-top: 18px; padding: 0 0 10px; font: 850 3.25rem/1 var(--u-font); letter-spacing: -.05em; color: #fff; background: #16794a; border: 0; border-radius: 14px; box-shadow: inset 0 -10px #0c4d2e; cursor: pointer; } .u-cues .go:active { padding: 10px 0 0; box-shadow: inset 0 10px #0c4d2e; } .u-cues .go:focus-visible { outline: 4px solid #fff; outline-offset: 3px; } .u-cues ol { display: grid; align-content: start; counter-reset: cue; } .u-cues li { position: relative; display: grid; grid-template-columns: 1.4rem 1fr auto; gap: 2px 10px; padding: 11px 10px; color: #c9cdd3; border-top: 1px solid #3a3f46; } .u-cues li b { color: inherit; } .u-cues li.on { color: #17191c; background: #f8d778; border-radius: 6px; } .u-cues li.done { color: #9aa0a8; } .u-cues li i { position: absolute; left: 0; bottom: 0; height: 5px; width: 0; background: #b0300c; border-radius: 0 0 0 6px; } .u-cues li.on i { width: 100%; transition: width var(--fade, 0s) linear; } .u-cues .back { justify-self: start; margin-top: 12px; color: #fff; background: none; border-color: #8b9098; box-shadow: none; } .u-cues .back:hover { background: #2a2e33; } .u-cues .back.back:disabled { color: #9aa0a8; background: none; border-color: #4b5058; } .u-cues .u-btn:focus-visible { outline-color: #fff; } @media (max-width: 720px) { .u-cues { grid-template-columns: minmax(0, 1fr); padding: 14px; } .u-cues h3 { font-size: 1.75rem; } }
</style>
<section class="u-box u-cues"><div><svg class="stage" viewBox="0 0 520 250" role="img" aria-label="The stage"></svg><p class="next"></p><h3 role="status"></h3><p></p><button type="button" class="go">Go</button></div><div><ol></ol><button type="button" class="u-btn back">Back one</button></div></section>
<script>
const root = document.querySelector('.u-cues'), stage = root.querySelector('.stage'), list = root.querySelector('ol'), when = root.querySelector('.next'), head = root.querySelector('h3'), what = root.querySelector('h3 + p'), [go, back] = [root.querySelector('.go'), root.querySelector('.back')];
// wall, floor, what's outside the window, the three lamps from left to right, the table lamp, and whether the curtain's up
const cues = [['The doors are shut', 'House lights out', 3, ['#23262b', '#1b1d21', '#101a33', [0, 0, 0], 0, 0]], ['The curtain’s up', 'A grey morning', 5, ['#8b9aa8', '#5f6b76', '#cde9fc', [.18, .1, 0], 0, 1]], ['“Put the kettle on”', 'Lamp on', 0, ['#b9a88f', '#7a6a55', '#cde9fc', [.18, .2, .1], 1, 1]], ['She opens the letter', 'Only her', 6, ['#23262b', '#2a2320', '#14205a', [0, .44, 0], 0, 1]], ['Thunder', 'The storm', 1, ['#31456f', '#1c2a4a', '#8ecbf5', [.3, 0, .3], 0, 1]], ['The door bangs', 'Blackout', 0, ['#141619', '#101214', '#101214', [0, 0, 0], 0, 1]], ['They’re holding hands', 'Bows', 2, ['#f8d778', '#e39a78', '#8ecbf5', [.26, .22, .26], 1, 1]]];
stage.innerHTML = `<path fill="#000" d="M0 0h520v250H0z"/><path data-l="wall" d="M60 34h400v156H60z"/><path data-l="floor" d="M60 190h400l34 60H26z"/><path fill="#fffaf0" d="M96 62h92v86H96z"/><path data-l="out" d="M103 69h36v34h-36zM145 69h36v34h-36zM103 109h36v32h-36zM145 109h36v32h-36z"/><path data-l="wall" class="dim" d="M372 74h58v116h-58z"/><path d="M372 74h58v116h-58z" fill="#7b1832" fill-opacity=".6"/><circle cx="419" cy="134" r="4" fill="#f8d778"/><path d="M296 160h66M304 160v44M354 160v44" stroke="#2a1a12" stroke-width="7" stroke-linecap="round"/><path d="M329 158v-22" stroke="#17191c" stroke-width="5"/><path data-l="lamp" d="M314 138l8-26h14l8 26z"/><path d="M232 214l8-52q2-16 18-16t18 16l8 52z" fill="#16794a"/><circle cx="258" cy="130" r="15" fill="#e8b28c"/><path d="M242 130q0-20 17-20t16 18q-8-8-16-8t-9 14q-8 2-8-4z" fill="#3b1f14"/><path d="M270 164l22 6" stroke="#e8b28c" stroke-width="8" stroke-linecap="round"/><path d="M284 156h26v18h-26z" fill="#fff"/><path d="m284 156 13 10 13-10" fill="none" stroke="#17191c" stroke-width="1.5"/>${[[150, '#ffe7a1'], [260, '#fff3c4'], [370, '#ffe7a1']].map(([x, c], i) => `<path data-l="beam${i}" fill="${c}" d="M${x - 12} 26h24L${(i === 0 ? 210 : i === 1 ? 258 : 330) + 66} 226h-132z"/>`).join('')}<path fill="#17191c" d="M0 0h520v22H0z"/>${[150, 260, 370].map(x => `<path fill="#4b5058" d="M${x - 14} 14h28v16h-28z"/>`).join('')}<g data-l="left"><path fill="#7b1832" d="M0 0h262v250H0z"/><path d="M36 0v250M84 0v250M132 0v250M180 0v250M228 0v250" stroke="#4d0c1d" stroke-width="9"/></g><g data-l="right"><path fill="#7b1832" d="M258 0h262v250H258z"/><path d="M292 0v250M340 0v250M388 0v250M436 0v250M484 0v250" stroke="#4d0c1d" stroke-width="9"/></g>`;
const part = name => stage.querySelectorAll(`[data-l=${name}]`); let at = -1;
list.innerHTML = cues.map(([line, look, s], i) => `<li><b>${i + 1}</b><b>${look}</b><span>${s ? `${s} s` : 'Snap'}</span><span></span><span>${line}</span><i></i></li>`).join('');
const show = quick => { const [, , s, [wall, floor, out, beams, lamp, open]] = cues[Math.max(0, at)], before = at < 0; root.style.setProperty('--fade', `${quick ? 0 : s}s`); for (const p of part('wall')) p.style.fill = before ? '#c9b79c' : wall; part('floor')[0].style.fill = floor; part('out')[0].style.fill = out; beams.forEach((o, i) => { part(`beam${i}`)[0].style.opacity = before ? 0 : o; }); part('lamp')[0].style.fill = lamp ? '#ffe7a1' : '#7a6a55'; const up = !before && open; part('left')[0].style.transform = up ? 'translateX(-206px)' : 'none'; part('right')[0].style.transform = up ? 'translateX(206px)' : 'none'; for (const c of ['left', 'right']) part(c)[0].style.opacity = before ? 1 : up ? .9 : .45;
  [...list.children].forEach((li, i) => { li.classList.remove('on'); li.offsetWidth; li.className = i === at ? 'on' : i < at ? 'done' : ''; }); const next = cues[at + 1]; when.textContent = next ? 'Next, when you see or hear' : 'That’s the show'; head.textContent = next ? next[0] : 'House lights up, and go home'; what.textContent = next ? `${next[1]}, ${next[2] ? `over ${next[2]} second${next[2] === 1 ? '' : 's'}` : 'straight away'}` : 'Go starts again from the top'; back.disabled = before; };
go.addEventListener('click', () => { at = at + 1 < cues.length ? at + 1 : -1; show(at < 0); }); back.addEventListener('click', () => { at--; show(true); go.focus({ preventScroll: true }); }); show(true);
</script>
```
