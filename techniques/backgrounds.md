---
title: Backgrounds
order: 3
intro: Twenty-two ways to give a page some depth, all drawn with code, so there are no image files to load. Choose one that has something to do with the product.
credit: Ideas from a reel by @charles.unemployed
ink: lime
cover: impressionist-paintings 760
stage: half 320
bleed: yes
---

```html base
<style>
.bg { position: relative; display: flex; align-items: flex-end; height: 340px; padding: 32px; box-sizing: border-box; overflow: hidden; isolation: isolate; font: 700 clamp(1.75rem, 6vw, 2.75rem)/1.05 var(--u-font); letter-spacing: -.03em; color: var(--u-ink); }
.bg > p { max-width: 14ch; margin: 0; }
.bg > canvas, .bg > svg { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; }
</style>
```

```js canvas
  const canvas = document.querySelector('.bg canvas'), ctx = canvas.getContext('2d');
  const W = canvas.width = canvas.clientWidth, H = canvas.height = canvas.clientHeight;
```

```js scene
  // Paints a hillside at dusk. Swap it for ctx.drawImage(yourPhoto, 0, 0, w, h).
  const scene = (ctx, w, h) => {
    const fill = (from, to, y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, from); g.addColorStop(1, to); ctx.fillStyle = g; };
    fill('#4f86a8', '#f3cf9b', 0, h * .62); ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff1c9'; ctx.beginPath(); ctx.arc(w * .7, h * .4, h * .11, 0, 7); ctx.fill();
    [['#8fa6a0', '#6f8d86', .5, .07, 5], ['#4f7568', '#3a5c50', .63, .06, 8], ['#24443a', '#132a24', .78, .05, 6]].forEach(([a, b, y, size, waves], i) => {
      fill(a, b, h * y, h); ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += w / 60) ctx.lineTo(x, h * (y + Math.sin(x / w * waves + i * 2) * size + Math.sin(x / w * waves * 2.7 + i) * size * .4));
      ctx.lineTo(w, h); ctx.fill();
    });
  };
```

## Felt texture
Short woollen fibres, lit from the side.
> Give this section a background that looks like wool felt.
- Make the fibres from fine noise and light them from one side, so the surface looks soft and raised.
- Use one flat colour under the texture. The variation stays within about 10% of its lightness.
Avoid: a visible repeating tile, noise coarse enough to compete with text.
Done: it looks like cloth up close and like a plain colour from across the room.
```html
<div class="bg" style="color:#fff">
  <svg aria-hidden="true"><filter id="felt"><feTurbulence type="fractalNoise" baseFrequency=".09 .5" numOctaves="4" seed="4"/><feDiffuseLighting lighting-color="#3d7a5e" surfaceScale="1.6" diffuseConstant="1.1"><feDistantLight azimuth="60" elevation="58"/></feDiffuseLighting></filter><rect width="100%" height="100%" filter="url(#felt)"/></svg>
  <p>Card tables, new felt in a day</p>
</div>
```

## Fluted glass
Shapes seen through ribbed glass.
> Give this section a background of simple shapes seen through vertical ribbed glass.
- Each rib shows a compressed slice of the shapes behind it, so edges break and repeat from rib to rib.
- Use two or three flat shapes and ribs 20 to 30px wide, with a faint highlight on each.
Avoid: plain stripes laid over a gradient, blurring everything, more than three colours.
Done: you can tell what the shapes are, and that something is in front of them.
```html
<div class="bg"><canvas aria-hidden="true"></canvas><p>Shower screens, cut to size</p></div>
<script>
{
/*canvas*/
  const back = Object.assign(document.createElement('canvas'), { width: W, height: H }), b = back.getContext('2d');
  b.fillStyle = '#dfe8e6'; b.fillRect(0, 0, W, H);
  for (const [x, y, r, color] of [[.72, .4, .42, '#e2673f'], [.45, .1, .34, '#2f6f73'], [.95, .95, .4, '#f0b64c']]) {
    b.fillStyle = color; b.beginPath(); b.arc(W * x, H * y, H * r, 0, 7); b.fill();
  }
  const rib = 26;
  for (let x = 0; x < W; x++) {
    const t = x % rib / rib - .5;                       // -0.5 to 0.5 across one rib
    ctx.drawImage(back, Math.max(0, Math.min(W - 1, x + t * 90)), 0, 1, H, x, 0, 1, H);
    ctx.fillStyle = t < 0 ? `rgb(255 255 255 / ${-t * .45})` : `rgb(20 40 40 / ${t * .28})`;
    ctx.fillRect(x, 0, 1, H);
  }
}
</script>
```

