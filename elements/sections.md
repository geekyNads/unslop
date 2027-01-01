---
title: Page sections
order: 14
group: The basics
intro: Whole pieces of a page. Each one does a single job, and most of them let the visitor do something instead of reading about it.
ink: green
cover: hero 760
---

## Features section
What it does, pointed out on the thing itself.
> Build the part of a page that shows what's good about a kettle.
- One large picture of the product, with four short points round it.
- Pointing at a point, or pressing it, lights up the part it's about.
- Every point is something you can check at home.
- On a phone the picture comes first and stays in view while you read.
Avoid: three cards with an icon each, words like "powerful" and "seamless", a feature nobody asked for.
Done: you could sell the kettle to a friend from memory.
Also: feature grid, benefits, services
Stage: wide 500
```html
<style>
.u-features { display: grid; grid-template: "head head head" auto "a pic c" auto "b pic d" auto / 1fr minmax(0, 25rem) 1fr; align-items: center; gap: 8px 28px; width: 100%; font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-features h2 { grid-area: head; margin: 0 0 12px; font-size: clamp(2.25rem, 5.4vw, 4.25rem); line-height: .92; font-weight: 850; letter-spacing: -.06em; text-align: center; text-wrap: balance; }
.u-features svg { grid-area: pic; display: block; width: 100%; }
.u-features svg g { transition: opacity .15s; }
.u-features:has(button:is(:hover, [aria-pressed="true"])) svg g { opacity: .22; }
.u-features:not(:has(button:hover)):has([data-p="1"][aria-pressed="true"]) .p1, .u-features:has([data-p="1"]:hover) .p1, .u-features:not(:has(button:hover)):has([data-p="2"][aria-pressed="true"]) .p2, .u-features:has([data-p="2"]:hover) .p2, .u-features:not(:has(button:hover)):has([data-p="3"][aria-pressed="true"]) .p3, .u-features:has([data-p="3"]:hover) .p3, .u-features:not(:has(button:hover)):has([data-p="4"][aria-pressed="true"]) .p4, .u-features:has([data-p="4"]:hover) .p4 { opacity: 1 !important; }
.u-features button { padding: 16px 18px; font: inherit; color: inherit; text-align: left; background: none; border: 0; border-radius: var(--u-r-panel); cursor: pointer; }
.u-features button:is(:hover, [aria-pressed="true"]) { background: var(--u-ground); }
.u-features button b { display: block; margin-bottom: 4px; font-size: 1.5rem; line-height: 1.1; letter-spacing: -.04em; }
@media (max-width: 760px) { .u-features { grid-template: "head" "pic" "a" "b" "c" "d" / 100%; gap: 2px; } .u-features svg { position: sticky; top: 0; max-width: 15rem; margin: 0 auto; } .u-features button { padding: 10px 12px; } }
</style>
<section class="u-features">
  <h2>A kettle for people who walk away</h2>
  <button type="button" data-p="1" style="grid-area: a" aria-pressed="false"><b>One low note</b>It hums when it’s ready. It doesn’t scream.</button>
  <button type="button" data-p="2" style="grid-area: c" aria-pressed="false"><b>A cork handle</b>You can pick it up without a cloth.</button>
  <button type="button" data-p="3" style="grid-area: b" aria-pressed="false"><b>A line for one cup</b>Fill it to there and it boils in 50 seconds.</button>
  <button type="button" data-p="4" style="grid-area: d" aria-pressed="false"><b>A long spout</b>It pours where you point and never down the front.</button>
  <svg viewBox="0 0 440 350" role="img" aria-label="An orange kettle with a cork handle">
    <g><path fill="#17191c" d="M112 318h226q14 0 14 14v8H98v-8q0-14 14-14z"/><path fill="#f2542d" d="M144 126h162q11 0 14 12l31 164q2 16-14 16H113q-16 0-14-16l31-164q3-12 14-12z"/><path fill="#b0300c" d="M166 126q0-28 59-28t59 28z"/><circle cx="225" cy="90" r="13" fill="#17191c"/></g>
    <g class="p1"><path d="M192 62q-12-14 0-28t0-28M225 62q-12-14 0-28t0-28M258 62q-12-14 0-28t0-28" stroke="#17191c" stroke-width="6" stroke-linecap="round" fill="none"/></g>
    <g class="p2"><path d="M316 146c68-24 102 12 98 60s-40 74-72 74" stroke="#c99a66" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M398 178h22M402 200h22M396 224h22" stroke="#9a6f3f" stroke-width="4" stroke-linecap="round"/></g>
    <g class="p3"><rect x="204" y="164" width="42" height="126" rx="10" fill="#fff"/><path fill="#2f55e0" d="M204 236h42v44q0 10-10 10h-22q-10 0-10-10z"/><path d="M204 262h42M204 236h26M204 210h26M204 186h26" stroke="#17191c" stroke-width="4"/></g>
    <g class="p4"><path d="M122 280C62 266 84 168 36 128" stroke="#b0300c" stroke-width="24" stroke-linecap="round" fill="none"/></g>
  </svg>
</section>
<script>
const points = document.querySelectorAll('.u-features button');
for (const point of points) point.addEventListener('click', () => { const on = point.ariaPressed !== 'true'; for (const other of points) other.ariaPressed = other === point && on; });
</script>
```

## Testimonials
Somebody who has used it, saying something only they would say.
> Build the part of a bootmaker's page where three customers speak.
- One person at a time, with a large face and a large sentence.
- Under the name is a fact that can be checked: when they bought, and how often it's been mended.
- You choose who to hear. Nothing slides by itself.
- The arrow keys go from one person to the next.
Avoid: five stars, "game changer", a wall of cards, a job title in place of a reason to believe them.
Done: you could guess the product from any one of the three.
Also: customer quotes, customer stories
Stage: wide 460
```html
<style>
.u-said { display: grid; grid-template-columns: minmax(0, 21rem) 1fr; align-items: end; gap: 24px clamp(24px, 4vw, 52px); width: 100%; font: 1.125rem/1.4 var(--u-font); color: var(--u-ink); }
.u-said > img { width: 100%; aspect-ratio: 1; border-radius: var(--u-r-panel); }
.u-said blockquote { display: grid; align-content: space-between; gap: 24px; height: 100%; margin: 0; }
.u-said blockquote p { margin: 0; font-size: clamp(1.875rem, 4.6vw, 3.5rem); line-height: 1; font-weight: 800; letter-spacing: -.055em; word-spacing: .08em; text-wrap: balance; }
.u-said footer b { display: block; font-size: 1.375rem; letter-spacing: -.03em; }
.u-said [role="radiogroup"] { display: flex; gap: 8px; margin-top: 18px; }
.u-said label { position: relative; width: 64px; }
.u-said label img { display: block; width: 100%; border-radius: var(--u-r-control); }
.u-said label input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.u-said label:has(:checked)::after { content: ""; position: absolute; left: 0; right: 0; bottom: -9px; height: 5px; background: var(--u-ink); }
.u-said label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; border-radius: var(--u-r-control); }
@media (max-width: 680px) { .u-said { grid-template-columns: 100%; } .u-said > img { width: 60%; } }
</style>
<section class="u-said" aria-label="What customers say"><img alt=""><blockquote aria-live="polite"><p></p><div><footer><b></b><span></span></footer><div role="radiogroup" aria-label="Who to hear from"></div></div></blockquote></section>
<script>
/*face-js*/
const people = [
  ['Morwenna Hale', 'Shepherd. Bought in 2015, resoled three times', 'The dog has had one of them twice. They came back looking better than the dog.', 9],
  ['Idris Cole', 'Delivers post in Conwy. Bought in 2020, resoled once', 'Eleven miles a day for six years. I have changed the laces.', 2],
  ['Greta Lund', 'Bought for a wedding in 2023, not mended yet', 'I asked for something I could stand in all day. I danced in them until two.', 16],
];
const root = document.querySelector('.u-said'), pick = root.querySelector('[role=radiogroup]');
pick.innerHTML = people.map(([name, , , n], i) => `<label><input type="radio" name="who" aria-label="${name}" ${i ? '' : 'checked'}><img alt="" src="${face(n)}"></label>`).join('');
const show = i => { const [name, fact, words, n] = people[i]; root.querySelector('img').src = face(n); root.querySelector('p').textContent = words; root.querySelector('b').textContent = name; root.querySelector('span').textContent = fact; };
pick.addEventListener('change', event => show([...pick.querySelectorAll('input')].indexOf(event.target)));
show(0);
</script>
```

## Logo row
Who uses it, and what for.
> Build the line that says which businesses plan their shifts with Rota.
- It's a sentence, with each logo inside it where the name is.
- It says what each one uses it for.
- Every name links to that customer's story.
- All the logos are one colour and the same height as the words.
Avoid: a grey strip of logos, "Trusted by", logos drifting past, a brand you once had a meeting with.
Done: a baker reading it thinks "that's us".
Also: logo cloud, customers
Stage: wide 380
```html
<style>
.u-users { width: 100%; margin: 0; font: 750 clamp(1.75rem, 4.7vw, 3.75rem)/1.16 var(--u-font); letter-spacing: -.05em; word-spacing: .08em; color: var(--u-ink); text-wrap: pretty; }
.u-users a { color: inherit; text-decoration-thickness: .07em; text-underline-offset: .14em; white-space: nowrap; }
.u-users a:hover { color: var(--u-on-accent); background: var(--u-accent); text-decoration: none; }
.u-users svg { width: 1em; height: .92em; margin: 0 .14em 0 0; vertical-align: -.1em; fill: currentColor; }
</style>
<p class="u-users">Rota fills the early shift at <a href="/stories/fallows"><svg viewBox="0 0 44 40" aria-hidden="true"><path d="M4 16C4 6 14 4 22 4s18 2 18 12c0 3-2 5-3 6v14H7V22c-1-1-3-3-3-6zm10 0 5 7 3-2-5-7zm9 0 5 7 3-2-5-7z" fill-rule="evenodd"/></svg>Fallow’s bakery</a>, the night desk at <a href="/stories/harbour-vets"><svg viewBox="0 0 44 40" aria-hidden="true"><path d="M7 3l10 8h10l10-8v22c0 8-7 13-15 13S7 33 7 25zm8 16v5h4v-5zm10 0v5h4v-5zm-6 10 3 3 3-3z" fill-rule="evenodd"/></svg>Harbour Vets</a> and every Sunday at <a href="/stories/tin-church"><svg viewBox="0 0 44 40" aria-hidden="true"><path d="M20 1h4v5h5v4h-5v5l16 10v14H27v-8a5 5 0 0 0-10 0v8H4V25l16-10v-5h-5V6h5z"/></svg>the Tin Church</a>. At <a href="/stories/okafor"><svg viewBox="0 0 44 40" aria-hidden="true"><path d="M12 16a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm20-5a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM14 5h9l8 21-4 1L20 9h-6z" fill-rule="evenodd"/></svg>Okafor Cycles</a> it’s just Ben and Sue, and it still settled an argument.</p>
```

