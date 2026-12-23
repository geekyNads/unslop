---
title: Hero sections
order: 6
intro: Ten changes that turn a generated hero into one that looks commissioned. The landscape is drawn in code and stands in for your own photo.
credit: Ideas from the reel "How to sell websites worth $30K with AI", with points covered elsewhere left out
ink: sky
cover: the-logo-is-the-word
tile: 3x3
stage: wide 460
bleed: yes
---

```html base
<style>
.h { position: relative; height: 400px; overflow: hidden; font: 1rem/1.5 var(--u-font); color: #fff; background: linear-gradient(#2f6c9f, #a9cbdd 62%); }
.h > svg { position: absolute; left: 0; bottom: 0; width: 100%; height: 64%; }
.h .say { position: absolute; left: 28px; bottom: 26px; right: 28px; max-width: 22rem; }
.h h3 { margin: 0 0 14px; font-size: 1.5rem; line-height: 1.15; letter-spacing: -.02em; }
.h p { margin: 0 0 14px; }
.h .go { display: inline-grid; place-items: center; min-height: 46px; padding: 0 20px; font-weight: 650; color: #1d1708; background: #e8a93c; border-radius: var(--u-r-control); text-decoration: none; }
.h :focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
</style>
```

```html photo
<svg viewBox="0 0 800 260" preserveAspectRatio="none" aria-hidden="true"><path fill="#5f7f97" d="M0 90 60 62l50 20 70-58 48 40 62-52 66 60 52-30 74 54 62-66 58 46 60-34 58 40 80-22v200H0z"/><path fill="#e8eef1" d="m158 42 22-18 20 17-14 4-9-6-9 9zM268 30l22-18 26 24-16 2-9-9-10 8zM522 44l22-20 24 20-15 3-9-7-10 9z"/><path fill="#48677a" d="M0 132q90-46 190-10t210-22 200 20 200-26v170H0z"/><path fill="#5f5a2c" d="M0 184q140-40 300-8t290-18 210 6v96H0z"/><path fill="#332f17" d="M0 222q200-34 420-10t380-14v62H0z"/></svg>
```

## One real photo
One good picture of the real place or product.
> Give this hero one full-width photo of the actual product, place or people.
- Use a single photo the business owns. It fills the hero, with a calm area where the text goes.
- Set width, height and a plain background colour, so nothing jumps while it loads. Load it first and don't lazy-load it.
- Describe it in the alt text if it tells people something.
Avoid: stock handshakes, generated people, a carousel, a dark layer over the whole picture.
Done: nobody else could use this picture.
```html
<div class="h">
  <!-- Replace the drawing with <img src="your-photo.jpg" alt="..." fetchpriority="high">. -->
/*photo*/
  <div class="say"><h3>Six days on foot across the high passes</h3><a class="go" href="#dates">See summer dates</a></div>
</div>
```
```html before
<div class="h" style="color:#16181d;background:#fff"><div class="say" style="bottom:120px"><h3>Six days on foot across the high passes</h3><a class="go" href="#dates" style="color:#fff;background:#6366f1">See summer dates</a></div></div>
```

## Remove gradients
Flat colour, and headlines in one colour.
> Remove the decorative gradients from this hero, including any on text and buttons.
- Backgrounds and buttons become one flat colour. Headline text becomes one solid colour with strong contrast.
- Keep gradients that describe something, such as the sky in a picture.
Avoid: a fainter gradient, a gradient border.
Done: the page prints well in two inks.
```html
<div class="h" style="background:#1f4a3d"><div class="say" style="bottom:110px"><h3 style="font-size:2.25rem">Tents that pitch in four minutes</h3><p>Two poles, one person, tested in a gale.</p><a class="go" href="#tents">Choose a tent</a></div></div>
```
```html before
<div class="h" style="background:linear-gradient(135deg,#6366f1,#a855f7 50%,#ec4899)"><div class="say" style="bottom:110px"><h3 style="font-size:2.25rem;color:transparent;background:linear-gradient(90deg,#fde68a,#a5f3fc);-webkit-background-clip:text;background-clip:text">Tents that pitch in four minutes</h3><p>Two poles, one person, tested in a gale.</p><a class="go" href="#tents" style="color:#fff;background:linear-gradient(90deg,#8b5cf6,#ec4899)">Choose a tent</a></div></div>
```

