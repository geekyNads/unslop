---
title: Slop fixes
order: 5
intro: Thirty-four signs that a page was generated, each with a fix. Tick "Show the generic version" under any of them to see what it replaces.
credit: Ideas from reels by @charles.unemployed and @jonahwest.ai, with repeats merged
ink: vermilion
cover: show-the-actual-product 620
stage: half 300
rules: full
---

```html base
<style>
.d { max-width: 36rem; font: 1rem/1.5 var(--u-font); color: var(--u-ink); }
.d h3 { margin: 0 0 10px; font-size: clamp(1.625rem, 5vw, 2.25rem); font-weight: 700; line-height: 1.1; letter-spacing: -.025em; }
.d h4 { margin: 0 0 4px; font-size: 1.0625rem; }
.d p { margin: 0 0 18px; color: var(--u-muted); }
.d button { min-height: 44px; padding: 0 18px; font: 600 1rem/1 var(--u-font); color: var(--u-on-accent); background: var(--u-accent); border: 1px solid var(--u-accent); border-radius: var(--u-r-control); cursor: pointer; }
.d :focus-visible { outline: 3px solid var(--u-mark); outline-offset: 2px; }
</style>
```

## Filler badges
Cut the pill above the headline.
> Remove the badges and pills around this page's headline.
- Delete any badge that says "New", "Now in beta", "Trusted by" or similar and leads nowhere.
- If one holds real news, write it as a sentence with a link to the details.
- Close the gap it leaves, so the headline is the first thing in the section.
Avoid: moving the badge below the headline, swapping it for an icon.
Done: the headline comes first, and nothing useful was lost.
```html
<div class="d"><h3>Send invoices from your phone</h3><p>Take a photo of the job, add a price, and your customer gets the bill before you’ve left the drive.</p><button type="button">Create an invoice</button></div>
```
```html before
<div class="d"><span style="display:inline-block;margin-bottom:14px;padding:4px 14px;font-size:.8125rem;color:#4338ca;background:#eef2ff;border:1px solid #c7d2fe;border-radius:99px">✨ New: AI-powered invoicing</span><h3>Send invoices from your phone</h3><p>Take a photo of the job, add a price, and your customer gets the bill before you’ve left the drive.</p><button type="button">Create an invoice</button></div>
```

## Redundant labels
Drop the small label that repeats the heading.
> Remove the small labels above this page's section headings.
- Delete labels such as "Features", "Pricing" or "How it works" that sit above a heading saying the same thing.
- If the label held information the heading lacks, rewrite the heading to include it.
Avoid: keeping some for consistency, turning them into numbers.
Done: every heading makes sense read on its own.
```html
<div class="d"><h3>What a boiler service includes</h3><p>A gas safety check, a clean of the burner, and a written report the same day.</p></div>
```
```html before
<div class="d"><small style="letter-spacing:.16em;text-transform:uppercase;font-weight:600;color:#6366f1">Our services</small><h3 style="margin-top:8px">Services we offer</h3><p>A gas safety check, a clean of the burner, and a written report the same day.</p></div>
```

## Random italic words
Set the whole headline in one style.
> Remove the italic or differently coloured word from this page's headlines.
- Set each headline in one typeface, one weight and one colour.
- If a word needs stress, change the wording or its position in the sentence.
- Keep italics where they have a job, such as book titles.
Avoid: replacing the italics with a highlight or underline.
Done: the headline has the same force without decoration.
```html
<div class="d"><h3>Bread baked four streets away</h3><p>Order by nine tonight and collect from seven tomorrow.</p></div>
```
```html before
<div class="d"><h3>Bread baked with <em style="font-family:Georgia,serif;font-weight:400;color:#c2410c">intention</em></h3><p>Order by nine tonight and collect from seven tomorrow.</p></div>
```

## Mono only where needed
Keep monospace for code and codes.
> Remove monospace type from everything on this page that isn't code.
- Use it for commands, file names, keys and IDs people copy or compare.
- Set labels, dates, prices and navigation in the body typeface. Use tabular figures if numbers must line up.
Avoid: monospace labels used to look technical, a second monospace face.
Done: monospace now tells people "copy this exactly".
```html
<div class="d"><h4>Deployed to production</h4><p>Priya, 14 minutes ago. Took 48 seconds.</p><p>Roll back with <code style="padding:3px 6px;color:var(--u-ink);background:var(--u-panel)">ship rollback 8f31c2</code></p></div>
```
```html before
<div class="d" style="font-family:ui-monospace,monospace;font-size:.9rem"><h4>DEPLOYED_TO_PRODUCTION</h4><p>[ user: priya ] // 14m ago // 48s</p><p>roll back with ship rollback 8f31c2</p></div>
```

