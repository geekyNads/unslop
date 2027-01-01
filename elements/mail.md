---
title: Mail and calls
order: 32
group: People
intro: Letters, messages and ringing people up.
ink: cobalt
cover: sticker-picker 560
---

## Inbox row
Shows what they want, not what they called it.
> Build the inbox for a one-person plumbing firm.
- The line that needs an answer is pulled out and put first. The subject goes underneath.
- New ones are heavy with a mark next to them. Read ones go quiet.
- One tick puts it away, and "Put it back" undoes it.
- The time's how you'd say it: "9 minutes ago", then "Tuesday".
Avoid: a star, a flag and a folder on every row, two letters in a coloured circle, "(no subject)".
Done: nobody's left with a leak.
Also: email list, message row, unread, archive
Stage: half 540
```html
<style>
/*kit*/
/*btn*/
.u-inbox { --w: 32rem; } .u-inbox ul { border-bottom: 1px solid #17191c; } .u-inbox li { position: relative; display: grid; grid-template-columns: 1fr 48px; gap: 10px; align-items: center; padding: 12px 0; border-top: 1px solid #17191c; transition: opacity .2s, translate .2s; } .u-inbox li.out { opacity: 0; translate: 40px 0; } .u-inbox .open { display: grid; padding: 0; font: 1rem/1.35 var(--u-font); text-align: left; color: inherit; background: none; border: 0; border-radius: 6px; cursor: pointer; } .u-inbox .open:focus-visible { outline: 3px solid #17191c; outline-offset: 4px; } .u-inbox .open b { font-size: 1.25rem; line-height: 1.15; font-weight: 550; letter-spacing: -.02em; } .u-inbox .new b { font-weight: 850; letter-spacing: -.035em; } .u-inbox .new b::before { content: ""; display: inline-block; width: 11px; height: 11px; margin-right: 8px; background: #f2542d; border: 2px solid #17191c; border-radius: 50%; } .u-inbox .put { width: 48px; height: 48px; padding: 0; background: #fff; border: 2px solid #17191c; border-radius: 50%; cursor: pointer; } .u-inbox .put:is(:hover, :focus-visible) { background: #c8dc4b; } .u-inbox .put svg { width: 24px; margin: auto; } .u-inbox footer { display: flex; align-items: center; justify-content: space-between; min-height: 44px; margin-top: 12px; }
</style>
<section class="u-box u-inbox"><ul></ul><footer><span role="status"></span><button type="button" class="u-btn" hidden>Put it back</button></footer></section>
<script>
const mail = [['Ruth Achebe, 9 minutes ago', 'There’s water coming through the light', 'Hello again', true], ['Bill, this morning', 'Can you do Tuesday?', 'RE: FW: tap', true], ['Mill Road School, yesterday', 'They’ve paid you. £180', 'Remittance advice 00417', false], ['Pipe World, Monday', 'Nothing. They’re selling pipes', 'PIPES! PIPES! PIPES!', false]].map(([who, want, subject, fresh], id) => ({ who, want, subject, fresh, id, in: true })), root = document.querySelector('.u-inbox'), list = root.querySelector('ul'), back = root.querySelector('footer button'); let last;
const show = () => { list.innerHTML = mail.filter(m => m.in).map(m => `<li class="${m.fresh ? 'new' : ''}" data-id="${m.id}"><button type="button" class="open"><b>${m.want}</b><span>${m.who}</span><span>“${m.subject}”</span></button><button type="button" class="put" aria-label="Put away: ${m.want}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#17191c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l6 6L20 6"/></svg></button></li>`).join('') || '<li><b>Nothing. Go home.</b></li>'; const n = mail.filter(m => m.in && m.fresh).length; root.querySelector('span[role]').textContent = last ? 'Put away' : n ? `${n} you haven’t read` : 'All read'; back.hidden = !last; };
list.addEventListener('click', event => { const b = event.target.closest('button'), row = event.target.closest('li'); if (!b) return; const m = mail[row.dataset.id]; if (b.className === 'open') { m.fresh = !m.fresh; last = null; show(); list.querySelector(`[data-id="${m.id}"] .open`).focus({ preventScroll: true }); return; } row.classList.add('out'); setTimeout(() => { m.in = false; last = m; show(); back.focus({ preventScroll: true }); }, 180); }); back.addEventListener('click', () => { const m = last; m.in = true; last = null; show(); list.querySelector(`[data-id="${m.id}"] .put`).focus({ preventScroll: true }); }); show();
</script>
```

