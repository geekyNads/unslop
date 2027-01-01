---
title: Display
order: 12
group: The basics
intro: Cards, numbers, faces and words. The content is the design here, so most of these are good type, enough space and one picture that's worth having.
ink: pink
cover: weather-card 500
---

## Card
One thing with a picture, and the whole of it is the link.
> Build the card for a pottery class.
- The heading is the link and it covers the whole card.
- The picture has a fixed shape, so a row of cards lines up.
- What people decide by is in view: the date, the hours and the price.
- When it's nearly full it says how many places are left.
Avoid: a shadow that grows on hover, an icon in front of every fact, "Learn more".
Done: with five in a row you can pick a date without opening any.
Also: tile, surface
Stage: 460
```html
<style>
.u-card { position: relative; width: 17.5rem; max-width: 100%; overflow: hidden; font: 1rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-card svg { display: block; width: 100%; border-bottom: 1px solid var(--u-ink); }
.u-card time { position: absolute; left: 0; top: 0; padding: 12px 16px 14px; font-size: 3rem; line-height: .8; font-weight: 850; letter-spacing: -.06em; background: var(--u-ground); border: solid var(--u-ink); border-width: 0 1px 1px 0; border-radius: 0 0 var(--u-r-panel) 0; }
.u-card time span { display: block; margin-top: 8px; font-size: 1rem; line-height: 1; font-weight: 600; letter-spacing: 0; }
.u-card div { padding: 16px 18px 18px; }
.u-card h3 { margin: 0 0 6px; font-size: 1.625rem; line-height: 1.05; letter-spacing: -.04em; }
.u-card p { margin: 0; }
.u-card a { color: inherit; text-decoration: none; }
.u-card a::after { content: ""; position: absolute; inset: 0; border-radius: inherit; }
.u-card:hover a { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 4px; }
.u-card a:focus-visible { outline-color: transparent; }
.u-card:has(a:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
</style>
<article class="u-card">
  <svg viewBox="0 0 280 210" role="img" aria-label="A striped bowl on a potter’s wheel"><path fill="#f8b62b" d="M0 0h280v210H0z"/><circle cx="226" cy="54" r="30" fill="#f2542d"/><path fill="#17191c" d="M0 176h280v34H0z"/><ellipse cx="146" cy="174" rx="100" ry="17" fill="#7b1832"/><path fill="#fff" d="M74 92h144c0 46-26 80-52 80h-40c-26 0-52-34-52-80z"/><path d="M77 112h138M85 133h122" stroke="#f78fb3" stroke-width="8"/><ellipse cx="146" cy="92" rx="72" ry="14" fill="#fdd3e1"/></svg>
  <time datetime="2027-02-14T10:00">14<span>Feb</span></time>
  <div><h3><a href="/classes/first-bowl">Throw your first bowl</a></h3><p>Sunday, 10:00 to 13:00. £38, clay included.<br><b>3 places left</b></p></div>
</article>
```

## Stat
A number, and whether it's a good one.
> Build the number a baker looks at when the shop closes.
- The number is the largest thing, with its unit in words.
- The comparison is like with like: this Tuesday against last Tuesday.
- Seven small bars show the week, with today picked out.
- If today isn't over yet, it says so.
Avoid: a green arrow with a percentage and no baseline, an icon in a tinted square, four of these in a row that nobody asked for.
Done: the baker knows whether to make more tomorrow.
Also: statistic, kpi, metric
Stage: 320
```html
<style>
.u-stat { width: min(19rem, 100%); font: 1.0625rem/1.35 var(--u-font); color: var(--u-ink); }
.u-stat b { display: block; margin-left: -.04em; font-size: 7rem; line-height: .82; font-weight: 850; letter-spacing: -.07em; }
.u-stat p { margin: 12px 0 18px; text-wrap: balance; }
.u-stat ol { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin: 0; padding: 0; list-style: none; text-align: center; }
.u-stat li { display: grid; grid-template-rows: 64px auto; align-items: end; gap: 4px; }
.u-stat li::before { content: ""; height: calc(var(--n) / 340 * 100%); background: var(--u-mark); border-radius: 3px 3px 0 0; }
.u-stat li:last-child { font-weight: 800; }
.u-stat li:last-child::before { background: var(--u-accent); }
.u-stat i { position: absolute; clip-path: inset(50%); }
</style>
<section class="u-stat"><b>312</b><p>loaves sold today, 41 more than last Tuesday</p><ol><li style="--n: 266">W<i>266</i></li><li style="--n: 240">T<i>240</i></li><li style="--n: 298">F<i>298</i></li><li style="--n: 334">S<i>334</i></li><li style="--n: 190">S<i>190</i></li><li style="--n: 222">M<i>222</i></li><li style="--n: 312">T<i>312</i></li></ol></section>
```

## Avatar
A face, or the next best thing.
> Build the pictures of people and teams for a rota.
- People are round and teams are square, so you can tell them apart at any size.
- With no photo, or one that fails to load, it shows initials.
- The colour behind the initials comes from the name, so it never changes.
- Whether someone is here is written next to the name.
Avoid: a grey outline of a person, a green dot with no words, a ring of colour round everybody.
Done: at 32 pixels you can still tell who is who.
Also: profile picture, persona, initials
```html
<style>
.u-people { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px 20px; margin: 0; padding: 0; list-style: none; font: 1rem/1.3 var(--u-font); color: var(--u-ink); text-align: center; }
.u-people li { width: 84px; }
.u-people b { display: block; }
.u-face { color: #17191c; display: grid; place-items: center; width: var(--size, 84px); height: var(--size, 84px); margin-bottom: 8px; overflow: hidden; font-size: calc(var(--size, 84px) * .4); font-weight: 800; letter-spacing: -.05em; border-radius: 50%; }
.u-face.team { border-radius: 20%; }
.u-face img { width: 100%; height: 100%; object-fit: cover; }
</style>
<ul class="u-people"><li><span class="u-face" data-name="Nadia Rahman"><img alt=""></span><b>Nadia</b>Here</li><li><span class="u-face" data-name="Bruno Tavares"></span><b>Bruno</b>Back at 2</li><li><span class="u-face team" data-name="Kitchen"></span><b>Kitchen</b>6 people</li></ul>
<script>
/*face-js*/
const colours = ['#f8b62b', '#8ecbf5', '#f78fb3', '#c8dc4b', '#9fd3b6'];
for (const el of document.querySelectorAll('.u-face')) {
  const { name } = el.dataset, img = el.querySelector('img');
  const letters = () => {
    el.textContent = name.split(' ').map(word => word[0]).slice(0, 2).join('');
    el.style.background = colours[[...name].reduce((sum, letter) => sum + letter.codePointAt(), 0) % colours.length];
    el.ariaHidden = true; // the name is written underneath
  };
  if (!img) letters(); else { img.onerror = letters; img.src = face(4); }
}
</script>
```

## Avatar group
Who's coming, with the people you know at the front.
> Build the row of faces on an invitation to a street party.
- People you know come first, and the rest are a number in words.
- Pressing it lists everyone by name.
- Faces overlap a little, with a gap between them so none is hidden.
- With one person it says the name instead.
Avoid: twelve faces nobody can make out, "+9" with no list behind it, spreading out on hover only.
Done: you know in a second whether a friend is going.
Also: avatar stack, facepile
Stage: 340
Show: #going
```html
<style>
/*btn*/
/*menu*/
.u-avatars { display: grid; justify-items: center; gap: 14px; font: 1rem/1.3 var(--u-font); color: var(--u-ink); }
.u-avatars span { display: flex; padding-left: 18px; }
.u-avatars span img { width: 76px; height: 76px; margin-left: -18px; border: 4px solid var(--u-tint); border-radius: 50%; }
#going { position-area: bottom; justify-self: anchor-center; margin-top: 10px; padding: 6px 14px; }
#going ul { margin: 0; padding: 0; list-style: none; }
#going li { display: flex; align-items: center; gap: 12px; padding: 6px 0; }
#going img { width: 34px; height: 34px; border-radius: 50%; }
</style>
<div class="u-avatars"><span></span><button type="button" class="u-btn" popovertarget="going"></button></div>
<div class="u-menu" id="going" popover aria-label="Who’s coming"><ul></ul></div>
<script>
/*face-js*/
const people = ['Ana', 'Marek', 'Yusuf', 'Bea', 'Old Mr Pike', 'Priya', 'The twins', 'Colm', 'Ingrid'], shown = 4;
const picture = n => `<img alt="" src="${face(n + 2)}">`;
document.querySelector('.u-avatars span').innerHTML = people.slice(0, shown).map((_, i) => picture(i)).join('');
document.querySelector('.u-avatars button').textContent = `Ana and ${people.length - 1} others`;
document.querySelector('#going ul').innerHTML = people.map((name, i) => `<li>${picture(i)}${name}</li>`).join('');
</script>
```

