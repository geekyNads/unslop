---
title: Money
order: 23
group: Everyday life
intro: What came in, what went out and what's left. Say the amount first and the reason second, and never leave a cost for the last screen.
ink: green
cover: budget-jars 520
---

## Account balance
What you can spend, not only what's there.
> Build the top of a bank app for a hairdresser who works for herself.
- The big number is what's left after everything that's already on its way out.
- One line explains why that isn't the same as the balance.
- The payments still to leave are listed with their day.
- One button covers every amount, for when somebody is next to you.
Avoid: a picture of a shiny card, a green percentage, a balance that ignores pending payments.
Done: nobody is caught out by a payment they forgot.
Also: bank balance, available balance, current account
Stage: 440
```html
<style>
/*kit*/
/*btn*/
.u-purse .u-big { display: flex; width: fit-content; margin: 6px 0 14px -.04em; }
.u-purse .u-big small { margin-left: .05em; font-size: .42em; line-height: 1; letter-spacing: -.03em; }
.u-purse ul { margin: 16px 0; }
.u-purse.shut :is(.u-big, b) { color: transparent; background: var(--u-ink); border-radius: 4px; user-select: none; }
</style>
<section class="u-box u-purse"><p>You can spend</p><p class="u-big">£412<small>.60</small></p><p>There’s <b>£530.10</b> in the account, and <b>£117.50</b> of it is about to leave.</p><ul class="u-rows"><li>Phone, Thursday<b>£18.00</b></li><li>Chair rent, Friday<b>£99.50</b></li></ul><button type="button" class="u-btn">Cover the amounts</button></section>
<script>
const purse = document.querySelector('.u-purse'), cover = purse.querySelector('button');
cover.addEventListener('click', () => {
  const shut = purse.classList.toggle('shut'); cover.textContent = shut ? 'Show the amounts' : 'Cover the amounts';
  for (const amount of purse.querySelectorAll('.u-big, b')) amount.ariaHidden = shut;
});
</script>
```

