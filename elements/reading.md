---
title: Reading
order: 35
group: Reading and media
intro: Someone has sat down to read. Keep the line short, the type big and everything else out of the way until it's asked for.
ink: ink
cover: scroll-story 540
---

## Article header
A headline with room to be one.
> Build the top of a long read in a magazine about islands.
- The headline is set as large as the line allows, and breaks where the sense does.
- One sentence underneath says what you'd get from reading on.
- Who wrote it, who drew it and how long it takes are on one line.
- There's one drawing, and it goes right to the edges.
Avoid: a category tag, share buttons before the first word, a stock photo with text over it.
Done: you know in five seconds if it's for you.
Also: headline, standfirst, byline, post header, long read
Stage: wide 540
```html
<style>
/*kit*/
.u-headline { --w: 60rem; } .u-headline h3 { font-size: clamp(2.75rem, 11vw, 6.5rem); line-height: .88; letter-spacing: -.065em; text-wrap: balance; } .u-headline .stand { max-width: 36rem; margin: 20px 0 16px; font-size: clamp(1.25rem, 3vw, 1.625rem); line-height: 1.25; letter-spacing: -.02em; text-wrap: pretty; } .u-headline svg { margin-bottom: 20px; }
</style>
<header class="u-box u-headline"><svg viewBox="0 0 960 150" preserveAspectRatio="xMidYMax slice" height="150" aria-hidden="true"><path fill="#8ecbf5" d="M0 0h960v150H0z"/><circle cx="700" cy="52" r="30" fill="#f8b62b"/><path fill="#2f55e0" d="M0 118h960v32H0z"/><path fill="#17191c" d="M392 122q30-30 78-34 60-8 98 34z"/><path fill="#fff" stroke="#17191c" stroke-width="3" d="m462 92 6-62h20l6 62z"/><path fill="#f2542d" stroke="#17191c" stroke-width="3" d="M464 72h28l-2-20h-24zM464 30h28v-12l-14-10-14 10z"/><path fill="#fffaf0" fill-opacity=".7" d="M492 18 960-14v64z"/></svg><h3>The last man on the light</h3><p class="stand">They automated the lighthouse in 1998. Nobody told Alasdair he had to leave, so he didn’t.</p><p>Words by <b>Ines Duarte</b>, drawings by <b>Femi Alabi</b>. Eleven minutes, best with a cup of tea.</p></header>
```