## Use a design system
One set of sizes, colours and corners.
> Bring this page onto one small set of design values.
- List every font size, colour, radius and gap in use. Reduce them to about five text sizes, one radius for controls, one for panels, and spacing in steps of 8.
- Name them as variables and replace every loose value.
- Buttons that do the same kind of job look the same.
Avoid: adding new values to match old ones, a token for every single use.
Done: no colour or size on the page is written outside the variables.
```html
<div class="d"><h4>Studio B</h4><p>Seats 12. Piano and projector.</p><button type="button">Book Studio B</button><hr style="margin:24px 0;border:0;border-top:1px solid var(--u-line)"><h4>Studio C</h4><p>Seats 30. Stage and lights.</p><button type="button">Book Studio C</button></div>
```
```html before
<div class="d"><h4 style="font-size:19px">Studio B</h4><p style="font-size:15px;margin-bottom:11px">Seats 12. Piano and projector.</p><button type="button" style="background:#2563eb;border:0;border-radius:12px;font-size:14px">Book now</button><hr style="margin:17px 0 29px;border:0;border-top:2px dashed #ddd"><h4 style="font-size:22px;color:#374151">Studio C</h4><p style="color:#9ca3af">Seats 30. Stage and lights.</p><button type="button" style="background:#0ea5e9;border:0;border-radius:99px;padding:0 30px">Reserve</button></div>
```

## Show the actual product
Replace the abstract picture with the thing itself.
> Replace this page's abstract artwork with the actual product.
- Show one real screen or a working piece of it, with believable content.
- Crop to the part that proves the headline. Text inside it must be readable at the size shown.
Avoid: floating shapes, a tilted laptop, a screenshot shrunk until nobody can read it.
Done: with the headline covered, people can still say what the product does.
```html
<div class="d"><h3>Know which plants need water</h3><div style="margin-top:20px;border:1px solid var(--u-edge);border-radius:var(--u-r-panel)"><div style="display:flex;justify-content:space-between;padding:12px 16px"><b>Fern, bathroom</b><span>Water today</span></div><div style="display:flex;justify-content:space-between;padding:12px 16px;border-top:1px solid var(--u-line)"><b>Monstera, hall</b><span>In 3 days</span></div><div style="display:flex;justify-content:space-between;padding:12px 16px;border-top:1px solid var(--u-line)"><b>Cactus, desk</b><span>In 2 weeks</span></div></div></div>
```
```html before
<div class="d"><h3>Know which plants need water</h3><div style="height:180px;margin-top:20px;border-radius:20px;background:radial-gradient(circle at 30% 40%,#a78bfa 0 18%,transparent 40%),radial-gradient(circle at 70% 60%,#34d399 0 16%,transparent 42%),#eef2ff"></div></div>
```

## Enlarge the main feature
One big feature beats three equal cards.
> Replace this row of three icon cards with one main feature and two smaller ones.
- Choose the reason most people buy. Give it most of the space and show it working.
- Put the other two beside or below it as plain text, without boxes or icons.
Avoid: three equal columns, an icon for each, giving everything the same length of text.
Done: people remember the main feature after five seconds.
```html
<style>.lead { display: grid; grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr)); gap: 24px 32px; } .lead p { margin: 0 0 14px; }</style>
<div class="d lead"><div><h3>Split the bill in one tap</h3><p>Point your camera at the receipt and touch what you had.</p><p style="padding:14px 16px;color:var(--u-ink);background:var(--u-panel)">Yours: ramen, tea<br><b style="font-size:1.75rem">$19.40</b></p></div><div><h4>Works without signal</h4><p>It settles up when you’re back online.</p><h4>No sign-up for friends</h4><p>They pay from a link.</p></div></div>
```
```html before
<div class="d" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;text-align:center"><div style="padding:18px 10px;border-radius:14px;box-shadow:0 4px 16px #0002">⚡<h4>Fast</h4><p style="margin:0;font-size:.875rem">Split bills quickly</p></div><div style="padding:18px 10px;border-radius:14px;box-shadow:0 4px 16px #0002">🔒<h4>Secure</h4><p style="margin:0;font-size:.875rem">Works offline too</p></div><div style="padding:18px 10px;border-radius:14px;box-shadow:0 4px 16px #0002">💜<h4>Simple</h4><p style="margin:0;font-size:.875rem">No sign-up needed</p></div></div>
```