## Text behind the subject
The peaks stand in front of the name.
> Place this hero's large word between the background and the subject of the photo.
- Use two layers of the same photo: the full picture at the back, and the subject cut out on a transparent background in front. The word sits between them.
- Cover no more than the bottom fifth of the letters, so the word stays readable at every width.
- The word is real text. The front layer ignores clicks and is hidden from screen readers.
Avoid: covering faces or whole letters, rough cut-out edges, animating the layers apart.
Done: it looks like one photo taken with the word standing in the landscape.
```html
<style>.big { position: absolute; left: 0; right: 0; top: 15%; margin: 0 !important; text-align: center; font-size: clamp(4rem, 19vw, 10.5rem) !important; font-weight: 800; line-height: 1 !important; letter-spacing: -.06em !important; }</style>
<div class="h"><h3 class="big">Ridgeway</h3>
/*photo*/
  <div class="say"><a class="go" href="#dates">See summer dates</a></div>
</div>
```
```html before
<div class="h">
/*photo*/
<h3 style="position:absolute;left:0;right:0;top:22%;text-align:center;font-size:3rem">Ridgeway</h3><div class="say"><a class="go" href="#dates">See summer dates</a></div></div>
```

## Accent from the photo
Take the button colour from the picture.
> Set this page's accent colour using a colour already in the hero photo.
- Pick a small, strong colour from the picture, such as a jacket, a flower or evening light. Adjust its lightness until text on it reaches 4.5 to 1.
- Save it as one variable and use it for the main action only.
Avoid: the photo's average colour, which is usually mud, or picking a new colour for each photo.
Done: the button looks as if it belongs in the picture.
```html
<div class="h" style="background:linear-gradient(#35698f,#f0b768 66%)">
/*photo*/
  <div class="say"><h3>The last light is on the west path</h3><a class="go" href="#walks" style="background:#f0b768">Book an evening walk</a></div>
</div>
```
```html before
<div class="h" style="background:linear-gradient(#35698f,#f0b768 66%)">
/*photo*/
<div class="say"><h3>The last light is on the west path</h3><a class="go" href="#walks" style="color:#fff;background:#6366f1">Book an evening walk</a></div></div>
```

## Glass only once
One glass panel over the photo, everything else solid.
> Keep frosted glass on a single panel in this hero, and make the rest solid.
- Use it where people need to see both the picture and the information, such as trip details over a photo.
- Make it dark enough for text to reach 4.5 to 1 over the brightest part of the picture. Give it a solid colour where blur isn't supported.
Avoid: glass navigation, glass buttons and glass cards together, glass over a plain colour.
Done: there is one panel, and the photo is still visible through it.
```html
<style>.glass { position: absolute; right: 28px; top: 28px; width: 15rem; max-width: calc(100% - 56px); box-sizing: border-box; padding: 16px 18px; background: #14202bd9; border-radius: var(--u-r-panel); } @supports (backdrop-filter: blur(1px)) { .glass { background: #14202ba6; backdrop-filter: blur(14px); } } .glass div { display: flex; justify-content: space-between; padding-top: 6px; }</style>
<div class="h">
/*photo*/
  <div class="glass"><b>The High Bregaglia</b><div><span>Distance</span><span>74 km</span></div><div><span>Climb</span><span>5,210 m</span></div><div><span>Huts</span><span>5 nights</span></div></div>
  <div class="say"><a class="go" href="#dates">See summer dates</a></div>
</div>
```
```html before
<style>.gl { background: #ffffff33; border: 1px solid #ffffff66; backdrop-filter: blur(10px); border-radius: 20px; padding: 12px 16px; }</style>
<div class="h">
/*photo*/
<div class="gl" style="position:absolute;inset:16px 16px auto">Treks, Guides, Journal</div><div class="gl" style="position:absolute;right:16px;top:90px">74 km</div><div class="gl" style="position:absolute;right:16px;top:155px">5,210 m</div><div class="gl" style="position:absolute;right:16px;top:220px">5 nights</div><div class="say gl"><a class="go gl" href="#dates" style="color:#fff">See summer dates</a></div></div>
```

## Show places left
Say how many are left, if it's true.
> Show live availability beside this hero's booking button.
- Read the number from the booking system. Give the date it belongs to and the size of the group.
- When it is full, say so and offer the next date or a waiting list.
- If you can't get a true number, leave it out.
Avoid: a countdown that restarts, "Only 3 left!" for everyone, red text and flames.
Done: the number goes down when someone books.
```html
<div class="h">
/*photo*/
  <div class="say"><h3>The High Bregaglia, 12 to 17 July</h3><p>4 of 12 places left. Next free date: 26 July.</p><a class="go" href="#book">Book for 12 July</a></div>
</div>
```
```html before
<div class="h">
/*photo*/
<div class="say"><h3>The High Bregaglia</h3><p>🔥 Hurry! Selling out fast! 🔥</p><a class="go" href="#book" style="color:#fff;background:#dc2626">Book now!!</a></div></div>
```

## Rename the button
The label says what happens next.
> Rename this hero's button so it names what people get.
- Start with a verb and say what is behind it: "See summer dates", "Choose a tent".
- Use the same words as the title of the page it opens.
- It should make sense read alone, because some people jump from button to button.
Avoid: "Get started", "Learn more", "Submit", "Explore".
Done: nobody is surprised by the next page.
```html
<div class="h">
/*photo*/
  <div class="say"><h3>Hire boots, poles and a pack for the week</h3><a class="go" href="#kit">Choose your kit</a></div>
</div>
```
```html before
<div class="h">
/*photo*/
<div class="say"><h3>Hire boots, poles and a pack for the week</h3><a class="go" href="#kit">Get started</a></div></div>
```