## Call to action
One thing to do next, and what happens when you do it.
> Build the last block on a chair mender's page.
- One big sentence, one button.
- Next to the button is what happens then: when they come, and what it costs if it can't be saved.
- The picture is of the problem, not of a smiling customer.
- It appears once on the page.
Avoid: "Ready to get started?", two buttons, a line that promises no credit card.
Done: you've thought of a chair.
Also: cta, sign-up band
Stage: wide 440
```html
<style>
/*btn*/
.u-cta { display: grid; grid-template-columns: 1fr minmax(0, 17rem); align-items: end; gap: 20px; box-sizing: border-box; width: 100%; padding: clamp(22px, 4vw, 44px) clamp(20px, 4vw, 48px) 0; overflow: hidden; font: 1.0625rem/1.45 var(--u-font); color: var(--u-on-accent); background: var(--u-accent); border-radius: var(--u-r-panel); }
.u-cta h2 { margin: 0 0 26px; font-size: clamp(2.5rem, 7.4vw, 5.75rem); line-height: .88; font-weight: 850; letter-spacing: -.065em; }
.u-cta p { max-width: 25rem; margin: 14px 0 clamp(22px, 4vw, 44px); }
.u-cta .u-btn { min-height: 54px; --pad: 22px; font-size: 1.125rem; outline-color: #fff; }
.u-cta svg { display: block; width: 100%; }
.u-cta .chair { transform: rotate(7deg); transform-origin: 56px 262px; transition: transform .25s ease-out; }
.u-cta .foot { transform: translate(34px, 14px) rotate(80deg); transform-origin: 208px 246px; transition: transform .25s ease-out; }
.u-cta:has(.u-btn:is(:hover, :focus-visible)) :is(.chair, .foot) { transform: none; }
@media (max-width: 680px) { .u-cta { grid-template-columns: 100%; } .u-cta svg { max-width: 13rem; margin: 0 auto; } .u-cta p { margin-bottom: 0; } }
</style>
<section class="u-cta"><div><h2>Give us the worst chair you own</h2><a class="u-btn" href="/collection">Book a collection</a><p>We come on Thursdays. If it can’t be saved you pay nothing, and we’ll tell you a good place for the pieces.</p></div>
  <svg viewBox="0 0 280 276" role="img" aria-label="An armchair that has lost a foot"><g class="foot"><path fill="#f8b62b" d="M200 230h18l-4 32h-10z"/></g><g class="chair"><path fill="#f8b62b" d="M46 230h18l-4 32H50z"/><path fill="#f78fb3" d="M62 60q0-42 42-42h56q42 0 42 42v130H62z"/><path d="M104 20v130M132 18v132M160 20v130" stroke="#ab1c55" stroke-width="7"/><path d="M118 146l28-9-26-9 24-8-20-8 12-9" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path fill="#fdd3e1" d="M74 146h34l8 10 16-8 14 10 12-12h32v46H74z"/><path fill="#f78fb3" d="M66 190h132v44H66z"/><path fill="#ab1c55" d="M34 128q0-22 22-22t22 22v108H34zm152 0q0-22 22-22t22 22v108h-44z"/><path fill="#8ecbf5" d="m76 38 24-5 5 24-24 5z"/><path d="m76 38 24-5 5 24-24 5z" stroke="#17191c" stroke-width="2.5" stroke-dasharray="5 4" fill="none"/></g></svg>
</section>
```

## FAQ
The questions people really ask, in the order they ask them.
> Build the questions page of a chimney sweep.
- Each question is a full sentence in the customer's words.
- One answer is open at a time and starts with the answer, not with an explanation.
- The drawing gets further up the chimney with each question.
- For anything else there's a person and a phone number.
Avoid: "What makes you different?", answers that sell, fifteen questions of equal size.
Done: the phone rings less about mess.
Also: frequently asked questions, questions and answers
Stage: wide 520
```html
<style>
.u-faq { display: grid; grid-template-columns: 2fr 3fr; gap: 24px clamp(28px, 5vw, 64px); width: 100%; font: 1.0625rem/1.5 var(--u-font); color: var(--u-ink); }
.u-faq h2 { margin: 0 0 16px; text-wrap: balance; font-size: clamp(2.5rem, 6vw, 4.5rem); line-height: .9; font-weight: 850; letter-spacing: -.06em; }
.u-faq p { max-width: 34rem; margin: 0; }
.u-faq a { color: inherit; font-weight: 700; text-underline-offset: 4px; white-space: nowrap; }
.u-faq details { border-top: 1px solid; }
.u-faq details:last-child { border-bottom: 1px solid; }
.u-faq summary { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 15px 0; font-size: 1.375rem; line-height: 1.2; font-weight: 750; letter-spacing: -.035em; list-style: none; cursor: pointer; }
.u-faq summary::-webkit-details-marker { display: none; }
.u-faq summary::after { content: ""; flex: none; width: 18px; height: 18px; background: currentColor; clip-path: polygon(41% 0, 59% 0, 59% 41%, 100% 41%, 100% 59%, 59% 59%, 59% 100%, 41% 100%, 41% 59%, 0 59%, 0 41%, 41% 41%); }
.u-faq [open] summary::after { clip-path: inset(41% 0); }
.u-faq summary:hover { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 5px; }
.u-faq details p { padding: 0 34px 20px 0; }
.u-faq svg { display: block; width: min(15rem, 70%); margin-top: 20px; overflow: hidden; }
.u-faq .brush { translate: 0 calc((1 - var(--up, 0)) * 74px); transition: translate .35s ease-out; }
@media (max-width: 760px) { .u-faq { grid-template-columns: 100%; } .u-faq svg { width: 9rem; margin-top: 8px; } .u-faq summary { font-size: 1.1875rem; } }
</style>
<section class="u-faq">
  <div><h2>Before the brush goes up</h2><p>Something else? Ring Wilf on <a href="tel:+441632960482">01632 960482</a>. He picks up unless he’s on a roof.</p>
    <svg viewBox="0 0 220 210" aria-hidden="true"><g class="brush" stroke="#17191c" stroke-width="5" stroke-linecap="round"><path d="M110 34v170"/><path d="M82 34h56"/><path d="M82 34h56" transform="rotate(30 110 34)"/><path d="M82 34h56" transform="rotate(60 110 34)"/><path d="M82 34h56" transform="rotate(90 110 34)"/><path d="M82 34h56" transform="rotate(120 110 34)"/><path d="M82 34h56" transform="rotate(150 110 34)"/></g><path fill="#f2542d" d="M92 68h36l4 24H88z"/><path fill="#b0300c" d="M78 90h64v90H78z"/><path fill="#17191c" d="M70 88h80v10H70z"/><path d="M78 116h64M78 136h64M98 98v18M124 116v20M96 136v20" stroke="#ffd6c9" stroke-width="2.5"/><path fill="#7b1832" d="M0 212 110 136l110 76z"/></svg>
  </div>
  <div>
    <details name="faq" open><summary>Will it make a mess?</summary><p>No. We tape a sheet over the fireplace and run a vacuum behind it. In twelve years we’ve paid for one carpet.</p></details>
    <details name="faq"><summary>How long will you be here?</summary><p>Forty minutes for one fireplace, and twenty more for each one after that.</p></details>
    <details name="faq"><summary>What do I pay?</summary><p>£60 for the first fireplace and £35 for the next. That’s the whole bill.</p></details>
    <details name="faq"><summary>There’s a nest in it. Is that a problem?</summary><p>Only for the birds. If it’s in use we wait until they’ve left. An empty one comes out the same day, for £20.</p></details>
    <details name="faq"><summary>Can I watch?</summary><p>Please do. Go outside for the last minute, when the brush comes out of the top.</p></details>
  </div>
</section>
<script>
const root = document.querySelector('.u-faq'), all = [...root.querySelectorAll('details')];
for (const [i, item] of all.entries()) item.addEventListener('toggle', () => { if (item.open) root.style.setProperty('--up', i / (all.length - 1)); });
</script>
```

## Newsletter form
Shows the last letter before it asks for an address.
> Build the sign-up for a letter about cheese that goes out once a month.
- The last letter is there to read, so people know what they'd get.
- It says how often it comes and when the next one is.
- One field and one button. Both stay on one line until there's no room.
- After signing up, the form is replaced by the address and the date.
Avoid: a pop-up, "Join 10,000 subscribers", asking for a first name, a tick box to agree to more.
Done: people who don't like cheese don't sign up.
Also: subscribe, email signup, waitlist
Stage: wide 440
```html
<style>
/*btn*/
/*field*/
.u-newsletter { display: grid; grid-template-columns: 1fr minmax(0, 25rem); align-items: end; gap: 28px clamp(28px, 5vw, 64px); width: 100%; font: 1.0625rem/1.5 var(--u-font); color: var(--u-ink); }
.u-newsletter h2 { margin: 0 0 24px; text-wrap: balance; font-size: clamp(2.5rem, 6vw, 4.75rem); line-height: .9; font-weight: 850; letter-spacing: -.06em; }
.u-newsletter form div { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 10px; }
.u-newsletter .u-input { flex: 1 1 14rem; width: auto; }
.u-newsletter p { margin: 0; }
.u-newsletter article { padding: 24px 28px 26px; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-newsletter article h3 { margin: 4px 0 12px; font-size: 1.875rem; line-height: 1; letter-spacing: -.05em; }
.u-newsletter article p + p { margin-top: .8em; }
@media (max-width: 760px) { .u-newsletter { grid-template-columns: 100%; } .u-newsletter article { padding: 18px 20px 20px; } }
</style>
<section class="u-newsletter">
  <div><h2>One cheese, once a month</h2><form><label class="u-label" for="mail">Your email</label><div><input class="u-input" id="mail" type="email" autocomplete="email" required placeholder="you@example.com"><button class="u-btn main">Send me the next one</button></div><p>The next letter goes out on Monday 4 January. Each one has a link to stop.</p></form></div>
  <article aria-label="The last letter"><time datetime="2026-12-07">7 December</time><h3>The one that smells of socks</h3><p>I kept it in the car overnight, which my family has asked me to mention.</p><p>It comes from a farm with eleven goats and no sign on the gate. You drive past it twice. The rind looks like the moon and tastes like a mushroom that went to a good school.</p><p>Eat it warm, on something plain, near a window.</p></article>
</section>
<script>
const form = document.querySelector('.u-newsletter form');
form.addEventListener('submit', event => {
  event.preventDefault();
  const done = document.createElement('p'); done.tabIndex = -1; done.style.fontSize = '1.375rem';
  done.textContent = `Thank you. The next letter goes to ${form.querySelector('input').value} on Monday 4 January.`;
  form.replaceWith(done); done.focus();
});
</script>
```

