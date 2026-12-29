---
title: Website effects
order: 2
intro: Ten showpiece effects. Each one can carry a page by itself, so use one and keep everything around it plain.
credit: Ideas from a reel by @arshan.adili
ink: ink
cover: pond-ripple 760
stage: half 380
bleed: yes
---

```html base
<style>
.fx { position: relative; box-sizing: border-box; height: 400px; overflow: hidden; font: 1rem/1.5 var(--u-font); color: var(--u-ink); background: var(--u-panel); }
.fx h3 { margin: 0; font-size: clamp(1.75rem, 6vw, 3rem); font-weight: 700; line-height: 1.05; letter-spacing: -.03em; }
.fx button { min-height: 44px; padding: 0 16px; font: 600 1rem/1 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-control); cursor: pointer; }
.fx :focus-visible, .fx:focus-visible { outline: 3px solid var(--u-mark); outline-offset: -3px; }
</style>
```

## Glass shatter
A pane breaks where you press and shows what's behind it.
> Build a glass pane that shatters from the point where it is pressed and reveals the message behind it.
- Cracks spread from the press as uneven wedges in rings. The pieces fall with gravity, each with a slight spin.
- The nearest pieces move first. It is over in about a second.
- A button does the same for keyboard users, and puts the glass back.
Avoid: sound, shaking the screen, breaking the glass without being asked.
Done: before the first piece moves, the shards fit together with no gaps.
```html
<style>
.behind { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 8px; padding: 24px; text-align: center; }
.pane { position: absolute; inset: 0; cursor: pointer; }
.pane i { position: absolute; inset: 0; background: linear-gradient(115deg, #b9c9d8 0 30%, #cddae5 30% 42%, #b9c9d8 42% 60%, #c6d4e0 60%); }
.fx .again { position: absolute; left: 16px; bottom: 16px; }
</style>
<div class="fx">
  <div class="behind"><h3>Sale starts at midnight</h3><p>Members get in an hour early.</p></div>
  <div class="pane"></div>
  <button class="again" type="button">Break the glass</button>
</div>
<script>
{
  const pane = document.querySelector('.pane'), button = document.querySelector('.again');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let whole = true;
  const reset = () => { pane.innerHTML = '<i></i>'; pane.hidden = false; whole = true; button.textContent = 'Break the glass'; };
  const shatter = (px, py) => {
    whole = false;
    button.textContent = 'Put the glass back';
    if (still.matches) { pane.hidden = true; return; }
    const spokes = 13, reach = Math.hypot(pane.clientWidth, pane.clientHeight) * 1.2;
    const angles = Array.from({ length: spokes }, (_, i) => (i + Math.random() * .7) / spokes * Math.PI * 2);
    const rings = [0, .08, .2, .42, 1].map(r => angles.map(() => r === 0 || r === 1 ? r * reach : r * reach * (.8 + Math.random() * .4)));
    const point = (r, s) => `${px + Math.cos(angles[s % spokes]) * rings[r][s % spokes]}px ${py + Math.sin(angles[s % spokes]) * rings[r][s % spokes]}px`;
    pane.replaceChildren();
    for (let r = 0; r < 4; r++) for (let s = 0; s < spokes; s++) {
      const shard = document.createElement('i'), angle = angles[s];
      shard.style.clipPath = `polygon(${point(r, s)}, ${point(r + 1, s)}, ${point(r + 1, s + 1)}, ${point(r, s + 1)})`;
      shard.style.transformOrigin = `${px + Math.cos(angle) * rings[r + 1][s] * .7}px ${py + Math.sin(angle) * rings[r + 1][s] * .7}px`;
      pane.append(shard);
      shard.animate([
        { transform: 'none' },
        { transform: `translate(${Math.cos(angle) * 60}px, ${pane.clientHeight * 1.5}px) rotate(${(Math.random() - .5) * 90}deg)` },
      ], { duration: 900, delay: 80 + r * 90 + Math.random() * 80, easing: 'cubic-bezier(.5, 0, .9, .6)', fill: 'forwards' });
    }
  };
  pane.addEventListener('click', event => {
    const box = pane.getBoundingClientRect();
    if (whole) shatter(event.clientX - box.left, event.clientY - box.top);
  });
  button.addEventListener('click', () => whole ? shatter(pane.clientWidth / 2, pane.clientHeight / 2) : reset());
  reset();
}
</script>
```