## Thermal gradients
Colour mapped like a heat camera.
> Give this section a background that looks like a thermal camera image.
- Add up a few soft heat sources, then turn the total into colour using a fixed scale: deep blue, red, orange, pale yellow.
- Put the hottest area away from the text.
Avoid: blending random colours, a purple-to-pink fade, animating it quickly.
Done: it reads as heat, with hot spots that merge the way real ones do.
```html
<div class="bg" style="color:#fff"><canvas aria-hidden="true"></canvas><p>Find where the heat gets out</p></div>
<script>
{
/*canvas*/
  const spots = [[.78, .3, .3, 1], [.62, .55, .2, .6], [.95, .8, .25, .7], [.4, .05, .22, .45]];
  const scale = [[0, 11, 18, 48], [.3, 26, 52, 110], [.5, 176, 38, 44], [.7, 238, 112, 36], [.88, 252, 196, 74], [1, 255, 246, 214]];
  const image = ctx.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let heat = 0;
    for (const [sx, sy, r, power] of spots) heat += power * Math.exp(-((x / W - sx) ** 2 * (W / H) + (y / H - sy) ** 2) / (r * r));
    heat = Math.min(1, heat);
    const i = Math.max(1, scale.findIndex(s => s[0] >= heat)), a = scale[i - 1], b = scale[i], f = (heat - a[0]) / (b[0] - a[0]);
    image.data.set([1, 2, 3].map(c => a[c] + (b[c] - a[c]) * f).concat(255), (y * W + x) * 4);
  }
  ctx.putImageData(image, 0, 0);
}
</script>
```

## Water ripples
Still rings where two drops have met.
> Give this section a background of calm water with two sets of rings crossing.
- Work out the height of the water from two or three drops, then shade it by slope with light from one side.
- Rings get fainter with distance. It is a still image. For water that reacts, see Pond ripple.
Avoid: outlined circles, evenly strong rings, bright pool blue.
Done: where rings cross, the pattern changes the way real water does.
```html
<div class="bg" style="color:#fff"><canvas aria-hidden="true"></canvas><p>Rain barrels for small gardens</p></div>
<script>
{
/*canvas*/
  const drops = [[W * .72, H * .35, 1], [W * .95, H * .9, .8], [W * .3, H * .02, .5]], image = ctx.createImageData(W, H);
  const height = (x, y) => drops.reduce((sum, [dx, dy, power]) => {
    const d = Math.hypot(x - dx, (y - dy) * 1.5);
    return sum + Math.sin(d * .24) * power * Math.exp(-d / 170);
  }, 0);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const slope = height(x + 1, y + 1) - height(x, y), light = slope * 190, shade = y / H * 18;
    image.data.set([38 + light - shade, 84 + light - shade, 98 + light - shade, 255], (y * W + x) * 4);
  }
  ctx.putImageData(image, 0, 0);
}
</script>
```

## Speckled graphite
Dark stone with fine mineral flecks.
> Give this section a dark grey background with fine mineral specks.
- Scatter small specks in three or four greys, most barely visible and a few brighter.
- Sizes vary from half a pixel to two pixels. Keep the brightest away from small text.
Avoid: pure black, evenly spaced dots, anything that looks like stars.
Done: it feels like a solid material, not a night sky.
```html
<div class="bg" style="color:#fff;background:#34373b"><canvas aria-hidden="true"></canvas><p>Worktops that shrug off a hot pan</p></div>
<script>
{
/*canvas*/
  for (let i = 0; i < W * H / 26; i++) {
    const bright = Math.random() ** 5;
    ctx.fillStyle = Math.random() < .5 ? `rgb(16 18 20 / ${.2 + Math.random() * .4})` : `rgb(225 226 222 / ${.05 + bright * .5})`;
    ctx.beginPath(); ctx.ellipse(Math.random() * W, Math.random() * H, .4 + Math.random(), .4 + Math.random() * .8, Math.random() * 3, 0, 7); ctx.fill();
  }
}
</script>
```