## Group with spacing
Use space to group things, not boxes.
> Remove the cards from this page and group its content with spacing.
- Related lines sit 4 to 8px apart and separate groups 24 to 32px apart.
- Use a thin line only where space isn't enough. Keep a box only for something that can be picked up, opened or moved.
Avoid: cards inside cards, a tint in place of each border.
Done: the groups are still obvious with every border gone.
```html
<div class="d"><h4>Collection</h4><p style="margin-bottom:28px">Thursday 14 March, 8 to 10 am<br>14 Mill Lane, side gate</p><h4>What we’ll take</h4><p style="margin:0">Fridge, two chairs<br>One bag of garden waste</p></div>
```
```html before
<div class="d" style="padding:14px;border:1px solid #ddd;border-radius:14px"><div style="margin-bottom:12px;padding:14px;border:1px solid #ddd;border-radius:12px"><h4>Collection</h4><div style="padding:10px;margin-bottom:8px;background:#f4f4f5;border-radius:10px">Thursday 14 March, 8 to 10 am</div><div style="padding:10px;background:#f4f4f5;border-radius:10px">14 Mill Lane, side gate</div></div><div style="padding:14px;border:1px solid #ddd;border-radius:12px"><h4>What we’ll take</h4><div style="padding:10px;background:#f4f4f5;border-radius:10px">Fridge, two chairs, garden waste</div></div></div>
```

## Specific headlines
Say what it does and for whom.
> Rewrite this page's headline so it could only belong to this product.
- Name the job, the person or the result. Use a number if there is a true one.
- Test it: if a competitor could use it unchanged, it is too vague.
Avoid: "reimagined", "the future of", "all in one place", a pun that hides the meaning.
Done: a stranger can say what is being sold after reading only that line.
```html
<div class="d"><h3>Payslips for restaurants, done by Friday noon</h3><p>Send us the rota. We work out tips, holiday and tax.</p></div>
```
```html before
<div class="d"><h3>The future of payroll, reimagined</h3><p>Streamline your workflow with one powerful platform built for modern teams.</p></div>
```

## Emphasise the main action
One button should be the obvious next step.
> Make this section's main action the clearest thing in it.
- Keep one filled button per section. Others become outlined or plain links.
- Name the result: "Book a visit" rather than "Submit" or "Learn more".
- Put it directly after the information people need to decide.
Avoid: two filled buttons, making it pulse, making it huge.
Done: squint, and the button is the first thing you see.
```html
<div class="d"><h3>Two-hour kayak hire</h3><p>$24, with a life jacket and a dry bag.</p><button type="button">Book a kayak</button><a href="#map" style="margin-left:18px;color:inherit">See the route</a></div>
```
```html before
<div class="d"><h3>Two-hour kayak hire</h3><p>$24, with a life jacket and a dry bag.</p><button type="button" style="color:#555;background:#eee;border-color:#eee">Submit</button> <button type="button" style="color:#555;background:#eee;border-color:#eee">Learn more</button> <button type="button" style="color:#555;background:#eee;border-color:#eee">View map</button></div>
```

## Add an accent colour
Give one colour one job.
> Add a single accent colour to this page and use it only for actions.
- Choose it from the product's world: its material, place or packaging.
- Use it for the main button, links and the selected state. Leave everything else neutral.
- Check it reaches 4.5 to 1 against the background.
Avoid: default indigo, using the accent on headings and icons too, a second accent.
Done: anything in that colour can be pressed.
```html
<div class="d"><h3>Olive oil from one hillside</h3><p>Picked in October, pressed the same night. <a href="#harvest" style="color:light-dark(#55611c,#c3d071)">Read about the harvest</a></p><button type="button" style="color:#fff;background:#55611c;border-color:#55611c">Order a bottle</button></div>
```
```html before
<div class="d" style="color:#444"><h3>Olive oil from one hillside</h3><p>Picked in October, pressed the same night. Read about the harvest</p><button type="button" style="color:#444;background:#e5e5e5;border-color:#e5e5e5">Order a bottle</button></div>
```

## Consistent icons
One set, one weight, one size.
> Make every icon on this page look as if it came from the same set.
- Use one set with one stroke width, corner style and size. Line them up with the text beside them.
- Remove icons that only repeat the label next to them.
Avoid: mixing filled and outlined, emoji beside drawn icons, tinted squares behind them.
Done: no icon stands out from the others.
```html
<style>.set { display: flex; gap: 28px; } .set span { display: grid; justify-items: center; gap: 8px; } .set svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2; }</style>
<div class="d set"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7v9H3z"/></svg>Home</span><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v15H4zM4 10h16M8 3v4M16 3v4"/></svg>Visits</span><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v12H9l-5 4z"/></svg>Messages</span></div>
```
```html before
<div class="d" style="display:flex;gap:28px;text-align:center"><span><b style="font-size:26px">🏠</b><br>Home</span><span><svg width="30" height="30" viewBox="0 0 24 24" fill="#6366f1"><path d="M4 5h16v15H4z"/></svg><br>Visits</span><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999"><path d="M4 5h16v12H9l-5 4z"/></svg><br>Messages</span></div>
```