## Silk page
The page surface folds like cloth under the pointer.
> Build a hero background that looks like a sheet of silk and moves with the pointer.
- Draw soft folds as light and shadow on a small canvas, stretched to fill the hero. One colour, lit from one side.
- The folds drift slowly. Near the pointer the cloth lifts and the light changes.
- Pause the drawing when it is off screen. With reduced motion, draw one still frame.
Avoid: several hues, sharp ridges, moving the text along with the cloth.
Done: it reads as fabric in a still screenshot, and the headline keeps its contrast everywhere.
```html
<style>
.silk canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.silk h3 { position: absolute; left: 32px; bottom: 32px; max-width: 12ch; color: #fff; }
</style>
<div class="fx silk"><canvas width="180" height="100" aria-hidden="true"></canvas><h3>Bed linen, woven in Porto</h3></div>
<script>
{
  const area = document.querySelector('.silk'), canvas = area.querySelector('canvas'), ctx = canvas.getContext('2d');
  const { width: W, height: H } = canvas, image = ctx.createImageData(W, H);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let mx = 120, my = 40, tx = 120, ty = 40, visible = true;
  const height = (x, y, t) => {
    const near = Math.exp(-((x - mx) ** 2 + (y - my) ** 2) / 700);
    return Math.sin(x * .07 + y * .05 + t + Math.sin(y * .06 - t * .6) * 1.6) * 3 + Math.sin(x * .03 - y * .09 + t * .5) * 3 + near * 7;
  };
  const draw = time => {
    const t = time / 2600;
    mx += (tx - mx) * .08; my += (ty - my) * .08;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const slope = (height(x + 1, y, t) - height(x, y, t)) * 1.3 + (height(x, y + 1, t) - height(x, y, t)) * .8;
      const light = Math.max(0, Math.min(1, .38 + slope * .62)) ** 1.4, i = (y * W + x) * 4;
      image.data[i] = 24 + light * 95; image.data[i + 1] = 52 + light * 98; image.data[i + 2] = 92 + light * 100; image.data[i + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    if (visible && !still.matches) requestAnimationFrame(draw);
  };
  area.addEventListener('pointermove', event => {
    const box = area.getBoundingClientRect();
    tx = (event.clientX - box.left) / box.width * W; ty = (event.clientY - box.top) / box.height * H;
  });
  new IntersectionObserver(([entry]) => {
    const start = entry.isIntersecting && !visible;
    visible = entry.isIntersecting;
    if (start && !still.matches) requestAnimationFrame(draw);
  }).observe(area);
  requestAnimationFrame(draw);
}
</script>
```

## Flashlight mode
Turn the lights off and look around with a torch.
> Build a switch that darkens a page and lights only the area around the pointer.
- The lights start on, so everything is readable by default. A labelled button turns them off and on.
- In the dark, a soft circle follows the pointer or finger. Arrow keys move it too.
- Links and buttons still work in the dark.
Avoid: starting in the dark, hiding anything people need, a hard-edged circle.
Done: the page can be used fully without ever finding the torch.
```html
<style>
.torch { padding: 28px; }
.torch ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: 16px; margin: 28px 0; padding: 0; list-style: none; }
.torch li { padding-top: 10px; border-top: 1px solid var(--u-edge); }
.torch b { display: block; }
.dark { position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .3s; background: radial-gradient(circle 130px at var(--x, 50%) var(--y, 40%), transparent 30%, #0c0e12f5 100%); }
.torch.off .dark { opacity: 1; }
.torch.off { touch-action: none; }
.fx .lights { position: absolute; left: 28px; bottom: 24px; z-index: 1; }
</style>
<div class="fx torch">
  <h3>The cellar list</h3>
  <ul><li><b>Bairrada, 2015</b>Baga, still firm</li><li><b>Etna Rosso, 2018</b>Smoke and cherry</li><li><b>Jura, 2016</b>Walnut, sea salt</li></ul>
  <div class="dark" aria-hidden="true"></div>
  <button class="lights" type="button" aria-pressed="false">Lights off</button>
</div>
<script>
{
  const room = document.querySelector('.torch'), button = room.querySelector('.lights');
  let x = room.clientWidth / 2, y = 150;
  const aim = () => { room.style.setProperty('--x', `${x}px`); room.style.setProperty('--y', `${y}px`); };
  room.addEventListener('pointermove', event => {
    const box = room.getBoundingClientRect();
    x = event.clientX - box.left; y = event.clientY - box.top; aim();
  });
  button.addEventListener('click', () => button.setAttribute('aria-pressed', room.classList.toggle('off')));
  button.addEventListener('keydown', event => {
    const step = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[event.key];
    if (!step || !room.classList.contains('off')) return;
    event.preventDefault();
    x += step[0]; y += step[1]; aim();
  });
  aim();
}
</script>
```