## The logo is the word
Set the name well and skip the symbol.
> Replace this site's generic logo mark with the name set as a wordmark.
- Remove the made-up symbol. Set the name in one weight of the brand typeface, with the spacing adjusted by hand.
- Use the same wordmark small in the header and very large once, in the hero or the footer.
- It is text or an SVG with the name as its label, and links home.
Avoid: an abstract shape in a rounded square, a gradient, the first letter in a circle.
Done: the name is what people remember.
```html
<style>.word { position: absolute; left: 28px; top: 22px; color: inherit; font-size: 1.25rem; font-weight: 800; letter-spacing: -.05em; text-decoration: none; } .word.huge { left: 20px; right: 20px; top: auto; bottom: 10px; font-size: clamp(4rem, 21vw, 12rem); line-height: .95; letter-spacing: -.065em; }</style>
<div class="h">
/*photo*/
  <a class="word" href="#home">ridgeway</a><div class="word huge" aria-hidden="true">ridgeway</div>
</div>
```
```html before
<div class="h">
/*photo*/
<div style="position:absolute;left:28px;top:22px;display:flex;align-items:center;gap:10px;font-weight:600"><i style="width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#8b5cf6,#ec4899)"></i>Ridgeway</div><div class="say"><h3>Six days on foot across the high passes</h3></div></div>
```

## Corner details
Small true facts at the edges.
> Add small factual details to the corners of this hero.
- Use two to four facts tied to the picture or the business: where it was taken, the height, the season, opening hours.
- Set them in the body typeface at 14px or more, lined up with the page margins.
- On a phone, keep the one that matters most and drop the rest.
Avoid: made-up coordinates, "Scroll" labels, version numbers, all capitals.
Done: each detail is true, and someone curious would be glad of it.
```html
<style>.corner { position: absolute; font-size: .9375rem; line-height: 1.35; } @media (max-width: 480px) { .corner.extra { display: none; } }</style>
<div class="h">
/*photo*/
  <div class="corner" style="left:28px;top:24px">Forno valley, facing south<br>2,574 m</div>
  <div class="corner extra" style="right:28px;top:24px;text-align:right">Huts open<br>20 June to 28 September</div>
  <div class="corner extra" style="right:28px;bottom:26px">Photo by Lena Caduff</div>
  <div class="say"><h3>Six days on foot across the high passes</h3><a class="go" href="#dates">See summer dates</a></div>
</div>
```
```html before
<div class="h">
/*photo*/
<div class="say"><h3>Six days on foot across the high passes</h3><a class="go" href="#dates">See summer dates</a></div></div>
```

## Make it scroll
Layers move apart as you scroll down.
> Give this hero depth as the page scrolls, by moving its layers at different speeds.
- The word sinks behind the ridge while the photo stays almost still. Everything follows scroll position exactly.
- Use a CSS scroll timeline where supported. Elsewhere the hero is simply still.
- Turn it off for people who prefer reduced motion.
Avoid: holding the page in place, changing scroll speed, moving the button or body text.
Done: scroll slowly and it feels like walking towards the ridge.
```html
<style>
.walk { height: 400px; overflow-y: auto; background: var(--u-ground); }
.walk h3 { position: absolute; left: 0; right: 0; top: 13%; margin: 0; text-align: center; font-size: clamp(4rem, 19vw, 10.5rem); font-weight: 800; line-height: 1; letter-spacing: -.06em; }
.walk section { padding: 28px; font: 1rem/1.5 var(--u-font); color: var(--u-ink); }
.walk section p { max-width: 30rem; margin: 0 0 230px; }
@supports (animation-timeline: scroll()) { @media (prefers-reduced-motion: no-preference) {
  .walk h3 { animation: sink linear both; animation-timeline: scroll(nearest); animation-range: 0 400px; }
  .walk .h > svg { transform-origin: bottom; animation: near linear both; animation-timeline: scroll(nearest); animation-range: 0 400px; }
} }
@keyframes sink { to { transform: translateY(210px); } }
@keyframes near { to { transform: scale(1.12); } }
</style>
<div class="walk" tabindex="0" role="region" aria-label="Ridgeway, scroll to read">
  <div class="h"><h3>Ridgeway</h3>
/*photo*/
  </div>
  <section><p>We walk from hut to hut with one guide and no more than twelve people. Your bag goes ahead by mule.</p></section>
</div>
```
```html before
<div class="h">
/*photo*/
<h3 style="position:absolute;left:0;right:0;top:22%;text-align:center;font-size:3rem">Ridgeway</h3></div>
```
