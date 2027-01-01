---
title: Loaders
order: 10
group: The basics
intro: Something worth looking at while it works, and an honest word about how long.
ink: lime
cover: kettle-loader 380
---

```css wait
.u-wait { --w: 17rem; text-align: center; } .u-wait > svg { max-width: 250px; margin: 0 auto 14px; overflow: visible; stroke: #17191c; stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; fill: none; } .u-wait p { margin-top: 4px; }
```

```js going
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Pretends to be your real progress. Call paint(0 to 1) from that instead.
const going = (seconds, paint) => { let from = performance.now() - seconds * 420; const tick = now => { const p = Math.max(0, Math.min(1, (now - from) / seconds / 1000)); paint(still ? Math.floor(p * 5) / 5 : p, now); if (p < 1) return requestAnimationFrame(tick); setTimeout(() => { from = performance.now(); requestAnimationFrame(tick); }, 2000); }; requestAnimationFrame(tick); };
```

## Kettle loader
Give it a minute to boil.
> Build the "making your order" screen for a tea shop's website.
- Steam comes up and the lid rattles as it gets nearer.
- Give it a number from 0 to 1 and it does the rest.
- The words change with it, so you'd know with the picture off.
- With reduced motion on, it moves in five steps and nothing shakes.
Avoid: a spinner in the shape of a cup, a whistle, a kettle that boils for ever.
Done: people watch it and don't press anything.
Also: brewing, boiling, progress picture, loading animation
Stage: 400
```html
<style>
/*kit*/
/*wait*/
</style>
<section class="u-box u-wait"><svg viewBox="0 0 240 210" aria-hidden="true"><g class="steam"><path d="M40 72q-12-13 0-25t0-25"/><path d="M58 62q-10-11 0-21"/></g><path stroke-width="16" d="M84 86q0-54 42-54t42 54"/><path stroke="#cfd4da" stroke-width="8" d="M84 86q0-54 42-54t42 54"/><path fill="#2f55e0" d="M78 134 40 98l16-12 38 26z"/><g class="lid"><path fill="#f8b62b" d="M92 92q34-20 68 0z"/><circle cx="126" cy="74" r="8" fill="#f8b62b"/></g><path fill="#2f55e0" d="M72 178q-6-62 24-86h60q30 24 24 86z"/><path stroke="#fff" stroke-width="6" d="M94 160q-3-28 9-46"/><path fill="#f2542d" stroke-width="3" d="M86 200q4-14 12-18 6 8 6 18zM118 200q4-14 12-18 6 8 6 18zM150 200q4-14 12-18 6 8 6 18z"/><path stroke-width="7" d="M50 180h152M44 204h164"/></svg><h3 role="status"></h3></section>
<script>
/*going*/
const root = document.querySelector('.u-wait'), steam = root.querySelector('.steam'), lid = root.querySelector('.lid'), say = root.querySelector('h3');
going(8, (p, now) => { const shake = still ? 0 : p ** 3; steam.style.opacity = p; steam.style.transform = `translateY(${still ? 0 : Math.sin(now / 260) * 4}px)`; lid.style.transform = `translateY(${-Math.abs(Math.sin(now / 38)) * 6 * shake}px)`; const text = p < .35 ? 'Filling it up' : p < .7 ? 'Warming nicely' : p < 1 ? 'Starting to rattle' : 'It’s boiled'; if (say.textContent !== text) say.textContent = text; });
</script>
```