## Remove embellishments
Take off everything that does nothing.
> Remove the decoration from this section.
- Look at each shadow, shape, line, icon and tint. If taking it away loses no meaning, take it away.
- Spend the space you gain on larger text or more room.
Avoid: replacing one decoration with another, removing things that show state or structure.
Done: you can name the job of everything left.
```html
<div class="d"><h3>Your table is booked</h3><p>Four people, Saturday at 7:30 pm.<br>Osteria Lume, 9 Harbour Road.</p><button type="button">Add to calendar</button></div>
```
```html before
<div class="d" style="position:relative;overflow:hidden;padding:24px;text-align:center;border:2px dashed #f0abfc;border-radius:24px;box-shadow:0 12px 40px #a855f740"><i style="position:absolute;width:90px;height:90px;left:-30px;top:-30px;border-radius:50%;background:#fde68a"></i><i style="position:absolute;width:70px;height:70px;right:-20px;bottom:-20px;border-radius:50%;background:#bae6fd"></i>🎉 🥂 🎉<h3>Your table is booked!</h3><p>〰️ Four people, Saturday at 7:30 pm 〰️</p><button type="button" style="border-radius:99px">✨ Add to calendar ✨</button></div>
```

## Inner radius
Nested corners should share a centre.
> Correct the corner radius of everything nested inside a rounded container.
- Inner radius equals outer radius minus the padding between them. With 20px outside and 8px of padding, use 12px inside.
- If the answer is zero or less, use square corners.
- Write it as calc() from two variables, so it stays right when either changes.
Avoid: one radius for everything, matching the inner radius to the outer.
Done: the gap at the corner is as wide as the gap at the sides.
```html
<div class="d" style="--r:28px;--pad:12px;max-width:19rem;padding:var(--pad);background:var(--u-ink);border-radius:var(--r)"><div style="padding:28px 20px;background:var(--u-ground);border-radius:calc(var(--r) - var(--pad))"><h4>Boarding pass</h4>Gate 14, seat 22A</div></div>
```
```html before
<div class="d" style="max-width:19rem;padding:12px;background:var(--u-ink);border-radius:28px"><div style="padding:28px 20px;background:var(--u-ground);border-radius:28px"><h4>Boarding pass</h4>Gate 14, seat 22A</div></div>
```

## Improve text contrast
Pale grey text is hard to read.
> Raise the contrast of all text on this page.
- Body and small text reach at least 4.5 to 1 against what is actually behind them. Large headings reach 3 to 1.
- Check placeholder text, disabled labels and text over pictures as well.
- Show less important text with size or position, not by making it fainter.
Avoid: thin weights at small sizes, white text over a bright photo.
Done: it can be read on a phone outdoors.
```html
<div class="d"><h4>Refunds</h4><p style="margin:0">Cancel up to 24 hours before and we return the full amount within three working days.</p></div>
```
```html before
<div class="d" style="font-weight:300"><h4 style="color:#a1a1aa;font-weight:400">Refunds</h4><p style="margin:0;font-size:.875rem;color:#c4c4cc">Cancel up to 24 hours before and we return the full amount within three working days.</p></div>
```

## Wrap headlines properly
No single word left on the last line.
> Fix how this page's headlines break across lines.
- Use text-wrap: balance on headings and text-wrap: pretty on paragraphs.
- Limit headline width in ch units, so lines break by meaning and not by the edge of the screen.
- Keep names, numbers with units and short phrases together with non-breaking spaces.
Avoid: hard line breaks that go wrong on a phone.
Done: there is no lonely last word at any width.
```html
<div class="d" style="max-width:25rem"><h3 style="text-wrap:balance">Find a vet who is open right now near you</h3><p>Tell us your postcode.</p></div>
```
```html before
<div class="d" style="max-width:25rem"><h3 style="text-wrap:wrap">Find a vet who is open right now near you</h3><p>Tell us your postcode.</p></div>
```

## Align by eye
Mathematically centred can look wrong.
> Adjust the shapes on this page that are centred by numbers but look off.
- Move a play triangle right by about 8% of its width. Lift text slightly if its line height pushes it low.
- Let round shapes reach a little past the edges of square ones beside them.
- Check at the real size, not zoomed in.
Avoid: nudging everything, corrections of more than a few pixels.
Done: flipped left to right, it still looks centred.
```html
<div class="d"><button type="button" aria-label="Play the interview" style="display:grid;place-items:center;width:104px;height:104px;padding:0;border-radius:50%"><svg width="44" height="44" viewBox="0 0 44 44" fill="currentColor" aria-hidden="true" style="translate:5px 0"><path d="M4 0 40 22 4 44z"/></svg></button></div>
```
```html before
<div class="d"><button type="button" aria-label="Play the interview" style="display:grid;place-items:center;width:104px;height:104px;padding:0;border-radius:50%"><svg width="44" height="44" viewBox="0 0 44 44" fill="currentColor" aria-hidden="true"><path d="M4 0 40 22 4 44z"/></svg></button></div>
```