## Tag
A short label tied to something.
> Build the labels on a recipe for lamb and apricot stew.
- They're shaped like luggage labels, so they don't look like buttons.
- One that warns people is dark, and it comes first.
- One that finds similar recipes is a link, and looks like one.
- Two or three words at most. Long ones wrap as a whole.
Avoid: a different pastel for each, ten in a row, a cross on ones that can't be removed.
Done: someone with a nut allergy stops at the first one.
Also: chip, label, token
```html
<style>
.u-tags { display: flex; flex-wrap: wrap; gap: 10px; width: min(18rem, 100%); margin: 0; padding: 0; list-style: none; font: 600 1rem/1 var(--u-font); color: var(--u-ink); }
.u-tags li { position: relative; padding: 11px 14px 11px 32px; background: var(--u-ground); clip-path: polygon(14px 0, 100% 0, 100% 100%, 14px 100%, 0 70%, 0 30%); }
.u-tags li::before { content: ""; position: absolute; left: 13px; top: calc(50% - 5px); width: 10px; height: 10px; background: var(--u-tint); border-radius: 50%; }
.u-tags li.warn { color: var(--u-ground); background: var(--u-ink); }
.u-tags a { margin: -11px -14px -11px 0; padding: 11px 14px 11px 0; color: var(--u-accent); text-underline-offset: 4px; }
.u-tags li:has(a:hover) { background: var(--u-accent); }
.u-tags a:hover { color: var(--u-on-accent); }
</style>
<ul class="u-tags" aria-label="About this recipe"><li class="warn">Contains almonds</li><li>2 hours</li><li>Serves 6</li><li><a href="/recipes?freezes">Freezes well</a></li><li><a href="/recipes?with=lamb">More with lamb</a></li></ul>
```

## Accordion
Questions that open where they are.
> Build the common questions for a public swimming pool.
- Questions are written the way people ask them.
- Opening one leaves the others as they were.
- Find in page and links to a question open the right one.
- It works before any script has loaded.
Avoid: a box round each question, closing one when another opens, hiding the prices in here.
Done: you can open three and compare what they say.
Also: collapse, collapsible, disclosure, expander
Stage: half 420
```html
<style>
.u-fold { width: min(30rem, 100%); font: 1.0625rem/1.5 var(--u-font); color: var(--u-ink); border-top: 3px solid var(--u-ink); interpolate-size: allow-keywords; }
.u-fold details { border-bottom: 1px solid var(--u-ink); }
.u-fold summary { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 14px 0; font-size: 1.375rem; line-height: 1.2; font-weight: 750; letter-spacing: -.03em; list-style: none; cursor: pointer; }
.u-fold summary::-webkit-details-marker { display: none; }
.u-fold summary::after { content: ""; flex: none; width: 20px; height: 20px; background: currentColor; clip-path: polygon(42% 0, 58% 0, 58% 42%, 100% 42%, 100% 58%, 58% 58%, 58% 100%, 42% 100%, 42% 58%, 0 58%, 0 42%, 42% 42%); transition: clip-path .2s; }
.u-fold [open] summary::after { clip-path: polygon(42% 42%, 58% 42%, 58% 42%, 100% 42%, 100% 58%, 58% 58%, 58% 58%, 42% 58%, 42% 58%, 0 58%, 0 42%, 42% 42%); }
.u-fold summary:hover { color: var(--u-accent); }
.u-fold p { max-width: 26rem; margin: 0; padding: 0 0 18px; }
.u-fold details::details-content { height: 0; overflow: clip; transition: height .22s ease-out, content-visibility .22s allow-discrete; }
.u-fold details[open]::details-content { height: auto; }
</style>
<div class="u-fold">
  <details id="cap" open><summary>Do I have to wear a cap?</summary><p>Only in the training pool. You can borrow one at the desk, and we do wash them.</p></details>
  <details id="cold"><summary>How cold is it, really?</summary><p>28° in the main pool and 31° in the small one. The showers are hotter than both.</p></details>
  <details id="baby"><summary>Can I bring a baby?</summary><p>From six weeks. The small pool is quietest before 10 on weekdays.</p></details>
</div>
<script>
const open = () => { const answer = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (answer) answer.open = true; };
addEventListener('hashchange', open); open();
</script>
```

## Show more
The start of a long text, with an honest button.
> Build the description of a house for sale that runs to 90 words.
- Four lines show, and the button says how much there is in total.
- Opening it leaves your place where it was.
- "Show less" brings you back to the top of the text.
- If the text is short there's no button at all.
Avoid: fading the last line to white, "Read more" three times on one page, loading the rest from a server.
Done: people know whether they're about to open two lines or two pages.
Also: read more, truncate, ellipsis, line clamp, expandable text
Stage: 380
```html
<style>
/*btn*/
.u-more { width: min(19rem, 100%); font: 1.0625rem/1.55 var(--u-font); color: var(--u-ink); }
.u-more h3 { margin: 0 0 8px; font-size: 1.5rem; line-height: 1.1; letter-spacing: -.035em; }
.u-more p { margin: 0 0 14px; }
.u-more:not(.open) p { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5; }
</style>
<section class="u-more"><h3>9 Chapel Row</h3><p>A narrow brick house with a wide kitchen. The stairs are steep and the banister has been polished by about a hundred years of children. Upstairs there are three rooms, one of them big enough for a bed and a desk, and the other two big enough for a bed. The garden faces west. There is a pear tree that gives more pears than anyone needs, and a shed that leans but has done so since at least 1994. The boiler is new. The neighbours are kind and one of them plays the cello.</p><button type="button" class="u-btn" aria-expanded="false"></button></section>
<script>
const root = document.querySelector('.u-more'), text = root.querySelector('p'), button = root.querySelector('button'), label = `Read all ${text.textContent.trim().split(/\s+/).length} words`;
button.textContent = label;
if (text.scrollHeight <= text.clientHeight) button.remove();
button.addEventListener('click', () => { const open = root.classList.toggle('open'); button.ariaExpanded = open; button.textContent = open ? 'Show less' : label; if (!open) root.scrollIntoView({ block: 'nearest' }); });
</script>
```

## Highlighted text
Every place a word turns up, marked.
> Build the search inside one long article.
- Matches are marked as you type, and the one you're at is darker.
- It says "2 of 5". Enter goes on and Shift with Enter goes back.
- The page scrolls only if the match is out of sight.
- Marking doesn't change the text, so copying and links still work.
Avoid: neon yellow, jumping on every letter typed, matching inside link addresses.
Done: you can step through all five without touching the mouse.
Also: mark, text highlight, search highlight
Stage: half 420
```html
<style>
/*btn*/
/*field*/
.u-highlight { width: min(30rem, 100%); font: 1.0625rem/1.6 var(--u-font); color: var(--u-ink); }
.u-highlight > div { display: flex; align-items: center; gap: 8px; margin-bottom: 14px; }
.u-highlight input { flex: 1; min-width: 0; }
.u-highlight output { min-width: 4rem; text-align: center; }
.u-highlight p { margin: 0 0 .7em; }
::highlight(found) { color: #17191c; background-color: var(--u-mark); }
::highlight(now) { color: #fff; background-color: var(--u-accent); }
</style>
<div class="u-highlight"><div><input class="u-input" type="search" value="bridge" aria-label="Find in this article"><output></output><button type="button" class="u-btn">Next</button></div>
<article><p>The first bridge was wood, and it lasted eleven winters. The second was built of stone from the abbey, which nobody had asked the abbey about.</p><p>By 1790 the bridge had nine houses on it, two of them public. A traveller wrote that he had crossed “a street that happened to be a bridge”. The flood of 1829 took the houses but left the arches.</p><p>Today’s bridge is the same arches with a wider road on top.</p></article></div>
<script>
const root = document.querySelector('.u-highlight'), input = root.querySelector('input'), said = root.querySelector('output'), article = root.querySelector('article');
let found = [], at = 0;
const mark = () => {
  CSS.highlights.set('found', new Highlight(...found)); CSS.highlights.set('now', new Highlight(...found.slice(at, at + 1)));
  said.textContent = found.length ? `${at + 1} of ${found.length}` : input.value ? 'None' : '';
};
const look = () => found[at]?.startContainer.parentElement.scrollIntoView({ block: 'nearest' });
const find = () => {
  const word = input.value.trim().toLowerCase(), walk = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
  found = []; at = 0;
  while (word && walk.nextNode()) for (let i = -1; (i = walk.currentNode.data.toLowerCase().indexOf(word, i + 1)) >= 0;) { const range = new Range(); range.setStart(walk.currentNode, i); range.setEnd(walk.currentNode, i + word.length); found.push(range); }
  mark();
};
const step = by => { if (found.length) { at = (at + by + found.length) % found.length; mark(); look(); } };
input.addEventListener('input', () => { find(); look(); });
input.addEventListener('keydown', event => { if (event.key === 'Enter') step(event.shiftKey ? -1 : 1); });
root.querySelector('button').addEventListener('click', () => step(1));
find(); at = 1; mark();
</script>
```