## Email composer
Notices you said "attached" and didn't.
> Build the write-an-email box for a parish clerk.
- If you say it's attached and it isn't, it tells you before it goes, not after.
- It waits a few seconds after you press send, and you can grab it back.
- "About" is a normal question: what's it about?
- There's no row of formatting buttons. It's a letter.
Avoid: a toolbar with fonts, "Compose", a window that floats in the corner.
Done: no more emails that say "sorry, this time with the minutes".
Also: compose, new email, send, attachment, undo send
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-box.sheet.u-letter { --w: 31rem; padding: 6px 20px 18px; } .u-letter label { display: grid; grid-template-columns: 4.5rem 1fr; align-items: center; border-bottom: 1px solid #17191c; font-weight: 600; } .u-letter input { min-width: 0; height: 50px; padding: 0; font: 700 1.0625rem/1 var(--u-font); color: inherit; background: none; border: 0; } .u-letter textarea { display: block; width: 100%; height: 204px; margin: 14px 0 0; padding: 0; font: 1.0625rem/1.5 var(--u-font); color: inherit; background: none; border: 0; resize: none; } .u-letter :is(input, textarea):focus-visible { outline: 3px solid #8ecbf5; outline-offset: 3px; border-radius: 4px; } .u-letter .clip { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 60px; margin: 10px 0 14px; padding: 8px 12px; font-weight: 650; line-height: 1.25; text-wrap: balance; border-radius: 10px; } .u-letter .clip.miss { color: #17191c; background: #f8b62b; } .u-letter .clip .u-btn { flex: none; --pad: 12px; } .u-letter footer { display: flex; align-items: center; gap: 14px; }
</style>
<form class="u-box sheet u-letter"><label>To<input value="The whole council" autocomplete="off"></label><label>About<input value="Thursday’s meeting" autocomplete="off"></label><textarea aria-label="Your letter">Dear all,

The minutes are attached. Joss, you did say it about the swan, and it’s in there.

Ruth</textarea><div class="clip" role="status"><span></span><button type="button" class="u-btn"></button></div><footer><button class="u-btn main"></button><span role="status"></span></footer></form>
<script>
const root = document.querySelector('.u-letter'), body = root.querySelector('textarea'), clip = root.querySelector('.clip'), add = clip.querySelector('button'), send = root.querySelector('.main'), say = root.querySelector('footer span'); let file = false, going = 0, timer;
const show = () => { const said = /attach|enclosed/i.test(body.value), miss = said && !file; clip.classList.toggle('miss', miss); clip.firstChild.textContent = file ? 'Minutes, 3 pages' : miss ? 'It says “attached”, but it isn’t' : 'Nothing attached'; add.textContent = file ? 'Take it off' : 'Attach it'; add.disabled = going > 0; send.textContent = going > 0 ? `Grab it back, ${going}` : 'Send it'; send.classList.toggle('main', !miss || going > 0); body.readOnly = going > 0; };
body.addEventListener('input', () => { say.textContent = ''; show(); }); add.addEventListener('click', () => { file = !file; say.textContent = ''; show(); }); root.addEventListener('submit', event => { event.preventDefault(); if (going) { clearInterval(timer); going = 0; say.textContent = 'Got it. It never went.'; show(); return; } going = 6; say.textContent = ''; show(); timer = setInterval(() => { going--; if (!going) { clearInterval(timer); say.textContent = file ? 'Gone, minutes and all.' : 'Gone.'; } show(); }, 1000); }); show();
</script>
```

## Recipients field
Counts the people, and spots the typo.
> Build the "To" box for a choir's newsletter.
- It says how many people it'll reach, and a group counts as everyone in it.
- A slip like "gmial.com" is caught, with the fix one press away.
- Paste ten addresses at once and it splits them up.
- Backspace in an empty box takes off the last one.
Avoid: red text for every half-typed address, "Invalid email", hiding people behind "+3".
Done: it goes to Marnie, not to nobody.
Also: to field, email addresses, tokens, typo check
Stage: half 440
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-to { --w: 31rem; } .u-to .box { display: flex; flex-wrap: wrap; gap: 6px; min-height: 104px; align-content: start; margin: 12px 0; padding: 10px; background: var(--u-ground); border: 1px solid #17191c; border-radius: 10px; cursor: text; } .u-to .box:focus-within { outline: 3px solid #17191c; outline-offset: 2px; } .u-to .box input { flex: 1; min-width: 9rem; height: 38px; padding: 0 6px; font: 1rem/1 var(--u-font); color: inherit; background: none; border: 0; } .u-to .box input:focus-visible { outline: 3px solid transparent; } .u-to .chip { color: #17191c; display: flex; align-items: center; max-width: 100%; font-weight: 650; overflow-wrap: anywhere; background: #dfe7ff; border: 1px solid #17191c; border-radius: 7px; } .u-to .chip.odd { background: #f8b62b; } .u-to .chip button { width: 34px; height: 36px; padding: 0; font: 700 1.125rem/1 var(--u-font); color: inherit; background: none; border: 0; border-radius: 6px; cursor: pointer; } .u-to .chip span { padding-left: 10px; } .u-to .fix .u-btn { flex: none; } .u-to .fix { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; font-weight: 600; line-height: 1.25; }
</style>
<section class="u-box u-to"><h3 role="status"></h3><div class="box"><input type="text" inputmode="email" aria-label="Add somebody" placeholder="Add somebody" autocomplete="off" autocapitalize="off" spellcheck="false"></div><div class="fix" role="status"><span></span><button type="button" class="u-btn main">Fix it</button></div></section>
<script>
const root = document.querySelector('.u-to'), box = root.querySelector('.box'), input = root.querySelector('input'), fix = root.querySelector('.fix'), groups = { 'The altos': 14, 'The whole choir': 46 }, hosts = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.co.uk', 'icloud.com']; let to = ['The altos', 'ola@brandt.example', 'marnie@gmial.com'];
const far = (a, b) => { const row = [...b].map((_, i) => i + 1); let last = 0; for (let i = 1; i <= a.length; i++) { let before = i - 1; last = i; for (let j = 0; j < b.length; j++) { const next = Math.min(row[j] + 1, last + 1, before + (a[i - 1] !== b[j])); before = row[j]; row[j] = last = next; } } return last; }, meant = a => { const [name, host] = a.split('@'); if (!host || hosts.includes(host)) return; const near = hosts.find(h => far(host, h) <= 2); return near && `${name}@${near}`; };
const show = () => { box.querySelectorAll('.chip').forEach(c => c.remove()); to.forEach((a, i) => { const chip = document.createElement('div'), name = document.createElement('span'), off = document.createElement('button'); chip.className = `chip${meant(a) ? ' odd' : ''}`; name.textContent = groups[a] ? `${a}, ${groups[a]}` : a; off.type = 'button'; off.textContent = '×'; off.ariaLabel = `Take off ${a}`; off.addEventListener('click', () => { to.splice(i, 1); show(); input.focus(); }); chip.append(name, off); input.before(chip); }); const n = to.reduce((s, a) => s + (groups[a] ?? 1), 0), odd = to.find(meant); root.querySelector('h3').textContent = n ? `This goes to ${n} ${n === 1 ? 'person' : 'people'}` : 'Who’s it going to?'; fix.style.visibility = odd ? '' : 'hidden'; if (odd) fix.firstChild.textContent = `Did you mean ${meant(odd)}?`; };
const take = text => { for (const a of text.split(/[\s,;]+/)) { const g = Object.keys(groups).find(k => k.toLowerCase().includes(a.toLowerCase()) && a.length > 3), name = a.includes('@') ? a.toLowerCase() : g; if (name && !to.includes(name)) to.push(name); } input.value = ''; show(); }; input.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ',') && input.value.trim()) { event.preventDefault(); take(input.value); } if (event.key === 'Backspace' && !input.value && to.length) { to.pop(); show(); } }); input.addEventListener('paste', event => { event.preventDefault(); take(event.clipboardData.getData('text')); }); input.addEventListener('blur', () => { if (input.value.includes('@')) take(input.value); }); box.addEventListener('click', event => { if (event.target === box) input.focus(); }); fix.querySelector('button').addEventListener('click', () => { const i = to.findIndex(meant); to[i] = meant(to[i]); show(); input.focus(); }); show();
</script>
```

## Send later
Your time and theirs, so it doesn't ping at 3 in the morning.
> Build the "not now" menu for somebody who writes emails at midnight to Taipei.
- Each choice says what time it'll be for you, and for them.
- If they'd be asleep, there's a moon.
- The first one is the next time you'd both be up.
- Once it's set, it says when, and you can still send it now.
Avoid: a calendar first, "Schedule send", UTC.
Done: Mei reads it with her breakfast.
Also: schedule email, delayed send, time zone
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-later ul { display: grid; gap: 8px; margin: 14px 0; } .u-later li button { display: grid; grid-template-columns: 1fr 40px; align-items: center; gap: 2px 10px; width: 100%; padding: 11px 14px; font: 1rem/1.3 var(--u-font); text-align: left; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-later li button b { font-size: 1.25rem; letter-spacing: -.03em; } .u-later li button span { grid-column: 1; } .u-later li button svg { grid-column: 2; grid-row: 1 / 3; width: 40px; } .u-later li [aria-pressed="true"] { background: #f8b62b; } .u-later li button:focus-visible { outline: 3px solid #17191c; outline-offset: 2px; } .u-later p { min-height: 2.8em; }
</style>
<section class="u-box u-later"><h3>When should Mei get it?</h3><ul></ul><p role="status"></p></section>
<script>
const root = document.querySelector('.u-later'), list = root.querySelector('ul'), here = 'Europe/London', there = 'Asia/Taipei', hour = (d, zone) => +d.toLocaleTimeString('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: zone }).slice(0, 2), at = (days, h) => { const d = new Date(); d.setUTCDate(d.getUTCDate() + days); d.setUTCHours(h, 0, 0, 0); return new Date(d - ((hour(d, here) - h + 36) % 24 - 12) * 36e5); }, monday = (8 - new Date().getDay()) % 7 || 7, all = [['Tomorrow', at(1, 9)], ['Tomorrow evening', at(1, 19)], ['Monday', at(monday, 8)]], clock = (d, zone) => d.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', timeZone: zone }); let pick = 0;
const sky = asleep => asleep ? '<circle cx="20" cy="20" r="18" fill="#17191c"/><path fill="#f8b62b" d="M24 9a11.5 11.5 0 1 0 7 15A9.5 9.5 0 0 1 24 9z"/>' : '<circle cx="20" cy="20" r="18" fill="#8ecbf5" stroke="#17191c" stroke-width="2"/><path stroke="#17191c" stroke-width="2.5" stroke-linecap="round" d="M20 7v2M20 31v2M7 20h2M31 20h2M11 11l1 1M28 28l1 1M29 11l-1 1M12 28l-1 1"/><circle cx="20" cy="20" r="7" fill="#f8b62b" stroke="#17191c" stroke-width="2.5"/>';
const show = () => { list.innerHTML = all.map(([name, d], i) => { const h = hour(d, there), asleep = h < 7 || h > 22; return `<li><button type="button" data-i="${i}" aria-pressed="${i === pick}"><b>${name}, ${clock(d, here)}</b><span>${clock(d, there)} for Mei${asleep ? ', asleep' : ''}</span><svg viewBox="0 0 40 40" aria-hidden="true">${sky(asleep)}</svg></button></li>`; }).join(''); const [, d] = all[pick]; root.querySelector('p').textContent = `It’ll go on ${d.toLocaleDateString('en-GB', { weekday: 'long', timeZone: here })} at ${clock(d, here)}. Until then you can still change it.`; };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { pick = +b.dataset.i; show(); list.querySelector(`[data-i="${pick}"]`).focus({ preventScroll: true }); } }); show();
</script>
```

## Email thread
The last one's open. The rest are folded up behind it.
> Build the conversation view for a landlord and four tenants.
- The newest is open and everything older is one line: who, and what they said.
- A long middle is one row, "6 more", until you want it.
- Press a line and it opens. Press it again and it folds.
- It says whose turn it is.
Avoid: the same signature nine times, boxes in boxes, a "Reply all" that's bigger than "Reply".
Done: someone finds out what was agreed about the boiler.
Also: conversation, email chain, replies, message history
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
.u-chain { --w: 32rem; } .u-chain h3 { font-size: 1.75rem; } .u-chain > p { margin: 4px 0 14px; } .u-chain li { background: var(--u-ground); border: 1px solid #17191c; border-bottom-width: 0; } .u-chain li:first-child { border-radius: 10px 10px 0 0; } .u-chain li:last-child { border-bottom-width: 1px; border-radius: 0 0 10px 10px; } .u-chain .line { display: grid; grid-template-columns: 32px 1fr auto; gap: 10px; align-items: center; width: 100%; min-height: 50px; padding: 6px 14px; font: 1rem/1.2 var(--u-font); text-align: left; color: inherit; background: none; border: 0; cursor: pointer; } .u-chain .line:focus-visible { outline: 3px solid #2745bd; outline-offset: -4px; border-radius: 10px; } .u-chain .line img { width: 32px; border-radius: 50%; } .u-chain .line span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .u-chain .full { padding: 0 14px 14px 56px; } .u-chain .more { font-weight: 700; color: #17191c; background: #f8b62b; } .u-chain .more .line { grid-template-columns: 1fr; } .u-chain .u-btn { margin-top: 14px; } @media (max-width: 26rem) { .u-chain .full { padding-left: 14px; } }
</style>
<section class="u-box u-chain"><h3>The boiler, again</h3><p>9 emails. It’s your turn.</p><ol></ol><button type="button" class="u-btn main">Answer Priya</button></section>
<script>
/*face-js*/
const mail = [['Joss', 3, 'It’s making the noise', '1 Dec', 'It’s making the noise again. Like a kettle with a grudge.'], ['Marnie', 4, 'Which noise', '1 Dec', 'Which noise? The bang or the whistle?'], ['Joss', 3, 'Both', '2 Dec', 'Both. In that order.'], ['Priya', 7, 'I’ve turned it off and on', '2 Dec', 'I’ve turned it off and on. It’s off.'], ['Tom', 6, 'I’m having a bath at work', '3 Dec', 'I’m having a bath at work.'], ['Marnie', 4, 'A man’s coming', '4 Dec', 'A man’s coming on Thursday, between 8 and Friday.'], ['Joss', 3, 'He’s been', '5 Dec', 'He’s been. He laughed.'], ['Marnie', 4, 'New one ordered', '6 Dec', 'I’ve ordered a new one. £1,140, and it’s on me.'], ['Priya', 7, 'Tuesday’s fine', 'Today', 'Tuesday’s fine, I’m in all day. Does he need the cupboard emptied? There’s a lot of jam in it.']], root = document.querySelector('.u-chain'), list = root.querySelector('ol'), open = new Set([8]); let folded = true;
const show = focus => { list.innerHTML = mail.map(([who, n, line, when, text], i) => folded && i > 0 && i < 7 ? i === 1 ? '<li class="more"><button type="button" class="line" data-more>6 more in the middle</button></li>' : '' : `<li><button type="button" class="line" data-i="${i}" aria-expanded="${open.has(i)}"><img src="${face(n)}" alt=""><span><b>${who}</b> ${open.has(i) ? '' : line}</span>${when}</button>${open.has(i) ? `<p class="full">${text}</p>` : ''}</li>`).join(''); list.querySelector(focus)?.focus({ preventScroll: true }); };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if ('more' in b.dataset) { folded = false; show('[data-i="1"]'); return; } const i = +b.dataset.i; if (!open.delete(i)) open.add(i); show(`[data-i="${i}"]`); }); show();
</script>
```

