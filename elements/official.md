---
title: Official forms
order: 17
group: Accounts and forms
intro: The parts of forms from councils, clinics and governments, written so people can finish them.
ink: green
cover: ballot-paper 580
---

## Full name
One box for all of it, and one for what to call them.
> Build the name page of a passport renewal form.
- One box takes any name there is: long, short, one word, or not in English letters.
- It shows you where to copy it from, and your name turns up there as you type.
- It asks what people call you, so the letter doesn't start "Dear O Brandt".
- It never says your name's wrong.
Avoid: first name and surname, "Title" with twelve choices, "invalid characters".
Done: Mr O'Neill-Achebe gets a letter to Mr O'Neill-Achebe.
Also: name field, first name, last name, surname, preferred name
Stage: 560
```html
<style>
/*kit*/
/*field*/
.u-named .pass { display: grid; grid-template-columns: 74px 1fr; gap: 12px; margin-bottom: 18px; padding: 12px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 12px; } .u-named .pass img { width: 74px; height: 92px; object-fit: cover; border: 2px solid #17191c; border-radius: 6px; } .u-named .pass div { min-width: 0; line-height: 1.2; } .u-named .pass b { display: grid; align-items: center; min-height: 46px; margin: 1px 0 6px; padding: 5px 7px; font-size: 1.1875rem; line-height: 1.1; letter-spacing: -.02em; overflow-wrap: anywhere; background: #f8b62b; border-radius: 5px; } .u-named .u-field + .u-field { margin-top: 14px; } .u-named > p { margin-top: 14px; font-weight: 650; }
</style>
<section class="u-box u-named"><div class="pass" aria-hidden="true"><img alt=""><div>Name<b></b>Born 11 May 1984</div></div><label class="u-field"><span class="u-label">Your full name</span><span class="u-hint">All of it, the way it is on your passport</span><input class="u-input" value="Olabisi Brandt" autocomplete="name" spellcheck="false"></label><label class="u-field"><span class="u-label">What do people call you?</span><input class="u-input" value="Ola" autocomplete="nickname" spellcheck="false"></label><p role="status"></p></section>
<script>
/*face-js*/
const root = document.querySelector('.u-named'), [full, short] = root.querySelectorAll('input'); root.querySelector('img').src = face(2);
const show = () => { root.querySelector('b').textContent = full.value.trim() || 'It goes here'; root.querySelector('[role="status"]').textContent = `Our letters will say “Dear ${short.value.trim() || full.value.trim() || 'you'}”.`; }; root.addEventListener('input', show); show();
</script>
```

## Date of birth
Three boxes. You know it, so you just type it.
> Build the "when were you born?" page of a clinic's form.
- Day, month and year, each as wide as what goes in it.
- "3", "03" and "march" are all March.
- It says the weekday and your age back to you, so you can hear if it's wrong.
- If there's no such day, it tells you what's wrong with it.
Avoid: a calendar you have to go back 500 months in, a wheel of years, "DD/MM/YYYY".
Done: somebody born in 1938 does it in four seconds.
Also: birthday, DOB, memorable date
Stage: 440
```html
<style>
/*kit*/
/*field*/
.u-born h3 { font-size: 1.75rem; } .u-born .three { display: flex; gap: 10px; margin: 8px 0 14px; } .u-born .u-field { width: auto; } .u-born .u-input { width: 4.2rem; height: 58px; font-size: 1.5rem; font-weight: 700; letter-spacing: -.02em; } .u-born .u-field:nth-child(2) .u-input { width: 5.6rem; } .u-born .u-field:last-child .u-input { width: 6rem; } .u-born .say { display: grid; align-items: center; min-height: 3.4em; padding: 12px 14px; font-size: 1.0625rem; font-weight: 650; line-height: 1.3; color: #17191c; background: #c8dc4b; border: 2px solid #17191c; border-radius: 10px; } .u-born .say.bad { background: #fff; }
</style>
<section class="u-box u-born" role="group" aria-labelledby="u-born"><h3 id="u-born">When were you born?</h3><p>Like this: 27 3 1983</p><div class="three"><label class="u-field"><span class="u-label">Day</span><input class="u-input" value="11" inputmode="numeric" maxlength="2" autocomplete="bday-day"></label><label class="u-field"><span class="u-label">Month</span><input class="u-input" value="may" maxlength="9" autocomplete="bday-month" autocapitalize="none"></label><label class="u-field"><span class="u-label">Year</span><input class="u-input" value="1984" inputmode="numeric" maxlength="4" autocomplete="bday-year"></label></div><p class="say" role="status"></p></section>
<script>
const root = document.querySelector('.u-born'), [day, month, year] = root.querySelectorAll('input'), say = root.querySelector('.say'), names = Array.from({ length: 12 }, (_, i) => new Date(2000, i).toLocaleDateString('en-GB', { month: 'long' }));
const show = () => { const d = +day.value, typed = month.value.trim().toLowerCase(), m = +typed || (typed.length > 2 ? names.findIndex(n => n.toLowerCase().startsWith(typed)) + 1 : 0), y = +year.value, now = new Date(), date = new Date(y, m - 1, d), days = new Date(y || 2000, m, 0).getDate(); let age = now.getFullYear() - y; if (now < new Date(now.getFullYear(), m - 1, d)) age--; const wrong = !day.value || !typed ? 'A day, a month and a year, please' : m < 1 || m > 12 ? 'We don’t know that month' : d < 1 || d > days ? `There are only ${days} days in ${names[m - 1]}` : year.value.length < 4 ? 'All four numbers of the year' : date > now ? 'That hasn’t happened yet' : age > 120 ? `That’d make you ${age}. Is it right?` : ''; say.classList.toggle('bad', !!wrong); say.textContent = wrong || `A ${date.toLocaleDateString('en-GB', { weekday: 'long' })}. That makes you ${age}.`; }; root.addEventListener('input', show); show();
</script>
```

## ID number
Shows you where to look for it.
> Build the National Insurance number page of a form for a new job.
- There's a picture of where it's written, with a ring round it.
- You can type it any way you like. It puts the spaces in.
- While you're typing it says what's left, not that you're wrong.
- If something's off, it says which bit: "it starts with two letters".
Avoid: "Invalid format", nine separate boxes, making people guess where it is.
Done: they stop ringing their mum to ask.
Also: national insurance, social security number, tax number, passport number
Stage: half 560
```html
<style>
/*kit*/
/*field*/
.u-nino { --w: 29rem; } .u-nino .slip { margin: 0 0 18px; } .u-nino text { font: 600 17px var(--u-font); fill: #17191c; } .u-nino .u-field { width: 100%; } .u-nino .u-input { height: 60px; font-size: 1.75rem; font-weight: 750; letter-spacing: .01em; } .u-nino p { min-height: 1.4em; margin-top: 10px; font-weight: 650; }
</style>
<section class="u-box u-nino"><svg class="slip" viewBox="0 0 400 176" role="img" aria-label="On a payslip, it’s near the top, on the right" stroke-linejoin="round"><path fill="#fffaf0" stroke="#17191c" stroke-width="2" d="M4 12h392v150l-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9L4 162z"/><text x="20" y="42" style="font-weight: 800">Mill Road Bakery</text><path stroke="#17191c" stroke-width="2" d="M20 58h360"/><g fill="#cfd4da"><path d="M20 76h90v11H20zM20 100h128v11H20zM20 124h74v11H20zM320 126h60v11h-60z"/></g><text x="376" y="88" text-anchor="end" style="font-weight: 800">QQ 12 34 56 C</text><path fill="none" stroke="#f2542d" stroke-width="5" stroke-linecap="round" d="M238 84c-4-24 60-26 90-24s70 6 62 26-60 18-92 18-58-6-58-24"/><text x="186" y="88" text-anchor="end" style="font-weight: 800; fill: #b0300c">It’s here</text><path fill="none" stroke="#f2542d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M194 82h32M217 74l9 8-9 8"/></svg><label class="u-field"><span class="u-label">Your National Insurance number</span><input class="u-input" value="QQ 12 34 5" spellcheck="false" autocomplete="off" autocapitalize="characters"></label><p role="status"></p></section>
<script>
const root = document.querySelector('.u-nino'), field = root.querySelector('input'), say = root.querySelector('p');
const show = () => { const raw = field.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 9), n = raw.length, end = field.selectionStart === field.value.length; const text = [raw.slice(0, 2), raw.slice(2, 4), raw.slice(4, 6), raw.slice(6, 8), raw.slice(8)].filter(Boolean).join(' '); if (text !== field.value) { field.value = text; if (end) field.setSelectionRange(text.length, text.length); } say.textContent = /\d/.test(raw.slice(0, 2)) ? 'It starts with two letters.' : /[A-Z]/.test(raw.slice(2, 8)) ? 'After the two letters it’s six numbers.' : n === 9 && !/[ABCD]/.test(raw[8]) ? 'The last one’s an A, B, C or D.' : n === 9 ? 'That’s all of it. Thank you.' : n < 2 ? 'Two letters first.' : n < 8 ? `${['', 'One more number', 'Two more numbers', 'Three more numbers', 'Four more numbers', 'Five more numbers', 'Six numbers'][8 - n]}, then a letter.` : 'Just the last letter.'; }; field.addEventListener('input', show); show();
</script>
```