## Tabular numbers
Digits of equal width line up in columns.
> Line up the numbers on this page.
- Set font-variant-numeric: tabular-nums wherever numbers are stacked or change in place, such as tables, timers and totals.
- Align amounts right, with the same number of decimals.
- Keep normal figures inside sentences.
Avoid: switching to a monospace typeface to get the same effect.
Done: the decimal points form a straight line.
```html
<style>.sum { width: 100%; max-width: 19rem; border-collapse: collapse; } .sum td { padding: 8px 0; border-bottom: 1px solid var(--u-line); } .sum td + td { text-align: right; }</style>
<div class="d"><table class="sum" style="font-variant-numeric:tabular-nums"><tr><td>Timber</td><td>$1,118.10</td></tr><tr><td>Fixings</td><td>$71.40</td></tr><tr><td>Labour</td><td>$2,960.00</td></tr></table></div>
```
```html before
<style>.sum { width: 100%; max-width: 19rem; border-collapse: collapse; } .sum td { padding: 8px 0; border-bottom: 1px solid var(--u-line); }</style>
<div class="d"><table class="sum" style="font-variant-numeric:proportional-nums"><tr><td>Timber</td><td>$1,118.1</td></tr><tr><td>Fixings</td><td>$71.40</td></tr><tr><td>Labour</td><td>$2,960</td></tr></table></div>
```

## Loading states
Show the shape of what's coming.
> Add a loading state to this list.
- Show grey blocks in the same places and sizes as the real content, so nothing jumps when it arrives.
- Wait 200ms before showing them, so fast loads don't flash. Tell screen readers that the list is loading.
- Say what happened if it fails, and offer to try again.
Avoid: a spinner in the middle of an empty page, a shimmer that sweeps across.
Done: the page height is the same before and after loading.
```html
<style>
.runs { min-height: 132px; margin: 0 0 16px; padding: 0; list-style: none; }
.runs li { box-sizing: border-box; height: 66px; padding: 10px 0; border-bottom: 1px solid var(--u-line); }
.runs i { display: block; height: 12px; margin: 5px 0 12px; background: var(--u-line); border-radius: 2px; }
</style>
<div class="d"><ul class="runs" aria-live="polite"></ul><button type="button">Load again</button></div>
<script>
{
  const list = document.querySelector('.runs'), button = document.querySelector('.d button');
  const fetchRuns = () => new Promise(done => setTimeout(done, 1500, [['Canal loop', '6.2 km, 34 minutes'], ['Hill repeats', '4.8 km, 31 minutes']]));
  const load = async () => {
    list.ariaBusy = 'true'; list.replaceChildren();
    const wait = setTimeout(() => { list.innerHTML = '<li><i style="width:35%"></i><i style="width:55%"></i></li>'.repeat(2); }, 200);
    const runs = await fetchRuns();
    clearTimeout(wait);
    list.replaceChildren(...runs.map(([name, detail]) => {
      const row = document.createElement('li'), title = document.createElement('b');
      title.textContent = name;
      row.append(title, document.createElement('br'), detail);
      return row;
    }));
    list.ariaBusy = 'false';
  };
  button.addEventListener('click', load);
  load();
}
</script>
```
```html before
<style>@keyframes s { to { rotate: 1turn; } } .sp { width: 36px; height: 36px; margin: 20px auto; border: 4px solid #eee; border-top-color: #6366f1; border-radius: 50%; animation: s 1s linear infinite; }</style>
<div class="d"><div class="sp"></div></div>
```

## Animate useful feedback
Move things to show what happened.
> Keep only the animation on this page that tells people something.
- Animate a change the person caused: added, saved, moved, failed. Under 300ms, close to where they pressed.
- Remove movement on hover, on load and on scroll that carries no information.
Avoid: making buttons grow, looping anything.
Done: each animation left answers "did that work?".
```html
<style>
.cart { min-width: 11rem; transition: background .15s; }
.cart b { display: inline-block; }
.cart.added b { animation: up .25s ease-out; }
@keyframes up { from { transform: translateY(12px); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .cart b { animation: none !important; } }
</style>
<div class="d"><h4>Enamel mug</h4><p>$14</p><button class="cart" type="button"><b role="status">Add to basket</b></button></div>
<script>
{
  const button = document.querySelector('.cart'), label = button.querySelector('b');
  let count = 0;
  button.addEventListener('click', () => {
    label.textContent = `${++count} in basket`;
    button.classList.remove('added'); void button.offsetWidth; button.classList.add('added');
  });
}
</script>
```
```html before
<style>@keyframes throb { 50% { transform: scale(1.08); } } .cart { animation: throb 1.2s infinite; }</style>
<div class="d"><h4>Enamel mug</h4><p>$14</p><button class="cart" type="button" style="border-radius:99px">Add to basket</button></div>
```

