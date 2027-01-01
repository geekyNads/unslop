---
title: Staying safe
order: 16
group: Accounts and forms
intro: Passwords, privacy and the things nobody reads. People meet most of these on a bad day, so they're plain and there's always a way out.
ink: maroon
cover: passphrase-maker 520
---

## Passphrase maker
Four words you'll remember and nobody'll guess.
> Build the "make me a good one" step for a password manager that gets given to grandparents.
- It's words, not symbols. You can say them down the phone.
- Don't like one? Press it, and only that one changes.
- The heading says how long it'd take to guess, in years.
- More words is a slider, and you watch the years go up.
Avoid: "must contain a symbol", a bar that goes from red to green, hiding what it made.
Done: Ruth's got one with a goat in it, and she hasn't written it down.
Also: password generator, random words, strong password, secret
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*range*/
.u-phrase { --w: 30rem; } .u-phrase h3 { font-size: 1.875rem; } .u-phrase h3 + p { margin-top: 5px; } .u-phrase .words { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: 8px; height: 212px; margin: 16px 0 6px; } .u-phrase .words button { font: 850 1.875rem/1 var(--u-font); letter-spacing: -.05em; color: #17191c; background: var(--k); border: 2px solid #17191c; border-radius: 12px; cursor: pointer; } .u-phrase .words button:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 2px; } .u-phrase .foot { display: grid; grid-template-columns: 1fr auto auto; align-items: center; gap: 8px; } .u-phrase .foot .u-range { margin-right: 10px; } @media (max-width: 26rem) { .u-phrase h3 { min-height: 2.2em; font-size: 1.75rem; } .u-phrase .words button { font-size: 1.5rem; } .u-phrase .foot { grid-template-columns: 1fr 1fr; } .u-phrase .foot .u-range { grid-column: 1 / -1; margin: 0; } }
</style>
<section class="u-box u-phrase"><h3 role="status"></h3><p>At a million goes a second, from a list of 7,776 words.</p><div class="words"></div><div class="foot"><div class="u-range"><input type="range" min="3" max="6" value="4" aria-label="How many words"></div><button type="button" class="u-btn">New ones</button><button type="button" class="u-btn main">Copy it</button></div></section>
<script>
// These 32 are only for show. Use a list of 7,776, or the sum in the heading isn't true.
const list = 'goat lantern soup tractor velvet pickle ladder thunder button harbour mitten walnut trumpet puddle candle biscuit anchor magpie kettle saddle marble turnip violin blanket pebble hammock radish compass feather tunnel custard barrel'.split(' '), inks = ['#f8b62b', '#8ecbf5', '#f78fb3', '#c8dc4b', '#fffaf0', '#f2542d'], years = { 3: 'three days', 4: '58 years', 5: '450,000 years', 6: 'three billion years' }, root = document.querySelector('.u-phrase'), box = root.querySelector('.words'), slide = root.querySelector('input'), [fresh, copy] = root.querySelectorAll('.foot button'); let words = ['goat', 'lantern', 'trumpet', 'soup'];
const draw = () => { let w; do w = list[crypto.getRandomValues(new Uint32Array(1))[0] % list.length]; while (words.includes(w)); return w; }, show = () => { const n = +slide.value; while (words.length < n) words.push(draw()); words.length = n; box.innerHTML = words.map((w, i) => `<button type="button" style="--k: ${inks[i]}" aria-label="${w}. Change it">${w}</button>`).join(''); slide.parentNode.style.setProperty('--at', (n - 3) / 3); slide.ariaValueText = `${n} words`; root.querySelector('h3').textContent = `That’d take ${years[n]} to guess`; copy.textContent = 'Copy it'; };
slide.addEventListener('input', show); fresh.addEventListener('click', () => { words = []; show(); }); box.addEventListener('click', event => { const i = [...box.children].indexOf(event.target); if (i < 0) return; words[i] = draw(); show(); box.children[i].focus(); }); copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(words.join(' ')); copy.textContent = 'Copied'; } catch { copy.textContent = 'It won’t copy'; } }); show();
</script>
```

## Passkey prompt
Your thumb, and nothing to remember.
> Build the sign-in for a village library where everybody's forgotten their password.
- One thing to press, and it's a thumbprint, so you know what to do with it.
- It fills in while it reads. That takes about a second.
- It says who it thinks you are before you've signed in, in case you're not.
- If this isn't your computer, your phone can do it instead.
Avoid: the word "credential", a password box as well, a spinner.
Done: nobody's asked for a reset in a month.
Also: fingerprint, biometric, passwordless, touch, face unlock, webauthn
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-thumb { text-align: center; } .u-thumb h3 { font-size: 2.125rem; } .u-thumb > p { min-height: 2.8em; margin-top: 6px; } .u-thumb .print { display: block; width: 190px; margin: 10px auto 16px; padding: 18px 28px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 26px; box-shadow: 0 7px #17191c; cursor: pointer; } .u-thumb .print:active { translate: 0 5px; box-shadow: 0 2px #17191c; } .u-thumb .print:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 10px; } .u-thumb .print svg { fill: none; stroke-width: 7; stroke-linecap: round; } .u-thumb .pale { stroke: #17191c33; } .u-thumb .ink { stroke: #f2542d; stroke-dasharray: 1 2; stroke-dashoffset: 1; opacity: 0; } .u-thumb.reads .ink { stroke-dashoffset: 0; opacity: 1; transition: stroke-dashoffset .9s calc(var(--i) * .05s); } .u-thumb.in .print { background: #c8dc4b; } .u-thumb.in .ink { stroke: #17191c; } .u-thumb .u-btn { width: 100%; }
</style>
<section class="u-box u-thumb"><h3 role="status">Put your thumb here</h3><p>We think you’re Marnie. If you’re not, say so on the next page.</p><button type="button" class="print" aria-label="Sign in with your thumb"><svg viewBox="0 0 130 150" aria-hidden="true"></svg></button><button type="button" class="u-btn">Use my phone instead</button></section>
<script>
const root = document.querySelector('.u-thumb'), title = root.querySelector('h3'), text = root.querySelector('p'), [print, phone] = root.querySelectorAll('button'), lines = ['M65 66v34q0 14-7 26', 'M50 118q4-10 4-22V68a11 11 0 0 1 22 0v30q0 18-6 34', 'M36 112q4-12 4-24V68a25 25 0 0 1 50 0v32q0 14-4 28', 'M24 96q2-6 2-16V68a39 39 0 0 1 78 0v28q0 10-2 18', 'M12 80V68a53 53 0 0 1 106 0v18'];
print.firstChild.innerHTML = ['pale', 'ink'].map(c => lines.map((d, i) => `<path class="${c}" style="--i: ${i}" pathLength="1" d="${d}"/>`).join('')).join(''); const start = () => { root.className = 'u-box u-thumb'; title.textContent = 'Put your thumb here'; text.textContent = 'We think you’re Marnie. If you’re not, say so on the next page.'; phone.textContent = 'Use my phone instead'; };
print.addEventListener('click', () => { if (root.classList.contains('reads')) return; root.classList.add('reads'); title.textContent = 'Keep it there'; setTimeout(() => { if (!root.classList.contains('reads')) return; root.classList.add('in'); title.textContent = 'You’re in, Marnie'; text.textContent = 'There wasn’t a password, so there isn’t one to steal.'; phone.textContent = 'Sign out'; }, 1200); }); phone.addEventListener('click', () => { if (phone.textContent !== 'Use my phone instead') return start(); title.textContent = 'Now look at your phone'; text.textContent = 'It’s asking if this is you. Say yes on there, and this page’ll open.'; phone.textContent = 'Go back to my thumb'; });
</script>
```