## Single-hue landscapes
Layered hills in one colour.
> Give this section a background of layered hills in a single hue.
- Use five or six ridges of one hue. The far ones are pale and the near ones dark, as they look through haze.
- Every ridge has its own outline. Nearer ridges have larger shapes.
Avoid: a second hue, identical waves shifted sideways, a sun or birds.
Done: it has clear depth when shown in greyscale.
```html
<div class="bg" style="background:#dbe6ea">
  <svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path fill="#c2d3da" d="M0 150 90 118l70 22 95-52 80 38 90-46 85 50 100-34 90 40 100-26v230H0z"/>
    <path fill="#a0b9c4" d="M0 196 70 170l90 24 110-50 85 44 120-34 95 46 100-52 130 38v154H0z"/>
    <path fill="#7898a6" d="M0 226q90-46 180-8t200-14 190 16 230-24v144H0z"/>
    <path fill="#4c7181" d="M0 262q130-50 270-4t260-14 270 2v94H0z"/>
    <path fill="#28495a" d="M0 304q190-50 390-10t410-24v70H0z"/>
  </svg>
  <p style="align-self:flex-start">Walk hut to hut</p>
</div>
```

## Blueprint grids
Fine and heavy lines on drafting blue.
> Give this section a blueprint grid background.
- Use two grids, a thin line every 16px and a stronger one every 80px, in pale blue on drafting blue.
- Line up the section's content with the heavy lines.
Avoid: a grid that fades out in a circle, glowing lines, using it for anything not about making or measuring.
Done: the headline sits on the grid, not just on top of it.
```html
<style>
.blueprint { padding: 0 80px 80px; color: #fff; background-color: #1f4e79; background-image: linear-gradient(#ffffff4d 1px, transparent 1px), linear-gradient(90deg, #ffffff4d 1px, transparent 1px), linear-gradient(#ffffff1f 1px, transparent 1px), linear-gradient(90deg, #ffffff1f 1px, transparent 1px); background-size: 80px 80px, 80px 80px, 16px 16px, 16px 16px; background-position: 0 19px, 0 0, 0 3px, 0 0; }
</style>
<div class="bg blueprint"><p>Stairs drawn, cut and fitted</p></div>
```

## Halftone
Printed dots that swell into tone.
> Give this section a halftone background in one ink colour.
- Dots sit on a grid turned 30 degrees. Their size sets the tone, from nothing to nearly touching.
- Use one ink on one paper colour. Put the densest dots away from the text.
Avoid: dots that fade by opacity, a grid with no rotation, more than one ink.
Done: from a distance the dots disappear and you see a smooth shade.
```html
<div class="bg" style="background:#f4f1e8"><canvas aria-hidden="true"></canvas><p>Gig posters, printed overnight</p></div>
<script>
{
/*canvas*/
  const gap = 10, turn = Math.PI / 6, reach = Math.hypot(W, H);
  ctx.fillStyle = '#d2452d';
  for (let v = -reach; v < reach; v += gap) for (let u = -reach; u < reach; u += gap) {
    const x = u * Math.cos(turn) - v * Math.sin(turn), y = u * Math.sin(turn) + v * Math.cos(turn);
    if (x < -gap || y < -gap || x > W + gap || y > H + gap) continue;
    const tone = Math.max(0, 1 - Math.hypot(x - W * .92, y - H * .1) / (W * .62));
    ctx.beginPath(); ctx.arc(x, y, Math.sqrt(tone) * gap * .62, 0, 7); ctx.fill();
  }
}
</script>
```

## Grainy gradients
A soft fade with film grain on top.
> Give this section a two-colour gradient with visible film grain.
- Blend two neighbouring colours, then lay fine grain over the top. The grain also hides banding.
- The grain is monochrome and still, and strong enough to notice.
Avoid: purple, pink or neon, several blobs, moving grain.
Done: there are no visible bands, and it looks printed more than rendered.
```html
<div class="bg" style="background:linear-gradient(150deg,#e9a45c,#c4502f 75%)">
  <svg style="mix-blend-mode:soft-light" aria-hidden="true"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/><feFuncR type="linear" slope="3" intercept="-1"/><feFuncG type="linear" slope="3" intercept="-1"/><feFuncB type="linear" slope="3" intercept="-1"/></feComponentTransfer></filter><rect width="100%" height="100%" filter="url(#grain)"/></svg>
  <p>Records from Lagos, 1971 to 1983</p>
</div>
```