## Transaction list
Where it went, in names you recognise.
> Build the list of payments in a bank app.
- Payments are grouped by day, with what that day came to.
- It uses the shop's own name. The code from the card machine is there when you open the row.
- Money coming in has a plus sign as well as a colour.
- Opening a row also gives you a way to say it wasn't you.
Avoid: shouting capitals from the card machine, a logo for every shop, red for ordinary spending.
Done: you can account for every line without looking anything up.
Also: payment history, bank statement, payments
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-spent h3 { display: flex; justify-content: space-between; margin-top: 22px; padding-bottom: 8px; font-size: 1.125rem; letter-spacing: -.02em; border-bottom: 1px solid; }
.u-spent h3:first-child { margin: 0; }
.u-spent details { border-bottom: 1px solid var(--u-line); }
.u-spent summary { display: flex; justify-content: space-between; gap: 12px; padding: 12px 0; cursor: pointer; list-style: none; }
.u-spent summary::-webkit-details-marker { display: none; }
.u-spent summary:hover span { text-decoration: underline; }
.u-spent .in { color: var(--u-good); }
.u-spent details p { margin-bottom: 10px; }
.u-spent details .u-btn { margin-bottom: 14px; }
</style>
<section class="u-box u-spent"></section>
<script>
const days = [
  ['Today', [['Rahman’s Grocers', -14.2, 'SQ *RAHMAN GROC 7741 LDN', '09:12'], ['Number 38 bus', -1.75, 'TFL TRAVEL CH 2712', '08:20']]],
  ['Monday', [['Wages, Fern & Co', 860, 'FERN AND CO BACS 0098', '00:01'], ['Swimming pool', -6.4, 'LEIS CTR 0221 POOL', '18:45'], ['Mum', -20, 'FPS J OKAFOR', '19:30']]],
];
const pounds = n => `${n > 0 ? '+' : ''}£${Math.abs(n).toFixed(2)}`;
document.querySelector('.u-spent').innerHTML = days.map(([day, rows]) => {
  const out = -rows.reduce((sum, [, n]) => sum + Math.min(0, n), 0);
  return `<h3>${day}<span>£${out.toFixed(2)} spent</span></h3>` + rows.map(([name, n, raw, time]) => `<details name="paid"><summary><span>${name}</span><b class="${n > 0 ? 'in' : ''}">${pounds(n)}</b></summary><p>${time}, ${n > 0 ? 'paid in' : 'paid by card'}. The bank calls it ${raw}.</p>${n < 0 ? '<button type="button" class="u-btn">This wasn’t me</button>' : ''}</details>`).join('');
}).join('');
</script>
```

## Budget jars
A month's money, already shared out.
> Build the budget for someone who used to keep cash in jars.
- Each jar shows how much is left in it, as a level and as a number.
- Press the jar you want to take from, then the one that needs it, and ten pounds moves.
- The total never changes, because it's the same money.
- An empty jar can't be taken from.
Avoid: a pie chart, red for being human, a category called "Miscellaneous".
Done: going over on food means choosing what gives, there and then.
Also: budget planner, envelope budgeting, spending categories
Stage: half 420
```html
<style>
/*kit*/
.u-jars { --w: 34rem; }
.u-jars ul { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 18px 0 14px; }
.u-jars button { width: 100%; padding: 0; font: inherit; color: inherit; background: none; border: 0; cursor: pointer; transition: translate .15s; }
.u-jars button[aria-pressed="true"] { translate: 0 -12px; }
.u-jars button:disabled { cursor: default; }
.u-jars rect { transition: y .35s; }
.u-jars b { display: block; margin-top: 8px; font-size: 1.5rem; line-height: 1.1; font-weight: 850; letter-spacing: -.04em; }
.u-jars p { min-height: 1.4em; }
</style>
<section class="u-box u-jars"><h3>£240 to last until the 28th</h3><ul></ul><p role="status">Pick a jar to take £10 from</p></section>
<script>
const jars = [['Food', 60, 160, '#f2542d'], ['Bus', 28, 40, '#f8b62b'], ['Fun', 90, 100, '#f78fb3'], ['Vet', 62, 80, '#2f55e0']], shelf = document.querySelector('.u-jars ul'), hint = document.querySelector('.u-jars p'); let from;
const glass = 'M24 16h52v10q16 6 16 24v56q0 16-16 16H24q-16 0-16-16V50q0-18 16-24z';
shelf.innerHTML = jars.map(([name, , , ink], i) => `<li><button type="button"><svg viewBox="0 0 100 126" aria-hidden="true"><clipPath id="jar${i}"><path d="${glass}"/></clipPath><path fill="#fff" d="${glass}"/><rect width="100" height="100" fill="${ink}" clip-path="url(#jar${i})"/><path fill="none" stroke="#17191c" stroke-width="3" d="${glass}"/><rect class="lid" x="20" y="4" width="60" height="13" rx="3" fill="#17191c"/></svg><b></b>${name}</button></li>`).join('');
const show = text => {
  jars.forEach(([name, left, full], i) => {
    const jar = shelf.children[i].firstChild; jar.querySelector('rect').setAttribute('y', 122 - left / full * 88); jar.querySelector('b').textContent = `£${left}`;
    jar.ariaPressed = from === i; jar.disabled = from === undefined && left < 10;
  });
  if (text) hint.textContent = text;
};
shelf.addEventListener('click', event => {
  const i = [...shelf.children].indexOf(event.target.closest('li')); if (i < 0 || !event.target.closest('button')) return;
  if (from === undefined) { from = i; return show(`£10 from ${jars[i][0]}. Which jar needs it?`); }
  if (from !== i) { jars[from][1] -= 10; jars[i][1] += 10; }
  const text = from === i ? 'Put back. Pick a jar to take £10 from' : `£10 went from ${jars[from][0]} to ${jars[i][0]}`; from = undefined; show(text);
});
show();
</script>
```

## Savings pot
A thing you want, filling up.
> Build the savings page for a family saving for a tent.
- The thing itself is drawn, and its colour rises as the money does.
- It says how much is still to go, not only how much there is.
- Move the weekly amount and the date moves with it.
- The date is a real one, with the month.
Avoid: a ring with a percentage, a pig, confetti.
Done: they can decide between £10 and £15 a week by looking at the calendar.
Also: savings goal, piggy bank, money goal
Stage: 480
```html
<style>
/*kit*/
/*range*/
.u-pot svg { margin-bottom: 14px; }
.u-pot .full { clip-path: inset(calc(100% - var(--got)) 0 0 0); }
.u-pot label { display: flex; justify-content: space-between; margin-top: 16px; font-weight: 650; }
</style>
<section class="u-box u-pot" style="--got: 58%"><svg viewBox="0 0 300 170" role="img" aria-label="A tent, a little over half coloured in"><g fill="#fff" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path d="M20 160 110 14h100l72 146z"/><path d="M110 14 72 160h84z"/></g><g class="full" stroke="#17191c" stroke-width="3" stroke-linejoin="round"><path fill="none" stroke="none" d="M0 0h300v170H0z"/><path fill="#f8b62b" d="M20 160 110 14h100l72 146z"/><path fill="#7b1832" d="M110 14 72 160h84z"/><path fill="#fff" d="M196 60h26l14 32h-30z"/></g><path stroke="#17191c" stroke-width="3" d="M0 160h300"/></svg><h3>£220 to go</h3><p>You have £305 of the £525</p><label for="weekly">Put away each week<output></output></label><div class="u-range"><input type="range" id="weekly" min="5" max="40" step="5" value="15"></div><p role="status"></p></section>
<script>
const weekly = document.querySelector('#weekly'), pot = document.querySelector('.u-pot'), today = new Date();
const show = () => {
  const ready = new Date(today); ready.setDate(ready.getDate() + Math.ceil(220 / weekly.value) * 7);
  weekly.parentNode.style.setProperty('--at', (weekly.value - 5) / 35); pot.querySelector('output').textContent = `£${weekly.value}`;
  pot.querySelector('[role=status]').textContent = `You’d have the tent by ${ready.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.`;
};
weekly.addEventListener('input', show); show();
</script>
```

## Bill split
Who had what, and what that comes to.
> Build the screen that splits a restaurant bill between friends.
- Everyone is a letter beside every dish. Press the ones who shared it.
- The shares change as you press, and always add up to the bill.
- Service is shared in proportion, so the person who had soup pays less of it.
- A dish nobody has claimed says so.
Avoid: an even split as the only choice, a spreadsheet, pennies going missing.
Done: nobody pays for wine they didn't drink.
Also: split the bill, shared expenses, divide a bill
Stage: half 440
```html
<style>
/*kit*/
.u-bill-split { --w: 32rem; }
.u-bill-split .u-rows span { display: flex; gap: 6px; }
.u-bill-split .none { color: var(--u-danger); }
.u-bill-split button { width: 38px; height: 38px; padding: 0; font: 750 1rem/1 var(--u-font); color: inherit; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: 50%; cursor: pointer; }
.u-bill-split button[aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent); }
.u-bill-split dl { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 8px; padding-top: 16px; border-top: 1px solid; }
.u-bill-split dd { font-size: clamp(1.375rem, 7vw, 2rem); line-height: 1.1; font-weight: 850; letter-spacing: -.05em; }
</style>
<section class="u-box u-bill-split"><ul class="u-rows"></ul><dl></dl></section>
<script>
const people = ['Ana', 'Ben', 'Cleo'], dishes = [['Garlic bread', 5.5, [0, 1, 2]], ['Lentil soup', 7, [0]], ['Sea bass', 18.5, [2]], ['Bottle of red', 24, [1, 2]]], list = document.querySelector('.u-bill-split ul'), shares = document.querySelector('.u-bill-split dl');
list.innerHTML = dishes.map(([dish, price], d) => `<li><div>${dish}<br><b></b></div><span role="group" aria-label="Who had the ${dish.toLowerCase()}">${people.map((name, p) => `<button type="button" data-d="${d}" data-p="${p}" aria-label="${name}">${name[0]}</button>`).join('')}</span></li>`).join('');
const show = () => {
  const owed = people.map((_, p) => dishes.reduce((sum, [, price, who]) => sum + (who.includes(p) ? price / who.length : 0), 0) * 1.125);
  dishes.forEach(([, price, who], d) => { const row = list.children[d], note = row.querySelector('b'); note.textContent = who.length ? `£${price.toFixed(2)}${who.length > 1 ? `, £${(price / who.length).toFixed(2)} each` : ''}` : 'Nobody yet'; note.className = who.length ? '' : 'none'; row.querySelectorAll('button').forEach((b, p) => { b.ariaPressed = who.includes(p); }); });
  shares.innerHTML = people.map((name, p) => `<div><dt>${name}</dt><dd>£${owed[p].toFixed(2)}</dd></div>`).join('') ;
};
list.addEventListener('click', event => { const { d, p } = event.target.dataset; if (!d) return; const who = dishes[d][2], at = who.indexOf(+p); at < 0 ? who.push(+p) : who.splice(at, 1); show(); });
show();
</script>
```

## Tip calculator
Round amounts, with the sum already done.
> Build a tip calculator for people who just want to leave.
- It suggests totals that are easy to say, such as £55, and tells you what tip that makes.
- Each suggestion says in words whether that's modest or generous.
- Change the bill and the suggestions change with it.
- It gives each person's share when there's more than one of you.
Avoid: a slider from 0 to 30, guilt, starting on the biggest tip.
Done: two people settle up in the time it takes to find their coats.
Also: gratuity, tip, service charge
Stage: 460
```html
<style>
/*kit*/
/*field*/
.u-tipping .two { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
.u-tipping .u-input { font-size: 1.5rem; font-weight: 750; min-height: 56px; }
.u-tipping li label { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0 14px; padding: 12px 14px; background: var(--u-ground); border: 1px solid var(--u-edge); cursor: pointer; }
.u-tipping li + li label { border-top: 0; }
.u-tipping li:first-child label { border-radius: var(--u-r-panel) var(--u-r-panel) 0 0; } .u-tipping li:last-child label { border-radius: 0 0 var(--u-r-panel) var(--u-r-panel); }
.u-tipping li label:has(:checked) { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); }
.u-tipping li label:has(:focus-visible) { position: relative; outline: 3px solid var(--u-ink); outline-offset: 2px; }
.u-tipping li input { position: absolute; opacity: 0; }
.u-tipping strong { grid-column: 1; font-size: 1.75rem; line-height: 1.1; font-weight: 850; letter-spacing: -.045em; }
.u-tipping small { font-size: 1rem; }
.u-tipping > p { margin-top: 14px; font-size: 1.25rem; font-weight: 750; letter-spacing: -.02em; }
</style>
<form class="u-box u-tipping"><div class="two"><div class="u-field"><label for="bill">The bill, in pounds</label><input class="u-input" id="bill" inputmode="decimal" value="48.60"></div><div class="u-field"><label for="heads">People</label><input class="u-input" id="heads" type="number" min="1" max="20" value="2"></div></div><ul role="radiogroup" aria-label="Total to pay"></ul><p role="status"></p></form>
<script>
const bill = document.querySelector('#bill'), heads = document.querySelector('#heads'), choices = document.querySelector('.u-tipping ul'), each = document.querySelector('.u-tipping > p'); let picked = 1;
const show = () => {
  const due = parseFloat(bill.value) || 0, step = due > 80 ? 5 : due > 25 ? 1 : .5, near = share => Math.ceil(due * (1 + share) / step) * step, totals = [near(.06), near(.12), near(.18)], count = Math.max(1, +heads.value || 1);
  choices.innerHTML = totals.map((total, i) => `<li><label><input type="radio" name="total" value="${i}" ${i === picked ? 'checked' : ''}><strong>£${total.toFixed(total % 1 ? 2 : 0)}</strong><small>${['Modest', 'Usual', 'Generous'][i]}</small><small>${due ? Math.round((total - due) / due * 100) : 0}% tip</small></label></li>`).join('');
  each.textContent = count > 1 ? `£${(totals[picked] / count).toFixed(2)} each` : `£${(totals[picked] - due).toFixed(2)} is the tip`;
};
choices.addEventListener('change', event => { picked = +event.target.value; show(); choices.querySelectorAll('input')[picked].focus(); });
for (const field of [bill, heads]) field.addEventListener('input', show); show();
</script>
```

## Currency converter
Type in either side.
> Build a converter for someone standing in a market in Lisbon.
- Both amounts can be typed in, and the other one follows.
- Below it are the prices you'll meet most, already worked out.
- It says when the rate is from, and what the bank's own rate would be.
- It works with no signal, on the last rate it had.
Avoid: a swap button between two boxes that only work one way, six decimal places, flags as the only label.
Done: you know what €35 is before the stallholder has finished talking.
Also: exchange rate, foreign exchange, convert money
Stage: 460
```html
<style>
/*kit*/
/*field*/
.u-swap .u-field { grid-template-columns: 5.5rem 1fr; align-items: center; margin-bottom: 8px; }
.u-swap .u-input { min-height: 68px; font-size: 2.25rem; font-weight: 850; letter-spacing: -.05em; }
.u-swap dl { display: grid; grid-template-columns: repeat(4, 1fr); margin: 18px 0 14px; border: 1px solid; border-radius: var(--u-r-control); overflow: hidden; }
.u-swap dl div { padding: 10px 6px; text-align: center; background: var(--u-ground); } .u-swap dl div + div { border-left: 1px solid; }
.u-swap dd { font-size: 1.125rem; font-weight: 800; letter-spacing: -.03em; }
</style>
<section class="u-box u-swap"><div class="u-field"><label for="eur">Euros</label><input class="u-input" id="eur" inputmode="decimal" value="35"></div><div class="u-field"><label for="gbp">Pounds</label><input class="u-input" id="gbp" inputmode="decimal"></div><dl></dl><p>£1 buys €1.17, as of 09:00 today. Your bank gives you about €1.13.</p></section>
<script>
const rate = 1.17, eur = document.querySelector('#eur'), gbp = document.querySelector('#gbp'), tidy = n => Number.isFinite(n) ? n.toFixed(2).replace(/\.00$/, '') : '';
eur.addEventListener('input', () => { gbp.value = tidy(parseFloat(eur.value) / rate); }); gbp.addEventListener('input', () => { eur.value = tidy(parseFloat(gbp.value) * rate); });
gbp.value = tidy(35 / rate);
document.querySelector('.u-swap dl').innerHTML = [2, 5, 10, 20].map(n => `<div><dt>€${n}</dt><dd>£${(n / rate).toFixed(2)}</dd></div>`).join('');
</script>
```

## Loan calculator
What it costs to borrow, before you borrow it.
> Build the calculator on a credit union's loan page.
- The monthly payment is large, and the interest is right beside it.
- A bar shows how much of what you repay is your own loan and how much is interest.
- Moving either slider changes everything at once.
- The rate used is written in full.
Avoid: hiding the total, "from only £9 a week", a graph nobody asked for.
Done: people see that two more years costs them £300.
Also: mortgage calculator, repayment calculator, borrowing cost
Stage: half 420
```html
<style>
/*kit*/
/*range*/
.u-loan { --w: 32rem; }
.u-loan .top { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.u-loan .top b { display: block; font-size: clamp(2.25rem, 9vw, 3.25rem); line-height: 1; font-weight: 850; letter-spacing: -.06em; }
.u-loan .whole { display: flex; gap: 3px; height: 46px; margin: 18px 0 20px; }
.u-loan .whole span { display: flex; align-items: center; min-width: 5.4rem; padding: 0 12px; font-weight: 650; border-radius: 4px; }
.u-loan .own { flex: 1; color: var(--u-on-accent); background: var(--u-accent); } .u-loan .extra { width: calc(var(--extra) * 100%); color: #17191c; background: #f8b62b; }
.u-loan label { display: flex; justify-content: space-between; font-weight: 650; }
</style>
<section class="u-box u-loan"><div class="top" role="status"><p><b id="monthly"></b>a month</p><p><b id="cost"></b>in interest</p></div><div class="whole" aria-hidden="true"><span class="own">Your loan</span><span class="extra">Interest</span></div><label for="borrow">Borrow<output></output></label><div class="u-range"><input type="range" id="borrow" min="1000" max="15000" step="500" value="6000"></div><label for="years">Pay back over<output></output></label><div class="u-range"><input type="range" id="years" min="1" max="7" value="3"></div><p>Worked out at 8.9% a year, the rate most of our members get.</p></section>
<script>
const loan = document.querySelector('.u-loan'), sliders = loan.querySelectorAll('input'), money = n => `£${Math.round(n).toLocaleString('en-GB')}`;
const show = () => {
  const [sum, years] = [...sliders].map(s => +s.value), r = .089 / 12, months = years * 12, monthly = sum * r / (1 - (1 + r) ** -months), cost = monthly * months - sum;
  loan.querySelector('#monthly').textContent = money(monthly); loan.querySelector('#cost').textContent = money(cost); loan.style.setProperty('--extra', cost / (cost + sum));
  const [a, b] = loan.querySelectorAll('output'); a.textContent = money(sum); b.textContent = `${years} ${years > 1 ? 'years' : 'year'}`;
  for (const s of sliders) s.parentNode.style.setProperty('--at', (s.value - s.min) / (s.max - s.min));
};
for (const s of sliders) s.addEventListener('input', show); show();
</script>
```

## Bank details
Two numbers, typed once and typed right.
> Build the form where a new employee gives their bank details.
- It shows where both numbers are printed on the card.
- The sort code puts its own dashes in, and a pasted number with spaces is fine.
- When the sort code is complete it says which bank it belongs to.
- The account number says how many digits are missing.
Avoid: three tiny boxes that fight with paste, "Invalid", asking for the card's long number.
Done: payday works the first time.
Also: account number, sort code, iban
Stage: 520
```html
<style>
/*kit*/
/*field*/
.u-bank svg { margin-bottom: 18px; }
.u-bank svg text { font: 650 13px var(--u-font); fill: #fff; } .u-bank .ring { fill: none; stroke: #f8b62b; stroke-width: 3; }
.u-bank .u-field + .u-field { margin-top: 16px; }
.u-bank .u-input { max-width: 13rem; font-size: 1.25rem; font-variant-numeric: tabular-nums; }
</style>
<section class="u-box u-bank"><svg viewBox="0 0 320 130" role="img" aria-label="The two numbers are printed along the bottom of your bank card"><path fill="#125f3a" d="M8 0h304v118q0 12-12 12H20q-12 0-12-12z"/><path fill="#f8b62b" d="M28 18h40v28H28z"/><text x="28" y="76">MS N RAHMAN</text><text x="28" y="106">20-14-53</text><text x="112" y="106">31926819</text><rect class="ring" x="20" y="90" width="74" height="24" rx="4"/><rect class="ring" x="104" y="90" width="78" height="24" rx="4"/></svg><div class="u-field"><label for="sort">Sort code</label><input class="u-input" id="sort" inputmode="numeric" autocomplete="off" aria-describedby="sort-note"><p class="u-hint" id="sort-note" role="status">Six digits</p></div><div class="u-field"><label for="account">Account number</label><input class="u-input" id="account" inputmode="numeric" autocomplete="off" aria-describedby="account-note"><p class="u-hint" id="account-note" role="status">Eight digits</p></div></section>
<script>
const sort = document.querySelector('#sort'), account = document.querySelector('#account'), banks = { 20: 'Barclays', 40: 'HSBC', 60: 'NatWest', 30: 'Lloyds', '08': 'the Co-operative Bank' }, digits = (field, most) => field.value.replace(/\D/g, '').slice(0, most);
sort.addEventListener('input', () => { const d = digits(sort, 6); sort.value = d.replace(/(\d\d)(?=\d)/g, '$1-'); document.querySelector('#sort-note').textContent = d.length < 6 ? `${6 - d.length} more` : banks[d.slice(0, 2)] ? `That’s ${banks[d.slice(0, 2)]}` : 'We don’t know this one. Check it against your card'; });
account.addEventListener('input', () => { const d = digits(account, 8); account.value = d; document.querySelector('#account-note').textContent = d.length < 8 ? `${8 - d.length} more` : 'All eight are there'; });
</script>
```

## Payee check
Is this really their account?
> Build the step that checks a name against a bank account before money is sent.
- It checks the name with the other bank and says what came back in one sentence.
- A near miss shows the name the bank has, and offers to use it.
- No match tells you to phone them on a number you already have.
- You can still go on, but the button says what you're doing.
Avoid: a red cross with no advice, a warning on every payment, a phone number taken from the same message.
Done: someone tricked by a fake invoice stops here.
Also: confirmation of payee, name check, recipient verification
Stage: 440
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-payee .row { display: flex; gap: 8px; margin: 6px 0 16px; } .u-payee .u-input { flex: 1; }
.u-payee .says { min-height: 9.5rem; padding: 16px 18px; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-payee .says[data-is="no"] { color: #17191c; background: #ffd6c9; } .u-payee .says[data-is="yes"] { color: #17191c; background: #c9e8d5; } .u-payee .says[data-is="near"] { color: #17191c; background: #ffe7a1; }
.u-payee .says h3 { margin-bottom: 6px; } .u-payee .says .u-btn { margin-top: 12px; }
</style>
<form class="u-box u-payee"><label class="u-label" for="payee">Name on the account ending 6819</label><div class="row"><input class="u-input" id="payee" value="Dunn Plumbing"><button class="u-btn">Check</button></div><div class="says" role="status"></div></form>
<script>
const form = document.querySelector('.u-payee'), payee = form.querySelector('input'), says = form.querySelector('.says'), real = 'Dunne Plumbing Ltd';
const flat = text => text.toLowerCase().replace(/\bltd\b|[^a-z]/g, '');
const check = () => {
  const typed = flat(payee.value), right = flat(real), off = [...typed].filter((letter, i) => letter !== right[i]).length, is = typed === right ? 'yes' : typed.slice(0, 3) === right.slice(0, 3) ? 'near' : 'no';
  says.dataset.is = is; says.innerHTML = { yes: `<h3>It’s them</h3><p>The account belongs to ${real}.</p>`, near: `<h3>Nearly</h3><p>The bank has this as ${real}. If that’s who you mean, use their exact name.</p><button type="button" class="u-btn">Use ${real}</button>`, no: '<h3>That’s not whose account it is</h3><p>Ring them before you pay, on a number you already have. Don’t use one from the message that asked for the money.</p>' }[is];
};
form.addEventListener('submit', event => { event.preventDefault(); check(); }); says.addEventListener('click', event => { if (event.target.matches('button')) { payee.value = real; check(); payee.focus(); } }); check();
</script>
```

## Card controls
Switches for a bank card.
> Build the controls for a teenager's first bank card.
- Freezing the card changes the card itself, so there's no doubt.
- Each switch says what it stops, in the words you'd use.
- When the card is frozen the other switches can't be moved, and say why.
- It says that payments you've already set up will still go out.
Avoid: a settings page three levels down, "Are you sure" for freezing, a padlock as the only sign.
Done: a lost card is frozen before the bus reaches the next stop.
Also: freeze card, lock card, card settings
Stage: 500
```html
<style>
/*kit*/
/*switch*/
.u-card-set svg { margin-bottom: 8px; }
.u-card-set text { font: 750 15px var(--u-font); fill: #fff; }
.u-card-set .ice { opacity: 0; transition: opacity .25s; } .u-card-set.cold .ice { opacity: 1; }
.u-card-set li label { flex: 1; } .u-card-set small { display: block; font-size: 1rem; color: var(--u-muted); }
.u-card-set .u-rows > li:first-child { border: 0; font-size: 1.25rem; font-weight: 750; letter-spacing: -.02em; }
.u-card-set .u-switch:disabled { opacity: .45; cursor: default; }
</style>
<section class="u-box u-card-set"><svg viewBox="0 0 340 200" role="img" aria-label="Bank card ending 4410"><rect width="340" height="200" rx="16" fill="#f2542d"/><circle cx="270" cy="50" r="88" fill="#f8b62b"/><circle cx="60" cy="190" r="70" fill="#7b1832"/><path fill="#fff" d="M28 70h46v34H28z"/><text x="28" y="40">Rosa Lind</text><text x="236" y="176">•••• 4410</text><g class="ice"><rect width="340" height="200" rx="16" fill="#cde9fc"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M170 40v120M118 70l104 60M222 70l-104 60M170 62l-14-14M170 62l14-14M170 138l-14 14M170 138l14 14M137 81l-19 4M137 81l-5-19M203 119l19-4M203 119l5 19M203 81l5-19M203 81l19 4M137 119l-5 19M137 119l-19-4"/></g></svg><ul class="u-rows"><li><label for="freeze">Freeze the card</label><input class="u-switch" type="checkbox" role="switch" id="freeze"></li><li><label for="online">Buying online<small></small></label><input class="u-switch" type="checkbox" role="switch" id="online" checked></li><li><label for="abroad">Paying abroad<small></small></label><input class="u-switch" type="checkbox" role="switch" id="abroad"></li></ul><p role="status">Regular payments still go out while it’s frozen.</p></section>
<script>
const card = document.querySelector('.u-card-set'), [freeze, ...rest] = card.querySelectorAll('input');
const show = () => { const cold = freeze.checked; card.classList.toggle('cold', cold); card.querySelector('svg').ariaLabel = `Bank card ending 4410${cold ? ', frozen' : ''}`; for (const s of rest) { s.disabled = cold; s.parentNode.querySelector('small').textContent = cold ? 'Unfreeze the card to change this' : s.checked ? 'Allowed' : 'Turned down'; } };
card.addEventListener('change', show); show();
</script>
```

## Invoice
Who owes what, by when, and how to pay it.
> Build the invoice a garden designer sends.
- The amount and the date it's due come first, before any address.
- Every line says what was done, not only a code.
- How to pay is on the same page, with the reference to use.
- It prints on one sheet, without the buttons.
Avoid: a logo that takes a third of the page, "Net 30", the total in small type at the bottom.
Done: the client can pay it without writing back.
Also: bill, invoice template, request for payment
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-inv { --w: 34rem; }
.u-inv.sheet { padding: clamp(18px, 5vw, 34px); border-radius: 0; }
.u-inv header { display: flex; justify-content: space-between; gap: 16px; padding-bottom: 22px; }
.u-inv .u-big { font-size: clamp(3rem, 13vw, 4.75rem); }
.u-inv header p:last-child { text-align: right; }
.u-inv table { width: 100%; border-collapse: collapse; } .u-inv :is(th, td) { padding: 10px 0; font-weight: 400; text-align: left; border-top: 1px solid var(--u-line); vertical-align: top; } .u-inv td { text-align: right; white-space: nowrap; }
.u-inv tfoot :is(th, td) { font-size: 1.25rem; font-weight: 800; border-top: 1px solid; }
.u-inv dl { display: grid; grid-template-columns: auto 1fr; gap: 2px 18px; margin: 18px 0; padding: 14px 16px; background: var(--u-tint); } .u-inv dd { font-weight: 700; }
@media print { .u-inv button { display: none; } .u-inv.sheet { border: 0; } }
</style>
<article class="u-box sheet u-inv"><header><div><p class="u-big">£744</p><p>due by Friday 15 January</p></div><p><b>Hazel Okoro Gardens</b><br>Invoice 118</p></header><table><tbody><tr><th scope="row">Planting plan for the back garden</th><td>£420.00</td></tr><tr><th scope="row">Two visits to choose trees, 3 hours</th><td>£135.00</td></tr><tr><th scope="row">Three river birches, delivered</th><td>£189.00</td></tr></tbody><tfoot><tr><th scope="row">To pay</th><td>£744.00</td></tr></tfoot></table><dl><dt>Pay to</dt><dd>H Okoro, 08-92-99, 6554 2190</dd><dt>Reference</dt><dd>LINDEN 118</dd></dl><button type="button" class="u-btn" onclick="print()">Print</button></article>
```

## Payslip
Where the rest of it went.
> Build the payslip for a cook at a school.
- It starts with the amount that lands in the bank.
- One bar shows the whole wage, and each thing taken out is a slice of it.
- Every slice has its name and amount, and one line on what it's for.
- It points out anything that changed since last month.
Avoid: three columns of codes, "NI", "YTD" with nobody to explain it, a doughnut.
Done: someone on their first job can tell where £340 went.
Also: pay stub, salary breakdown, wage slip
Stage: half 440
```html
<style>
/*kit*/
.u-payslip { --w: 34rem; }
.u-payslip .bar { display: flex; gap: 3px; height: 74px; margin: 16px 0 8px; } .u-payslip .bar i { flex: var(--n) 0 0; background: var(--k); } .u-payslip .bar i:first-child { border-radius: 6px 0 0 6px; } .u-payslip .bar i:last-child { border-radius: 0 6px 6px 0; }
.u-payslip li::before { content: ""; flex: none; align-self: flex-start; width: 18px; height: 18px; margin-top: 3px; background: var(--k); border-radius: 3px; }
.u-payslip li:first-child { border: 0; } .u-payslip small { display: block; font-size: 1rem; color: var(--u-muted); }
</style>
<section class="u-box u-payslip"><p>In your bank on 28 January</p><p class="u-big">£1,652</p><div class="bar" aria-hidden="true"></div><ul class="u-rows"></ul></section>
<script>
const parts = [['Yours', 1652, 'Of the £1,993 you earned', '#125f3a'], ['Income tax', 189, 'Schools, roads and hospitals', '#f2542d'], ['National Insurance', 76, 'Counts towards your state pension', '#f8b62b'], ['Workplace pension', 76, 'Yours too, later. £12 more than last month', '#f78fb3']];
document.querySelector('.u-payslip .bar').innerHTML = parts.map(([, n, , k]) => `<i style="--n: ${n}; --k: ${k}"></i>`).join('');
document.querySelector('.u-payslip ul').innerHTML = parts.map(([name, n, why, k]) => `<li style="--k: ${k}"><span>${name}<small>${why}</small></span><b>£${n.toLocaleString('en-GB')}</b></li>`).join('');
</script>
```

## Tax bands
Only the part above the line is taxed at the higher rate.
> Build the picture that explains income tax bands.
- Pay pours into the bands from the bottom, and each is taxed at its own rate.
- Moving the slider shows that a pay rise never leaves you with less.
- It gives the tax in pounds and as a share of all you earn.
- Bands you haven't reached are drawn but empty.
Avoid: a table of thresholds, "you are a 40% taxpayer", colours that suggest danger.
Done: someone stops worrying about being "pushed into" a band.
Also: tax calculator, tax brackets, income tax
Stage: half 460
```html
<style>
/*kit*/
/*range*/
.u-tax { --w: 32rem; }
.u-tax ol { display: grid; gap: 4px; margin: 14px 0 10px; }
.u-tax li { color: #17191c; position: relative; display: flex; align-items: center; justify-content: space-between; height: 66px; padding: 0 16px; overflow: hidden; background: #fff; border: 1px solid; border-radius: 4px; }
.u-tax li::before { content: ""; position: absolute; inset: 0; background: var(--k); transform-origin: left; scale: var(--in) 1; } .u-tax li > * { position: relative; }
.u-tax li b { font-size: 1.375rem; letter-spacing: -.03em; }
.u-tax label { display: flex; justify-content: space-between; font-weight: 650; }
</style>
<section class="u-box u-tax"><h3 role="status"></h3><ol></ol><label for="salary">Paid in a year<output></output></label><div class="u-range"><input type="range" id="salary" min="8000" max="80000" step="1000" value="58000"></div></section>
<script>
const bands = [[50270, Infinity, .4, '#f2542d'], [12570, 50270, .2, '#f8b62b'], [0, 12570, 0, '#9fd3b6']], tax = document.querySelector('.u-tax'), salary = tax.querySelector('input'), pounds = n => `£${Math.round(n).toLocaleString('en-GB')}`;
const show = () => {
  const paid = +salary.value; let due = 0;
  tax.querySelector('ol').innerHTML = bands.map(([from, to, rate, k]) => { const inside = Math.max(0, Math.min(paid, to) - from), most = Math.min(to, 80000) - from; due += inside * rate; return `<li style="--in: ${inside / most}; --k: ${k}"><b>${rate ? `${rate * 100}% of ${pounds(inside)}` : `${pounds(inside)} tax-free`}</b><span>${rate ? pounds(inside * rate) : ''}</span></li>`; }).join('');
  tax.querySelector('h3').textContent = due ? `${pounds(due)} in tax, ${(due / paid * 100).toFixed(0)}% of all you earn` : 'No tax to pay';
  tax.querySelector('output').textContent = pounds(paid); salary.parentNode.style.setProperty('--at', (paid - 8000) / 72000);
};
salary.addEventListener('input', show); show();
</script>
```

## Order book
What people will pay, and what others will take.
> Build the order book for a market that trades second-hand bikes.
- Buyers are on one side and sellers on the other, with the best price of each in the middle.
- The length of each bar is how many there are at that price.
- The gap between the two is written out.
- Pressing a price puts it in the ticket below.
Avoid: neon on black, flashing at every change, prices that jump about while you aim.
Done: you can see that £180 is where most buyers are waiting.
Also: market depth, bids and asks, limit orders
Stage: half 440
```html
<style>
/*kit*/
.u-order-book { --w: 34rem; }
.u-order-book .gap { margin-bottom: 14px; }
.u-order-book .sides { display: grid; grid-template-columns: 1fr 1fr; gap: 0 4px; }
.u-order-book h4 { padding-bottom: 6px; font-weight: 650; } .u-order-book .sell h4 { text-align: left; } .u-order-book .buy h4 { text-align: right; }
.u-order-book ul { display: grid; gap: 4px; }
.u-order-book button { position: relative; display: flex; justify-content: space-between; width: 100%; padding: 9px 12px; font: 1rem/1.3 var(--u-font); color: inherit; background: none; border: 1px solid transparent; cursor: pointer; } .u-order-book .buy button { flex-direction: row-reverse; }
.u-order-book button::before { content: ""; position: absolute; inset: 0 auto 0 0; z-index: -1; width: calc(var(--n) * 100%); background: #f7a58e; background: light-dark(#f7a58e, #8f4a38); } .u-order-book .buy button::before { inset: 0 0 0 auto; background: #8fcaa9; background: light-dark(#8fcaa9, #2f6b4c); }
.u-order-book .sides { isolation: isolate; } .u-order-book button:hover { border-color: var(--u-ink); } .u-order-book button b { font-size: 1.125rem; }
.u-order-book > p:last-child { margin-top: 16px; padding-top: 12px; font-size: 1.125rem; font-weight: 650; border-top: 1px solid; }
</style>
<section class="u-box u-order-book"><h3 class="gap">£7 between buyers and sellers</h3><div class="sides"><div class="buy"><h4>Will pay</h4><ul></ul></div><div class="sell"><h4>Will take</h4><ul></ul></div></div><p role="status">Press a price to use it</p></section>
<script>
const bids = [[188, 2], [185, 5], [180, 14], [175, 8], [170, 4]], asks = [[195, 3], [199, 6], [205, 4], [210, 9], [225, 11]], root = document.querySelector('.u-order-book'), rows = (list, verb) => list.map(([price, n]) => `<li><button type="button" data-say="${verb} at £${price}. ${n} ${verb === 'Sell' ? 'buyers' : 'sellers'} at that price" style="--n: ${n / 14}"><b>£${price}</b>${n}</button></li>`).join('');
root.querySelector('.buy ul').innerHTML = rows(bids, 'Sell'); root.querySelector('.sell ul').innerHTML = rows(asks, 'Buy');
root.addEventListener('click', event => { const button = event.target.closest('button'); if (button) root.querySelector('[role=status]').textContent = button.dataset.say; });
</script>
```

## Donation amount
What the money turns into.
> Build the giving form for a sanctuary for old donkeys.
- Each amount is shown as what it buys, in things you can picture.
- You can give once or every month, and the words change to match.
- Your own amount works out what it would buy too.
- The button repeats exactly what will be taken, and how often.
Avoid: a sad photograph, the monthly option chosen for you, "just the price of a coffee".
Done: people give an amount they chose, not one they were nudged into.
Also: give, charity donation, contribution
Stage: half 480
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-give { --w: 32rem; }
.u-give .often { display: flex; gap: 8px; margin: 14px 0; }
.u-give .sums { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
.u-give .sums .u-btn { flex-direction: column; gap: 2px; padding: 12px 8px 14px; font-weight: 400; text-align: center; } .u-give .sums b { font-size: 2rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; }
.u-give .u-field { grid-template-columns: auto 7rem; align-items: center; justify-content: start; gap: 12px; margin-bottom: 16px; }
.u-give .main { width: 100%; min-height: 54px; font-size: 1.125rem; }
</style>
<section class="u-box u-give"><h3>Look after a donkey</h3><div class="often" role="group" aria-label="How often"><button type="button" class="u-btn">Once</button><button type="button" class="u-btn">Every month</button></div><div class="sums" role="group" aria-label="How much"></div><div class="u-field"><label for="own">Another amount, £</label><input class="u-input" id="own" inputmode="numeric" maxlength="4"></div><button type="button" class="u-btn main"></button></section>
<script>
const give = document.querySelector('.u-give'), [once, monthly] = give.querySelectorAll('.often button'), sums = give.querySelector('.sums'), own = give.querySelector('#own'), send = give.querySelector('.main'), buys = [[6, 'a bale of hay'], [14, 'a hoof trim'], [30, 'a visit from the vet']]; let every = false, sum = 14;
sums.innerHTML = buys.map(([n, what]) => `<button type="button" class="u-btn" data-n="${n}"><b>£${n}</b>${what}</button>`).join('');
const show = () => { once.ariaPressed = !every; monthly.ariaPressed = every; for (const b of sums.children) b.ariaPressed = +b.dataset.n === sum && !own.value; const bales = Math.floor(sum / 6); send.textContent = sum ? `Give £${sum}${every ? ' every month' : ' once'}${own.value && bales ? `: ${bales} ${bales > 1 ? 'bales' : 'bale'} of hay` : ''}` : 'Choose an amount'; send.disabled = !sum; };
once.addEventListener('click', () => { every = false; show(); }); monthly.addEventListener('click', () => { every = true; show(); });
sums.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { sum = +b.dataset.n; own.value = ''; show(); } }); own.addEventListener('input', () => { own.value = own.value.replace(/\D/g, ''); sum = +own.value; show(); }); show();
</script>
```

## Cash count
What's in the till, note by note.
> Build the end-of-day cash count for a corner shop.
- You type how many of each there are, never the sum.
- The total runs along the bottom and says how far it is from what the till expects.
- Being a little out is fine, and it says so.
- Enter goes to the next one down, so you can keep your eyes on the coins.
Avoid: asking for the total only, red for being 20p out, a mouse.
Done: two tired people can count it once and go home.
Also: till count, denominations, cashing up
Stage: 540
```html
<style>
/*kit*/
/*field*/
.u-cash-count li { display: grid; grid-template-columns: 4.25rem 5rem 1fr; align-items: center; gap: 12px; padding: 4px 0; }
.u-cash-count li label { justify-self: start; min-width: 3.6rem; padding: 5px 8px; font-weight: 750; text-align: center; color: #17191c; background: var(--k); border: 1px solid #17191c; } .u-cash-count .coin label { min-width: 44px; height: 44px; padding: 10px 0; border-radius: 50%; }
.u-cash-count .u-input { min-height: 42px; text-align: center; } .u-cash-count output { text-align: right; }
.u-cash-count > p { display: flex; justify-content: space-between; align-items: baseline; gap: 14px; margin-top: 12px; padding-top: 12px; border-top: 1px solid; } .u-cash-count > p b { font-size: 2.25rem; line-height: 1; font-weight: 850; letter-spacing: -.05em; } .u-cash-count > p span { text-align: right; }
</style>
<section class="u-box u-cash-count"><ul></ul><p role="status"></p></section>
<script>
const kinds = [[20, '£20', 7, '#d9c6ea'], [10, '£10', 11, '#f7c7a3'], [5, '£5', 6, '#b9d8f2'], [2, '£2', 9, '#f3dc9a'], [1, '£1', 23, '#f3dc9a'], [.5, '50p', 14, '#dfe1e4'], [.2, '20p', 31, '#dfe1e4']], expected = 333, till = document.querySelector('.u-cash-count');
till.firstChild.innerHTML = kinds.map(([n, name, count, k], i) => `<li class="${n < 5 ? 'coin' : ''}" style="--k: ${k}"><label for="k${i}">${name}</label><input class="u-input" id="k${i}" inputmode="numeric" value="${count}"><output></output></li>`).join('');
const fields = [...till.querySelectorAll('input')];
const show = () => { let sum = 0; fields.forEach((f, i) => { const worth = (parseInt(f.value) || 0) * kinds[i][0]; sum += worth; f.nextSibling.textContent = `£${worth.toFixed(2)}`; }); const off = sum - expected; till.lastChild.innerHTML = `<b>£${sum.toFixed(2)}</b><span>${Math.abs(off) < .01 ? 'Exactly right' : `£${Math.abs(off).toFixed(2)} ${off > 0 ? 'over' : 'short'}${Math.abs(off) < 2 ? ', which is fine' : '. Count again'}`}</span>`; };
till.addEventListener('input', show); till.addEventListener('keydown', event => { if (event.key === 'Enter') { const next = fields[fields.indexOf(event.target) + 1] ?? fields[0]; next.focus(); next.select(); } }); show();
</script>
```

## Tap to pay
The screen a customer holds their card against.
> Build the payment screen for a market trader's phone.
- The amount is big enough to read from the other side of the stall.
- The place to hold the card is drawn, with a card in it.
- It says to keep the card still while it reads, and then that it's paid.
- If the card is taken away too soon it says so, and nothing is charged.
Avoid: a spinner on its own, "Transaction approved", a beep with nothing to see.
Done: a customer who's never seen it knows where to put the card.
Also: contactless, card reader, payment terminal
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-tap { --w: 19rem; text-align: center; }
.u-tap .screen { padding: 22px 20px 40px; color: #fff; background: #17191c; border-radius: var(--u-r-panel); transition: background-color .2s; }
.u-tap[data-at="done"] .screen { background: #146534; }
.u-tap svg { width: 190px; margin: 14px auto 0; overflow: visible; }
.u-tap .held { transition: translate .25s; translate: 0 26px; } .u-tap:not([data-at="ready"], [data-at="lost"]) .held { translate: 0 0; }
.u-tap .wave { opacity: .25; } .u-tap[data-at="reading"] .wave { animation: u-wave .7s infinite; } .u-tap[data-at="reading"] .wave + .wave { animation-delay: .15s; } .u-tap[data-at="reading"] .wave + .wave + .wave { animation-delay: .3s; }
@keyframes u-wave { 50% { opacity: 1; } }
.u-tap [role=status] { min-height: 1.4em; margin-top: 14px; font-size: 1.1875rem; font-weight: 700; } .u-tap .u-btn { margin-top: 14px; }
</style>
<section class="u-box u-tap" data-at="ready"><div class="screen"><p class="u-big">£7.50</p><p role="status"></p><svg viewBox="0 0 190 130" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path class="wave" d="M78 32q17-12 34 0"/><path class="wave" d="M66 20q29-21 58 0"/><path class="wave" d="M54 8q41-30 82 0"/></g><g class="held"><rect x="35" y="48" width="120" height="76" rx="8" fill="#f8b62b"/><path fill="#17191c" d="M35 62h120v14H35z"/><path fill="#fff" d="M46 90h28v18H46z"/></g></svg></div><button type="button" class="u-btn">Hold a card to it</button></section>
<script>
const tap = document.querySelector('.u-tap'), says = tap.querySelector('[role=status]'), hold = tap.querySelector('button'); let timer;
const go = (at, text, button) => { tap.dataset.at = at; says.textContent = text; hold.textContent = button; };
hold.addEventListener('click', () => {
  clearTimeout(timer); const { at } = tap.dataset;
  if (at === 'reading') return go('lost', 'Too quick. Nothing was taken', 'Try again');
  if (at === 'done') return go('ready', 'Hold your card here', 'Hold a card to it');
  go('reading', 'Keep it still', 'Take the card away'); timer = setTimeout(() => go('done', 'Paid. Thank you', 'Next customer'), 1900);
});
go('ready', 'Hold your card here', 'Hold a card to it');
</script>
```

## Subscriptions
Everything that leaves without being asked.
> Build the list of someone's subscriptions in a bank app.
- It adds up to a year, because that's the number that surprises people.
- Each one says when you last used it.
- The ones you've stopped using come first.
- Cancelling happens here and can be undone.
Avoid: a wall of logos, the monthly total only, a link to somewhere you can "learn how to cancel".
Done: at least one of them gets cancelled.
Also: recurring payments, memberships, direct debits
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-subs { --w: 34rem; }
.u-subs h3 { margin-bottom: 14px; font-size: 1.875rem; }
.u-subs li { flex-wrap: wrap; } .u-subs li div { flex: 1 1 12rem; } .u-subs b { font-size: 1.125rem; } .u-subs .idle { color: var(--u-danger); }
.u-subs li.gone :is(b, .cost) { text-decoration: line-through; text-decoration-thickness: 2px; }
.u-subs .cost { min-width: 4.5rem; text-align: right; font-weight: 700; }
</style>
<section class="u-box u-subs"><h3 role="status"></h3><ul class="u-rows"></ul></section>
<script>
const subs = [['Gym by the station', 32, 'Not since March', 1], ['Film club', 9.99, 'Not since the summer', 1], ['Phone', 14, 'Used today', 0], ['Vegetable box', 13.5, 'Used last Friday', 0]], gone = new Set(), box = document.querySelector('.u-subs');
box.lastChild.innerHTML = subs.map(([name, , used, idle]) => `<li><div><b>${name}</b><br><span class="${idle ? 'idle' : ''}">${used}</span></div><span class="cost"></span><button type="button" class="u-btn"></button></li>`).join('');
const show = () => {
  const year = subs.reduce((sum, [, cost], i) => sum + (gone.has(i) ? 0 : cost * 12), 0), saved = [...gone].reduce((sum, i) => sum + subs[i][1] * 12, 0);
  box.firstChild.textContent = `£${Math.round(year).toLocaleString('en-GB')} a year${saved ? `. That’s £${Math.round(saved)} less` : ' on these four'}`;
  subs.forEach(([name, cost], i) => { const row = box.lastChild.children[i], off = gone.has(i), button = row.querySelector('button'); row.classList.toggle('gone', off); row.querySelector('.cost').textContent = `£${cost.toFixed(2)}`; button.textContent = off ? 'Keep it' : 'Cancel'; button.ariaLabel = `${off ? 'Keep' : 'Cancel'} ${name}`; });
};
box.addEventListener('click', event => { const row = event.target.closest('button')?.closest('li'); if (!row) return; const i = [...row.parentNode.children].indexOf(row); gone.has(i) ? gone.delete(i) : gone.add(i); show(); }); show();
</script>
```