## Address history
Five years of homes on one line, so you can see what's missing.
> Build the "where have you lived?" page for a job at a school.
- Five years drawn as a bar, with a colour for every home.
- A gap's striped, and the heading asks about it by its months.
- You fill the gap in right there. It already knows the dates.
- When there aren't any gaps left, it says so.
Avoid: "Address line 1" five times, an error at the end that says "dates must be continuous".
Done: they remember the summer on Ola's sofa.
Also: previous addresses, five years, background check, address timeline, gaps
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-homes { --w: 31rem; } .u-homes h3 { min-height: 2.2em; font-size: 1.75rem; } .u-homes .bar { height: 78px; margin: 10px 0 2px; } .u-homes .years { display: flex; justify-content: space-between; font-weight: 700; } .u-homes ul { margin-top: 12px; } .u-homes li { display: grid; grid-template-columns: 22px 1fr; gap: 2px 12px; align-items: center; padding: 10px 0; border-top: 1px solid #17191c; } .u-homes li i { width: 22px; height: 22px; background: var(--k); border: 2px solid #17191c; border-radius: 6px; } .u-homes li b { line-height: 1.2; } .u-homes li span { grid-column: 2; line-height: 1.25; } .u-homes form { grid-column: 2; display: flex; gap: 8px; margin-top: 6px; } .u-homes .u-input { flex: 1; min-width: 0; }
</style>
<section class="u-box u-homes"><h3 role="status"></h3><svg class="bar" viewBox="0 0 600 78" preserveAspectRatio="none" aria-hidden="true"></svg><p class="years" aria-hidden="true"><span>2021</span><span>Now</span></p><ul></ul></section>
<script>
const homes = [{ at: '14 Mill Road, Dent', from: 36, to: 60, k: '#c8dc4b' }, { at: '', from: 33, to: 36, k: '#fff' }, { at: 'Tannery Yard, Leeds', from: 15, to: 33, k: '#8ecbf5' }, { at: 'Mum’s', from: 0, to: 15, k: '#f78fb3' }], root = document.querySelector('.u-homes'), month = i => new Date(2021, 11 + i).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
const show = () => { const gap = homes.find(h => !h.at); root.querySelector('h3').textContent = gap ? `Where were you from ${month(gap.from).split(' ')[0]} to ${month(gap.to)}?` : 'That’s all five years. No gaps'; root.querySelector('.bar').innerHTML = homes.map(h => { const x = h.from * 10, w = (h.to - h.from) * 10; return `<rect x="${x + 1}" y="1" width="${w - 2}" height="76" fill="${h.k}" stroke="#17191c" stroke-width="2" vector-effect="non-scaling-stroke"/>${h.at ? '' : `<path stroke="#f2542d" stroke-width="3" vector-effect="non-scaling-stroke" d="${Array.from({ length: 4 }, (_, i) => `M${x + 2} ${19 + i * 18}L${x + w - 2} ${5 + i * 18}`).join('')}"/>`}`; }).join(''); root.querySelector('ul').innerHTML = homes.map(h => `<li><i style="--k: ${h.k}"></i><b>${h.at || 'Somewhere'}</b><span>${month(h.from)} to ${h.to === 60 ? 'now' : month(h.to)}</span>${h.at ? '' : '<form><input class="u-input" aria-label="Where you lived" placeholder="A sofa counts" autocomplete="street-address" required maxlength="40"><button class="u-btn main">Add it</button></form>'}</li>`).join(''); };
root.addEventListener('submit', event => { event.preventDefault(); const gap = homes.find(h => !h.at); gap.at = event.target[0].value.trim().replace(/[<&]/g, '') || 'Somewhere else'; gap.k = '#f8b62b'; show(); }); show();
</script>
```

## Yes or no with more
Only asks the next thing if there is a next thing.
> Build the "anybody else got a key?" question for a home insurance form.
- Yes and no are big, and next to each other.
- "Yes" opens a second question right under it, joined on with a line.
- "No" puts it away again, but remembers what you wrote in case you change your mind.
- What's hidden isn't sent.
Avoid: "If yes, please give details", a box that's always there, a new page for one question.
Done: people who say no never see the rest.
Also: conditional question, reveal, follow-up, show and hide, radio
Stage: 480
```html
<style>
/*kit*/
/*field*/
.u-yes-no h3 { font-size: 1.75rem; } .u-yes-no .two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 14px; } .u-yes-no .two label { position: relative; display: grid; place-items: center; height: 64px; font-size: 1.375rem; font-weight: 800; letter-spacing: -.03em; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; cursor: pointer; } .u-yes-no .two input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; } .u-yes-no .two label:has(:checked) { background: #f8b62b; } .u-yes-no .two label:has(:focus-visible) { outline: 3px solid #17191c; outline-offset: 3px; } .u-yes-no .more { position: relative; display: grid; gap: 14px; margin: 0 0 0 calc(25% - 4px); padding: 20px 0 4px 18px; border: 0 solid #17191c; border-left-width: 3px; } .u-yes-no .none { margin-top: 18px; font-weight: 650; }
</style>
<section class="u-box u-yes-no"><h3 id="u-yes-no">Has anybody else got a key?</h3><div class="two" role="radiogroup" aria-labelledby="u-yes-no"><label><input type="radio" name="u-key" value="yes" checked aria-controls="u-yes-no-more">Yes</label><label><input type="radio" name="u-key" value="no">No</label></div><fieldset class="more" id="u-yes-no-more" aria-label="Who’s got a key"><label class="u-field"><span class="u-label">Who?</span><input class="u-input" value="Marnie, next door" autocomplete="off"></label><label class="u-field"><span class="u-label">What for?</span><input class="u-input" placeholder="To feed the cat" autocomplete="off"></label></fieldset><p class="none" role="status"></p></section>
<script>
const root = document.querySelector('.u-yes-no'), more = root.querySelector('.more'), show = () => { const yes = root.querySelector('[value="yes"]').checked; more.hidden = more.disabled = !yes; root.querySelector('.none').textContent = yes ? '' : 'Just you, then. That’s this one done.'; }; root.querySelector('.two').addEventListener('change', show); show();
</script>
```

## Check your answers
Everything you said, and what doesn't add up.
> Build the last page before sending a school-place form.
- Every answer's on one page, with "Change" next to it.
- Change opens it right there. You don't go back nine pages.
- If two answers don't agree, it points at both of them.
- The button says "Send it" and means it.
Avoid: "Please review your submission", a PDF, answers you can't change.
Done: nobody rings up in August about it.
Also: summary, review answers, confirm, before submitting, edit
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-answers { --w: 31rem; } .u-answers h3 { font-size: 1.875rem; } .u-answers dl { margin: 14px 0 0; } .u-answers dl > div { display: grid; grid-template-columns: 8.5rem 1fr auto; align-items: center; gap: 12px; min-height: 62px; padding: 6px 0; border-top: 1px solid #17191c; } .u-answers dl > div.odd { margin: 0 -12px; padding: 6px 12px; color: #17191c; background: #f8b62b; border: 2px solid #17191c; border-radius: 10px; } .u-answers dl > div.odd + .odd { margin-top: 4px; } .u-answers dl > div.odd + :not(.odd) { border: 0; } .u-answers dt { line-height: 1.2; } .u-answers dd { font-weight: 700; line-height: 1.25; } .u-answers dd .u-input { height: 44px; min-height: 0; } .u-answers dl button { min-width: 44px; height: 44px; padding: 0 4px; font: 650 1rem/1 var(--u-font); color: inherit; background: none; border: 0; text-decoration: underline; text-underline-offset: 3px; border-radius: 6px; cursor: pointer; } .u-answers dl button:focus-visible { outline: 3px solid #17191c; } .u-answers > p { min-height: 2.8em; margin: 12px 0; }
@media (max-width: 30rem) { .u-answers dl > div { grid-template-columns: 1fr auto; gap: 0 12px; padding: 8px 0; } .u-answers dl > div.odd { padding: 8px 12px; } .u-answers dd { grid-row: 2; } .u-answers dl button { grid-row: 1 / 3; grid-column: 2; } }
</style>
<section class="u-box u-answers"><h3 role="status"></h3><dl></dl><p></p><button type="button" class="u-btn main">Send it</button></section>
<script>
const rows = [['Which school', 'Mill Road Primary'], ['How many children', '2'], ['Their names', 'Ines, Tom and Priya'], ['Starting', 'September']], root = document.querySelector('.u-answers'), list = root.querySelector('dl'), send = root.querySelector('.main'); let open = -1, sent = false;
const count = () => rows[2][1].split(/,|\band\b/).filter(n => n.trim()).length, words = ['nobody', 'one', 'two', 'three', 'four', 'five'], show = focus => { const n = +rows[1][1], named = count(), odd = n !== named; list.innerHTML = rows.map(([q, a], i) => `<div class="${odd && (i === 1 || i === 2) ? 'odd' : ''}"><dt>${q}</dt><dd></dd><button type="button" data-i="${i}" aria-label="${i === open ? 'Save' : 'Change'} ${q.toLowerCase()}">${i === open ? 'Save' : 'Change'}</button></div>`).join(''); [...list.querySelectorAll('dd')].forEach((dd, i) => { if (i === open) dd.append(Object.assign(document.createElement('input'), { className: 'u-input', value: rows[i][1], ariaLabel: rows[i][0] })); else dd.textContent = rows[i][1]; }); root.querySelector('h3').textContent = sent ? 'It’s gone in' : odd ? 'One thing doesn’t add up' : 'That all looks right'; root.querySelector('p').textContent = sent ? 'You’ll hear by 16 April. Nobody hears before that.' : odd ? `You said ${n ? words[n] ?? n : 'no'} ${n === 1 ? 'child' : 'children'}, but you’ve named ${words[named] ?? named}.` : 'You can still change it until 15 January.'; send.disabled = odd || sent; if (focus !== undefined) (list.querySelector('input') ?? list.querySelectorAll('button')[focus]).focus({ preventScroll: true }); };
const save = () => { rows[open][1] = list.querySelector('input').value.trim() || rows[open][1]; const was = open; open = -1; return was; }; list.addEventListener('click', event => { const { i } = event.target.dataset; if (!i) return; sent = false; if (open >= 0) { const was = save(); if (was === +i) return show(was); } open = +i; show(open); }); list.addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.matches('input')) { event.preventDefault(); show(save()); } }); send.addEventListener('click', () => { sent = true; show(); }); show();
</script>
```

## Save and return
Stop now, and know exactly how to get back.
> Build the "finish it later" page for a long benefits form.
- It says how much is done, how much is left and how long you've got.
- Three ways back in: a text, an email, or a code on a bit of paper.
- The slip shows what you'll actually get, before you choose.
- There's no account to make.
Avoid: "Your session has been saved", making people sign up, a link that dies tomorrow.
Done: they finish it on Sunday, with the bank letter in front of them.
Also: finish later, resume, draft, come back, progress
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-save-return { --w: 28rem; } .u-save-return .done { display: grid; grid-template-columns: repeat(9, 1fr); gap: 5px; margin: 14px 0 8px; } .u-save-return .done i { height: 26px; background: #fff; border: 2px solid #17191c; border-radius: 6px; } .u-save-return .done i.yes { background: #16794a; } .u-save-return .ways { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin: 18px 0 14px; } .u-save-return .slip { position: relative; min-height: 158px; padding: 20px 20px 16px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 4px 4px 16px 16px; border-top-style: dashed; } .u-save-return .slip b { display: block; margin: 4px 0 8px; font-size: 1.875rem; line-height: 1.05; font-weight: 850; letter-spacing: -.045em; overflow-wrap: anywhere; } .u-save-return .slip b.code { font-size: 2.75rem; letter-spacing: 0; font-variant-numeric: tabular-nums; }
</style>
<section class="u-box u-save-return"><h3>Six done, three left</h3><div class="done" aria-hidden="true"></div><p>About ten minutes more. We’ll keep it until 14 March.</p><div class="ways" role="group" aria-label="How do you want to get back in?"></div><div class="slip" role="status"></div></section>
<script>
const ways = { 'Text me': ['To the phone ending 182', 'Carry on with your form: dent.example/k7', 'Press it on any phone. It’ll ask when you were born.'], 'Email me': ['To o•••@brandt.example', 'Your form’s here when you want it', 'It’ll be from Dent Council, not from a no-reply.'], 'On paper': ['Write this down', '4821 7730', 'Type it in at dent.example, with the gap or without.'] }, root = document.querySelector('.u-save-return'), box = root.querySelector('.ways'); let way = 'On paper';
root.querySelector('.done').innerHTML = Array.from({ length: 9 }, (_, i) => `<i class="${i < 6 ? 'yes' : ''}"></i>`).join(''); box.innerHTML = Object.keys(ways).map(w => `<button type="button" class="u-btn" style="--pad: 4px">${w}</button>`).join(''); const show = () => { for (const b of box.children) b.ariaPressed = b.textContent === way; const [to, big, small] = ways[way]; root.querySelector('.slip').innerHTML = `<p>${to}</p><b class="${way === 'On paper' ? 'code' : ''}">${big}</b><p>${small}</p>`; }; box.addEventListener('click', event => { if (event.target.matches('button')) { way = event.target.textContent; show(); } }); show();
</script>
```

## Eligibility check
Can I get it, how much, and if not, why not.
> Build the "is it worth applying?" page for a village's winter heating fund.
- Four things to tick, and the answer changes as you tick them.
- The answer's an amount of money, not "you may be eligible".
- If it's no, it says which tick would change that.
- You don't give your name to find out.
Avoid: a yes at the end of nine pages, "subject to terms", a phone number that's shut.
Done: the people who can get it do.
Also: can I apply, benefits calculator, entitlement, qualify
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-fund { --w: 29rem; } .u-fund .answer { display: grid; align-content: space-between; min-height: 190px; padding: 18px 20px; color: #fff; background: #16794a; border: 2px solid #17191c; border-radius: 16px; } .u-fund .answer.no { color: #17191c; background: #fffaf0; } .u-fund .answer b { font-size: 5rem; line-height: .86; font-weight: 850; letter-spacing: -.065em; } .u-fund .answer p { max-width: 20rem; min-height: 2.6em; font-size: 1.125rem; line-height: 1.3; font-weight: 600; } .u-fund ul { margin: 8px 0 14px; } .u-fund label { display: flex; align-items: center; gap: 14px; min-height: 50px; border-bottom: 1px solid #17191c; font-weight: 600; line-height: 1.2; cursor: pointer; } .u-fund .u-tick { width: 28px; height: 28px; border-color: #17191c; }
</style>
<section class="u-box u-fund"><div class="answer" role="status"><b></b><p></p></div><ul><li><label><input type="checkbox" class="u-tick" checked>I’m 66 or over</label></li><li><label><input type="checkbox" class="u-tick" checked>I pay for the heating</label></li><li><label><input type="checkbox" class="u-tick">I’m 80 or over</label></li><li><label><input type="checkbox" class="u-tick">Somebody I live with gets it</label></li></ul><button type="button" class="u-btn main">Ask for it</button></section>
<script>
const root = document.querySelector('.u-fund'), [old, pays, older, shares] = root.querySelectorAll('input'), box = root.querySelector('.answer'), show = event => { if (event?.target === older && older.checked) old.checked = true; if (event?.target === old && !old.checked) older.checked = false; const sum = !old.checked || !pays.checked ? 0 : (older.checked ? 300 : 200) / (shares.checked ? 2 : 1); box.classList.toggle('no', !sum); box.querySelector('b').textContent = sum ? `£${sum}` : 'No'; box.querySelector('p').textContent = !old.checked && !pays.checked ? 'It’s for people over 66 who pay for their own heating.' : !old.checked ? 'It starts at 66. The warm room in the hall’s for everybody.' : !pays.checked ? 'It goes to whoever pays the bill. Can they ask?' : shares.checked ? 'You’d get half each. It comes in the first week of December.' : 'You can have this. It comes in the first week of December.'; root.querySelector('button').disabled = !sum; }; root.addEventListener('change', show); root.querySelector('button').addEventListener('click', event => { event.target.textContent = 'Asked for'; }); show();
</script>
```

## Photo check
Says what's wrong with it, on the photo.
> Build the "is this photo all right?" step of a bus pass form.
- The numbers are on the picture, right where the problem is.
- Each one's something to do: "Take your hat off", not "head covering detected".
- Fix one and it goes, and the photo's checked again.
- It's kind about it. Nobody likes their photo.
Avoid: "Photo rejected", a list of 14 rules, a red cross over somebody's face.
Done: the third go's fine.
Also: passport photo, ID photo, selfie check, photo rules
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-photo-check { --w: 30rem; display: grid; grid-template-columns: 196px 1fr; gap: 14px 22px; align-items: center; } .u-photo-check .photo { border: 3px solid #17191c; border-radius: 12px; } .u-photo-check h3 { margin-bottom: 14px; font-size: 1.75rem; } .u-photo-check li + li { margin-top: 7px; } .u-photo-check .fix { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 52px; padding: 0 10px; font: 700 1.0625rem/1.15 var(--u-font); text-align: left; color: #17191c; background: #f8b62b; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-photo-check .fix i { flex: none; width: 28px; font: 800 1rem/28px var(--u-font); text-align: center; color: #fff; background: #17191c; border-radius: 50%; } .u-photo-check .fix.ok { background: #fff; } .u-photo-check .fix.ok i { background: #16794a; } .u-photo-check .fix:focus-visible { outline: 3px solid #17191c; outline-offset: 2px; }
@media (max-width: 30rem) { .u-photo-check { grid-template-columns: 1fr; } .u-photo-check .photo { width: 168px; } }
</style>
<section class="u-box u-photo-check"><svg class="photo" viewBox="0 0 240 300" role="img" stroke="#17191c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"></svg><div><h3 role="status"></h3><ul></ul></div></section>
<script>
const checks = [['Take your hat off', 'No hat', 196, 62], ['Open your eyes', 'Eyes open', 194, 150], ['Find a plain wall', 'Plain wall', 36, 44]], fine = [false, false, false], root = document.querySelector('.u-photo-check'), svg = root.querySelector('svg');
const flower = (x, y) => `<g stroke-width="2"><circle cx="${x}" cy="${y - 7}" r="6" fill="#f78fb3"/><circle cx="${x + 7}" cy="${y}" r="6" fill="#f78fb3"/><circle cx="${x}" cy="${y + 7}" r="6" fill="#f78fb3"/><circle cx="${x - 7}" cy="${y}" r="6" fill="#f78fb3"/><circle cx="${x}" cy="${y}" r="4" fill="#f8b62b"/></g>`;
const show = () => { const left = fine.filter(f => !f).length; svg.innerHTML = `<path stroke="none" fill="${fine[2] ? '#e6ebee' : '#8ecbf5'}" d="M0 0h240v300H0z"/>${fine[2] ? '' : Array.from({ length: 20 }, (_, i) => flower(30 + i % 4 * 60 + (i >> 2) % 2 * 30, 24 + (i >> 2) * 62)).join('')}<path fill="#2f55e0" d="M20 304q0-60 64-68h72q64 8 64 68z"/><path fill="#a5683e" d="M98 190h44v46q-22 22-44 0z"/><ellipse cx="120" cy="142" rx="56" ry="70" fill="#c98a5b"/><path fill="#33241c" d="M62 146q-8-92 58-92t58 92q-6-36-24-48-34 12-68 0-18 12-24 48z"/>${fine[1] ? '<circle cx="98" cy="144" r="4"/><circle cx="142" cy="144" r="4"/>' : '<path fill="none" d="M87 142q11 9 22 0M131 142q11 9 22 0"/>'}<path fill="none" d="M120 150v14h-7M104 182h32"/>${fine[0] ? '' : '<circle cx="120" cy="26" r="15" fill="#fff"/><path fill="#f2542d" d="M60 104q0-68 60-68t60 68z"/><rect x="52" y="94" width="136" height="27" rx="11" fill="#f8b62b"/>'}${checks.map(([, , x, y], i) => fine[i] ? '' : `<circle cx="${x}" cy="${y}" r="18" fill="#17191c" stroke="#fff"/><text x="${x}" y="${y + 8}" text-anchor="middle" fill="#fff" stroke="none" style="font: 800 22px var(--u-font)">${i + 1}</text>`).join('')}`; svg.ariaLabel = left ? `Your photo, with ${left} thing${left > 1 ? 's' : ''} to fix` : 'Your photo'; root.querySelector('h3').textContent = ['That’ll do. Nobody likes theirs', 'One more thing', 'Two things to fix', 'Nearly. Three things to fix'][left]; root.querySelector('ul').innerHTML = checks.map(([todo, ok], i) => `<li><button type="button" class="fix ${fine[i] ? 'ok' : ''}" data-i="${i}"><i>${fine[i] ? '✓' : i + 1}</i>${fine[i] ? ok : todo}</button></li>`).join(''); };
root.addEventListener('click', event => { const b = event.target.closest('.fix'); if (b) { const { i } = b.dataset; fine[i] = !fine[i]; show(); root.querySelector(`[data-i="${i}"]`).focus({ preventScroll: true }); } }); show();
</script>
```

## Declaration
What you're promising, in words you'd use yourself.
> Build the last step of a form for a street party licence.
- Three plain promises. No paragraph.
- You tick it, then type your name on the line, like signing.
- The button stays off until both are done, and says what's missing.
- Afterwards it shows who signed, and when.
Avoid: "I hereby declare", grey text in a small box that scrolls, a tick that's already ticked.
Done: they can tell you what they agreed to.
Also: terms, agree, sign, statement of truth, consent
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*tick*/
.u-swear { --w: 27rem; } .u-swear form { padding: 24px 24px 22px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 4px; box-shadow: inset 0 0 0 5px #fffaf0, inset 0 0 0 7px #17191c; } .u-swear h3 { font-size: 1.75rem; } .u-swear ol { counter-reset: n; margin: 14px 0 6px; } .u-swear li { display: grid; grid-template-columns: 34px 1fr; align-items: baseline; padding: 5px 0; font-size: 1.0625rem; font-weight: 600; line-height: 1.3; counter-increment: n; } .u-swear li::before { content: counter(n); font-size: 1.625rem; font-weight: 850; } .u-swear .tick { display: flex; align-items: center; gap: 12px; min-height: 52px; font-weight: 700; cursor: pointer; } .u-swear .sign { display: grid; grid-template-columns: 1fr auto; gap: 0 20px; margin: 6px 0 18px; } .u-swear .sign input { grid-column: 1; min-width: 0; height: 50px; padding: 0 2px; font: 700 1.5rem/1 var(--u-font); letter-spacing: -.03em; color: #2745bd; background: none; border: 0; border-bottom: 2px solid #17191c; border-radius: 0; } .u-swear .sign input:focus-visible { outline: 3px solid #17191c; } .u-swear .sign b { align-self: end; padding: 0 2px 9px; border-bottom: 2px solid #17191c; } .u-swear .sign span { padding-top: 4px; }
</style>
<section class="u-box u-swear"><form><h3>You’re promising that</h3><ol><li>What you’ve told us is true.</li><li>The road’s clear again by ten.</li><li>Somebody sober’s in charge of the barbecue.</li></ol><label class="tick"><input type="checkbox" class="u-tick">Yes, all three</label><div class="sign"><input id="u-swear-name" autocomplete="name" aria-label="Your name" maxlength="28"><b></b><span>Your name</span><span>Today</span></div><button class="u-btn main" aria-describedby="u-swear-say">Sign it</button><p id="u-swear-say" role="status" style="margin-top: 10px"></p></form></section>
<script>
const root = document.querySelector('.u-swear'), [tick, name] = root.querySelectorAll('input'), button = root.querySelector('button'), say = root.querySelector('[role="status"]'); root.querySelector('b').textContent = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); const show = () => { const signed = name.value.trim().length > 1; button.disabled = !tick.checked || !signed; say.textContent = !tick.checked ? 'Tick it first.' : signed ? 'Ready when you are.' : 'Now type your name on the line.'; }; root.addEventListener('input', show); root.querySelector('form').addEventListener('submit', event => { event.preventDefault(); button.disabled = tick.disabled = name.disabled = true; say.textContent = `Signed by ${name.value.trim()} at ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}. Have a good party.`; }); show();
</script>
```

## Vehicle lookup
Type the plate, and it already knows the car.
> Build the first page of a village garage's booking form.
- The box looks like a number plate, so you know what goes in it.
- Seven letters and numbers in, and there's your car, in its colour.
- "Not mine" is as easy to press as "That's mine".
- It tells you something useful while it's there: when the MOT runs out.
Avoid: make, model, year and engine size as four menus, "Vehicle not found".
Done: they book it in from the car park.
Also: number plate, registration, licence plate, car check, MOT
Stage: 560
```html
<style>
/*kit*/
/*btn*/
.u-plate label { display: block; font-weight: 650; } .u-plate .plate { display: flex; margin-top: 8px; overflow: hidden; background: #f8c613; border: 3px solid #17191c; border-radius: 12px; } .u-plate .plate:focus-within { outline: 3px solid #17191c; outline-offset: 3px; } .u-plate .plate span { display: grid; place-items: end center; flex: none; width: 34px; padding-bottom: 8px; font: 800 .9375rem/1 var(--u-font); color: #fff; background: #2745bd; } .u-plate input { min-width: 0; flex: 1; height: 72px; padding: 0 6px; font: 850 2.375rem/1 var(--u-font); text-align: center; letter-spacing: 0; color: #17191c; background: none; border: 0; outline: 3px solid transparent; } .u-plate .car { margin: 22px 0 6px; } .u-plate .is { min-height: 5.9rem; } .u-plate .is p { margin-top: 4px; } .u-plate footer { display: flex; gap: 8px; }
</style>
<section class="u-box u-plate"><label for="u-plate">What’s the number plate?</label><div class="plate"><span aria-hidden="true">UK</span><input id="u-plate" value="DN14 OLA" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false"></div><svg class="car" viewBox="0 0 260 112" aria-hidden="true" stroke="#17191c" stroke-width="3" stroke-linejoin="round"></svg><div class="is" role="status"><h3></h3><p></p></div><footer><button type="button" class="u-btn main">That’s mine</button><button type="button" class="u-btn">Not mine</button></footer></section>
<script>
const cars = [['blue', '#2f55e0', 'Skoda Fabia', 12], ['red', '#d8301f', 'Fiat Panda', 74], ['green', '#16794a', 'Land Rover', 3], ['white', '#fff', 'Transit van', 190]], root = document.querySelector('.u-plate'), field = root.querySelector('input'), [yes, no] = root.querySelectorAll('button'), title = root.querySelector('h3'), more = root.querySelector('p');
const show = () => { const raw = field.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7), text = raw.length > 4 ? `${raw.slice(0, 4)} ${raw.slice(4)}` : raw; if (field.value !== text) field.value = text; const full = /^[A-Z]{2}\d{2}[A-Z]{3}$/.test(raw), n = +raw.slice(2, 4), year = 2000 + (n > 50 ? n - 50 : n), [name, k, make, days] = cars[[...raw].reduce((a, c) => a + c.charCodeAt(0), 1) % 4], real = full && year <= new Date().getFullYear() && n > 1; root.querySelector('svg').innerHTML = `<path fill="${real ? k : 'none'}" ${real ? '' : 'stroke-dasharray="7 7"'} d="M12 86V66q0-8 8-10l38-9 30-28q5-5 12-5h58q8 0 14 6l28 27 38 7q10 2 10 12v20z"/>${real ? '<path fill="#dff0fb" d="M74 46l24-21h24v21zM130 25h28l22 21h-50z"/><path fill="#f8b62b" d="M236 60h12v11h-12z"/>' : ''}<g fill="${real ? '#17191c' : 'none'}" ${real ? '' : 'stroke-dasharray="6 6"'}><circle cx="66" cy="88" r="19"/><circle cx="194" cy="88" r="19"/></g>${real ? '<g fill="#cfd4da"><circle cx="66" cy="88" r="8"/><circle cx="194" cy="88" r="8"/></g>' : ''}`; title.textContent = real ? `A ${name} ${make} from ${year}` : full ? 'Nobody’s got that one yet' : 'Which car’s this?'; more.textContent = real ? `Its MOT runs out in ${days} days.` : full ? 'Have another look at the two numbers.' : 'Two letters, two numbers, three letters.'; yes.disabled = no.disabled = !real; }; field.addEventListener('input', show); yes.addEventListener('click', () => { more.textContent = 'Good. When can you bring it in?'; }); no.addEventListener('click', () => { field.select(); title.textContent = 'Sorry. Check the plate again'; }); show();
</script>
```

## Report a fault
Point at the thing that's broken.
> Build a council's "something's wrong with my street" page.
- Six pictures, because that's nearly everything.
- Pick one and it says how long that usually takes, from the real number.
- If it's dangerous it tells you to ring, not to fill in a form.
- What you've picked goes on to the next page with you.
Avoid: "Select a category", forty kinds of road surface, "within 28 working days".
Done: they do it while standing next to the hole.
Also: pothole, street light, council, issue, problem report
Stage: half 620
```html
<style>
/*kit*/
/*btn*/
.u-fault { --w: 29rem; } .u-fault .six { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 14px 0; } .u-fault .six button { padding: 10px 2px 12px; font: 700 1rem/1.15 var(--u-font); letter-spacing: -.02em; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 12px; cursor: pointer; } .u-fault .six svg { width: 84px; margin: 0 auto 6px; } .u-fault .six [aria-pressed="true"] { background: #f8b62b; } .u-fault .six button:focus-visible { outline: 3px solid #17191c; outline-offset: 2px; } .u-fault > p { min-height: 4.2em; margin-bottom: 10px; } .u-fault > p b { display: block; font-size: 1.1875rem; letter-spacing: -.02em; }
</style>
<section class="u-box u-fault"><h3>What’s wrong?</h3><div class="six" role="group" aria-label="Kinds of fault"></div><p role="status"></p><button type="button" class="u-btn main"></button></section>
<script>
const kinds = [['Pothole', 'Nine days, usually', 'If your whole shoe goes in, ring us instead.', 'Show us where', '<path fill="#8f9197" d="M0 26h84v34H0z"/><path stroke="#fff" d="M4 34h18M62 34h18"/><path fill="#17191c" d="M20 46q2-10 16-8 8-6 18 0 14 0 10 9-4 9-20 7-22 4-24-8z"/>'], ['Street light', 'Four days, usually', 'There’s a number on the post. It helps.', 'Show us where', '<path fill="none" stroke-width="5" d="M30 60V14q0-8 8-8h16"/><path fill="#cfd4da" d="M50 4h18l4 10H46z"/><path fill="none" d="M52 22l14 14M66 22L52 36"/>'], ['Full bin', 'Tomorrow morning', 'Leave it next to it if you have to.', 'Show us where', '<path fill="#16794a" d="M24 24h36l-4 36H28z"/><path fill="#f8b62b" d="M28 18q4-12 14-8 10-6 14 8z"/><path fill="#fff" d="M20 18h44v7H20z"/>'], ['Fallen tree', 'Today', 'If it’s on a wire, keep away and ring 105.', 'Ring us now', '<path fill="#8a4b24" d="M10 48 56 32l4 9-46 15z"/><circle cx="62" cy="30" r="17" fill="#3f9a5c"/><path fill="#cfd4da" d="M2 60h80"/>'], ['Blocked drain', 'Six days, usually', 'Sooner if it’s coming in anybody’s door.', 'Show us where', '<path fill="#8ecbf5" d="M4 44q10-8 20 0t20 0 20 0 16 0v16H4z"/><rect x="20" y="14" width="44" height="26" rx="4" fill="#8f9197"/><path d="M30 20v14M38 20v14M46 20v14M54 20v14"/>'], ['Bent sign', 'Two weeks', 'Two months if somebody’s stolen it.', 'Show us where', '<path stroke-width="5" d="M44 60 34 26"/><path fill="#f2542d" d="M8 20 40 4l16 28z"/><path fill="#fff" d="M19 20 38 11l9 16z"/>']], root = document.querySelector('.u-fault'), box = root.querySelector('.six'); let at = 0;
box.innerHTML = kinds.map(([name, , , , art], i) => `<button type="button" data-i="${i}"><svg viewBox="0 0 84 62" aria-hidden="true" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${art}</svg>${name}</button>`).join(''); const show = () => { [...box.children].forEach((b, i) => { b.ariaPressed = i === at; }); const [, when, more, go] = kinds[at]; root.querySelector('p').innerHTML = `<b>${when}</b>${more}`; root.querySelector('.main').textContent = go; }; box.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { at = +b.dataset.i; show(); } }); show();
</script>
```

## Ballot paper
A practice go, so the real one isn't a surprise.
> Build the "what happens when you vote" page a council sends to people who've just turned 18.
- It looks like the paper you'll get, with a pencil cross in a box.
- Two crosses and it says why that wouldn't count. Press one to rub it out.
- Then you fold it and it goes in the box.
- It says out loud that nothing's kept.
Avoid: radio buttons, a photo of a polling station, showing who other people picked.
Done: they walk in and know what to do.
Also: vote, election, polling, cross, candidates
Stage: half 640
```html
<style>
/*kit*/
/*btn*/
.u-vote { --w: 30rem; } .u-vote .paper { padding: 16px 16px 6px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 3px; transition: transform .45s cubic-bezier(.5, 0, .7, .4), opacity .2s .3s; transform-origin: 50% 100%; } .u-vote .posted .paper { transform: translateY(30%) scale(.5, .06); opacity: 0; } .u-vote .paper h3 { padding-bottom: 12px; border-bottom: 4px solid #17191c; } .u-vote li { display: grid; grid-template-columns: 1fr 44px 58px; align-items: center; gap: 10px; min-height: 76px; border-top: 1px solid #17191c; line-height: 1.2; } .u-vote li:first-child { border: 0; } .u-vote li b { display: block; font-size: 1.25rem; letter-spacing: -.03em; } .u-vote li button { width: 58px; height: 58px; padding: 0; background: #fff; border: 3px solid #17191c; border-radius: 2px; cursor: pointer; } .u-vote li button:focus-visible { outline: 3px solid #16794a; outline-offset: 3px; } .u-vote li button path { fill: none; stroke: #46494d; stroke-width: 6; stroke-linecap: round; stroke-dasharray: 60; animation: u-vote .3s both; } .u-vote li button path + path { animation-delay: .16s; } @keyframes u-vote { from { stroke-dashoffset: 60; } } .u-vote .under { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 14px; font-weight: 650; line-height: 1.3; } .u-vote .under .u-btn { flex: none; } .u-vote .stack { position: relative; } .u-vote .urn { position: absolute; inset: 0; display: grid; place-items: center; opacity: 0; transition: opacity .2s; pointer-events: none; } .u-vote .posted .urn { opacity: 1; } .u-vote .urn svg { width: 230px; } @media (max-width: 30rem) { .u-vote li { grid-template-columns: 1fr 36px 58px; gap: 7px; } } @media (prefers-reduced-motion: reduce) { .u-vote .paper, .u-vote .urn { transition: none; } .u-vote li button path { animation: none; } }
</style>
<section class="u-box u-vote"><div class="stack"><div class="urn" aria-hidden="true"><svg viewBox="0 0 230 210" stroke="#17191c" stroke-width="4" stroke-linejoin="round"><path fill="#fffaf0" d="M78 8h74v42H78z"/><path fill="#17191c" d="M18 58h194v146H18z"/><path fill="#2f333a" d="M8 44h214v26H8z"/><path stroke="#fffaf0" stroke-width="6" d="M66 57h98"/></svg></div><div class="paper"><h3>Vote for one of these. Put a cross in the box</h3><ul></ul></div></div><div class="under"><p role="status"></p><button type="button" class="u-btn main"></button></div></section>
<script>
const people = [['Achebe, Ruth', 'The Footpath Party', '<path fill="#8a4b24" d="M12 6h13v14l12 6v9H12z"/><path d="M12 30h25"/>'], ['Brandt, Ola', 'Nobody’s party', '<circle cx="22" cy="21" r="14" fill="#f8b62b"/>'], ['Marsden, Bill', 'Bring Back the Bus', '<rect x="5" y="10" width="34" height="21" rx="4" fill="#f2542d"/><path fill="#fff" d="M10 15h10v7H10zM24 15h10v7H24z"/><circle cx="14" cy="32" r="4" fill="#fff"/><circle cx="31" cy="32" r="4" fill="#fff"/>'], ['Tanner, Joss', 'The Quiet Party', '<path fill="#8ecbf5" d="M28 6a16 16 0 1 0 10 24A17 17 0 0 1 28 6z"/>']], root = document.querySelector('.u-vote'), list = root.querySelector('ul'), stack = root.querySelector('.stack'), button = root.querySelector('.main'), crosses = new Set([2]); let posted = false;
list.innerHTML = people.map(([name, party, art], i) => `<li><span><b>${name}</b>${party}</span><svg viewBox="0 0 44 42" aria-hidden="true" stroke="#17191c" stroke-width="2.5" stroke-linejoin="round">${art}</svg><button type="button" data-i="${i}" aria-label="${name}"></button></li>`).join(''); const boxes = [...list.querySelectorAll('button')];
const show = () => { boxes.forEach((b, i) => { const on = crosses.has(i); b.ariaPressed = on; if (on !== !!b.firstChild) b.innerHTML = on ? '<svg viewBox="0 0 52 52" aria-hidden="true"><path d="M12 11q14 16 29 30"/><path d="M41 10Q26 24 11 42"/></svg>' : ''; }); stack.classList.toggle('posted', posted); root.querySelector('.paper').inert = posted; root.querySelector('p').textContent = posted ? 'That’s it. Nobody knows what you put, and we haven’t kept it.' : !crosses.size ? 'Take your time. There’s a pencil on a string.' : crosses.size > 1 ? `${crosses.size === 2 ? 'Two' : crosses.size} crosses wouldn’t count. Rub one out.` : 'That counts. Nobody’s looking.'; button.textContent = posted ? 'Go again' : 'Fold it, post it'; button.disabled = !posted && crosses.size !== 1; }; list.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { const i = +b.dataset.i; if (!crosses.delete(i)) crosses.add(i); show(); } }); button.addEventListener('click', () => { if (posted) crosses.clear(); posted = !posted; show(); }); show();
</script>
```

## Ranked vote count
How the person who was third ended up winning.
> Build the results page for a village that votes by putting people in order.
- Every round's one press: somebody goes out, and their votes move.
- The colours stay with the first person each voter picked, so you see where votes came from.
- There's a line at half, because that's all you have to get past.
- The heading says what just happened, in one sentence.
Avoid: a table of percentages, "Round 3 transfer totals", only showing the end.
Done: Bill stops saying it was fixed.
Also: ranked choice, instant runoff, alternative vote, transfer, election results
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-rounds { --w: 31rem; } .u-rounds h3 { min-height: 2.2em; font-size: 1.75rem; } .u-rounds .bars { position: relative; margin: 12px 0 18px; } .u-rounds li { display: grid; grid-template-columns: 62px 1fr; align-items: center; height: 62px; font-weight: 700; } .u-rounds .bar { position: relative; display: flex; height: 44px; } .u-rounds .bar i { width: calc(var(--n) * 1.55%); background: var(--k); border: solid #17191c; border-width: 2px 0; transition: width .5s cubic-bezier(.3, .8, .3, 1); } .u-rounds .bar i.some:nth-child(1 of .some) { border-left-width: 2px; border-radius: 7px 0 0 7px; } .u-rounds .bar i:not(.some) { border-width: 0; } .u-rounds .bar b { padding-left: 8px; border-left: 2px solid #17191c; font-size: 1.25rem; line-height: 44px; letter-spacing: -.02em; } .u-rounds li.gone { opacity: .5; } .u-rounds .half { position: absolute; left: calc(62px + (100% - 62px) * var(--half)); top: 0; bottom: 0; border-left: 3px dotted #17191c; } .u-rounds .half span { position: absolute; left: 7px; bottom: -4px; font-weight: 700; } @media (prefers-reduced-motion: reduce) { .u-rounds .bar i { transition: none; } }
</style>
<section class="u-box u-rounds"><h3 role="status"></h3><div class="bars"><ul></ul><div class="half" aria-hidden="true"><span>Half</span></div></div><button type="button" class="u-btn main"></button></section>
<script>
const names = ['Ruth', 'Bill', 'Ola', 'Joss'], inks = ['#f78fb3', '#2f55e0', '#f8b62b', '#7b1832'], rounds = [['Nobody’s got half, so the last one goes out', [[34, 0, 0, 0], [0, 29, 0, 0], [0, 0, 22, 0], [0, 0, 0, 15]], 'Joss goes out'], ['Joss’s votes went to who they’d put second. Still nobody', [[34, 0, 0, 2], [0, 29, 0, 2], [0, 0, 22, 10], [0, 0, 0, 0]], 'Bill goes out'], ['Ola wins, 49 to 47. Most of Bill’s people had put Ola second', [[34, 11, 0, 2], [0, 0, 0, 0], [0, 17, 22, 10], [0, 0, 0, 0]], 'Count it again']], root = document.querySelector('.u-rounds'), list = root.querySelector('ul'), button = root.querySelector('button'); let at = 0;
list.innerHTML = names.map(n => `<li><span>${n}</span><div class="bar">${inks.map(k => `<i style="--k: ${k}"></i>`).join('')}<b></b></div></li>`).join(''); const show = () => { const [title, votes, next] = rounds[at], all = votes.flat().reduce((a, b) => a + b, 0); root.querySelector('h3').textContent = title; button.textContent = next; [...list.children].forEach((li, i) => { const sum = votes[i].reduce((a, b) => a + b, 0); li.classList.toggle('gone', !sum); li.querySelectorAll('i').forEach((s, j) => { s.style.setProperty('--n', votes[i][j]); s.classList.toggle('some', votes[i][j] > 0); }); li.querySelector('b').textContent = sum || 'Out'; }); root.querySelector('.half').style.setProperty('--half', all / 2 * 1.55 / 100); }; button.addEventListener('click', () => { at = (at + 1) % rounds.length; show(); }); show();
</script>
```

## Reference number
Big enough to copy, easy enough to say.
> Build the "we've got it" page after somebody applies for an allotment.
- It's in twos and threes, with no O and no I in it.
- Press a letter and it gives you a word for it, for when you're on the phone.
- "Read it out" says the whole thing while you write.
- It says what the number's for and when you'll hear.
Avoid: a 24-letter code in grey, "Please quote this reference in all correspondence", only having it in an email.
Done: "H for hedgehog", and they find you first time.
Also: confirmation number, case number, booking code, copy, spell out
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-ref .code { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin: 14px 0 10px; } .u-ref .code button { height: 74px; padding: 0; font: 850 2.625rem/1 var(--u-font); letter-spacing: -.02em; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-ref .code [aria-pressed="true"] { background: #f8b62b; } .u-ref .code button:focus-visible { outline: 3px solid #17191c; outline-offset: 2px; } .u-ref .say { min-height: 1.3em; margin-bottom: 14px; font-size: 1.375rem; line-height: 1.2; font-weight: 800; letter-spacing: -.03em; } .u-ref footer { display: flex; flex-wrap: wrap; gap: 8px; } .u-ref > p:last-child { margin-top: 14px; }
</style>
<section class="u-box u-ref"><h3>You’re on the list for an allotment</h3><div class="code" role="group" aria-label="Your number, HDJ 21 73F"></div><p class="say" role="status"></p><footer><button type="button" class="u-btn main">Read it out</button><button type="button" class="u-btn">Copy it</button></footer><p>There are 11 people before you. Have it handy if you ring.</p></section>
<script>
const code = 'HDJ2173F', words = { H: 'hedgehog', D: 'dent', J: 'jam', F: 'fish' }, numbers = { 2: 'two', 1: 'one', 7: 'seven', 3: 'three' }, root = document.querySelector('.u-ref'), box = root.querySelector('.code'), say = root.querySelector('.say'), [read, copy] = root.querySelectorAll('footer button'), of = c => words[c] ? `${c} for ${words[c]}` : `The number ${numbers[c]}`;
box.innerHTML = [...code].map((c, i) => `<button type="button" data-i="${i}">${c}</button>`).join(''); const show = i => { [...box.children].forEach((b, j) => { b.ariaPressed = i === j; }); say.textContent = of(code[i]); }; box.addEventListener('click', event => { if (event.target.dataset.i) show(+event.target.dataset.i); });
read.addEventListener('click', () => { speechSynthesis.cancel(); [...code].forEach((c, i) => speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(words[c] ? of(c) : numbers[c]), { lang: 'en-GB', rate: .8, onstart: () => show(i) }))); }); copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(code); copy.textContent = 'Copied'; } catch { copy.textContent = 'Write it down'; } setTimeout(() => { copy.textContent = 'Copy it'; }, 2000); }); show(0);
</script>
```

## Quick exit
Gets somebody off the page before anybody sees it.
> Build the "leave this page" button for a charity that helps people who aren't safe at home.
- It's always there, in the same corner, and one press is enough.
- The page is gone at once, and something ordinary's in its place.
- Pressing Shift three times does the same, without the mouse.
- It says straight out that the visit's still in the history, and to clear it.
Avoid: asking first, a gentle fade, a new tab with this one still behind it.
Done: somebody walks in, and it's the weather.
Also: exit this page, escape, hide, safety button, panic button
Stage: half 560
```html
<style>
/*kit*/
.u-exit { --w: 31rem; } .u-exit .page { position: relative; height: 440px; overflow: auto; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 14px; } .u-exit .bar { position: sticky; z-index: 1; top: 0; display: flex; justify-content: flex-end; padding: 10px; background: #fff; border-bottom: 2px solid #17191c; } .u-exit .bar button { min-height: 52px; padding: 0 18px; font: 800 1.125rem/1 var(--u-font); letter-spacing: -.02em; color: #fff; background: #b0300c; border: 2px solid #17191c; border-radius: 10px; cursor: pointer; } .u-exit button:focus-visible { outline: 3px solid #17191c; outline-offset: 3px; } .u-exit .help { padding: 18px 20px 24px; } .u-exit .help h3 { font-size: 1.875rem; } .u-exit .help p { margin-top: 12px; line-height: 1.45; } .u-exit .help p b { font-size: 1.5rem; letter-spacing: -.03em; } .u-exit .sky { display: grid; align-content: space-between; height: 100%; padding: 20px; background: #8ecbf5; } .u-exit .sky b { display: block; font-size: 6rem; line-height: .9; font-weight: 850; letter-spacing: -.06em; } .u-exit .sky li { display: flex; justify-content: space-between; padding: 7px 0; border-top: 1px solid #17191c; font-weight: 600; } .u-exit .sky button { justify-self: start; min-height: 44px; padding: 0; font: 600 1rem/1 var(--u-font); color: inherit; background: none; border: 0; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; } @media (max-width: 30rem) { .u-exit .page { height: 480px; } .u-exit .help h3 { font-size: 1.625rem; } }
</style>
<section class="u-box u-exit"><div class="page"></div></section>
<script>
const page = document.querySelector('.u-exit .page'), help = '<div class="bar"><button type="button" data-out>Leave this page</button></div><div class="help"><h3>If somebody at home frightens you</h3><p>You can talk to us without giving your name. We’re here all night.</p><p><b>0808 157 0142</b><br>It’s free, and it doesn’t show on the bill.</p><p>Pressing Shift three times leaves this page too. It’ll still be in your history, so clear that when you can.</p></div>', sky = '<div class="sky"><div><h3>Leeds</h3><b>9°</b></div><ul><li><span>This afternoon</span><span>Rain by four</span></li><li><span>Tonight</span><span>4°, clearing</span></li><li><span>Tomorrow</span><span>11°, bright</span></li></ul><button type="button" data-back>Back to the demo</button></div>'; let shifts = 0, last = 0;
// On a real site: location.replace('https://…'), so Back doesn't bring this page up again.
const leave = () => { page.innerHTML = sky; page.scrollTop = 0; }; page.addEventListener('click', event => { if ('out' in event.target.dataset) leave(); if ('back' in event.target.dataset) page.innerHTML = help; }); document.addEventListener('keydown', event => { if (event.key !== 'Shift') { shifts = 0; return; } if (event.repeat) return; shifts = event.timeStamp - last < 1500 ? shifts + 1 : 1; last = event.timeStamp; if (shifts === 3) { shifts = 0; leave(); } }); page.innerHTML = help;
</script>
```

## Doubtful ballots
Somebody's drawn a smiley face in the box. Is that a vote?
> Build the training page for people counting votes at a town election.
- Every paper has something odd about it. Decide who it's for, or that it doesn't count.
- It tells you what the rule is, and why, whether you were right or not.
- The totals are at the bottom, so you can see what one paper can do.
- The marks look like a person made them with a pencil on a string.
- The answers follow the Electoral Commission's booklet for England. The smiley's our own reading of the rule, and the returning officer has the last word.
Avoid: a quiz score, legal references, a rule with no reason.
Done: two people on opposite sides would give the same answer.
Also: election, vote count, spoiled paper, adjudication, polling station, returning officer
Stage: half 700
```html
<style>
/*kit*/
/*btn*/
.u-doubt { --w: 29rem; } .u-doubt .ballot { margin: 14px 0; background: #fff; border: 3px solid #17191c; border-radius: 4px; } .u-doubt .ballot text { font: 700 19px var(--u-font); fill: #17191c; } .u-doubt .ballot .small { font: 500 15px var(--u-font); } .u-doubt .ballot .ink { fill: none; stroke: #2b3a67; stroke-width: 4.5; stroke-linecap: round; stroke-linejoin: round; } .u-doubt .pick { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .u-doubt .rule { display: grid; grid-template-columns: 1fr auto; gap: 14px; align-items: center; min-height: 96px; padding: 14px; color: #17191c; background: #f8b62b; border-radius: 10px; } .u-doubt .rule b { display: block; font-size: 1.125rem; } .u-doubt .rule .u-btn { color: #17191c; background: #fff; border-color: #17191c; box-shadow: inset 0 -3px #d9dce0; } .u-doubt dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 16px; } .u-doubt dl div { padding-top: 8px; border-top: 3px solid; } .u-doubt dd { font-size: 1.75rem; line-height: 1; font-weight: 850; letter-spacing: -.045em; font-variant-numeric: tabular-nums; } @media (max-width: 420px) { .u-doubt .rule { grid-template-columns: 1fr; } .u-doubt .rule .u-btn { justify-self: start; } }
</style>
<section class="u-box u-doubt"><h3></h3><svg class="ballot" viewBox="0 0 440 258" role="img"></svg><div class="pick"></div><div class="rule" role="status" hidden><p><b></b><span></span></p><button type="button" class="u-btn">Next paper</button></div><dl></dl></section>
<script>
const root = document.querySelector('.u-doubt'), head = root.querySelector('h3'), ballot = root.querySelector('.ballot'), pick = root.querySelector('.pick'), rule = root.querySelector('.rule'), [verdict, why] = rule.querySelectorAll('b, span'), next = rule.querySelector('button'), sums = root.querySelector('dl'), names = ['Okafor', 'Pell', 'Siddiqui'];
// what it looks like, who it counts for (3 means nobody), what to say, the pencil in the boxes, and the pencil anywhere else
const papers = [['a tick beside Okafor', 0, 'A tick’s as good as a cross, as long as it’s clear who it’s for.', 'M378 88l10 14 24-38'], ['crosses beside Okafor and Pell', 3, 'Two crosses for one seat. There’s no telling which was meant.', 'M380 66l26 30M406 64l-24 34M380 122l28 30M408 120l-26 34'], ['a smiley face beside Siddiqui', 2, 'It’s an odd way to do it, but only one of them got a smile.', 'M414 194a20 19 0 1 0-1 8M386 188v3M400 187v3M384 200q9 9 19 0'], ['a cross beside Pell, and a signature', 3, 'It’s signed. A vote has to be secret, and this one isn’t.', 'M380 122l28 30M408 120l-26 34', 'M130 240q8-22 14-8t-10 14q20-2 26-14t4 10q8-4 14-10t0 12q10 0 16-14t2 14q12-2 20-12t2 12l30-6'], ['a cross over Okafor’s name', 0, 'It’s missed the box, but it’s plainly on the name.', '', 'M28 56l66 38M92 54L30 98'], ['“none of you lot” written across it', 3, 'That’s an opinion, not a vote.', '', '']];
let at = 0, said = null, wide = 440; const base = [611, 612, 540], tally = () => base.map((n, i) => n + papers.slice(0, at + (said === null ? 0 : 1)).filter(p => p[1] === i).length);
const show = () => { const [looks, who, because, inside, loose] = papers[at], over = said !== null; head.textContent = over && at === 5 ? 'Okafor, by one vote' : `Paper ${at + 1} of 6. Who’s it for?`; ballot.ariaLabel = `A ballot paper with ${looks}`; ballot.setAttribute('viewBox', `0 0 ${wide} 258`); ballot.innerHTML = `<text class="small" x="20" y="28">Vote for one person only</text>${names.map((n, i) => `<path d="M0 ${46 + i * 56}h${wide}" stroke="#17191c" stroke-width="2"/><text x="20" y="${80 + i * 56}">${n}</text>${wide < 440 ? '' : `<text class="small" x="150" y="${80 + i * 56}">${['Harbour Ward', 'Allotments First', 'Independent'][i]}</text>`}<rect x="${wide - 66}" y="${54 + i * 56}" width="42" height="40" fill="none" stroke="#17191c" stroke-width="3"/>`).join('')}<path d="M0 214h${wide}" stroke="#17191c" stroke-width="2"/><path class="ink" transform="translate(${wide - 440})" d="${inside}"/><path class="ink" d="${loose ?? ''}"/>${at === 5 ? `<text x="${wide / 2}" y="142" text-anchor="middle" transform="rotate(-11 ${wide / 2} 142)" style="font: italic 600 ${wide < 440 ? 36 : 43}px Bradley Hand, Segoe Print, cursive; fill: #2b3a67">None of you lot</text>` : ''}`;
  pick.hidden = over; rule.hidden = !over; if (!over) pick.innerHTML = [...names, ''].map((n, i) => `<button type="button" class="u-btn" data-i="${i}">${n || 'It doesn’t count'}</button>`).join(''); else { verdict.textContent = `${said === who ? 'Yes. ' : 'No. '}${who === 3 ? 'It doesn’t count' : `It’s a vote for ${names[who]}`}`; why.textContent = because + (at === 5 ? ' If that signed paper had counted, it’d be a tie.' : ''); next.textContent = at < 5 ? 'Next paper' : 'Count again'; } const t = tally(); sums.innerHTML = names.map((n, i) => `<div><dt>${n}</dt><dd>${t[i]}</dd></div>`).join(''); };
pick.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; said = +b.dataset.i; show(); next.focus({ preventScroll: true }); }); next.addEventListener('click', () => { at = (at + 1) % 6; said = null; show(); pick.firstChild.focus({ preventScroll: true }); }); new ResizeObserver(() => { const now = ballot.clientWidth < 380 ? 320 : 440; if (now !== wide) { wide = now; requestAnimationFrame(show); } }).observe(ballot); show();
</script>
```