## Pour scroll
Scrolling fills the glass.
> Build a section where scrolling pours a drink, with the glass staying in view beside the text.
- The glass is pinned while the steps scroll past. Its level follows scroll position exactly, both up and down.
- The surface has a small wave that calms when scrolling stops.
- The text makes sense without the glass.
Avoid: taking over the scroll wheel, playing on a timer, splashes.
Done: stop anywhere and the level matches how far through the steps you are.
```html
<style>
.pour { overflow-y: auto; }
.pour section { display: grid; grid-template-columns: 1fr minmax(110px, 38%); padding: 0 28px; }
.pour article { height: 320px; padding-top: 110px; }
.pour svg { position: sticky; top: 50px; width: 100%; max-width: 170px; height: 300px; justify-self: center; }
</style>
<div class="fx pour" tabindex="0" role="region" aria-label="How to make cold brew, scroll to read">
  <section>
    <div><article><h3>Grind coarse</h3><p>Eighty grams, like sea salt.</p></article><article><h3>Add cold water</h3><p>One litre, poured slowly.</p></article><article><h3>Wait 16 hours</h3><p>In the fridge, covered.</p></article></div>
    <svg viewBox="0 0 120 220" role="img" aria-label="A glass filling with coffee">
      <clipPath id="cup"><path d="M12 8h96l-12 200a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6z"/></clipPath>
      <path id="liquid" clip-path="url(#cup)" fill="#4a2c1d"/>
      <path d="M12 8h96l-12 200a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6z" fill="none" stroke="#16181d" stroke-width="3"/>
    </svg>
  </section>
</div>
<script>
{
  const view = document.querySelector('.pour'), liquid = document.getElementById('liquid');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let wave = 0, last = 0, running = false;
  const draw = time => {
    const level = 206 - view.scrollTop / (view.scrollHeight - view.clientHeight) * 176;
    let d = `M0 ${level}`;
    for (let x = 0; x <= 120; x += 6) d += `L${x} ${level + Math.sin(x * .09 + time / 130) * wave}`;
    liquid.setAttribute('d', `${d}V220H0Z`);
    wave *= .95;
    running = wave > .1;
    if (running) requestAnimationFrame(draw);
  };
  view.addEventListener('scroll', () => {
    if (!still.matches) wave = Math.min(6, wave + Math.abs(view.scrollTop - last) * .08);
    last = view.scrollTop;
    if (!running) { running = true; requestAnimationFrame(draw); }
  });
  draw(0);
}
</script>
```