## Contact form
Says who will read it.
> Build the contact page of a small town museum.
- You say what it's about first, and the form changes to suit.
- The person who'll answer is shown, with how long they usually take.
- The big field asks a real question instead of saying "Message".
- The button names the person it goes to.
Avoid: a map nobody needs, a subject line and a department list, "We'll get back to you soon".
Done: a teacher knows it's going to Hanne and will be answered tomorrow.
Also: contact us, enquiry form
Stage: wide 480
```html
<style>
/*btn*/
/*field*/
.u-contact-form { display: grid; grid-template-columns: minmax(0, 17rem) 1fr; box-sizing: border-box; width: min(56rem, 100%); overflow: hidden; font: 1.0625rem/1.45 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-contact-form aside { display: flex; flex-direction: column; color: var(--u-on-accent); background: var(--u-accent); }
.u-contact-form aside img { width: 100%; aspect-ratio: 1; }
.u-contact-form aside p { margin: 0; padding: 18px 20px 20px; }
.u-contact-form aside b { display: block; font-size: 1.625rem; line-height: 1.1; letter-spacing: -.04em; }
.u-contact-form form { display: grid; align-content: center; gap: 18px; padding: clamp(18px, 3vw, 30px); }
.u-contact-form fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
.u-contact-form legend { padding: 0 0 8px; font-weight: 600; }
.u-contact-form .u-btn input { position: absolute; opacity: 0; }
.u-contact-form .u-btn:has(:checked) { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: none; }
.u-contact-form .u-btn:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-contact-form textarea { min-height: 104px; padding-top: 11px; resize: vertical; }
.u-contact-form .u-field { width: 100%; }
.u-contact-form form > .u-btn { justify-self: start; }
@media (max-width: 700px) { .u-contact-form { grid-template-columns: 100%; } .u-contact-form aside { flex-direction: row; } .u-contact-form aside img { width: 104px; height: 100%; aspect-ratio: auto; object-fit: cover; } .u-contact-form aside p { align-self: center; padding: 10px 16px; } }
</style>
<div class="u-contact-form"><aside><img alt=""><p aria-live="polite"><b></b><span></span></p></aside>
  <form><fieldset><legend>What’s it about?</legend><label class="u-btn"><input type="radio" name="about" value="0" checked>Bringing a class</label><label class="u-btn"><input type="radio" name="about" value="1">Something I found</label><label class="u-btn"><input type="radio" name="about" value="2">The building</label></fieldset>
  <div class="u-field"><label for="words"></label><textarea class="u-input" id="words" required></textarea></div><div class="u-field"><label for="reply">Where should we reply?</label><input class="u-input" id="reply" type="email" autocomplete="email" required></div><button class="u-btn main"></button></form></div>
<script>
/*face-js*/
const readers = [['Hanne', 'Runs the school visits. Usually answers within a day.', 'How many children are coming, and how old are they?', 3], ['Dr Okafor', 'Reads about every find on Fridays, and always writes back.', 'What is it, and where was it?', 14], ['Rhys', 'Has all the keys. Answers the same day.', 'What’s wrong, and which room?', 10]];
const root = document.querySelector('.u-contact-form'), form = root.querySelector('form'), send = form.querySelector('.main');
const show = i => { const [name, does, ask, n] = readers[i]; root.querySelector('img').src = face(n); root.querySelector('b').textContent = name; root.querySelector('aside span').textContent = does; form.querySelector('[for=words]').textContent = ask; send.textContent = `Send it to ${name}`; };
form.addEventListener('change', event => { if (event.target.name === 'about') show(event.target.value); });
form.addEventListener('submit', event => { event.preventDefault(); send.textContent = `Sent to ${readers[form.about.value][0]}`; send.disabled = true; });
show(0);
</script>
```

## Team
Who's who, and what to ask them.
> Build the crew page of a small ferry.
- Every face is the same size, and names are bigger than job titles.
- Under each name is what that person is good to ask about.
- The name is a link that writes to them.
- It's in the order you'd meet them on board, not in order of rank.
Avoid: round photos on grey, a row of social icons, a biography that opens in a window, a tile that says "This could be you".
Done: you know who to ask about bringing a horse.
Also: team members, people, staff
Stage: wide 440
```html
<style>
.u-crew { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(9.5rem, 45%), 1fr)); gap: 24px 12px; width: 100%; margin: 0; padding: 0; list-style: none; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-crew li { position: relative; }
.u-crew img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: var(--u-r-panel); }
.u-crew h3 { margin: 12px 0 2px; font-size: 1.75rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; }
.u-crew a { color: inherit; text-decoration: none; }
.u-crew a::after { content: ""; position: absolute; inset: 0; border-radius: var(--u-r-panel); }
.u-crew li:hover a { text-decoration: underline; text-decoration-thickness: 4px; text-underline-offset: 4px; }
.u-crew a:focus-visible { outline-color: transparent; }
.u-crew a:focus-visible::after { outline: 3px solid var(--u-accent); outline-offset: 3px; }
.u-crew p { margin: 0; }
</style>
<ul class="u-crew"></ul>
<script>
/*face-js*/
const crew = [['Ola', 'Tickets', 'bringing a bike, or a horse', 5], ['Fergus', 'Deckhand', 'where to stand to see seals', 13], ['Ebba', 'Café', 'the soup, honestly', 8], ['Winston', 'Mate', 'ropes, knots and weather', 20], ['Ines', 'Engineer', 'that noise', 11], ['Magnus', 'Captain', 'whether we’re sailing', 18]];
document.querySelector('.u-crew').innerHTML = crew.map(([name, job, ask, n]) => `<li><img alt="" src="${face(n)}"><h3><a href="mailto:${name.toLowerCase()}@skerry.example">${name}</a></h3><p><b>${job}.</b> Ask about ${ask}.</p></li>`).join('');
</script>
```

## Blog list
The newest one first, and big.
> Build the notes page of a piano tuner.
- The newest has a picture and a large title. The rest are one line each.
- Titles say what you'll learn, so nobody needs a summary.
- Each row shows the date and how long it takes to read.
- The whole row is the link.
Avoid: a grid of equal cards, "Read more", the author's face on every row, tags nobody clicks.
Done: you've read one you didn't come for.
Also: blog cards, articles, news
Stage: wide 500
```html
<style>
/*btn*/
.u-blog { display: grid; grid-template-columns: 1fr 1fr; gap: 28px clamp(24px, 4vw, 48px); width: 100%; font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-blog a { color: inherit; text-decoration: none; }
.u-blog img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: var(--u-r-panel); }
.u-blog h2 { margin: 16px 0 8px; font-size: clamp(2rem, 4.2vw, 3.25rem); line-height: .94; font-weight: 850; letter-spacing: -.055em; text-wrap: balance; }
.u-blog a:hover :is(h2, b) { text-decoration: underline; text-decoration-thickness: .08em; text-underline-offset: .14em; }
.u-blog ul { margin: 0; padding: 0; list-style: none; border-top: 1px solid; }
.u-blog li { border-bottom: 1px solid; }
.u-blog li a { display: grid; grid-template-columns: 4.25rem 1fr auto; align-items: baseline; gap: 4px 14px; padding: 17px 0; }
.u-blog li b { font-size: 1.25rem; line-height: 1.2; letter-spacing: -.03em; text-wrap: balance; }
.u-blog li span { white-space: nowrap; }
.u-blog .u-btn { margin-top: 20px; }
@media (max-width: 760px) { .u-blog { grid-template-columns: 100%; } .u-blog li a { grid-template-columns: 1fr auto; padding: 13px 0; } .u-blog li b { grid-row: 1; grid-column: 1 / -1; } }
</style>
<section class="u-blog"><a href="/notes/flat-in-november"><img alt="Hills in autumn"><h2>Why your piano goes flat in November</h2>2 December, 6 minutes</a><div><ul>
  <li><a href="/notes/moving"><time datetime="2026-11-18">18 Nov</time><b>How to move one up a flight of stairs</b><span>9 min</span></a></li>
  <li><a href="/notes/mice"><time datetime="2026-10-30">30 Oct</time><b>Mice like felt</b><span>3 min</span></a></li>
  <li><a href="/notes/free"><time datetime="2026-10-04">4 Oct</time><b>Should you take the free one?</b><span>5 min</span></a></li>
  <li><a href="/notes/middle-c"><time datetime="2026-09-21">21 Sep</time><b>The key that sticks, and what’s usually under it</b><span>4 min</span></a></li></ul><a class="u-btn" href="/notes">All 61 notes</a></div></section>
<script>
/*art-js*/
document.querySelector('.u-blog img').src = art(7, 800, 500);
</script>
```

## Changelog
What's different, for the people who use it.
> Build the "what's new" page of Rota, a shift planner.
- Each entry starts with what you can do now, not with a version number.
- Entries are new, better or fixed, and you can show one kind at a time.
- The date stays beside its entries while you scroll.
- Small fixes are one line. A big change gets a paragraph.
Avoid: "Various bug fixes and improvements", emoji for each kind, a list only the developers understand.
Done: a café owner reads to the end of November.
Also: release notes, what's new, version history
Stage: wide 480
```html
<style>
/*btn*/
.u-changelog { width: min(52rem, 100%); font: 1.0625rem/1.5 var(--u-font); color: var(--u-ink); }
.u-changelog header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 14px; padding-bottom: 20px; }
.u-changelog h2 { margin: 0; font-size: clamp(2.5rem, 6vw, 4.25rem); line-height: .9; font-weight: 850; letter-spacing: -.06em; }
.u-changelog [role="group"] { display: flex; gap: 6px; }
.u-changelog .u-btn { --pad: 13px; }
.u-changelog [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); box-shadow: none; }
.u-changelog section { display: grid; grid-template-columns: 9.5rem 1fr; border-top: 1px solid; }
.u-changelog section[hidden], .u-changelog li[hidden] { display: none; }
.u-changelog h3 { position: sticky; top: 0; align-self: start; margin: 0; padding: 18px 0; font-size: 1.375rem; line-height: 1.15; letter-spacing: -.04em; }
.u-changelog ul { margin: 0; padding: 0; list-style: none; }
.u-changelog li { display: grid; grid-template-columns: 4.5rem 1fr; padding: 17px 0; }
.u-changelog li + li { border-top: 1px solid color-mix(in srgb, currentColor 25%, transparent); }
.u-changelog li > span { font-weight: 700; color: var(--u-accent); }
.u-changelog li p { margin: 4px 0 0; }
@media (max-width: 620px) { .u-changelog section { grid-template-columns: 100%; } .u-changelog h3 { padding: 14px 0 2px; background: var(--u-tint); } .u-changelog li { padding: 11px 0; } }
</style>
<div class="u-changelog"><header><h2>What’s new</h2><div role="group" aria-label="Show"><button type="button" class="u-btn" aria-pressed="true">All</button><button type="button" class="u-btn" aria-pressed="false">New</button><button type="button" class="u-btn" aria-pressed="false">Better</button><button type="button" class="u-btn" aria-pressed="false">Fixed</button></div></header>
  <section><h3>17 December</h3><ul><li><span>New</span><div><b>Swap a shift without asking the manager</b><p>Two people who can do the same job agree it between them, and the rota changes. You get one message at the end of the day with every swap.</p></div></li><li><span>Fixed</span><div>Night shifts no longer end the day before they start.</div></li></ul></section>
  <section><h3>26 November</h3><ul><li><span>Better</span><div>Printing the week fits on one sheet, even with 40 names.</div></li><li><span>Fixed</span><div>Two people called Sam are now two people.</div></li></ul></section></div>
<script>
const root = document.querySelector('.u-changelog'), kinds = root.querySelectorAll('button');
root.querySelector('[role=group]').addEventListener('click', ({ target }) => {
  if (!target.matches('button')) return;
  for (const kind of kinds) kind.ariaPressed = kind === target;
  for (const item of root.querySelectorAll('li')) item.hidden = target !== kinds[0] && item.firstElementChild.textContent !== target.textContent;
  for (const day of root.querySelectorAll('section')) day.hidden = !day.querySelector('li:not([hidden])');
});
</script>
```