## Arrows on every button
A button already says it can be pressed.
> Remove the arrows from this page's buttons and links.
- Delete arrow characters and icons that follow button labels.
- Keep an arrow only where direction is the meaning: next, back, download, or leaving the site.
Avoid: replacing them with chevrons, arrows that move on hover.
Done: every arrow left tells people which way something goes.
```html
<div class="d"><h3>Piano lessons at home</h3><p>First lesson $20, no contract.</p><button type="button">Book a first lesson</button><a href="#teachers" style="margin-left:18px;color:inherit">Meet the teachers</a></div>
```
```html before
<div class="d"><h3>Piano lessons at home</h3><p>First lesson $20, no contract.</p><button type="button">Book a first lesson →</button><a href="#teachers" style="margin-left:18px;color:inherit">Meet the teachers →</a></div>
```

## Dots between words
Use commas, or put things on their own lines.
> Remove the small dots separating details on this page.
- Write short details as a phrase: "Tuesday at 6 pm, room 4".
- If there are more than three, lay them out as labelled rows.
Avoid: swapping the dots for slashes or vertical bars.
Done: it sounds natural when read aloud.
```html
<div class="d"><h4>Beginners' pottery</h4><p style="margin:0">Tuesdays at 6 pm in room 4, for eight weeks. $160 with clay.</p></div>
```
```html before
<div class="d"><h4>Beginners' pottery</h4><p style="margin:0">Tuesdays · 6 pm · Room 4 · 8 weeks · $160 · Clay included</p></div>
```

## Cream backgrounds
Choose a background for a reason.
> Replace this page's default cream background.
- Use white, or a tint taken from the product itself.
- Keep cream only if the brand already owns it, for example on its packaging.
- Check text, borders and photos again on the new colour.
Avoid: beige under another name, cream with a terracotta accent.
Done: you can say in one sentence why the background is that colour.
```html
<div class="d" style="padding:28px;color:#17191c;background:#dfeaf0"><h3>Sea swimming, all year</h3><p style="color:#3f5561">A guide, a hot drink and a warm van at every session.</p><button type="button" style="color:#fff;background:#174a63;border-color:#174a63">Find a session</button></div>
```
```html before
<div class="d" style="padding:28px;background:#faf5eb"><h3 style="font-family:Georgia,serif;font-weight:400">Sea swimming, all year</h3><p>A guide, a hot drink and a warm van at every session.</p><button type="button" style="background:#c2613f;border-color:#c2613f">Find a session</button></div>
```

## Sparkle icons
Name what the feature does.
> Remove the sparkle icons from this page's features.
- Replace "AI" plus a sparkle with a verb: "Summarise", "Suggest a reply", "Fill in from photo".
- If people should know a machine wrote something, say so in words beside the result.
Avoid: a magic wand or robot in its place, a gradient on the button.
Done: people know what will happen before they press.
```html
<div class="d"><h4>47 messages from the school</h4><p>Written by software, so check dates against the original.</p><button type="button">Summarise this week</button></div>
```
```html before
<div class="d"><h4>47 messages from the school ✨</h4><p>Powered by AI magic</p><button type="button" style="border:0;background:linear-gradient(90deg,#6366f1,#ec4899)">✨ Ask AI</button></div>
```

## Vague mood words
Replace "quiet" and "real" with a fact.
> Remove mood words from this page's copy.
- Search for "quiet", "real", "calm", "honest", "thoughtful" and "crafted". For each one, ask what it is trying to prove.
- Write the proof: a number, a material, a name, or what happens.
- If there is no proof, delete the sentence.
Avoid: swapping in another adjective.
Done: every claim could be checked by a customer.
```html
<div class="d"><h3>A fan that runs at 22 decibels</h3><p>About as loud as leaves in a light wind. We measured it a metre from the pillow.</p></div>
```
```html before
<div class="d"><h3>Quiet comfort for real life</h3><p>Thoughtfully crafted for calm, honest moments that feel real.</p></div>
```

## Numbered sections
Number steps, not sections.
> Remove the numbers from this page's section headings.
- Delete 01, 02, 03 from anything that isn't a sequence.
- Where order does matter, use a real ordered list and say what happens at each step.
Avoid: roman numerals, large faded digits behind headings.
Done: shuffling the numbered items would break the meaning.
```html
<div class="d"><h4>Cleaning</h4><p>Every room, twice a week.</p><h4>Laundry</h4><p>Collected on Monday, back by Wednesday.</p><h4>Repairs</h4><p style="margin:0">Same day for heating and water.</p></div>
```
```html before
<div class="d" style="display:grid;grid-template-columns:3.5rem 1fr;gap:4px 0"><small style="color:#a1a1aa">01</small><div><h4>Cleaning</h4><p>Every room, twice a week.</p></div><small style="color:#a1a1aa">02</small><div><h4>Laundry</h4><p>Collected on Monday, back by Wednesday.</p></div><small style="color:#a1a1aa">03</small><div><h4>Repairs</h4><p style="margin:0">Same day for heating and water.</p></div></div>
```