## Pond ripple
Touch the water and rings spread, cross and fade.
> Build a water surface that ripples where it is touched.
- Simulate the surface with a height grid, so rings really cross and bounce off the edges.
- Pressing makes a large ripple. Moving the pointer leaves small ones.
- The pebbles under the water bend as rings pass. Stop the loop once the water is still.
Avoid: expanding CSS circles, ripples that start by themselves, a surface that never settles.
Done: two drops make rings that pass through each other.
```html
<style>
.pond { cursor: pointer; touch-action: pan-y; }
.pond canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.pond h3 { position: absolute; left: 32px; top: 32px; max-width: 12ch; color: #fff; pointer-events: none; }
</style>
<div class="fx pond"><canvas width="240" height="130" aria-hidden="true"></canvas><h3>Swim in the lake until October</h3></div>
<script>
{
  const area = document.querySelector('.pond'), canvas = area.querySelector('canvas'), ctx = canvas.getContext('2d');
  const { width: W, height: H } = canvas, still = matchMedia('(prefers-reduced-motion: reduce)');
  // The pond bed: pebbles under blue-green water.
  ctx.fillStyle = '#1d4a52'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = `hsl(${170 + Math.random() * 30} 25% ${18 + Math.random() * 20}%)`;
    ctx.beginPath(); ctx.ellipse(Math.random() * W, Math.random() * H, 3 + Math.random() * 6, 2 + Math.random() * 4, Math.random() * 3, 0, 7); ctx.fill();
  }
  const bed = ctx.getImageData(0, 0, W, H).data, out = ctx.createImageData(W, H);
  let now = new Float32Array(W * H), old = new Float32Array(W * H), running = false;
  const step = () => {
    let energy = 0;
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      old[i] = ((now[i - 1] + now[i + 1] + now[i - W] + now[i + W]) / 2 - old[i]) * .982;
      energy += Math.abs(old[i]);
    }
    [now, old] = [old, now];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, dx = (now[i + 1] ?? 0) - (now[i - 1] ?? 0), dy = (now[i + W] ?? 0) - (now[i - W] ?? 0);
      const sx = Math.max(0, Math.min(W - 1, x + dx | 0)), sy = Math.max(0, Math.min(H - 1, y + dy | 0)), from = (sy * W + sx) * 4;
      for (let c = 0; c < 3; c++) out.data[i * 4 + c] = bed[from + c] + (dx + dy) * 5;
      out.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(out, 0, 0);
    running = energy > 40;
    if (running) requestAnimationFrame(step);
  };
  const drop = (event, size, force) => {
    if (still.matches) return;
    const box = area.getBoundingClientRect();
    const cx = (event.clientX - box.left) / box.width * W | 0, cy = (event.clientY - box.top) / box.height * H | 0;
    for (let y = -size; y <= size; y++) for (let x = -size; x <= size; x++) {
      const px = cx + x, py = cy + y;
      if (x * x + y * y <= size * size && px > 0 && py > 0 && px < W - 1 && py < H - 1) now[py * W + px] -= force;
    }
    if (!running) { running = true; requestAnimationFrame(step); }
  };
  area.addEventListener('pointerdown', event => drop(event, 4, 14));
  area.addEventListener('pointermove', event => drop(event, 2, 2));
}
</script>
```

## Photo trail
Photos drop behind the pointer as it moves.
> Build a hero where moving the pointer leaves a trail of photos.
- A new photo appears every 70px of travel, at the pointer, in a fixed order. Each fades after about 700ms.
- Never more than eight on screen. The headline stays on top and readable.
- Touch, keyboard and reduced motion get the same photos as a plain row.
Avoid: random rotation over 6 degrees, photos over links, loading images only when they are needed.
Done: a slow movement shows each photo clearly, and a fast one never piles up.
```html
<style>
.trail h3 { position: absolute; z-index: 1; left: 32px; top: 32px; max-width: 12ch; pointer-events: none; }
.shots { position: absolute; left: 32px; bottom: 24px; display: flex; gap: 10px; margin: 0; padding: 0; list-style: none; }
.shot { width: 92px; height: 116px; border-radius: 3px; }
.trail > .shot { position: absolute; width: 120px; height: 150px; margin: -75px 0 0 -60px; pointer-events: none; }
</style>
<div class="fx trail">
  <h3>Six days in the Azores</h3>
  <!-- Replace each one with <img class="shot">. -->
  <ul class="shots" aria-label="Photos from the trip">
    <li class="shot" style="background: linear-gradient(#9cc3dc 45%, #2c5f6e 45%)"></li>
    <li class="shot" style="background: radial-gradient(circle at 60% 35%, #f6d58a 14%, transparent 15%), linear-gradient(#e08a5b 60%, #3d2f4a 60%)"></li>
    <li class="shot" style="background: linear-gradient(160deg, transparent 50%, #28503a 50%), linear-gradient(200deg, #6f9b6a 45%, #cfe0dd 45%)"></li>
    <li class="shot" style="background: radial-gradient(ellipse at 50% 70%, #3f7f8c 34%, transparent 35%), #64784b"></li>
  </ul>
</div>
<script>
{
  const area = document.querySelector('.trail'), shots = [...area.querySelectorAll('.shot')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let last = null, next = 0;
  area.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || still.matches) return;
    const box = area.getBoundingClientRect(), x = event.clientX - box.left, y = event.clientY - box.top;
    if (last && Math.hypot(x - last.x, y - last.y) < 70) return;
    last = { x, y };
    const trail = area.querySelectorAll(':scope > .shot');
    if (trail.length >= 8) trail[0].remove();
    const shot = document.createElement('div');
    shot.className = 'shot';
    shot.style.cssText += `${shots[next % shots.length].style.cssText};left:${x}px;top:${y}px`;
    const turn = [-4, 3, -2, 5][next++ % 4];
    area.append(shot);
    shot.animate([
      { transform: `scale(.7) rotate(${turn}deg)`, opacity: 0 }, { transform: `rotate(${turn}deg)`, opacity: 1, offset: .2 },
      { transform: `rotate(${turn}deg)`, opacity: 1, offset: .7 }, { transform: `scale(.95) rotate(${turn}deg)`, opacity: 0 },
    ], { duration: 900, easing: 'ease-out' }).finished.then(() => shot.remove(), () => {});
  });
}
</script>
```