## Two-step setup
Something you know, then something in your pocket.
> Build the "add a second lock" page for a bank that some people only visit once a year.
- It's two things to do, numbered, both on one screen.
- There's a drawing of what the phone'll look like, so you know which number's the number.
- If the camera won't do it, the long code's there to type, four letters at a time.
- A wrong number says it's probably just changed. It usually has.
Avoid: "authenticator app (TOTP)", a wizard with five pages, wiping the box when it's wrong.
Done: they did it without ringing up.
Also: 2FA, two-factor, authenticator, MFA, verification setup
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-two-step { --w: 31rem; } .u-two-step h3 { font-size: 1.875rem; } .u-two-step ol { margin-top: 16px; } .u-two-step li { display: grid; grid-template-columns: 1fr 138px; gap: 18px; align-items: center; padding: 16px 0; border-top: 1px solid; } .u-two-step li b { display: block; margin-bottom: 8px; font-size: 1.1875rem; line-height: 1.15; font-weight: 800; letter-spacing: -.03em; } .u-two-step li > svg { padding: 11px; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; } .u-two-step code { font: 700 1.0625rem/1.5 ui-monospace, Menlo, monospace; } .u-two-step .phone { position: relative; height: 138px; padding: 16px 10px; text-align: center; color: #17191c; background: #fffaf0; border: 7px solid #17191c; border-radius: 20px; } .u-two-step .phone strong { display: block; margin: 7px 0 10px; font-size: 1.625rem; line-height: 1; font-weight: 850; letter-spacing: -.04em; } .u-two-step .phone i { display: block; height: 9px; background: #17191c26; border-radius: 3px; overflow: hidden; } .u-two-step .phone i::before { content: ""; display: block; height: 100%; width: calc(var(--left) * 100%); background: #f2542d; } .u-two-step form { display: grid; grid-template-columns: 1fr auto; gap: 6px; } .u-two-step form p { grid-column: 1 / -1; min-height: 2.8em; } .u-two-step .u-input { font-size: 1.25rem; font-weight: 750; } @media (max-width: 26rem) { .u-two-step li { grid-template-columns: 1fr 112px; gap: 12px; } .u-two-step .phone { padding: 14px 4px; } .u-two-step .phone strong { font-size: 1.375rem; } .u-two-step form { grid-template-columns: 1fr; } }
</style>
<section class="u-box u-two-step"><h3 role="status">Add a second lock</h3><ol><li><div><b>Point your codes app at this</b>Or type <code style="white-space: nowrap">GOAT 4KLM X2PQ</code></div><svg viewBox="0 0 13 13" role="img" aria-label="Code to scan"></svg></li><li><form novalidate><b style="grid-column: 1 / -1; margin: 0">Type the number it shows you</b><input class="u-input" inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="000 000" aria-label="The number" aria-describedby="lock-note"><button class="u-btn main">Lock it</button><p class="u-hint" id="lock-note" role="status">It changes every half a minute.</p></form><div class="phone" aria-hidden="true">Mill Bank<strong></strong><i></i></div></li></ol></section>
<script>
const root = document.querySelector('.u-two-step'), form = root.querySelector('form'), field = form.querySelector('input'), note = form.querySelector('p'), phone = root.querySelector('.phone'), number = () => { const n = String(Math.floor(Date.now() / 3e4) * 7919 % 1e6).padStart(6, '0'); return `${n.slice(0, 3)} ${n.slice(3)}`; }, eye = (x, y) => `M${x} ${y}h4v4h-4zm1 1v2h2v-2z`;
let d = eye(0, 0) + eye(9, 0) + eye(0, 9); for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) if (!(x < 5 && y < 5 || x > 7 && y < 5 || x < 5 && y > 7) && (x * 5 + y * 11 + x * y * 3) % 7 < 3) d += `M${x} ${y}h1v1h-1z`; root.querySelector('li svg').innerHTML = `<path fill="#17191c" fill-rule="evenodd" d="${d}"/>`;
const tick = () => { phone.querySelector('strong').textContent = number(); phone.querySelector('i').style.setProperty('--left', 1 - Date.now() % 3e4 / 3e4); }; setInterval(tick, 500); tick();
field.addEventListener('input', () => { const n = field.value.replace(/\D/g, '').slice(0, 6); field.value = n.length > 3 ? `${n.slice(0, 3)} ${n.slice(3)}` : n; note.className = 'u-hint'; note.textContent = 'It changes every half a minute.'; }); form.addEventListener('submit', event => { event.preventDefault(); const good = field.value === number(); note.className = `u-hint ${good ? '' : 'bad'}`; note.textContent = good ? 'Next time we’ll ask for a number as well.' : field.value.length < 7 ? 'It’s six numbers long.' : 'That’s not it. It’s probably just changed.'; if (good) root.querySelector('h3').textContent = 'It’s got two locks now'; else field.focus(); });
</script>
```

## Recovery codes
For the day the phone's at the bottom of the loch.
> Build the "just in case" page that comes after setting up a second lock.
- Eight codes. Each gets you in once, and used ones are crossed out.
- The heading says how many are left, which is what you'd come back to check.
- Copy them or save a file. Finish stays shut till you've done one of those.
- Asking for new ones says that the old ones stop working.
Avoid: showing them once in a pop-up, zeros and letter Os, "store securely".
Done: they're in the drawer with the takeaway menus.
Also: backup codes, emergency access, 2FA backup
Stage: 620
```html
<style>
/*kit*/
/*btn*/
.u-spare h3 { font-size: 2rem; } .u-spare > p { min-height: 2.8em; margin: 6px 0 12px; } .u-spare ol { display: grid; grid-template-columns: 1fr 1fr; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; } .u-spare li { display: grid; place-items: center; height: 48px; font: 700 1.125rem/1 ui-monospace, Menlo, monospace; letter-spacing: -.03em; border-top: 1px solid #17191c40; } .u-spare li:nth-child(-n + 2) { border-top: 0; } .u-spare li:nth-child(odd) { border-right: 1px solid #17191c40; } .u-spare li s { opacity: .72; text-decoration-thickness: 2px; } .u-spare .two { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 12px 0 6px; } .u-spare > .u-btn { width: 100%; margin-bottom: 6px; }
</style>
<section class="u-box u-spare"><h3 role="status"></h3><p></p><ol></ol><div class="two"><button type="button" class="u-btn">Copy them</button><button type="button" class="u-btn">Save a file</button></div><button type="button" class="u-btn main" disabled>Finish</button><button type="button" class="u-btn">Make new ones</button></section>
<script>
const letters = 'ACDEFGHJKLMNPQRTUVWXY34679', root = document.querySelector('.u-spare'), title = root.querySelector('h3'), text = root.querySelector('p'), [copy, save, done, fresh] = root.querySelectorAll('button'), words = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight']; let codes = ['K7PM-2XQD', 'H4RT-9WLC', 'V3NA-6GEX', 'M9DF-4TKU', 'Q6YL-3HPR', 'A7CX-9VNM', 'T4GE-7KWD', 'L3UF-6QRA'].map((c, i) => [c, i < 2]);
const show = () => { const left = codes.filter(c => !c[1]).length; title.textContent = left > 7 ? 'Here are eight spare keys' : `${words[left]} left, if you lose your phone`; root.querySelector('ol').innerHTML = codes.map(([c, used]) => `<li>${used ? `<s aria-label="${c}, used">${c}</s>` : c}</li>`).join(''); }, kept = say => { text.textContent = say; done.disabled = false; }, plain = () => codes.filter(c => !c[1]).map(c => c[0]).join('\n');
copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(plain()); kept('Copied. Paste them somewhere that isn’t your phone.'); } catch { text.textContent = 'They wouldn’t copy. Save a file instead.'; } }); save.addEventListener('click', () => { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([plain()], { type: 'text/plain' })), download: 'spare-keys.txt' }); a.click(); URL.revokeObjectURL(a.href); kept('Saved. Print it and put it somewhere boring.'); });
fresh.addEventListener('click', () => { codes = codes.map(() => { const c = [...crypto.getRandomValues(new Uint8Array(8))].map(n => letters[n % letters.length]).join(''); return [`${c.slice(0, 4)}-${c.slice(4)}`, false]; }); done.disabled = true; show(); text.textContent = 'The old ones don’t work any more. Keep these instead.'; }); done.addEventListener('click', () => { title.textContent = 'That’s you sorted'; text.textContent = 'You can come back and look at them any time.'; }); show(); text.textContent = 'Each of them works once. You used two in March.';
</script>
```

## Sign-in alert
Somebody just got in. Was it you?
> Build the message a photo account sends when it's opened somewhere new.
- The heading's the question, with the place in it. You can answer it on a bus.
- What we know's underneath: when, on what, and how they got in.
- Yes and no are the same size. Neither one's the scary one.
- No does something straight away. They're out before it asks you for anything.
Avoid: "unusual activity detected", an IP address, a link to a help page.
Done: it was Joss, on the good computer.
Also: new login, security alert, suspicious activity, was this you
Stage: 580
```html
<style>
/*kit*/
/*btn*/
.u-was .see { height: 132px; margin-bottom: 16px; background: #8ecbf5; border: 2px solid #17191c; border-radius: 12px; overflow: hidden; } .u-was .see svg { height: 100%; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; } .u-was h3 { min-height: 2.2em; font-size: 2rem; } .u-was ul { min-height: 126px; margin: 10px 0 14px; } .u-was li { display: flex; gap: 10px; align-items: center; min-height: 42px; border-top: 1px solid; } .u-was .two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .u-was .two .u-btn { min-height: 52px; } .u-was .two :only-child { grid-column: 1 / -1; }
</style>
<section class="u-box u-was"><div class="see"><svg viewBox="0 0 320 132" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#16794a" d="M-4 96q60-30 130-10t198-8v60H-4z"/><path fill="#fffaf0" d="M36 98V58h30v40zM70 98V38h34v60zM250 96V52h40v44z"/><path fill="none" d="M44 68h.1M56 68h.1M44 80h.1M56 80h.1M80 50h.1M94 50h.1M80 64h.1M94 64h.1M262 64h.1M276 64h.1M262 78h.1M276 78h.1" stroke-width="7"/><rect x="128" y="34" width="94" height="62" rx="6" fill="#17191c"/><rect x="135" y="41" width="80" height="48" fill="#f8b62b"/><path fill="#fffaf0" d="M114 96h122l10 14H104z"/><g class="who"><circle cx="175" cy="60" r="9" fill="#fff"/><path fill="#fff" d="M159 89q0-18 16-18t16 18z"/></g></svg></div><h3 role="status"></h3><ul></ul><div class="two"></div></section>
<script>
const root = document.querySelector('.u-was'), two = root.querySelector('.two'), who = root.querySelector('.who'), say = (big, lines, buttons) => { root.querySelector('h3').textContent = big; root.querySelector('ul').innerHTML = lines.map(l => `<li>${l}</li>`).join(''); two.innerHTML = buttons.map(b => `<button type="button" class="u-btn">${b}</button>`).join(''); };
const ask = () => { who.style.display = ''; say('Was that you, just now in Leeds?', ['Four minutes ago', 'On a Windows computer, in Chrome', 'With your password, first time'], ['Yes, it was', 'No']); }, go = { 'Yes, it was': () => say('Good. We won’t ask about that one again', ['It’s on your list of computers', 'You can take it off any time'], ['Take it off now']), No: () => { who.style.display = 'none'; say('They’re out. Now change your password', ['We’ve signed out everything but this', 'They’d looked at two photos', 'They hadn’t changed anything'], ['Change my password']); }, 'Take it off now': () => { who.style.display = 'none'; say('That computer’s off the list', ['It’ll need your password again', 'You’ll get another one of these if it’s used'], ['Show me that again']); }, 'Change my password': () => say('Pick one you don’t use anywhere else', ['Four words is plenty', 'It doesn’t need a symbol in it'], ['Show me that again']), 'Show me that again': ask };
two.addEventListener('click', event => go[event.target.textContent]?.()); ask();
</script>
```

## Signed-in devices
Everything that's still got you logged in.
> Build the "where am I signed in?" page for a photo account that's been on every telly in the family.
- It's things, not sessions: a phone, a telly, somebody's laptop.
- The odd one's at the top, with what's odd about it.
- This one says it's this one, and hasn't got a button.
- Sign one out, or everything except this.
Avoid: "Mozilla/5.0", a map with pins, signing them out of the page they're on.
Done: the holiday cottage can't see the photos any more.
Also: sessions, active logins, devices list, log out everywhere
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-signed-in { --w: 31rem; } .u-signed-in h3 { font-size: 1.75rem; } .u-signed-in ul { margin: 12px 0 14px; } .u-signed-in li { display: grid; grid-template-columns: 54px 1fr auto; align-items: center; gap: 12px; min-height: 82px; padding: 8px 10px; border-top: 1px solid; } .u-signed-in li svg { fill: #fffaf0; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; } .u-signed-in li b { display: block; font-size: 1.125rem; line-height: 1.15; font-weight: 800; letter-spacing: -.03em; } .u-signed-in li p { line-height: 1.25; } .u-signed-in li .u-btn { --pad: 11px; } .u-signed-in li.odd { color: #17191c; background: #f8b62b; } .u-signed-in li em { font-style: normal; font-weight: 750; } .u-signed-in > .u-btn { width: 100%; } @media (max-width: 26rem) { .u-signed-in h3 { min-height: 2.2em; } .u-signed-in li { grid-template-columns: 40px 1fr auto; gap: 9px; padding: 8px 4px; } }
</style>
<section class="u-box u-signed-in"><h3 role="status"></h3><ul></ul><button type="button" class="u-btn">Sign out everything but this</button></section>
<script>
const draw = { tv: '<rect x="3" y="8" width="48" height="32" rx="4"/><path d="M27 40v8M16 48h22"/>', laptop: '<rect x="9" y="8" width="36" height="26" rx="3"/><path d="M3 34h48l-4 10H7z"/>', phone: '<rect x="16" y="3" width="23" height="46" rx="5"/><path d="M25 42h5"/>', tablet: '<rect x="9" y="4" width="36" height="44" rx="5"/><path d="M24 41h6"/>' }; let things = [['tv', 'A telly in Whitby', 'Still on from the holiday. It isn’t your telly.', 'odd'], ['phone', 'This phone', 'In Dent, now.', 'this'], ['laptop', 'Joss’s laptop', 'In Leeds, on Sunday.'], ['tablet', 'The kitchen tablet', 'In Dent, this morning.']]; const root = document.querySelector('.u-signed-in'), list = root.querySelector('ul'), all = root.querySelector(':scope > .u-btn');
const show = () => { const n = things.length; root.querySelector('h3').textContent = n > 1 ? `You’re signed in on ${['', '', 'two', 'three', 'four'][n]} things` : 'It’s only this phone now'; list.innerHTML = things.map(([d, name, more, kind]) => `<li class="${kind ?? ''}"><svg viewBox="0 0 54 52" aria-hidden="true">${draw[d]}</svg><div><b>${name}</b><p>${more}</p></div>${kind === 'this' ? '<em>This one</em>' : `<button type="button" class="u-btn" aria-label="Sign out ${name}">Sign out</button>`}</li>`).join(''); all.disabled = n < 2; };
list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { things = things.filter((_, i) => list.children[i] !== b.closest('li')); show(); (list.querySelector('button') ?? all).focus({ preventScroll: true }); } }); all.addEventListener('click', () => { things = things.filter(t => t[3] === 'this'); show(); }); show();
</script>
```

## Leaked password
Has somebody already got this one?
> Build the "is it safe?" check that goes under a new password, for a parish council.
- It checks as you type, and the heading's the answer.
- It never sends the password. It shows you the five letters that it does send.
- The rest of the scramble stays on your computer, and it's drawn staying.
- If it's a bad one it says so without telling you off.
Avoid: "strength: medium", a padlock and "trust us", saying where it leaked from.
Done: somebody's stopped using "letmein" for the hall keys.
Also: breached password, pwned, compromised, k-anonymity, password check
Stage: 560
```html
<style>
/*kit*/
/*field*/
.u-leak h3 { min-height: 2.2em; font-size: 2rem; } .u-leak .u-input { margin: 14px 0; font-size: 1.25rem; font-weight: 700; } .u-leak .sum { color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; overflow: hidden; } .u-leak .sum div { padding: 12px 14px; } .u-leak .sum div:first-child { background: #f8b62b; border-bottom: 2px solid #17191c; } .u-leak .sum b { display: block; font-weight: 700; } .u-leak .sum code { font: 700 1.25rem/1.3 ui-monospace, Menlo, monospace; word-break: break-all; } .u-leak .sum div:last-child code { display: block; min-height: 3.9em; font-size: 1.0625rem; }
</style>
<section class="u-box u-leak"><h3 role="status">Type one and see</h3><input class="u-input" value="letmein" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="A password to check"><div class="sum"><div><b>This bit goes to the list</b><code class="out"></code></div><div><b>This bit stays here</b><code class="stay"></code></div></div></section>
<script>
// A stand-in for the real list. The real one's asked for everything that starts with those five, and you look through the answer here.
const known = ['letmein', 'password', '123456', 'qwerty', 'iloveyou', 'goat', 'dent'], root = document.querySelector('.u-leak'), field = root.querySelector('input'), title = root.querySelector('h3'), [out, stay] = root.querySelectorAll('code');
const scramble = async text => [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text)))].map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
const check = async () => { const text = field.value; if (!text) { title.textContent = 'Type one and see'; out.textContent = stay.textContent = '–'; return; } const sum = await scramble(text), bad = (await Promise.all(known.map(scramble))).includes(sum); if (text !== field.value) return; out.textContent = sum.slice(0, 5); stay.textContent = sum.slice(5); title.textContent = bad ? 'Don’t use that. It’s on every list going' : text.length < 8 ? 'Nobody’s got it, but it’s very short' : 'Nobody’s got that one. It’ll do'; }; field.addEventListener('input', check); check();
</script>
```

## Age check
Prove you're old enough without saying who you are.
> Build the "over 18?" step for a cider maker who doesn't want your birthday.
- The heading says exactly what they'll find out, and it's one word.
- Your card's there with everything else covered up.
- Next to it is what they get. That's all of what they get.
- You can say no, and it tells you what you can still do.
Avoid: a date of birth, "I am over 18" and a button, a photo of a passport.
Done: they've got a yes, and nothing to lose in a leak.
Also: age verification, proof of age, over 18, identity, minimal disclosure
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-age { --w: 31rem; } .u-age h3 { min-height: 2.2em; font-size: 1.75rem; } .u-age .cards { display: grid; grid-template-columns: 1.35fr 1fr; gap: 14px; margin: 14px 0; color: #17191c; } .u-age .cards b { display: block; margin-bottom: 7px; color: var(--u-ink); font-weight: 700; } .u-age .card { display: grid; grid-template-columns: 62px 1fr; gap: 12px; align-content: center; height: 158px; padding: 12px; background: #8ecbf5; border: 2px solid #17191c; border-radius: 12px; } .u-age .card i { height: 76px; background: #17191c; border-radius: 6px; } .u-age .card dl { display: grid; gap: 5px; align-content: start; } .u-age .card dd { height: 18px; background: #17191c; border-radius: 3px; width: var(--n); } .u-age .card strong { grid-column: 1 / -1; padding: 5px 9px; font-weight: 850; background: #c8dc4b; border: 2px solid #17191c; border-radius: 7px; } .u-age .them { display: grid; place-items: center; height: 158px; padding: 10px; text-align: center; font-weight: 700; border: 2px dashed var(--u-ink); border-radius: 12px; color: var(--u-ink); } .u-age.told .them { color: #17191c; font-size: 1.75rem; font-weight: 850; letter-spacing: -.04em; line-height: 1; background: #c8dc4b; border-style: solid; } .u-age .two { display: grid; grid-template-columns: 1.5fr 1fr; gap: 8px; } @media (max-width: 26rem) { .u-age .cards { grid-template-columns: 1.6fr 1fr; gap: 8px; } .u-age .card { grid-template-columns: 46px 1fr; gap: 9px; padding: 9px; } .u-age .card i { height: 60px; } .u-age .card strong { font-size: .9375rem; } .u-age .them { padding: 6px; } }
</style>
<section class="u-box u-age"><h3 role="status">They’ll find out you’re over 18, and that’s it</h3><div class="cards"><div><b>Your card</b><div class="card"><i></i><dl aria-label="Photo, name, birthday and address, covered up"><dd style="--n: 90%"></dd><dd style="--n: 60%"></dd><dd style="--n: 78%"></dd></dl><strong>Over 18: yes</strong></div></div><div><b>What they get</b><div class="them">Nothing yet</div></div></div><div class="two"><button type="button" class="u-btn main">Tell them that</button><button type="button" class="u-btn">Don’t</button></div></section>
<script>
const root = document.querySelector('.u-age'), title = root.querySelector('h3'), them = root.querySelector('.them'), [yes, no] = root.querySelectorAll('button');
yes.addEventListener('click', () => { const told = root.classList.toggle('told'); title.textContent = told ? 'They know you’re over 18. They don’t know you' : 'They’ll find out you’re over 18, and that’s it'; them.textContent = told ? 'Over 18' : 'Nothing yet'; yes.textContent = told ? 'Start again' : 'Tell them that'; no.disabled = told; }); no.addEventListener('click', () => { title.textContent = 'That’s fine. You can still buy the apple juice'; them.textContent = 'Nothing at all'; });
</script>
```

## Permission request
Say what it's for before the browser asks.
> Build the "can we see where you are?" question for a walking map.
- It comes before the browser's own box, and says what you'd get for saying yes.
- The picture's that: the same map, with you on it and without you.
- There's a "just this once". Most people want that one.
- No isn't the end. It asks for a place name instead, and carries on.
Avoid: asking the moment they arrive, "to improve your experience", a no that breaks it.
Done: half of them said yes, and all of them got a map.
Also: location access, priming, allow, consent, camera, geolocation
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
/*map*/
.u-may { --w: 32rem; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: center; } .u-may .u-map { height: 344px; object-fit: cover; } .u-may .me { opacity: 0; } .u-may.yes .me { opacity: 1; transition: opacity .3s; } .u-may h3 { min-height: 2.2em; font-size: 1.625rem; } .u-may p { min-height: 4.2em; margin: 8px 0 14px; } .u-may .ask { display: grid; gap: 6px; } @media (max-width: 30rem) { .u-may { grid-template-columns: 1fr; gap: 14px; } .u-may .u-map { height: 150px; } .u-may p { min-height: 2.8em; } }
</style>
<section class="u-box u-may"><svg class="u-map" viewBox="100 0 172 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map"></svg><div><h3 role="status"></h3><p></p><div class="ask"></div></div></section>
<script>
/*town-js*/
const root = document.querySelector('.u-may'), map = root.querySelector('svg'), ask = root.querySelector('.ask'); map.innerHTML = `${town}<g class="me"><circle cx="168" cy="196" r="34" fill="#2f55e0" fill-opacity=".25"/><circle cx="168" cy="196" r="12" fill="#2f55e0" stroke="#fff" stroke-width="4"/></g>`; const say = (big, small, html, yes) => { root.classList.toggle('yes', !!yes); root.querySelector('h3').textContent = big; root.querySelector('p').textContent = small; ask.innerHTML = html; }, button = (t, main) => `<button type="button" class="u-btn ${main ? 'main' : ''}">${t}</button>`;
const start = () => say('Can we see where you are?', 'The map’ll start with you in the middle. We don’t write it down.', button('While I’ve got it open', 1) + button('Just this once') + button('No')), found = more => say('Found you. You’re on Mill Road', more, button('Ask me that again'), true);
// Call navigator.geolocation here. The browser asks its own question now, and they know why.
ask.addEventListener('click', event => { const t = event.target.textContent; if (t === 'While I’ve got it open') found('It’ll stop looking as soon as you shut it.'); else if (t === 'Just this once') found('We’ve looked once, and we won’t again.'); else if (t === 'Ask me that again') start(); else if (t === 'No') { say('That’s fine. Where shall we start?', 'A village or a postcode will do.', `<form><input class="u-input" aria-label="A place" value="Dent"></form>${button('Start there', 1)}`); ask.querySelector('input').focus({ preventScroll: true }); } else if (t === 'Start there') go(); }); const go = () => { const place = ask.querySelector('input').value.trim() || 'Dent'; say(`Here’s ${place}, then`, 'You can still say yes later. It’s in the corner of the map.', button('Ask me that again')); }; ask.addEventListener('submit', event => { event.preventDefault(); go(); }); start();
</script>
```

## Link checker
Where it really goes, before you press it.
> Build the "is this from the bank?" box for a building society whose customers get a lot of texts.
- Paste it in, and the part that matters is marked. That's who you'd really be visiting.
- The heading says that name, on its own.
- Then it says what's odd, one plain line for each trick it can spot.
- If there's nothing odd it says so, and says that isn't a promise.
Avoid: a traffic light, "malicious", opening the link to have a look.
Done: Bill didn't pay the parcel people.
Also: phishing, scam link, URL check, safe browsing, domain
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-link { --w: 31rem; } .u-link h3 { font-size: 1.75rem; overflow-wrap: anywhere; } .u-link .u-input { margin: 14px 0 8px; } .u-link .try { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-link .try .u-btn { --pad: 4px; } .u-link .url { margin: 14px 0; padding: 14px; min-height: 86px; font: 600 1.125rem/1.6 ui-monospace, Menlo, monospace; overflow-wrap: anywhere; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; } .u-link .url mark { display: inline-block; max-width: 100%; padding: 0 5px; font-weight: 800; color: #17191c; background: #f8b62b; border-radius: 4px; } .u-link li { padding: 9px 0; border-top: 1px solid; } .u-link ul { min-height: 92px; } @media (max-width: 26rem) { .u-link h3 { min-height: 2.2em; } }
</style>
<section class="u-box u-link"><h3 role="status"></h3><input class="u-input" aria-label="A link" placeholder="Paste a link" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="try" role="group" aria-label="Try one"><button type="button" class="u-btn">A text</button><button type="button" class="u-btn">An email</button><button type="button" class="u-btn">A leaflet</button></div><p class="url"></p><ul></ul></section>
<script>
const tries = ['https://millbank.unlockhelp.example/account', 'https://millbank.example@203.0.113.9/login', 'https://www.millbank.example/savings'], root = document.querySelector('.u-link'), field = root.querySelector('input'), show = (big, parts, lines) => { root.querySelector('h3').textContent = big; root.querySelector('.url').replaceChildren(...parts.map((t, i) => Object.assign(document.createElement(i === 1 ? 'mark' : 'span'), { textContent: t }))); root.querySelector('ul').innerHTML = lines.map(l => `<li>${l}</li>`).join(''); };
const check = () => { const text = field.value.trim(); let url; try { url = new URL(/^[a-z]+:\/\//i.test(text) ? text : `https://${text}`); } catch {} if (!url || !url.hostname.includes('.')) return show('Paste one in, and we’ll have a look', [text], ['That isn’t a link yet.']); const host = url.hostname, number = /^[\d.]+$/.test(host);
  // ponytail: knows .co.uk and its friends. Use the public suffix list if you need every country.
  const owner = number ? host : host.split('.').slice(/\.(co|org|gov|ac)\.uk$/.test(host) ? -3 : -2).join('.'), front = host.slice(0, -owner.length).replace(/\.$/, ''), at = text.lastIndexOf(owner), odd = [];
  if (url.username) odd.push('Everything before the @ is only there to fool you.'); if (number) odd.push('It’s a number, not a name. Banks have names.'); if (front && front !== 'www') odd.push('Anybody can put any name they like in front of the marked bit.'); if (host.includes('xn--')) odd.push('Some of those letters aren’t the letters they look like.'); if (url.protocol === 'http:') odd.push('It isn’t locked, so don’t type anything into it.'); if (!odd.length) odd.push('There’s nothing odd about it. That isn’t a promise.', 'If you’re not sure, ring the number on your card.'); show(`This goes to ${owner}`, at < 0 ? ['', owner, url.pathname] : [text.slice(0, at), owner, text.slice(at + owner.length)], odd); };
field.addEventListener('input', check); root.querySelector('.try').addEventListener('click', event => { const all = [...event.currentTarget.children], i = all.indexOf(event.target); if (i >= 0) { field.value = tries[i]; check(); } }); field.value = tries[0]; check();
</script>
```

## Privacy label
What's kept, on a label like the one on the jam.
> Build the privacy page for a jam company, because they already know how to do labels.
- It's a list of what's kept and for how long. That's nearly all of it.
- Each line opens, and the reason's one sentence.
- The big number's how many of your things get sold. It's nought.
- It says what it contains, the way food says nuts.
Avoid: 4,000 words, "we value your privacy", "partners".
Done: somebody read all of it, standing up.
Also: privacy policy, data use, privacy facts, data retention, disclosure
Stage: 640
```html
<style>
/*kit*/
.u-keep { --w: 20rem; padding: 12px 14px 14px; color: #17191c; background: #fffaf0; border: 3px solid #17191c; } .u-keep h3 { font-size: 2.25rem; letter-spacing: -.055em; } .u-keep .top { display: flex; align-items: flex-end; justify-content: space-between; margin-top: 4px; padding: 6px 0 10px; border-top: 1px solid; border-bottom: 14px solid; } .u-keep .top span { font-size: 1.375rem; line-height: 1.05; font-weight: 800; letter-spacing: -.03em; } .u-keep details { border-bottom: 1px solid; } .u-keep summary { display: flex; align-items: center; justify-content: space-between; min-height: 48px; font-weight: 700; list-style: none; cursor: pointer; } .u-keep summary::-webkit-details-marker { display: none; } .u-keep summary:focus-visible { outline: 3px solid #2f55e0; } .u-keep summary b { font-weight: 850; } .u-keep details p { padding: 0 0 12px; } .u-keep .last { padding-top: 10px; border-top: 7px solid; margin-top: -1px; }
</style>
<section class="u-box u-keep"><h3>What we keep</h3><p>For each person, till they leave</p><div class="top"><span>Things of yours<br>that we’ve sold</span><b class="u-big">0</b></div><details name="keep" open><summary>Name and address <b>Till you go</b></summary><p>So the jam gets to you. The courier sees it, and nobody else.</p></details><details name="keep"><summary>What you’ve bought <b>6 years</b></summary><p>The tax office wants it for six. Then it goes.</p></details><details name="keep"><summary>What you looked at <b>1 day</b></summary><p>To see if a page is broken. It hasn’t got your name on it.</p></details><details name="keep"><summary>Where you are <b>Never</b></summary><p>We don’t ask. You’re probably in the kitchen.</p></details><p class="last"><b>Contains: one cookie.</b> It remembers what’s in your basket. Made in a kitchen that also handles email.</p></section>
```

## Data download
All your things, in one box, to take away.
> Build the "give me my stuff" page for a photo account, for someone who might be leaving.
- Tick what you want and it goes in the box. You can see it sticking out.
- The heading's how big it is and how long it'll take to pack.
- It carries on without you, and it says how long the box'll wait.
- What's inside is in ordinary files. It says which.
Avoid: a request form, "up to 30 days", a file nothing can open.
Done: they've got nine thousand goats on a stick.
Also: export data, takeout, archive, GDPR, download everything
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-data-download { --w: 30rem; } .u-data-download h3 { min-height: 2.2em; font-size: 1.75rem; } .u-data-download svg { height: 176px; margin: 4px 0 8px; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; } .u-data-download .thing { translate: 0 60px; opacity: 0; transition: translate .3s cubic-bezier(.3, 1.4, .6, 1), opacity .1s; } .u-data-download .thing.in { translate: 0 0; opacity: 1; } .u-data-download .lid { opacity: 0; } .u-data-download.done :is(.thing.in, .flap) { opacity: 0; } .u-data-download.done .lid { opacity: 1; } .u-data-download li label { display: flex; align-items: center; gap: 12px; min-height: 48px; font-weight: 650; border-top: 1px solid; cursor: pointer; } .u-data-download li span { margin-left: auto; font-weight: 400; } .u-data-download .u-btn { width: 100%; margin-top: 10px; } @media (prefers-reduced-motion: reduce) { .u-data-download .thing { transition: none; } }
</style>
<section class="u-box u-data-download"><h3 role="status"></h3><svg viewBox="0 0 320 176" aria-hidden="true"><path class="flap" fill="#b9783a" d="M60 92h200v20H60z"/><g class="thing"><path fill="#fff" d="M74 30l54-9 11 72-54 9z"/><path fill="#8ecbf5" d="M82 37l40-7 6 40-40 7z"/><path fill="#16794a" d="M86 66l14-16 26 12 2 8-40 7z"/></g><g class="thing"><path fill="#c8dc4b" d="M142 18h56q9 0 9 9v30q0 9-9 9h-28l-16 18V66h-12q-9 0-9-9V27q0-9 9-9z"/><path d="M148 34h42M148 48h28"/></g><g class="thing"><path fill="#f2542d" d="M218 100q-22-32-22-46a22 22 0 0 1 44 0q0 14-22 46z"/><circle cx="218" cy="53" r="8" fill="#fff"/></g><path fill="#e0a35c" d="M52 104h216v66H52z"/><path class="flap" fill="#e0a35c" d="M52 104L22 128h30zM268 104l30 24h-30z"/><g class="lid"><path fill="#b9783a" d="M52 104l20-22h176l20 22z"/><path fill="#fffaf0" d="M142 82h36v52h-36z"/></g></svg><ul></ul><button type="button" class="u-btn main"></button></section>
<script>
const things = [['Photos', 'JPEG', 2100, true], ['Messages', 'Plain text', 40, true], ['Places', 'A spreadsheet', 3, false]], root = document.querySelector('.u-data-download'), list = root.querySelector('ul'), go = root.querySelector('button'), drawn = root.querySelectorAll('.thing'), size = mb => mb >= 1000 ? `${(mb / 1000).toFixed(1)} GB` : `${mb} MB`; let state = 'pick';
list.innerHTML = things.map(([name, kind, mb, on]) => `<li><label><input type="checkbox" class="u-tick" ${on ? 'checked' : ''}>${name}, ${kind[0].toLowerCase() === 'j' ? kind : kind.toLowerCase()}<span>${size(mb)}</span></label></li>`).join('');
const show = () => { const mb = things.reduce((a, t) => a + (t[3] ? t[2] : 0), 0), long = Math.max(1, Math.round(mb / 110)); drawn.forEach((g, i) => g.classList.toggle('in', things[i][3])); root.classList.toggle('done', state === 'done'); list.querySelectorAll('input').forEach(b => { b.disabled = state !== 'pick'; }); root.querySelector('h3').textContent = state === 'done' ? 'It’s packed. We’ll keep it till Friday' : state === 'busy' ? 'Packing it. You can go and do something else' : mb ? `${size(mb)}. It’ll take about ${long} minute${long > 1 ? 's' : ''} to pack` : 'There’s nothing in the box yet'; go.disabled = !mb || state === 'busy'; go.textContent = state === 'done' ? 'Pack another one' : state === 'busy' ? 'We’ll email you when it’s ready' : 'Pack it up'; };
list.addEventListener('change', event => { things[[...list.children].indexOf(event.target.closest('li'))][3] = event.target.checked; show(); }); go.addEventListener('click', () => { if (state === 'done') { state = 'pick'; return show(); } state = 'busy'; show(); setTimeout(() => { state = 'done'; show(); }, 2400); }); show();
</script>
```

## Close account
Shut it for a bit, or for good.
> Build the last page of a photo account, for people who are cross and people who are just tidy.
- There are two ways to go, side by side, and one of them's only a rest.
- Each says what happens to the photos, because that's what they're worried about.
- For good means a month from now. The date's in the heading and on the button.
- Straight afterwards, there's one button that undoes it.
Avoid: making them ring up, "we're sad to see you go", typing the word DELETE.
Done: they came back in a fortnight, and it was all there.
Also: delete account, deactivate, leave, remove account, erase
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-bye { --w: 32rem; } .u-bye h3 { min-height: 2.2em; font-size: 1.875rem; } .u-bye .ways { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 14px 0; } .u-bye label { position: relative; display: grid; align-content: start; gap: 6px; min-height: 154px; padding: 14px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; cursor: pointer; } .u-bye label:has(:checked) { background: var(--k); box-shadow: 0 5px #17191c; } .u-bye label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; } .u-bye input { position: absolute; opacity: 0; } .u-bye label b { font-size: 1.375rem; line-height: 1.05; font-weight: 850; letter-spacing: -.045em; } .u-bye label span { line-height: 1.3; } .u-bye .u-btn { width: 100%; min-height: 50px; } @media (max-width: 26rem) { .u-bye .ways { grid-template-columns: 1fr; } .u-bye label { min-height: 126px; } }
</style>
<section class="u-box u-bye"><h3 role="status"></h3><div class="ways" role="radiogroup" aria-label="How to close it"><label style="--k: #8ecbf5"><input type="radio" name="bye" value="rest" checked><b>Shut it for a bit</b><span>Nobody can see it. Your photos stay put, and it opens again when you sign in.</span></label><label style="--k: #f2542d"><input type="radio" name="bye" value="gone"><b>Get rid of it</b><span>It all goes: 9,214 photos and 61 albums. Take them with you first, if you want them.</span></label></div><button type="button" class="u-btn main"></button></section>
<script>
const root = document.querySelector('.u-bye'), go = root.querySelector('button'), ways = root.querySelector('.ways'), when = new Date(Date.now() + 30 * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }); let shut = false;
const show = () => { const gone = root.querySelector('input:checked').value === 'gone'; ways.hidden = shut; root.querySelector('h3').textContent = shut ? gone ? `It’s shut. It goes for good on ${when}` : 'It’s shut. It’ll be here when you want it' : gone ? `You’ve got till ${when} to change your mind` : 'It’ll all still be there when you come back'; go.textContent = shut ? 'Open it again' : gone ? `Shut it now, and delete it on ${when}` : 'Shut it for a bit'; go.classList.toggle('main', !shut); }; ways.addEventListener('change', show); go.addEventListener('click', () => { shut = !shut; show(); }); show();
</script>
```

## Lockout
Too many goes, and what to do while you wait.
> Build the "wrong password" screen for a shed-sharing club's website.
- Five goes are five keys on a rail. A wrong one takes a key away.
- It says how many are left before it matters, not after.
- When they're gone it's locked for half a minute, with the seconds going down.
- "I've forgotten it" is there the whole time, locked or not.
Avoid: "invalid credentials", locking them out with no warning, making them ring.
Done: they pressed forgotten at three keys.
Also: too many attempts, rate limit, brute force, account locked, retry
Stage: 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-tries h3 { min-height: 2.2em; font-size: 2rem; } .u-tries .rail { display: grid; grid-template-columns: repeat(5, 1fr); margin: 14px 0 18px; border-top: 9px solid var(--u-ink); } .u-tries svg { height: 84px; fill: #f8b62b; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; transform-origin: 50% 0; transition: opacity .25s, rotate .25s, translate .25s; } .u-tries .lost { opacity: 0; translate: 0 40px; rotate: 24deg; } .u-tries form { display: grid; grid-template-columns: 1fr auto; gap: 6px; } .u-tries form p { grid-column: 1 / -1; min-height: 1.4em; } .u-tries > .u-btn { width: 100%; margin-top: 12px; }
</style>
<section class="u-box u-tries"><h3 role="status"></h3><div class="rail" aria-hidden="true"></div><form><input class="u-input" type="password" aria-label="Password" autocomplete="off"><button class="u-btn main">Try it</button><p></p></form><button type="button" class="u-btn">I’ve forgotten it</button></section>
<script>
const root = document.querySelector('.u-tries'), title = root.querySelector('h3'), rail = root.querySelector('.rail'), form = root.querySelector('form'), field = form.querySelector('input'), note = form.querySelector('p'), words = ['No', 'One', 'Two', 'Three', 'Four', 'Five']; let left = 3, wait = 0, timer;
rail.innerHTML = '<svg viewBox="0 0 50 84"><path d="M25 0v12" stroke-width="4"/><circle cx="25" cy="25" r="14"/><circle cx="25" cy="20" r="4" fill="#17191c" stroke="none"/><path d="M21 39h8v40h-8zM29 60h9v7h-9zM29 72h7v7h-7z"/></svg>'.repeat(5);
const show = () => { [...rail.children].forEach((k, i) => k.classList.toggle('lost', i >= left)); field.disabled = form.querySelector('button').disabled = !left; title.textContent = left ? `${words[left]} ${left > 1 ? 'goes' : 'go'} left, then it locks for a bit` : `It’s locked. Try again in ${wait} second${wait === 1 ? '' : 's'}`; }, say = text => { note.textContent = text; };
form.addEventListener('submit', event => { event.preventDefault(); if (!left) return; if (field.value === 'goat') { left = 5; show(); title.textContent = 'You’re in. Mind the lawnmower'; say(''); return; } left--; field.value = ''; say(left > 1 ? 'That’s not it. It’s “goat”, in case you’re stuck.' : left ? 'Still not it. It really is “goat”.' : 'If that wasn’t you, somebody’s guessing.'); if (!left) { wait = 30; timer = setInterval(() => { if (--wait < 1) { clearInterval(timer); left = 5; say('Go on, then.'); } show(); }, 1000); } show(); if (left) field.focus(); }); root.querySelector(':scope > .u-btn').addEventListener('click', () => { clearInterval(timer); left = 5; show(); title.textContent = 'We’ve sent you a link. It’s good for an hour'; say('It’s from sheds@dent.example.'); }); say('Is caps lock on?'); show();
</script>
```

## Trusted contact
Somebody who can get you back in.
> Build the "who'd you ring?" setting for an account that's got twenty years of photos in it.
- You pick a person, and the heading says what you've just agreed to.
- You decide how long they've got to wait, so you've time to say no.
- It's drawn out in three steps: they ask, we tell you, then they're in.
- What they can't do is written as clearly as what they can.
Avoid: "legacy delegate", sending them an email before you've finished, one tick box.
Done: it's Ruth, after three days, and Ruth knows.
Also: account recovery, emergency contact, legacy contact, delegate, next of kin
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-trust { --w: 30rem; } .u-trust h3 { min-height: 2.2em; font-size: 1.75rem; } .u-trust .faces { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 14px 0 10px; } .u-trust .faces button { padding: 8px 4px; font: 700 1rem/1.2 var(--u-font); color: inherit; background: none; border: 2px solid transparent; border-radius: 12px; cursor: pointer; } .u-trust .faces img { display: block; width: 100%; max-width: 74px; height: auto; margin: 0 auto 5px; border: 2px solid #17191c; border-radius: 50%; } .u-trust .faces [aria-pressed="true"] { color: #17191c; background: #f8b62b; border-color: #17191c; } .u-trust .faces button:focus-visible { outline: 3px solid var(--u-accent); } .u-trust .wait { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .u-trust .wait .u-btn { --pad: 4px; } .u-trust ol { margin: 16px 0 10px; } .u-trust li { position: relative; padding: 0 0 13px 32px; line-height: 1.3; } .u-trust li::before { content: ""; position: absolute; left: 0; top: 2px; width: 18px; height: 18px; background: #fffaf0; border: 2px solid #17191c; border-radius: 50%; } .u-trust li:last-child::before { background: #c8dc4b; } .u-trust li + li::after { content: ""; position: absolute; left: 8px; bottom: calc(100% - 3px); height: 16px; width: 2px; background: var(--u-ink); }
</style>
<section class="u-box u-trust"><h3 role="status"></h3><div class="faces"></div><div class="wait"><button type="button" class="u-btn">One day</button><button type="button" class="u-btn">Three days</button><button type="button" class="u-btn">Two weeks</button></div><ol></ol><p>They can’t read your messages, and they can’t spend anything.</p></section>
<script>
/*face-js*/
const people = [['Ruth', 1], ['Bill', 3], ['Ola', 2], ['Ines', 5]], root = document.querySelector('.u-trust'), faces = root.querySelector('.faces'), wait = root.querySelector('.wait'); let who = 0, long = 1;
faces.innerHTML = people.map(([name, n]) => `<button type="button"><img src="${face(n)}" alt="" width="74" height="74">${name}</button>`).join(''); const show = () => { const name = people[who][0], time = wait.children[long].textContent.toLowerCase(); root.querySelector('h3').textContent = `${name} can let you back in, after ${time}`; root.querySelector('ol').innerHTML = [`${name} asks us to open it.`, `We tell you, every ${long ? 'day' : 'hour'}. Say no and it stops there.`, `If we’ve heard nothing for ${time}, ${name} gets the photos.`].map(t => `<li>${t}</li>`).join(''); [...faces.children].forEach((b, i) => { b.ariaPressed = i === who; }); [...wait.children].forEach((b, i) => { b.ariaPressed = i === long; }); };
faces.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { who = [...faces.children].indexOf(b); show(); } }); wait.addEventListener('click', event => { const i = [...wait.children].indexOf(event.target); if (i >= 0) { long = i; show(); } }); show();
</script>
```

## Emergency button
Hold it, and people come.
> Build the help button for people who walk home from the late bus on their own.
- It takes three seconds of holding, so a pocket can't do it.
- Then there are five more to stop it. Stop is the biggest thing on the screen.
- It says who's been told, and who's answered.
- If you can't hold a button down, there's one you just press.
Avoid: a small red icon in a menu, sending it with no way back, a siren.
Done: it was a false alarm, and Ruth put the kettle on.
Also: SOS, panic button, help, personal safety, alert contacts
Stage: 600
```html
<style>
/*kit*/
/*btn*/
.u-help { text-align: center; } .u-help h3 { min-height: 2.2em; font-size: 2rem; } .u-help .big { position: relative; display: grid; place-items: center; width: 244px; height: 244px; margin: 14px auto; padding: 0; font: 850 3rem/1 var(--u-font); letter-spacing: -.05em; color: #17191c; background: none; border: 0; border-radius: 50%; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; } .u-help .big svg { position: absolute; inset: 0; rotate: -90deg; } .u-help .big circle { fill: none; stroke-width: 20; } .u-help .big span { display: grid; place-items: center; width: 186px; height: 186px; background: #f2542d; border: 3px solid #17191c; border-radius: 50%; box-shadow: 0 9px #17191c; } .u-help .big:active span { translate: 0 7px; box-shadow: 0 2px #17191c; } .u-help .big:focus-visible { outline: 3px solid var(--u-accent); } .u-help.stop .big span { background: #fffaf0; } .u-help.sent .big span { background: #c8dc4b; } .u-help p { min-height: 2.8em; text-wrap: balance; } .u-help .u-btn { width: 100%; margin-top: 10px; }
</style>
<section class="u-box u-help"><h3 role="status"></h3><button type="button" class="big"><svg viewBox="0 0 244 244" aria-hidden="true"><circle cx="122" cy="122" r="110" stroke="#17191c" stroke-opacity=".14"/><circle class="ring" cx="122" cy="122" r="110" pathLength="1" stroke="#17191c" stroke-dasharray="0 2"/></svg><span></span></button><p></p><button type="button" class="u-btn"></button></section>
<script>
const root = document.querySelector('.u-help'), big = root.querySelector('.big'), other = root.querySelector('.u-btn'), ring = root.querySelector('.ring'); let mode, began, frame, timer;
const fill = n => ring.setAttribute('stroke-dasharray', `${n} 2`), say = (state, title, face, text, button) => { mode = state; root.className = `u-box u-help ${state}`; root.querySelector('h3').textContent = title; big.querySelector('span').textContent = face; root.querySelector('p').textContent = text; other.textContent = button; }, stopAll = () => { cancelAnimationFrame(frame); clearInterval(timer); };
const start = () => { stopAll(); fill(0); say('', 'Hold it for three seconds', 'Help', 'Ruth, Bill and Ola get told where you are.', 'I can’t hold it. Just press'); }, count = () => { stopAll(); let n = 5; fill(1); say('stop', 'Telling them in five seconds', 'Stop', 'Press it if you’re all right.', 'Tell them now'); timer = setInterval(() => { n--; fill(n / 5); if (n) root.querySelector('h3').textContent = `Telling them in ${['', 'one second', 'two seconds', 'three seconds', 'four seconds'][n]}`; else send(); }, 1000); }, send = () => { stopAll(); fill(1); say('sent', 'They all know where you are', 'Told', 'Mill Road, by the bus stop. Stay in the light.', 'I’m all right now'); timer = setTimeout(() => { root.querySelector('h3').textContent = 'Ruth’s answered, and is on the way'; }, 2200); };
const hold = () => { if (mode !== '' || began) return; began = performance.now(); const step = now => { const t = (now - began) / 3000; fill(Math.min(1, t)); if (t < 1) frame = requestAnimationFrame(step); else { began = 0; big.dataset.held = 1; count(); } }; frame = requestAnimationFrame(step); }, let_go = () => { if (began) { began = 0; start(); } };
big.addEventListener('pointerdown', hold); for (const type of ['pointerup', 'pointercancel', 'pointerleave', 'keyup', 'blur']) big.addEventListener(type, let_go); big.addEventListener('keydown', event => { if (event.key === ' ' || event.key === 'Enter') { if (mode === '') { event.preventDefault(); hold(); } } }); big.addEventListener('click', () => { if (big.dataset.held) return delete big.dataset.held; if (mode === 'stop') start(); }); other.addEventListener('click', () => ({ '': count, stop: send, sent: start })[mode]()); start();
</script>
```

## One-time secret
It opens once, and then it isn't there.
> Build the "send me the door code" page for people who'd otherwise put it in an email.
- It's a sealed envelope. It says who it's from and that it only opens once.
- Open it and the note comes out, with the time it's got left running down.
- When it's gone it's gone, and it says so.
- Then you can write one back. It gets sealed the same way.
Avoid: showing it in the preview, "self-destructing", a link that works twice.
Done: the code's not in anybody's inbox.
Also: burn after reading, share password, disappearing note, expiring link
Stage: 600
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-once h3 { min-height: 2.2em; font-size: 1.75rem; } .u-once .post { position: relative; height: 236px; margin: 14px 0; } .u-once .back, .u-once .front, .u-once .flap { position: absolute; left: 0; right: 0; bottom: 0; } .u-once .post svg { position: absolute; left: 0; bottom: 0; stroke: #17191c; stroke-width: 3; stroke-linejoin: round; } .u-once .flap { transform-origin: 50% 28px; transition: scale .25s; } .u-once .open .flap { scale: 1 -1; } .u-once .note { position: absolute; left: 22px; right: 22px; bottom: 12px; display: grid; align-content: start; height: 132px; padding: 14px; font-size: 1.125rem; line-height: 1.3; font-weight: 700; overflow: hidden; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 4px; transition: translate .4s .15s, opacity .4s; visibility: hidden; } .u-once .open .note { translate: 0 -88px; visibility: visible; } .u-once .gone .note { translate: 0 -150px; opacity: 0; } .u-once .note::before { content: ""; height: 7px; margin: -14px -14px 11px; background: #f2542d; transform-origin: 0 0; scale: var(--left, 1) 1; } .u-once .seal { opacity: 1; } .u-once .open .seal { opacity: 0; } .u-once form { display: grid; gap: 8px; } .u-once textarea { height: 96px; padding-top: 10px; resize: none; } .u-once .u-btn { width: 100%; } @media (prefers-reduced-motion: reduce) { .u-once .post * { transition: none; } }
</style>
<section class="u-box u-once"><h3 role="status"></h3><div class="post"><svg class="back" viewBox="0 0 320 170" aria-hidden="true"><path fill="#b9783a" d="M3 24h314v143H3z"/></svg><p class="note"></p><svg class="front" viewBox="0 0 320 170" aria-hidden="true"><path fill="#e0a35c" d="M3 24l157 84 157-84v143H3z"/></svg><svg class="flap" viewBox="0 0 320 170" aria-hidden="true"><path fill="#e9b777" d="M3 24h314L160 122z"/><circle class="seal" cx="160" cy="112" r="21" fill="#f2542d"/></svg></div><button type="button" class="u-btn main">Open it</button><form hidden><textarea class="u-input" maxlength="90" aria-label="Your secret" placeholder="Write one back"></textarea><button class="u-btn main">Seal it</button></form></section>
<script>
const root = document.querySelector('.u-once'), title = root.querySelector('h3'), post = root.querySelector('.post'), note = root.querySelector('.note'), open = root.querySelector(':scope > .u-btn'), form = root.querySelector('form'), field = form.querySelector('textarea'); let secret = 'It’s 4719. If it sticks, lift the handle and swear.';
open.addEventListener('click', () => { note.textContent = secret; secret = ''; post.className = 'post open'; title.textContent = 'Read it now. You’ve got 15 seconds'; open.disabled = true; let left = 15; note.style.setProperty('--left', 1); const timer = setInterval(() => { left--; note.style.setProperty('--left', left / 15); if (left > 0) title.textContent = `Read it now. You’ve got ${left} second${left > 1 ? 's' : ''}`; else { clearInterval(timer); post.className = 'post open gone'; title.textContent = 'It’s gone, and it won’t open again'; note.textContent = ''; open.hidden = true; form.hidden = false; } }, 1000); });
const shut = text => { title.textContent = text; post.className = 'post'; open.hidden = false; open.disabled = false; form.hidden = true; }; form.addEventListener('submit', event => { event.preventDefault(); secret = field.value.trim(); if (!secret) return field.focus(); field.value = ''; shut('It’s sealed. Not even you can peek'); }); shut('From Marnie. It only opens once');
</script>
```

## Picture sign-in
Three pictures, in your own order.
> Build the sign-in for five-year-olds who share the tablets in a reception class.
- You press your own three pictures in order. There's nothing to read or type.
- The pictures swap places each time, so watching somebody's finger doesn't help.
- What you've pressed shows as blobs, and you can rub the last one out.
- Getting it wrong isn't red. The second time, it offers a grown-up.
Avoid: capital letters and a number, a lock-out, a sad face.
Done: they're all in before the register's finished.
Also: picture password, child login, pre-reader, visual password, kids' sign in
Stage: 620
```html
<style>
/*kit*/
/*btn*/
.u-pic-sign-in { --w: 21rem; text-align: center; } .u-pic-sign-in header { display: flex; align-items: center; justify-content: center; gap: 12px; text-align: left; } .u-pic-sign-in header img { width: 56px; border: 2px solid #17191c; border-radius: 50%; } .u-pic-sign-in header p { min-height: 1.4em; } .u-pic-sign-in .blobs { display: flex; justify-content: center; gap: 10px; margin: 16px 0; } .u-pic-sign-in .blobs i { width: 46px; height: 46px; background: #fff; border: 2px dashed #17191c; border-radius: 12px; } .u-pic-sign-in .blobs i.on { background: #17191c; border-style: solid; border-radius: 50%; } .u-pic-sign-in .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .u-pic-sign-in .grid button { padding: 11%; background: #fff; border: 2px solid #17191c; border-radius: 14px; box-shadow: 0 4px #17191c; cursor: pointer; } .u-pic-sign-in .grid button:active { translate: 0 4px; box-shadow: none; } .u-pic-sign-in .grid button:focus-visible { outline: 4px solid #2f55e0; outline-offset: 2px; } .u-pic-sign-in footer { display: flex; justify-content: center; gap: 8px; min-height: 44px; margin-top: 16px; }
</style>
<section class="u-box u-pic-sign-in"><header><img alt="" class="me"><div><h3 role="status">Hello, Priya</h3><p>Which are your three?</p></div></header><div class="blobs" role="img"></div><div class="grid"></div><footer></footer></section>
<script>
/*face-js*/
const pictures = { snail: '<path fill="#e3ad82" d="M5 54q-2-9 8-9h26q8-2 8-12V22q0-5 5-5t6 6v12q0 19-16 19z"/><path d="M50 17l-3-9M56 18l4-8"/><circle cx="26" cy="33" r="18" fill="#f2542d"/><path fill="none" d="M26 33q4-3 6 2 1 8-7 8-10 0-10-11 1-12 13-12"/>', kite: '<path fill="#2f55e0" d="M34 4l19 21-19 27-19-27z"/><path fill="#8ecbf5" d="M34 4l19 21H34zM34 25v27L15 25z"/><path fill="none" d="M34 52q-9 3-5 6t-6 4"/>', boat: '<path fill="#fff" d="M30 6v34H9z"/><path fill="#f8b62b" d="M35 12v28h20z"/><path fill="#7b1832" d="M4 45h56L49 58H15z"/>', cake: '<path fill="#f2c9a5" d="M8 30h48v26H8z"/><path fill="#f78fb3" d="M8 30q0-9 9-9h30q9 0 9 9v7q-4 6-8 0-4 6-8 0-4 6-8 0-4 6-8 0-4 6-8 0-4 6-8 0z"/><path d="M8 47h48"/><circle cx="32" cy="14" r="6" fill="#b0300c"/>', star: '<path fill="#f8b62b" d="m32 4 8 19 20 2-15 14 4 20-17-10-17 10 4-20L4 25l20-2z"/>', drum: '<path fill="#f2542d" d="M8 26h48v24q-24 14-48 0z"/><ellipse cx="32" cy="26" rx="24" ry="9" fill="#fff"/><path fill="none" d="m8 48 10-15 10 21 10-1 9-20 9 15"/><path stroke-width="4" d="M20 22 8 6M44 22 56 6"/>', leaf: '<path fill="#16794a" d="M56 6Q14 4 10 34q-1 18 14 20Q56 52 56 6z"/><path fill="none" stroke="#c8dc4b" d="M46 16 20 44"/><path d="M20 44 6 59"/>', hat: '<path fill="#8ecbf5" d="M12 42q0-28 20-28t20 28z"/><path fill="#fff" d="M7 42h50v13H7z"/><circle cx="32" cy="10" r="7" fill="#fff"/><path d="M22 20v20M32 17v23M42 20v20"/>', key: '<path fill="#c8dc4b" fill-rule="evenodd" d="M20 6a16 16 0 1 0 12 26l22 22 6-6-5-5 4-4-6-6-4 4-13-13A16 16 0 0 0 20 6zm0 10a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/>' };
const root = document.querySelector('.u-pic-sign-in'), [grid, blobs, foot, title, text] = ['.grid', '.blobs', 'footer', 'h3', 'header p'].map(q => root.querySelector(q)), hers = 'snail,kite,cake'; let pressed = [], wrong = 0, inside = false; root.querySelector('.me').src = face(7);
const mix = () => { const names = Object.keys(pictures); for (let i = names.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [names[i], names[j]] = [names[j], names[i]]; } grid.innerHTML = names.map(n => `<button type="button" data-n="${n}" aria-label="${n[0].toUpperCase() + n.slice(1)}"><svg viewBox="0 0 64 64" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${pictures[n]}</svg></button>`).join(''); };
const show = () => { blobs.innerHTML = [0, 1, 2].map(i => `<i class="${i < pressed.length || inside ? 'on' : ''}"></i>`).join(''); blobs.ariaLabel = `${pressed.length} of 3 pressed`; grid.hidden = inside; foot.innerHTML = inside ? '<button type="button" class="u-btn" data-do="out">Finished</button>' : pressed.length ? '<button type="button" class="u-btn" data-do="rub">Rub one out</button>' : wrong > 1 ? '<button type="button" class="u-btn" data-do="help">Ask a grown-up</button>' : ''; };
grid.addEventListener('click', event => { const n = event.target.closest('button')?.dataset.n; if (!n) return; pressed.push(n); if (pressed.length === 3) { if (pressed.join() === hers) { inside = true; title.textContent = 'In you come, Priya'; text.textContent = 'Your tortoise is where you left it.'; } else { wrong++; title.textContent = 'Not those'; text.textContent = 'Have another go.'; mix(); } pressed = []; } show(); });
foot.addEventListener('click', event => { const what = event.target.dataset.do; if (what === 'rub') pressed.pop(); else if (what === 'help') { title.textContent = 'Grown-ups only'; text.textContent = 'It’s snail, kite, cake.'; } else if (what === 'out') { inside = false; wrong = 0; title.textContent = 'Hello, Priya'; text.textContent = 'Which are your three?'; mix(); } else return; show(); }); mix(); show();
</script>
```