## Suspicious message
Points at the bits that give it away.
> Build the scam warning for a mail app your grandad uses.
- It says who it isn't from, straight away.
- The giveaways are marked on the email itself, with a number each.
- Press a number and it tells you why, in one sentence.
- The way out is easy, and "I know them" is still there.
Avoid: a yellow strip nobody reads, "This message may be dangerous", opening the link to check it.
Done: grandad spots the next one himself.
Also: phishing, scam, spam warning, email security
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
.u-scam { --w: 30rem; } .u-scam h3 { font-size: 1.875rem; } .u-scam .mail { position: relative; margin: 14px 0; padding: 16px 18px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; } .u-scam .mail p { margin-top: 8px; } .u-scam mark { white-space: nowrap; padding: 1px 4px; color: inherit; background: #ffd9cc; border-radius: 4px; } .u-scam mark.on { background: #f2542d; } .u-scam mark button { display: inline-grid; place-items: center; width: 28px; height: 28px; margin-left: 6px; padding: 0; font: 800 1rem/1 var(--u-font); color: #fff; background: #17191c; border: 0; border-radius: 50%; cursor: pointer; vertical-align: middle; } .u-scam mark button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-scam .why { min-height: 2.8em; font-weight: 600; } .u-scam footer { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
</style>
<section class="u-box u-scam"><h3>This isn’t from the post office</h3><div class="mail"><b>Royal Post Delivery</b><br><mark>help@parcel-4u.example<button type="button" data-i="0" aria-label="Reason 1">1</button></mark><p>Dear Customer, your parcel is held. <mark>You have 2 hours<button type="button" data-i="1" aria-label="Reason 2">2</button></mark> to pay £1.99 or it will be destroyed.</p><p><mark><u>royalpost.example/pay</u><button type="button" data-i="2" aria-label="Reason 3">3</button></mark></p></div><p class="why" role="status"></p><footer><button type="button" class="u-btn main">Bin it</button><button type="button" class="u-btn">I know them</button></footer></section>
<script>
const why = ['The name says post office. The address belongs to somebody else.', 'They want you to hurry, so you don’t stop and think. Real parcels wait.', 'It says one address, but it’d really take you to pay-fast-77.example.'], root = document.querySelector('.u-scam'), marks = root.querySelectorAll('mark'), [bin, know] = root.querySelectorAll('footer button');
const show = i => { marks.forEach((m, k) => { m.classList.toggle('on', k === i); m.querySelector('button').ariaPressed = k === i; }); root.querySelector('.why').textContent = why[i]; }; root.querySelector('.mail').addEventListener('click', event => { if (event.target.dataset.i) show(+event.target.dataset.i); }); bin.addEventListener('click', () => { root.querySelector('h3').textContent = 'Gone. You did nothing wrong'; root.querySelector('.mail').hidden = bin.hidden = know.hidden = true; root.querySelector('.why').textContent = 'We’ve told the real post office about it. If you’d already paid, ring your bank now, on the number on your card.'; }); know.addEventListener('click', () => { root.querySelector('.why').textContent = 'All right, but ring them first. Use a number you already had, not one in the email.'; }); show(0);
</script>
```

## Out of office
You see the letter they'll get while you write it.
> Build the holiday reply for a small accountant's.
- Pick the dates, and the sentence writes itself in plain English.
- It says who to ask instead, and what for.
- Each person gets it once, not every time.
- It turns itself off on the day you're back.
Avoid: "I will have limited access to email", a subject line to fill in, your boss's mobile.
Done: nobody rings you on the beach.
Also: vacation responder, auto-reply, away message
Stage: half 600
```html
<style>
/*kit*/
/*field*/
/*switch*/
.u-away { --w: 30rem; } .u-away .top { display: flex; align-items: center; justify-content: space-between; } .u-away .set { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 14px 0; } .u-away .set .wide { grid-column: 1 / -1; } .u-away .set .u-field { width: 100%; } .u-away blockquote { position: relative; margin: 0; padding: 18px 20px 20px; font-size: 1.1875rem; line-height: 1.4; font-weight: 550; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 4px 16px 16px; text-wrap: pretty; transition: opacity .2s; } .u-away > p { margin-top: 12px; } .u-away.off blockquote { opacity: .35; } .u-away blockquote b { font-weight: 800; }
@media (max-width: 26rem) { .u-away .set { grid-template-columns: 1fr; } }
</style>
<section class="u-box u-away"><div class="top"><h3 role="status"></h3><input type="checkbox" role="switch" class="u-switch" aria-label="Answer for me" checked></div><div class="set"><label class="u-field"><span class="u-label">First day off</span><input type="date" class="u-input"></label><label class="u-field"><span class="u-label">Back on</span><input type="date" class="u-input"></label><label class="u-field wide"><span class="u-label">Who can they ask?</span><input class="u-input" value="Ola, on 0113 496 0182"></label></div><blockquote></blockquote><p></p></section>
<script>
const root = document.querySelector('.u-away'), on = root.querySelector('.u-switch'), [from, back, who] = root.querySelectorAll('.set input'), iso = days => { const d = new Date(Date.now() + days * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }; from.value = iso(2); back.value = iso(11);
const day = v => new Date(`${v}T12:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }), show = () => { const good = from.value && back.value > from.value, letter = root.querySelector('blockquote'); root.classList.toggle('off', !on.checked); root.querySelector('h3').textContent = !on.checked ? 'You’re not away' : good ? 'We’ll answer for you' : 'You’re back before you’ve gone'; letter.textContent = ''; const bold = t => { const b = document.createElement('b'); b.textContent = t; return b; }; if (good) letter.append('Hello. I’m on holiday from ', bold(day(from.value)), ', and I’ll be back on ', bold(day(back.value)), '. ', ...(who.value.trim() ? ['If it can’t wait, ask ', bold(who.value.trim()), '. '] : []), 'Otherwise I’ll read this when I’m back, and I’ll be browner.'); root.lastElementChild.textContent = good && on.checked ? `Everybody gets it once. It stops by itself on ${day(back.value)}.` : 'Nobody’s getting this at the moment.'; }; root.addEventListener('input', show); show();
</script>
```

## Mail rules
One sentence, and it tells you what it would've caught.
> Build the rules page for somebody who gets forty newsletters.
- It's a sentence with three gaps: who, what it says, and where it goes.
- It shows last week's emails that would've been moved, so you can see if it's wrong.
- If it'd catch nothing, it says so.
- Turning it on doesn't touch the old ones unless you ask.
Avoid: "if", "and", "or" drop-downs in rows, a regex box, "Save filter".
Done: the vet's reminder stops going in with the offers.
Also: filter, automation, sort email, folders, labels
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-rule { --w: 31rem; } .u-rule .say { font-size: 1.625rem; line-height: 1.55; font-weight: 800; letter-spacing: -.035em; } .u-rule .say :is(select, input) { box-sizing: border-box; max-width: 100%; height: 40px; padding: 0 8px; font: inherit; line-height: 1; letter-spacing: inherit; color: var(--u-accent); background: var(--u-ground); border: 0; border-bottom: 3px solid; border-radius: 6px 6px 0 0; field-sizing: content; } .u-rule .say input { width: 7rem; } .u-rule .say span { white-space: nowrap; } .u-rule h4 { margin: 18px 0 8px; font-size: 1.0625rem; font-weight: 750; } .u-rule li { padding: 9px 0; border-top: 1px solid var(--u-line); } .u-rule ul { min-height: 128px; } .u-rule label { display: flex; align-items: center; gap: 10px; margin: 12px 0; }
</style>
<form class="u-box u-rule"><p class="say">When it’s from <select aria-label="Who"><option>anybody</option><option>Pipe World</option><option selected>Mill Road Vets</option></select> and it says <span><input aria-label="Words" value="offer" autocomplete="off">,</span> put it in <select aria-label="Where"><option>Dull</option><option>Bin</option><option>Read on Sunday</option></select>.</p><h4 role="status"></h4><ul></ul><label><input type="checkbox" class="u-tick">Move the ones I’ve already got as well</label><button class="u-btn main">Start doing that</button></form>
<script>
const mail = [['Mill Road Vets', 'An offer on flea drops'], ['Mill Road Vets', 'Biscuit’s jab is due on Friday'], ['Pipe World', 'Our best pipe offer yet'], ['Pipe World', 'Last chance! Offer ends soon'], ['Mill Road Vets', 'Special offer: two cats, one price'], ['Bill', 'An offer you can’t refuse (it’s courgettes)']], root = document.querySelector('.u-rule'), [who, where] = root.querySelectorAll('select'), words = root.querySelector('.say input'), send = root.querySelector('.main');
const show = () => { const word = words.value.trim().toLowerCase(), hits = mail.filter(([w, t]) => (who.selectedIndex === 0 || w === who.value) && t.toLowerCase().includes(word)); root.querySelector('h4').textContent = hits.length ? `Last week that’d be ${hits.length === 1 ? 'one email' : `${hits.length} emails`}` : 'Last week that’d be nothing at all'; root.querySelector('ul').replaceChildren(...hits.slice(0, 3).map(([w, t]) => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = `${w}. `; li.append(b, t); return li; })); send.textContent = 'Start doing that'; send.disabled = !hits.length; }; root.addEventListener('input', event => { if (!event.target.matches('.u-tick')) show(); }); root.addEventListener('submit', event => { event.preventDefault(); send.textContent = root.querySelector('.u-tick').checked ? `Doing it, and the old ones have gone to ${where.value}` : 'Doing it, from now on'; send.disabled = true; }); show();
</script>
```

## Voice message
You can read it on the bus.
> Build a voice message in a family's group chat.
- The words are written out underneath, so you needn't play it.
- The one being said is marked, and you can press any word to start from there.
- There's one button for faster. Everybody's auntie goes on a bit.
- The shape of it is the real words, so a pause looks like a pause.
Avoid: a bar with no length, playing out loud by itself, a tiny play triangle.
Done: they buy the eggs.
Also: voice note, audio message, voice to text, speed
Stage: 460
```html
<style>
/*kit*/
.u-voice-message .bubble { padding: 16px; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 4px 18px 18px; } .u-voice-message .top { display: grid; grid-template-columns: 60px 1fr 52px; align-items: center; gap: 12px; margin-bottom: 14px; } .u-voice-message button { height: 60px; padding: 0; font: 800 1.0625rem/1 var(--u-font); border: 2px solid #17191c; cursor: pointer; } .u-voice-message .play { color: #17191c; background: #f8b62b; border-radius: 50%; } .u-voice-message .play svg { width: 26px; margin: auto; } .u-voice-message .fast { height: 44px; color: inherit; background: #fff; border-radius: 9px; } .u-voice-message button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-voice-message .wave { height: 52px; } .u-voice-message .words { font-size: 1.125rem; line-height: 1.55; } .u-voice-message .words span { padding: 2px 0; border-radius: 4px; cursor: pointer; } .u-voice-message .words .on { background: #f8b62b; } .u-voice-message .by { display: flex; justify-content: space-between; margin-bottom: 8px; font-weight: 650; }
</style>
<section class="u-box u-voice-message"><p class="by"><span>Auntie Jean</span><span class="left"></span></p><div class="bubble"><div class="top"><button type="button" class="play"><svg viewBox="0 0 26 26" aria-hidden="true" fill="#17191c"></svg></button><svg class="wave" preserveAspectRatio="none" aria-hidden="true"></svg><button type="button" class="fast"></button></div><p class="words"></p></div></section>
<script>
/*note-js*/
const text = 'Hiya, it’s only me. I’m in the shop and they’ve got no eggs. Do you want me to try the farm? Ring me. Or don’t, I’ll just go.'.split(' '), root = document.querySelector('.u-voice-message'), play = root.querySelector('.play'), fast = root.querySelector('.fast'), words = root.querySelector('.words'), wave = root.querySelector('.wave'), hum = text.map((w, i) => 150 + (w.charCodeAt(0) * 7 + i * 13) % 80), long = text.map(w => 130 + w.length * 34 + (/[.?]$/.test(w) ? 420 : 0)); let at = 7, speed = 1, timer;
words.innerHTML = text.map((w, i) => `<span data-i="${i}">${w}</span>`).join(' '); let x = 0; const bars = text.flatMap((w, i) => { const out = Array.from({ length: Math.ceil(w.length / 3) }, (_, k) => { const h = 12 + (w.charCodeAt(k) * 11 + k * 17) % 36; return `<rect data-i="${i}" x="${x + k * 9}" y="${26 - h / 2}" width="5.5" height="${h}" rx="2.5"/>`; }); x += out.length * 9 + (/[.?]$/.test(w) ? 12 : 2); return out; }); wave.setAttribute('viewBox', `0 0 ${x} 52`); wave.innerHTML = bars.join('');
const show = () => { wave.querySelectorAll('rect').forEach(r => r.setAttribute('fill', +r.dataset.i <= at ? '#f2542d' : '#17191c')); [...words.children].forEach((s, i) => s.classList.toggle('on', i === at)); play.ariaLabel = timer ? 'Stop' : 'Play'; play.firstChild.innerHTML = timer ? '<path d="M4 3h7v20H4zM15 3h7v20h-7z"/>' : '<path d="M5 2l19 11L5 24z"/>'; fast.textContent = `${speed}×`; fast.ariaLabel = `Speed, ${speed} times`; root.querySelector('.left').textContent = `${Math.ceil(long.slice(at).reduce((a, b) => a + b) / speed / 1000)} seconds left`; }, say = () => { show(); note(hum[at], { length: .06 + text[at].length * .014 / speed, loud: .1, kind: 'triangle' }); timer = setTimeout(() => { if (at < text.length - 1) { at++; say(); } else { timer = 0; at = 0; show(); } }, long[at] / speed); show(); }, stop = () => { clearTimeout(timer); timer = 0; show(); };
play.addEventListener('click', () => timer ? stop() : say()); fast.addEventListener('click', () => { speed = { 1: 1.5, 1.5: 2, 2: 1 }[speed]; show(); }); words.addEventListener('click', event => { if (event.target.dataset.i) { clearTimeout(timer); at = +event.target.dataset.i; say(); } }); show();
</script>
```

## Sticker picker
Our own daft drawings, one press each.
> Build the stickers for a group chat between four allotments.
- They're drawn for these people. There's a potato.
- One press and it's stuck in the chat, a bit crooked.
- Each one's got words, for anybody who can't see it.
- The last ones you used come first.
Avoid: 400 of them with a search box, emoji, moving ones that never stop.
Done: whole conversations with no words in.
Also: emoji sticker, chat art
Stage: 600
```html
<style>
/*kit*/
.u-stick .chat { position: relative; height: 262px; overflow: hidden; background: #fffaf0; border: 2px solid #17191c; border-radius: 14px 14px 0 0; } .u-stick .chat p { position: absolute; left: 14px; top: 14px; max-width: 78%; padding: 8px 14px 10px; font-weight: 600; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 4px 14px 14px; } .u-stick .chat svg { position: absolute; right: var(--x); bottom: var(--y); width: 148px; rotate: var(--r); animation: u-slap .28s cubic-bezier(.3, 1.6, .6, 1); } @keyframes u-slap { from { scale: 1.7; opacity: 0; } } .u-stick .tray { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 8px; background: #17191c; border-radius: 0 0 14px 14px; } .u-stick .tray button { padding: 5px; background: none; border: 0; border-radius: 9px; cursor: pointer; } .u-stick .tray button:hover { background: #ffffff2e; } .u-stick .tray button:focus-visible { outline: 3px solid #f8b62b; }
@media (prefers-reduced-motion: reduce) { .u-stick .chat svg { animation: none; } }
</style>
<section class="u-box u-stick"><div class="chat" role="log" aria-label="Chat"><p>Has anybody got a spare spade?</p></div><div class="tray" role="group" aria-label="Stickers"></div></section>
<script>
const all = { 'Kettle’s on': '<path fill="#f2542d" d="M26 44h46v30q0 14-23 14T26 74z"/><path fill="none" d="M72 52q17-2 15 12T72 74M40 32q-7-8 0-15M57 32q-7-8 0-15"/>', 'A potato': '<path fill="#c98f4e" d="M22 56q-4-32 28-36 34 0 32 34-2 32-32 32T22 56z"/><path d="M40 48h.1M60 48h.1" stroke-width="8"/><path fill="none" d="M42 64q8 7 17-1"/><path d="M30 38l4 3M70 72l4-3"/>', 'Ta very much': '<path fill="#f8b62b" d="M50 8l12 14 18-5 0 19 16 10-14 13 5 18-19 1-9 16-14-12-17 7-3-18-17-8 11-15-7-17 19-3z"/><path fill="none" d="M32 40h18M41 40v24M56 64l9-25 9 25M59 56h12" stroke-width="6"/>', 'On my way': '<path fill="#2f55e0" d="M10 30q0-8 8-8h64q8 0 8 8v40H10z"/><path fill="#dcefff" d="M18 32h18v16H18zM42 32h18v16H42zM66 32h16v16H66z"/><circle cx="29" cy="72" r="10" fill="#fff"/><circle cx="71" cy="72" r="10" fill="#fff"/>', 'Rain again': '<path fill="#c8dc4b" d="M12 50q4-34 38-34t38 34q-9-8-19 0-9-8-19 0-10-8-19 0-10-8-19 0z"/><path fill="none" d="M50 50v28q0 11-10 10-7-1-7-8M50 16v-6"/>', 'Well done': '<path fill="#f78fb3" d="M50 48c0-14 20-14 20-2 0 16-20 26-20 26S30 62 30 46c0-12 20-12 20 2z"/><path fill="none" d="M50 90a40 40 0 1 1 .1 0z"/>', 'Quack': '<path fill="#f8b62b" d="M20 58q12-6 24 2-10-34 12-40 22 0 18 22l14 5-15 5q6 34-24 36-28-2-29-30z"/><path d="M62 34h.1" stroke-width="8"/><path fill="none" d="M40 68q8 10 18 2"/>', 'No': '<path fill="#fff" d="M14 20h72v38H14z"/><path d="M50 58v32" stroke-width="7"/><path fill="none" d="M30 48V31l14 17V31" stroke-width="6"/><circle cx="64" cy="39.5" r="8.5" fill="none" stroke-width="6"/>' }, root = document.querySelector('.u-stick'), chat = root.querySelector('.chat'), tray = root.querySelector('.tray'); let recent = Object.keys(all), n = 0;
const draw = d => `<g stroke="#fff" stroke-width="17" stroke-linejoin="round" stroke-linecap="round">${d.replaceAll(/ stroke-width="\d+"/g, '')}</g><g stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${d}</g>`, trays = () => { tray.innerHTML = recent.map(k => `<button type="button" aria-label="${k}"><svg viewBox="-6 -4 112 108" aria-hidden="true">${draw(all[k])}</svg></button>`).join(''); };
const put = k => { n++; const old = chat.querySelectorAll('svg'); if (old.length > 2) old[0].remove(); chat.insertAdjacentHTML('beforeend', `<svg viewBox="-6 -4 112 108" role="img" aria-label="${k}" style="--x: ${[14, 128, 70][n % 3]}px; --y: ${[8, 20, 34][n % 3]}px; --r: ${[-7, 9, -3][n % 3]}deg">${draw(all[k])}</svg>`); }; tray.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const k = b.ariaLabel; put(k); recent = [k, ...recent.filter(r => r !== k)]; trays(); tray.firstChild.focus({ preventScroll: true }); }); put('A potato'); trays();
</script>
```

## Disappearing messages
Each one's got a fuse, and you can see it.
> Build the chat for planning somebody's surprise party.
- A line under each message burns down, so you know how long it's got.
- You choose how long, and it's written in words.
- When one goes, it leaves a gap that says so.
- It's honest: they could still take a picture of it.
Avoid: a ghost, promising it's secret, a countdown in numbers on every message.
Done: Bill never finds out about the band.
Also: vanish mode, self-destruct, ephemeral, timer
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-disappearing ul { display: grid; align-content: end; gap: 10px; height: 292px; overflow: hidden; } .u-disappearing li { position: relative; justify-self: end; max-width: 86%; padding: 9px 15px 15px; font-weight: 600; line-height: 1.3; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 14px 14px 3px 14px; overflow: hidden; } .u-disappearing li.them { justify-self: start; border-radius: 14px 14px 14px 3px; } .u-disappearing li i { position: absolute; left: 0; bottom: 0; width: 100%; height: 6px; background: #f2542d; transform-origin: left; transform: scaleX(var(--left)); } .u-disappearing li.gone { padding: 4px 0; font-weight: 500; color: inherit; background: none; border: 0; opacity: .75; } .u-disappearing .pick { display: flex; gap: 6px; margin: 14px 0 10px; } .u-disappearing .pick .u-btn { flex: 1; --pad: 4px; }
</style>
<section class="u-box u-disappearing"><ul role="log" aria-label="Messages"></ul><div class="pick" role="group" aria-label="Gone after"><button type="button" class="u-btn" data-s="10">10 seconds</button><button type="button" class="u-btn" data-s="60">A minute</button></div><p></p></section>
<script>
const all = [['The band’s booked. Don’t tell Bill', true], ['He asked me why I’ve got a trombone', false], ['Say it’s your nephew’s', true], ['I haven’t got a nephew', false], ['You have now', true]], root = document.querySelector('.u-disappearing'), list = root.querySelector('ul'); let long = 10, next = 3, shown = [[0, 3], [1, 6], [2, 9]].map(([i, left]) => ({ i, end: performance.now() + left * 1000, long: 10 }));
const show = () => { list.innerHTML = shown.map(m => m.gone ? '<li class="gone">One’s gone</li>' : `<li class="${all[m.i][1] ? '' : 'them'}">${all[m.i][0]}<i></i></li>`).join(''); for (const b of root.querySelectorAll('.pick button')) b.ariaPressed = +b.dataset.s === long; root.lastElementChild.textContent = `Gone ${long === 10 ? 'ten seconds' : 'a minute'} after it’s read. They could still take a picture of it.`; };
const tick = now => { let changed = false; shown.forEach((m, k) => { if (m.gone) return; const left = (m.end - now) / m.long / 1000; if (left <= 0) { m.gone = true; m.at = now; changed = true; } else list.children[k]?.style.setProperty('--left', left); }); if (shown.some(m => m.gone && now - m.at > 2600)) { shown = shown.filter(m => !m.gone || now - m.at <= 2600); changed = true; } if (shown.filter(m => !m.gone).length < 3) { shown.push({ i: next++ % all.length, end: now + long * 1000, long }); changed = true; } if (changed) show(); requestAnimationFrame(tick); };
root.querySelector('.pick').addEventListener('click', event => { const s = +event.target.dataset.s; if (s) { long = s; const now = performance.now(); shown.forEach((m, k) => { m.long = s; m.end = now + s * 1000 * (k + 1) / shown.length; }); show(); } }); show(); requestAnimationFrame(tick);
</script>
```

## Dial pad
Type the number, or spell the name.
> Build the keypad for a phone app people use with gloves on.
- The letters work. Press 6, 5, 2 and it finds Ola.
- The number spaces itself out the way it's written on the van.
- Every key makes its proper sound.
- Hold the nought for a plus.
Avoid: round keys floating on nothing, a call button you can catch with your cheek, a contacts tab.
Done: they ring the plumber from the ladder.
Also: keypad, phone, dialler, call, T9
Stage: 640
```html
<style>
/*kit*/
.u-dial-pad { --w: 18.5rem; } .u-dial-pad output { display: block; height: 44px; font-size: 2rem; line-height: 44px; font-weight: 850; letter-spacing: -.04em; white-space: nowrap; overflow: hidden; } .u-dial-pad p { min-height: 1.4em; margin-bottom: 14px; } .u-dial-pad .keys { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .u-dial-pad button { height: 72px; padding: 0; font: 850 1.75rem/1 var(--u-font); color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; cursor: pointer; touch-action: manipulation; user-select: none; -webkit-user-select: none; } .u-dial-pad button span { display: block; margin-top: 3px; font-size: .9375rem; font-weight: 650; } .u-dial-pad button:active { background: #f8b62b; } .u-dial-pad button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 2px; } .u-dial-pad .call { grid-column: span 2; color: #fff; background: #16794a; font-size: 1.25rem; } .u-dial-pad .call:active { background: #0e5533; }
</style>
<section class="u-box u-dial-pad"><output></output><p role="status"></p><div class="keys"></div></section>
<script>
/*note-js*/
const keys = ['1', '2abc', '3def', '4ghi', '5jkl', '6mno', '7pqrs', '8tuv', '9wxyz', '*', '0+', '#'], people = { 'Ola Brandt': '07700900182', 'Marnie Low': '07700900417', 'Bill the milk': '01134960063', 'Priya Nair': '07700900655' }, root = document.querySelector('.u-dial-pad'), pad = root.querySelector('.keys'); let typed = '652', timer, held = false;
pad.innerHTML = keys.map(k => `<button type="button" data-k="${k[0]}" aria-label="${k[0] === '*' ? 'Star' : k[0] === '#' ? 'Hash' : k[0]}">${k[0]}<span>${k.slice(1) || '&nbsp;'}</span></button>`).join('') + '<button type="button" class="call">Ring them</button><button type="button" class="rub" aria-label="Rub out">×</button>';
const digits = name => [...name.toLowerCase()].map(c => keys.find(k => k.slice(1).includes(c) && c !== '+')?.[0] ?? ' ').join(''), found = () => typed.length > 1 && Object.entries(people).find(([name, n]) => n.startsWith(typed) || digits(name).split(' ').some(w => w.startsWith(typed))), shape = t => t.startsWith('07') ? t.replace(/^(.{5})(.{1,3})(.*)$/, '$1 $2 $3') : t.startsWith('01') ? t.replace(/^(.{4})(.{1,3})(.*)$/, '$1 $2 $3') : t;
const show = text => { const who = found(); root.querySelector('output').textContent = shape(typed.slice(0, 13)) || ' '; root.querySelector('p').textContent = text ?? (who ? `${who[0]}, ${shape(who[1])}` : typed ? 'Nobody you know' : 'Type a number, or spell a name'); root.querySelector('.call').disabled = !typed; }, press = k => { typed += k; const i = Math.max(0, keys.findIndex(x => x[0] === k || (k === '+' && x[0] === '0'))); note([697, 770, 852, 941][i / 3 | 0], { length: .12, loud: .05 }); note([1209, 1336, 1477][i % 3], { length: .12, loud: .05 }); show(); };
pad.addEventListener('pointerdown', event => { if (event.target.closest('[data-k="0"]')) { held = false; timer = setTimeout(() => { held = true; press('+'); }, 500); } }); pad.addEventListener('pointerup', () => clearTimeout(timer)); pad.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.dataset.k) { if (!held) press(b.dataset.k); held = false; } else if (b.className === 'rub') { typed = typed.slice(0, -1); show(); } else { const who = found(); if (who) typed = who[1]; show(`Ringing ${who ? who[0] : 'them'}`); } }); root.addEventListener('keydown', event => { if (/^[\d*#+]$/.test(event.key)) press(event.key); if (event.key === 'Backspace') { typed = typed.slice(0, -1); show(); } }); show();
</script>
```

## Incoming call
Who it is, and what it's about.
> Build the ringing screen for a small letting agent.
- They can say why they're calling, and you see it before you pick up.
- Yes and no are far apart, with words on.
- The third answer is a message: "Give me ten minutes".
- Once you've picked up, it's a clock and one big button.
Avoid: a swipe that hurts your thumb, a pulsing green ring, "Unknown".
Done: they answer the one about the leak.
Also: phone call, ringing, answer, decline, caller ID
Stage: 620
```html
<style>
/*kit*/
.u-incoming-call { --w: 19rem; } .u-incoming-call .card { display: flex; flex-direction: column; align-items: center; height: 520px; padding: 34px 18px 18px; text-align: center; color: #fff; background: #17191c; border-radius: 30px; } .u-incoming-call img { width: 132px; border: 4px solid #fff; border-radius: 50%; } .u-incoming-call .live img { animation: u-shake 1.6s infinite; } @keyframes u-shake { 0%, 40%, 100% { rotate: 0deg; } 5%, 15%, 25%, 35% { rotate: -6deg; } 10%, 20%, 30% { rotate: 6deg; } } .u-incoming-call h3 { margin-top: 16px; font-size: 2rem; } .u-incoming-call p { margin-top: 8px; font-size: 1.125rem; line-height: 1.3; text-wrap: balance; } .u-incoming-call .do { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; margin-top: auto; } .u-incoming-call button { height: 70px; padding: 0 8px; font: 800 1.25rem/1.1 var(--u-font); letter-spacing: -.03em; color: #fff; background: #b0300c; border: 0; border-radius: 16px; cursor: pointer; } .u-incoming-call button:focus-visible { outline: 3px solid #f8b62b; outline-offset: 2px; } .u-incoming-call .yes { background: #16794a; } .u-incoming-call .text { grid-column: 1 / -1; height: 52px; font-size: 1.0625rem; color: #17191c; background: #f8b62b; } .u-incoming-call .all { grid-column: 1 / -1; }
@media (prefers-reduced-motion: reduce) { .u-incoming-call .live img { animation: none; } }
</style>
<section class="u-box u-incoming-call"><div class="card live"><img alt=""><h3>Ola Brandt</h3><p role="status"></p><div class="do"></div></div></section>
<script>
/*face-js*/
/*clock-js*/
const root = document.querySelector('.u-incoming-call'), card = root.querySelector('.card'), say = root.querySelector('p'), box = root.querySelector('.do'); let timer; root.querySelector('img').src = face(2);
const show = (state, focus) => { clearInterval(timer); clearTimeout(timer); card.classList.toggle('live', state === 'ring'); if (state === 'ring') { say.textContent = '“It’s the boiler. It’s making the noise.”'; box.innerHTML = '<button type="button" class="text">Text: give me ten minutes</button><button type="button" class="no">Not now</button><button type="button" class="yes">Pick up</button>'; } if (state === 'on') { let s = 0; const tick = () => { say.textContent = `Talking, ${clock(s++)}`; }; tick(); timer = setInterval(tick, 1000); box.innerHTML = '<button type="button" class="all no">Hang up</button>'; } if (state === 'text' || state === 'no') { say.textContent = state === 'text' ? 'She’s got your message. She’ll put a bucket under it.' : 'She’ll try again, knowing Ola.'; box.innerHTML = ''; timer = setTimeout(() => show('ring'), 3200); } if (focus) box.querySelector('button')?.focus({ preventScroll: true }); };
box.addEventListener('click', event => { const b = event.target.closest('button'); if (b) show(b.classList.contains('yes') ? 'on' : b.classList.contains('text') ? 'text' : 'no', true); }); show('ring');
</script>
```

## Contact card
How to get hold of them, and when not to.
> Build one person's page in a family address book.
- It says the best way to reach them, and puts that one first.
- It knows what time it is where they are.
- How to say their name is written the way it sounds.
- One press copies the address for the envelope.
Avoid: seven empty fields, "Work (mobile) 2", a banner photo.
Done: the birthday card gets there.
Also: address book, person, profile, phone number, vCard
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-person .top { display: grid; grid-template-columns: 96px 1fr; align-items: center; gap: 16px; } .u-person .top img { width: 96px; border: 2px solid #17191c; border-radius: 14px; } .u-person h3 { font-size: 1.875rem; } .u-person .best { margin: 16px 0; padding: 12px 15px 13px; font-size: 1.125rem; line-height: 1.3; font-weight: 700; color: #17191c; background: #f8b62b; border: 2px solid #17191c; border-radius: 10px; } .u-person dl > div { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0 12px; padding: 9px 0; border-top: 1px solid #17191c; } .u-person dt { font-weight: 750; } .u-person dd { grid-column: 1; } .u-person dl .u-btn { grid-column: 2; grid-row: 1 / 3; --pad: 13px; }
</style>
<article class="u-box u-person"><div class="top"><img alt=""><div><h3>Mei Chou</h3><p>Say “may joe”</p></div></div><p class="best" role="status"></p><dl></dl></article>
<script>
/*face-js*/
const root = document.querySelector('.u-person'), ways = [['Text', '+886 900 555 014', 'Text her'], ['Phone', '+886 2 5550 0182', 'Ring her'], ['Post', '3F, 14 Tea House Lane, Taipei', 'Copy it']]; root.querySelector('img').src = face(11);
const show = () => { const now = new Date(), time = now.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Taipei' }), h = +time.split(':')[0]; root.querySelector('.best').textContent = h < 8 || h > 21 ? `It’s ${time} there. Text, don’t ring.` : h < 18 ? `It’s ${time} there. She’s at work, so text.` : `It’s ${time} there. Good time to ring.`; const first = h > 17 && h < 22 ? 1 : 0; root.querySelector('dl').innerHTML = [ways[first], ...ways.filter((_, i) => i !== first)].map(([k, v, go], i) => `<div><dt>${k}</dt><dd>${v}</dd><button type="button" class="u-btn ${i ? '' : 'main'}">${go}</button></div>`).join(''); }; root.querySelector('dl').addEventListener('click', async event => { const b = event.target; if (!b.matches('button')) return; const was = b.textContent; if (was === 'Copy it') { try { await navigator.clipboard.writeText(ways[2][1]); b.textContent = 'Copied'; } catch { b.textContent = 'Can’t copy'; } } else b.textContent = was === 'Text her' ? 'Opening' : 'Ringing'; setTimeout(() => { b.textContent = was; }, 1600); }); show();
</script>
```

## Text message counter
How many texts it really is, and what that costs.
> Build the "text everybody" box for a choir of 62 people.
- It counts texts, not letters, because that's what you pay for.
- Each one's a block, so you can see the last one's nearly empty.
- A curly apostrophe can make it cost three times as much. It says so, and swaps it.
- The price is for everybody, before you press send.
Avoid: "147/160", a surprise bill, "segments".
Done: the treasurer stops ringing.
Also: SMS, character count, bulk text, segments, cost
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-texts { --w: 30rem; } .u-texts .u-field { width: 100%; margin: 14px 0 12px; } .u-texts textarea { height: 150px; padding-top: 11px; line-height: 1.45; resize: none; } .u-texts .blocks { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 5px; height: 30px; } .u-texts .blocks i { position: relative; overflow: hidden; background: #fff; border: 2px solid #17191c; border-radius: 6px; } .u-texts .blocks i::before { content: ""; position: absolute; inset: 0; background: #f8b62b; transform-origin: left; transform: scaleX(var(--full)); } .u-texts .fix { display: flex; align-items: center; justify-content: space-between; gap: 14px; min-height: 58px; margin-top: 10px; font-weight: 600; line-height: 1.3; } .u-texts .fix .u-btn { flex: none; }
</style>
<section class="u-box u-texts"><h3 role="status"></h3><p></p><label class="u-field"><span class="u-label">Your text</span><textarea class="u-input">Thursday’s practice is at St Mary’s, not the hall. The hall’s got a wedding in it. Bring your folder and a jumper, the heating’s still broken.</textarea></label><div class="blocks" aria-hidden="true"></div><div class="fix"><span></span><button type="button" class="u-btn">Swap them</button></div></section>
<script>
const root = document.querySelector('.u-texts'), box = root.querySelector('textarea'), fix = root.querySelector('.fix'), plain = /^[\w\s@£$¥èéùìòÇØøÅåÆæßÉÄÖÑÜ§äöñüà!"#%&'()*+,\-./:;<=>?¡¿]*$/, straight = t => t.replace(/[‘’]/g, '\'').replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/…/g, '...'), count = t => { const odd = !plain.test(t), one = odd ? 70 : 160, more = odd ? 67 : 153; return { n: !t.length ? 0 : t.length <= one ? 1 : Math.ceil(t.length / more), each: t.length <= one ? one : more }; };
const show = () => { const t = box.value, { n, each } = count(t), less = count(straight(t)).n; root.querySelector('h3').textContent = n === 0 ? 'Nothing to send' : n === 1 ? 'That’s one text each' : `That’s ${n} texts each`; root.querySelector('p').textContent = `62 people, £${(n * 62 * .04).toFixed(2)} altogether.`; root.querySelector('.blocks').innerHTML = Array.from({ length: Math.max(1, n) }, (_, i) => `<i style="--full: ${Math.min(1, Math.max(0, (t.length - i * each) / each))}"></i>`).join(''); const save = n - less; fix.style.visibility = save > 0 ? '' : 'hidden'; fix.firstChild.textContent = `The curly apostrophes are costing you ${save === 1 ? 'an extra text' : `${save} extra texts`} each.`; }; box.addEventListener('input', show); fix.querySelector('button').addEventListener('click', () => { box.value = straight(box.value); show(); box.focus({ preventScroll: true }); }); show();
</script>
```

## Device check
Find out in private, not in front of everybody.
> Build the screen before a video call with your grandchildren.
- You see yourself, the way they'll see you.
- The microphone's a row of blocks that jump when you talk.
- It plays a sound and asks if you heard it. If you didn't, it says what to try.
- You can go in anyway. Nothing's stopping you.
Avoid: a list of device names, "Permission denied", a green tick for no reason.
Done: nobody shouts "can you hear me?"
Also: camera test, microphone test, pre-call, green room, lobby
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-device-check { --w: 27rem; } .u-device-check .me { position: relative; height: 216px; overflow: hidden; border: 3px solid #17191c; border-radius: 16px; background: #9fd3b6; } .u-device-check .me img { display: block; width: 236px; margin: 0 auto; } .u-device-check li { display: grid; grid-template-columns: 7rem 1fr; align-items: center; gap: 12px; min-height: 58px; border-bottom: 1px solid #17191c; font-weight: 650; } .u-device-check .mic { display: grid; grid-template-columns: repeat(12, 1fr); gap: 4px; } .u-device-check .mic i { height: 22px; background: #fff; border: 2px solid #17191c; border-radius: 4px; } .u-device-check .mic i.on { background: #16794a; } .u-device-check .hear { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; } .u-device-check .hear .u-btn { --pad: 13px; } .u-device-check h3 { margin: 14px 0 6px; } .u-device-check > .u-btn { margin-top: 14px; }
</style>
<section class="u-box u-device-check"><div class="me"><img alt="You, from your camera"></div><h3 role="status">There you are</h3><ul><li>Microphone<span class="mic" aria-hidden="true"></span></li><li>Speaker<span class="hear"></span></li></ul><button type="button" class="u-btn main">Go in</button></section>
<script>
/*face-js*/
/*note-js*/
const root = document.querySelector('.u-device-check'), mic = root.querySelector('.mic'), hear = root.querySelector('.hear'), title = root.querySelector('h3'); root.querySelector('img').src = face(9); mic.innerHTML = '<i></i>'.repeat(12);
// This wobble stands in for a real microphone: use an AnalyserNode there.
const level = () => { const t = performance.now() / 260, n = Math.round(Math.max(1, 5 + Math.sin(t) * 3 + Math.sin(t * 2.7) * 3)); [...mic.children].forEach((b, i) => b.classList.toggle('on', i < n)); }; level(); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(level, 110);
const show = step => { hear.innerHTML = { start: '<button type="button" class="u-btn" data-do="play">Play a sound</button>', ask: 'Hear it? <button type="button" class="u-btn" data-do="yes">Yes</button><button type="button" class="u-btn" data-do="no">No</button>', yes: 'Working', no: '<button type="button" class="u-btn" data-do="play">Try again</button>' }[step]; }; hear.addEventListener('click', event => { const what = event.target.dataset?.do; if (!what) return; if (what === 'play') { note(523, { loud: 0, length: .01 }); [523, 659, 784].forEach((hz, i) => note(hz, { at: audio.currentTime + i * .16, length: .3 })); title.textContent = 'Listen'; show('ask'); } else { title.textContent = what === 'yes' ? 'You’re all set' : 'Turn it up, or see if your headphones are in the other room'; show(what); } hear.querySelector('button')?.focus({ preventScroll: true }); }); root.querySelector('.main').addEventListener('click', event => { title.textContent = 'They’re all waving at you'; event.target.disabled = true; }); show('start');
</script>
```

## Raised hands
Whose turn it is, and who's never had one.
> Build the hands-up list for a tenants' meeting on a video call.
- It says who's talking and who's next, in a sentence.
- Anybody who hasn't spoken yet goes ahead of people who have.
- You can see where you are in the line.
- One button moves it on. It's the person running it who presses.
Avoid: a yellow hand in the corner, first to click wins every time, a waving animation.
Done: the quiet one gets to say about the lift.
Also: hand raise, queue, meeting, turn taking, speaker list
Stage: half 540
```html
<style>
/*kit*/
/*btn*/
.u-raised-hands { --w: 30rem; } .u-raised-hands h3 { min-height: 2.2em; font-size: 1.875rem; } .u-raised-hands ol { display: flex; gap: 10px; margin: 16px 0; } .u-raised-hands li { flex: 1; max-width: 104px; text-align: center; line-height: 1.2; } .u-raised-hands li img { display: block; width: 100%; margin-bottom: 6px; border: 2px solid #17191c; border-radius: 14px; } .u-raised-hands li:first-child img { border-width: 5px; } .u-raised-hands li b { display: block; } .u-raised-hands footer { display: flex; flex-wrap: wrap; gap: 8px; } .u-raised-hands .new { font-weight: 650; }
</style>
<section class="u-box u-raised-hands"><h3 role="status"></h3><ol></ol><footer><button type="button" class="u-btn main">Next, please</button><button type="button" class="u-btn"></button></footer></section>
<script>
/*face-js*/
const root = document.querySelector('.u-raised-hands'), [next, mine] = root.querySelectorAll('button'), who = { Joss: [3, 4], Priya: [7, 1], Tom: [6, 0], You: [4, 2] }; let talking = 'Joss', hands = ['Priya', 'Tom'];
const show = () => { hands.sort((a, b) => (who[a][1] > 0) - (who[b][1] > 0)); const say = n => n === 'You' ? 'you' : n; root.querySelector('h3').textContent = `${talking === 'You' ? 'You’re' : `${talking}’s`} talking. ${hands.length ? `Then it’s ${say(hands[0])}` : 'Nobody’s waiting'}`; root.querySelector('ol').innerHTML = [talking, ...hands].map((n, i) => `<li><img src="${face(who[n][0])}" alt=""><b>${n}</b><span class="${who[n][1] ? '' : 'new'}">${!i ? 'Talking' : who[n][1] ? `${who[n][1]} turn${who[n][1] > 1 ? 's' : ''} so far` : 'Not had a go'}</span></li>`).join(''); mine.textContent = hands.includes('You') ? 'Put my hand down' : 'Put my hand up'; mine.disabled = talking === 'You'; next.disabled = !hands.length; };
next.addEventListener('click', () => { who[talking][1]++; const was = talking; talking = hands.shift(); if (was !== 'You') setTimeout(() => { if (talking !== was && !hands.includes(was)) { hands.push(was); show(); } }, 2500); show(); }); mine.addEventListener('click', () => { if (hands.includes('You')) hands.splice(hands.indexOf('You'), 1); else hands.push('You'); show(); }); show();
</script>
```

## Breakout rooms
Put people in rooms, and nobody on their own.
> Build the "split into groups" step for an online book club.
- Press somebody, then press the room they're going to.
- A room with one person in it says so. That's no fun.
- "Mix them up" deals everybody out again, evenly.
- The rooms have names you can say out loud.
Avoid: "Room 1", dragging as the only way, a list of email addresses.
Done: two people argue about the ending in the shed.
Also: groups, split up, small groups, assign, video meeting
Stage: wide 520
```html
<style>
/*kit*/
/*btn*/
.u-breakout { --w: 50rem; } .u-breakout .three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 14px 0; } .u-breakout .room { display: flex; flex-direction: column; min-height: 226px; padding: 0 0 10px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-breakout .name { display: flex; justify-content: space-between; align-items: center; width: 100%; min-height: 48px; padding: 0 14px; font: 800 1.1875rem/1 var(--u-font); letter-spacing: -.03em; text-align: left; color: #17191c; background: var(--k); border: 0; border-bottom: 2px solid #17191c; border-radius: 10px 10px 0 0; } .u-breakout .going .name { cursor: pointer; } .u-breakout .folk { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px 12px 4px; } .u-breakout .folk button { width: 62px; padding: 0; font: 600 .9375rem/1.2 var(--u-font); color: inherit; background: none; border: 0; border-radius: 8px; cursor: pointer; } .u-breakout .folk img { display: block; width: 56px; margin: 0 auto 3px; border: 2px solid #17191c; border-radius: 50%; } .u-breakout .folk [aria-pressed="true"] img { border: 5px solid #f2542d; } .u-breakout button:focus-visible { outline: 3px solid #2f55e0; outline-offset: 1px; } .u-breakout .lone { margin: auto 14px 4px; font-weight: 650; line-height: 1.25; }
@media (max-width: 40rem) { .u-breakout .three { grid-template-columns: 1fr; } .u-breakout .room { min-height: 154px; } }
</style>
<section class="u-box u-breakout"><h3 role="status"></h3><div class="three"></div><button type="button" class="u-btn">Mix them up</button></section>
<script>
/*face-js*/
const names = [['The kitchen', '#f8b62b'], ['The shed', '#8ecbf5'], ['The landing', '#f78fb3']], folk = [['Ruth', 1, 0], ['Ola', 2, 0], ['Joss', 3, 1], ['Marnie', 4, 1], ['Ines', 5, 1], ['Tom', 6, 0], ['Priya', 7, 2]].map(([name, n, room]) => ({ name, n, room })), root = document.querySelector('.u-breakout'), box = root.querySelector('.three'); let held;
const show = focus => { box.innerHTML = names.map(([name, k], r) => { const here = folk.filter(p => p.room === r); return `<div class="room ${held ? 'going' : ''}" style="--k: ${k}"><button type="button" class="name" data-r="${r}" ${held ? '' : 'disabled'}>${name}<span>${here.length}</span></button><div class="folk">${here.map(p => `<button type="button" data-p="${p.name}" aria-pressed="${held === p}"><img src="${face(p.n)}" alt="">${p.name}</button>`).join('')}</div>${here.length === 1 ? `<p class="lone">${here[0].name}’s on their own</p>` : here.length ? '' : '<p class="lone">Nobody. Just the wind</p>'}</div>`; }).join(''); root.querySelector('h3').textContent = held ? `Where’s ${held.name} going?` : names.every((_, r) => folk.filter(p => p.room === r).length > 1) ? 'That’s fair' : 'Press somebody to move them'; if (focus) box.querySelector(focus)?.focus({ preventScroll: true }); };
box.addEventListener('click', event => { const b = event.target.closest('button'), room = event.target.closest('.room'); if (b?.dataset.p) { const p = folk.find(f => f.name === b.dataset.p); held = held === p ? undefined : p; show(`[data-p="${p.name}"]`); } else if (held && room) { held.room = [...box.children].indexOf(room); const { name } = held; held = undefined; show(`[data-p="${name}"]`); } }); root.lastElementChild.addEventListener('click', () => { held = undefined; const deck = folk.map(p => [Math.random(), p]).sort((a, b) => a[0] - b[0]); deck.forEach(([, p], i) => { p.room = i % 3; }); show(); }); show();
</script>
```

## Speaking time
Who's had the floor, without saying anything about it.
> Build the talk timer for the person who runs a staff meeting.
- One bar each, longest at the top, growing while they talk.
- It's minutes, said as minutes.
- Whoever hasn't spoken is named, kindly, underneath.
- Press a name to say who's talking now.
Avoid: a leaderboard, red for the one who talks most, showing it to everybody.
Done: somebody says "Priya, what do you think?"
Also: talk time, airtime, meeting balance, participation
Stage: half 540
```html
<style>
/*kit*/
.u-air { --w: 31rem; } .u-air ul { display: grid; gap: 7px; margin: 14px 0; } .u-air button { position: relative; display: flex; align-items: center; justify-content: space-between; width: 100%; height: 54px; padding: 0 14px; overflow: hidden; font: 700 1.0625rem/1 var(--u-font); text-align: left; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-air button::before { content: ""; position: absolute; inset: 0; background: #8ecbf5; transform-origin: left; transform: scaleX(var(--part)); } .u-air [aria-pressed="true"]::before { background: #f8b62b; } .u-air button span { position: relative; } .u-air button:focus-visible { outline: 3px solid #17191c; outline-offset: 3px; } .u-air p { min-height: 1.4em; }
</style>
<section class="u-box u-air"><h3></h3><ul></ul><p role="status"></p></section>
<script>
/*clock-js*/
const folk = [{ name: 'Joss', s: 734 }, { name: 'Marnie', s: 402 }, { name: 'Ola', s: 171 }, { name: 'Tom', s: 58 }, { name: 'Priya', s: 0 }], root = document.querySelector('.u-air'), list = root.querySelector('ul'); let now = folk[0], said = '';
list.innerHTML = folk.map((p, i) => `<li><button type="button" data-i="${i}"><span>${p.name}</span><span></span></button></li>`).join(''); const rows = [...list.querySelectorAll('button')];
const show = () => { const most = Math.max(900, ...folk.map(p => p.s)); folk.forEach((p, i) => { rows[i].style.setProperty('--part', p.s / most); rows[i].ariaPressed = p === now; rows[i].lastChild.textContent = p.s ? clock(Math.floor(p.s)) : 'Not yet'; }); const sorted = [...folk].sort((a, b) => b.s - a.s); sorted.forEach(p => { const li = rows[folk.indexOf(p)].parentNode; if (li !== list.children[sorted.indexOf(p)] && !list.contains(document.activeElement)) list.append(...sorted.map(q => rows[folk.indexOf(q)].parentNode)); }); root.querySelector('h3').textContent = `${now.name}’s talking`; const quiet = folk.filter(p => p.s < 20 && p !== now), text = quiet.length ? `${new Intl.ListFormat('en-GB').format(quiet.map(p => p.name))} ${quiet.length > 1 ? 'haven’t' : 'hasn’t'} said anything yet.` : 'Everybody’s had a go.'; if (text !== said) root.querySelector('p').textContent = said = text; };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { now = folk[b.dataset.i]; show(); } }); setInterval(() => { now.s += 1; show(); }, 1000); show();
</script>
```

## Screen picker
Tells you what else they'll see.
> Build the "show them my screen" step for a teacher on a video call.
- Each window's a little picture of itself, with its name.
- If your messages are open, it says so before you share, not after.
- One window's the first choice. The whole screen is last.
- The button says what's about to happen: "Show them the timetable".
Avoid: three tabs called "Chrome Tab, Window, Entire Screen", a grey rectangle, sharing by default.
Done: 4C never see the email about 4C.
Also: screen share, present, window, share screen
Stage: half 580
```html
<style>
/*kit*/
/*btn*/
.u-screens { --w: 31rem; } .u-screens .four { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 14px 0; } .u-screens .four button { padding: 8px 8px 10px; font: 700 1rem/1.2 var(--u-font); text-align: left; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; cursor: pointer; } .u-screens .four svg { margin-bottom: 8px; border-radius: 6px; } .u-screens .four [aria-pressed="true"] { background: #f8b62b; } .u-screens .four button:focus-visible { outline: 3px solid #17191c; outline-offset: 3px; } .u-screens p { min-height: 2.8em; font-weight: 600; }
</style>
<section class="u-box u-screens"><h3>What do you want them to see?</h3><div class="four" role="group" aria-label="Windows"></div><p role="status"></p><button type="button" class="u-btn main"></button></section>
<script>
const table = '<path fill="#fffaf0" d="M0 0h160v96H0z"/><path fill="#f2542d" d="M12 14h40v14H12zM60 34h40v14H60z"/><path fill="#8ecbf5" d="M60 14h40v14H60zM108 54h40v14h-40z"/><path fill="#c8dc4b" d="M108 14h40v14h-40zM12 54h40v28H12z"/><path fill="#f8b62b" d="M12 34h40v14H12zM60 54h40v14H60z"/>', talk = '<path fill="#dfe7ff" d="M0 0h160v96H0z"/><path fill="#2f55e0" d="M66 12h82v20H66zM86 62h62v20H86z"/><path fill="#fff" d="M12 38h78v18H12z"/>', slides = '<path fill="#7b1832" d="M0 0h160v96H0z"/><path fill="#fff" d="M16 20h84v12H16zM16 40h60v7H16zM16 53h50v7H16z"/><circle cx="122" cy="58" r="24" fill="#f78fb3"/>', all = [['The timetable', table, 'the timetable', 'Just this. Nothing that pops up over it.'], ['Volcano slides', slides, 'the volcanoes', 'Just the slides. Your notes stay with you.'], ['Messages', talk, 'your messages', 'These are private. There’s one about 4C in there.'], ['Everything', `<path fill="#16794a" d="M0 0h160v96H0z"/><g transform="translate(8 10) scale(.52)">${table}</g><g transform="translate(66 34) scale(.52)">${talk}</g><path fill="#17191c" d="M0 88h160v8H0z"/>`, 'everything', 'That’s your whole screen, and your messages are open.']], root = document.querySelector('.u-screens'), box = root.querySelector('.four'), go = root.querySelector('.main'); let at = 0;
box.innerHTML = all.map(([name, art], i) => `<button type="button" data-i="${i}"><svg viewBox="0 0 160 96" aria-hidden="true">${art}</svg>${name}</button>`).join(''); const show = () => { [...box.children].forEach((b, i) => { b.ariaPressed = i === at; }); root.querySelector('p').textContent = all[at][3]; go.textContent = `Show them ${all[at][2]}`; go.classList.toggle('main', at < 2); }; box.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { at = +b.dataset.i; show(); } }); go.addEventListener('click', () => { root.querySelector('p').textContent = `They can see ${all[at][2]} now. Press again to stop.`; if (go.textContent === 'Stop showing them') show(); else go.textContent = 'Stop showing them'; }); show();
</script>
```