## Sunset scroll
The sun goes down as you read.
> Build a story section whose sky moves from afternoon to night as the reader scrolls.
- Sky colour, sun position and stars all follow scroll position, in both directions.
- Text colour changes with the sky, so contrast holds at every point.
- It works by scrolling normally, with nothing locked.
Avoid: purple skies, clouds drifting on a timer, text that fades in.
Done: stop at any point and the scene looks intended and the text is easy to read.
```html
<style>
.sunset { overflow-y: auto; }
.sky { position: sticky; top: 0; height: 400px; margin-bottom: -400px; overflow: hidden; }
.sky i { position: absolute; left: 68%; width: 76px; height: 76px; border-radius: 50%; }
.sky b { position: absolute; inset: 0; background: radial-gradient(1px 1px at 20% 20%, #fff 99%, transparent), radial-gradient(1.5px 1.5px at 45% 12%, #fff 99%, transparent), radial-gradient(1px 1px at 62% 30%, #fff 99%, transparent), radial-gradient(1.5px 1.5px at 82% 18%, #fff 99%, transparent), radial-gradient(1px 1px at 33% 38%, #fff 99%, transparent); }
.sky svg { position: absolute; bottom: 0; width: 100%; height: 90px; }
.sunset article { position: relative; height: 400px; padding: 40px 32px; }
.sunset p { max-width: 20rem; }
</style>
<div class="fx sunset" tabindex="0" role="region" aria-label="An evening at the refuge, scroll to read">
  <div class="sky" aria-hidden="true"><b></b><i></i><svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 20V12L14 5l12 7 16-10 15 11 12-6 14 8 17-9v12z" fill="#14202b"/></svg></div>
  <article><h3>5 pm</h3><p>The last walkers come in and hang their boots by the stove.</p></article>
  <article><h3>8 pm</h3><p>Soup, bread, and the light going off the ridge.</p></article>
  <article><h3>10 pm</h3><p>Lamps out. The generator stops and you can hear the river.</p></article>
</div>
<script>
{
  const view = document.querySelector('.sunset'), sky = view.querySelector('.sky');
  const stops = [
    { top: [126, 178, 214], low: [214, 232, 240], sun: [255, 244, 200] },
    { top: [70, 92, 128], low: [240, 158, 98], sun: [255, 190, 90] },
    { top: [10, 17, 30], low: [28, 44, 66], sun: [220, 90, 50] },
  ];
  const paint = () => {
    const p = view.scrollTop / (view.scrollHeight - view.clientHeight) * 2, i = Math.min(1, Math.floor(p)), f = p - i;
    const mix = key => `rgb(${stops[i][key].map((v, n) => v + (stops[i + 1][key][n] - v) * f)})`;
    sky.style.background = `linear-gradient(${mix('top')}, ${mix('low')})`;
    const sun = sky.querySelector('i');
    sun.style.background = mix('sun');
    sun.style.top = `${40 + p * 170}px`;
    sky.querySelector('b').style.opacity = Math.max(0, p - 1.2) * 1.2;
    view.style.color = p < .45 ? '#16181d' : '#fff';
  };
  view.addEventListener('scroll', paint, { passive: true });
  paint();
}
</script>
```