## Quote
Someone else's words, given room.
> Build the quote from a librarian on the site of a joinery workshop.
- The words are the largest thing, and the first quote mark hangs outside the edge.
- Under it: who said it, and why they'd know.
- It's a real person who agreed, with their own wording.
- It's marked up as a quote with its source.
Avoid: a giant pale quote mark behind the text, five stars, italics.
Done: it reads well out loud and you believe someone said it.
Also: blockquote, pull quote
Stage: half 420
```html
<style>
.u-quote { width: min(31rem, 100%); margin: 0; padding-left: .75rem; box-sizing: border-box; font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-quote p { margin: 0 0 24px; font-size: clamp(1.75rem, 5.4vw, 2.5rem); line-height: 1.08; font-weight: 750; letter-spacing: -.045em; text-indent: -.45em; text-wrap: balance; }
.u-quote figcaption { display: flex; align-items: center; gap: 14px; }
.u-quote img { width: 60px; height: 60px; border-radius: 50%; }
.u-quote b { display: block; }
</style>
<figure class="u-quote"><blockquote style="margin: 0"><p>“We asked for a door that closes quietly. They made one you can’t hear at all.”</p></blockquote><figcaption><img alt=""><span><b>Shauna Quill</b>runs the reading room at Athy library</span></figcaption></figure>
<script>
/*face-js*/
document.querySelector('.u-quote img').src = face(18);
</script>
```

## Prose
Long reading, set so nobody notices the setting.
> Build the styles for an article about sharpening a kitchen knife.
- Lines are 60 to 70 letters long and 1.6 times their size apart.
- A heading sits closer to the text below it than to the text above.
- Links are underlined, and list numbers hang in the margin.
- It needs no classes: plain headings, lists and paragraphs come out right.
Avoid: grey body text, justified lines, a first letter the size of a house.
Done: you finish the article and can't say what it looked like.
Also: typography, article, rich text styles
Stage: half 560
```html
<style>
.u-prose { max-width: 30rem; font: 1.125rem/1.6 var(--u-font); color: var(--u-ink); text-wrap: pretty; }
.u-prose > * { margin: 0 0 1em; }
.u-prose h2 { margin-bottom: .3em; font-size: 2.25rem; line-height: 1.02; font-weight: 850; letter-spacing: -.05em; text-wrap: balance; }
.u-prose h2 + p { font-size: 1.25rem; line-height: 1.45; }
.u-prose h3 { margin: 1.6em 0 .3em; font-size: 1.25rem; line-height: 1.2; letter-spacing: -.025em; }
.u-prose a { color: var(--u-accent); font-weight: 600; text-decoration-thickness: 2px; text-underline-offset: 4px; }
.u-prose ol { padding-left: 1.4em; }
.u-prose li { padding-left: .3em; margin-bottom: .35em; }
.u-prose li::marker { font-weight: 800; font-variant-numeric: normal; color: var(--u-accent); }
.u-prose > :last-child { margin-bottom: 0; }
</style>
<article class="u-prose"><h2>A sharp knife is the safe one</h2><p>A blunt blade slides off an onion and finds a finger. Ten minutes with a stone fixes that.</p><p>You need a <a href="/stones">whetstone</a> with two sides, a damp cloth and a tomato to test it on.</p><h3>Hold the angle</h3><ol><li>Lay the knife flat, then lift the back until two coins fit under it.</li><li>Push the edge along the stone as if shaving it.</li><li>Count to twenty, turn the knife over, and do it again.</li></ol></article>
```

## Divider
A line that says one part has ended.
> Build the dividers for a site that prints short stories.
- A plain line parts sections. It has more space above than below.
- A line with words marks a place: "You stopped here".
- A small ornament marks a pause inside a story.
- Screen readers hear the ones that mean something and skip the rest.
Avoid: a line between every two things, fading ends, lines where space would do.
Done: remove one and you miss it.
Also: separator, horizontal rule
Stage: 380
```html
<style>
.u-story { width: min(18rem, 100%); font: 1.0625rem/1.5 var(--u-font); color: var(--u-ink); }
.u-story p { margin: 0; }
.u-story hr { height: 0; margin: 20px 0 14px; border: 0; border-top: 3px solid var(--u-ink); }
.u-story hr.pause { height: 14px; margin: 18px 0; border: 0; background: var(--u-accent); clip-path: polygon(43% 50%, 45% 0, 47% 50%, 45% 100%, 43% 50%, 0 50%, 48% 50%, 50% 0, 52% 50%, 50% 100%, 48% 50%, 53% 50%, 55% 0, 57% 50%, 55% 100%, 53% 50%); }
.u-story .here { display: flex; align-items: center; gap: 12px; margin: 18px 0; font-weight: 700; color: var(--u-accent); }
.u-story .here::before, .u-story .here::after { content: ""; flex: 1; border-top: 2px dashed; }
</style>
<div class="u-story"><p>Nobody had seen the ferry leave, but it had left.</p><hr class="pause"><p>In the morning the rope was still tied to the ring, wet and cut clean.</p><p class="here" role="separator" aria-label="You stopped here">You stopped here</p><p>“Well,” said Aunt Deb, “that’s our breakfast gone.”</p><hr><p><b>Next:</b> The keeper’s second hat</p></div>
```

## Image
A picture that never makes the page jump.
> Build the picture and caption for an article about a mountain hut.
- The space is reserved before it loads, in the picture's main colour.
- If it can't load, the description takes its place.
- The caption says something the picture doesn't.
- The page sends a size that suits the screen.
Avoid: a blur that sharpens for a whole second, round corners on a photo that runs edge to edge, "Image of".
Done: with pictures blocked, the article still makes sense.
Also: picture, thumbnail, figure, lazy image
Stage: half 420
```html
<style>
/*btn*/
.u-pic { width: min(30rem, 100%); margin: 0; font: 1rem/1.45 var(--u-font); color: var(--u-ink); }
.u-pic div { display: grid; aspect-ratio: 16 / 9; overflow: hidden; background: #d4e7dc; border-radius: var(--u-r-control); }
.u-pic img { width: 100%; height: 100%; object-fit: cover; }
.u-pic .lost { place-content: center; padding: 24px; text-align: center; color: #17191c; border: 2px dashed; box-sizing: border-box; }
.u-pic figcaption { margin-top: 10px; }
</style>
<figure class="u-pic"><div><img width="960" height="540" alt="Three peaks with snow on top, and a dark forest in front of them"></div><figcaption>The hut is behind the middle peak, which is why nobody finds it the first time.</figcaption></figure>
<button type="button" class="u-btn">Pretend it didn’t load</button>
<script>
/*art-js*/
const img = document.querySelector('.u-pic img'), box = img.parentElement, button = document.querySelector('.u-btn');
img.addEventListener('error', () => { box.className = 'lost'; box.textContent = img.alt; button.textContent = 'Load it again'; });
img.src = art(27, 960, 540); // for real photos, add srcset and sizes
button.addEventListener('click', () => { if (box.className) { box.className = ''; box.replaceChildren(img); img.src = art(27, 960, 540); button.textContent = 'Pretend it didn’t load'; } else img.src = 'missing.jpg'; });
</script>
```