## Grass texture
Thousands of blades, drawn back to front.
> Give this section a background of grass seen from above at an angle.
- Draw thousands of short curved strokes, starting at the top. Lower blades are longer and overlap those behind.
- Vary the green slightly from blade to blade, with a few dry ones.
Avoid: one repeated blade, a flat lawn colour with noise, cartoon tufts.
Done: it reads as grass without any other clue.
```html
<div class="bg" style="color:#fff;background:#2c4a22"><canvas aria-hidden="true"></canvas><p>Pitches ready by Saturday</p></div>
<script>
{
/*canvas*/
  const blades = W * H / 22;
  ctx.lineCap = 'round';
  for (let i = 0; i < blades; i++) {
    const near = i / blades, x = Math.random() * W, y = near * (H + 30), long = 10 + near * 20 * (.6 + Math.random() * .6), lean = (Math.random() - .4) * long * .8;
    const dry = Math.random() < .05;
    ctx.strokeStyle = `hsl(${dry ? 55 : 88 + Math.random() * 22} ${dry ? 35 : 38 + Math.random() * 14}% ${18 + Math.random() * 18}%)`;
    ctx.lineWidth = .8 + near * 1.3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x, y - long * .6, x + lean, y - long); ctx.stroke();
  }
}
</script>
```

## Dithered images
A picture rebuilt from two colours of pixel.
> Give this section a dithered image as its background, using two colours.
- Reduce the picture to dark and light pixels with a 4 by 4 ordered pattern, at 3px a pixel, with crisp edges.
- Use the product's own picture and colours.
Avoid: dithering a plain gradient, blurry scaling, combining it with grain. It's now a common AI habit, so use it only when the picture matters.
Done: the subject is recognisable at arm's length.
```html
<div class="bg" style="color:#f1ead8"><canvas aria-hidden="true"></canvas><p>Night buses to the coast</p></div>
<script>
{
/*scene*/
  const canvas = document.querySelector('.bg canvas'), ctx = canvas.getContext('2d', { willReadFrequently: true });
  const w = canvas.width = Math.ceil(canvas.clientWidth / 3), h = canvas.height = Math.ceil(canvas.clientHeight / 3);
  canvas.style.imageRendering = 'pixelated';
  scene(ctx, w, h);
  const image = ctx.getImageData(0, 0, w, h), d = image.data;
  const pattern = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  for (let i = 0; i < d.length; i += 4) {
    const x = i / 4 % w, y = i / 4 / w | 0, light = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255;
    d.set((light - .4) * 1.7 > (pattern[y % 4 * 4 + x % 4] + .5) / 16 ? [226, 168, 92] : [24, 42, 58], i);
  }
  ctx.putImageData(image, 0, 0);
}
</script>
```

## Paper texture
Uncoated paper with a slight tooth.
> Give this section a background that looks like uncoated paper.
- Light a layer of fine noise from the top left, so the surface has tiny raised fibres.
- Keep it near white and neutral. It should be easier to feel than to see.
Avoid: cream or beige, torn edges, stains, creases.
Done: you notice it only when it is taken away.
```html
<div class="bg">
  <svg aria-hidden="true"><filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves="5" seed="8"/><feDiffuseLighting lighting-color="#f6f7f7" surfaceScale="1.5" diffuseConstant="1.15"><feDistantLight azimuth="225" elevation="62"/></feDiffuseLighting></filter><rect width="100%" height="100%" filter="url(#paper)"/></svg>
  <p>Letterheads on 120 gram cotton</p>
</div>
```