## Pulsing green dots
Show status in words, only when it matters.
> Remove the pulsing status dots from this page.
- If the status never changes, delete it.
- If it does change, write it with a time: "Open until 6 pm". Update it from real data.
- Give a problem more emphasis than normal running.
Avoid: a still dot in its place, "All systems operational" on a marketing page.
Done: the status would be missed if it were gone.
```html
<div class="d"><h4>Tool library, Unit 7</h4><p style="margin:0">Open until 6 pm. Three drills left to borrow.</p></div>
```
```html before
<style>@keyframes pulse { 50% { box-shadow: 0 0 0 7px #22c55e33; } } .dot { display: inline-block; width: 9px; height: 9px; margin-right: 8px; border-radius: 50%; background: #22c55e; animation: pulse 1.4s infinite; }</style>
<div class="d"><h4><i class="dot"></i>Tool library, Unit 7</h4><p style="margin:0"><i class="dot"></i>Available now</p></div>
```

## Blurry glows
Remove the coloured fog behind the hero.
> Remove the blurred glows from behind this page's hero.
- Delete blurred circles, radial colour washes and light beams.
- Use a plain background. If the section then feels empty, the content needs work: add the product, a photo or a stronger headline.
Avoid: a grid or dots in its place, making the glow fainter.
Done: the section holds up on flat white.
```html
<div class="d"><h3>Parking near the hospital, by the hour</h3><p>214 spaces within ten minutes' walk of the main entrance.</p><button type="button">Find a space</button></div>
```
```html before
<div class="d" style="position:relative;padding:28px;overflow:hidden;color:#fff;background:#0b0b14"><i style="position:absolute;inset:-40% 30% 20% -20%;background:#7c3aed;filter:blur(60px);opacity:.7"></i><i style="position:absolute;inset:30% -20% -40% 40%;background:#db2777;filter:blur(60px);opacity:.6"></i><div style="position:relative"><h3>Parking near the hospital, by the hour</h3><p style="color:#d4d4d8">214 spaces within ten minutes' walk of the main entrance.</p><button type="button">Find a space</button></div></div>
```

## Default display serif
Instrument Serif has become a uniform.
> Replace this page's default display serif.
- Look at type from the product's own field: its signs, packaging, manuals or tickets. Choose from there.
- One family with two weights is often enough.
- Set it in the product's real words at the real size before deciding.
Avoid: Instrument Serif, Playfair Display, or any serif added only to look expensive.
Done: the typeface would seem odd on a different company's page.
```html
<div class="d"><h3 style="font-stretch:condensed;font-family:'Arial Narrow','Roboto Condensed',Impact,sans-serif;font-size:3rem;line-height:.95;letter-spacing:0">Freight to Oslo leaves Monday</h3><p>Pallets and part loads. Book by noon on Friday.</p></div>
```
```html before
<div class="d"><h3 style="font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:3rem;line-height:1">Freight to Oslo leaves <em>Monday</em></h3><p>Pallets and part loads. Book by noon on Friday.</p></div>
```

## Coloured left borders
Write the warning, skip the stripe.
> Remove the coloured left borders from this page's cards and notes.
- Turn ordinary notes into plain paragraphs.
- For a real warning, start with what will happen and what to do. Give it a full border or a tint, not one stripe.
Avoid: moving the stripe to the top, a colour for every type of note.
Done: only things people must not miss look different from normal text.
```html
<div class="d"><p>Check-in opens at 3 pm. Keys are in the box by the door.</p><p style="margin:0;padding:14px 16px;color:var(--u-ink);border:1px solid var(--u-danger);border-radius:var(--u-r-control)"><b>The hot tap is very hot.</b> Run the cold one first if you have children with you.</p></div>
```
```html before
<div class="d"><p style="padding:14px 16px;background:#eff6ff;border-left:4px solid #3b82f6;border-radius:8px">Check-in opens at 3 pm. Keys are in the box by the door.</p><p style="margin:0;padding:14px 16px;background:#fffbeb;border-left:4px solid #f59e0b;border-radius:8px">The hot tap is very hot.</p></div>
```

