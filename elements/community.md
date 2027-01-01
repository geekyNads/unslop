---
title: Community
order: 33
group: People
intro: Posts, votes and people. Built so that the nice ones stay.
ink: vermilion
cover: live-location 620
---

## Post composer
Short ones are big. Long ones calm down.
> Build the box for posting on a village's noticeboard.
- Under seventy letters, the writing's huge. As it gets longer it shrinks to normal.
- Who'll see it is next to your name, before you start.
- The count only turns up when you've nearly run out.
- You can take it back for a few seconds after.
Avoid: "What's on your mind?", eleven icons underneath, a ring that fills up from the first letter.
Done: people say it in one line.
Also: status update, new post, tweet box, share something
Stage: half 500
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-new-post { --w: 30rem; } .u-new-post .who { display: grid; grid-template-columns: 48px 1fr auto; gap: 12px; align-items: center; font-weight: 750; } .u-new-post .who img { width: 48px; border-radius: 50%; } .u-new-post .who .u-input { width: auto; } .u-new-post textarea { display: block; width: 100%; height: 124px; margin: 12px 0; padding: 4px; font: 800 var(--size)/1.16 var(--u-font); letter-spacing: -.035em; color: inherit; background: none; border: 0; border-radius: 6px; resize: none; } .u-new-post textarea:focus-visible { outline: 3px solid #2f55e0; } .u-new-post .photo { position: relative; width: 150px; } .u-new-post .photo img { display: block; width: 100%; border: 1px solid #17191c; border-radius: 9px; } .u-new-post .photo button { position: absolute; right: -10px; top: -10px; display: grid; place-items: center; width: 34px; height: 34px; padding: 0; font: 700 1.25rem/1 var(--u-font); color: #fff; background: #17191c; border: 2px solid var(--u-ground); border-radius: 50%; cursor: pointer; } .u-new-post footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 60px; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--u-ink); }
@media (max-width: 26rem) { .u-new-post .who .u-input { grid-column: 1 / -1; width: 100%; } }
</style>
<form class="u-box sheet u-new-post"><div class="who"><img alt=""><span>Marnie</span><select class="u-input" aria-label="Who sees it"><option>The whole village</option><option>Just our street</option></select></div><textarea aria-label="Your post" maxlength="280">Has anyone seen a tortoise? He’s got a head start.</textarea><div class="photo"><img alt="The harbour at Dent"><button type="button" aria-label="Take the photo off">×</button></div><footer><span role="status"></span><button class="u-btn main">Post it</button></footer></form>
<script>
/*face-js*/
/*art-js*/
const root = document.querySelector('.u-new-post'), box = root.querySelector('textarea'), photo = root.querySelector('.photo'), say = root.querySelector('footer span'), send = root.querySelector('.main'); root.querySelector('.who img').src = face(4); photo.firstChild.src = art(5, 300, 200); let sent;
const show = () => { const n = box.value.trim().length, left = 280 - box.value.length; box.style.setProperty('--size', n < 70 ? '1.75rem' : n < 150 ? '1.375rem' : '1.125rem'); say.textContent = left < 40 ? `${left} left` : ''; send.disabled = !n && photo.hidden; };
box.addEventListener('input', show); photo.querySelector('button').addEventListener('click', () => { photo.hidden = true; show(); box.focus(); }); root.addEventListener('submit', event => { event.preventDefault(); if (sent) { clearTimeout(sent); sent = 0; box.readOnly = false; send.textContent = 'Post it'; show(); box.focus(); return; } box.readOnly = true; say.textContent = `Posted to ${root.querySelector('select').value.toLowerCase()}`; send.textContent = 'Take it back'; sent = setTimeout(() => { sent = 0; box.readOnly = false; box.value = ''; photo.hidden = true; send.textContent = 'Post it'; show(); }, 6000); }); show();
</script>
```

## Post
The picture first, then who said it.
> Build one post in the feed of a rowing club.
- The picture goes right to the edges. It's what people came for.
- It names two people you know who liked it, not a number on its own.
- Like it and your name goes to the front.
- The time's said the way you'd say it: "this morning".
Avoid: four grey icons in a row, "1.2K", a menu of nine things.
Done: Bill rings up about the photo.
Also: feed item, social card, status, photo post
Stage: 640
```html
<style>
/*kit*/
/*btn*/
.u-box.sheet.u-shot { padding: 0; overflow: hidden; } .u-shot > img { display: block; width: 100%; border-bottom: 1px solid #17191c; } .u-shot .in { padding: 14px 16px 16px; } .u-shot h3 { font-size: 1.375rem; } .u-shot .by { display: flex; align-items: center; gap: 10px; margin: 12px 0; line-height: 1.2; } .u-shot .by img { width: 40px; border-radius: 50%; } .u-shot .by b { display: block; } .u-shot .liked { min-height: 2.8em; } .u-shot footer { display: flex; gap: 8px; margin-top: 12px; }
</style>
<article class="u-box sheet u-shot"><img alt="A pink boat on flat water"><div class="in"><h3>She floats. Nobody’s more surprised than Bill</h3><div class="by"><img alt=""><p><b>Ola Brandt</b>This morning, at the slipway</p></div><p class="liked"></p><footer><button type="button" class="u-btn" aria-pressed="false">Like</button><button type="button" class="u-btn">6 comments</button></footer></div></article>
<script>
/*face-js*/
/*art-js*/
const root = document.querySelector('.u-shot'), [like] = root.querySelectorAll('button'); root.firstElementChild.src = art(8, 480, 300); root.querySelector('.by img').src = face(2);
const show = on => { like.ariaPressed = on; like.textContent = on ? 'Liked' : 'Like'; root.querySelector('.liked').innerHTML = `${on ? '<b>You</b>, ' : ''}<b>Bill</b>, <b>Marnie</b> and 11 others liked this`; }; like.addEventListener('click', () => show(like.ariaPressed !== 'true')); show(false);
</script>
```

## Follow button
Follow, and then say how much of it you want.
> Build the follow button for a heron-watching group.
- Once you're following, it asks how much: everything, or only the big news.
- Stopping is in the same place, and it doesn't ask why.
- The number of followers goes up by one. You can see it was you.
- It never says you follow something before it's true.
Avoid: a bell with a red dot, a button that turns red when you go near it.
Done: they're told about the egg and not about the car park.
Also: subscribe, following, notifications, unfollow
Stage: 440
```html
<style>
/*kit*/
/*btn*/
/*menu*/
.u-heron { display: grid; gap: 14px; } .u-heron .pic { width: 112px; height: 112px; background: #8ecbf5; border: 3px solid #17191c; border-radius: 50%; } .u-heron h3 { font-size: 1.75rem; } .u-heron p { margin-top: 4px; } .u-heron .u-btn { justify-self: start; anchor-name: --follow; } .u-heron .u-menu { position-anchor: --follow; } .u-heron .u-menu button { font-weight: 600; }
</style>
<section class="u-box u-heron"><svg class="pic" viewBox="0 0 112 112" aria-hidden="true" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="#cfd4da" d="M34 66q22-22 46 2-18 20-46-2z"/><path fill="none" d="M38 62Q28 42 40 28M54 80v20M64 80v20"/><path fill="#fff" d="M34 34q-2-12 10-12 8 2 6 10-2 6-10 6z"/><path fill="#f8b62b" d="M36 28 12 32l24 5z"/></svg><div><h3>Dent Heron Watch</h3><p role="status"></p></div><button type="button" class="u-btn main"></button><div class="u-menu" popover id="u-much" role="menu"><button type="button" role="menuitemradio">All of it</button><button type="button" role="menuitemradio">Only the big news</button><hr><button type="button" role="menuitem">Stop following</button></div></section>
<script>
/*menukeys-js*/
const root = document.querySelector('.u-heron'), button = root.querySelector('.main'), menu = root.querySelector('.u-menu'), [all, big, stop] = menu.querySelectorAll('button'); let on = false, much = all;
const show = () => { button.textContent = on ? `Following, ${much === all ? 'all of it' : 'big news'}` : 'Follow'; button.classList.toggle('main', !on); if (on) button.setAttribute('aria-haspopup', 'menu'); else button.removeAttribute('aria-haspopup'); all.ariaChecked = much === all; big.ariaChecked = much === big; all.classList.toggle('on', much === all); big.classList.toggle('on', much === big); root.querySelector('p').textContent = on ? '1,205 followers, and one’s you' : '1,204 followers. The egg’s due on Friday'; };
button.addEventListener('click', () => { if (!on) { on = true; show(); } menu.togglePopover({ source: button }); }); for (const b of [all, big]) b.addEventListener('click', () => { much = b; menu.hidePopover(); show(); button.focus(); }); stop.addEventListener('click', () => { on = false; menu.hidePopover(); show(); button.focus(); }); menuKeys(menu); show();
</script>
```

## Friend suggestions
People you might know, and why it thinks so.
> Build the "do you know them?" row for a school-reunion site.
- Every one says the reason, like "Same year, same band".
- The face is big. It's how you'd know them.
- "No idea" takes them away, and the next one moves up.
- Adding them says it's been sent, not that you're friends.
Avoid: "14 mutual connections", finding people from your phone book, exes.
Done: they find the one who broke the window.
Also: people you may know, connections, who to follow
Stage: wide 420
```html
<style>
/*kit*/
/*btn*/
.u-know { --w: 52rem; } .u-know ul { display: grid; grid-auto-flow: column; grid-auto-columns: 206px; gap: 12px; margin-top: 14px; padding: 4px; overflow-x: auto; scroll-snap-type: x proximity; } .u-know li { color: #17191c; display: flex; flex-direction: column; padding: 12px; background: #fffaf0; border: 1px solid #17191c; border-radius: var(--u-r-panel); scroll-snap-align: start; transition: opacity .2s, scale .2s; } .u-know li.out { opacity: 0; scale: .92; } .u-know li img { width: 100%; border-radius: 9px; } .u-know li b { margin-top: 10px; font-size: 1.1875rem; line-height: 1.1; font-weight: 800; letter-spacing: -.03em; } .u-know li p { flex: 1; margin: 3px 0 12px; line-height: 1.25; } .u-know li div { display: grid; grid-template-columns: 1fr auto; gap: 6px; } .u-know li .u-btn { --pad: 11px; }
</style>
<section class="u-box u-know"><h3>Do you know them?</h3><ul tabindex="0" role="list" aria-label="People"></ul></section>
<script>
/*face-js*/
const list = document.querySelector('.u-know ul'), people = [['Ruth Achebe', 'Same year, same band', 1], ['Callum Dent', 'Sat behind you in maths', 3], ['Ines Ferro', 'You’re both at Mill Road now', 5], ['Tom Ashby', 'Broke the window, 1998', 6], ['Priya Nair', 'Same bus, seven years', 7], ['Joss Reed', 'In your brother’s year', 8]];
list.innerHTML = people.map(([name, why, n]) => `<li><img src="${face(n)}" alt=""><b>${name}</b><p>${why}</p><div><button type="button" class="u-btn main" aria-label="Add ${name}">Add</button><button type="button" class="u-btn" aria-label="No idea who ${name} is">No idea</button></div></li>`).join('');
list.addEventListener('click', event => { const b = event.target.closest('button'), card = event.target.closest('li'); if (!b) return; if (b.classList.contains('main')) { b.disabled = true; b.textContent = 'Asked'; return; } const next = card.nextElementSibling ?? card.previousElementSibling; card.classList.add('out'); setTimeout(() => { card.remove(); if (next) next.querySelector('button:not(:disabled)')?.focus({ preventScroll: true }); else list.innerHTML = '<li><b>That’s everybody</b><p>Nobody else from your year yet.</p></li>'; }, 200); });
</script>
```

## Up and down votes
The best answer climbs while you watch.
> Build the "where should the bench go?" vote for a parish council.
- Press up or down. Press it again to take it back.
- The rows really move, so you can see who overtook who.
- The number's in between the arrows, and it's a plain number.
- If it's a tie, the older one stays on top.
Avoid: orange and purple arrows, hiding the score, letting you vote twice.
Done: the bench goes by the duck pond.
Also: upvote, downvote, ranking, score, ideas
Stage: half 480
```html
<style>
/*kit*/
.u-climb { --w: 31rem; } .u-climb ol { margin-top: 14px; } .u-climb li { position: relative; display: grid; grid-template-columns: 52px 1fr; gap: 14px; align-items: center; padding: 8px 14px 8px 8px; background: var(--u-ground); border: 1px solid #17191c; border-radius: 10px; } .u-climb li + li { margin-top: 8px; } .u-climb li b { font-size: 1.1875rem; line-height: 1.15; font-weight: 750; letter-spacing: -.025em; } .u-climb .vote { display: grid; justify-items: center; } .u-climb .vote button { width: 48px; height: 32px; padding: 0; background: none; border: 0; border-radius: 6px; cursor: pointer; } .u-climb .vote svg { width: 26px; margin: auto; fill: #fff; stroke: #17191c; stroke-width: 2.5; stroke-linejoin: round; } .u-climb .vote [aria-pressed="true"] svg { fill: #f2542d; } .u-climb .vote span { font-size: 1.25rem; line-height: 1; font-weight: 850; }
</style>
<section class="u-box u-climb"><h3>Where should the bench go?</h3><ol></ol></section>
<script>
const all = [['By the duck pond', 14, 0], ['Outside the shop', 15, 0], ['Top of the hill, for the view', 11, 1], ['Nowhere. We’ve got benches', 3, 0]].map(([text, score, mine], id) => ({ text, score, mine, id })), list = document.querySelector('.u-climb ol'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
list.innerHTML = all.map(a => `<li data-id="${a.id}"><div class="vote"><button type="button" data-by="1" aria-label="Up: ${a.text}"><svg viewBox="0 0 26 22" aria-hidden="true"><path d="M13 3 23 18H3z"/></svg></button><span></span><button type="button" data-by="-1" aria-label="Down: ${a.text}"><svg viewBox="0 0 26 22" aria-hidden="true"><path d="M13 19 3 4h20z"/></svg></button></div><b>${a.text}</b></li>`).join('');
const show = () => { const rows = [...list.children], was = new Map(rows.map(r => [r, r.getBoundingClientRect().top])); all.sort((a, b) => b.score + b.mine - a.score - a.mine || a.id - b.id); for (const a of all) { const row = rows.find(r => r.dataset.id === String(a.id)); row.querySelector('span').textContent = a.score + a.mine; for (const b of row.querySelectorAll('button')) b.ariaPressed = a.mine === +b.dataset.by; } const active = document.activeElement; list.append(...all.map(a => rows.find(r => r.dataset.id === String(a.id)))); if (list.contains(active) || active !== document.activeElement) active.focus?.({ preventScroll: true }); for (const r of rows) { const by = was.get(r) - r.getBoundingClientRect().top; if (by && !still) r.animate({ translate: [`0 ${by}px`, '0 0'] }, { duration: 320, easing: 'cubic-bezier(.3, 1.2, .5, 1)' }); } };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const a = all.find(x => String(x.id) === b.closest('li').dataset.id), by = +b.dataset.by; a.mine = a.mine === by ? 0 : by; show(); }); show();
</script>
```

## RSVP
Yes, no or maybe, and how many of you.
> Build the reply for a birthday tea in a village hall.
- Three big answers. Pick one and it's sent.
- "Yes" asks how many, because somebody's buttering the bread.
- "Maybe" says when they need to know by.
- You can change your mind, and it says so.
Avoid: a "Submit" button, asking for an address, a spinner made of confetti.
Done: there are enough sandwiches.
Also: attending, invitation reply, guest count, event response
Stage: half 480
```html
<style>
/*kit*/
/*btn*/
.u-coming { --w: 29rem; } .u-coming h3 { font-size: 2.25rem; line-height: 1; } .u-coming > p { margin: 8px 0 18px; } .u-coming .three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .u-coming .three button { height: 84px; padding: 0; font: 850 1.5rem/1 var(--u-font); letter-spacing: -.04em; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; cursor: pointer; } .u-coming .three button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-coming .three [aria-pressed="true"] { background: #f8b62b; } .u-coming .then { display: flex; align-items: center; justify-content: space-between; gap: 14px; min-height: 76px; margin-top: 12px; font-weight: 600; line-height: 1.3; text-wrap: balance; } .u-coming .count { flex: none; display: grid; grid-template-columns: 44px 44px 44px; align-items: center; text-align: center; font-size: 1.5rem; font-weight: 850; } .u-coming .count .u-btn { --pad: 0px; }
</style>
<section class="u-box u-coming"><h3>Bill’s eighty. There’s cake</h3><p>Saturday at 3, in the village hall. No presents, he’s got nowhere to put them.</p><div class="three" role="group" aria-label="Are you coming?"><button type="button">Yes</button><button type="button">Maybe</button><button type="button">No</button></div><div class="then"><span role="status"></span><div class="count"><button type="button" class="u-btn" aria-label="One fewer">−</button><b></b><button type="button" class="u-btn" aria-label="One more">+</button></div></div></section>
<script>
const root = document.querySelector('.u-coming'), picks = root.querySelectorAll('.three button'), say = root.querySelector('.then span'), count = root.querySelector('.count'), [less, more] = count.querySelectorAll('button'); let pick = 'Yes', n = 2;
const show = () => { picks.forEach(b => { b.ariaPressed = b.textContent === pick; }); count.hidden = pick !== 'Yes'; count.querySelector('b').textContent = n; less.disabled = n < 2; more.disabled = n > 7; say.textContent = pick === 'Yes' ? n === 1 ? 'Just you. Ola’s been told' : `${n} of you. Ola’s been told` : pick === 'Maybe' ? 'All right. Ola needs to know by Thursday, for the bread. You can change this until then.' : 'That’s a shame. Ola’s been told. If it changes, just press Yes.'; };
picks.forEach(b => b.addEventListener('click', () => { pick = b.textContent; show(); })); less.addEventListener('click', () => { n--; show(); }); more.addEventListener('click', () => { n++; show(); }); show();
</script>
```

## Report a post
What's wrong, and what happens now.
> Build the "something's not right" flow for a lost-pets group.
- The post you're reporting stays in view, so you know it's the right one.
- The reasons are said the way people would say them.
- Afterwards it tells you who looks at it, and by when.
- You can stop seeing them straight away, without waiting.
Avoid: legal words, a list of twenty, "Thank you for your feedback".
Done: the scam's gone before tea.
Also: flag content, abuse, block, trust and safety
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*tick*/
/*switch*/
.u-report-post { --w: 28rem; } .u-report-post blockquote { margin: 0 0 16px; padding: 12px 14px; color: #17191c; background: #fffaf0; border: 1px solid #17191c; border-radius: 4px 14px 14px; text-wrap: balance; } .u-report-post blockquote b { display: block; } .u-report-post label { display: flex; align-items: center; gap: 12px; min-height: 46px; font-weight: 600; border-top: 1px solid var(--u-line); cursor: pointer; } .u-report-post fieldset { margin: 12px 0 14px; } .u-report-post .after p { margin: 8px 0 14px; } .u-report-post .after label { justify-content: space-between; }
</style>
<section class="u-box u-report-post"><blockquote><b>Found_your_dog_99</b>I have your dog. Send £50 in gift cards and I’ll tell you where.</blockquote><form><h3>What’s wrong with it?</h3><fieldset></fieldset><button class="u-btn main">Tell us</button></form><div class="after" role="status" hidden><h3>Got it. Marnie will look before six</h3><p>She’s a real person and she’s got a dog. We’ll say what we did, but not to them.</p><label>Don’t show me this account<input type="checkbox" role="switch" class="u-switch"></label></div></section>
<script>
const root = document.querySelector('.u-report-post'), form = root.querySelector('form'); root.querySelector('fieldset').innerHTML = ['They’re after money', 'It’s not true', 'It’s nasty', 'It’s somebody’s private business', 'It’s just in the wrong place'].map((t, i) => `<label><input class="u-tick" type="radio" name="why" ${i ? '' : 'checked'}>${t}</label>`).join('');
form.addEventListener('submit', event => { event.preventDefault(); const nasty = root.querySelectorAll('[name="why"]')[4].checked; form.hidden = true; const after = root.querySelector('.after'); after.hidden = false; if (nasty) after.querySelector('h3').textContent = 'Got it. Marnie will move it'; after.querySelector('input').focus({ preventScroll: true }); });
</script>
```

## Content warning
Says what it is, and lets you decide.
> Build the cover for photos in a spider-identification group.
- It names the thing. "Large house spider, close up" and not "sensitive content".
- The words are readable, and the picture's completely hidden, not blurred.
- One press shows it and one press puts it away.
- You can say "I'm fine with spiders" once and never see this again.
Avoid: a blur you can see through, a scolding tone, making you sign in.
Done: only the people who want to scream do.
Also: sensitive content, spoiler, hide image, trigger warning
Stage: 520
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-eek .frame { position: relative; height: 270px; overflow: hidden; background: #c8dc4b; border: 3px solid #17191c; border-radius: 14px; } .u-eek .frame > svg { height: 100%; } .u-eek .lid { position: absolute; inset: 0; display: grid; align-content: end; justify-items: start; gap: 12px; padding: 18px; color: #fff; background: #17191c; transition: translate .35s cubic-bezier(.4, 0, .2, 1), visibility 0s .35s; } .u-eek .lid h3 { font-size: 1.75rem; } .u-eek .shown .lid { translate: 0 -101%; visibility: hidden; } .u-eek .row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 44px; margin-top: 12px; } .u-eek label { display: flex; align-items: center; gap: 10px; font-weight: 600; line-height: 1.2; }
</style>
<section class="u-box u-eek"><div class="frame"><svg viewBox="0 0 300 270" role="img" aria-label="A large house spider" fill="none" stroke="#17191c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M118 112Q70 60 36 84M112 128Q58 104 20 142M114 148q-52 14-70 74M126 164q-24 36-14 82M182 112q48-52 82-28M188 128q54-24 92 14M186 148q52 14 70 74M174 164q24 36 14 82"/><ellipse cx="150" cy="172" rx="40" ry="50" fill="#a5683e"/><circle cx="150" cy="112" r="32" fill="#a5683e"/><path d="M138 100h.1M162 100h.1M150 92h.1" stroke-width="12"/><path stroke-width="5" d="M136 164l14 10 14-10M136 184l14 10 14-10"/></svg><div class="lid"><h3>Large house spider, close up</h3><button type="button" class="u-btn">Show it</button></div></div><div class="row"><label><input type="checkbox" class="u-tick">I’m fine with spiders</label><button type="button" class="u-btn">Put it away</button></div></section>
<script>
const root = document.querySelector('.u-eek'), frame = root.querySelector('.frame'), show = root.querySelector('.lid button'), hide = root.querySelector('.row button'), fine = root.querySelector('input');
const open = on => { frame.classList.toggle('shown', on); hide.hidden = !on || fine.checked; frame.firstElementChild.setAttribute('aria-hidden', !on); }; show.addEventListener('click', () => { open(true); hide.focus(); }); hide.addEventListener('click', () => { open(false); setTimeout(() => show.focus(), 50); }); fine.addEventListener('change', () => open(fine.checked)); open(false);
</script>
```

## Moderation queue
One at a time, with everything you need to be fair.
> Build the queue for the two people who look after a village group.
- One post at a time. Who complained, how many, and whether it's happened before.
- Three answers: leave it, take it down, or ask the other one.
- 1, 2 and 3 on the keyboard do the same.
- The last thing you did can be undone, right there.
Avoid: a table with forty rows, a score from a robot with no reason, "Actions" menus.
Done: it's empty, and they've not lost their temper.
Also: review queue, admin, flagged posts, approve, trust and safety
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-queue { --w: 30rem; } .u-queue .card { display: grid; align-content: start; min-height: 204px; margin: 14px 0; padding: 16px 18px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 14px; } .u-queue blockquote { margin: 4px 0 16px; font-size: 1.375rem; line-height: 1.2; font-weight: 750; letter-spacing: -.03em; text-wrap: balance; } .u-queue li { padding: 7px 0; border-top: 1px solid #17191c33; } .u-queue .do { display: flex; flex-wrap: wrap; gap: 8px; } .u-queue .last { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 44px; margin-top: 12px; }
@media (max-width: 26rem) { .u-queue .do .u-btn { --pad: 10px; } }
</style>
<section class="u-box u-queue"><h3></h3><div class="card" role="status"></div><div class="do"><button type="button" class="u-btn">Leave it</button><button type="button" class="u-btn main">Take it down</button><button type="button" class="u-btn">Ask Ola</button></div><div class="last"><span></span><button type="button" class="u-btn">Undo</button></div></section>
<script>
const posts = [['Joss', 'Whoever parked across my gate is an idiot, and I’ve got your number plate.', '3 people say it’s nasty', 'He’s been warned once, in March'], ['Priya', 'For sale: one swan. Bad tempered. Collect only.', '1 person says it isn’t true', 'She’s never been reported'], ['WinBig77', 'Make £900 a week from home, ask me how', '11 people say it’s a scam', 'Joined this morning'], ['Bill', 'The council couldn’t run a bath.', '1 person, and it’s the council', 'He’s never been reported']], said = ['Left it up', 'Took it down', 'Ola’s got it'], root = document.querySelector('.u-queue'), acts = [...root.querySelectorAll('.do button')], last = root.querySelector('.last'), done = [];
const show = () => { const p = posts[done.length], left = posts.length - done.length; root.querySelector('h3').textContent = left ? `${left} to look at` : 'That’s the lot'; root.querySelector('.card').innerHTML = p ? `<b>${p[0]}</b><blockquote>${p[1]}</blockquote><ul><li>${p[2]}</li><li>${p[3]}</li></ul>` : '<blockquote>Nothing left. Go and look at the river.</blockquote>'; root.querySelector('.do').hidden = !p; last.style.visibility = done.length ? '' : 'hidden'; if (done.length) last.firstChild.textContent = `${said[done.at(-1)]}: ${posts[done.length - 1][0]}`; }, act = i => { if (done.length < posts.length) { done.push(i); show(); } };
acts.forEach((b, i) => b.addEventListener('click', () => act(i))); last.querySelector('button').addEventListener('click', () => { done.pop(); show(); }); root.tabIndex = -1; root.addEventListener('keydown', event => { const i = '123'.indexOf(event.key); if (i >= 0) act(i); }); show();
</script>
```

## Poll composer
You write it looking exactly how they'll see it.
> Build the "ask everybody" box for a housing co-op.
- The answers are typed into the bars themselves.
- Two at least, five at most. After that it's a meeting.
- It says when it closes as a real day and time.
- Once it's up, you can't change the answers. You can take it down.
Avoid: a form on one side and a preview on the other, "Option 1", anonymous toggles nobody understands.
Done: the bins get moved.
Also: create poll, survey, question, options, voting
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-new-poll { --w: 29rem; } .u-new-poll input { box-sizing: border-box; width: 100%; font: inherit; color: inherit; background: none; border: 0; border-radius: 6px; } .u-new-poll input:focus-visible { outline: 3px solid #2f55e0; } .u-new-poll .q { padding: 2px 0; font-size: 1.75rem; line-height: 1.1; font-weight: 850; letter-spacing: -.045em; } .u-new-poll li { display: grid; grid-template-columns: 1fr 44px; align-items: center; margin-top: 8px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; } .u-new-poll li input { min-width: 0; height: 46px; padding: 0 14px; font-size: 1.125rem; font-weight: 700; } .u-new-poll li button { height: 44px; padding: 0; font: 700 1.25rem/1 var(--u-font); color: inherit; background: none; border: 0; border-radius: 8px; cursor: pointer; } .u-new-poll .long { display: flex; flex-wrap: wrap; gap: 6px; margin: 18px 0 8px; } .u-new-poll .long .u-btn { --pad: 12px; } .u-new-poll footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 14px; } .u-new-poll footer .u-btn { flex: none; white-space: nowrap; } .u-new-poll .add { margin-top: 8px; }
</style>
<form class="u-box u-new-poll"><input class="q" aria-label="Question" value="Where do the bins go?"><ul></ul><button type="button" class="u-btn add">Add another answer</button><div class="long" role="group" aria-label="How long"><button type="button" class="u-btn" data-d="1">A day</button><button type="button" class="u-btn" data-d="3">3 days</button><button type="button" class="u-btn" data-d="7">A week</button></div><footer><p role="status"></p><button class="u-btn main">Ask them</button></footer></form>
<script>
const root = document.querySelector('.u-new-poll'), list = root.querySelector('ul'), add = root.querySelector('.add'), long = root.querySelector('.long'); let answers = ['By the gate', 'Round the back', 'Next to Joss’s car'], days = 3, up = false;
const show = focus => { list.innerHTML = answers.map((a, i) => `<li><input aria-label="Answer ${i + 1}" ${up ? 'readonly' : ''}>${up || answers.length < 3 ? '' : `<button type="button" aria-label="Take out answer ${i + 1}">×</button>`}</li>`).join(''); [...list.querySelectorAll('input')].forEach((b, i) => { b.value = answers[i]; }); add.hidden = up || answers.length > 4; long.hidden = up; root.querySelector('.q').readOnly = up; for (const b of long.children) b.ariaPressed = +b.dataset.d === days; const end = new Date(Date.now() + days * 864e5), day = end.toLocaleDateString('en-GB', { weekday: 'long' }); root.querySelector('p').textContent = up ? `It’s up. Closes ${day} at 6` : `Closes ${day} at 6 in the evening`; root.querySelector('.main').textContent = up ? 'Take it down' : 'Ask them'; if (focus !== undefined) list.querySelectorAll('input')[focus]?.focus(); };
list.addEventListener('input', event => { answers[[...list.children].indexOf(event.target.closest('li'))] = event.target.value; }); list.addEventListener('click', event => { if (event.target.matches('button')) { const i = [...list.children].indexOf(event.target.closest('li')); answers.splice(i, 1); show(Math.max(0, i - 1)); } }); add.addEventListener('click', () => { answers.push(''); show(answers.length - 1); }); long.addEventListener('click', event => { if (event.target.dataset.d) { days = +event.target.dataset.d; show(); } }); root.addEventListener('submit', event => { event.preventDefault(); if (!up) answers = answers.filter(a => a.trim()); if (answers.length < 2) { while (answers.length < 2) answers.push(''); show(answers.findIndex(a => !a)); return; } up = !up; show(); }); show();
</script>
```

## Audience picker
Rings, from just you to everybody.
> Build the "who's this for?" step for a family photo app.
- Each ring's bigger than the last, because more people are in it.
- It says how many, and who's in there that you might've forgotten.
- "Anybody" says for ever, because it is.
- It starts on the last one you used, never on everybody.
Avoid: a padlock and a globe, "Public" picked for you, a menu with "Custom".
Done: nobody's boss sees the paddling pool.
Also: privacy, visibility, who can see this, sharing
Stage: 600
```html
<style>
/*kit*/
.u-rings svg { overflow: visible; } .u-rings g { cursor: pointer; } .u-rings g circle { fill: #fffaf0; stroke: #17191c; stroke-width: 4; transition: fill .2s; } .u-rings g.in circle { fill: #f2542d; } .u-rings g:focus-visible { outline: 3px solid transparent; } .u-rings g:focus-visible circle { stroke: #2f55e0; stroke-width: 9; } .u-rings text { font: 800 21px var(--u-font); text-anchor: middle; fill: #17191c; } .u-rings h3 { margin: 16px 0 4px; } .u-rings p { min-height: 2.8em; }
</style>
<section class="u-box u-rings"><svg viewBox="0 0 400 400" role="radiogroup" aria-label="Who’s this for?"></svg><h3 role="status"></h3><p></p></section>
<script>
/*face-js*/
const rings = [['Just me', 'Only you', 'It’s a diary now.'], ['Family', '9 people', 'One of them’s your mum, and she’ll ring.'], ['Our street', '61 people', 'Number 14 will have something to say.'], ['Anybody', 'Anybody, for ever', 'That’s your boss as well.']], root = document.querySelector('.u-rings'), svg = root.querySelector('svg'), size = [62, 108, 152, 197]; let at = 1;
svg.innerHTML = [3, 2, 1, 0].map(i => `<g role="radio" data-i="${i}" aria-label="${rings[i][0]}"><circle cx="200" cy="${397 - size[i]}" r="${size[i]}"/>${i ? `<text x="200" y="${397 - size[i] * 2 + 30}">${rings[i][0]}</text>` : ''}</g>`).join('') + `<image href="${face(4)}" x="154" y="289" width="92" height="92" clip-path="circle(46px at 46px 46px)" pointer-events="none"/>`;
const show = focus => { for (const g of svg.querySelectorAll('g')) { const i = +g.dataset.i; g.classList.toggle('in', i <= at); g.setAttribute('aria-checked', i === at); g.tabIndex = i === at ? 0 : -1; if (focus && i === at) g.focus(); } root.querySelector('h3').textContent = rings[at][1]; root.querySelector('p').textContent = rings[at][2]; };
svg.addEventListener('click', event => { const g = event.target.closest('g'); if (g) { at = +g.dataset.i; show(); } }); svg.addEventListener('keydown', event => { const by = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[event.key]; if (by) { event.preventDefault(); at = Math.max(0, Math.min(3, at + by)); show(true); } }); show();
</script>
```

## Lift share
Who's driving, and which seat's yours.
> Build the lift page for people who all go to the same choir.
- You see the car from above, with who's already in it.
- Press an empty seat and it's yours. Press again and it isn't.
- When, where from and what it costs are said in one go.
- It says who's got the dog.
Avoid: a map with a price on it, stars for the driver, a chat window.
Done: four people, one car, second verse.
Also: car pool, ride share, seats, passengers
Stage: 620
```html
<style>
/*kit*/
.u-lift-share svg { height: 330px; margin-top: 14px; } .u-lift-share g[role] { cursor: pointer; } .u-lift-share g[role]:focus-visible { outline: 3px solid transparent; } .u-lift-share g[role]:focus-visible rect { stroke: #2f55e0; stroke-width: 7; } .u-lift-share svg text { font: 800 15px var(--u-font); text-anchor: middle; fill: #17191c; } .u-lift-share p { margin-top: 4px; }
</style>
<section class="u-box u-lift-share"><h3>Ola’s going at ten past six</h3><p>From outside the shop. £2 for petrol.</p><svg viewBox="0 0 260 330" role="group" aria-label="The car"></svg><p role="status"></p></section>
<script>
/*face-js*/
const root = document.querySelector('.u-lift-share'), svg = root.querySelector('svg'), seats = [[148, 116, 2, 'Ola'], [66, 116, 0, 'Front seat'], [48, 204, 7, 'Priya'], [107, 204, 0, 'Middle seat'], [166, 204, 0, 'Seat behind Ola']]; let mine = 1;
const show = focus => { const free = seats.filter(s => !s[2]).length - (mine >= 0 ? 1 : 0); svg.innerHTML = `<g stroke="#17191c" stroke-width="5" stroke-linejoin="round"><path fill="#17191c" d="M12 66h16v44H12zM232 66h16v44h-16zM12 232h16v44H12zM232 232h16v44h-16z"/><path fill="#8ecbf5" d="M58 6h144q30 0 34 34v240q-4 40-34 44H58q-30-4-34-44V40Q28 6 58 6z"/><path fill="#fffaf0" d="M42 76q88-26 176 0l-8 34H50z"/><path fill="#fffaf0" d="M54 278h152l8 24q-84 16-168 0z"/><path stroke-width="4" d="M40 26l22-4M220 26l-22-4"/></g>${seats.map(([x, y, who, name], i) => { const w = i > 1 ? 50 : 56, me = i === mine, taken = who || me; return `<g ${who ? '' : `role="button" tabindex="0" data-i="${i}" aria-pressed="${me}" aria-label="${name}${me ? ', yours' : ''}"`}><rect x="${x}" y="${y}" width="${w}" height="62" rx="12" fill="${me ? '#f8b62b' : who ? '#cfd4da' : '#fff'}" stroke="#17191c" stroke-width="4" ${taken ? '' : 'stroke-dasharray="7 6"'}/>${taken ? `<image href="${face(who || 4)}" x="${x + w / 2 - 18}" y="${y + 13}" width="36" height="36" clip-path="circle(18px at 18px 18px)"/>` : `<path stroke="#17191c" stroke-width="4" stroke-linecap="round" d="M${x + w / 2 - 8} ${y + 31}h16M${x + w / 2} ${y + 23}v16"/>`}</g>`; }).join('')}`; root.lastElementChild.innerHTML = mine < 0 ? `${free} seats going. Press one.` : `<b>You’re in ${mine === 1 ? 'the front, so you’ve got the dog' : mine === 3 ? 'the middle. Knees in' : 'behind Ola'}.</b> ${free} left.`; if (focus !== undefined) svg.querySelector(`[data-i="${focus}"]`).focus(); };
const pick = i => { mine = mine === i ? -1 : i; show(i); }; svg.addEventListener('click', event => { const i = event.target.closest('g[role]')?.dataset.i; if (i) pick(+i); }); svg.addEventListener('keydown', event => { if (event.target.dataset.i && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); pick(+event.target.dataset.i); } }); show();
</script>
```

## Volunteer sign-up
Empty places you can put your face in.
> Build the helpers page for a village fête.
- Each job shows the people it needs as circles. Some are still empty.
- Press an empty one and you're in it.
- The number still needed is at the top, and it goes down.
- Jobs that are full say so, and stay on the list, so nobody asks.
Avoid: a spreadsheet, "slots available", a form for each job.
Done: somebody finally does the car park.
Also: helpers, rota, sign-up sheet, shifts, slots
Stage: half 560
```html
<style>
/*kit*/
.u-volunteers { --w: 30rem; } .u-volunteers h3 { font-size: 2rem; } .u-volunteers ul { margin-top: 14px; border-bottom: 1px solid #17191c; } .u-volunteers li { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; line-height: 1.25; border-top: 1px solid #17191c; } .u-volunteers li b { display: block; font-size: 1.1875rem; letter-spacing: -.025em; } .u-volunteers .who { flex: none; display: flex; gap: 5px; } .u-volunteers .who > * { display: block; width: 46px; height: 46px; padding: 0; background: #fffaf0; border: 2px solid #17191c; border-radius: 50%; } .u-volunteers .who button { cursor: pointer; } .u-volunteers .who .gap { border-style: dashed; } .u-volunteers .who svg { width: 20px; margin: auto; } .u-volunteers .who button img { display: block; width: 100%; border-radius: 50%; } .u-volunteers .who .me { border-color: #b0300c; border-width: 4px; } .u-volunteers .who button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; }
</style>
<section class="u-box u-volunteers"><h3 role="status"></h3><ul></ul></section>
<script>
/*face-js*/
const jobs = [{ name: 'Cake stall', when: '2 till 4', need: 3, who: [1, 7], me: false }, { name: 'Tombola', when: '1 till 5', need: 2, who: [5, 3], me: false }, { name: 'Putting up tents', when: '9 till it’s done', need: 4, who: [2], me: true }, { name: 'The car park', when: 'All day, sorry', need: 2, who: [], me: false }], root = document.querySelector('.u-volunteers'), list = root.querySelector('ul');
const show = focus => { let need = 0; list.innerHTML = jobs.map((j, i) => { const gaps = j.need - j.who.length - (j.me ? 1 : 0); need += gaps; return `<li><span><b>${j.name}</b>${gaps ? j.when : 'Full, thank you'}</span><span class="who">${j.who.map(n => `<img src="${face(n)}" alt="">`).join('')}${j.me ? `<button type="button" class="me" data-i="${i}" aria-label="You’re on ${j.name}. Come off it"><img src="${face(4)}" alt=""></button>` : ''}${Array.from({ length: gaps }, (_, k) => j.me || k ? '<span class="gap"></span>' : `<button type="button" class="gap" data-i="${i}" aria-label="Put me on ${j.name}"><svg viewBox="0 0 20 20" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linecap="round"><path d="M10 3v14M3 10h14"/></svg></button>`).join('')}</span></li>`; }).join(''); root.querySelector('h3').textContent = need ? `${need} more pair${need > 1 ? 's' : ''} of hands` : 'That’s everybody. See you there'; if (focus) list.querySelector(`[data-i="${focus}"]`)?.focus(); };
list.addEventListener('click', event => { const i = event.target.closest('button')?.dataset.i; if (i) { jobs[i].me = !jobs[i].me; show(i); } }); show();
</script>
```

## Fundraiser
A roof with holes in it. You buy a slate.
> Build the appeal page for a village hall that leaks.
- The thing you're paying for is drawn, with the gaps showing.
- £30 is one slate, and you see yours go on.
- It says how many holes are left, not just the money.
- When it's done, it stops asking.
Avoid: a thermometer, a countdown, a sad photograph.
Done: people buy the last slate twice.
Also: crowdfunding, donate, appeal, progress, charity
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-roof { --w: 29rem; } .u-roof svg { margin-bottom: 14px; overflow: visible; } .u-roof .new { animation: u-slate .45s cubic-bezier(.3, 1.4, .6, 1) both; animation-delay: var(--d); } @keyframes u-slate { from { opacity: 0; transform: translateY(-46px); } } .u-roof p { min-height: 1.4em; margin: 4px 0 14px; } .u-roof div { display: flex; flex-wrap: wrap; gap: 8px; }
@media (prefers-reduced-motion: reduce) { .u-roof .new { animation: none; } }
</style>
<section class="u-box u-roof"><svg viewBox="0 0 440 250" role="img"></svg><h3 role="status"></h3><p></p><div><button type="button" class="u-btn main" data-n="1">One slate, £30</button><button type="button" class="u-btn" data-n="3">Three, £90</button></div></section>
<script>
const root = document.querySelector('.u-roof'), svg = root.querySelector('svg'), all = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 13 - (r % 2 ? 0 : 1); c++) all.push([c * 31 + (r % 2 ? 16 : 31.5), 148 - r * 25]); const holes = [7, 19, 20, 33, 41, 46, 47, 58, 12, 28, 53]; let gone = new Set(holes), fresh = [];
const show = () => { const slate = ([x, y], i) => { const k = fresh.indexOf(i); return gone.has(i) ? '' : `<path class="${k < 0 ? '' : 'new'}" style="--d: ${Math.max(0, k) * .14}s" fill="${k < 0 ? ['#54595f', '#6b7178', '#7d838a'][i * 7 % 3] : '#f2542d'}" d="M${x} ${y}h29v26q-14 10-29 0z"/>`; }; svg.innerHTML = `<g stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="#fffaf0" stroke-width="4" d="M44 170h352v76H44z"/><path fill="#2f55e0" d="M196 246v-52q24-20 48 0v52z"/><path fill="#8ecbf5" d="M80 192h70v32H80zM290 192h70v32h-70z"/><path fill="#a5683e" stroke-width="4" d="M10 178V46h420v132z"/><path stroke="#7a4a29" stroke-width="7" d="${Array.from({ length: 9 }, (_, i) => `M${34 + i * 46} 48v128`).join('')}"/>${[...all.keys()].reverse().map(i => slate(all[i], i)).join('')}<path fill="#17191c" d="M8 38h424v14H8z"/></g><g stroke="#8ecbf5" stroke-width="4" stroke-linecap="round">${[...gone].map(i => `<path d="M${all[i][0] + 14} ${(i * 13) % 22 + 2}v11"/>`).join('')}</g>`; svg.setAttribute('aria-label', `A roof with ${gone.size} holes in it`); root.querySelector('h3').textContent = gone.size ? `${gone.size} hole${gone.size > 1 ? 's' : ''} to go` : 'It’s dry in there'; root.querySelector('p').textContent = gone.size ? `£${((all.length - gone.size) * 30).toLocaleString('en-GB')} so far, out of £${(all.length * 30).toLocaleString('en-GB')}.` : 'That’s the whole roof. Thank you. Please stop.'; root.querySelector('div').hidden = !gone.size; root.querySelector('[data-n="3"]').hidden = gone.size < 3; };
root.addEventListener('click', event => { const n = +event.target.dataset?.n; if (!n) return; fresh = [...gone].slice(0, n); fresh.forEach(i => gone.delete(i)); show(); }); show();
</script>
```

## Accepted answer
The one that worked goes to the top.
> Build the answers page for a mend-it-yourself site.
- Only the person who asked can say which one worked.
- It moves up, and it says who it worked for.
- The others are still there underneath. They might be right for you.
- Change your mind and it goes back.
Avoid: a score for everybody, "marked as solution", hiding the wrong ones.
Done: the kettle's on.
Also: best answer, solved, question and answer, forum, solution
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
.u-worked { --w: 31rem; } .u-worked h3 { font-size: 1.875rem; line-height: 1.05; } .u-worked ol { margin-top: 16px; } .u-worked li { padding: 13px 15px 14px; background: var(--u-ground); border: 1px solid #17191c; border-radius: 10px; } .u-worked li + li { margin-top: 8px; } .u-worked li p { margin: 2px 0 10px; font-size: 1.0625rem; } .u-worked li.yes { color: #17191c; background: #f8b62b; border-width: 3px; } .u-worked li.yes h4 { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-size: 1.25rem; font-weight: 850; letter-spacing: -.03em; } .u-worked li.yes h4 svg { width: 26px; } .u-worked .u-btn { --pad: 12px; }
</style>
<section class="u-box u-worked"><h3>The kettle trips the electric. Is it the kettle?</h3><ol></ol></section>
<script>
const all = [['Joss', 'Try it in a different room first. If it trips there as well, it’s the kettle.'], ['Ola', 'It’s the element. The seal’s gone and it’s letting water in. New kettle, sorry.'], ['Bill', 'Use a pan. I’ve used a pan since 1971.']].map(([who, text], id) => ({ who, text, id })), list = document.querySelector('.u-worked ol'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let yes = -1;
list.innerHTML = all.map(a => `<li data-id="${a.id}"><h4 hidden><svg viewBox="0 0 26 26" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14l6 7L22 5"/></svg>This worked for Marnie</h4><b>${a.who}</b><p>${a.text}</p><button type="button" class="u-btn"></button></li>`).join('');
const show = () => { const rows = [...list.children], was = new Map(rows.map(r => [r, r.offsetTop])); for (const r of [...rows].sort((a, b) => (+b.dataset.id === yes) - (+a.dataset.id === yes) || a.dataset.id - b.dataset.id)) { const on = +r.dataset.id === yes; r.classList.toggle('yes', on); r.querySelector('h4').hidden = !on; r.querySelector('button').textContent = on ? 'It didn’t, actually' : 'This worked'; list.append(r); } if (!still) for (const r of rows) { const by = was.get(r) - r.offsetTop; if (by) r.animate({ translate: [`0 ${by}px`, '0 0'] }, { duration: 350, easing: 'cubic-bezier(.3, 1.1, .5, 1)' }); } };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { const id = +b.closest('li').dataset.id; yes = yes === id ? -1 : id; show(); b.focus({ preventScroll: true }); } }); yes = 1; show();
</script>
```

## Kindness nudge
Reads it back to you before they do.
> Build the comment box for a village that has to see each other on Monday.
- It spots the word that'll land hardest, and says which one.
- It asks. It doesn't stop you.
- The button changes to "Send it anyway", so it's you that decided.
- Take the word out and it goes quiet.
Avoid: a red box, "violates our guidelines", rewriting it for them.
Done: half of them change it.
Also: think before you post, toxic comment, tone check, civility
Stage: half 440
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-kind { --w: 28rem; } .u-kind .u-field { width: 100%; } .u-kind textarea { height: 104px; padding-top: 10px; font-size: 1.125rem; resize: none; } .u-kind .nudge { display: grid; grid-template-columns: 64px 1fr; gap: 14px; align-items: center; min-height: 92px; margin: 12px 0; } .u-kind .nudge img { width: 64px; border-radius: 50%; border: 2px solid #17191c; } .u-kind .nudge p { position: relative; padding: 11px 14px; font-weight: 600; line-height: 1.3; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; text-wrap: balance; } .u-kind .nudge p::before { content: ""; position: absolute; left: -9px; top: 50%; width: 14px; height: 14px; margin-top: -7px; background: inherit; border: solid #17191c; border-width: 0 0 2px 2px; rotate: 45deg; }
</style>
<form class="u-box u-kind"><label class="u-field"><span class="u-label">Say something about Bill’s cake stall</span><textarea class="u-input">That was the most useless cake stall I’ve ever seen!!!</textarea></label><div class="nudge" role="status"><img alt=""><p></p></div><button class="u-btn main"></button></form>
<script>
/*face-js*/
const root = document.querySelector('.u-kind'), box = root.querySelector('textarea'), say = root.querySelector('.nudge p'), send = root.querySelector('.main'), hard = /\b(useless|stupid|idiots?|pathetic|rubbish|moron|disgusting|liar|hate|ugly|worst)\b/i; root.querySelector('img').src = face(3); let sent = false;
const show = () => { const t = box.value, word = t.match(hard)?.[0], loud = t.length > 12 && t === t.toUpperCase(), marks = /!{3,}/.test(t); const harsh = word || loud || marks; say.textContent = sent ? 'Sent. Bill will see it when he’s had his tea.' : word ? `“${word[0].toUpperCase()}${word.slice(1).toLowerCase()}” might land harder than you meant. Bill made those.` : loud ? 'All in capitals, it reads like shouting.' : marks ? 'One exclamation mark does the same job.' : t.trim() ? 'Bill will be glad you said something.' : 'This is Bill. He was up at five.'; send.textContent = harsh ? 'Send it anyway' : 'Send it'; send.classList.toggle('main', !harsh); send.disabled = !t.trim(); };
box.addEventListener('input', () => { sent = false; show(); }); root.addEventListener('submit', event => { event.preventDefault(); sent = true; box.value = ''; show(); }); show();
</script>
```

## Family tree
Press somebody and it tells you how you're related.
> Build the tree for a family that's just found a box of photographs.
- Press a face and the line between you lights up, step by step.
- It says it the long way and the short way: "your mum's sister's son, so your cousin".
- Everyone's a face and a first name. Dates can wait.
- On a phone it slides sideways, and it starts with you in the middle.
Avoid: a list with bullet points, a line for every marriage since 1740, tiny boxes.
Done: they finally know who Pete is.
Also: genealogy, ancestors, relatives, pedigree chart
Stage: wide 600
```html
<style>
/*kit*/
.u-kin { --w: 52rem; } .u-kin .slide { overflow-x: auto; } .u-kin .slide svg { width: 100%; min-width: 700px; } .u-kin svg text { font: 750 16px var(--u-font); text-anchor: middle; fill: var(--u-ink); paint-order: stroke; stroke: var(--u-tint, #fff); stroke-width: 7px; stroke-linejoin: round; } .u-kin g[role] { cursor: pointer; } .u-kin g[role] circle { fill: none; stroke: #17191c; stroke-width: 3; } .u-kin g.on circle { stroke: #b0300c; stroke-width: 6; } .u-kin g[role]:focus-visible { outline: 3px solid transparent; } .u-kin g[role]:focus-visible circle { stroke: #2f55e0; stroke-width: 6; } .u-kin h3 { min-height: 2.2em; font-size: 1.75rem; }
</style>
<section class="u-box u-kin"><h3 role="status"></h3><div class="slide" tabindex="0" role="group" aria-label="The family"><svg viewBox="0 0 760 452"></svg></div></section>
<script>
/*face-js*/
const folk = { Elsie: [130, 36, 9, 'Your mum’s mum, so your gran', 'You Carol Elsie'], Bert: [240, 36, 3, 'Your mum’s dad, so your grandad', 'You Carol Bert'], Mabel: [520, 36, 11, 'Your dad’s mum, so your other gran', 'You Ray Mabel'], Sid: [630, 36, 12, 'Your dad’s dad, so your other grandad', 'You Ray Sid'], Jean: [100, 156, 1, 'Your mum’s sister, so your aunt', 'You Carol Jean'], Carol: [270, 156, 5, 'Your mum', 'You Carol'], Ray: [490, 156, 6, 'Your dad', 'You Ray'], Pete: [660, 156, 7, 'Your dad’s brother, so your uncle', 'You Ray Pete'], Tom: [100, 276, 8, 'Your mum’s sister’s son, so your cousin', 'You Carol Jean Tom'], You: [325, 276, 4, 'You. It all goes from here', 'You'], Kim: [435, 276, 10, 'Your sister', 'You Kim'], Edie: [435, 390, 2, 'Your sister’s daughter, so your niece', 'You Kim Edie'] }, from = { Jean: 'Elsie Bert', Carol: 'Elsie Bert', Ray: 'Mabel Sid', Pete: 'Mabel Sid', You: 'Carol Ray', Kim: 'Carol Ray', Tom: 'Jean', Edie: 'Kim' };
const root = document.querySelector('.u-kin'), svg = root.querySelector('svg'), slide = root.querySelector('.slide'), ends = c => from[c].split(' '), up = (c, p) => { const [cx, cy] = folk[c], all = ends(c), ux = all.reduce((a, n) => a + folk[n][0], 0) / all.length, py = folk[all[0]][1]; return `M${cx} ${cy}V${(cy + py) / 2 + 8}H${ux}V${py}${p ? `H${folk[p][0]}` : ''}`; }, step = (a, b) => from[a]?.includes(b) ? up(a, b) : from[b]?.includes(a) ? up(b, a) : `M${folk[a][0]} ${folk[a][1]}V${(folk[a][1] + folk[ends(a)[0]][1]) / 2 + 8}H${folk[b][0]}V${folk[b][1]}`;
const show = (who, focus) => { const way = folk[who][4].split(' '); svg.innerHTML = `<g fill="none" stroke="#17191c" stroke-width="3"><path d="M130 36H240M520 36H630M270 156H490"/>${Object.keys(from).map(c => `<path d="${up(c)}"/>`).join('')}</g><g fill="none" stroke="#f2542d" stroke-width="9" stroke-linejoin="round">${way.slice(1).map((b, i) => `<path d="${step(way[i], b)}"/>`).join('')}</g>${Object.entries(folk).map(([n, [x, y, f]]) => `<g role="button" tabindex="0" data-n="${n}" class="${way.includes(n) ? 'on' : ''}" aria-pressed="${n === who}" aria-label="${n}" transform="translate(${x} ${y})"><image href="${face(f)}" x="-29" y="-29" width="58" height="58" clip-path="circle(29px at 29px 29px)"/><circle r="29"/><text y="51">${n}</text></g>`).join('')}`; root.querySelector('h3').textContent = who === 'You' ? folk.You[3] : `${who}. ${folk[who][3]}`; if (focus) svg.querySelector(`[data-n="${who}"]`).focus({ preventScroll: true }); };
svg.addEventListener('click', event => { const n = event.target.closest('g[role]')?.dataset.n; if (n) show(n, true); }); svg.addEventListener('keydown', event => { const { n } = event.target.dataset; if (n && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); show(n, true); } }); show('Tom'); slide.scrollLeft = Math.max(0, 300 - slide.clientWidth / 2);
</script>
```

## Live location
They can see you coming, until you get there.
> Build the "I'm on my way" map for people meeting at somebody's house.
- It says who can see you, and for how long.
- It stops by itself when you arrive.
- One button gives it longer, and one stops it now.
- The bit you've done is solid, and the bit left is dots.
Avoid: sharing for ever, a dot with no face, tracking after you've stopped.
Done: the kettle goes on at the right moment.
Also: share location, on my way, tracking, ETA, live map
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*map*/
.u-coming2 { --w: 30rem; } .u-coming2 h3 { margin: 14px 0 2px; font-size: 1.875rem; } .u-coming2 footer { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
</style>
<section class="u-box u-coming2"><svg class="u-map" viewBox="0 0 400 300" role="img" aria-label="You, on the way to Ola’s"></svg><h3 role="status"></h3><p></p><footer><button type="button" class="u-btn">15 more minutes</button><button type="button" class="u-btn main"></button></footer></section>
<script>
/*face-js*/
/*town-js*/
const root = document.querySelector('.u-coming2'), svg = root.querySelector('svg'), [more, stop] = root.querySelectorAll('button'), way = 'M64 268H168V96H232L270 130H300V178'; let far = .3, left = 25, on = true, last, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
svg.innerHTML = `${town}<path fill="none" stroke="#17191c" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11" d="${way}"/><path class="done" fill="none" stroke="#f2542d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="${way}"/><g transform="translate(300 178)"><path fill="#17191c" d="M0 4 -13-14h26z"/><circle cy="-34" r="27" fill="#17191c"/><image href="${face(2)}" x="-23" y="-57" width="46" height="46" clip-path="circle(23px at 23px 23px)"/></g><g class="me"><circle r="27" fill="#f2542d" stroke="#17191c" stroke-width="3"/><image href="${face(4)}" x="-22" y="-22" width="44" height="44" clip-path="circle(22px at 22px 22px)"/></g>`;
const path = svg.querySelector('.done'), me = svg.querySelector('.me'), long = path.getTotalLength(); let said = ''; const words = () => { const mins = Math.ceil((1 - far) * 14), text = !on ? 'Nobody can see you' : far >= 1 ? 'You’re there' : `${mins} minute${mins === 1 ? '' : 's'} away`; if (text !== said) root.querySelector('h3').textContent = said = text; root.querySelector('p').textContent = !on ? 'It stopped the moment you pressed it.' : far >= 1 ? 'So it’s stopped showing.' : `Ola can see you for ${left} more minutes, or until you arrive.`; stop.textContent = on && far < 1 ? 'Stop showing me' : 'Show me again'; more.disabled = !on || far >= 1; };
const place = () => { const p = path.getPointAtLength(long * Math.min(1, far)); me.setAttribute('transform', `translate(${p.x} ${p.y})`); path.setAttribute('stroke-dasharray', `${long * far} ${long}`); me.style.display = path.style.display = on && far < 1 ? '' : 'none'; words(); }, tick = now => { if (on && far < 1 && !still) far = Math.min(1, far + (now - (last ?? now)) / 60000); last = now; place(); requestAnimationFrame(tick); };
more.addEventListener('click', () => { left += 15; words(); }); stop.addEventListener('click', () => { if (on && far < 1) on = false; else { on = true; if (far >= 1) far = 0; } place(); }); place(); requestAnimationFrame(tick);
</script>
```

## Status setter
What you're up to, and when you'll be back.
> Build the "leave me be" switch for a small office.
- Pick what you're doing, and everybody sees the same few words.
- It works out when you're back and says that, not "for 1 hour".
- It clears itself.
- The little picture sits on your face, so people see it before they knock.
Avoid: a row of emoji, "Away", a status from last Thursday.
Done: nobody rings during lunch.
Also: presence, availability, do not disturb, away message
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-upto .now { display: flex; align-items: center; gap: 18px; min-height: 104px; } .u-upto .now div { position: relative; flex: none; width: 92px; } .u-upto .now img { display: block; width: 92px; border: 3px solid #17191c; border-radius: 50%; } .u-upto .now svg { position: absolute; right: -10px; bottom: -6px; width: 48px; } .u-upto .pick { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 18px 0 14px; } .u-upto .pick button { display: grid; justify-items: start; align-content: space-between; height: 92px; padding: 10px 12px; font: 700 1rem/1.1 var(--u-font); text-align: left; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-upto .pick svg { width: 38px; } .u-upto .pick [aria-pressed="true"] { background: #f8b62b; } .u-upto .pick button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-upto .long { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-upto .long .u-btn { --pad: 4px; }
</style>
<section class="u-box u-upto"><div class="now"><div><img alt=""><svg viewBox="0 0 44 44" aria-hidden="true"></svg></div><h3 role="status"></h3></div><div class="pick" role="group" aria-label="What are you doing?"></div><div class="long" role="group" aria-label="For how long?"><button type="button" class="u-btn" data-m="30">½ hour</button><button type="button" class="u-btn" data-m="60">1 hour</button><button type="button" class="u-btn" data-m="120">2 hours</button></div></section>
<script>
/*face-js*/
const doing = { 'Having lunch': '<path fill="#fff" d="M8 16h22v12q0 8-11 8T8 28z"/><path d="M30 19q7 0 6 6t-7 5M14 11V7M22 11V7"/>', 'Heads down': '<path d="M10 26v-4q0-13 12-13t12 13v4"/><path fill="#f2542d" d="M7 24h7v12H7zM30 24h7v12h-7z"/>', 'Walking the dog': '<path fill="#a5683e" d="M9 20h18l3-8 7 3-3 9v10h-5v-7H16v7h-5v-9l-4-9"/><path d="M33 17h.1"/>', 'At the dentist': '<path fill="#fff" d="M12 9q5-3 10 0 5-3 10 0 5 6 0 14l-3 13q-3 2-4-3l-3-7-3 7q-1 5-4 3l-3-13Q7 15 12 9z"/>' }, root = document.querySelector('.u-upto'), pick = root.querySelector('.pick'), long = root.querySelector('.long'), badge = root.querySelector('.now svg'), draw = d => `<g fill="none" stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${d}</g>`; let what = 'Walking the dog', mins = 60, until; root.querySelector('img').src = face(4);
pick.innerHTML = Object.entries(doing).map(([name, d]) => `<button type="button" data-n="${name}"><svg viewBox="0 0 44 44" aria-hidden="true">${draw(d)}</svg>${name}</button>`).join('');
const show = () => { for (const b of pick.children) b.ariaPressed = b.dataset.n === what; for (const b of long.children) { b.ariaPressed = Boolean(what) && +b.dataset.m === mins; b.disabled = !what; } badge.innerHTML = what ? `<circle cx="22" cy="22" r="20.5" fill="#f8b62b" stroke="#17191c" stroke-width="3"/><g transform="translate(6 6) scale(.73)">${draw(doing[what])}</g>` : ''; root.querySelector('h3').textContent = what ? `${what}, back at ${until.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' })}` : 'Come and knock'; }, set = () => { until = new Date(Date.now() + mins * 6e4); show(); };
pick.addEventListener('click', event => { const n = event.target.closest('button')?.dataset.n; if (n) { what = what === n ? '' : n; set(); } }); long.addEventListener('click', event => { if (event.target.dataset.m) { mins = +event.target.dataset.m; set(); } }); setInterval(() => { if (what && Date.now() > until) { what = ''; show(); } }, 1000); set();
</script>
```

## Gift draw
Names in a hat, without the hat.
> Build the "who's buying for whom?" draw for a family that can't be trusted.
- Put in the names, and say which two mustn't get each other.
- It draws them all at once and nobody gets themselves. If it can't be done, it says what to change.
- Every name goes out wrapped. Press yours to look, and it wraps itself up again.
- A parcel somebody's looked in says so, whoever did it.
Avoid: a spinning wheel, a list the organiser can see, an email to everybody.
Done: it's still a secret on the twenty-fourth.
Also: Secret Santa, name draw, Kris Kringle, gift exchange, random pairs
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-hat { --w: 32rem; } .u-hat .names { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } .u-hat .names li { display: flex; align-items: center; padding-left: 14px; font-weight: 700; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 5px 16px 16px 5px; } .u-hat .names button { width: 40px; height: 40px; padding: 0; font: 700 1.375rem/1 var(--u-font); color: inherit; background: none; border: 0; cursor: pointer; } .u-hat .names button:focus-visible { outline: 3px solid #2f55e0; } .u-hat form { display: flex; gap: 6px; } .u-hat .apart { margin: 18px 0; padding: 14px 0; border: solid #17191c; border-width: 1px 0; } .u-hat .apart > div { display: grid; grid-template-columns: 1fr auto 1fr auto; align-items: center; gap: 8px; margin-top: 8px; } .u-hat .apart li { display: flex; align-items: center; justify-content: space-between; } .u-hat .gifts { display: grid; grid-template-columns: repeat(auto-fill, minmax(128px, 1fr)); gap: 12px; margin: 16px 0; } .u-hat .gifts button { position: relative; padding: 0 0 8px; font: 750 1.125rem/1.2 var(--u-font); color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 10px; overflow: hidden; cursor: pointer; } .u-hat .gifts button:focus-visible { outline: 4px solid #2f55e0; outline-offset: 2px; } .u-hat .gifts .wrap { position: relative; display: block; margin-bottom: 6px; border-bottom: 2px solid #17191c; } .u-hat .gifts small { display: block; min-height: 1.3em; font-size: 1rem; font-weight: 500; } .u-hat .gifts .got { position: absolute; inset: 0; display: grid; place-content: center; font-size: 1.5rem; font-weight: 850; letter-spacing: -.04em; background: #fff3c4; } .u-hat .gifts .got span { font-size: 1rem; font-weight: 500; letter-spacing: 0; } @media (max-width: 30rem) { .u-hat .apart > div { grid-template-columns: 1fr auto 1fr; } .u-hat .apart .u-btn { grid-column: 1 / -1; } }
</style>
<section class="u-box u-hat"></section>
<script>
const root = document.querySelector('.u-hat'), wraps = [['#f2542d', '#fff'], ['#16794a', '#f8b62b'], ['#2f55e0', '#cde9fc'], ['#f78fb3', '#7b1832'], ['#f8b62b', '#b0300c'], ['#7b1832', '#f78fb3']]; let names = ['Ola', 'Joel', 'Marta', 'Sam', 'Ife'], apart = [['Joel', 'Marta']], gives, looked = new Set(), open, timer, note = '';
const safe = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), mixed = list => { const all = [...list]; for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; } return all; };
const draw = () => { const out = {}, order = mixed(names), next = i => i === order.length || mixed(names).some(to => { const who = order[i]; if (to === who || Object.values(out).includes(to) || apart.some(p => p.includes(who) && p.includes(to))) return false; out[who] = to; if (next(i + 1)) return true; delete out[who]; return false; }); return next(0) ? out : null; };
const show = focus => { root.innerHTML = gives ? `<h3 role="status">Done. Now pass it round</h3><p>Press your own name, and nobody else’s.</p><div class="gifts">${names.map((n, i) => { const [k, b] = wraps[i % 6]; return `<button type="button" data-open="${i}"><span class="wrap"><svg viewBox="0 0 128 88" aria-hidden="true"><path fill="${k}" d="M0 0h128v88H0z"/><path fill="${b}" d="M56 0h16v88H56zM0 38h128v14H0z"/><path fill="${b}" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" d="M64 45Q34 14 28 32q-3 14 36 13zM64 45q30-31 36-13 3 14-36 13z"/></svg>${open === n ? `<span class="got"><span>You’ve got</span>${safe(gives[n])}</span>` : ''}</span>${safe(n)}<small>${looked.has(n) && open !== n ? 'Looked at' : ''}</small></button>`; }).join('')}</div><button type="button" class="u-btn" data-do="again">Start again</button>` : `<h3 role="status">${note || 'Who’s in?'}</h3><ul class="names">${names.map((n, i) => `<li>${safe(n)}<button type="button" data-out="${i}" aria-label="Take ${safe(n)} out">×</button></li>`).join('')}</ul><form><input class="u-input" aria-label="Another name" placeholder="Another name" maxlength="14" autocomplete="off"><button class="u-btn">Add</button></form><div class="apart"><b>Don’t let them get each other</b><ul>${apart.map(([a, b], i) => `<li>${safe(a)} and ${safe(b)}<button type="button" class="u-btn" data-let="${i}">Let them</button></li>`).join('')}</ul><div>${[0, 1].map(j => `<select class="u-input" aria-label="${j ? 'and' : 'Keep apart'}">${names.map((n, i) => `<option ${i === (j ? 3 : 0) ? 'selected' : ''}>${safe(n)}</option>`).join('')}</select>`).join('and')}<button type="button" class="u-btn" data-do="apart">Keep apart</button></div></div><button type="button" class="u-btn main" data-do="draw" ${names.length < 3 ? 'disabled' : ''}>Draw the names</button>`; if (focus) root.querySelector(focus)?.focus({ preventScroll: true }); };
root.addEventListener('submit', event => { event.preventDefault(); const n = root.querySelector('form input').value.trim(); note = !n ? '' : names.some(x => x.toLowerCase() === n.toLowerCase()) ? `There’s already a ${n}` : ''; if (n && !note) names.push(n); show('form input'); });
root.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const { out, let: free, open: i, do: what } = b.dataset; note = ''; if (out) { const [gone] = names.splice(out, 1); apart = apart.filter(p => !p.includes(gone)); show('form input'); } else if (free) { apart.splice(free, 1); show('select'); } else if (what === 'apart') { const [a, z] = [...root.querySelectorAll('select')].map(s => s.value); if (a === z) note = 'Nobody gets themselves anyway'; else if (!apart.some(p => p.includes(a) && p.includes(z))) apart.push([a, z]); show('[data-do="apart"]'); } else if (what === 'draw') { looked.clear(); open = null; gives = draw(); if (!gives) note = 'That can’t be done. Let two of them have each other'; show(gives ? '[data-open]' : '[data-do="draw"]'); } else if (what === 'again') { clearTimeout(timer); gives = null; show('[data-do="draw"]'); } else if (i) { clearTimeout(timer); const n = names[i]; open = open === n ? null : n; looked.add(n); show(`[data-open="${i}"]`); if (open) timer = setTimeout(() => { open = null; show(root.contains(document.activeElement) ? `[data-open="${i}"]` : ''); }, 3500); } }); show();
</script>
```