## Contour lines
Map lines around hills that aren't there.
> Give this section a background of map contour lines.
- Build a smooth height field and draw a line at every equal step in height. Every fifth line is heavier.
- Lines never cross. They sit close together on steep ground and far apart on flat ground.
Avoid: hand-placed wavy lines, crossing lines, strong colour behind text.
Done: someone who reads maps can point to the summit.
```html
<div class="bg" style="background:#eef1ea"><canvas aria-hidden="true"></canvas><p>Routes checked on foot</p></div>
<script>
{
/*canvas*/
  const image = ctx.createImageData(W, H);
  const height = (x, y) => 9 * Math.exp(-((x - W * .75) ** 2 + (y - H * .35) ** 2) / 26000) + 5 * Math.exp(-((x - W * .3) ** 2 + (y - H * .1) ** 2) / 18000)
    + 1.6 * Math.sin(x * .011 + y * .006) + 1.2 * Math.sin(y * .019 - x * .007) + .5 * Math.sin(x * .031) * Math.cos(y * .027);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const level = height(x, y) * 1.6, slope = Math.hypot(height(x + 1, y) * 1.6 - level, height(x, y + 1) * 1.6 - level);
    const nearest = Math.round(level), heavy = nearest % 5 === 0;
    const ink = Math.max(0, 1 - Math.abs(level - nearest) / Math.max(slope, .004) / (heavy ? 1.3 : .8));
    image.data.set([92, 112, 78, ink * (heavy ? 210 : 120)], (y * W + x) * 4);
  }
  ctx.putImageData(image, 0, 0);
}
</script>
```

## Cloud sky
Soft cloud made from noise.
> Give this section a background of high, thin cloud.
- Turn layered noise into white with varying transparency, over a plain sky colour that is paler near the horizon.
- Stretch the noise sideways so the cloud looks wind-blown.
Avoid: cartoon outlines, clouds that drift constantly, saturated blue.
Done: it could be a photo with nothing else in it.
```html
<div class="bg" style="background:linear-gradient(#5f93bb,#c9dde8)">
  <svg aria-hidden="true"><filter id="cloud" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .011" numOctaves="6" seed="11"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.4 0 0 0 -1.45"/></filter><rect width="100%" height="100%" filter="url(#cloud)"/></svg>
  <p>Gliding lessons, April to September</p>
</div>
```

## Pixel mosaics
A picture reduced to tiles.
> Give this section a background picture made of large square tiles.
- Average the picture into tiles 20 to 28px wide, then shift each tile's lightness very slightly.
- Leave a thin joint between tiles, so it looks laid by hand.
Avoid: random colours with no picture behind them, animated tiles, tiles so large the subject is lost.
Done: step back and the scene appears.
```html
<div class="bg" style="color:#fff;background:#16302a"><canvas aria-hidden="true"></canvas><p>Pool tiles, laid by hand</p></div>
<script>
{
/*canvas*/
/*scene*/
  const tile = 20, cols = Math.ceil(W / tile), rows = Math.ceil(H / tile);
  const small = Object.assign(document.createElement('canvas'), { width: cols, height: rows }).getContext('2d');
  scene(small, cols, rows);
  const d = small.getImageData(0, 0, cols, rows).data;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const i = (y * cols + x) * 4, vary = (Math.random() - .5) * 18;
    ctx.fillStyle = `rgb(${d[i] + vary} ${d[i + 1] + vary} ${d[i + 2] + vary})`;
    ctx.fillRect(x * tile, y * tile, tile - 1, tile - 1);
  }
}
</script>
```

## Lens distortion
A flat grid that bulges in one place.
> Give this section a background grid that bulges as if seen through a lens.
- Start with an even grid of thin lines. Push points away from the lens centre, strongest near the middle.
- Lines stay smooth and join up. Outside the lens the grid is perfectly regular.
Avoid: glow, neon lines, several lenses, animating it.
Done: it looks like a flat grid with something under it.
```html
<div class="bg" style="background:#f3f5f6"><canvas aria-hidden="true"></canvas><p>Glasses made in our own lab</p></div>
<script>
{
/*canvas*/
  const cx = W * .72, cy = H * .45, r = Math.min(H * .62, W * .4), gap = 22;
  const bend = (x, y) => {
    const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
    if (d >= r || !d) return [x, y];
    const k = Math.sin(d / r * Math.PI / 2) * r / d;
    const mix = 1 - (d / r) ** 3;
    return [cx + dx * (1 + (k - 1) * mix), cy + dy * (1 + (k - 1) * mix)];
  };
  ctx.strokeStyle = '#7c8f9b'; ctx.lineWidth = 1;
  const line = point => { ctx.beginPath(); for (let t = 0; t <= 300; t++) ctx.lineTo(...bend(...point(t / 300))); ctx.stroke(); };
  for (let x = .5; x < W; x += gap) line(t => [x, t * H]);
  for (let y = .5; y < H; y += gap) line(t => [t * W, y]);
}
</script>
```