## Follow text
Words trail behind the pointer, one letter after another.
> Build a short phrase that follows the pointer like a ribbon.
- Each letter chases the one in front of it, so the phrase bends through every turn.
- At rest the letters settle into a straight, readable line beside the pointer.
- The phrase also appears as normal text on the page. The trailing copy is hidden from screen readers.
Avoid: more than about 20 letters, covering links, running it on touch screens.
Done: stop moving and the phrase can be read within half a second.
```html
<style>
.follow p { position: absolute; left: 32px; bottom: 24px; margin: 0; }
.follow h3 { position: absolute; left: 32px; top: 32px; max-width: 14ch; }
.follow i { position: absolute; left: 0; top: 0; font: 700 1.25rem/1 var(--u-font); color: var(--u-accent); opacity: 0; pointer-events: none; transition: opacity .2s; }
.follow.on i { opacity: 1; }
</style>
<div class="fx follow"><h3>The late show at the Rex</h3><p>Doors open at nine</p></div>
<script>
{
  const area = document.querySelector('.follow'), still = matchMedia('(prefers-reduced-motion: reduce)');
  const letters = [...'Doors open at nine'].map(text => {
    const el = document.createElement('i');
    el.textContent = text; el.ariaHidden = 'true';
    area.append(el);
    return { el, x: 0, y: 0, w: Math.max(6, el.offsetWidth) };
  });
  let mouse = { x: 0, y: 0 }, running = false;
  const step = () => {
    let far = 0, x = mouse.x + 18, y = mouse.y - 8;
    letters.forEach((letter, i) => {
      // Aim for the place just after the letter in front.
      const pull = i ? .42 : .3;
      letter.x += (x - letter.x) * pull; letter.y += (y - letter.y) * pull;
      far = Math.max(far, Math.abs(x - letter.x) + Math.abs(y - letter.y));
      letter.el.style.transform = `translate(${letter.x}px, ${letter.y}px)`;
      x = letter.x + letter.w + 1; y = letter.y;
    });
    running = far > .1;
    if (running) requestAnimationFrame(step);
  };
  area.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || still.matches) return;
    const box = area.getBoundingClientRect();
    mouse = { x: event.clientX - box.left, y: event.clientY - box.top };
    area.classList.add('on');
    if (!running) { running = true; requestAnimationFrame(step); }
  });
  area.addEventListener('pointerleave', () => area.classList.remove('on'));
}
</script>
```

## Book flip
Pages turn on a spine, with a front and a back.
> Build a small book whose pages turn in 3D.
- Pages rotate around the centre spine. Each has a different front and back, and the order stays right in both directions.
- Turning takes 700ms, with a shadow that deepens as the page stands up.
- "Previous" and "Next" buttons drive it, and are disabled at the ends. Hidden pages can't be reached by screen readers.
Avoid: page-turn sounds, dragging as the only way to turn, curling corners.
Done: turn forwards and back quickly, and no page ever shows through another.
```html
<style>
.book { display: grid; place-content: center; justify-items: center; gap: 20px; perspective: 1400px; }
.leaves { position: relative; width: min(440px, 88vw); height: 270px; transform-style: preserve-3d; }
.leaf { position: absolute; left: 50%; width: 50%; height: 100%; transform-origin: left; transform-style: preserve-3d; transition: transform .7s cubic-bezier(.4, 0, .2, 1); }
.leaf.turned { transform: rotateY(-180deg); }
.side { color: #17191c; position: absolute; inset: 0; box-sizing: border-box; padding: 24px; overflow: hidden; backface-visibility: hidden; background: #fffefb; border: 1px solid var(--u-line); box-shadow: inset 14px 0 18px -14px rgb(22 24 29 / .3); }
.side + .side { transform: rotateY(180deg); box-shadow: inset -14px 0 18px -14px rgb(22 24 29 / .3); }
.side h3 { font-size: 1.375rem; }
.cover { color: var(--u-on-accent); background: var(--u-accent); }
.turns { display: flex; gap: 8px; }
.fx button:disabled { color: var(--u-muted); background: var(--u-panel); cursor: default; }
@media (prefers-reduced-motion: reduce) { .leaf { transition: none; } }
</style>
<div class="fx book">
  <div class="leaves">
    <div class="leaf"><div class="side cover"><h3>Field notes on moss</h3></div><div class="side"><h3>Where to look</h3><p>North walls, old roofs, the shady side of a drain.</p></div></div>
    <div class="leaf"><div class="side"><h3>Silver moss</h3><p>Grows in pavement cracks. Pale tips when dry.</p></div><div class="side"><h3>Cushion moss</h3><p>Round tufts on stone, soft as felt.</p></div></div>
    <div class="leaf"><div class="side"><h3>Feather moss</h3><p>Flat fronds on damp logs.</p></div><div class="side cover"><h3>Drawn by Ana Reis</h3></div></div>
  </div>
  <div class="turns"><button type="button">Previous</button><button type="button">Next</button></div>
</div>
<script>
{
  const leaves = [...document.querySelectorAll('.leaf')], [back, next] = document.querySelectorAll('.turns button');
  let turned = 0;
  const show = () => {
    leaves.forEach((leaf, i) => {
      leaf.classList.toggle('turned', i < turned);
      // The stack order flips with the page. The small lift keeps faces from touching.
      leaf.style.zIndex = i < turned ? i : leaves.length - i;
      leaf.style.translate = `0 0 ${i < turned ? i : leaves.length - i}px`;
      leaf.children[0].inert = i !== turned;
      leaf.children[1].inert = i !== turned - 1;
    });
    back.disabled = turned === 0;
    next.disabled = turned === leaves.length;
  };
  back.addEventListener('click', () => { turned--; show(); });
  next.addEventListener('click', () => { turned++; show(); });
  show();
}
</script>
```