## Code block
Code people will copy, so it copies cleanly.
> Build the block of code in the instructions for a tide-times service.
- The file name is at the top, and Copy takes the code without the line numbers.
- Long lines scroll sideways rather than wrapping.
- Colour is used for three things only: comments, words in quotes and the line that matters.
- It can be scrolled with the keyboard.
Avoid: three traffic-light dots, eight colours, a dark box on a light page.
Done: what's pasted into an editor runs.
Also: syntax highlighting, snippet
Stage: half 340
```html
<style>
/*btn*/
.u-code { width: min(33rem, 100%); overflow: hidden; font: 1rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-code figcaption { display: flex; align-items: center; justify-content: space-between; padding: 6px 6px 6px 18px; font-weight: 650; border-bottom: 1px solid var(--u-ink); }
.u-code pre { margin: 0; padding: 14px 0; overflow-x: auto; font: .9375rem/1.75 ui-monospace, Menlo, Consolas, monospace; counter-reset: line; outline-offset: -4px; }
.u-code code { display: block; width: max-content; min-width: 100%; font: inherit; }
.u-code code span { display: block; padding-right: 20px; counter-increment: line; }
.u-code code span::before { content: counter(line); display: inline-block; width: 2.6rem; margin-right: 1rem; text-align: right; color: var(--u-muted); }
.u-code .key { background: var(--u-tint); }
.u-code i { color: var(--u-muted); }
.u-code b { font-weight: 400; color: var(--u-accent); }
</style>
<figure class="u-code"><figcaption>tides.js<button type="button" class="u-btn">Copy</button></figcaption><pre tabindex="0"><code>const tide = await fetch('/tides/whitby').then(r => r.json());

// Metres above the harbour floor.
if (tide.height < 1.4) {
  warn('Too shallow until ' + tide.next);
}</code></pre></figure>
<script>
const root = document.querySelector('.u-code'), code = root.querySelector('code'), text = code.textContent, important = 5;
const safe = part => part.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
code.innerHTML = text.split('\n').map((line, i) => `<span class="${i + 1 === important ? 'key' : ''}">${safe(line).replace(/(\/\/.*)|('[^']*')/g, (_, note, words) => note ? `<i>${note}</i>` : `<b>${words}</b>`) || ' '}</span>`).join('');
root.querySelector('button').addEventListener('click', async ({ target }) => {
  try { await navigator.clipboard.writeText(text); target.textContent = 'Copied'; } catch { getSelection().selectAllChildren(code); target.textContent = 'Press Ctrl C'; }
  setTimeout(() => { target.textContent = 'Copy'; }, 1500);
});
</script>
```

## Keyboard key
Keys that look like the ones under your fingers.
> Build the list of shortcuts for a photo sorter.
- Each key is drawn as a key, and "then" is written between keys pressed in turn.
- Press the real key and the drawn one goes down.
- It shows Command on a Mac and Ctrl everywhere else.
- They're real kbd elements.
Avoid: grey text in a monospaced font, symbols without a word, shortcuts for things nobody repeats.
Done: you can learn all four without looking away from the photo.
Also: kbd, shortcut, hotkey
Stage: 320
```html
<style>
.u-keys { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 12px 20px; margin: 0; font: 1.0625rem/1.3 var(--u-font); color: var(--u-ink); }
.u-keys dt { display: flex; align-items: center; gap: 6px; }
.u-keys dd { margin: 0; }
.u-keys kbd { display: grid; place-items: center; box-sizing: border-box; min-width: 46px; height: 46px; padding: 0 12px 6px; font: 700 1.125rem/1 var(--u-font); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: 8px; box-shadow: inset 0 -7px var(--u-line); }
.u-keys kbd.down { padding: 5px 12px 0; color: var(--u-on-accent); background: var(--u-accent); box-shadow: inset 0 5px var(--u-accent-press); }
</style>
<dl class="u-keys"><dt><kbd data-key="k">K</kbd></dt><dd>Keep this one</dd><dt><kbd data-key="x">X</kbd></dt><dd>Reject it</dd><dt><kbd data-key="Mod">Ctrl</kbd><kbd data-key="z">Z</kbd></dt><dd>Change your mind</dd><dt><kbd data-key="g">G</kbd>then<kbd data-key="h">H</kbd></dt><dd>Go to holidays</dd></dl>
<script>
const keys = [...document.querySelectorAll('.u-keys kbd')], mac = /Mac|iPhone|iPad/.test(navigator.platform);
for (const key of keys) if (key.dataset.key === 'Mod') { key.dataset.key = mac ? 'Meta' : 'Control'; if (mac) key.textContent = 'Command'; }
const set = down => event => { for (const key of keys) if (key.dataset.key.toLowerCase() === event.key.toLowerCase()) key.classList.toggle('down', down); };
addEventListener('keydown', set(true)); addEventListener('keyup', set(false));
addEventListener('blur', () => { for (const key of keys) key.classList.remove('down'); });
</script>
```

## QR code
A square that opens a page, drawn from any address.
> Build the code for a poster about a lost tortoise.
- The address is written under it, for people who'd rather type.
- It's dark on white with a clear margin of four squares.
- It's drawn as shapes, so it prints sharply at any size.
- It says what you'll get when you scan it.
Avoid: a logo in the middle, rounded dots, white on dark, a code for a page people are already on.
Done: a phone reads it from two metres away.
Also: qr, qrcode
Stage: 480
```html
<style>
/*field*/
.u-qr { width: 17rem; max-width: 100%; margin: 0; padding: 20px; box-sizing: border-box; font: 1rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-qr h3 { margin: 0; font-size: 1.75rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; }
.u-qr svg { display: block; width: calc(100% + 16px); margin: -4px -8px; shape-rendering: crispEdges; }
.u-qr p { margin: 0 0 10px; }
</style>
<figure class="u-qr"><h3>Have you seen Gordon?</h3><svg role="img" aria-label="QR code"></svg><p>Scan for his photo and our number, or type</p><input class="u-input" value="gordon.example/lost" aria-label="Address in the code" spellcheck="false" maxlength="106"></figure>
<script>
// Makes the squares of a QR code from up to 106 bytes of text.
const qr = text => {
  const bytes = [...new TextEncoder().encode(text)].slice(0, 106), kind = [17, 32, 53, 78, 106].findIndex(most => bytes.length <= most), n = 21 + kind * 4;
  const [room, spare] = [[19, 7], [34, 10], [55, 15], [80, 20], [108, 26]][kind], all = [bytes.length, ...bytes];
  const data = [64 | all[0] >> 4, ...all.map((byte, i) => (byte & 15) << 4 | (all[i + 1] ?? 0) >> 4)];
  for (let i = 0; data.length < room; i++) data.push(i % 2 ? 17 : 236);
  // Extra bytes that let a phone read it when part is dirty.
  const power = [1]; for (let i = 1; i < 255; i++) power[i] = power[i - 1] << 1 ^ (power[i - 1] > 127 ? 285 : 0);
  const times = (a, b) => a && b ? power[(power.indexOf(a) + power.indexOf(b)) % 255] : 0;
  let by = [1]; for (let i = 0; i < spare; i++) by = [...by, 0].map((c, k) => c ^ times(by[k - 1] ?? 0, power[i]));
  const rest = [...data, ...Array(spare).fill(0)];
  for (let i = 0; i < room; i++) { const lead = rest[i]; by.forEach((c, k) => { rest[i + k] ^= times(c, lead); }); }
  const stream = [...data, ...rest.slice(room)], grid = Array.from({ length: n }, () => Array(n));
  const put = (row, col, on) => { if (row >= 0 && col >= 0 && row < n && col < n && grid[row][col] === undefined) grid[row][col] = on; };
  // The three corners, the small square, the dotted lines and the format.
  for (const [r, c] of [[3, 3], [3, n - 4], [n - 4, 3]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); put(r + y, c + x, d < 2 || d === 3); }
  if (kind) for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) put(n - 7 + y, n - 7 + x, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  for (let i = 0; i < n; i++) { put(6, i, i % 2 === 0); put(i, 6, i % 2 === 0); }
  const format = 0b111011111000100; // low correction, mask 0
  for (let i = 0; i < 15; i++) {
    const on = Boolean(format >> i & 1);
    if (i < 8) { put(i < 6 ? i : i + 1, 8, on); put(8, n - 1 - i, on); } else { put(8, i < 9 ? 7 : 14 - i, on); put(n - 15 + i, 8, on); }
  }
  put(n - 8, 8, true);
  let at = 0;
  for (let right = n - 1; right > 0; right -= 2) {
    if (right === 6) right = 5;
    for (let k = 0; k < n; k++) for (const col of [right, right - 1]) {
      const row = right + 1 & 2 ? k : n - 1 - k;
      if (grid[row][col] === undefined) { grid[row][col] = Boolean(stream[at >> 3] >> 7 - (at & 7) & 1) !== ((row + col) % 2 === 0); at++; }
    }
  }
  return grid;
};
const root = document.querySelector('.u-qr'), svg = root.querySelector('svg'), input = root.querySelector('input');
const draw = () => {
  const grid = qr(`https://${input.value.trim()}`), n = grid.length;
  svg.setAttribute('viewBox', `-4 -4 ${n + 8} ${n + 8}`);
  svg.innerHTML = `<path fill="#fff" d="M-4-4h${n + 8}v${n + 8}H-4z"/><path fill="#17191c" d="${grid.flatMap((row, y) => row.map((on, x) => on ? `M${x} ${y}h1v1h-1z` : '')).join('')}"/>`;
};
input.addEventListener('input', draw);
draw();
</script>
```

## Barcode
Stripes a till can read.
> Build the label for a jar of damson jam sold at a farm shop.
- The number is printed under the stripes in the usual groups.
- The last digit is worked out, so a wrong number can't be printed.
- There's clear white on both sides, wider on the left.
- It's black on white, and every stripe is a whole number of pixels wide.
Avoid: colouring the stripes, rounding the corners, making it narrower to fit.
Done: a till reads it first time from a printed label.
Also: ean, bar code
Stage: 360
```html
<style>
.u-jar { width: 17rem; max-width: 100%; margin: 0; overflow: hidden; font: 1rem/1.3 var(--u-font); color: #fff; background: #fff; border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-jar div { padding: 18px 20px 20px; background: #7b1832; }
.u-jar h3 { margin: 0 0 4px; font-size: 2.5rem; line-height: .9; font-weight: 850; letter-spacing: -.055em; }
.u-jar svg { display: block; width: 244px; margin: 0 auto; font: 600 9px/1 var(--u-font); }
</style>
<figure class="u-jar"><div><h3>Damson jam</h3>340 g, made in September</div><svg data-number="501234567890"></svg></figure>
<script>
// Draws an EAN-13 code from its first twelve digits.
const ean = (svg, first) => {
  const digits = [...first].map(Number), sum = digits.reduce((all, digit, i) => all + digit * (i % 2 ? 3 : 1), 0);
  digits.push((10 - sum % 10) % 10);
  const right = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100'];
  const flip = code => [...code].map(bit => 1 - bit).join(''), turn = code => [...code].reverse().join('');
  const mix = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'][digits[0]];
  const bits = `101${digits.slice(1, 7).map((digit, i) => mix[i] === 'L' ? flip(right[digit]) : turn(right[digit])).join('')}01010${digits.slice(7).map(digit => right[digit]).join('')}101`;
  const long = x => x < 3 || x > 91 || (x > 44 && x < 50);
  svg.setAttribute('viewBox', '-13 -7 122 66'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', `Barcode ${digits.join('')}`);
  svg.innerHTML = `<path fill="#17191c" shape-rendering="crispEdges" d="${[...bits].map((bit, x) => bit === '1' ? `M${x} 0h1v${long(x) ? 50 : 44}h-1z` : '').join('')}"/><g fill="#17191c">${digits.map((digit, i) => `<text x="${i ? (i < 7 ? 6.5 + (i - 1) * 7 : 53.5 + (i - 7) * 7) : -7}" y="53" text-anchor="middle">${digit}</text>`).join('')}</g>`;
};
const label = document.querySelector('.u-jar svg');
ean(label, label.dataset.number);
</script>
```

## Animated number
A counter that turns over like the one in an old car.
> Build the count of bottles brought back to a dairy this year.
- Only the digits that change move, and each one rolls the short way.
- It moves when the number changes, never just because the page loaded.
- Screen readers get the whole number once.
- Digits keep their width, so nothing beside them moves.
Avoid: counting up from zero on load, blurring, a number that changes faster than you can read.
Done: 48,219 to 48,220 looks like two wheels turning.
Also: count up, number ticker, rolling number, odometer
Stage: 280
```html
<style>
/*btn*/
/*sr*/
.u-odometer { font: 1.0625rem/1.35 var(--u-font); color: var(--u-ink); }
.u-odometer > div { display: flex; gap: 3px; font-size: 3.75rem; line-height: 1; font-weight: 800; letter-spacing: -.04em; }
.u-odometer div span { width: .78em; height: 1.24em; overflow: hidden; text-align: center; color: var(--u-ground); background: var(--u-ink); border-radius: 5px; }
.u-odometer div i { display: grid; grid-auto-rows: 1.24em; align-items: center; font-style: normal; translate: 0 calc(var(--turn) * -1.24em); transition: translate .5s cubic-bezier(.3, .9, .3, 1); }
.u-odometer div b { align-self: end; padding: 0 2px; }
.u-odometer p { margin: 10px 0 14px; }
</style>
<section class="u-odometer"><div aria-hidden="true"></div><p><span class="u-sr" role="status"></span>bottles brought back this year</p><button type="button" class="u-btn">Bring one back</button> <button type="button" class="u-btn">A crate of 12</button></section>
<script>
const root = document.querySelector('.u-odometer'), wheels = root.querySelector('div'), said = root.querySelector('[role=status]');
let total = 48219;
const show = () => {
  const text = total.toLocaleString('en-GB');
  if (wheels.children.length !== text.length) wheels.innerHTML = [...text].map(mark => mark === ',' ? '<b>,</b>' : `<span><i style="--turn: ${mark}">${[...'01234567890'].map(digit => `<em style="font-style: normal">${digit}</em>`).join('')}</i></span>`).join('');
  else [...text].forEach((mark, i) => {
    const wheel = wheels.children[i].querySelector('i');
    if (!wheel || +wheel.style.getPropertyValue('--turn') % 10 === +mark) return;
    if (mark === '0') { wheel.style.setProperty('--turn', 10); return; } // 9 rolls on to the second 0
    if (wheel.style.getPropertyValue('--turn') === '10') { wheel.style.transition = 'none'; wheel.style.setProperty('--turn', 0); wheel.offsetTop; wheel.style.transition = ''; }
    wheel.style.setProperty('--turn', mark);
  });
  said.textContent = `${text} `;
};
const [one, crate] = root.querySelectorAll('button');
one.addEventListener('click', () => { total++; show(); }); crate.addEventListener('click', () => { total += 12; show(); });
show();
</script>
```

## Poll results
What everybody said, and what you said.
> Build the vote on which night film club should be.
- You see the results after you vote, not before.
- Your own answer is marked in words.
- The bars turn into choices again if you want to change your vote.
- It says how many people voted and when it closes.
Avoid: percentages with no total, a tick you can't tell from the winner, hiding who can see your vote.
Done: before and after voting, each answer stays in the same place.
Also: vote results, survey results
Stage: 380
```html
<style>
/*btn*/
/*tick*/
.u-poll { width: min(19rem, 100%); margin: 0; padding: 0; border: 0; font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-poll legend { margin-bottom: 14px; padding: 0; font-size: 1.625rem; line-height: 1.05; font-weight: 800; letter-spacing: -.04em; }
.u-poll label { position: relative; display: flex; align-items: center; gap: 10px; height: 48px; margin-bottom: 6px; padding: 0 14px; font-weight: 600; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-control); overflow: hidden; cursor: pointer; }
.u-poll label > * { position: relative; }
.u-poll label::before { content: ""; position: absolute; inset: 0 auto 0 0; width: calc(var(--share) * 1%); background: var(--u-mark); background: light-dark(var(--u-mark), color-mix(in srgb, var(--u-mark) 45%, var(--u-ground))); transition: width .35s ease-out; }
.u-poll span:last-child { margin-left: auto; font-weight: 400; }
.u-poll:not(.voted) label::before { width: 0; }
.u-poll.voted input { display: none; }
.u-poll.voted label { cursor: default; }
.u-poll p { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 12px 0 0; }
</style>
<fieldset class="u-poll voted"><legend>Which night for film club?</legend><div></div><p><span role="status"></span><button type="button" class="u-btn"></button></p></fieldset>
<script>
const root = document.querySelector('.u-poll'), list = root.querySelector('div'), note = root.querySelector('p span'), button = root.querySelector('button');
const votes = { Tuesday: 14, Thursday: 31, Sunday: 22 };
let mine = 'Thursday';
const show = voted => {
  const all = Object.values(votes).reduce((sum, n) => sum + n, 0);
  root.classList.toggle('voted', voted);
  list.innerHTML = Object.entries(votes).map(([night, n]) => `<label style="--share: ${n / all * 100}"><input class="u-tick" type="radio" name="night" value="${night}" ${night === mine ? 'checked' : ''}><span>${night}</span><span>${voted ? `${night === mine ? 'Your vote, ' : ''}${n}` : ''}</span></label>`).join('');
  note.textContent = voted ? `${all} votes, closes Friday` : 'Everyone in the club can see it';
  button.textContent = voted ? 'Change' : 'Vote'; button.classList.toggle('main', !voted);
};
button.addEventListener('click', () => {
  if (root.classList.contains('voted')) { votes[mine]--; show(false); list.querySelector(':checked').focus(); }
  else { mine = list.querySelector(':checked').value; votes[mine]++; show(true); }
});
show(true);
</script>
```

## Weather card
What it will be like, in a sentence and a sky.
> Build the weather for one day, with a sky you can drag through the hours.
- A sentence comes first: "Dry until four, clear by evening".
- Dragging along the hours moves the sun, changes the light and brings the rain.
- The temperature and the time are always written out.
- With reduced motion the sky changes in one step.
Avoid: a row of tiny identical icons, "feels like" with no reason, six numbers in a grid.
Done: you know whether to take a coat, and when.
Also: forecast, temperature
Stage: half 500
```html
<style>
/*range*/
.u-sky { container-type: inline-size; width: min(27rem, 100%); overflow: hidden; font: 1.0625rem/1.35 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-sky > div:first-child { --big: min(6rem, 23cqi); position: relative; color: var(--on); }
.u-sky svg { display: block; width: 100%; }
.u-sky svg * { transition: fill .4s, translate .4s, opacity .4s; }
.u-sky b { position: absolute; left: 20px; top: 16px; font-size: var(--big); line-height: .8; font-weight: 850; letter-spacing: -.07em; transition: color .4s; }
.u-sky b + span { position: absolute; left: 24px; top: calc(var(--big) * .8 + 27px); font-weight: 600; }
.u-sky > div:last-child { padding: 18px 20px 12px; border-top: 1px solid var(--u-ink); }
.u-sky h3 { margin: 0 0 6px; font-size: 1.625rem; line-height: 1.05; letter-spacing: -.04em; }
.u-sky p { display: flex; justify-content: space-between; margin: 0; color: var(--u-muted); }
</style>
<section class="u-sky"><div data-loose><svg viewBox="0 0 432 260" aria-hidden="true"><path class="air" d="M0 0h432v260H0z"/><circle class="sun" r="30"/><path fill="#3f8f69" d="M0 214q110-50 216-12t216-22v80H0z"/><path fill="#0c4329" d="M0 236q140-36 260-6t172-10v40H0z"/><path fill="#fff" d="M316 236v-26l20-18 20 18v26z"/><path fill="#f2542d" d="m308 214 28-26 28 26z"/><g class="cloud"><path d="M150 96a26 26 0 0 1 4-52 38 38 0 0 1 72-8 30 30 0 0 1 34 60z"/><path d="M262 120a22 22 0 0 1 2-44 34 34 0 0 1 64-4 25 25 0 0 1 22 48z"/></g><path class="rain" d="m176 112-10 34m44-34-10 34m44-28-10 34m52-14-10 34m42-34-10 34m42-34-10 34m-160 6-10 34m52-22-10 34m52-22-10 34" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg><b data-loose></b><span data-loose></span></div>
<div><h3>Dry until four, clear by evening</h3><div class="u-range"><input type="range" min="6" max="22" value="14" aria-label="Time of day"></div><p><span>6:00</span><span>14:00</span><span>22:00</span></p></div></section>
<script>
const root = document.querySelector('.u-sky'), input = root.querySelector('input'), [degrees, when] = root.querySelectorAll('[data-loose] > :is(b, span)'), part = name => root.querySelector(`.${name}`);
const show = () => {
  const hour = +input.value, along = (hour - 6) / 16, wet = hour >= 16 && hour < 20, night = hour > 21;
  const warm = Math.round(11 + 9 * Math.sin(Math.max(0, along - .08) * Math.PI)), words = wet ? 'rain' : night ? 'clear and dark' : hour > 19 ? 'clear' : 'dry';
  part('air').style.fill = night ? '#122466' : wet ? '#7f97a8' : hour > 19 ? '#f8b62b' : hour < 8 ? '#f7b3ca' : '#8ecbf5';
  part('sun').style.cssText = `translate: ${50 + along * 330}px ${200 - Math.sin(along * Math.PI) * 140}px; fill: ${night ? '#fff' : hour > 19 ? '#f2542d' : '#fff3c4'}`;
  part('cloud').style.cssText = `fill: ${wet ? '#4b5f6e' : '#fff'}; translate: ${wet ? 0 : 60 + (16 - hour) * 14}px 0; opacity: ${hour > 19 ? 0 : 1}`;
  part('rain').style.opacity = wet ? 1 : 0;
  root.style.setProperty('--on', night ? '#fff' : '#17191c'); input.parentElement.style.setProperty('--at', along);
  degrees.textContent = `${warm}°`; when.textContent = `${hour}:00, ${words}`; input.ariaValueText = `${hour}:00, ${warm} degrees, ${words}`;
};
input.addEventListener('input', show);
show();
</script>
```

## Watermark
A word across a page that says what it isn't yet.
> Build the mark over a contract that's still being written.
- It says which draft and who it was made for.
- The text underneath can still be read, selected and searched.
- It repeats, so cropping a corner doesn't lose it.
- It prints.
Avoid: a mark so dark you can't read the terms, using it to protect a secret, forgetting to take it off.
Done: nobody could mistake a photo of it for the signed one.
Also: background text, confidential
Stage: 420
```html
<style>
.u-paper { position: relative; width: 18rem; max-width: 100%; box-sizing: border-box; padding: 26px 24px 30px; overflow: hidden; font: 1rem/1.5 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: 3px; }
.u-paper h3 { margin: 0 0 10px; font-size: 1.5rem; line-height: 1.1; letter-spacing: -.035em; }
.u-paper p { margin: 0 0 .8em; }
.u-paper svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; fill: var(--u-accent); opacity: .24; font: 800 21px/1 var(--u-font); }
@media print { .u-paper svg { print-color-adjust: exact; } }
</style>
<article class="u-paper"><h3>Rent for the workshop</h3><p>Between Hollis Yard and Mina Costa, from 1 March 2027.</p><p>The rent is £410 a month, paid on the first. It covers water and the loading bay, but not the electricity.</p><p>Either side can end this with two months’ notice.</p><svg aria-hidden="true"><pattern id="draft" width="236" height="72" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><text x="0" y="26">Draft 3, not signed</text><text x="-118" y="62">Draft 3, not signed</text><text x="118" y="62">Draft 3, not signed</text></pattern><rect width="100%" height="100%" fill="url(#draft)"/></svg></article>
```

## JSON viewer
Data you can open, close and point at.
> Build the viewer for an order that a bakery's website sent.
- Groups open and close, and closed ones say how many things are inside.
- Words, numbers and yes or no can be told apart without colour.
- Pressing a line copies the path to it, such as order.items[1].qty.
- Big data opens two levels deep and no more.
Avoid: brackets and commas everywhere, six colours, freezing on a large file.
Done: you can tell a friend exactly which field is wrong.
Also: object inspector, json tree, json editor
Stage: half 440
```html
<style>
.u-json { width: min(27rem, 100%); padding: 12px 16px 14px; box-sizing: border-box; font: .9375rem/1.4 ui-monospace, Menlo, Consolas, monospace; color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-json summary, .u-json button { display: block; width: 100%; min-height: 28px; padding: 3px 6px; box-sizing: border-box; font: inherit; color: inherit; text-align: left; background: none; border: 0; border-radius: 4px; cursor: pointer; }
.u-json summary { list-style: none; }
.u-json summary::-webkit-details-marker { display: none; }
.u-json summary::before { content: ""; display: inline-block; width: 8px; height: 10px; margin-right: 8px; background: currentColor; clip-path: polygon(0 0, 100% 50%, 0 100%); }
.u-json [open] > summary::before { rotate: 90deg; }
.u-json :is(summary, button):hover { background: var(--u-tint); }
.u-json details div { margin-left: 9px; padding-left: 14px; border-left: 1px solid var(--u-edge); }
.u-json b { margin-right: 10px; }
.u-json summary span { color: var(--u-muted); }
.u-json .number { font-weight: 700; color: var(--u-accent); }
.u-json .boolean { text-decoration: underline; text-underline-offset: 3px; }
.u-json p { margin: 10px 6px 0; min-height: 1.4em; font-family: var(--u-font); font-size: 1rem; color: var(--u-muted); }
</style>
<div class="u-json"></div>
<script>
const data = { order: { number: 2217, paid: true, for: 'Mrs Halloran', items: [{ name: 'Sourdough', qty: 2 }, { name: 'Cinnamon bun', qty: 12 }], collect: '2027-01-08T09:30' } };
const root = document.querySelector('.u-json'), safe = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const line = (name, value, path, deep) => {
  if (value === null || typeof value !== 'object') return `<button type="button" data-path="${safe(path)}"><b>${safe(name)}</b><span class="${typeof value}">${safe(typeof value === 'boolean' ? value ? 'yes' : 'no' : typeof value === 'string' ? `“${value}”` : value)}</span></button>`;
  const parts = Object.entries(value), list = Array.isArray(value);
  return `<details ${deep < 3 ? 'open' : ''}><summary><b>${safe(name)}</b><span>${parts.length} ${list ? 'in the list' : 'fields'}</span></summary><div>${parts.map(([key, inner]) => line(key, inner, list ? `${path}[${key}]` : `${path}.${key}`, deep + 1)).join('')}</div></details>`;
};
root.innerHTML = Object.entries(data).map(([key, value]) => line(key, value, key, 1)).join('') + '<p role="status">Press a line to copy its path</p>';
root.addEventListener('click', async event => {
  const path = event.target.closest('button')?.dataset.path;
  if (!path) return;
  try { await navigator.clipboard.writeText(path); root.lastChild.textContent = `Copied ${path}`; } catch { root.lastChild.textContent = path; }
});
</script>
```

## Diff viewer
What changed between two versions, word by word.
> Build the comparison of two drafts of a lease.
- Words taken out are struck through and words put in are underlined, so colour isn't needed.
- Whole words change, never bits of a word.
- One press shows the new version clean.
- It says how many changes there are.
Avoid: red and green lines with no other sign, two columns on a phone, hiding a change of price among commas.
Done: someone who isn't a programmer finds the new rent in five seconds.
Also: code diff, compare changes
Stage: half 440
```html
<style>
/*btn*/
.u-diff { width: min(30rem, 100%); font: 1.125rem/1.65 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-diff header { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 8px 8px 20px; border-bottom: 1px solid var(--u-ink); }
.u-diff h3 { margin: 0; font-size: 1.25rem; line-height: 1.2; letter-spacing: -.025em; }
.u-diff .u-btn { flex: none; }
.u-diff p { margin: 0; padding: 18px 20px 22px; }
.u-diff del { padding: 2px 3px; color: var(--u-danger); text-decoration: line-through 2px; }
.u-diff ins { padding: 2px 4px; font-weight: 650; background: var(--u-tint); text-decoration: underline 2px; text-underline-offset: 4px; }
.u-diff.clean del { display: none; }
.u-diff.clean ins { padding: 0; font-weight: inherit; background: none; text-decoration: none; }
</style>
<section class="u-diff"><header><h3></h3><button type="button" class="u-btn" aria-pressed="false">Hide them</button></header><p></p></section>
<script>
const before = 'The rent is £410 a month, paid on the first. It covers water and the loading bay, but not electricity. Either side can end this with two months’ notice.';
const after = 'The rent is £435 a month, paid on the first. It covers water, heating and the loading bay, but not electricity. Mina can end this with one month’s notice, and Hollis Yard with three.';
const a = before.split(' '), b = after.split(' '), same = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) same[i][j] = a[i] === b[j] ? same[i + 1][j + 1] + 1 : Math.max(same[i + 1][j], same[i][j + 1]);
const parts = [];
const add = (kind, word) => { const last = parts.at(-1); if (last?.kind === kind) last.words.push(word); else parts.push({ kind, words: [word] }); };
for (let i = 0, j = 0; i < a.length || j < b.length;) {
  if (i < a.length && a[i] === b[j]) { add('', a[i]); i++; j++; }
  else if (j >= b.length || (i < a.length && same[i + 1][j] >= same[i][j + 1])) add('del', a[i++]);
  else add('ins', b[j++]);
}
const root = document.querySelector('.u-diff'), text = root.querySelector('p');
for (const { kind, words } of parts) { const el = kind ? document.createElement(kind) : new Text(); el.textContent = words.join(' '); text.append(el, ' '); }
const changes = parts.filter(({ kind }, i) => kind && !parts[i - 1]?.kind).length;
root.querySelector('h3').textContent = `${changes} changes since Monday`;
root.querySelector('button').addEventListener('click', ({ target }) => { const clean = root.classList.toggle('clean'); target.ariaPressed = clean; target.textContent = clean ? 'Show them' : 'Hide them'; });
</script>
```

## Log viewer
Lines arriving, and you decide when to follow.
> Build the live log of a greenhouse controller.
- It follows the newest line until you scroll up, then it stays put.
- While you read, a button counts the new ones and takes you back.
- Typing filters the lines without losing your place.
- Problems are marked with a word at the start.
Avoid: pulling the page away while someone reads, colour as the only sign of trouble, ten thousand lines in the page.
Done: you can read an old line while new ones keep coming.
Also: logs, console output
Stage: half 420
```html
<style>
/*btn*/
/*field*/
.u-log { position: relative; width: min(31rem, 100%); overflow: hidden; font: 1rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-log label { display: block; padding: 8px; border-bottom: 1px solid var(--u-ink); }
.u-log ol { height: 268px; margin: 0; padding: 8px 0; box-sizing: border-box; overflow-y: auto; list-style: none; font: .9375rem/1.45 ui-monospace, Menlo, Consolas, monospace; outline-offset: -4px; }
.u-log li { display: grid; grid-template-columns: 5.2rem 1fr; padding: 3px 16px; }
.u-log li.bad { font-weight: 700; color: var(--u-ground); background: var(--u-danger); }
.u-log time { opacity: .85; }
.u-log .u-btn { position: absolute; left: 50%; bottom: 12px; translate: -50% 0; }
.u-log .u-btn[hidden] { display: none; }
</style>
<section class="u-log" aria-label="Greenhouse log"><label><input class="u-input" type="search" placeholder="Only lines with…" aria-label="Only lines with"></label><ol tabindex="0"></ol><button type="button" class="u-btn main" hidden></button></section>
<script>
const root = document.querySelector('.u-log'), list = root.querySelector('ol'), only = root.querySelector('input'), jump = root.querySelector('button');
const says = ['Window 2 opened a little', 'Soil in bed 4 is dry', 'Watered bed 4 for 90 seconds', 'Problem: heater did not answer', 'Heater answered on the second try', '18.4° inside, 6.1° outside', 'Light down to 40%'], lines = [];
let clock = new Date(2026, 11, 23, 14, 2, 10), missed = 0, i = 0;
const atEnd = () => list.scrollHeight - list.scrollTop - list.clientHeight < 24;
const row = ({ time, text }) => { const li = document.createElement('li'), when = document.createElement('time'); li.className = text.startsWith('Problem') ? 'bad' : ''; when.textContent = time; li.append(when, text); li.hidden = !text.toLowerCase().includes(only.value.toLowerCase()); return li; };
const add = () => {
  clock = new Date(+clock + 7000 + i % 3 * 4000);
  const line = { time: clock.toLocaleTimeString('en-GB'), text: says[i++ % says.length] }, follow = atEnd();
  lines.push(line); list.append(row(line));
  if (lines.length > 500) { lines.shift(); list.firstChild.remove(); }
  if (follow) list.scrollTop = list.scrollHeight; else { missed++; jump.hidden = false; jump.textContent = `${missed} new ${missed === 1 ? 'line' : 'lines'}`; }
};
list.addEventListener('scroll', () => { if (atEnd()) { missed = 0; jump.hidden = true; } });
jump.addEventListener('click', () => { list.scrollTop = list.scrollHeight; list.focus(); });
only.addEventListener('input', () => { list.replaceChildren(...lines.map(row)); list.scrollTop = list.scrollHeight; });
for (let n = 0; n < 12; n++) add();
setInterval(add, 2500);
</script>
```

## Film credits
Everybody who helped, going up slowly.
> Build the thank-yous at the end of a film that a village made about itself.
- It rolls at reading speed. Put your finger on it and it stops.
- You can go back up to find your mum.
- What they did is on the left and who they are is on the right. They meet in the middle.
- Everybody's the same size, including whoever held the umbrella.
- If somebody's asked for less movement it stays still, and they scroll it.
Avoid: a speed nobody can read, no way to stop it, the caterers in tiny letters.
Done: the goat gets the last line.
Also: end credits, credits roll, rolling credits, acknowledgements, contributors, thanks
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-roll { --w: 21rem; } .u-roll .screen { height: 400px; overflow-y: auto; scrollbar-width: none; color: #fffaf0; background: #17191c; border-radius: 8px; } .u-roll .screen::-webkit-scrollbar { display: none; } .u-roll .screen:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 3px; } .u-roll .reel { padding: 130px 14px 170px; } .u-roll h3 { margin-bottom: 44px; font-size: 2.25rem; text-align: center; } .u-roll dl { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 14px; line-height: 1.25; } .u-roll dt { text-align: right; opacity: .8; } .u-roll dd { font-weight: 800; } .u-roll .gap { grid-column: 1 / -1; height: 34px; } .u-roll .end { margin-top: 90px; font-size: 1.375rem; line-height: 1.15; font-weight: 850; letter-spacing: -.03em; text-align: center; text-wrap: balance; } .u-roll .u-btn { width: 100%; margin-top: 10px; }
</style>
<section class="u-box u-roll"><div class="screen" tabindex="0" role="region" aria-label="Credits"><div class="reel"></div></div><button type="button" class="u-btn"></button></section>
<script>
const parts = [[['Ruth', 'Ruth'], ['Bill', 'Bill'], ['A stranger', 'Tom'], ['The goat', 'Itself']], [['Written by', 'Marnie'], ['Rewritten by', 'Bill'], ['Put back by', 'Marnie']], [['Camera', 'Priya'], ['Second camera', 'Priya’s phone'], ['Umbrella', 'Joss'], ['Other umbrella', 'Mei']], [['Tea', 'Ines'], ['More tea', 'Ines'], ['Goat catching', 'Ola, Joss, Mei'], ['Bus', 'The 14:10']]], root = document.querySelector('.u-roll'), screen = root.querySelector('.screen'), button = root.querySelector('button'), calm = matchMedia('(prefers-reduced-motion: reduce)'); let on = !calm.matches, held = false, at = 40, last;
root.querySelector('.reel').innerHTML = `<h3>A Quiet Week in Dent</h3><dl>${parts.map(p => p.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')).join('<div class="gap"></div>')}</dl><p class="end">No goats were harmed. One gate was.</p>`;
const show = () => { button.textContent = on ? 'Hold it there' : 'Roll it'; }, step = now => { const by = Math.min(50, now - (last ?? now)) * .032; last = now; if (on && !held) { at += by; if (at >= screen.scrollHeight - screen.clientHeight) { on = false; show(); } screen.scrollTop = at; } else at = screen.scrollTop; requestAnimationFrame(step); };
button.addEventListener('click', () => { if (!on && screen.scrollTop >= screen.scrollHeight - screen.clientHeight - 2) at = screen.scrollTop = 0; on = !on; show(); }); for (const [type, yes] of [['pointerdown', true], ['pointerenter', true], ['pointerleave', false], ['pointerup', false], ['pointercancel', false], ['focus', true], ['blur', false]]) screen.addEventListener(type, event => { if (type !== 'pointerup' || event.pointerType !== 'mouse') held = yes; }); screen.addEventListener('wheel', () => { at = screen.scrollTop; }, { passive: true }); screen.scrollTop = at; show(); requestAnimationFrame(step);
</script>
```

## Curved text
Words that go round something.
> Build the badge for a cheese club, where the name goes round the outside.
- Type anything and the letters spread out to fit. Something short goes round more than once.
- It's real text on a real curve, so it can be read out, found and copied.
- You can have it all the way round, or just over the top.
- Nothing's upside down unless it goes the whole way.
Avoid: a picture of some words, letters stretched to fill the space, spinning it for no reason.
Done: it says "Dent Cheese Club, Tuesdays", and it fits.
Also: text on a path, circular text, round badge, arched text, seal, emblem, logo text
Stage: 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-curved-text { --w: 19rem; } .u-curved-text svg { display: block; margin-bottom: 14px; overflow: visible; } .u-curved-text text { font: 850 33px var(--u-font); fill: #17191c; white-space: pre; } .u-curved-text .how { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; } .u-curved-text .how .u-btn { --pad: 4px; }
</style>
<section class="u-box u-curved-text"><svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="147" fill="#f8b62b" stroke="#17191c" stroke-width="4"/><circle cx="150" cy="150" r="97" fill="#fffaf0" stroke="#17191c" stroke-width="4"/><g stroke="#17191c" stroke-width="4" stroke-linejoin="round"><path fill="#ffd97a" d="M88 158l108-46q20 12 20 40v14l-128 14z"/><path fill="#f8b62b" d="M88 158l128-14v36l-128 14z"/><circle cx="122" cy="174" r="7" fill="#fffaf0"/><circle cx="168" cy="164" r="9" fill="#fffaf0"/><circle cx="194" cy="172" r="4" fill="#fffaf0"/></g><path id="u-ring" fill="none"/><text><textPath href="#u-ring"></textPath></text></svg><input class="u-input" value="Dent Cheese Club, Tuesdays" maxlength="34" aria-label="What it says"><div class="how"><button type="button" class="u-btn">All the way</button><button type="button" class="u-btn">Over the top</button></div></section>
<script>
const root = document.querySelector('.u-curved-text'), text = root.querySelector('text'), inside = root.querySelector('textPath'), field = root.querySelector('input'), how = root.querySelector('.how'), ring = root.querySelector('#u-ring'), r = 110; let whole = true;
// Measure the words with no gaps, then share out whatever's left between the letters.
const show = () => { let words = field.value.trim() || ' '; const full = 2 * Math.PI * r, room = whole ? full : full * .56, tilt = whole ? 0 : 100, measure = () => { inside.textContent = words; return text.getComputedTextLength(); }; text.style.letterSpacing = '0'; text.style.fontSize = '33px'; ring.setAttribute('d', whole ? `M150 ${150 + r}a${r} ${r} 0 1 1 .01 0` : (() => { const at = a => [150 + r * Math.sin(a * Math.PI / 180), 150 - r * Math.cos(a * Math.PI / 180)].map(n => n.toFixed(2)); return `M${at(-tilt)}A${r} ${r} 0 1 1 ${at(tilt)}`; })()); let long = measure(); if (whole) { words = ` ${words} `.repeat(Math.max(1, Math.floor(room / long / 1.15))); long = measure(); } if (long > room * .97) { text.style.fontSize = `${33 * room * .97 / long}px`; long = room * .97; } text.style.letterSpacing = `${((room - long) / (words.length - (whole ? 0 : 1) || 1)).toFixed(2)}px`; [...how.children].forEach((b, i) => { b.ariaPressed = whole === !i; }); };
field.addEventListener('input', show); how.addEventListener('click', event => { const i = [...how.children].indexOf(event.target); if (i >= 0) { whole = !i; show(); } }); show(); document.fonts?.ready.then(show);
</script>
```

## Middle truncation
Long names lose their middle, because the end's the bit you need.
> Build the list of files on a surveyor's laptop, where every one starts with "Mill_Road_survey".
- The start and the end always show. Whatever doesn't fit goes from the middle.
- It cuts no more than it has to. Give it more room and more comes back.
- Copy any part of one and you get the whole name. It's read out whole too.
- The bit that's different is at the end, in heavier letters.
Avoid: nine rows of "Mill_Road_survey_20…", losing the ".pdf", having to point at each one to find out.
Done: she sent the final one, not the final final one.
Also: ellipsis, truncate, long file names, text overflow, shorten, clip text
Stage: half 460
```html
<style>
/*kit*/
/*range*/
/*sr*/
.u-mid { --w: 32rem; } .u-mid h3 { font-size: 1.75rem; } .u-mid ul { width: var(--room, 60%); margin: 14px 0; } .u-mid li { position: relative; display: grid; grid-template-columns: 26px minmax(0, 1fr); align-items: center; gap: 12px; min-height: 52px; border-top: 1px solid; } .u-mid li:last-child { border-bottom: 1px solid; } .u-mid li svg { stroke: #17191c; stroke-width: 2; stroke-linejoin: round; } .u-mid .name { display: flex; font-size: 1.0625rem; white-space: pre; } .u-mid .name span { min-width: 0; overflow: hidden; text-overflow: ellipsis; } .u-mid .name b { flex: none; font-weight: 800; } .u-mid label { display: grid; font-weight: 650; }
</style>
<section class="u-box u-mid"><h3>Four files, and only one’s right</h3><ul></ul><label>Room for the names<span class="u-range"><input type="range" min="40" max="100"></span></label></section>
<script>
const files = [['Mill_Road_survey_2026_with_the_wall_', 'draft.pdf', '#fff'], ['Mill_Road_survey_2026_with_the_wall_', 'final.pdf', '#c8dc4b'], ['Mill_Road_survey_2026_with_the_wall_', 'final_final.pdf', '#fff'], ['Mill_Road_photos_before_the_goat_', 'IMG_0412.jpg', '#fff']], root = document.querySelector('.u-mid'), list = root.querySelector('ul'), slide = root.querySelector('input');
// Two pieces side by side: the first may shrink, and the second never does. No measuring.
list.innerHTML = files.map(([start, end, k]) => `<li title="${start}${end}"><svg viewBox="0 0 26 32" aria-hidden="true"><path fill="${k}" d="M2 2h14l8 8v20H2zM16 2v8h8"/></svg><span class="u-sr">${start}${end}</span><span class="name" aria-hidden="true"><span>${start}</span><b>${end}</b></span></li>`).join('');
list.addEventListener('copy', event => { const chosen = getSelection(); event.clipboardData.setData('text/plain', [...list.children].filter(li => chosen.containsNode(li, true)).map(li => li.title).join('\n')); event.preventDefault(); });
const show = () => { slide.parentNode.style.setProperty('--at', (slide.value - 40) / 60); list.style.setProperty('--room', `${slide.value}%`); }; slide.value = innerWidth < 420 ? 100 : 62; slide.addEventListener('input', show); show();
</script>
```