## Roadmap
What's coming, and what isn't.
> Build the public plan for Rota, a shift planner.
- Three columns: now, next, and not doing. No dates you can't keep.
- "Not doing" gives a reason in one line.
- People can say they'd use something, once each, and take it back.
- Each item is a sentence about them, not the name of a project.
Avoid: quarters, percent done, "Coming soon" on everything, a vote that nobody reads.
Done: someone who wanted payroll knows today that it isn't coming.
Also: planned features, what's next
Stage: wide 460
```html
<style>
/*btn*/
.u-roadmap { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; width: 100%; font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-roadmap section { padding: 18px 20px 20px; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-roadmap section:first-child { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); }
.u-roadmap section:last-child { background: none; }
.u-roadmap h3 { margin: 0 0 12px; font-size: 2.5rem; line-height: .95; font-weight: 850; letter-spacing: -.06em; }
.u-roadmap ul { margin: 0; padding: 0; list-style: none; }
.u-roadmap li { padding: 14px 0; border-top: 1px solid; }
.u-roadmap p { margin: 0; }
.u-roadmap b { display: block; font-size: 1.1875rem; line-height: 1.25; letter-spacing: -.02em; }
.u-roadmap .u-btn { margin-top: 12px; min-height: 40px; }
.u-roadmap .u-btn[aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: inset 0 3px var(--u-accent-press); }
.u-roadmap section:first-child .u-btn[aria-pressed="true"] { border-color: #fff; }
@media (max-width: 760px) { .u-roadmap { grid-template-columns: 100%; } }
</style>
<div class="u-roadmap"></div>
<script>
const plan = { Now: [['Say which days you can’t work, from your phone', 212], ['See who’s owed a weekend off', 148]], Next: [['Borrow someone from your other shop', 97], ['Hear about tomorrow’s shift by text', 64]], 'Not doing': [['Payroll', 'Others do it well. We’ll send them your hours.'], ['Tracking where staff are', 'You asked. We’d rather not.']] };
const root = document.querySelector('.u-roadmap');
root.innerHTML = Object.entries(plan).map(([name, items]) => `<section><h3>${name}</h3><ul>${items.map(([title, more]) => `<li><b>${title}</b>${typeof more === 'number' ? `<button type="button" class="u-btn" aria-pressed="false" data-n="${more}">I’d use this, ${more}</button>` : `<p>${more}</p>`}</li>`).join('')}</ul></section>`).join('');
root.addEventListener('click', ({ target }) => { if (!target.dataset.n) return; const on = target.ariaPressed !== 'true'; target.ariaPressed = on; target.textContent = `${on ? 'You’d use this' : 'I’d use this'}, ${+target.dataset.n + on}`; });
</script>
```

## Setup checklist
The first few things to do, done right here.
> Build the steps for opening a market stall online.
- It starts with something already done.
- The next step is open and can be finished without leaving the page.
- Each finished step adds a piece to the stall.
- You can do them in any order, and put the list away for good.
Avoid: a percentage, confetti, a step that only says "Explore", nagging on every page.
Done: the stall is open for its first Saturday.
Also: onboarding checklist, getting started
Stage: wide 480
```html
<style>
/*btn*/
/*tick*/
.u-setup { display: grid; grid-template-columns: 1fr minmax(0, 27rem); align-items: center; gap: 24px clamp(24px, 4vw, 56px); width: 100%; font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-setup h2 { margin: 0 0 18px; font-size: clamp(2.25rem, 4.8vw, 3.5rem); line-height: .92; font-weight: 850; letter-spacing: -.06em; }
.u-setup ol { margin: 0; padding: 0; list-style: none; border-top: 1px solid; }
.u-setup li { border-bottom: 1px solid; }
.u-setup label { display: flex; align-items: center; gap: 14px; padding: 13px 0; font-size: 1.1875rem; font-weight: 650; cursor: pointer; }
.u-setup label:has(:checked) { font-weight: 400; text-decoration: line-through; text-decoration-thickness: 1px; }
.u-setup li p { margin: -4px 0 16px 38px; }
.u-setup li p[hidden] { display: none; }
.u-setup svg { display: block; width: 100%; }
.u-setup svg .todo > * { fill: none; stroke: var(--u-ink); stroke-width: 2; stroke-dasharray: 3 6; opacity: .55; }
.u-setup svg .todo text { opacity: 0; }
@media (max-width: 760px) { .u-setup { grid-template-columns: 100%; } .u-setup svg { order: -1; max-width: 17rem; margin: 0 auto; } }
</style>
<section class="u-setup"><div><h2></h2><ol></ol></div>
  <svg viewBox="0 0 380 320" role="img" aria-label="Your stall so far">
    <path d="M0 306h380" stroke="#17191c" stroke-width="4"/>
    <g data-s="1"><path fill="#17191c" d="M44 90h10v216H44zm282 0h10v216h-10z"/><path fill="#f8b62b" d="M28 210h324v18H28z"/></g>
    <g data-s="0"><path fill="#fff" d="M70 228h240v62H70z"/><text x="190" y="270" text-anchor="middle" font-family="var(--u-font)" font-weight="850" font-size="36" letter-spacing="-2" word-spacing="3" fill="#17191c">Nettle &amp; Pip</text></g>
    <g data-s="2"><circle cx="86" cy="196" r="15" fill="#f2542d"/><circle cx="116" cy="196" r="15" fill="#f2542d"/><circle cx="101" cy="172" r="15" fill="#f2542d"/><path fill="#7b1832" d="M152 210v-34h10v-16h16v16h10v34zm48 0v-34h10v-16h16v16h10v34z"/></g>
    <g data-s="3"><path fill="#2f55e0" d="M268 162h46v48h-46z"/><path fill="#fff" d="M275 169h32v14h-32z"/></g>
    <g data-s="4"><path fill="#f2542d" d="M34 44h52v44a26 26 0 0 1-52 0zm104 0h52v44a26 26 0 0 1-52 0zm104 0h52v44a26 26 0 0 1-52 0z"/><path fill="#fff" d="M86 44h52v44a26 26 0 0 1-52 0zm104 0h52v44a26 26 0 0 1-52 0zm104 0h52v44a26 26 0 0 1-52 0z"/></g>
  </svg>
</section>
<script>
const steps = [['Name your stall', true], ['Choose a pitch', true], ['Add something to sell', false, 'A photo and a price is enough.', 'Add jam, £4.50'], ['Say how people pay', false, 'A reader comes by post. Cash works straight away.', 'Take cards and cash'], ['Pick your first Saturday', false, 'There’s room on the 9th and the 16th.', 'Take 9 January']];
const root = document.querySelector('.u-setup'), list = root.querySelector('ol');
list.innerHTML = steps.map(([name, , text, action]) => `<li><label><input class="u-tick" type="checkbox">${name}</label>${text ? `<p>${text}<br><button type="button" class="u-btn main" style="margin-top: 10px">${action}</button></p>` : ''}</li>`).join('');
const show = () => {
  const next = steps.findIndex(step => !step[1]), done = steps.filter(step => step[1]).length;
  root.querySelector('h2').textContent = next < 0 ? 'Open on Saturday' : `${done} of ${steps.length} done`;
  steps.forEach(([, on], i) => { const row = list.children[i], more = row.querySelector('p'); row.querySelector('input').checked = on; if (more) more.hidden = i !== next; root.querySelector(`[data-s="${i}"]`).classList.toggle('todo', !on); });
};
list.addEventListener('change', event => { const i = [...list.children].indexOf(event.target.closest('li')); steps[i][1] = event.target.checked; show(); });
list.addEventListener('click', event => { if (!event.target.matches('button')) return; const row = event.target.closest('li'); steps[[...list.children].indexOf(row)][1] = true; show(); (list.querySelector('p:not([hidden]) button') ?? row.querySelector('input')).focus(); });
show();
</script>
```

## Settings page
Every change saves itself.
> Build the settings for the heating in a village hall.
- Each row has a name, one sentence about what it does, and the control beside it.
- A change takes effect at once and says "Saved" next to it.
- Rows are grouped by what people come to do.
- The thing you can't undo is last, on its own, and asks first.
Avoid: a save button at the bottom of a long page, a tab for each pair of settings, names from the code.
Done: the caretaker changes one thing in ten seconds.
Also: preferences, account settings
Stage: wide 520
```html
<style>
/*btn*/
/*field*/
/*switch*/
.u-settings-page { width: min(46rem, 100%); font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-settings-page h2 { margin: 0 0 18px; font-size: clamp(2.25rem, 5vw, 3.5rem); line-height: .92; font-weight: 850; letter-spacing: -.06em; }
.u-settings-page section { margin-bottom: 12px; padding: 0 20px; background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-settings-page section > div { position: relative; display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 2px 20px; padding: 14px 0; }
.u-settings-page section > div + div { border-top: 1px solid var(--u-line); }
.u-settings-page label, .u-settings-page section b { font-size: 1.125rem; font-weight: 700; }
.u-settings-page p { grid-column: 1; margin: 0; color: var(--u-muted); }
.u-settings-page :is(input, select, .u-btn) { grid-column: 2; grid-row: 1 / span 2; }
.u-settings-page .u-input { width: 9.5rem; }
.u-settings-page .saved { position: absolute; right: 0; bottom: -2px; padding: 0 4px; font-size: .9375rem; font-weight: 700; color: var(--u-good); background: var(--u-ground); }
.u-settings-page .danger { border-color: var(--u-danger); }
.u-settings-page .danger .u-btn { color: var(--u-danger); }
.u-settings-page .danger .sure { color: var(--u-ground); background: var(--u-danger); border-color: var(--u-danger-press); box-shadow: inset 0 -3px var(--u-danger-press); }
@media (max-width: 520px) { .u-settings-page section { padding: 0 14px; } .u-settings-page .u-input { width: 8.5rem; } .u-settings-page section > div { gap: 2px 12px; } }
</style>
<div class="u-settings-page"><h2>Hall heating</h2>
  <section aria-label="Warmth"><div><label for="warm">Warm by</label><p>It starts early enough to be ready.</p><input class="u-input" id="warm" type="time" value="08:30"></div><div><label for="heat">When people are in</label><p>16° is enough for dancing.</p><select class="u-input" id="heat"><option>16°</option><option selected>19°</option><option>21°</option></select></div><div><label for="frost">Keep the pipes from freezing</label><p>Comes on by itself below 4°.</p><input class="u-switch" id="frost" type="checkbox" role="switch" checked></div></section>
  <section class="danger" aria-label="Remove"><div><b>Remove this hall</b><p>Deletes the times and three years of bills.</p><button type="button" class="u-btn">Remove</button></div></section></div>
<script>
const root = document.querySelector('.u-settings-page'), remove = root.querySelector('.danger button');
root.addEventListener('change', event => {
  const row = event.target.parentElement; row.querySelector('.saved')?.remove();
  const note = Object.assign(document.createElement('span'), { className: 'saved', role: 'status', textContent: 'Saved' }); row.append(note); setTimeout(() => note.remove(), 2500);
});
const calm = () => { remove.classList.remove('sure'); remove.textContent = 'Remove'; };
remove.addEventListener('click', () => { if (remove.classList.contains('sure')) { calm(); return; } remove.classList.add('sure'); remove.textContent = 'Yes, remove it'; });
remove.addEventListener('blur', calm);
</script>
```