## Drop cap
A first letter with some weight behind it.
> Build the opening of a chapter for an online book of ghost stories.
- The first letter stands three lines tall and its foot sits on the third line.
- The first few words carry on in bold, to lead you off it.
- It can hang in the margin, sit in a box or stand on its own.
- A screen reader still hears the whole word.
Avoid: a swirly typeface, a letter that floats between lines, one on every paragraph.
Done: it feels like the start of something.
Also: initial letter, first letter, chapter opening
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-cap { --w: 34rem; } .u-cap > p { min-height: 15.4rem; font-size: 1.1875rem; line-height: 1.6rem; } .u-cap > p > span:first-child { float: left; font-weight: 850; letter-spacing: -.04em; } .u-cap[data-kind="0"] p > span:first-child { margin: 0 10px 0 0; font-size: 6.5rem; line-height: 4.75rem; } .u-cap[data-kind="1"] p > span:first-child { display: grid; place-items: center; width: 4.9rem; height: 4.7rem; margin: 3px 14px 0 0; font-size: 4.25rem; line-height: 1; color: #17191c; background: #f8b62b; border: 2px solid #17191c; } .u-cap[data-kind="2"] p { padding-left: clamp(76px, 22vw, 96px); } .u-cap[data-kind="2"] p > span:first-child { margin-left: calc(-1 * clamp(76px, 22vw, 96px)); font-size: 6.5rem; line-height: 4.75rem; } .u-cap div { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<section class="u-box u-cap" data-kind="1"><p><span aria-hidden="true">N</span><span class="u-sr">N</span><b>obody had lived at Marrow End</b> since the piano fell through the floor. So when the kettle began to whistle, at ten past four on the wettest Sunday of the year, Edith did what any sensible person would do. She got down two cups. It is rude to let a guest drink alone, whether or not you can see them.</p><div role="group" aria-label="First letter"><button type="button" class="u-btn">Plain</button><button type="button" class="u-btn">Boxed</button><button type="button" class="u-btn">In the margin</button></div></section>
<style>
/*sr*/
</style>
<script>
const cap = document.querySelector('.u-cap'), kinds = [...cap.querySelectorAll('button')], show = n => { cap.dataset.kind = n; kinds.forEach((b, i) => { b.ariaPressed = i === n; }); };
kinds.forEach((b, i) => b.addEventListener('click', () => show(i))); show(1);
</script>
```

## Side notes
Asides that stay aside.
> Build the page for an essayist who can't resist a tangent.
- Notes sit in the margin, level with the line they belong to.
- On a phone the margin's gone, so a number opens the note under its line.
- They're set smaller, but not so small you need glasses.
- You can read the whole piece and ignore every one.
Avoid: footnotes at the bottom of a scroll, boxes round the notes, a hover.
Done: the best joke is in the margin, and people find it.
Also: margin notes, sidenotes, asides, annotations
Stage: wide 420
```html
<style>
/*kit*/
.u-aside { --w: 52rem; counter-reset: n; font-size: 1.25rem; line-height: 1.55; } .u-aside p { width: 62%; } .u-aside p + p { margin-top: 1em; } .u-aside button { min-width: 24px; height: 24px; margin: 0 1px; padding: 0 5px; font: 750 .9375rem/1 var(--u-font); color: #17191c; vertical-align: .3em; background: #f8b62b; border: 1px solid #17191c; border-radius: 4px; cursor: pointer; } .u-aside small { float: right; clear: right; width: 53%; margin: 4px -61% 12px 0; padding-top: 8px; font-size: 1rem; line-height: 1.4; border-top: 3px solid; } .u-aside small b { margin-right: 4px; }
@media (max-width: 40rem) { .u-aside { font-size: 1.125rem; } .u-aside p { width: 100%; } .u-aside small { display: none; float: none; width: 100%; margin: 8px 0 10px; } .u-aside .open + small { display: block; } }
</style>
<article class="u-box u-aside"><p>My grandmother kept bees for forty years and never once wore a veil.<button type="button" aria-label="Note 1">1</button><small><b>1</b>She did wear lipstick. “They like to see where you’re speaking from.”</small> She said they knew her by her cough, which I believed until I was thirty, and then again after I met them.</p><p>When she died somebody had to go and tell the hive. It’s an old custom,<button type="button" aria-label="Note 2">2</button><small><b>2</b>You knock with the door key. If you don’t, they leave. Nobody could tell me where they go.</small> and it fell to me, because I was the only one who wasn’t crying and had shoes on.</p></article>
<script>
document.querySelector('.u-aside').addEventListener('click', event => { if (event.target.matches('button')) event.target.ariaExpanded = event.target.classList.toggle('open'); });
</script>
```

## Footnote
The line opens and the note is inside.
> Build the footnotes for an online history journal.
- Pressing the number parts the page and shows the note right there.
- You never lose your place, because you never leave it.
- The source is set out so you could find it in a library.
- All of them are still listed at the end, for printing.
Avoid: a jump to the bottom and a tiny arrow back, a popup over the sentence, "ibid."
Done: people read the notes, which has never happened before.
Also: endnote, reference, source note, superscript
Stage: half 460
```html
<style>
/*kit*/
.u-footnote { --w: 34rem; font-size: 1.1875rem; line-height: 1.55; } .u-footnote button { height: 26px; min-width: 26px; padding: 0 6px; font: 800 .9375rem/1 var(--u-font); color: var(--u-ink); vertical-align: .25em; background: none; border: 0; border-bottom: 3px solid #f2542d; cursor: pointer; } .u-footnote [aria-expanded="true"] { color: #fff; background: #17191c; border-color: #17191c; } .u-footnote .hold { white-space: nowrap; } .u-footnote .slit { display: block; margin: 8px 0; padding: 14px 18px; font-size: 1rem; line-height: 1.45; color: #fff; background: #17191c; animation: part .2s; } @keyframes part { from { padding-block: 0; line-height: 0; } }
</style>
<article class="u-box u-footnote"><p>In the winter of 1816 the Thames froze hard enough to hold a printing <span class="hold">press,<button type="button" aria-expanded="false" aria-label="Note 1">1</button></span> and hawkers sold gingerbread on the ice.<span class="slit" hidden>A bookseller printed cards on it that say “Printed on the Ice”. One is in the Museum of London, box 14, and it has a tea stain.</span> An elephant was led across below Blackfriars <span class="hold">Bridge<button type="button" aria-expanded="false" aria-label="Note 2">2</button></span> to prove it was safe.<span class="slit" hidden>Two diaries mention the elephant. Neither of them was there. J. Marsh, <i>Cold Comfort</i>, page 212.</span> It thawed four days later, rather quickly.</p></article>
<script>
document.querySelectorAll('.u-footnote button').forEach((b, i) => b.addEventListener('click', () => { const note = document.querySelectorAll('.u-footnote .slit')[i]; note.hidden = !note.hidden; b.ariaExpanded = !note.hidden; }));
</script>
```

## Key points
Ten seconds, one minute, or the lot.
> Build the summary for a council's 40-page report on bins.
- You say how long you've got, and the page is that long.
- The short version is a true sentence, not a teaser.
- Longer versions add to it. They never contradict it.
- The number of words is shown, so nobody's fooled.
Avoid: "TL;DR", bullet points that start with a verb, a sparkle icon.
Done: the councillor reads one minute and votes properly.
Also: summary, key takeaways, at a glance, abstract
Stage: half 460
```html
<style>
/*kit*/
/*range*/
.u-brief { --w: 34rem; } .u-brief .ends { display: flex; justify-content: space-between; gap: 20px; font-weight: 700; } .u-brief .ends span { text-wrap: balance; } .u-brief .ends span + span { text-align: right; } .u-brief .text { min-height: 15rem; margin-top: 16px; } .u-brief .text p { padding-top: 12px; margin-top: 12px; border-top: 1px solid var(--u-line); } .u-brief .text p:first-child { margin: 0; padding: 0; border: 0; font-size: 1.75rem; line-height: 1.15; font-weight: 800; letter-spacing: -.04em; text-wrap: balance; }
</style>
<section class="u-box u-brief"><div class="ends"><span>I’ve got ten seconds</span><span>and the kettle’s on</span></div><div class="u-range"><input type="range" min="0" max="3" value="1" aria-label="How long have you got?"></div><div class="text" role="status"></div></section>
<script>
const parts = ['Food waste is going up, and it’s costing us more than the libraries do.', 'We collected 4,100 tonnes last year. A third of it was still in its packet.', 'The streets with small green bins threw away 18% less than the ones without. The bins cost £4 each and last about nine years.', 'We recommend the green bins for every street, starting with the two estates where the lorries already stop twice a week. It pays for itself in fourteen months. After that it pays for the mobile library.'], brief = document.querySelector('.u-brief'), slider = brief.querySelector('input');
const show = () => { const n = +slider.value; brief.querySelector('.text').innerHTML = parts.slice(0, n + 1).map(p => `<p>${p}</p>`).join(''); slider.parentNode.style.setProperty('--at', n / 3); slider.setAttribute('aria-valuetext', `${parts.slice(0, n + 1).join(' ').split(' ').length} words`); };
slider.addEventListener('input', show); show();
</script>
```

## How-to steps
What you need, then what you do.
> Build the instructions for mending a bicycle puncture.
- What you need comes first, before your hands are dirty.
- One thing happens in each step, with a drawing of it.
- You tick a step off, so you know where you were.
- The step people get wrong says so.
Avoid: step 1 of 14, a video, "Simply remove the tyre".
Done: it's mended before the rain starts.
Also: instructions, tutorial steps, guide, numbered list
Stage: half 560
```html
<style>
/*kit*/
/*tick*/
.u-how { --w: 34rem; } .u-how h3 { font-size: 2rem; } .u-how h3 + p { margin: 6px 0 14px; } .u-how label { display: grid; grid-template-columns: 74px 1fr 24px; gap: 14px; align-items: center; padding: 10px 0; border-top: 1px solid var(--u-line); cursor: pointer; } .u-how label svg { background: #fff; border: 1.5px solid #17191c; border-radius: 6px; } .u-how label b { display: block; font-size: 1.125rem; line-height: 1.2; letter-spacing: -.02em; } .u-how label:has(:checked) :is(b, span) { text-decoration: line-through; } .u-how label:has(:checked) svg { background: #c8dc4b; }
</style>
<section class="u-box u-how"><h3>Mend a puncture</h3><p>You need two spoons, a patch, some glue and a bowl of water.</p></section>
<script>
const wheel = '<circle cx="37" cy="37" r="26" fill="none"/><circle cx="37" cy="37" r="19" fill="none"/>', steps = [['Lift the tyre off', 'One spoon holds, the other slides round.', `${wheel}<path fill="#8ecbf5" d="m54 14 13-8 4 7-13 8z"/>`], ['Find the hole', 'Pump it up and look for bubbles.', '<path fill="#8ecbf5" d="M8 40h58l-8 24H16z"/><path fill="none" d="M20 40q17-26 34 0"/><circle cx="37" cy="17" r="4" fill="#fff"/><circle cx="45" cy="9" r="3" fill="#fff"/>'], ['Glue, then wait', 'Five minutes. Everyone rushes this.', '<circle cx="37" cy="37" r="24" fill="#f8b62b"/><path fill="none" stroke-width="4" d="M37 22v15l10 7"/>'], ['Patch on, tyre back', 'Feel inside for the thorn first.', `${wheel}<path fill="#f2542d" d="M44 8h16v16H44z"/>`]], how = document.querySelector('.u-how');
how.insertAdjacentHTML('beforeend', steps.map(([name, note, art], i) => `<label><svg viewBox="0 0 74 74" stroke="#17191c" stroke-width="3" stroke-linejoin="round" aria-hidden="true">${art}</svg><span><b>${i + 1}. ${name}</b>${note}</span><input type="checkbox" class="u-tick" ${i ? '' : 'checked'}></label>`).join(''));
</script>
```

## Do and don't
Same box, two backs.
> Build the lifting advice for a removals firm's new starters.
- The two pictures are the same except for the thing that matters.
- Each side has one sentence, and the wrong one says what it costs you.
- A tick and a cross go with the colours, for people who can't tell them apart.
- The right way comes second, so it's the one you remember.
Avoid: photos of actors in hard hats, a list of ten rules, red and green alone.
Done: nobody's off work with their back.
Also: dos and don'ts, right and wrong, guideline, example pair
Stage: half 420
```html
<style>
/*kit*/
.u-both { --w: 34rem; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; } .u-both svg { background: var(--k); border: 2px solid #17191c; border-radius: var(--u-r-panel) var(--u-r-panel) 0 0; } .u-both figcaption { display: grid; grid-template-columns: 34px 1fr; gap: 10px; padding: 12px; color: #17191c; background: #fff; border: 2px solid #17191c; border-top: 0; border-radius: 0 0 var(--u-r-panel) var(--u-r-panel); } .u-both figcaption svg { background: none; border: 0; } .u-both b { display: block; font-size: 1.125rem; }
@media (max-width: 26rem) { .u-both { gap: 8px; } .u-both figcaption { grid-template-columns: 1fr; gap: 4px; padding: 10px; } .u-both figcaption svg { width: 26px; } }
</style>
<div class="u-box u-both"><figure style="--k: #ffbfa8"><svg viewBox="0 0 200 180" role="img" aria-label="Someone bent double over a box with straight legs" fill="none" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M0 164h200"/><path fill="#c98a52" d="M112 122h52v42h-52z"/><path stroke-width="17" stroke="#17191c" d="M70 156V98q4-38 46-28"/><path stroke-width="11" stroke="#f2542d" d="M70 156V98q4-38 46-28"/><path stroke-width="11" d="M118 72v44"/><circle cx="142" cy="66" r="15" fill="#e3ad82"/><path stroke="#b0300c" stroke-width="5" d="M54 60 40 46M74 46 70 28M46 82l-18-4"/></svg><figcaption><svg viewBox="0 0 34 34" fill="none" stroke="#b0300c" stroke-width="7" aria-hidden="true"><path d="m6 6 22 22M28 6 6 28"/></svg><span><b>Not like this</b>Your back takes all of it.</span></figcaption></figure><figure style="--k: #b9e3c8"><svg viewBox="0 0 200 180" role="img" aria-label="Someone crouching with a straight back, holding the box close" fill="none" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M0 164h200"/><path stroke-width="17" d="M58 156h20l22-28-34-14 10-52"/><path stroke-width="11" stroke="#f2542d" d="M58 156h20l22-28-34-14 10-52"/><path fill="#c98a52" d="M104 104h52v42h-52z"/><path stroke-width="11" d="M78 72 98 118h14"/><circle cx="82" cy="38" r="15" fill="#e3ad82"/></svg><figcaption><svg viewBox="0 0 34 34" fill="none" stroke="#16794a" stroke-width="7" aria-hidden="true"><path d="m5 18 8 9L29 7"/></svg><span><b>Like this</b>Bend your knees and hug it.</span></figcaption></figure></div>
```

## Interview
You can tell who's talking.
> Build the question-and-answer page for a music magazine.
- Questions are bold and short. Answers are as long as they are.
- Names appear once, at the start, and after that the type tells you.
- The best thing she said is pulled out big, where she said it.
- The questions are also a list, so you can jump to one.
Avoid: "Q:" and "A:" down the side, a photo for every line, chat bubbles.
Done: you hear her voice.
Also: q and a, question and answer, conversation, profile
Stage: half 560
```html
<style>
/*kit*/
.u-talked { --w: 33rem; font-size: 1.0625rem; line-height: 1.5; } .u-talked h4 { margin: 20px 0 4px; font-size: 1.25rem; line-height: 1.2; font-weight: 800; letter-spacing: -.03em; } .u-talked h4:first-child { margin-top: 0; } .u-talked blockquote { margin: 16px 0 0; font-size: clamp(2rem, 9vw, 2.75rem); line-height: .95; font-weight: 850; letter-spacing: -.06em; text-wrap: balance; } .u-talked blockquote::before { content: ""; display: block; width: 64px; height: 12px; margin-bottom: 12px; background: #f2542d; }
</style>
<article class="u-box u-talked"><h4>You recorded the album in a swimming pool. Why?</h4><p><b>Mina Aoki:</b> It was empty, and it was free. The pool shuts in February and my uncle has the key. We put the piano in the deep end and it took nine of us to get it out.</p><h4>Did it sound how you hoped?</h4><p>No, it sounded like a swimming pool. So we wrote slower songs.</p><blockquote>You can’t argue with a room.</blockquote><h4>What’s next?</h4><p>My uncle also has the key to a church.</p></article>
```

## Poem
Lines end where the poet ended them.
> Build the poem page for a small press.
- A line that's too long for the phone turns over with an indent, so you can tell.
- Every fifth line is numbered, for people who are studying it.
- Verses have a proper gap between them.
- The name of the poet comes after the poem, not before.
Avoid: centred text, italics, a picture of a sunset.
Done: someone reads it out loud.
Also: verse, lyrics, stanza, line numbers
Stage: half 500
```html
<style>
/*kit*/
.u-poem { --w: 30rem; } .u-poem h3 { margin-bottom: 18px; font-size: 2.25rem; } .u-poem ol { margin-bottom: 1.1em; font-size: 1.1875rem; line-height: 1.5; counter-reset: line var(--from, 0); } .u-poem ol li { position: relative; padding-left: calc(2.6rem + 1.4em); text-indent: -1.4em; counter-increment: line; } .u-poem .five::before { content: counter(line); position: absolute; left: 0; text-indent: 0; font-size: 1rem; font-weight: 700; }
</style>
<article class="u-box u-poem"><h3>What the bins said</h3><ol><li>We come out on Tuesdays,</li><li>shoulder to shoulder along the kerb</li><li>like guests who got here early</li><li>and won’t be the first to knock.</li></ol><ol style="--from: 4"><li class="five">We know what you had for tea on your birthday, and who didn’t come.</li><li>We know about the letters.</li></ol><ol style="--from: 6"><li>By eight we are lighter.</li><li>By nine you have wheeled us back</li><li>and shut the gate, and gone in,</li><li class="five">and started again.</li></ol><p>Dilys Pugh</p></article>
```

## Script page
Find your lines.
> Build the script reader for an amateur dramatics group.
- It's set like a real script, so an actor's at home in it.
- You say who you're playing and your lines light up.
- You can hide your own lines and test yourself, one press at a time.
- Directions are quieter than speech.
Avoid: a chat layout, colour for every character, tiny typewriter type.
Done: Gerald finally knows act two.
Also: screenplay, play script, lines, theatre
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-script { --w: 33rem; } .u-script nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 14px; } .u-script .page { padding: 20px clamp(16px, 5vw, 30px); color: #17191c; background: #fff; border: 1px solid #17191c; } .u-script .page p { margin-top: 12px; } .u-script .page p:first-child { margin: 0; } .u-script .way { font-style: italic; } .u-script .say { padding: 4px 8px; margin-inline: -8px; } .u-script .say b { display: block; } .u-script .mine { background: #ffe08a; } .u-script .mine button { display: block; width: 100%; min-height: 28px; padding: 0; background: #17191c; border: 0; border-radius: 3px; cursor: pointer; }
</style>
<section class="u-box u-script"><nav role="group" aria-label="I’m playing"><b>I’m</b><button type="button" class="u-btn">Gerald</button><button type="button" class="u-btn">Maeve</button><button type="button" class="u-btn" style="margin-left: auto">Test me</button></nav><div class="page"></div></section>
<script>
const lines = [['', 'A kitchen. Rain. GERALD is under the table with a torch.'], ['Maeve', 'You said you’d fixed it.'], ['Gerald', 'I said I’d found it.'], ['Maeve', 'And have you?'], ['Gerald', 'I’ve found something.'], ['', 'He holds up a boot. It isn’t his.'], ['Maeve', 'Put that back, Gerald.']], script = document.querySelector('.u-script'), [gerald, maeve, test] = script.querySelectorAll('nav button'), page = script.querySelector('.page'); let me = 'Gerald', hide = false;
const show = () => { page.innerHTML = lines.map(([who, line]) => who ? `<p class="say ${who === me ? 'mine' : ''}"><b>${who}</b>${who === me && hide ? '<button type="button" aria-label="Show my line"></button>' : line}</p>` : `<p class="way">${line}</p>`).join(''); gerald.ariaPressed = me === 'Gerald'; maeve.ariaPressed = me === 'Maeve'; test.ariaPressed = hide; };
for (const b of [gerald, maeve]) b.addEventListener('click', () => { me = b.textContent; show(); }); test.addEventListener('click', () => { hide = !hide; show(); }); page.addEventListener('click', event => { if (event.target.matches('button')) { const i = [...page.children].indexOf(event.target.closest('p')); event.target.replaceWith(lines[i][1]); } }); show();
</script>
```

## Two languages
Both, side by side, line for line.
> Build the reader for a book of folk tales in Spanish and English.
- Each sentence lines up with its other half.
- Pressing one lights up both, so you can see which words do the work.
- You can cover one side and test yourself.
- On a phone they take turns, a sentence at a time.
Avoid: a language switch that hides the other one, a tooltip on every word, flags.
Done: a learner reads a page without a dictionary.
Also: parallel text, bilingual, translation, dual language
Stage: wide 460
```html
<style>
/*kit*/
/*btn*/
.u-twin { --w: 54rem; } .u-twin > div { display: grid; gap: 2px 24px; margin-bottom: 16px; } .u-twin .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 0 28px; width: 100%; padding: 9px 12px; font: inherit; font-size: 1.1875rem; line-height: 1.45; text-align: left; color: inherit; background: none; border: 0; border-radius: 5px; cursor: pointer; } .u-twin .pair:hover { background: #ffffff90; } .u-twin [aria-pressed="true"] { color: #17191c; background: #ffe08a; } .u-twin.hide .pair:not([aria-pressed="true"]) span + span { color: transparent; background: #17191c22; border-radius: 4px; }
@media (max-width: 40rem) { .u-twin .pair { grid-template-columns: 1fr; font-size: 1.0625rem; } .u-twin .pair span:first-child { font-weight: 700; } }
</style>
<section class="u-box u-twin"><div></div><button type="button" class="u-btn" aria-pressed="false">Cover the English</button></section>
<script>
const lines = [['Había una vez un burro que sabía leer.', 'There was once a donkey who could read.'], ['No le servía de mucho, porque nadie le escribía.', 'It wasn’t much use to him, because nobody wrote to him.'], ['Un martes llegó una carta.', 'One Tuesday a letter came.'], ['La leyó despacio, y luego otra vez.', 'He read it slowly, and then again.'], ['Era para el vecino.', 'It was for next door.']], twin = document.querySelector('.u-twin'), box = twin.querySelector('div'), cover = twin.querySelector('.u-btn');
box.innerHTML = lines.map(([a, b], i) => `<button type="button" class="pair" aria-pressed="${i === 0}"><span lang="es">${a}</span><span>${b}</span></button>`).join('');
box.addEventListener('click', event => { const on = event.target.closest('button'); if (on) for (const b of box.children) b.ariaPressed = b === on; }); cover.addEventListener('click', () => { cover.ariaPressed = twin.classList.toggle('hide'); });
</script>
```

## Glossary term
Ask once, and it's on your list.
> Build the letter a hospital sends to explain an operation.
- Words you might not know have a dotted line. Nothing else does.
- Pressing one adds it to a list at the side, with what it means.
- The list is yours: it only has the words you asked about.
- You can print it and take it with you.
Avoid: definitions on hover, every third word underlined, a link to a wiki.
Done: they ask the surgeon better questions.
Also: definition, jargon, term, explain
Stage: half 480
```html
<style>
/*kit*/
.u-gloss { --w: 34rem; } .u-gloss > p { font-size: 1.1875rem; line-height: 1.6; } .u-gloss > p span { white-space: nowrap; } .u-gloss > p button { padding: 0; font: inherit; color: inherit; background: none; border: 0; border-bottom: 3px dotted #b0300c; cursor: pointer; } .u-gloss > p .got { color: #17191c; background: #ffe08a; border-bottom-style: solid; } .u-gloss aside { color: #17191c; margin-top: 18px; padding: 14px 16px; background: #fff; border: 1px solid #17191c; border-radius: var(--u-r-panel); min-height: 11rem; } .u-gloss dt { margin-top: 10px; font-weight: 750; }
</style>
<section class="u-box u-gloss"><p>We’ll do the operation under a <span><button type="button">spinal</button>,</span> so you’ll be awake. Dr Osei will make a small cut, look inside with an <span><button type="button">arthroscope</button>,</span> and trim the torn <span><button type="button">meniscus</button>.</span> You can go home the same day.</p><aside><b>Words you asked about</b><dl role="status"></dl></aside></section>
<script>
const means = { spinal: 'An injection in your lower back. You’re numb from the waist down for about three hours.', arthroscope: 'A camera as thin as a pencil.', meniscus: 'A rubbery cushion inside your knee. You have two in each.' }, gloss = document.querySelector('.u-gloss'), asked = ['spinal'], terms = [...gloss.querySelectorAll('p button')];
const show = () => { for (const t of terms) { const on = asked.includes(t.textContent); t.classList.toggle('got', on); t.ariaPressed = on; } gloss.querySelector('dl').innerHTML = asked.map(w => `<dt>${w[0].toUpperCase() + w.slice(1)}</dt><dd>${means[w]}</dd>`).join('') || '<dd style="margin-top: 10px">None yet. Press any dotted word.</dd>'; };
for (const t of terms) t.addEventListener('click', () => { const w = t.textContent, i = asked.indexOf(w); i < 0 ? asked.push(w) : asked.splice(i, 1); show(); }); show();
</script>
```

## Redacted text
What they'd rather you didn't read.
> Build the document viewer for an archive of declassified files.
- What's hidden is really gone, not white text on a black bar.
- Each bar says why it's there, and when it might be lifted.
- Parts that have been released since are marked with the date.
- A reader using a screen reader hears "nine words hidden", not silence.
Avoid: a bar you can copy the text from, blurring, a padlock.
Done: the interesting part is how much is missing.
Also: censored, blackout, hidden text, classified
Stage: half 480
```html
<style>
/*kit*/
.u-redacted { --w: 34rem; padding: clamp(18px, 5vw, 32px); color: #17191c; background: #fffaf0; border: 1px solid #17191c; } .u-redacted header { display: flex; justify-content: space-between; gap: 16px; padding-bottom: 12px; margin-bottom: 16px; border-bottom: 2px solid; } .u-redacted > p { font-size: 1.125rem; line-height: 1.7; } .u-redacted > p button { display: inline-block; width: var(--n); max-width: 100%; height: 24px; padding: 0; vertical-align: -6px; background: #17191c; border: 0; cursor: pointer; } .u-redacted > p [aria-pressed="true"] { background: #b0300c; } .u-redacted mark { color: inherit; background: #c8dc4b; } .u-redacted footer { min-height: 4.2em; text-wrap: balance; margin-top: 16px; padding-top: 12px; border-top: 2px solid; } .u-redacted > p button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; }
</style>
<article class="u-box u-redacted"><header><b>Memo 114, 3 May 1961</b><span>Page 1 of 1</span></header><p>The goat was moved to <button type="button" style="--n: 7rem" data-why="Two words, a place. It’s still in use, so it stays hidden until 2041."></button> on the night of the 2nd. <mark>It had eaten the code book.</mark> Agent <button type="button" style="--n: 4.5rem" data-why="One word, a name. They’re still alive, and they’ve asked us not to."></button> reports that <button type="button" style="--n: 15rem" data-why="Eight words. Nobody will say why. You can ask for a review."></button> and that the goat <mark>is in good health</mark>.</p><footer role="status">Press a black bar to see why it’s there. Green was released in 2019.</footer></article>
<script>
const secret = document.querySelector('.u-redacted'), bars = [...secret.querySelectorAll('button')]; for (const b of bars) b.ariaLabel = `Hidden: ${b.dataset.why.split('.')[0].toLowerCase()}`;
secret.addEventListener('click', event => { if (!event.target.matches('button')) return; for (const b of bars) b.ariaPressed = b === event.target; secret.querySelector('footer').textContent = event.target.dataset.why; });
</script>
```

## Correction note
We got it wrong, here's what changed.
> Build the correction for a local news site.
- It's at the top, dated, and says what was wrong in plain words.
- The old words are still there, crossed out, next to the new ones.
- It says who spotted it, and thanks them.
- You can read it as it stands now, or as it was printed.
Avoid: a silent edit, "This article has been updated", an apology with no facts.
Done: the vicar is satisfied.
Also: erratum, amendment, update notice, retraction
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-wrong { --w: 34rem; } .u-wrong aside { display: grid; gap: 4px; margin-bottom: 16px; padding: 12px 16px 14px; color: #17191c; background: #ffe08a; border-left: 8px solid #17191c; } .u-wrong > h3 { margin-bottom: 8px; font-size: 1.75rem; } .u-wrong > p { min-height: 6.4em; margin-bottom: 14px; font-size: 1.125rem; line-height: 1.55; } .u-wrong del { text-decoration-thickness: 2px; text-decoration-color: #b0300c; } .u-wrong ins { font-weight: 700; text-decoration: none; border-bottom: 3px solid #16794a; } .u-wrong[data-as="now"] del, .u-wrong[data-as="then"] ins { display: none; } .u-wrong[data-as="then"] del { text-decoration: none; } .u-wrong[data-as="now"] ins { font-weight: inherit; border: 0; } .u-wrong div { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<article class="u-box u-wrong" data-as="both"><aside><b>Put right on 4 June</b><span>We had the number of swans wrong, and the vicar’s name. Mrs Okoro of Mill Lane rang to tell us. Thank you.</span></aside><h3>Swans stop wedding</h3><p>A wedding at St Anne’s was held up for an hour on Saturday when <del>forty</del> <ins>four</ins> swans walked in and sat down. The Rev. <del>Brian Peck</del> <ins>Bryony Peake</ins> said they were “very well behaved, compared to some”.</p><div role="group" aria-label="Show"><button type="button" class="u-btn" data-as="both">What changed</button><button type="button" class="u-btn" data-as="now">As it is now</button><button type="button" class="u-btn" data-as="then">As printed</button></div></article>
<script>
const wrong = document.querySelector('.u-wrong'), views = [...wrong.querySelectorAll('button')], show = as => { wrong.dataset.as = as; for (const b of views) b.ariaPressed = b.dataset.as === as; };
for (const b of views) b.addEventListener('click', () => show(b.dataset.as)); show('both');
</script>
```

## Listen to article
It reads, and you can see where it's up to.
> Build the "read it to me" button for a gardening magazine.
- The sentence being read is marked, so you can look back at any time.
- Pressing any sentence starts from there.
- It uses the voice your phone already has.
- It goes at your speed, and remembers.
Avoid: a player bar that covers the words, a robot icon, starting by itself.
Done: people garden while they read about gardening.
Also: text to speech, read aloud, audio article, narration
Stage: half 440
```html
<style>
/*kit*/
/*btn*/
.u-aloud { --w: 34rem; } .u-aloud p { min-height: 14.5rem; margin: 14px 0; font-size: 1.1875rem; line-height: 1.6; } .u-aloud p span { padding: 2px 0; cursor: pointer; box-decoration-break: clone; -webkit-box-decoration-break: clone; } .u-aloud p span:hover { background: #ffffffb0; } .u-aloud p .on { color: #17191c; background: #ffe08a; } .u-aloud div { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
</style>
<article class="u-box u-aloud"><h3>Leave the leaves</h3><p></p><div><button type="button" class="u-btn main">Read it to me</button><button type="button" class="u-btn">Normal speed</button></div></article>
<script>
const text = ['Every October somebody buys a machine to blow leaves from one end of a lawn to the other.', 'You don’t need it.', 'Push them under the hedge and forget about them.', 'By spring the worms will have taken most of them down, and a hedgehog may have moved in.', 'If the neighbours complain, tell them it’s a habitat.'], root = document.querySelector('.u-aloud'), box = root.querySelector('p'), [play, speed] = root.querySelectorAll('button'), speeds = [['Normal speed', 1], ['A bit quicker', 1.25], ['A bit slower', .8]]; let at = 0, on = false, rate = 0, turn = 0;
box.innerHTML = text.map(t => `<span>${t}</span>`).join(' '); const bits = [...box.children], show = () => { bits.forEach((s, i) => s.classList.toggle('on', i === at)); play.textContent = on ? 'Stop' : at ? 'Carry on' : 'Read it to me'; };
const read = () => { const mine = ++turn; speechSynthesis.cancel(); show(); if (!on) return; const say = new SpeechSynthesisUtterance(text[at]); say.lang = 'en-GB'; say.rate = speeds[rate][1]; say.onend = () => { if (mine !== turn || !on) return; if (at === text.length - 1) { on = false; at = 0; show(); } else { at++; read(); } }; speechSynthesis.speak(say); };
play.addEventListener('click', () => { on = !on; read(); }); speed.addEventListener('click', () => { rate = (rate + 1) % 3; speed.textContent = speeds[rate][0]; if (on) read(); }); box.addEventListener('click', event => { const i = bits.indexOf(event.target); if (i >= 0) { at = i; on = true; read(); } }); show();
</script>
```

## Reading ruler
One line at a time.
> Build a reading aid for people whose eyes jump about on the page.
- A clear band shows the line you're on. The rest is dimmed, not hidden.
- It follows the pointer, or moves with the up and down arrows.
- You can make the band one, two or three lines tall.
- It snaps to lines. It never sits between two.
Avoid: a coloured strip that hides words, blurring, a special font.
Done: someone who hates reading gets to the end.
Also: line focus, dyslexia, focus mode, reading guide
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-reading-ruler { --w: 34rem; } .u-reading-ruler .page { position: relative; margin-bottom: 14px; padding: 18px 20px; color: #17191c; background: #fffaf0; border: 1px solid #17191c; overflow: hidden; } .u-reading-ruler .page p { font-size: 1.1875rem; line-height: 32px; } .u-reading-ruler .page i { position: absolute; left: 0; right: 0; top: var(--y); height: var(--h); box-shadow: 0 0 0 60rem #fffaf0d0; border-block: 3px solid #f2542d; transition: top .1s; pointer-events: none; } .u-reading-ruler div + div { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
</style>
<section class="u-box u-reading-ruler"><div class="page" tabindex="0" role="group" aria-label="Page. Up and down arrows move the ruler"><p>The tortoise had been in the family since before the war. Nobody was sure which one. It had outlived two husbands, a Labrador and the shed, and every November it was put in a box marked Christmas Decorations, where it slept until somebody needed the fairy lights.</p><i></i></div><div role="group" aria-label="How many lines"><button type="button" class="u-btn">One line</button><button type="button" class="u-btn">Two</button><button type="button" class="u-btn">Three</button></div></section>
<script>
const root = document.querySelector('.u-reading-ruler'), page = root.querySelector('.page'), sizes = [...root.querySelectorAll('button')], text = page.querySelector('p'); let line = 1, tall = 1;
const show = () => { const all = Math.round(text.offsetHeight / 32); line = Math.max(0, Math.min(all - tall, line)); page.style.setProperty('--y', `${text.offsetTop + line * 32}px`); page.style.setProperty('--h', `${tall * 32}px`); sizes.forEach((b, i) => { b.ariaPressed = i + 1 === tall; }); };
page.addEventListener('pointermove', event => { line = Math.floor((event.clientY - text.getBoundingClientRect().y) / 32); show(); }); page.addEventListener('keydown', event => { const by = { ArrowDown: 1, ArrowUp: -1 }[event.key]; if (by) { event.preventDefault(); line += by; show(); } }); sizes.forEach((b, i) => b.addEventListener('click', () => { tall = i + 1; show(); })); new ResizeObserver(show).observe(text); show();
</script>
```

## Live blog
What's happened since you last looked.
> Build the live page for a village marrow-growing contest.
- The newest is at the top, with the time it happened.
- New ones wait behind a button, so the page never moves under you.
- What matters so far is kept in three lines that don't scroll away.
- The big moment is bigger than the rest.
Avoid: a red dot that pulses, "BREAKING", reloading by itself.
Done: someone at work follows the whole thing in secret.
Also: live updates, live coverage, liveblog, minute by minute
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-live { --w: 33rem; } .u-live > div { margin-bottom: 14px; padding: 12px 16px; color: #17191c; background: #ffe08a; } .u-live > div p { padding: 3px 0; } .u-live .u-btn { width: 100%; } .u-live li { display: grid; grid-template-columns: 4rem 1fr; padding: 12px 0; border-top: 1px solid var(--u-line); } .u-live li b { font-weight: 800; } .u-live li.big p { font-size: 1.75rem; line-height: 1.05; font-weight: 850; letter-spacing: -.045em; } .u-live li.new { animation: drop .3s; } @keyframes drop { from { opacity: 0; translate: 0 -12px; } }
</style>
<section class="u-box u-live"><div><b>So far</b><p>Mr Tull’s marrow is winning on weight.</p><p>One has been sent out for being hollow.</p></div><button type="button" class="u-btn">2 new since you looked</button><ol></ol></section>
<script>
const posts = [['15:12', 'The judge has asked for a chair.'], ['15:04', 'Mrs Dhillon’s marrow doesn’t fit through the door. It’s being weighed in the car park.', 1], ['14:51', 'Entry six has been knocked on and found hollow. There’s been a word with the owner.'], ['14:30', 'Doors open. It smells of onions already.']], waiting = [['15:26', 'Mr Tull has gone home. He’s left the marrow.'], ['15:21', '61 kilos. It’s a new county record.', 1]], live = document.querySelector('.u-live'), more = live.querySelector('.u-btn'), list = live.querySelector('ol');
const item = ([time, text, big], fresh) => `<li class="${big ? 'big' : ''} ${fresh ? 'new' : ''}"><b>${time}</b><p>${text}</p></li>`; list.innerHTML = posts.map(p => item(p)).join('');
more.addEventListener('click', () => { list.insertAdjacentHTML('afterbegin', waiting.map(p => item(p, true)).join('')); live.querySelector('div p').textContent = 'Mrs Dhillon wins, with 61 kilos.'; more.disabled = true; more.textContent = 'You’re up to date'; });
</script>
```

## Scroll story
The picture changes as you read.
> Build the explainer on how a canal lock works, for a waterways charity.
- The picture stays put while the words go past it.
- Each paragraph changes one thing in the drawing.
- Scrolling back undoes it, so you can check.
- With no scripting it's still a picture and four paragraphs.
Avoid: taking over the scroll wheel, a full screen for each sentence, parallax.
Done: people finally understand which way the water goes.
Also: scrollytelling, scroll-driven, sticky graphic, explainer
Stage: wide 500
```html
<style>
/*kit*/
.u-tale { --w: 58rem; height: 420px; overflow-y: auto; border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); } .u-tale .pic { position: sticky; top: 0; height: 418px; overflow: hidden; background: #8ecbf5; } .u-tale .pic svg { position: absolute; bottom: 0; height: 100%; } .u-tale .pic :is(.water, .boat) { transition: transform .7s; } .u-tale .pic .gate { transition: transform .5s; } .u-tale .words { position: relative; margin-top: -418px; pointer-events: none; } .u-tale .words p { width: min(20rem, 78%); margin: 0 0 300px 24px; padding: 14px 18px 16px; font-size: 1.125rem; color: #17191c; background: #fff; border: 1px solid #17191c; } .u-tale .words p:first-child { padding-top: 16px; margin-top: 24px; } .u-tale .words p:last-child { margin-bottom: 330px; }
@media (max-width: 40rem) { .u-tale .pic svg { height: auto; } }
</style>
<section class="u-box u-tale" tabindex="0" aria-label="How a lock works"><div class="pic"><svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#bfdc8c" d="M0 190h330v230H0zM620 310h280v110H620z"/><path fill="#2f55e0" d="M0 220h330v200H0z"/><path fill="#2f55e0" d="M620 340h280v80H620z"/><g class="water"><path fill="#2f55e0" d="M330 220h290v400H330z"/></g><g class="boat"><path fill="#17191c" d="M0 196h170l-16 34H14z"/><path fill="#f2542d" stroke="#17191c" stroke-width="3" d="M26 164h104v32H26z"/><path fill="#fff" stroke="#17191c" stroke-width="3" d="M38 172h18v14H38zM68 172h18v14H68zM98 172h18v14H98z"/></g><path fill="#8b9097" stroke="#17191c" stroke-width="3" d="M0 388h900v40H0z"/><g fill="#7a5640" stroke="#17191c" stroke-width="3"><path class="gate a" d="M322 170h16v218h-16z"/><path class="gate b" d="M612 170h16v218h-16z"/></g></svg></div><div class="words"><p>The boat wants to go down the hill. Water won’t stay on a hill, so somebody built a box with two doors.</p><p>The top door opens. The box is full, so the boat floats in on the level.</p><p>The door shuts and the water’s let out of the bottom. The boat goes down with it, like a duck in a bath.</p><p>Now the level matches the low side. The bottom door opens and off it goes. Nobody lifted anything.</p></div></section>
<script>
const tale = document.querySelector('.u-tale'), steps = [...tale.querySelectorAll('.words p')], water = tale.querySelector('.water'), boat = tale.querySelector('.boat'), [first, second] = tale.querySelectorAll('.gate'), states = [[0, 90, 0, 0, 0], [0, 390, 0, 1, 0], [120, 390, 120, 0, 0], [120, 690, 120, 0, 1]];
const show = () => { const line = tale.getBoundingClientRect().y + 230, n = Math.max(0, steps.findLastIndex(p => p.getBoundingClientRect().y < line)), [down, x, y, a, b] = states[n]; water.style.transform = `translateY(${down}px)`; boat.style.transform = `translate(${x}px, ${y}px)`; first.style.transform = `translateY(${a ? -150 : 0}px)`; second.style.transform = `translateY(${b ? -150 : 0}px)`; };
tale.addEventListener('scroll', show, { passive: true }); show();
</script>
```

## Open book
Two pages and a bit of a curl.
> Build the sample reader for a bookshop's website.
- It opens on a real spread, left and right, with page numbers.
- Pressing the right-hand page turns it, and the left one goes back.
- You can see how much is left by how thick each side is.
- On a phone it's one page at a time, and the left edge goes back.
Avoid: a 3D model, a page-flip sound, a zoom to make it readable.
Done: they get to the end of the sample and want to know who was at the door.
Also: book reader, page turn, ebook, spread, flipbook
Stage: wide 480
```html
<style>
/*kit*/
.u-book { --w: 50rem; } .u-book .open { display: grid; grid-template-columns: 1fr 1fr; padding: 0 var(--r) 8px var(--l); background: #17191c; border-radius: 6px; transition: padding .3s; } .u-book .open button { display: grid; grid-template-rows: 1fr auto; min-height: 370px; padding: clamp(18px, 4vw, 34px); font: inherit; font-size: 1.0625rem; line-height: 1.55; text-align: left; color: #17191c; background: #fffaf0; border: 0; cursor: pointer; } .u-book .open button:first-child { border-right: 1px solid #17191c40; } .u-book .open button:focus-visible { outline: 3px solid #2f55e0; outline-offset: -8px; } .u-book .open b { font-weight: 500; } .u-book .open button:last-child b { text-align: right; } .u-book h4 { margin-bottom: 10px; font-size: 1.5rem; font-weight: 850; letter-spacing: -.04em; }
@media (max-width: 40rem) { .u-book .open { grid-template-columns: 1fr; } .u-book .open button:first-child { display: none; } }
</style>
<section class="u-box u-book"><div class="open"></div></section>
<script>
const pages = ['<h4>The Dead Letter Office</h4>A novel by Rhoda Finch', '<h4>One</h4>The parcel was addressed to a man who had been dead for eleven years, which was not unusual at the Dead Letter Office. What was unusual was that it was still warm.', 'Beatrix put it on the scales. It weighed exactly what a cat weighs. It did not move, and it did not make a sound, and she had the strong feeling that it was waiting for her to look away.', 'She looked away. When she looked back there was a corner of brown paper missing, and the wireless had been turned down.', '“All right,” she said. “But you’ll have to fill in a form.” There was a pause. Then, politely, somebody knocked. It came from the front door.', 'That’s the end of the sample. The other 280 pages are £9.99, and they’ll be with you on Thursday.'], book = document.querySelector('.u-book .open'); let at = 0;
const show = focus => { const one = matchMedia('(max-width: 40rem)').matches; book.style.setProperty('--l', `${4 + at * 2}px`); book.style.setProperty('--r', `${14 - at * 2}px`); book.innerHTML = [at, at + 1].map((n, i) => `<button type="button" aria-label="${pages[n] ? `Page ${n + 6}. ${i ? 'Turn over' : 'Turn back'}` : 'Turn back'}"><span>${pages[n] ?? ''}</span><b>${pages[n] ? n + 6 : ''}</b></button>`).join(''); if (focus !== undefined) book.children[one ? 1 : focus].focus(); };
book.addEventListener('click', event => { let i = [...book.children].indexOf(event.target.closest('button')); if (i < 0) return; const step = matchMedia('(max-width: 40rem)').matches ? 1 : 2; if (step < 2 && event.detail && event.clientX - book.getBoundingClientRect().x < 80) i = 0; at = i ? at + step > pages.length - 2 ? 0 : at + step : Math.max(0, at - step); show(i); }); show();
</script>
```

## Annotated text
What the small print is really saying.
> Build the contract reader for people renting their first flat.
- The contract stays word for word, as it has to be.
- The parts that matter are marked, and pressing one says it in normal words.
- Some are fine, some are worth asking about, and one is not allowed.
- It ends with the three questions to send the landlord.
Avoid: rewriting the contract, a score, legal advice it can't give.
Done: they ask about the deposit before they sign.
Also: annotations, plain English, explain text, highlights
Stage: half 540
```html
<style>
/*kit*/
.u-small { --w: 34rem; } .u-small .deed { padding: 20px 22px; color: #17191c; background: #fff; border: 1px solid #17191c; } .u-small .deed p { font-size: 1.0625rem; line-height: 1.75; } .u-small .deed [role] { padding: 2px 0; background: var(--k); cursor: pointer; box-decoration-break: clone; -webkit-box-decoration-break: clone; } .u-small .deed [aria-pressed="true"] { text-decoration: underline 3px; text-underline-offset: 4px; } .u-small aside { min-height: 8.6rem; margin-top: 12px; padding: 14px 18px 16px; color: #17191c; background: var(--k); border: 1px solid #17191c; } .u-small aside b { display: block; margin-bottom: 4px; font-size: 1.25rem; letter-spacing: -.03em; }
</style>
<section class="u-box u-small"><div class="deed"><p>4.1 The Tenant shall <span role="button" tabindex="0">keep the interior in good and tenantable repair, fair wear and tear excepted</span>, and shall <span role="button" tabindex="0">permit the Landlord to enter at all reasonable hours without notice</span>. 4.2 <span role="button" tabindex="0">Any improvement made by the Tenant shall vest in the Landlord</span> on the expiry of the Term.</p></div><aside role="status"></aside></section>
<script>
const notes = [['That’s fine', 'Look after it. If the carpet gets thin because you walked on it, that’s not your fault.', '#cfe8c6'], ['That’s not allowed', 'They have to give you 24 hours’ notice, whatever this says. You don’t have to let them in.', '#ffbfa8'], ['Ask about this', 'If you put up shelves, they’re theirs when you leave. Ask if you can take them with you.', '#ffe08a']], root = document.querySelector('.u-small'), marks = [...root.querySelectorAll('[role="button"]')], side = root.querySelector('aside');
marks.forEach((m, i) => { m.style.setProperty('--k', notes[i][2]); m.addEventListener('click', () => show(i)); m.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); show(i); } }); });
const show = i => { const [title, text, k] = notes[i]; side.style.setProperty('--k', k); side.innerHTML = `<b>${title}</b>${text}`; marks.forEach((m, n) => { m.ariaPressed = n === i; }); }; show(1);
</script>
```