## Stippled gradients
Shade made from ink dots.
> Give this section a gradient built only from small ink dots.
- Every dot is the same size and colour. Only the spacing changes, from dense to empty.
- Place dots at random but not touching, the way a hand would.
Avoid: dots of different sizes, a regular grid, fading by opacity.
Done: zoomed out it is a smooth gradient, and zoomed in it is a drawing.
```html
<div class="bg" style="background:#fff"><canvas aria-hidden="true"></canvas><p>Botanical prints to order</p></div>
<script>
{
/*canvas*/
  const taken = new Set();
  ctx.fillStyle = '#1f3a34';
  for (let i = 0; i < W * H / 7; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    const shade = Math.max(0, x / W * .9 - y / H * .75 + .1) ** 1.5;
    const cell = `${x / 2.6 | 0},${y / 2.6 | 0}`;
    if (Math.random() > shade || taken.has(cell)) continue;
    taken.add(cell);
    ctx.beginPath(); ctx.arc(x, y, .95, 0, 7); ctx.fill();
  }
}
</script>
```

## Square-dot grids
Small squares on a grid, some of them filled in.
> Give this section a background of small squares on a regular grid.
- Squares are 3px on a 16px grid. A block of them is darker, forming a simple shape that relates to the product.
- Leave out squares behind the text so it stays clear.
Avoid: round dots, a radial fade, squares that twinkle.
Done: the darker shape says something, in this case a bar chart of bookings.
```html
<div class="bg" style="background:#f5f6f4"><canvas aria-hidden="true"></canvas><p>Bookings by the hour</p></div>
<script>
{
/*canvas*/
  const gap = 16, cols = Math.ceil(W / gap), rows = Math.ceil(H / gap);
  const booked = [3, 5, 9, 14, 12, 8, 6, 10, 15, 17, 11, 4];
  const start = Math.max(0, cols - booked.length * 2 - 2);
  const text = document.querySelector('.bg p').getBoundingClientRect(), box = canvas.getBoundingClientRect();
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const px = x * gap + 6, py = y * gap + 6, hour = (x - start) / 2 | 0;
    if (px < text.right - box.left + 12 && py > text.top - box.top - 12) continue;
    const on = x >= start && hour < booked.length && rows - y <= booked[hour] + 1;
    ctx.fillStyle = on ? '#b3401f' : '#c3c9c1';
    ctx.fillRect(px, py, on ? 7 : 3, on ? 7 : 3);
  }
}
</script>
```

## Blurred photos
A photo out of focus, used for its colour.
> Give this section a heavily blurred photo as its background.
- Blur the product's own photo until only light and colour remain. Scale it up a little, so no pale edge shows.
- Darken it just enough for the text to reach 4.5 to 1.
Avoid: a made-up gradient passed off as a photo, blur so light it looks like a mistake.
Done: the colours clearly come from a real place.
```html
<div class="bg" style="color:#fff"><canvas aria-hidden="true" style="filter:blur(26px) brightness(.72);transform:scale(1.2)"></canvas><p>A cabin with no signal</p></div>
<script>
{
/*canvas*/
/*scene*/
  scene(ctx, W, H);
}
</script>
```

## Iridescent shapes
A pearly sheen on one solid form.
> Give this section one large shape with a pearl-like sheen.
- Use pale tints that shift around the form, green to gold to rose, like the inside of a shell.
- Shade it with one light source, so it looks solid. Everything around it is plain.
Avoid: a full-page rainbow, purple-to-blue neon, floating blobs, glass.
Done: it looks like a material you could pick up.
```html
<style>
.shell { position: absolute; z-index: -1; right: -40px; top: -50px; width: 380px; height: 380px; border-radius: 50%; background: radial-gradient(circle at 34% 30%, #ffffffe6, transparent 34%), radial-gradient(circle at 62% 70%, transparent 46%, #40585a66 82%), conic-gradient(from 210deg at 42% 40%, #cfe6d8, #f1e6bd, #f2cdc2, #dcd6e2, #bfdde0, #cfe6d8); }
</style>
<div class="bg" style="background:#e9eceb"><i class="shell" aria-hidden="true"></i><p>Buttons cut from river shell</p></div>
```