## Sign in form
Gets people in, and helps when they can't.
> Build the sign-in for a town library.
- Email and password, both ready for a password manager.
- The password can be shown.
- When it's wrong, the message says what to try next, and the email stays filled in.
- "Email me a link" is right there for people who never remember.
Avoid: "Welcome back!", a photo of an office, hiding the forgotten password link, telling strangers which emails exist.
Done: someone who has forgotten the password still gets in.
Also: login, log in, authentication
Stage: half 520
```html
<style>
/*btn*/
/*field*/
.u-in { box-sizing: border-box; width: min(24rem, 100%); overflow: hidden; font: 1rem/1.45 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-in header { display: flex; justify-content: space-between; align-items: end; gap: 16px; padding: 18px 22px; color: var(--u-on-accent); background: var(--u-accent); }
.u-in h2 { margin: 0; font-size: 1.875rem; line-height: .95; font-weight: 850; letter-spacing: -.05em; }
.u-in header svg { flex: 0 1 92px; min-width: 0; height: 40px; fill: currentColor; }
.u-in form { display: grid; gap: 16px; padding: 20px 22px 22px; }
.u-in .pass { position: relative; }
.u-in .pass input { padding-right: 76px; }
.u-in .pass button { position: absolute; right: 5px; top: 5px; min-height: 36px; padding: 0 12px; font: 600 1rem/1 var(--u-font); color: var(--u-accent); background: none; border: 0; border-radius: 4px; cursor: pointer; }
.u-in .pass button:hover { background: var(--u-panel); }
.u-in .bad { margin: 0; padding: 12px 14px; color: #a8231b; font-weight: 600; background: #fbe9e7; border-radius: var(--u-r-control); }
.u-in .bad[hidden] { display: none; }
</style>
<section class="u-in"><header><h2>Wexcombe<br>Library</h2><svg viewBox="0 0 92 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h4v40H0zm8 0h2v40H8zm6 0h6v40h-6zm9 0h2v40h-2zm6 0h3v40h-3zm8 0h2v40h-2zm5 0h6v40h-6zm10 0h2v40h-2zm6 0h4v40h-4zm8 0h2v40h-2zm5 0h5v40h-5zm9 0h2v40h-2zm6 0h4v40h-4z"/></svg></header>
  <form novalidate><p class="bad" role="alert" hidden></p><div class="u-field"><label for="who">Email</label><input class="u-input" id="who" type="email" autocomplete="username" value="ada.quill@example.com"></div><div class="u-field"><label for="secret">Password</label><div class="pass"><input class="u-input" id="secret" type="password" autocomplete="current-password" value="marmalade"><button type="button" aria-label="Show password">Show</button></div></div><button class="u-btn main">Sign in</button><button type="button" class="u-btn">Email me a link instead</button></form></section>
<script>
const form = document.querySelector('.u-in form'), bad = form.querySelector('.bad'), [see, , link] = form.querySelectorAll('button'), secret = form.querySelector('#secret'), who = form.querySelector('#who');
see.addEventListener('click', () => { const hidden = secret.type === 'password'; secret.type = hidden ? 'text' : 'password'; see.textContent = hidden ? 'Hide' : 'Show'; see.ariaLabel = `${see.textContent} password`; });
form.addEventListener('submit', event => { event.preventDefault(); bad.hidden = false; bad.textContent = 'That email and password don’t match. Try again, or have a link sent to you.'; secret.select(); });
link.addEventListener('click', () => { link.disabled = true; link.textContent = `Sent to ${who.value}`; bad.hidden = true; });
</script>
```

## Sign up form
Three fields, and you see what you're getting.
> Build the form for joining a lake swimming club.
- Only what's needed today: a name, an email and a password.
- The membership card fills in as you type.
- The password rule is shown before you break it, and ticks itself off.
- The button says what you get.
Avoid: asking for the password twice, a phone number "for security", a strength bar with no advice.
Done: joining feels like getting something.
Also: register, create account, registration
Stage: wide 460
```html
<style>
/*btn*/
/*field*/
.u-sign-up { display: grid; grid-template-columns: minmax(0, 24rem) minmax(0, 26rem); justify-content: center; align-items: center; gap: 28px clamp(28px, 6vw, 72px); width: 100%; font: 1rem/1.45 var(--u-font); color: var(--u-ink); }
.u-sign-up form { display: grid; gap: 16px; }
.u-sign-up h2 { margin: 0 0 4px; font-size: clamp(2.25rem, 5vw, 3.25rem); line-height: .92; font-weight: 850; letter-spacing: -.06em; }
.u-sign-up .u-hint { color: inherit; }
.u-sign-up .u-hint.ok { font-weight: 700; color: var(--u-good); }
.u-sign-up .card { position: relative; aspect-ratio: 1.6; box-sizing: border-box; padding: 24px 26px; overflow: hidden; color: #fff; background: #2745bd; border-radius: 16px; }
.u-sign-up .card svg { position: absolute; inset: auto 0 0; width: 100%; }
.u-sign-up .card > :not(svg) { position: relative; }
.u-sign-up .card p { margin: 0; font-weight: 600; }
.u-sign-up .card b { display: block; margin: 14px 0 0; font-size: clamp(2rem, 6vw, 3.25rem); line-height: .92; font-weight: 850; letter-spacing: -.06em; word-spacing: .08em; overflow-wrap: anywhere; }
@media (max-width: 760px) { .u-sign-up { grid-template-columns: 100%; } .u-sign-up .card { order: -1; padding: 18px 20px; } }
</style>
<section class="u-sign-up">
  <form><h2>Come on in</h2><div class="u-field"><label for="name">Your name</label><input class="u-input" id="name" autocomplete="name" value="Bea Lindqvist" maxlength="28" required></div><div class="u-field"><label for="mail">Email</label><input class="u-input" id="mail" type="email" autocomplete="email" required></div><div class="u-field"><label for="pass">Password</label><input class="u-input" id="pass" type="password" autocomplete="new-password" minlength="12" required aria-describedby="rule"><p class="u-hint" id="rule">12 characters or more. A short sentence works.</p></div><button class="u-btn main">Get my card</button></form>
  <div class="card" aria-hidden="true"><svg viewBox="0 0 400 130"><path fill="#8ecbf5" d="M0 50q50-34 100 0t100 0 100 0 100 0v80H0z"/><path fill="#cde9fc" d="M0 88q50-26 100 0t100 0 100 0 100 0v42H0z"/><circle cx="306" cy="30" r="15" fill="#f2542d"/><path d="M276 54q14-16 34-8" stroke="#f2542d" stroke-width="9" stroke-linecap="round" fill="none"/></svg><p>Tarn Swimming Club</p><b></b><p style="margin-top: 8px">Member 418</p></div>
</section>
<script>
const root = document.querySelector('.u-sign-up'), [name, mail, pass] = root.querySelectorAll('input'), rule = root.querySelector('.u-hint');
const show = () => { root.querySelector('.card b').textContent = name.value.trim() || 'Your name'; };
name.addEventListener('input', show); show();
pass.addEventListener('input', () => { const left = 12 - pass.value.length; rule.classList.toggle('ok', left <= 0); rule.textContent = left <= 0 ? 'Long enough' : left === 12 ? '12 characters or more. A short sentence works.' : `${left} more to go`; });
root.querySelector('form').addEventListener('submit', event => { event.preventDefault(); event.submitter.textContent = `Sent to ${mail.value}`; event.submitter.disabled = true; });
</script>
```

## Reset password
From "I forgot" to a new one, without a dead end.
> Build the page for a forgotten password.
- One field, already filled in if they came from signing in.
- Then it says where the link went and how long it works.
- "Send it again" becomes possible after half a minute, and counts down until then.
- It says the same thing whether or not the address has an account.
Avoid: a security question, "If an account exists", a link that dies in five minutes, starting again from the home page.
Done: people with a slow inbox don't ring for help.
Also: forgot password, change password
Stage: half 360
```html
<style>
/*btn*/
/*field*/
.u-reset { width: min(25rem, 100%); font: 1.0625rem/1.45 var(--u-font); color: var(--u-ink); }
.u-reset h2 { margin: 0 0 10px; font-size: clamp(2.25rem, 7vw, 3.25rem); line-height: .92; font-weight: 850; letter-spacing: -.06em; outline-color: transparent; }
.u-reset p { margin: 0 0 20px; }
.u-reset form { display: grid; gap: 16px; }
.u-reset .u-btn { width: 100%; }
.u-reset .u-btn:disabled { cursor: default; color: var(--u-muted); background: none; box-shadow: none; }
.u-reset .change { display: block; margin: 8px auto 0; min-height: 44px; font: inherit; color: inherit; text-decoration: underline; text-underline-offset: 4px; background: none; border: 0; cursor: pointer; }
</style>
<section class="u-reset"></section>
<script>
const root = document.querySelector('.u-reset');
let address = 'ada.quill@example.com', timer;
const ask = () => {
  clearInterval(timer);
  root.innerHTML = '<h2 tabindex="-1">Forgotten it? Everyone does</h2><p>We’ll send you a link to choose a new one.</p><form><div class="u-field"><label for="to">Your email</label><input class="u-input" id="to" type="email" autocomplete="email" required></div><button class="u-btn main">Send me a link</button></form>';
  root.querySelector('input').value = address;
  root.querySelector('form').addEventListener('submit', event => { event.preventDefault(); address = root.querySelector('input').value; sent(); });
};
const sent = () => {
  root.innerHTML = '<h2 tabindex="-1">Now look in your email</h2><p></p><button type="button" class="u-btn" disabled></button><button type="button" class="change">Use a different address</button>';
  root.querySelector('p').textContent = `The link for ${address} works for an hour. If it isn’t there, look in the junk folder.`;
  root.querySelector('h2').focus();
  const again = root.querySelector('.u-btn'), until = Date.now() + 30000;
  const tick = () => { const left = Math.ceil((until - Date.now()) / 1000); again.disabled = left > 0; again.textContent = left > 0 ? `Send it again in ${left} seconds` : 'Send it again'; if (left <= 0) clearInterval(timer); };
  clearInterval(timer); timer = setInterval(tick, 1000); tick();
  again.addEventListener('click', sent); root.querySelector('.change').addEventListener('click', ask);
};
ask();
</script>
```