## Made-up stats
Use a true number or none.
> Remove the invented statistics from this page.
- Delete every number you can't trace to a source. Never write a placeholder that looks like a fact.
- Replace them with something checkable: a named customer, a date, a price, what is included.
- If true figures exist, say what was counted and when.
Avoid: "10k+ happy customers", "99.9%" with no page behind it, rounding up.
Done: you could show where each number came from.
```html
<div class="d"><h3>We fix bikes on your street</h3><p>A full service is $65 and takes about an hour. If we can’t fix it, you don’t pay.</p></div>
```
```html before
<div class="d"><h3>We fix bikes on your street</h3><div style="display:flex;gap:32px;margin-top:20px"><span><b style="font-size:2rem">10K+</b><br>Happy riders</span><span><b style="font-size:2rem">99.9%</b><br>Satisfaction</span><span><b style="font-size:2rem">24/7</b><br>Support</span></div></div>
```

## Two-word sentences
Join the fragments into one clear sentence.
> Rewrite the clipped fragments in this page's copy.
- Find strings of tiny sentences such as "No fuss. No fees. Just coffee." Join them into one that says how it works.
- Vary sentence length. A short one is strong when it follows a longer one.
Avoid: groups of three, ending on "Just" something, "Not this. That."
Done: it sounds like someone explaining it across a counter.
```html
<div class="d"><h3>Coffee through your letterbox every second Friday</h3><p>We roast on Wednesday and post on Thursday. Skip a delivery by replying to the text.</p></div>
```
```html before
<div class="d"><h3>Fresh coffee. Delivered. Simple.</h3><p>No fuss. No fees. Just coffee. Your way. Every time.</p></div>
```

## Sections fading in on scroll
Content should already be there.
> Remove the scroll-triggered fades from this page.
- Show every section as soon as it is in the page, with no opacity or movement on entry.
- Remove the observer and its library if nothing else uses them.
- Keep movement tied to scrolling only where it explains something.
Avoid: a faster fade, fading only the first time.
Done: scroll quickly to the bottom and nothing is ever blank.
```html
<div class="d" style="height:240px;overflow-y:auto" tabindex="0" role="region" aria-label="What to bring"><h4>What to bring</h4><p>Boots, a waterproof and lunch.</p><h4>Where to meet</h4><p>The car park behind the church, by the map.</p><h4>If it rains</h4><p>We walk anyway, on the lower path.</p><h4>Dogs</h4><p style="margin:0">Welcome, on a lead through the sheep fields.</p></div>
```
```html before
<style>.fade > div { opacity: 0; transform: translateY(30px); transition: all .9s; } .fade > div.on { opacity: 1; transform: none; }</style>
<div class="d fade" style="height:240px;overflow-y:auto" tabindex="0"><div><h4>What to bring</h4><p>Boots, a waterproof and lunch.</p></div><div><h4>Where to meet</h4><p>The car park behind the church, by the map.</p></div><div><h4>If it rains</h4><p>We walk anyway, on the lower path.</p></div><div><h4>Dogs</h4><p>Welcome, on a lead through the sheep fields.</p></div></div>
<script>
{
  const watch = new IntersectionObserver(items => items.forEach(i => i.target.classList.toggle('on', i.isIntersecting)), { root: document.querySelector('.fade'), threshold: .6 });
  document.querySelectorAll('.fade > div').forEach(el => watch.observe(el));
}
</script>
```

## Dithering as decoration
Texture isn't a subject.
> Remove the dithered texture from this page.
- Replace it with a picture of the product, or a plain background.
- Keep dithering only if it is part of the subject, such as an old handheld, a receipt printer or an e-ink screen.
Avoid: halftone or grain in its place, dithering a photo to hide its poor quality.
Done: the picture shows something people came to see.
```html
<div class="d"><h3>Desks that remember your height</h3><svg viewBox="0 0 320 150" role="img" aria-label="A standing desk at its two saved heights" style="width:100%;max-width:26rem;font:600 13px var(--u-font);fill:currentColor"><g fill="none" stroke="currentColor" stroke-width="5"><path d="M20 78h120M40 78v62M120 78v62M30 140h20M110 140h20"/><path d="M180 34h120M200 34v106M280 34v106M190 140h20M270 140h20"/></g><text x="56" y="66">Sit, 72 cm</text><text x="206" y="22">Stand, 110 cm</text></svg></div>
```
```html before
<div class="d"><h3>Desks that remember your height</h3><canvas width="140" height="56" style="width:100%;image-rendering:pixelated"></canvas></div>
<script>
{
  const c = document.querySelector('canvas'), x = c.getContext('2d'), p = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  x.fillStyle = '#4f46e5';
  for (let j = 0; j < 56; j++) for (let i = 0; i < 140; i++) if (Math.hypot(i - 95, (j - 20) * 1.6) / 95 < 1 - p[j % 4 * 4 + i % 4] / 16) x.fillRect(i, j, 1, 1);
}
</script>
```