## Impressionist paintings
A scene built from visible brush strokes.
> Give this section a background picture painted in short brush strokes.
- Take colours from a real picture. Lay large strokes first, then smaller ones on top.
- Strokes follow the forms, flatter in the sky and steeper on the hills, each slightly off in hue.
Avoid: a filter over the whole photo, an AI copy of a named painter's work, strokes all at one angle.
Done: up close it is paint, and from a distance it is a place.
```html
<div class="bg" style="color:#fff"><canvas aria-hidden="true"></canvas><p>Painting weekends in the hills</p></div>
<script>
{
/*canvas*/
/*scene*/
  scene(ctx, W, H);
  const d = ctx.getImageData(0, 0, W, H).data;
  ctx.lineCap = 'round';
  for (const [size, count] of [[13, W * H / 90], [7, W * H / 45], [4, W * H / 60]]) {
    ctx.lineWidth = size * .55;
    for (let n = 0; n < count; n++) {
      const x = Math.random() * W, y = Math.random() * H, i = ((y | 0) * W + (x | 0)) * 4;
      const angle = (y < H * .55 ? .1 : -.5) + Math.sin(x * .02) * .5 + (Math.random() - .5) * .5, vary = () => (Math.random() - .5) * 38;
      ctx.strokeStyle = `rgb(${d[i] + vary()} ${d[i + 1] + vary()} ${d[i + 2] + vary()} / .85)`;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(angle) * size * 1.5, y + Math.sin(angle) * size * 1.5); ctx.stroke();
    }
  }
}
</script>
```

## ASCII and pixels
A picture made of typed characters.
> Give this section a background picture made of text characters.
- Pick each character by how much ink it uses, so dark areas get dense characters and light areas get none.
- Use one ink colour. Keep the subject to one side and the text on the empty side.
- Draw it on a canvas or hide it from screen readers, so nobody hears the characters.
Avoid: green on black, falling characters, random symbols with no picture.
Done: the subject can be named in a second.
```html
<div class="bg" style="background:#f7f7f4"><canvas aria-hidden="true"></canvas><p>Tea, by the pot</p></div>
<script>
{
/*canvas*/
  // Draw the subject in solid grey first. Replace this with your own picture.
  const back = Object.assign(document.createElement('canvas'), { width: W, height: H }).getContext('2d');
  const s = H / 340, x0 = W - 330 * s;
  back.setTransform(s, 0, 0, s, x0, 0);
  const shade = back.createLinearGradient(60, 80, 260, 280);
  shade.addColorStop(0, 'rgb(0 0 0 / .35)'); shade.addColorStop(1, '#000');
  back.fillStyle = back.strokeStyle = shade;
  back.beginPath(); back.ellipse(165, 200, 92, 80, 0, 0, 7); back.fill();
  back.beginPath(); back.ellipse(165, 122, 50, 12, 0, 0, 7); back.fill();
  back.beginPath(); back.arc(165, 100, 11, 0, 7); back.fill();
  back.beginPath(); back.moveTo(90, 225); back.quadraticCurveTo(40, 205, 22, 130); back.lineTo(44, 126); back.quadraticCurveTo(62, 170, 100, 172); back.fill();
  back.lineWidth = 17; back.beginPath(); back.arc(258, 192, 42, -1.7, 1.7); back.stroke();
  const d = back.getImageData(0, 0, W, H).data, cw = 7, ch = 10, inks = " .:-=+*o%#@";
  ctx.font = '600 10px ui-monospace, monospace'; ctx.fillStyle = '#24407a';
  for (let y = 5; y < H; y += ch) for (let x = 3; x < W; x += cw) {
    const dark = d[((y | 0) * W + (x | 0)) * 4 + 3] / 255;
    ctx.fillText(inks[Math.round(dark * (inks.length - 1))], x - 3, y + 4);
  }
}
</script>
```