## Rising loaf
You can see it's working because it's getting bigger.
> Build the "putting your basket together" screen for a village bakery.
- The loaf rises with the progress and goes brown at the end.
- It never shrinks. If you go backwards, hold it still.
- There's a percentage, small, for people who want one.
- It's one shape that changes, not a film.
Avoid: a loaf that bounces, crumbs, a percentage on its own.
Done: somebody buys a second loaf.
Also: baking, dough, growing progress
Stage: 400
```html
<style>
/*kit*/
/*wait*/
</style>
<section class="u-box u-wait"><svg viewBox="0 0 240 180" aria-hidden="true"><rect x="6" y="6" width="228" height="168" rx="16" fill="#7b1832"/><rect x="26" y="26" width="188" height="128" rx="9" fill="#ffe08a"/><path d="M26 138h188" stroke-width="3"/><path class="loaf"/><path class="cuts" stroke-width="3"/><path fill="#8b9097" d="M56 104h128l-9 34H65z"/></svg><h3 role="status">Rising</h3><p></p></section>
<script>
/*going*/
const root = document.querySelector('.u-wait'), loaf = root.querySelector('.loaf'), cuts = root.querySelector('.cuts'), say = root.querySelector('h3');
going(9, p => { const up = 6 + p * 46, side = 58 + p * 8; loaf.setAttribute('d', `M${120 - side} 108v-6q-4-${up} ${side}-${up}t${side} ${up}v6z`); loaf.setAttribute('fill', `color-mix(in srgb, #fff3cf, #b0692f ${Math.max(0, p - .35) * 150}%)`); cuts.setAttribute('d', p > .5 ? [-26, 0, 26].map(x => `M${120 + x - 7} ${108 - up * .82}l14 ${up * .3}`).join('') : ''); root.querySelector('p').textContent = `${Math.round(p * 100)}%`; const text = p < .5 ? 'Rising' : p < 1 ? 'Going brown' : 'Mind, it’s hot'; if (say.textContent !== text) say.textContent = text; });
</script>
```

## Paint roller
Up one, along, down one.
> Build the progress screen for a decorator who prices jobs from your photos.
- The wall is the progress bar. When it's all painted, it's done.
- The roller goes back and forth, the way you'd do it.
- It says which room it's on.
- You can tell how much is left without a number.
Avoid: drips, a straight bar with a brush on the end, a fake wet look.
Done: they stop asking how long.
Also: painting, fill progress, wall, brush
Stage: 380
```html
<style>
/*kit*/
/*wait*/
</style>
<section class="u-box u-wait"><svg viewBox="0 0 280 180" aria-hidden="true"><rect x="8" y="8" width="264" height="136" fill="#fffaf0"/><path class="paint" stroke="#f2542d" stroke-width="34" stroke-linecap="butt" stroke-linejoin="miter" pathLength="1" d="M8 25H255V59H25V93H255V127H8"/><rect x="8" y="8" width="264" height="136"/><path d="M8 152h264" stroke-width="7"/><g class="roller"><path stroke-width="5" d="M0 21v13h26v26"/><rect x="21" y="56" width="10" height="34" rx="4" fill="#2f55e0"/><rect x="-10" y="-21" width="20" height="42" rx="6" fill="#f2542d"/></g></svg><h3 role="status"></h3></section>
<script>
/*going*/
const root = document.querySelector('.u-wait'), paint = root.querySelector('.paint'), roller = root.querySelector('.roller'), say = root.querySelector('h3'), long = paint.getTotalLength();
going(9, p => { paint.style.strokeDasharray = `${p} 2`; const { x, y } = paint.getPointAtLength(long * p); roller.setAttribute('transform', `translate(${x} ${y})`); const text = p < .3 ? 'Measuring the hall' : p < .65 ? 'Measuring the kitchen' : p < 1 ? 'Measuring the stairs' : 'All measured up'; if (say.textContent !== text) say.textContent = text; });
</script>
```

## Falling dominoes
One knocks the next.
> Build the sending screen for a shop that prints your holiday photos.
- There's a domino for every photo, up to about a dozen.
- One falls when its photo has gone, so you can count them.
- If one sticks, the rest stay up. That's the truth of it.
- It says how many have gone, in words.
Avoid: a loop that means nothing, sixty dominoes, a sound.
Done: you can see which photo it's stuck on.
Also: chain, sequence, batch progress, files sent
Stage: 340
```html
<style>
/*kit*/
/*wait*/
.u-wait rect { transform-box: fill-box; transform-origin: 100% 100%; }
</style>
<section class="u-box u-wait"><svg viewBox="0 0 270 110" aria-hidden="true"></svg><h3 role="status"></h3></section>
<script>
/*going*/
const root = document.querySelector('.u-wait'), svg = root.querySelector('svg'), say = root.querySelector('h3'), many = 11, inks = ['#f2542d', '#2f55e0', '#f8b62b'];
svg.innerHTML = `<path stroke-width="6" d="M4 103h262"/>${Array.from({ length: many }, (_, i) => `<rect x="${10 + i * 21}" y="38" width="11" height="62" rx="3" fill="${inks[i % 3]}"/>`).join('')}`; const blocks = [...svg.querySelectorAll('rect')];
going(8, p => { const at = p * (many + 3); blocks.forEach((b, i) => { const k = Math.max(0, Math.min(1, (at - i) / 3)); b.style.transform = `rotate(${k * k * (i === many - 1 ? 88 : 66)}deg)`; }); const gone = Math.max(0, Math.min(many, Math.floor(at - 1.5))), text = gone === many ? 'All eleven, gone' : `${gone} of 11 photos sent`; if (say.textContent !== text) say.textContent = text; });
</script>
```

## Newton's cradle
Click, click, click, and somebody's reading it.
> Build the "a person is looking at this" screen for a small firm of solicitors.
- It's for when you can't know how long, and it says that.
- The end ones swing and the middle ones don't. That's all it does.
- It gives you something to do instead of watching it.
- With reduced motion on, it stands still and the words do the work.
Avoid: pretending it's nearly done, a percentage you made up, a spin.
Done: people close the tab and trust it.
Also: swinging balls, indeterminate, thinking, desk toy
Stage: 420
```html
<style>
/*kit*/
/*wait*/
.u-wait .a, .u-wait .b { transform-origin: 0 0; animation: u-swing-a 1.3s infinite; } .u-wait .b { animation-name: u-swing-b; } @keyframes u-swing-a { 0%, 50%, 100% { rotate: 0deg; animation-timing-function: cubic-bezier(.2, .6, .4, 1); } 25% { rotate: 34deg; animation-timing-function: cubic-bezier(.6, 0, .8, .4); } } @keyframes u-swing-b { 0%, 50%, 100% { rotate: 0deg; animation-timing-function: cubic-bezier(.2, .6, .4, 1); } 75% { rotate: -34deg; animation-timing-function: cubic-bezier(.6, 0, .8, .4); } } @media (prefers-reduced-motion: reduce) { .u-wait .a, .u-wait .b { animation: none; } }
</style>
<section class="u-box u-wait"><svg viewBox="0 0 240 170" aria-hidden="true"><path stroke-width="7" d="M30 162V22h180v140M14 162h212"/><g fill="#8ecbf5"><g transform="translate(68 24)"><g class="a"><path d="M0 0v88"/><circle cy="100" r="13" fill="#f2542d"/></g></g><g transform="translate(94 24)"><path d="M0 0v88"/><circle cy="100" r="13"/></g><g transform="translate(120 24)"><path d="M0 0v88"/><circle cy="100" r="13"/></g><g transform="translate(146 24)"><path d="M0 0v88"/><circle cy="100" r="13"/></g><g transform="translate(172 24)"><g class="b"><path d="M0 0v88"/><circle cy="100" r="13" fill="#f2542d"/></g></g></g></svg><h3 role="status">Somebody’s reading it</h3><p>We don’t know how long. We’ll email, so you can go.</p></section>
```

## Sand timer
Wait this long, then try again.
> Build the "send me another code" wait for a library's sign-in page.
- It's for waits you know the length of, down to the second.
- The sand runs out exactly when the button wakes up.
- Pressing the button turns the timer over and it starts again.
- The seconds are written down as well.
Avoid: a grey button with no reason, a timer that runs out before it should.
Done: nobody presses the button nine times.
Also: hourglass, egg timer, cooldown, retry wait
Stage: 440
```html
<style>
/*kit*/
/*wait*/
/*btn*/
.u-wait > svg { max-width: 150px; transition: rotate .5s; } .u-wait .u-btn { margin-top: 12px; }
</style>
<section class="u-box u-wait"><svg viewBox="0 0 160 200" aria-hidden="true"><defs><clipPath id="u-glass"><path d="M34 18h92c0 52-38 58-38 82s38 30 38 82H34c0-52 38-58 38-82S34 70 34 18z"/></clipPath></defs><path fill="#fff" stroke="none" d="M34 18h92c0 52-38 58-38 82s38 30 38 82H34c0-52 38-58 38-82S34 70 34 18z"/><g clip-path="url(#u-glass)" stroke="none" fill="#f8b62b"><rect class="up" x="30" width="100"/><rect class="fall" x="78" y="96" width="5" height="90"/><path class="low"/></g><path d="M34 18h92c0 52-38 58-38 82s38 30 38 82H34c0-52 38-58 38-82S34 70 34 18z"/><path stroke-width="13" d="M26 14h108M26 186h108"/><path stroke="#a5683e" stroke-width="6" d="M26 14h108M26 186h108"/></svg><h3 role="status"></h3><button type="button" class="u-btn">Send another code</button></section>
<script>
const root = document.querySelector('.u-wait'), svg = root.querySelector('svg'), button = root.querySelector('button'), say = root.querySelector('h3'), seconds = 20; let from = performance.now() - 7000, turned = 0;
const tick = now => { const p = Math.min(1, (now - from) / seconds / 1000), up = 26 + p * 72, low = 180 - Math.sqrt(p) * 58, left = Math.ceil(seconds * (1 - p)), text = left ? `Another in ${left}` : 'Still nothing?'; svg.querySelector('.up').setAttribute('y', up); svg.querySelector('.up').setAttribute('height', Math.max(0, 99 - up)); svg.querySelector('.fall').setAttribute('opacity', p < 1 ? 1 : 0); svg.querySelector('.low').setAttribute('d', `M30 184V${Math.min(182, low + 20)}Q80 ${low - 12} 130 ${Math.min(182, low + 20)}V184z`); if (say.textContent !== text) say.textContent = text; button.disabled = left > 0; if (p < 1) requestAnimationFrame(tick); };
button.addEventListener('click', () => { turned += 180; svg.style.rotate = `${turned}deg`; button.disabled = true; say.textContent = 'Sent'; setTimeout(() => { svg.style.transition = 'none'; svg.style.rotate = '0deg'; turned = 0; from = performance.now(); requestAnimationFrame(tick); setTimeout(() => { svg.style.transition = ''; }, 50); }, 550); }); requestAnimationFrame(tick);
</script>
```

## Pancake flip
One flip for each one done.
> Build the "sending the invitations" screen for a pancake-day party page.
- Every flip is one invitation gone. It isn't decoration.
- It names who it's just sent to.
- When they've all gone it says so, and the pan has a rest.
- With reduced motion on, the pancake stays in the pan and the names still change.
Avoid: flipping while nothing's happening, a pancake with a face, syrup.
Done: people read out the names.
Also: counting loader, per-item progress, toss
Stage: 400
```html
<style>
/*kit*/
/*wait*/
.u-wait .cake { transform-origin: 108px 128px; } .u-wait .flip .cake { animation: u-flip .85s; } .u-wait .pan { transform-origin: 220px 140px; } .u-wait .flip .pan { animation: u-pan .85s; } @keyframes u-flip { 0% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .5, 1); } 50% { transform: translateY(-92px) rotate(270deg); animation-timing-function: cubic-bezier(.5, 0, .8, .3); } 100% { transform: rotate(540deg); } } @keyframes u-pan { 0%, 100%, 60% { transform: none; } 12% { transform: rotate(7deg); } 30% { transform: rotate(-3deg); } } @media (prefers-reduced-motion: reduce) { .u-wait .flip :is(.cake, .pan) { animation: none; } }
</style>
<section class="u-box u-wait"><svg viewBox="0 0 250 190" aria-hidden="true"><g><g class="cake"><ellipse cx="108" cy="128" rx="58" ry="11" fill="#e8b45c"/><path stroke-width="3" d="M76 126q10-4 18 0M118 130q12-4 20-1"/></g><g class="pan"><path fill="#17191c" d="M34 134h148l64-14 2 12-66 16q-4 22-26 22H62q-24 0-28-36z"/></g></g><path stroke-width="6" d="M20 184h176"/></svg><h3 role="status"></h3><p></p></section>
<script>
const names = ['Ade', 'Nan', 'Priya', 'the Coles', 'Mr Finch', 'Lou', 'Kit'], root = document.querySelector('.u-wait'), all = root.querySelector('svg > g'), say = root.querySelector('h3'), left = root.querySelector('p'); let i = 1;
const next = () => { if (i >= names.length) { say.textContent = 'All invited'; left.textContent = 'Now make the batter'; i = 0; setTimeout(next, 3000); return; } all.classList.remove('flip'); void root.offsetWidth; all.classList.add('flip'); setTimeout(() => { say.textContent = `Sent to ${names[i]}`; i++; left.textContent = i < names.length ? `${names.length - i} to go` : 'That’s the last one'; }, 700); setTimeout(next, 1700); }; say.textContent = 'Sent to Ade'; left.textContent = '6 to go'; setTimeout(next, 900);
</script>
```

## Knitting loader
Row by row, and you can see the rows.
> Build the pattern download for a wool shop's website.
- Each stitch is a bit more done, and the scarf hangs down as it grows.
- New rows go on at the needle, the way it's really done.
- The stripes are the shop's own colours.
- It says rows, because that's how knitters count.
Avoid: a ball of wool rolling about, a cat, stitches that are dots.
Done: a knitter says "that's right, that is".
Also: stitches, scarf, row progress, weaving
Stage: 420
```html
<style>
/*kit*/
/*wait*/
</style>
<section class="u-box u-wait"><svg viewBox="0 0 240 200" aria-hidden="true"><g class="scarf" stroke-width="5"></g><path stroke-width="13" d="M22 30h196"/><path stroke="#f8b62b" stroke-width="6" d="M22 30h196"/><circle cx="222" cy="30" r="9" fill="#f2542d"/></svg><h3 role="status"></h3></section>
<script>
/*going*/
const root = document.querySelector('.u-wait'), scarf = root.querySelector('.scarf'), say = root.querySelector('h3'), across = 11, rows = 13, inks = ['#2f55e0', '#2f55e0', '#f2542d', '#17191c', '#17191c']; let was = -1;
going(12, p => { const n = Math.floor(p * across * rows); if (n === was) return; was = n; const top = Math.floor(n / across); let html = ''; for (let k = 0; k < n; k++) { const row = k / across | 0, i = row % 2 ? across - 1 - k % across : k % across, x = 54 + i * 13, y = 40 + (top - row) * 11; html += `<path stroke="${inks[row % 5]}" d="M${x - 4} ${y - 4}l4 9 4-9"/>`; } scarf.innerHTML = html; const text = top < rows ? `Row ${top + 1} of ${rows}` : 'Cast off'; if (say.textContent !== text) say.textContent = text; });
</script>
```

## Growing plant
Leaf, leaf, flower.
> Build the first sync for a gardening club's app.
- The stem grows with the progress, and a leaf opens at each stage.
- Each leaf is a real thing that's finished, and it's named.
- It flowers at the end and not before.
- It stays grown. It doesn't start again.
Avoid: a plant that sways, a tree for "sustainability", a leaf that pops.
Done: people wait for the flower.
Also: seedling, sprout, growth, first sync, staged progress
Stage: 460
```html
<style>
/*kit*/
/*wait*/
/*btn*/
.u-wait .leaf, .u-wait .bloom { transform: scale(0); transition: transform .5s cubic-bezier(.3, 1.4, .6, 1); } .u-wait .on { transform: scale(1); }
</style>
<section class="u-box u-wait"><svg viewBox="0 0 220 230" aria-hidden="true"><path class="stem" stroke-width="7" pathLength="1" d="M110 176q-10-40 2-70t-4-62"/><g fill="#16794a"><path class="leaf" style="transform-origin: 106px 150px" d="M106 150q-46 4-54-30 42-6 54 30z"/><path class="leaf" style="transform-origin: 111px 114px" d="M111 114q14-42 58-30-10 38-58 30z"/><path class="leaf" style="transform-origin: 112px 84px" d="M112 84q-40-4-42-36 36 0 42 36z"/></g><g class="bloom" style="transform-origin: 108px 40px"><g fill="#f78fb3"><circle cx="108" cy="18" r="13"/><circle cx="129" cy="33" r="13"/><circle cx="121" cy="57" r="13"/><circle cx="95" cy="57" r="13"/><circle cx="87" cy="33" r="13"/></g><circle cx="108" cy="40" r="12" fill="#f8b62b"/></g><path fill="#f2542d" d="M66 176h88l-12 48H78zM58 166h104v14H58z"/></svg><h3 role="status"></h3><p></p></section>
<script>
const jobs = ['Your beds', 'Your photos', 'What’s in season', 'The club'], root = document.querySelector('.u-wait'), stem = root.querySelector('.stem'), opens = root.querySelectorAll('.leaf, .bloom'), say = root.querySelector('h3'), more = root.querySelector('p'); let p = .3;
const show = () => { stem.style.strokeDasharray = `${p} 2`; const done = [.24, .5, .74, 1].filter(t => p >= t).length; opens.forEach((o, i) => o.classList.toggle('on', i < done)); const text = done < 4 ? jobs[done] : 'All here'; if (say.textContent !== text) { say.textContent = text; more.textContent = done === 4 ? 'You won’t have to do that again' : done ? `${jobs[done - 1]}: done` : 'First time takes a minute'; } };
const timer = setInterval(() => { p = Math.min(1, p + .01); show(); if (p >= 1) clearInterval(timer); }, 90); show();
</script>
```

## Brick wall
Twenty-seven bricks, laid properly.
> Build the upload screen for a builder sending plans to the council.
- Each brick is a bit of the file, and it drops in and stays.
- They go on in courses, half a brick over, like a wall should.
- If the signal drops, the wall stays as it is and carries on after.
- When it's done there's a flag. Somebody always puts a flag.
Avoid: bricks that fall off, a wall that starts again from nothing.
Done: he shows it to the lad.
Also: building, blocks, upload progress, resumable
Stage: 420
```html
<style>
/*kit*/
/*wait*/
/*btn*/
.u-wait rect { animation: u-brick .22s ease-in; } @keyframes u-brick { from { transform: translateY(-36px); opacity: 0; } } @media (prefers-reduced-motion: reduce) { .u-wait rect { animation: none; } } .u-wait .u-btn { margin-top: 12px; }
</style>
<section class="u-box u-wait"><svg viewBox="0 0 250 170" aria-hidden="true"><path stroke-width="7" d="M4 164h242"/><g></g></svg><h3 role="status"></h3><button type="button" class="u-btn">Lose the signal</button></section>
<script>
const root = document.querySelector('.u-wait'), wall = root.querySelector('g'), say = root.querySelector('h3'), button = root.querySelector('button'), spots = []; for (let row = 0; row < 5; row++) for (let i = 0; i < (row % 2 ? 5 : 4) + (row % 2 ? 0 : 1); i++) { const half = row % 2, first = half && !i, last = half && i === 4; spots.push([15 + (half ? i ? i * 44 - 22 : 0 : i * 44), 136 - row * 25, first ? 22 : 44]); if (last) spots.push([15 + 198, 136 - row * 25, 22]); }
let laid = 0, off = false; const lay = () => { const [x, y, w] = spots[laid]; wall.insertAdjacentHTML('beforeend', `<rect x="${x}" y="${y}" width="${w}" height="25" fill="${['#f2542d', '#d9471f', '#ff7d57'][(laid * 7) % 3]}" stroke-width="3"/>`); laid++; }, show = () => { say.textContent = off ? 'No signal. It’ll carry on' : laid === spots.length ? 'That’s up' : `${Math.round(laid / spots.length * 100)}% up`; };
while (laid < 11) lay(); show(); const timer = setInterval(() => { if (off) return; if (laid < spots.length) lay(); if (laid === spots.length) { clearInterval(timer); wall.insertAdjacentHTML('beforeend', '<path d="M125 34V4"/><path fill="#f8b62b" d="M125 4h30l-8 8 8 8h-30z"/>'); button.hidden = true; } show(); }, 620); button.addEventListener('click', () => { off = !off; button.textContent = off ? 'Get it back' : 'Lose the signal'; show(); });
</script>
```

## Juggler
The longer it takes, the more balls there are.
> Build the wait for a circus school's timetable, which is slow and they know it.
- Another ball goes in every five seconds, so it admits it's taking ages.
- The words get more honest each time.
- After the fifth ball it stops pretending and gives you something to press.
- With reduced motion on, the balls hang still and only the count goes up.
Avoid: a clown, dropping one for a laugh, a spinner next to it.
Done: someone waits to see the fifth ball.
Also: escalating wait, circus, long wait
Stage: 460
```html
<style>
/*kit*/
/*wait*/
/*btn*/
.u-wait .u-btn { margin-top: 12px; } .u-wait h3 { min-height: 2.2em; display: grid; align-content: end; }
</style>
<section class="u-box u-wait"><svg viewBox="0 0 240 230" aria-hidden="true"><path fill="#f2542d" d="M92 226q-4-70 28-70t28 70z"/><circle cx="120" cy="132" r="22" fill="#c98a52"/><path fill="#17191c" d="M98 128q2-22 22-22t22 22q-22-10-44 0z"/><path d="M112 134h.1M128 134h.1" stroke-width="6"/><path class="arms" stroke-width="12"/><g class="balls"></g></svg><h3 role="status"></h3><button type="button" class="u-btn" hidden>Ring us instead</button></section>
<script>
const root = document.querySelector('.u-wait'), balls = root.querySelector('.balls'), arms = root.querySelector('.arms'), say = root.querySelector('h3'), button = root.querySelector('button'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, inks = ['#2f55e0', '#f8b62b', '#f78fb3', '#8ecbf5', '#fffaf0'], words = ['Won’t be long', 'Still going. That’s four', 'Right. This is silly']; let from = performance.now();
const tick = now => { const s = (now - from) / 1000, step = Math.min(2, Math.floor(s / 5)), n = 3 + step, t = still ? 0 : now / 760, high = 84 + step * 14, at = k => { const f = (t + k * 2 / n) % 2, u = f % 1, way = f < 1 ? 1 : -1; return [120 + way * (u - .5) * 116, 158 - 4 * high * u * (1 - u)]; }; balls.innerHTML = Array.from({ length: n }, (_, k) => { const [x, y] = at(k); return `<circle cx="${x}" cy="${y}" r="11" fill="${inks[k]}"/>`; }).join(''); const dip = still ? 0 : Math.sin(t * Math.PI * n / 2) * 7; arms.setAttribute('d', `M98 172Q76 188 62 ${172 + dip}M142 172q22 16 36 ${-dip}`); if (say.textContent !== words[step]) say.textContent = words[step]; button.hidden = step < 2; if (s > 22) from = now; requestAnimationFrame(tick); }; requestAnimationFrame(tick);
button.addEventListener('click', () => { button.textContent = '01632 960 118'; });
</script>
```

## Letter shuffle
The word sorts itself out while you watch.
> Build the loading screen for a daily crossword.
- The letters start in the wrong order and swap, two at a time.
- When the word's right it's ready, not before.
- You'll have guessed it before it finishes. That's the point.
- It's read out as "Setting today's crossword", not as a jumble.
Avoid: letters spinning like a fruit machine, a word nobody knows, capitals.
Done: people miss it when it's quick.
Also: anagram, scramble text, sorting letters, word loader
Stage: 360
```html
<style>
/*kit*/
.u-letters { --w: 18rem; text-align: center; } .u-letters div { position: relative; height: 54px; margin: 0 auto 16px; width: calc(var(--n) * 12.5%); } .u-letters span { position: absolute; left: calc(var(--i) * 100% / var(--n)); top: 0; width: calc(100% / var(--n) - 3px); height: 48px; display: grid; place-items: center; font-size: 1.625rem; line-height: 1; font-weight: 850; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 6px; box-shadow: inset 0 -5px #e8dcc0; transition: left .3s, top .15s, background .3s; } .u-letters .up { top: -12px; z-index: 1; } .u-letters .ok span { background: #f8b62b; box-shadow: inset 0 -5px #d9940c; }
</style>
<section class="u-box u-letters"><div aria-hidden="true"></div><h3 role="status">Setting today’s crossword</h3></section>
<script>
const words = [['patience', 'ecntaeip'], ['biscuit', 'tiubsic'], ['teapot', 'optate']], root = document.querySelector('.u-letters'), row = root.querySelector('div'), wait = ms => new Promise(done => setTimeout(done, ms));
const run = async i => { const [word, mixed] = words[i], order = [...mixed]; row.className = ''; row.style.setProperty('--n', word.length); row.innerHTML = order.map((c, k) => `<span style="--i: ${k}">${c}</span>`).join(''); const tiles = [...row.children]; await wait(900); for (let k = 0; k < word.length; k++) { if (order[k] === word[k]) continue; const j = order.indexOf(word[k], k + 1); [order[k], order[j]] = [order[j], order[k]]; [tiles[k], tiles[j]] = [tiles[j], tiles[k]]; tiles[k].className = tiles[j].className = 'up'; await wait(160); tiles.forEach((t, n) => t.style.setProperty('--i', n)); await wait(320); tiles[k].className = tiles[j].className = ''; await wait(240); } row.className = 'ok'; await wait(1900); run((i + 1) % words.length); }; run(0);
</script>
```

## Queue position
How many in front, and what to do meanwhile.
> Build the waiting room for tickets to see a very popular brass band.
- The number is people, not a percentage, and it only goes down.
- It says about how long, and how fast it's moving.
- You can do something else. The tab's own title tells you when it's you.
- When it's you, it says how long you've got to choose.
Avoid: "high demand", a place that changes if you refresh, a countdown to frighten people.
Done: people make a sandwich.
Also: waiting room, virtual queue, line, place in line
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-queue-place { overflow: hidden; } .u-queue-place .people { display: flex; gap: 4px; width: max-content; margin: 0 0 16px -20px; } .u-queue-place .people.step { translate: -48px; transition: translate .6s; } .u-queue-place img { display: block; width: 44px; border: 2px solid #17191c; border-radius: 10px 10px 0 0; border-bottom-width: 6px; } .u-queue-place .u-big { display: block; } .u-queue-place h3 { margin: 8px 0 6px; } .u-queue-place .u-btn { width: 100%; margin-top: 14px; }
</style>
<section class="u-box u-queue-place"><div class="people" aria-hidden="true"></div><b class="u-big"></b><div role="status"><h3></h3><p></p></div><button type="button" class="u-btn main" hidden>Choose seats</button></section>
<script>
/*face-js*/
const root = document.querySelector('.u-queue-place'), line = root.querySelector('.people'), big = root.querySelector('.u-big'), say = root.querySelector('h3'), more = root.querySelector('p'); let front = 214, who = 0;
line.innerHTML = Array.from({ length: 9 }, () => `<img src="${face(who++)}" alt="">`).join('');
const show = () => { const mins = Math.ceil(front / 32); big.textContent = front || 'You'; say.textContent = front ? front === 1 ? 'person in front of you' : 'people in front of you' : 'It’s your turn'; more.textContent = front ? `About ${mins} ${mins === 1 ? 'minute' : 'minutes'}. Go and do something else, the tab will say when.` : 'You’ve got ten minutes to choose. Nobody can take your place.'; document.title = front ? `${front} in front of you` : 'It’s your turn'; root.querySelector('button').hidden = front > 0; line.hidden = !front; };
const timer = setInterval(() => { front = Math.max(0, front - 5 - Math.floor(Math.random() * 14)); line.classList.add('step'); setTimeout(() => { line.classList.remove('step'); line.firstChild.remove(); line.insertAdjacentHTML('beforeend', `<img src="${face(who++)}" alt="">`); }, 640); show(); if (!front) clearInterval(timer); }, 1500); show();
</script>
```

## Stage progress
What it's doing now, and what it's done.
> Build the photo check for a passport application.
- Each stage says what's being looked at, in words you'd use.
- Finished ones say how long they took, so you can tell it's real.
- Only one thing's going at a time.
- If a stage fails it stops there and says what to do.
Avoid: "Processing", all the ticks arriving at once, jokes about hamsters.
Done: people learn why their last photo was refused.
Also: steps loader, checklist progress, pipeline, multi-step
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-stages li { display: grid; grid-template-columns: 30px 1fr auto; align-items: center; gap: 12px; min-height: 52px; border-top: 1px solid var(--u-line); } .u-stages ol { margin: 14px 0; } .u-stages li svg { width: 30px; fill: none; stroke: currentColor; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .u-stages .next { opacity: .65; } .u-stages .now { font-weight: 750; } .u-stages .now circle:last-child { stroke-dasharray: var(--p, 0) 2; rotate: -90deg; transform-origin: 50% 50%; } .u-stages .bad { color: var(--u-alert, #b0300c); font-weight: 750; }
</style>
<section class="u-box u-stages"><h3 role="status"></h3><ol></ol><button type="button" class="u-btn" hidden>Use another photo</button></section>
<script>
const stages = [['Is it sharp?', 1.4], ['Is it just you?', 1.1], ['Are your eyes open?', 1.8], ['Is the wall plain?', 2.4]], root = document.querySelector('.u-stages'), list = root.querySelector('ol'), button = root.querySelector('button'), say = root.querySelector('h3'); let at = 1, from = performance.now(), wall = false;
const show = () => { list.innerHTML = stages.map(([name, s], i) => { const fail = i === 3 && at === 4 && !wall; return `<li class="${fail ? 'bad' : i === at ? 'now' : i > at ? 'next' : ''}"><svg viewBox="0 0 32 32" aria-hidden="true">${fail ? '<path d="M8 8l16 16M24 8 8 24"/>' : i < at ? '<path d="m6 17 7 7L26 9"/>' : '<circle cx="16" cy="16" r="12" opacity=".25"/><circle cx="16" cy="16" r="12" pathLength="1"/>'.slice(0, i === at ? undefined : 47)}</svg><span>${name}</span><span>${fail ? 'No' : i < at ? `${s}s` : ''}</span></li>`; }).join(''); const over = at === 4; say.textContent = over ? wall ? 'That’ll do nicely' : 'There’s a cat on the wall' : 'Looking at your photo'; button.hidden = !over || wall; };
const tick = now => { if (at > 3) return; const p = (now - from) / 1000 / stages[at][1]; list.children[at].style.setProperty('--p', Math.min(1, p)); if (p >= 1) { at++; from = now; show(); } requestAnimationFrame(tick); }; button.addEventListener('click', () => { wall = true; at = 0; from = performance.now(); show(); requestAnimationFrame(tick); }); show(); requestAnimationFrame(tick);
</script>
```

## Time remaining
An estimate you can believe.
> Build the sending screen for a wedding film-maker who uploads from trains.
- It says "about 4 minutes", because nobody knows it's 3:47.
- It only changes its mind every couple of seconds, so it doesn't twitch.
- If the connection changes, the estimate walks there. It doesn't leap.
- How much has gone is there too, in real numbers.
Avoid: seconds ticking up as well as down, "less than a minute" for five minutes.
Done: it's right to within a cup of tea.
Also: ETA, estimate, upload time, bandwidth
Stage: 440
```html
<style>
/*kit*/
/*btn*/
.u-eta .bar { height: 26px; margin: 16px 0 10px; background: #fffaf0; border: 2px solid #17191c; border-radius: 7px; overflow: hidden; } .u-eta .bar i { display: block; height: 100%; width: var(--at); background: #2f55e0; border-right: 2px solid #17191c; } .u-eta fieldset { display: flex; gap: 6px; margin-top: 18px; } .u-eta legend { margin-bottom: 8px; font: 600 1rem/1.3 var(--u-font); letter-spacing: 0; } .u-eta .u-btn { flex: 1; --pad: 6px; }
</style>
<section class="u-box u-eta"><h3 role="status"></h3><div class="bar" role="progressbar" aria-label="Sent" aria-valuemin="0" aria-valuemax="100"><i></i></div><p></p><fieldset><legend>Where are you?</legend><button type="button" class="u-btn">Train</button><button type="button" class="u-btn">Home</button><button type="button" class="u-btn">Office</button></fieldset></section>
<script>
const speeds = [.9, 6, 26], all = 1840, root = document.querySelector('.u-eta'), say = root.querySelector('h3'), bar = root.querySelector('.bar'), buttons = [...root.querySelectorAll('button')]; let place = 1, sent = 410, usual = speeds[1], beat = 0;
const words = s => s > 5400 ? `About ${Math.round(s / 3600)} hours` : s > 3000 ? 'About an hour' : s > 90 ? `About ${Math.round(s / 60)} minutes` : s > 40 ? 'About a minute' : s > 12 ? 'Less than a minute' : s > 0 ? 'A few seconds' : 'It’s there';
const show = () => { say.textContent = words((all - sent) / usual); }, step = () => { const now = speeds[place] * (.7 + Math.random() * .6); sent = Math.min(all, sent + now * .5); usual += (now - usual) * .14; bar.style.setProperty('--at', `${sent / all * 100}%`); bar.setAttribute('aria-valuenow', Math.round(sent / all * 100)); root.querySelector('p').textContent = `${Math.round(sent).toLocaleString('en-GB')} of 1,840 MB sent`; if (++beat % 4 === 0 || sent >= all) show(); if (sent >= all) setTimeout(() => { sent = 0; }, 3000); };
buttons.forEach((b, i) => { b.ariaPressed = i === place; b.addEventListener('click', () => { place = i; buttons.forEach((o, k) => { o.ariaPressed = k === i; }); }); }); setInterval(step, 500); step(); show();
</script>
```

## Slow notice
It knows it's being slow, and says so.
> Build the slow-connection handling for a village hall's booking page.
- For three seconds it says nothing's wrong. Then it owns up.
- After eight it gives you a way out, and keeps trying anyway.
- It says whose fault it is, if it knows.
- "Email me when it's done" really lets you leave.
Avoid: an error after ten seconds, a spinner that never explains, "Hang tight!"
Done: people leave their email, not in a huff.
Also: long wait, timeout warning, taking longer than usual, slow network
Stage: 440
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-snail { --w: 19rem; } .u-snail svg { overflow: visible; margin-bottom: 14px; } .u-snail .snail { translate: var(--x) 0; } .u-snail h3 { min-height: 2.2em; } .u-snail .ways { display: grid; gap: 8px; margin-top: 12px; min-height: 96px; align-content: start; }
</style>
<section class="u-box u-snail"><svg viewBox="0 0 300 90" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path stroke="#cfd4da" stroke-width="9" class="trail" d="M4 80h40"/><path d="M2 85h296"/><g class="snail"><path fill="#e8b45c" d="M4 82q30-2 34-14h34q8-6 8-26 0-10 10-10t10 12q-2 38-30 38z"/><path d="M86 34 80 18M94 34l6-16"/><circle cx="42" cy="48" r="27" fill="#f2542d"/><path d="M42 48q0-10 9-8 11 4 7 16-6 13-20 9-16-6-11-23"/></g></svg><h3 role="status"></h3><div class="ways"></div></section>
<script>
const root = document.querySelector('.u-snail'), snail = root.querySelector('.snail'), trail = root.querySelector('.trail'), say = root.querySelector('h3'), ways = root.querySelector('.ways'); let from = performance.now(), was = -1, left = false;
const step = i => { was = i; say.textContent = ['Fetching the diary', 'It’s being slow. That’s us, not you', 'This isn’t like it. We’re still trying'][i]; ways.innerHTML = i === 2 ? '<button type="button" class="u-btn main">Email me when it’s done</button><button type="button" class="u-btn">I’ll wait</button>' : ''; };
const tick = now => { const s = (now - from) / 1000, i = s < 3 ? 0 : s < 8 ? 1 : 2, x = Math.min(196, s * 9); snail.style.setProperty('--x', `${x}px`); trail.setAttribute('d', `M4 80h${x + 10}`); if (i !== was && !left) step(i); requestAnimationFrame(tick); };
ways.addEventListener('click', event => { if (event.target.matches('.main')) { left = true; say.textContent = 'Off you go. We’ll email the minute it’s here'; ways.innerHTML = '<button type="button" class="u-btn">Start again</button>'; } else if (event.target.matches('button')) { left = false; from = performance.now(); was = -1; } }); requestAnimationFrame(tick);
</script>
```

## Loading tip
One useful thing, and time to read it.
> Build the loading screen for a farm game people play on the bus.
- One tip at a time, and it stays until you've read it.
- When the game's ready it waits for you to press. It doesn't snatch the tip away.
- You can ask for another.
- They're things you'd really want to know.
Avoid: tips that swap every two seconds, "Did you know?", telling people to press the jump button to jump.
Done: somebody learns about goats.
Also: hint, did you know, interstitial, tips and tricks
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-tipcard { --w: 19rem; } .u-tipcard .card { min-height: 220px; padding: 18px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px 12px 0 0; } .u-tipcard .card svg { width: 92px; margin-bottom: 14px; } .u-tipcard .bar { height: 14px; background: #fff; border: 2px solid #17191c; border-top: 0; border-radius: 0 0 12px 12px; overflow: hidden; } .u-tipcard .bar i { display: block; height: 100%; width: var(--at); background: #f2542d; } .u-tipcard footer { display: flex; gap: 8px; margin-top: 14px; } .u-tipcard .main { flex: 1; }
</style>
<section class="u-box u-tipcard"><div class="card" role="status"></div><div class="bar" aria-hidden="true"><i></i></div><footer><button type="button" class="u-btn main"></button><button type="button" class="u-btn">Another tip</button></footer></section>
<script>
const tips = [['Goats eat the washing', 'Hang it on the high line, or they’ll have your socks by morning.', '<path fill="#fff" d="M24 60V34q0-8 10-8h26q10-14 20-12l-2 10 8 6-4 8-12 2v20"/><path d="M34 60V44M62 60V44M72 14q-2-10-12-10"/>'], ['Rain’s free', 'Put a barrel under each roof and you’ll never carry water again.', '<path fill="#8ecbf5" d="M22 30h48l-4 34H26z"/><path d="M20 42h52M22 54h48M34 6v10M46 2v12M58 6v10"/>'], ['Sell eggs on a Friday', 'The baker pays double, because of the weekend.', '<path fill="#f8b62b" d="M46 6q18 14 18 34a18 18 0 0 1-36 0q0-20 18-34z"/><path d="M14 62h64"/>']], root = document.querySelector('.u-tipcard'), card = root.querySelector('.card'), [play, more] = root.querySelectorAll('button'); let i = 0, p = .3;
const tip = () => { const [name, text, art] = tips[i]; card.innerHTML = `<svg viewBox="0 0 92 68" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${art}</svg><h3>${name}</h3><p>${text}</p>`; }, show = () => { root.style.setProperty('--at', `${p * 100}%`); play.disabled = p < 1; play.textContent = p < 1 ? 'Nearly there' : 'Play, when you’re ready'; };
more.addEventListener('click', () => { i = (i + 1) % tips.length; tip(); }); const load = () => { p = Math.min(1, p + .012); show(); if (p < 1) setTimeout(load, 90); }; play.addEventListener('click', () => { p = 0; load(); }); tip(); load();
</script>
```

## Background job
Carry on. It'll be here when it's done.
> Build the album export for a photo site, which takes about four minutes.
- One press tucks it in the corner, and you get your page back.
- The corner still says what it is and how far it's got.
- When it's done it says so there. It doesn't jump in front of you.
- You can open it up again and stop it.
Avoid: a box that won't let you do anything, a done message that vanishes.
Done: the captions get written while it works.
Also: minimise progress, background task, export, job status
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-behind { --w: 28rem; } .u-behind .page { position: relative; height: 340px; padding: 18px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; overflow: hidden; } .u-behind .u-field { color: inherit; } .u-behind textarea { height: 150px; margin-top: 6px; } .u-behind .job { position: absolute; right: 14px; bottom: 14px; width: calc(100% - 28px); height: 212px; padding: 20px; background: #fff; border: 2px solid #17191c; border-radius: 12px; box-shadow: 4px 5px 0 #17191c; overflow: hidden; transition: width .3s, height .3s, padding .3s; } .u-behind .small { width: 246px; height: 66px; padding: 9px 12px; } .u-behind .small .full, .u-behind .job:not(.small) .tiny { display: none; } .u-behind .bar { height: 12px; margin: 14px 0; border: 2px solid #17191c; border-radius: 5px; overflow: hidden; } .u-behind .bar i { display: block; height: 100%; width: var(--at); background: #16794a; } .u-behind .tiny { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-weight: 650; line-height: 1.2; } .u-behind .tiny .u-btn { flex: none; --pad: 12px; } .u-behind footer { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; } @media (max-width: 28rem) { .u-behind .job:not(.small) { height: 278px; } }
</style>
<section class="u-box u-behind"><div class="page"><label class="u-field"><span class="u-label">What’s happening in this one?</span><textarea class="u-input">Dad, about to sit on the cake.</textarea></label><div class="job"><div class="full"><h3>Making your album</h3><div class="bar"><i></i></div><p></p><footer><button type="button" class="u-btn main">Carry on without me</button><button type="button" class="u-btn stop">Stop</button></footer></div><div class="tiny" role="status"><span></span><button type="button" class="u-btn"></button></div></div></div></section>
<script>
const root = document.querySelector('.u-behind'), job = root.querySelector('.job'), box = root.querySelector('textarea'), tiny = root.querySelector('.tiny'), open = tiny.querySelector('button'); let done = 61;
const show = () => { root.style.setProperty('--at', `${done / 212 * 100}%`); const over = done >= 212; root.querySelector('.full h3').textContent = over ? 'Your album’s ready' : 'Making your album'; root.querySelector('.full p').textContent = over ? '212 photos, 48 pages.' : `${done} of 212 photos. About ${Math.max(1, Math.ceil((212 - done) / 60))} more minutes.`; tiny.querySelector('span').textContent = over ? 'Album’s ready' : `Album: ${done} of 212`; open.textContent = over ? 'Look' : 'Show'; };
const small = on => { job.classList.toggle('small', on); (on ? box : root.querySelector('.main')).focus({ preventScroll: true }); }; root.querySelector('.main').addEventListener('click', () => small(true)); open.addEventListener('click', () => small(false)); root.querySelector('.stop').addEventListener('click', () => { done = 0; job.hidden = true; box.focus(); setTimeout(() => { job.hidden = false; job.classList.add('small'); }, 2500); }); setInterval(() => { if (job.hidden) return; done = Math.min(212, done + 3); show(); }, 500); show();
</script>
```