## Profile page
Who this is and what they're known for.
> Build the page of someone who mends accordions, on a site for craftspeople.
- The name is the biggest thing, with one line in their own words.
- Three facts help you decide: where, how long the wait is, and what it usually costs.
- One button to write to them, and one to keep them for later.
- Their work is shown in pictures with real captions.
Avoid: a banner photo nobody chose, counts of followers, a row of badges, tabs with nothing in them.
Done: you know if they can help before you write.
Also: user profile, account page
Stage: wide 520
```html
<style>
/*btn*/
.u-profile { display: grid; grid-template-columns: minmax(0, 19rem) 1fr; gap: 24px clamp(24px, 4vw, 48px); width: 100%; font: 1.0625rem/1.45 var(--u-font); color: var(--u-ink); }
.u-profile > img { width: 100%; aspect-ratio: 1; border-radius: var(--u-r-panel); }
.u-profile h2 { margin: 0 0 12px; font-size: clamp(2.75rem, 7.2vw, 5.5rem); line-height: .86; font-weight: 850; letter-spacing: -.065em; }
.u-profile p { max-width: 32rem; margin: 0; }
.u-profile dl { display: flex; flex-wrap: wrap; gap: 8px 32px; margin: 18px 0 20px; }
.u-profile dd { margin: 0; font-size: 1.1875rem; font-weight: 700; letter-spacing: -.02em; }
.u-profile .act { display: flex; flex-wrap: wrap; gap: 8px; }
.u-profile ul { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 0; padding: 0; list-style: none; }
.u-profile li svg { display: block; width: 100%; margin-bottom: 6px; border-radius: var(--u-r-control); }
.u-profile [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); box-shadow: inset 0 3px var(--u-accent-press); }
@media (max-width: 700px) { .u-profile { grid-template-columns: 100%; } .u-profile > img { width: 55%; } .u-profile ul { grid-template-columns: 100%; } }
</style>
<article class="u-profile"><img alt="Ottoline Reeve"><div><h2>Ottoline Reeve</h2><p>I mend accordions, and concertinas if they’re polite. My gran’s was the first one. I made it worse, so I learned.</p><dl><div><dt>Works in</dt><dd>Todmorden</dd></div><div><dt>Wait</dt><dd>About 5 weeks</dd></div><div><dt>Most repairs</dt><dd>£80 to £220</dd></div></dl><div class="act"><button type="button" class="u-btn main">Write to Ottoline</button><button type="button" class="u-btn" aria-pressed="false">Keep for later</button></div></div>
  <ul><li>A Hohner that had been in a flood</li><li>Forty new reeds for a ceilidh band</li><li>Bellows, after the mice</li></ul></article>
<script>
/*face-js*/
const root = document.querySelector('.u-profile'), keep = root.querySelector('[aria-pressed]');
root.querySelector('img').src = face(12);
// Stand-ins for photos of the work: an accordion in three colours, opened three widths.
const accordion = (wall, body, fold, folds) => {
  const wide = folds * 16, left = 160 - wide / 2;
  return `<svg viewBox="0 0 320 180" aria-hidden="true"><path fill="${wall}" d="M0 0h320v180H0z"/>${Array.from({ length: folds * 2 }, (_, i) => `<path fill="${i % 2 ? '#17191c' : fold}" d="M${left + i * 8} ${i % 2 ? 34 : 42}l8 ${i % 2 ? 8 : -8}v${i % 2 ? 96 : 112}l-8 ${i % 2 ? 8 : -8}z"/>`).join('')}<rect x="${left - 46}" y="24" width="48" height="132" rx="9" fill="${body}"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${left - 30}" cy="${46 + i * 17}" r="4" fill="#fff"/><circle cx="${left - 16}" cy="${54 + i * 17}" r="4" fill="#fff"/>`).join('')}<rect x="${left + wide - 2}" y="24" width="58" height="132" rx="9" fill="${body}"/><path fill="#fff" d="M${left + wide + 22} 34h28v112h-28z"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${left + wide + 22} ${34 + i * 16}h28" stroke="#17191c" stroke-width="1.5"/>${i % 4 === 3 ? '' : `<path fill="#17191c" d="M${left + wide + 22} ${46 + i * 16}h16v8h-16z"/>`}`).join('')}</svg>`;
};
root.querySelectorAll('li').forEach((item, i) => item.insertAdjacentHTML('afterbegin', accordion(...[['#8ecbf5', '#b0300c', '#f8b62b', 7], ['#f8b62b', '#2745bd', '#fff', 10], ['#f7b3ca', '#16794a', '#f2542d', 4]][i])));
keep.addEventListener('click', () => { const on = keep.ariaPressed !== 'true'; keep.ariaPressed = on; keep.textContent = on ? 'Kept' : 'Keep for later'; });
</script>
```

## Gallery
Pictures in a grid that opens where you are.
> Build the page of prints by someone who paints the same bay every week.
- Choosing a picture makes it bigger in its place, and the rest move round it.
- The big one shows the title, the size and the price.
- The arrow keys go to the next picture. Escape makes it small again.
- You can show only the sea, only hills or only houses.
Avoid: a dark window over the page, captions that appear only on hover, pictures cut into circles.
Done: you can look at all nine without closing anything.
Also: photo grid, image grid, album
Stage: wide 560
```html
<style>
/*btn*/
.u-prints { width: 100%; font: 1.0625rem/1.35 var(--u-font); color: var(--u-ink); }
.u-prints [role="group"] { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
.u-prints [role="group"] [aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); box-shadow: none; }
.u-prints ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(10.5rem, 46%), 1fr)); grid-auto-flow: dense; gap: 10px; margin: 0; padding: 0; list-style: none; }
.u-prints li[hidden] { display: none; }
.u-prints li > button { display: block; width: 100%; padding: 0; font: inherit; color: inherit; text-align: left; background: none; border: 0; border-radius: var(--u-r-control); cursor: pointer; }
.u-prints img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: var(--u-r-control); }
.u-prints li:has([aria-expanded="true"]) { grid-column: span 2; grid-row: span 2; }
.u-prints li p { display: none; margin: 8px 0 4px; }
.u-prints li:has([aria-expanded="true"]) p { display: flex; justify-content: space-between; gap: 12px; }
.u-prints li b { font-size: 1.375rem; letter-spacing: -.04em; }
</style>
<section class="u-prints"><div role="group" aria-label="Show"><button type="button" class="u-btn" aria-pressed="true">All</button><button type="button" class="u-btn" aria-pressed="false">Sea</button><button type="button" class="u-btn" aria-pressed="false">Hills</button><button type="button" class="u-btn" aria-pressed="false">Houses</button></div><ul></ul></section>
<script>
/*art-js*/
const prints = [['Flat calm', 'Sea', 24, 90], ['Behind the school', 'Hills', 0, 70], ['Late boat', 'Sea', 31, 120], ['Washing day', 'Houses', 9, 85], ['Snow, briefly', 'Hills', 14, 110], ['Second homes', 'Houses', 22, 95], ['After rain', 'Hills', 23, 70], ['Someone’s birthday', 'Sea', 8, 90], ['The ridge', 'Hills', 11, 140]];
const root = document.querySelector('.u-prints'), list = root.querySelector('ul'), kinds = root.querySelectorAll('[role=group] button'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
list.innerHTML = prints.map(([name, kind, n, price], i) => `<li data-kind="${kind}"><button type="button" aria-expanded="${i === 2}"><img alt="${name}" src="${art(n, 600, 600)}"></button><p><b>${name}</b><span>40 by 40 cm, £${price}</span></p></li>`).join('');
const shift = change => {
  const was = new Map([...list.children].map(el => [el, el.getBoundingClientRect()])); change();
  if (!still) for (const [el, a] of was) { const b = el.getBoundingClientRect(); if (a.width && b.width && (a.x !== b.x || a.y !== b.y)) el.animate({ translate: [`${a.x - b.x}px ${a.y - b.y}px`, '0 0'] }, { duration: 220, easing: 'ease-out' }); }
};
const open = button => shift(() => { for (const other of list.querySelectorAll('button')) other.ariaExpanded = other === button && other.ariaExpanded !== 'true'; });
list.addEventListener('click', event => { const button = event.target.closest('button'); if (button) open(button); });
list.addEventListener('keydown', event => {
  const all = [...list.querySelectorAll('li:not([hidden]) > button')], at = all.indexOf(event.target), next = all[at + ({ ArrowRight: 1, ArrowLeft: -1 }[event.key] ?? 0)];
  if (event.key === 'Escape') { if (event.target.ariaExpanded === 'true') open(event.target); }
  else if (at >= 0 && next && next !== event.target) { event.preventDefault(); const big = event.target.ariaExpanded === 'true'; next.focus(); if (big) open(next); }
});
root.querySelector('[role=group]').addEventListener('click', ({ target }) => { if (!target.matches('button')) return; for (const kind of kinds) kind.ariaPressed = kind === target; shift(() => { for (const item of list.children) item.hidden = target !== kinds[0] && item.dataset.kind !== target.textContent; }); });
</script>
```

## Coming soon page
Why it isn't open yet, and when it will be.
> Build the page for a bakery that's waiting for its oven.
- It says what everyone is waiting for, in one sentence.
- The steps are real, with the one happening now marked.
- The date is a day you can plan for, or it isn't there.
- One field, for one email on the day before.
Avoid: a countdown to the second, "Something exciting is coming", asking people to follow four accounts.
Done: neighbours know what's going on behind the paper in the window.
Also: under construction, launching soon
Stage: wide 480
```html
<style>
/*btn*/
/*field*/
.u-soon { width: 100%; font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-soon h2 { max-width: 15ch; margin: 0; font-size: clamp(2.75rem, 8.4vw, 6.5rem); line-height: .86; font-weight: 850; letter-spacing: -.065em; }
.u-soon ol { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); margin: 76px 0 30px; padding: 16px 0 0; list-style: none; border-top: 8px solid var(--u-ink); }
.u-soon li { position: relative; padding-right: 12px; }
.u-soon li::before { content: ""; position: absolute; left: 0; top: -31px; width: 22px; height: 22px; box-sizing: border-box; background: var(--u-ink); border: 5px solid var(--u-ink); border-radius: 50%; }
.u-soon li:nth-child(n + 3)::before { background: var(--u-tint); }
.u-soon li b { display: block; }
.u-soon svg { position: absolute; left: 24%; bottom: 100%; width: 106px; margin-bottom: 24px; }
.u-soon form { display: flex; flex-wrap: wrap; align-items: end; gap: 8px; }
.u-soon form .u-field { flex: 0 1 20rem; width: auto; }
@media (max-width: 640px) { .u-soon ol { grid-template-columns: 100%; margin: 24px 0 24px 7px; padding: 0 0 0 26px; border: solid var(--u-ink); border-width: 0 0 0 8px; } .u-soon li { padding-bottom: 16px; } .u-soon li::before { left: -41px; top: 0; } .u-soon svg { position: static; display: block; width: 84px; margin: 0 0 6px; } .u-soon form > * { flex: 1 1 100% !important; } }
</style>
<section class="u-soon"><h2>We open when the oven gets here</h2>
  <ol><li><b>Made in Verona</b>Finished on 2 December</li><li><b>Over the Alps</b>Took three days, and chains</li><li aria-current="step"><svg viewBox="0 0 106 56" aria-hidden="true"><path fill="#f2542d" d="M0 4h66v42H0z"/><path fill="#17191c" d="M70 16h20l14 16v14H70z"/><path fill="#8ecbf5" d="M76 21h12l9 11H76z"/><path fill="#f8b62b" d="M22 38c-6-10 6-12 6-24 9 6 16 14 11 24z"/><circle cx="18" cy="47" r="8" fill="#17191c" stroke="#fff" stroke-width="3"/><circle cx="50" cy="47" r="8" fill="#17191c" stroke="#fff" stroke-width="3"/><circle cx="88" cy="47" r="8" fill="#17191c" stroke="#fff" stroke-width="3"/></svg><b>In a lorry near Reims</b>Due here on 6 January</li><li><b>First loaves</b>Saturday 16 January, from 7:00</li></ol>
  <form><div class="u-field"><label for="tell">Your email</label><input class="u-input" id="tell" type="email" autocomplete="email" required></div><button class="u-btn main">Tell me the day before</button></form></section>
<script>
document.querySelector('.u-soon form').addEventListener('submit', event => { event.preventDefault(); event.submitter.textContent = 'We’ll write on 15 January'; event.submitter.disabled = true; });
</script>
```

## Job list
The pay is on the outside.
> Build the open jobs at a boatyard.
- Each row shows the job, the pay, the hours and the last day to apply.
- Two switches narrow it down: part-time, and no experience needed.
- When nothing matches, it says so and offers to clear them.
- The whole row is the link.
Avoid: "Competitive salary", "We're a family", a careers video, making people sign up to read more.
Done: you know which ones you'd take before clicking.
Also: careers, vacancies, openings
Stage: wide 500
```html
<style>
/*btn*/
/*tick*/
.u-jobs { width: 100%; font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); }
.u-jobs header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 12px 24px; padding-bottom: 18px; border-bottom: 4px solid; }
.u-jobs h2 { margin: 0; font-size: clamp(2.5rem, 6vw, 4.5rem); line-height: .9; font-weight: 850; letter-spacing: -.06em; }
.u-jobs fieldset { display: flex; flex-wrap: wrap; gap: 4px 20px; margin: 0; padding: 0; border: 0; }
.u-jobs label { display: flex; align-items: center; gap: 10px; min-height: 36px; font-weight: 600; cursor: pointer; }
.u-jobs ul { margin: 0; padding: 0; list-style: none; }
.u-jobs li { border-bottom: 1px solid; }
.u-jobs li[hidden], .u-jobs p[hidden] { display: none; }
.u-jobs a { display: grid; grid-template-columns: 2fr 1.2fr 1.2fr 9rem; align-items: baseline; gap: 2px 20px; padding: 18px 0; color: inherit; text-decoration: none; }
.u-jobs a b { font-size: 1.5rem; line-height: 1.1; letter-spacing: -.045em; }
.u-jobs a:hover { background: var(--u-ground); box-shadow: -16px 0 var(--u-ground), 16px 0 var(--u-ground); }
.u-jobs p { margin: 20px 0 0; }
@media (max-width: 720px) { .u-jobs a { grid-template-columns: 1fr auto; column-gap: 12px; padding: 14px 0; } .u-jobs a > :nth-child(2) { font-weight: 700; } .u-jobs a > :nth-child(even) { text-align: right; white-space: nowrap; } }
</style>
<section class="u-jobs"><header><h2>Work on boats</h2><fieldset aria-label="Show only"><label><input class="u-tick" type="checkbox" value="part">Part-time</label><label><input class="u-tick" type="checkbox" value="new">No experience needed</label></fieldset></header>
  <ul><li data-is="full"><a href="/jobs/shipwright"><b>Shipwright</b><span>£38,400 a year</span><span>40 hours, days</span><span>Until 15 January</span></a></li><li data-is="part new"><a href="/jobs/sander"><b>Sander and painter</b><span>£14.20 an hour</span><span>3 days a week</span><span>Until 8 January</span></a></li><li data-is="full new"><a href="/jobs/apprentice"><b>Apprentice, engines</b><span>£21,000 a year</span><span>4 days, 1 at college</span><span>Until 29 January</span></a></li><li data-is="part"><a href="/jobs/books"><b>Bookkeeper</b><span>£19.50 an hour</span><span>Mondays, from home</span><span>Until it’s filled</span></a></li></ul>
  <p role="status" hidden>Nothing like that just now. <button type="button" class="u-btn">Show all four</button></p></section>