## Liquid glass
A clear lens bends whatever is behind it.
> Build a glass lens that refracts the page behind it and can be dragged around.
- The middle is clear. Near the rim the background bends inwards, as it does through a thick drop.
- Use an SVG displacement map as the backdrop filter. Where that isn't supported, fall back to a light blur.
- It can be dragged, or moved with the arrow keys. Text on or under it stays readable.
Avoid: frosted panels everywhere, a rainbow rim, glass on a plain background with nothing to bend.
Done: straight lines behind the lens visibly curve at its edge.
```html
<style>
.liquid { background: repeating-linear-gradient(90deg, #0003 0 1px, transparent 1px 28px), radial-gradient(circle at 75% 30%, #f2b84b 0 17%, transparent 17.3%), radial-gradient(circle at 88% 85%, #1f5f5b 0 26%, transparent 26.3%), #e9634a; }
.liquid h3 { padding: 32px; max-width: 9ch; font-size: clamp(2.25rem, 9vw, 4.5rem); color: #1b1110; }
.fx .lens { position: absolute; left: 0; top: 0; width: 170px; height: 170px; padding: 0; background: #ffffff14; border: 0; border-radius: 50%; cursor: grab; touch-action: none; -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); box-shadow: inset 0 0 0 1px #ffffff80, inset 6px 8px 14px #ffffff59, inset -6px -8px 16px #0000002e, 0 8px 24px #00000033; }
.fx .lens:active { cursor: grabbing; }
</style>
<div class="fx liquid">
  <h3>Fruit, frozen today</h3>
  <button class="lens" type="button" aria-label="Glass lens. Drag it, or use the arrow keys."></button>
  <svg width="0" height="0" aria-hidden="true"><filter id="bend" x="0" y="0" width="170" height="170" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage id="map" x="0" y="0" width="170" height="170" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="90" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
</div>
<script>
{
  const area = document.querySelector('.liquid'), lens = area.querySelector('.lens'), size = 170;
  // Red pushes sideways and green pushes up or down. 128 means no movement.
  const map = Object.assign(document.createElement('canvas'), { width: size, height: size });
  const ctx = map.getContext('2d'), image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = x / size * 2 - 1, dy = y / size * 2 - 1, r = Math.min(1, Math.hypot(dx, dy)), bend = r ** 5, i = (y * size + x) * 4;
    image.data.set([128 - dx * bend * 127, 128 - dy * bend * 127, 128, 255], i);
  }
  ctx.putImageData(image, 0, 0);
  document.getElementById('map').setAttribute('href', map.toDataURL());
  // ponytail: only Chromium applies SVG filters to a backdrop. Others keep the blur.
  if (navigator.userAgentData?.brands.some(b => b.brand === 'Chromium')) lens.style.backdropFilter = 'url(#bend)';

  let x = 0, y = 150, grab = null, moved = false;
  const place = () => {
    if (!moved) x = area.clientWidth * .58;
    x = Math.max(0, Math.min(area.clientWidth - size, x)); y = Math.max(0, Math.min(area.clientHeight - size, y));
    lens.style.left = `${x}px`; lens.style.top = `${y}px`;
  };
  lens.addEventListener('pointerdown', event => { lens.setPointerCapture(event.pointerId); moved = true; grab = { x: event.clientX - x, y: event.clientY - y }; });
  lens.addEventListener('pointermove', event => { if (grab) { x = event.clientX - grab.x; y = event.clientY - grab.y; place(); } });
  for (const type of ['pointerup', 'pointercancel']) lens.addEventListener(type, () => { grab = null; });
  lens.addEventListener('keydown', event => {
    const step = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[event.key];
    if (step) { event.preventDefault(); moved = true; x += step[0]; y += step[1]; place(); }
  });
  new ResizeObserver(place).observe(area);
}
</script>
```