<script>
const root = document.querySelector('.u-jobs'), ticks = [...root.querySelectorAll('input')], none = root.querySelector('p');
const show = () => { const want = ticks.filter(tick => tick.checked).map(tick => tick.value); let count = 0; for (const job of root.querySelectorAll('li')) { job.hidden = !want.every(kind => job.dataset.is.split(' ').includes(kind)); count += !job.hidden; } none.hidden = count > 0; };
root.addEventListener('change', show);
none.querySelector('button').addEventListener('click', () => { for (const tick of ticks) tick.checked = false; show(); ticks[0].focus(); });
</script>
```

## Event card
When it is, big enough to read from across the room.
> Build the card for a barn dance.
- The date is the biggest thing on it, with the day of the week.
- Then what, where, and what to bring.
- "Add to my calendar" gives you a real calendar file.
- Saying you're coming changes the count, and you can change your mind.
Avoid: a stock photo of a crowd, the time in two places, "Limited spots".
Done: it's in your calendar with the right address.
Also: ticket, what's on
Stage: 500
```html
<style>
/*btn*/
.u-event { width: min(20rem, 100%); overflow: hidden; font: 1.0625rem/1.4 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid; border-radius: var(--u-r-panel); }
.u-event time { position: relative; display: block; padding: 18px 22px 16px; font-weight: 600; color: #17191c; background: #f8b62b; border-bottom: 1px solid; }
.u-event time b { display: block; margin: 2px 0 0 -.05em; font-size: 5.25rem; line-height: .84; font-weight: 850; letter-spacing: -.075em; word-spacing: .08em; }
.u-event time svg { display: block; width: 100%; height: 26px; margin-bottom: 12px; }
.u-event > div { padding: 18px 22px 22px; }
.u-event h3 { margin: 0 0 6px; font-size: 1.875rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; }
.u-event p { margin: 0 0 16px; }
.u-event .u-btn { width: 100%; margin-top: 8px; }
.u-event [aria-pressed="true"] { box-shadow: inset 0 3px var(--u-accent-press); }
</style>
<article class="u-event"><time datetime="2027-03-06T19:30"><svg viewBox="0 0 280 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2q140 14 280 0" stroke="#17191c" stroke-width="2" fill="none"/><path fill="#f2542d" d="M14 4h28L28 25zm112 5h28l-14 17zM238 5h28l-14 20z"/><path fill="#2745bd" d="M52 6h28L66 25zm112 3h28l-14 17z"/><path fill="#fff" d="M90 8h28l-14 18zm112 0h28l-14 18z"/></svg>Saturday, 19:30<b>6 March</b></time>
  <div><h3>Barn dance</h3><p>Tuckett’s barn, up the track past the church. Bring a chair and something to share. £5, children free.</p><button type="button" class="u-btn main" aria-pressed="false">I’m coming</button><button type="button" class="u-btn">Add to my calendar</button><p role="status" style="margin: 14px 0 0">43 people are coming</p></div></article>
<script>
const [going, save] = document.querySelectorAll('.u-event button'), count = document.querySelector('.u-event [role=status]');
going.addEventListener('click', () => { const on = going.ariaPressed !== 'true'; going.ariaPressed = on; going.textContent = on ? 'You’re coming' : 'I’m coming'; count.textContent = on ? 'You and 43 others are coming' : '43 people are coming'; });
save.addEventListener('click', () => {
  const text = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Barn dance//EN', 'BEGIN:VEVENT', 'UID:barn-dance-2027@example.com', 'DTSTAMP:20261223T120000Z', 'DTSTART:20270306T193000', 'DTEND:20270306T233000', 'SUMMARY:Barn dance', 'LOCATION:Tuckett’s barn\\, up the track past the church', 'DESCRIPTION:Bring a chair and something to share.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([text], { type: 'text/calendar' })), download: 'barn-dance.ics' });
  link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000); save.textContent = 'Saved as barn-dance.ics';
});
</script>
```

## How it works
What happens after you ring, shown happening to one chair.
> Build the part of a chair mender's page that says what'll happen once you've rung up.
- One chair goes through the whole thing, so you can see what's done to it.
- It's told in days, because that's what people ask.
- All four are written out underneath. Nobody has to press anything to find out.
- Press a day and the chair goes there.
- On a phone the picture follows the chair.
Avoid: three icons in circles, "sit back and relax", leaving out the bit where you have to be in.
Done: she knows to be in on Monday.
Also: process steps, how we work, three steps, what happens next, step by step
Stage: wide 500
```html
<style>
/*kit*/
.u-way { --w: 50rem; } .u-way h3 { font-size: 2.25rem; } .u-way .view { container-type: inline-size; overflow: hidden; margin-top: 8px; border-bottom: 4px solid; } .u-way svg { stroke: currentColor; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; } .u-way .chair { fill: none; stroke-width: 7; translate: calc(var(--x) * 1px) 200px; } .u-way .chair, .u-way svg { transition: translate .9s cubic-bezier(.5, 0, .2, 1); } .u-way .chair g { transition: rotate .3s .6s; } .u-way[data-at="0"] .leg, .u-way[data-at="1"] .leg { rotate: -42deg; } .u-way[data-at="0"] .lean, .u-way[data-at="1"] .lean { rotate: 7deg; } .u-way .clamp { stroke: #f2542d; opacity: 0; } .u-way[data-at="2"] .clamp { opacity: 1; transition: opacity .2s .9s; } .u-way ol { display: grid; grid-template-columns: repeat(4, 1fr); } .u-way button { display: grid; align-content: start; gap: 2px; width: 100%; height: 100%; padding: 14px 14px 18px; font: inherit; text-align: left; color: inherit; background: none; border: 0; border-radius: 0 0 10px 10px; cursor: pointer; } .u-way button b { font-size: 1.375rem; line-height: 1.1; font-weight: 850; letter-spacing: -.04em; } .u-way [aria-current] { color: #17191c; background: #f8b62b; } .u-way button:focus-visible { outline: 3px solid var(--u-accent); outline-offset: -3px; } @media (max-width: 50rem) { .u-way svg { width: 800px; translate: clamp(100cqi - 800px, 50cqi - var(--x) * 1px, 0px); } .u-way ol { grid-template-columns: 1fr; } .u-way button { padding: 11px 12px; border-radius: 0; } .u-way li + li { border-top: 1px solid; } .u-way h3 { font-size: 1.875rem; } } @media (prefers-reduced-motion: reduce) { .u-way * { transition: none !important; } }
</style>
<section class="u-box u-way"><h3>Gone on Monday, back on Friday</h3><div class="view"><svg viewBox="0 0 800 200" role="img" aria-label="A chair going from a house to a workshop and home again"><path fill="#fffaf0" d="M22 202v-98l48-42 48 42v98z"/><path fill="#f2542d" d="M78 202v-54h26v54z"/><path fill="#8ecbf5" d="M36 122h26v28H36z"/><path fill="#ffe08a" stroke="none" d="M280 66 232 202h136L320 66z"/><path d="M300 0v38"/><path fill="#c8dc4b" d="M272 66l14-28h28l14 28z"/><path fill="#fffaf0" d="M418 18h164v74H418z"/><path fill="#f8b62b" d="M436 34h44v11h-44z"/><path d="M458 45v34"/><path fill="#8ecbf5" d="M506 38h60l-8 14-52 8z"/><path fill="#f8b62b" d="M494 32h14v32h-14z"/><path fill="#fffaf0" d="M682 202v-98l48-42 48 42v98z"/><path fill="#f2542d" d="M696 202v-54h26v54z"/><path fill="#8ecbf5" d="M738 122h26v28h-26z"/><g class="chair"><g class="lean"><path d="M-22 0v-88M-22-42h46M-22-80h12"/><g transform="translate(24 -42)"><path class="leg" d="M0 0v42"/></g><path class="clamp" d="M-32-16h66M-32-28v24M34-28v24"/></g></g></svg></div><ol><li><button type="button"><b>Monday</b>We fetch it. You don’t have to wrap it. You do have to be in.</button></li><li><button type="button"><b>Tuesday</b>We look at it and ring you. It’s £40, usually. If it’s more, you can say no.</button></li><li><button type="button"><b>Thursday</b>We mend it, with the glue they should have used in the first place.</button></li><li><button type="button"><b>Friday</b>It’s home. Sit on it before we go.</button></li></ol></section>
<script>
const root = document.querySelector('.u-way'), days = [...root.querySelectorAll('button')], go = i => { root.dataset.at = i; root.style.setProperty('--x', [158, 300, 500, 642][i]); days.forEach((b, n) => { b.ariaCurrent = n === i ? 'step' : null; }); };
root.addEventListener('click', event => { const i = days.indexOf(event.target.closest('button')); if (i >= 0) go(i); }); go(0);
</script>
```

## Savings calculator
Two things you know in, and one honest number out.
> Build the part of a loft insulation firm's page that says whether it's worth it.
- It asks two things, and you know both: what you pay, and how old the house is.
- The answer's in pounds a year. Underneath is how it was worked out, with every number in it.
- The bar's ten years. White is paying for it, and yellow is yours.
- If it isn't worth it, it says so.
Avoid: asking for an email before the answer, "up to 40%", an answer that's always yes.
Done: somebody in a new house has bought a jumper.
Also: ROI calculator, payback, return on investment, value calculator, worth it
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-savings { --w: 33rem; } .u-savings h3 { font-size: 3.25rem; line-height: 1; letter-spacing: -.055em; } .u-savings .say { min-height: 4.2em; margin-top: 4px; text-wrap: pretty; } .u-savings .bar { position: relative; height: 52px; margin: 10px 0 4px; overflow: hidden; color: #17191c; background: #f8b62b; border: 2px solid; border-radius: 8px; } .u-savings .bar span { position: absolute; inset: 0 auto 0 0; width: var(--off); background: #fff; border-right: 2px solid; transition: width .25s; } .u-savings .bar svg { position: absolute; inset: 0; height: 100%; stroke: #17191c; stroke-width: 1; } .u-savings .ends { display: flex; justify-content: space-between; font-weight: 650; } .u-savings .ask { display: block; margin-top: 16px; font-weight: 700; } .u-savings .ask b { float: right; } .u-savings .u-range { display: block; clear: both; } .u-savings .old { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 6px; } .u-savings .old .u-btn { --pad: 4px; } @media (max-width: 26rem) { .u-savings h3 { font-size: 2.75rem; } .u-savings .say { min-height: 5.6em; } } @media (prefers-reduced-motion: reduce) { .u-savings .bar span { transition: none; } }
</style>
<section class="u-box u-savings"><h3 role="status"></h3><p class="say"></p><div class="bar"><span></span><svg viewBox="0 0 10 1" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M1 .8V1M2 .8V1M3 .8V1M4 .8V1M5 .8V1M6 .8V1M7 .8V1M8 .8V1M9 .8V1"/></svg></div><div class="ends"><span>Now</span><span>Ten years</span></div><label class="ask">A year’s heating <b></b><span class="u-range"><input type="range" min="400" max="3000" step="50" value="1200"></span></label><div role="group" aria-labelledby="u-old"><span class="ask" id="u-old">How old’s the house?</span><div class="old"><button type="button" class="u-btn">Before 1930</button><button type="button" class="u-btn">In between</button><button type="button" class="u-btn">After 1990</button></div></div></section>
<script>
const root = document.querySelector('.u-savings'), pay = root.querySelector('input'), ages = [...root.querySelectorAll('button')], cost = 640, saves = [.22, .14, .05], pounds = n => `£${Math.round(n).toLocaleString('en-GB')}`, some = (n, word) => n ? `${n}\u00a0${word}${n === 1 ? '' : 's'}` : ''; let age = 0;
const show = () => { const bill = +pay.value, a = bill * saves[age], months = Math.ceil(cost / a * 12), time = [some(Math.floor(months / 12), 'year'), some(months % 12, 'month')].filter(Boolean).join(' and '), worth = months < 120; pay.parentNode.style.setProperty('--at', (bill - 400) / 2600); pay.closest('label').querySelector('b').textContent = pounds(bill); ages.forEach((b, i) => { b.ariaPressed = i === age; });
  root.querySelector('h3').textContent = worth ? `${pounds(a)} a year` : 'Don’t bother'; root.querySelector('.say').textContent = worth ? `That’s ${saves[age] * 100}% of ${pounds(bill)}. It costs ${pounds(cost)}, so it’s paid for itself in ${time}. After ten years you’re ${pounds(a * 10 - cost)} up.` : `You’d save ${pounds(a)} a year, and it costs ${pounds(cost)}. That’d take ${time}. Buy a jumper.`; root.querySelector('.bar').style.setProperty('--off', `${Math.min(100, months / 1.2)}%`); };
pay.addEventListener('input', show); root.addEventListener('click', event => { const i = ages.indexOf(event.target); if (i >= 0) { age = i; show(); } }); show();
</script>
```

## Services list
What it costs, how long it takes, and when you'd be out.
> Build the price list for a barber's with one chair.
- Every line's got a price and how long it takes. Nothing's "from".
- Tick what you want, and it adds up the money and the minutes.
- It says when you could come in and when you'd be out.
- If it won't fit in the first gap, it finds one that will and says why.
Avoid: "from £12", asking who you are first, ticking the dear one for them.
Done: a cut, a beard, and ten minutes about football.
Also: price list, treatment menu, service menu, salon, tariff
Stage: half 580
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-barber { --w: 32rem; } .u-barber h3 { font-size: 2.25rem; } .u-barber .when { min-height: 2.8em; margin: 6px 0 12px; } .u-barber label { display: flex; align-items: center; gap: 12px; min-height: 52px; cursor: pointer; } .u-barber li:first-child { border-top: 1px solid; } .u-barber li { border-bottom: 1px solid; } .u-barber li b { font-size: 1.125rem; font-weight: 800; letter-spacing: -.02em; } .u-barber li i { flex: 1; align-self: center; height: 0; margin-top: 10px; border-bottom: 2px dotted; opacity: .5; } .u-barber li strong { min-width: 3rem; font-size: 1.125rem; font-weight: 850; text-align: right; } .u-barber .u-btn { width: 100%; margin-top: 14px; } @media (max-width: 26rem) { .u-barber h3 { min-height: 2.2em; font-size: 2rem; } .u-barber .when { min-height: 4.2em; } }
</style>
<section class="u-box u-barber"><h3 role="status"></h3><p class="when"></p><ul></ul><button type="button" class="u-btn main"></button></section>
<script>
const jobs = [['Cut', 30, 16, 1], ['Beard', 15, 8, 1], ['Wash', 10, 4], ['Eyebrows', 5, 3], ['Football', 10, 0]], root = document.querySelector('.u-barber'), list = root.querySelector('ul'), button = root.querySelector('button'), at = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; let booked = false;
list.innerHTML = jobs.map(([name, time, price, on]) => `<li><label><input type="checkbox" class="u-tick" ${on ? 'checked' : ''}><b>${name}</b>${time} min<i></i><strong>${price ? `£${price}` : 'Free'}</strong></label></li>`).join('');
const show = () => { const on = jobs.filter((_, i) => list.querySelectorAll('input')[i].checked), time = on.reduce((s, j) => s + j[1], 0), price = on.reduce((s, j) => s + j[2], 0), start = time > 45 ? 250 : 160, out = `Joss could start at ${at(start)} and have you out by ${at(start + time)}.`; root.querySelector('h3').textContent = time ? `${price ? `£${price}` : 'Nothing'}, and ${time} minutes` : 'What are you after?'; root.querySelector('.when').textContent = !time ? 'Tick something. You can’t just sit there.' : time > 45 ? `That won’t fit in at 2:40, because Bill’s at 3:25. ${out}` : out; button.disabled = !time; button.textContent = booked && time ? `See you at ${at(start)}` : time ? `Take the ${at(start)}` : 'Nothing yet'; };
list.addEventListener('change', () => { booked = false; show(); }); button.addEventListener('click', () => { booked = !booked; show(); }); show();
</script>
```
