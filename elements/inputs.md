---
title: Text inputs
order: 2
group: The basics
intro: Places to type, attach and sign. A sunken edge means fill this in. Labels stay visible, and errors say what to do next.
ink: cobalt
cover: signature-pad 520
---

## Text area
Grows as you write and warns you only near the limit.
> Build the message box a guest uses to introduce themselves to a host.
- The box grows with the text, up to about ten lines, then scrolls.
- The count stays hidden until 50 characters are left.
- Going over the limit is allowed. The count says how many to remove, and nothing typed is thrown away.
- A hint under the label says what is useful to include.
Avoid: a counter shown from the first letter, cutting off pasted text, a resize handle as the only way to get more room.
Done: pasting a long message keeps every word and says exactly how much to trim.
Also: textarea, multiline, autosize
Stage: 340
```html
<style>
/*field*/
.u-text-area textarea { min-height: 104px; max-height: 260px; padding: 12px; line-height: 1.45; resize: none; field-sizing: content; }
</style>
<div class="u-field u-text-area">
  <label for="about">Message to Ines</label>
  <p class="u-hint" id="about-hint">Say who’s coming and roughly when you’ll arrive.</p>
  <textarea class="u-input" id="about" aria-describedby="about-hint about-count">Hi Ines, there are two of us plus a very calm greyhound. Our train gets in at 16:20, so we should be with you before five. </textarea>
  <p class="u-hint" id="about-count" role="status"></p>
</div>
<script>
const box = document.getElementById('about'), count = document.getElementById('about-count'), limit = 160;
const update = () => {
  const left = limit - box.value.length;
  count.classList.toggle('bad', left < 0);
  count.textContent = left > 50 ? '' : left < 0 ? `Remove ${-left} characters to send this` : `${left} characters left`;
};
box.addEventListener('input', update);
update();
</script>
```

## Search field
Shows matches as you type and never a dead end.
> Build the search box for a recipe site, with results under it.
- Results appear while typing, with the matching letters marked.
- Arrow keys move through results and Enter opens one.
- A clear button appears once there is something to clear.
- When nothing matches, suggest something useful instead of saying "No results".
Avoid: a magnifying glass as the only label, waiting for Enter, results that shuffle while you read them.
Done: typing "le" and pressing the down arrow twice lands on a real recipe.
Also: search bar, search box, search input
Stage: 380
```html
<style>
/*field*/
.u-find { align-content: start; min-height: 316px; }
.u-find .u-input { padding-right: 44px; }
.u-find ul { margin: 0; padding: 0; list-style: none; }
.u-find li { padding: 9px 12px 10px; border-bottom: 1px solid var(--u-line); cursor: pointer; }
.u-find li[aria-selected="true"], .u-find li:hover { color: var(--u-on-accent); background: var(--u-accent); }
.u-find mark { color: inherit; background: none; font-weight: 750; text-decoration: underline; text-underline-offset: 3px; }
</style>
<div class="u-field u-find">
  <label for="find">Find a recipe</label>
  <input class="u-input" id="find" type="search" role="combobox" aria-expanded="true" aria-controls="hits" autocomplete="off" value="le">
  <ul id="hits" role="listbox" aria-label="Recipes"></ul>
  <p class="u-hint" role="status"></p>
</div>
<script>
const recipes = ['Leek and potato soup', 'Lemon tart', 'Lentil ragù', 'Apple crumble', 'Pickled beetroot', 'Charred cabbage', 'Roast pepper romesco', 'Noodle broth'];
const find = document.getElementById('find'), hits = document.getElementById('hits'), note = document.querySelector('.u-find [role=status]');
let at = -1;
const draw = () => {
  const words = find.value.trim(), shown = recipes.filter(name => name.toLowerCase().includes(words.toLowerCase()));
  at = -1;
  hits.replaceChildren(...shown.slice(0, 5).map((name, i) => {
    const item = document.createElement('li'), from = name.toLowerCase().indexOf(words.toLowerCase());
    item.id = `hit-${i}`; item.role = 'option';
    item.append(name.slice(0, from), Object.assign(document.createElement('mark'), { textContent: name.slice(from, from + words.length) }), name.slice(from + words.length));
    return item;
  }));
  note.textContent = shown.length ? '' : `Nothing called “${words}”. Try an ingredient, such as leek or lemon.`;
};
find.addEventListener('input', draw);
find.addEventListener('keydown', event => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key], all = [...hits.children];
  if (event.key === 'Enter' && all[at]) { find.value = all[at].textContent; draw(); }
  if (!step || !all.length) return;
  event.preventDefault();
  at = (at + step + all.length) % all.length;
  all.forEach((item, i) => item.setAttribute('aria-selected', i === at));
  find.setAttribute('aria-activedescendant', all[at].id);
});
hits.addEventListener('click', event => { find.value = event.target.closest('li').textContent; draw(); find.focus(); });
draw();
</script>
```

## Password field
Says how much is left to type, in words.
> Build the "choose a password" field for a new account.
- One rule only: at least 12 characters. The hint counts down as you type.
- A "Show" button reveals the text and keeps the cursor where it was.
- Pasting works, and password managers are offered through autocomplete.
- If Caps Lock is on, say so.
Avoid: a five-colour strength bar, rules about symbols and capitals, clearing the field after an error, an eye icon with no name.
Done: a password manager can fill it in one step, and nobody has to guess the rule.
Also: password input, password strength, show password
```html
<style>
/*field*/
.u-password-field { position: relative; }
.u-password-field .u-input { padding-right: 76px; }
.u-password-field button { position: absolute; right: 5px; bottom: 5px; min-height: 36px; padding: 0 12px; font: 600 1rem/1 var(--u-font); color: var(--u-accent); background: none; border: 0; border-radius: 4px; cursor: pointer; }
.u-password-field button:hover { background: var(--u-tint); }
</style>
<form class="u-field">
  <label for="pass">Choose a password</label>
  <div class="u-password-field">
    <input class="u-input" id="pass" type="password" autocomplete="new-password" aria-describedby="pass-hint">
    <button type="button" aria-pressed="false">Show</button>
  </div>
  <p class="u-hint" id="pass-hint">At least 12 characters. Four random words work well.</p>
</form>
<script>
const pass = document.getElementById('pass'), hint = document.getElementById('pass-hint'), show = document.querySelector('.u-password-field button');
pass.addEventListener('input', () => {
  const left = 12 - pass.value.length;
  hint.textContent = !pass.value ? 'At least 12 characters. Four random words work well.' : left > 0 ? `${left} more character${left === 1 ? '' : 's'}` : 'Long enough';
});
pass.addEventListener('keyup', event => { if (event.getModifierState?.('CapsLock')) hint.textContent = 'Caps Lock is on'; });
show.addEventListener('click', () => {
  const hidden = pass.type === 'text', at = pass.selectionStart;
  pass.type = hidden ? 'password' : 'text';
  show.textContent = hidden ? 'Show' : 'Hide';
  show.setAttribute('aria-pressed', !hidden);
  pass.focus(); pass.setSelectionRange(at, at);
});
</script>
```

## Number field
For small counts you'd rather tap than type.
> Build the field for how many people are coming to dinner, from 1 to 12.
- Minus and plus sit on either side of the number, each at least 44px.
- Holding a button keeps going. Typing a number works too.
- At the smallest and largest value the button goes quiet and a line says why.
- The number doesn't change when someone scrolls past.
Avoid: tiny stacked arrows, using this for years or prices, letting it go to zero and showing an error later.
Done: you can get from 2 to 9 without lifting your finger.
Also: number input, spin button, numeric input, stepper input
```html
<style>
/*btn*/
/*field*/
.u-count { display: flex; }
.u-count .u-btn { --pad: 0; width: 50px; min-height: 50px; border-radius: var(--u-r-control) 0 0 var(--u-r-control); touch-action: none; }
.u-count .u-btn:last-child { border-radius: 0 var(--u-r-control) var(--u-r-control) 0; }
.u-count .u-btn[aria-disabled="true"] { color: var(--u-edge); cursor: default; }
.u-count input { width: 76px; margin: 0 -1px; font-size: 1.375rem; font-weight: 650; text-align: center; border-radius: 0; appearance: textfield; }
.u-count input::-webkit-inner-spin-button { appearance: none; }
.u-count :focus-visible { z-index: 1; }
</style>
<div class="u-field" style="width: 176px">
  <label for="people">People at dinner</label>
  <div class="u-count">
    <button type="button" class="u-btn" data-by="-1" aria-label="One fewer"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>
    <input class="u-input" id="people" type="number" min="1" max="12" value="2" aria-describedby="people-hint">
    <button type="button" class="u-btn" data-by="1" aria-label="One more"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
  </div>
  <p class="u-hint" id="people-hint" role="status">Seats 12</p>
</div>
<script>
const people = document.getElementById('people'), keys = document.querySelectorAll('.u-count button'), hint = document.getElementById('people-hint');
const set = value => {
  people.value = Math.min(12, Math.max(1, value || 1));
  keys[0].setAttribute('aria-disabled', people.value === '1');
  keys[1].setAttribute('aria-disabled', people.value === '12');
  hint.textContent = people.value === '12' ? 'That’s a full table' : 'Seats 12';
};
for (const key of keys) {
  let wait;
  const go = () => set(+people.value + +key.dataset.by);
  const hold = gap => { go(); wait = setTimeout(hold, gap, 110); };
  key.addEventListener('pointerdown', () => hold(420));
  for (const type of ['pointerup', 'pointerleave', 'pointercancel']) key.addEventListener(type, () => clearTimeout(wait));
  key.addEventListener('click', event => { if (!event.detail) go(); }); // keyboard
}
people.addEventListener('change', () => set(+people.value));
</script>
```

## Amount field
Money in, with what they'll get worked out for you.
> Build the amount field for sending pounds to a friend in Lisbon.
- The currency sits in the field and can't be deleted.
- Thousands separators appear when you leave the field, never while you type.
- The amount they receive and the fee update as you type.
- It opens the number keyboard with a decimal point on phones.
Avoid: a spinner on the number, rounding what someone typed, hiding the fee until the next step.
Done: typing 1250 and leaving shows 1,250.00, and the fee is clear before you continue.
Also: currency input, money input
Stage: 300
```html
<style>
/*field*/
.u-amount { position: relative; }
.u-amount b { position: absolute; left: 14px; top: 15px; font-size: 1.75rem; line-height: 1.3; font-weight: 700; }
.u-amount .u-input { min-height: 66px; padding-left: 40px; font-size: 1.75rem; font-weight: 700; letter-spacing: -.01em; }
.u-sums { display: grid; grid-template-columns: 1fr auto; gap: 4px 16px; margin: 4px 0 0; }
.u-sums dd { margin: 0; font-weight: 650; text-align: right; }
.u-sums dt { color: var(--u-muted); }
</style>
<div class="u-field">
  <label for="amount">You send</label>
  <div class="u-amount"><b aria-hidden="true">£</b><input class="u-input" id="amount" inputmode="decimal" autocomplete="off" value="250.00" aria-label="You send, in pounds"></div>
  <dl class="u-sums"><dt>Our fee</dt><dd id="fee"></dd><dt>Marta gets</dt><dd id="gets"></dd></dl>
</div>
<script>
const amount = document.getElementById('amount'), money = (value, code) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: code }).format(value);
const read = () => Number(amount.value.replace(/[^\d.]/g, '')) || 0;
const update = () => {
  const value = read(), fee = value ? Math.max(.6, value * .004) : 0;
  document.getElementById('fee').textContent = money(fee, 'GBP');
  document.getElementById('gets').textContent = money(Math.max(0, value - fee) * 1.1482, 'EUR');
};
amount.addEventListener('input', update);
amount.addEventListener('focus', () => { amount.value = amount.value.replaceAll(',', ''); });
amount.addEventListener('blur', () => { amount.value = read().toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); });
update();
</script>
```

## One-time code
Six boxes that are really one field.
> Build the field for a six-digit code sent by text message.
- It is a single input, so pasting and the phone's autofill just work.
- Spaces and dashes in a pasted code are ignored.
- The sixth digit submits it. A wrong code stays visible so it can be corrected.
- "Send a new code" unlocks after 30 seconds and shows the wait.
Avoid: six separate inputs, a submit button that is still needed after the last digit, clearing everything after one mistake.
Done: pasting "482 913" fills all six boxes and checks the code. The right one here is 482913.
Also: otp, input otp, pin input, verification code
Stage: 300
```html
<style>
/*field*/
.u-otp { position: relative; display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; max-width: 20rem; }
.u-otp span { display: grid; place-items: center; height: 60px; padding-top: 3px; box-sizing: border-box; font-size: 1.75rem; font-weight: 700; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-control); box-shadow: inset 0 3px var(--u-panel); }
.u-otp input { position: absolute; inset: 0; box-sizing: border-box; width: 100%; height: 100%; margin: 0; opacity: 0; font-size: 1rem; cursor: text; }
.u-otp:focus-within span.at { outline: 3px solid var(--u-accent); outline-offset: 1px; }
.u-otp.bad span { border-color: var(--u-danger); }
.u-again { justify-self: start; padding: 6px 0; font: inherit; color: var(--u-accent); text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; }
.u-again[aria-disabled="true"] { color: var(--u-muted); text-decoration: none; cursor: default; }
</style>
<div class="u-field" style="width: auto">
  <label for="code">Enter the code we sent to 07700&nbsp;900&nbsp;431</label>
  <div class="u-otp"><span></span><span></span><span></span><span></span><span></span><span></span><input id="code" inputmode="numeric" autocomplete="one-time-code" aria-describedby="code-note"></div>
  <p class="u-hint" id="code-note" role="status">It arrives within a minute</p>
  <button type="button" class="u-again" aria-disabled="true"></button>
</div>
<script>
const code = document.getElementById('code'), wrap = document.querySelector('.u-otp'), cells = wrap.querySelectorAll('span'), note = document.getElementById('code-note'), again = document.querySelector('.u-again');
code.addEventListener('input', () => {
  code.value = code.value.replace(/\D/g, '').slice(0, 6);
  cells.forEach((cell, i) => { cell.textContent = code.value[i] ?? ''; cell.classList.toggle('at', i === Math.min(code.value.length, 5)); });
  const full = code.value.length === 6, right = code.value === '482913';
  wrap.classList.toggle('bad', full && !right);
  note.classList.toggle('bad', full && !right);
  note.textContent = !full ? 'It arrives within a minute' : right ? 'Confirmed. Signing you in' : 'That code isn’t right. Check the last text we sent';
});
code.value = '482';
code.dispatchEvent(new Event('input'));
let left;
const tick = () => {
  again.setAttribute('aria-disabled', left > 0);
  again.textContent = left > 0 ? `Send a new code in ${left} seconds` : 'Send a new code';
  if (left-- > 0) setTimeout(tick, 1000);
};
const wait = () => { left = 30; tick(); };
again.addEventListener('click', () => { if (again.ariaDisabled !== 'true') { note.textContent = 'New code sent'; wait(); } });
wait();
</script>
```

## Phone field
Country code and number, forgiving about spaces.
> Build a phone number field for a delivery app that works in five countries.
- The country is chosen from a list that shows its name and code.
- The number is grouped the way people in that country write it.
- Pasting a full number with a country code sets the country too.
- A leading zero is accepted and quietly handled.
Avoid: flags without names, an error for spaces or brackets, a separate field for each part of the number.
Done: pasting "+351 912 345 678" switches to Portugal and leaves only the local part.
Also: phone input, phone number, country code
```html
<style>
/*field*/
.u-phone-field { display: flex; }
.u-code-of { position: relative; flex: none; width: 84px; padding-top: 12px; border-radius: var(--u-r-control) 0 0 var(--u-r-control); }
.u-code-of:has(:focus-visible) { z-index: 1; outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-code-of svg { position: absolute; right: 8px; top: 15px; width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; }
.u-code-of select { position: absolute; inset: 0; width: 100%; opacity: 0; font-size: 1rem; cursor: pointer; }
.u-phone-field input { margin-left: -1px; border-radius: 0 var(--u-r-control) var(--u-r-control) 0; }
.u-phone-field :focus-visible { position: relative; }
</style>
<div class="u-field">
  <label for="phone">Mobile number</label>
  <div class="u-phone-field">
    <div class="u-input u-code-of"><b aria-hidden="true">+44</b><svg viewBox="0 0 24 24"><path d="m6 10 6 6 6-6"/></svg><select aria-label="Country">
      <option value="44" data-cut="4 3 3">+44 United Kingdom</option>
      <option value="353" data-cut="2 3 4">+353 Ireland</option>
      <option value="351" data-cut="3 3 3">+351 Portugal</option>
      <option value="33" data-cut="1 2 2 2 2">+33 France</option>
      <option value="1" data-cut="3 3 4">+1 United States</option>
    </select></div>
    <input class="u-input" id="phone" type="tel" autocomplete="tel" value="7700 900 431" aria-describedby="phone-hint">
  </div>
  <p class="u-hint" id="phone-hint">Only used if the driver can’t find you</p>
</div>
<script>
const phone = document.getElementById('phone'), country = document.querySelector('.u-phone-field select');
const group = () => {
  let digits = phone.value.replace(/[^\d+]/g, '').replace(/^00/, '+');
  if (digits[0] === '+') {
    const match = [...country.options].find(({ value }) => digits.startsWith(`+${value}`));
    if (match) { country.value = match.value; digits = digits.slice(match.value.length + 1); }
  }
  digits = digits.replace(/\D/g, '').replace(/^0/, '');
  let from = 0;
  const parts = country.selectedOptions[0].dataset.cut.split(' ').map(size => digits.slice(from, from += +size));
  phone.value = [...parts, digits.slice(from)].filter(Boolean).join(' ');
  document.querySelector('.u-code-of b').textContent = `+${country.value}`;
};
phone.addEventListener('blur', group);
phone.addEventListener('paste', () => setTimeout(group));
country.addEventListener('change', group);
</script>
```

## Masked field
Adds the punctuation so you don't have to.
> Build a sort code field for a bank form, written as 04-00-72.
- Dashes appear as you type and can be deleted through without a fight.
- The cursor stays where you're editing, even in the middle.
- Typing or pasting with spaces, dashes or nothing gives the same result.
- The value sent to the server has digits only.
Avoid: showing the mask as fake text inside the field, blocking keys with no explanation, three separate boxes.
Done: you can change the third digit of a complete code and the cursor doesn't jump to the end.
Also: input mask, masked input
```html
<style>
/*field*/
.u-field .u-mask { width: 9.5rem; font-size: 1.25rem; font-weight: 600; letter-spacing: .06em; }
</style>
<div class="u-field">
  <label for="sort">Sort code</label>
  <p class="u-hint" id="sort-hint">Six digits, on the front of your card</p>
  <input class="u-input u-mask" id="sort" inputmode="numeric" autocomplete="off" value="04-00-72" aria-describedby="sort-hint">
</div>
<script>
const sort = document.getElementById('sort');
sort.addEventListener('input', () => {
  // Count the digits before the cursor, then put the cursor back after that many.
  let before = sort.value.slice(0, sort.selectionStart).replace(/\D/g, '').length;
  const digits = sort.value.replace(/\D/g, '').slice(0, 6);
  sort.value = digits.match(/.{1,2}/g)?.join('-') ?? '';
  let at = 0;
  while (before && at < sort.value.length) if (/\d/.test(sort.value[at++])) before--;
  sort.setSelectionRange(at, at);
});
</script>
```

## Tags input
Type a word, press Enter, and it becomes a piece you can remove.
> Build the ingredients field for a "what can I cook" search.
- Enter or a comma adds what's typed. Pasting a list adds each item.
- Backspace in an empty field picks up the last tag so it can be edited.
- Adding something twice points at the one that's already there.
- Each tag has its own remove button with a full name, such as "Remove butter".
Avoid: tags in random colours, losing the half-typed word when the field loses focus, removing a tag when its text is clicked.
Done: pasting "eggs, butter, chives" gives three tags, and Backspace brings "chives" back as text.
Also: chip input, token input, tag field
```html
<style>
/*field*/
.u-tags-input { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px; cursor: text; }
.u-tags-input:has(input:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-tags-input input { flex: 1; min-width: 7rem; height: 32px; padding: 0 4px; font: inherit; color: inherit; background: none; border: 0; outline-color: transparent; }
.u-tags-input span { display: inline-flex; align-items: center; height: 32px; padding-left: 10px; font-weight: 600; color: var(--u-accent); background: var(--u-tint); border-radius: 4px; }
.u-tags-input span.seen { color: var(--u-on-accent); background: var(--u-accent); }
.u-tags-input button { width: 30px; height: 32px; padding: 0; font: 400 1.25rem/1 var(--u-font); color: inherit; background: none; border: 0; border-radius: 4px; cursor: pointer; }
</style>
<div class="u-field">
  <label for="have">What have you got?</label>
  <div class="u-input u-tags-input"><input id="have" autocomplete="off" aria-describedby="have-hint"></div>
  <p class="u-hint" id="have-hint" role="status">Press Enter after each one</p>
</div>
<script>
const wrap = document.querySelector('.u-tags-input'), have = document.getElementById('have');
const tags = () => [...wrap.querySelectorAll('span')];
const add = text => {
  const name = text.trim().toLowerCase();
  if (!name) return;
  const same = tags().find(tag => tag.firstChild.data === name);
  if (same) { same.classList.add('seen'); setTimeout(() => same.classList.remove('seen'), 700); return; }
  const tag = document.createElement('span'), remove = document.createElement('button');
  remove.type = 'button'; remove.textContent = '×'; remove.ariaLabel = `Remove ${name}`;
  remove.addEventListener('click', () => { tag.remove(); have.focus(); });
  tag.append(name, remove);
  have.before(tag);
};
const take = () => { have.value.split(',').forEach(add); have.value = ''; };
have.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ',') { event.preventDefault(); take(); }
  if (event.key === 'Backspace' && !have.value && tags().length) { event.preventDefault(); const last = tags().at(-1); have.value = last.firstChild.data; last.remove(); }
});
have.addEventListener('paste', event => { event.preventDefault(); have.value += event.clipboardData.getData('text'); if (have.value.includes(',')) take(); });
have.addEventListener('blur', take);
wrap.addEventListener('click', event => { if (event.target === wrap) have.focus(); });
['eggs', 'butter', 'half an onion'].forEach(add);
</script>
```

## Inline edit
The heading is the form.
> Let someone rename a photo album by clicking its title.
- The text becomes a field in exactly the same place, size and weight.
- Enter or clicking away saves. Escape puts the old name back.
- An empty name is refused and the old one returns.
- Before clicking, a dashed line under the text shows it can be edited, on touch screens too.
Avoid: a pencil icon that only shows on hover, a dialog for one word, text that shifts by a pixel when editing starts.
Done: switching between reading and editing moves nothing on the page.
Also: editable, edit in place, editable text
```html
<style>
.u-title { width: min(22rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-title input { box-sizing: border-box; width: 100%; margin: 0 -8px; padding: 2px 8px 4px; font: 750 1.75rem/1.25 var(--u-font); letter-spacing: -.025em; color: inherit; background: none; border: 0; border-bottom: 2px dashed var(--u-edge); border-radius: 0; cursor: pointer; text-overflow: ellipsis; }
.u-title input:hover { border-color: var(--u-accent); }
.u-title input:focus { background: var(--u-ground); border-bottom: 2px solid var(--u-accent); cursor: text; }
.u-title p { margin: 8px 0 0; color: var(--u-muted); }
</style>
<div class="u-title">
  <input value="Wet week in Wales" aria-label="Album name">
  <p role="status">64 photos</p>
</div>
<script>
const name = document.querySelector('.u-title input'), note = document.querySelector('.u-title p');
let saved = name.value;
name.addEventListener('focus', () => name.select());
name.addEventListener('keydown', event => {
  if (event.key === 'Escape') name.value = saved;
  if (event.key === 'Escape' || event.key === 'Enter') name.blur();
});
name.addEventListener('blur', () => {
  name.value = name.value.trim() || saved;
  if (name.value === saved) return;
  saved = name.value;
  note.textContent = 'Renamed. 64 photos';
});
</script>
```

## Input group
A field joined to the parts of the answer you already know.
> Build the field for choosing a shop's web address, with a check that it's free.
- The fixed parts sit in the same box as the field and are read out with it.
- Spaces and capitals are turned into what will really be used, as you type.
- The check runs after typing stops and says free or taken in words.
- If it's taken, offer two that are free.
Avoid: a coloured border as the only answer, checking on every key press, an error before the person has finished typing.
Done: typing "Corner Bakery" becomes "corner-bakery" and offers free names nearby.
Also: input addon, prefix, suffix
```html
<style>
/*field*/
.u-join { display: flex; align-items: center; padding: 3px 0 0 12px; }
.u-join:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-join input { flex: 1; min-width: 0; height: 42px; padding: 0 2px; font: 650 1rem/1 var(--u-font); color: inherit; background: none; border: 0; outline-color: transparent; }
.u-join span { flex: none; color: var(--u-muted); }
.u-join span:last-child { padding: 0 12px; }
.u-hint button { padding: 3px 0; font: inherit; color: var(--u-accent); text-decoration: underline; background: none; border: 0; cursor: pointer; }
</style>
<div class="u-field">
  <label for="shop">Your shop’s address</label>
  <div class="u-input u-join"><input id="shop" value="corner-bakery" autocomplete="off" spellcheck="false" aria-describedby="shop-end shop-note"><span id="shop-end">.stall.market</span></div>
  <p class="u-hint" id="shop-note" role="status"></p>
</div>
<script>
const shop = document.getElementById('shop'), note = document.getElementById('shop-note'), taken = ['corner-bakery', 'bakery', 'bread'];
let timer;
const check = () => {
  const name = shop.value.replace(/^-|-$/g, '');
  if (!name) return note.replaceChildren('Letters, numbers and dashes');
  if (!taken.includes(name)) return note.replaceChildren(`${name}.stall.market is free`);
  const pick = option => { const button = document.createElement('button'); button.type = 'button'; button.textContent = option; button.addEventListener('click', () => { shop.value = option; check(); }); return button; };
  note.replaceChildren('Taken. These are free: ', pick(`the-${name}`), ' or ', pick(`${name}-leeds`));
};
shop.addEventListener('input', () => {
  shop.value = shop.value.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  clearTimeout(timer);
  timer = setTimeout(check, 450);
});
check();
</script>
```

## Floating label
The label starts inside and moves up, but never disappears.
> Build a compact field for a checkout where space is tight.
- The label sits in the field when empty and shrinks to the top when focused or filled.
- The small label is still at least 14px and has full contrast.
- It works with autofill, so the label never sits on top of a filled value.
- The box has the same height in every state.
Avoid: a placeholder used as the label, light grey text, moving the label outside the box and over its border.
Done: fill the form with your browser's autofill and every label is still readable.
Also: float label
```html
<style>
/*field*/
.u-float { position: relative; }
.u-float input { min-height: 60px; padding: 24px 12px 6px; }
.u-float label { position: absolute; left: 13px; top: 10px; font-size: .875rem; font-weight: 500; line-height: 1.2; color: var(--u-muted); pointer-events: none; transform-origin: 0 0; transition: transform .14s; }
.u-float input:placeholder-shown:not(:focus) + label { transform: translateY(11px) scale(1.15); }
</style>
<form class="u-field">
  <div class="u-float"><input class="u-input" id="full" autocomplete="name" placeholder=" " value="Noor Haddad"><label for="full">Full name</label></div>
  <div class="u-float"><input class="u-input" id="post" autocomplete="postal-code" placeholder=" "><label for="post">Postcode</label></div>
</form>
```

## Mentions
Type @ and the first letters of a name.
> Build a comment box where typing @ suggests people on the project.
- The list opens after @ and narrows with each letter.
- Up, Down and Enter choose without leaving the keyboard. Escape closes the list and leaves the text alone.
- Choosing puts the full name in the text and carries on after it.
- Each suggestion shows a role, so two people with the same first name can be told apart.
Avoid: opening the list inside email addresses, a list that covers the line being typed, notifying people while the comment is a draft.
Done: typing "@pr", then Enter, then the rest of the sentence needs no mouse.
Also: mention, at mention
Stage: 380
```html
<style>
/*field*/
/*menu*/
.u-mentions { position: relative; min-height: 300px; align-content: start; }
.u-mentions textarea { min-height: 96px; padding: 12px; line-height: 1.45; resize: none; }
.u-mentions .u-menu { position: absolute; top: 132px; left: 0; width: 100%; }
</style>
<div class="u-field u-mentions">
  <label for="say">Add a comment</label>
  <textarea class="u-input" id="say" aria-autocomplete="list" aria-controls="people">Could you check the railings? @</textarea>
  <div class="u-menu" id="people" role="listbox" aria-label="People"></div>
</div>
<script>
const people = [['Priya Raman', 'Structures'], ['Priit Tamm', 'Site manager'], ['Dana Whitlock', 'Client'], ['Owen Adeyemi', 'Architect']];
const say = document.getElementById('say'), list = document.getElementById('people');
let at = 0, from = -1;
const draw = () => {
  const typed = say.value.slice(0, say.selectionStart).match(/(?:^|\s)@([\p{L}]*)$/u);
  const found = typed ? people.filter(([name]) => name.toLowerCase().split(' ').some(part => part.startsWith(typed[1].toLowerCase()))) : [];
  from = typed ? say.selectionStart - typed[1].length - 1 : -1;
  list.hidden = !found.length;
  list.innerHTML = found.map(([name, role], i) => `<button type="button" role="option" tabindex="-1" class="${i === at ? 'on' : ''}" aria-selected="${i === at}" data-name="${name}">${name}<small>${role}</small></button>`).join('');
};
const choose = name => {
  const end = say.selectionStart, text = `@${name} `;
  say.setRangeText(text, from, end, 'end');
  say.focus(); at = 0; draw();
};
say.addEventListener('input', () => { at = 0; draw(); });
say.addEventListener('keydown', event => {
  if (list.hidden) return;
  const count = list.children.length, step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step) { at = (at + step + count) % count; draw(); }
  if (event.key === 'Enter' || event.key === 'Tab') choose(list.children[at].dataset.name);
  if (event.key === 'Escape') list.hidden = true;
  if (step || ['Enter', 'Tab', 'Escape'].includes(event.key)) event.preventDefault();
});
list.addEventListener('mousedown', event => { event.preventDefault(); const row = event.target.closest('button'); if (row) choose(row.dataset.name); });
say.selectionStart = say.value.length;
draw();
</script>
```

## Address field
One line to search, then real fields you can correct.
> Build the delivery address step of a checkout.
- Typing a postcode or street lists full addresses underneath.
- Choosing one fills separate, editable fields.
- "Enter it by hand" is always there and opens the same fields empty.
- A note for the driver is part of the address, not a separate step.
Avoid: a list as the only way in, a required county, a country list of 240 for a shop that ships to two.
Done: someone in a new building that isn't in the list can still order.
Also: address lookup, postcode finder, address form
Stage: half 420
```html
<style>
/*btn*/
/*field*/
.u-address { align-content: start; min-height: 340px; }
.u-address ul { margin: 0; padding: 0; list-style: none; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-address li + li { border-top: 1px solid var(--u-line); }
.u-address li button { width: 100%; padding: 11px 14px; font: inherit; text-align: left; color: inherit; background: none; border: 0; cursor: pointer; outline-offset: -4px; }
.u-address li button:hover { background: var(--u-tint); }
.u-by-hand { justify-self: start; padding: 6px 0; font: inherit; color: var(--u-accent); text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; }
.u-parts { display: grid; grid-template-columns: 1fr 8rem; gap: 12px; }
.u-parts label { display: grid; gap: 6px; }
.u-parts .wide { grid-column: 1 / -1; }
.u-address [hidden] { display: none; }
</style>
<form class="u-field u-address">
  <label for="look">Find your address</label>
  <input class="u-input" id="look" autocomplete="off" value="LS6 2">
  <ul aria-label="Matching addresses"></ul>
  <button type="button" class="u-by-hand">Enter it by hand</button>
  <div class="u-parts" hidden>
    <label class="wide">Street<input class="u-input" name="street" autocomplete="address-line1"></label>
    <label>Town or city<input class="u-input" name="town" autocomplete="address-level2"></label>
    <label>Postcode<input class="u-input" name="code" autocomplete="postal-code"></label>
    <label class="wide">Note for the driver<input class="u-input" name="note" placeholder="Blue door, bell doesn’t work"></label>
  </div>
</form>
<script>
const known = ['Flat 3, 18 Cardigan Road, Leeds, LS6 2AH', '22 Cardigan Road, Leeds, LS6 2AH', '7 Brudenell Mount, Leeds, LS6 2HT', '41 Kirkstall Lane, Leeds, LS5 3BE'];
const form = document.querySelector('.u-address'), look = document.getElementById('look'), list = form.querySelector('ul'), parts = form.querySelector('.u-parts'), hand = form.querySelector('.u-by-hand');
const open = (street = '', town = '', code = '') => {
  Object.entries({ street, town, code }).forEach(([key, value]) => { form.elements[key].value = value; });
  parts.hidden = false; list.hidden = hand.hidden = true;
  form.elements[street ? 'note' : 'street'].focus();
};
const draw = () => {
  const words = look.value.trim().toLowerCase(), found = words.length > 2 ? known.filter(line => line.toLowerCase().includes(words)) : [];
  list.hidden = !found.length;
  list.replaceChildren(...found.map(line => {
    const item = document.createElement('li'), button = document.createElement('button');
    button.type = 'button'; button.textContent = line;
    button.addEventListener('click', () => { const bits = line.split(', '), code = bits.pop(), town = bits.pop(); look.value = line; open(bits.join(', '), town, code); });
    item.append(button); return item;
  }));
};
look.addEventListener('input', () => { parts.hidden = true; hand.hidden = false; draw(); });
hand.addEventListener('click', () => open());
draw();
</script>
```

## Signature pad
Sign with a finger, or type your name.
> Build the signature step for a tenancy agreement.
- The line follows the finger smoothly and gets thinner as it speeds up.
- "Clear" starts again. The page never scrolls while someone is signing.
- Typing a name is an equal choice for anyone who can't draw.
- It stays sharp on high-density screens.
Avoid: a tiny box, a signature that disappears when the phone rotates, continuing with an empty pad.
Done: a signature drawn quickly on a phone looks like the person's own.
Also: signature, sign here, e-signature
Stage: half 360
```html
<style>
/*btn*/
/*field*/
.u-signature { width: min(28rem, 100%); }
.u-pad { position: relative; height: 170px; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-panel); box-shadow: inset 0 3px var(--u-panel); overflow: hidden; }
.u-pad canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: crosshair; }
.u-pad::after { content: ""; position: absolute; left: 24px; right: 24px; bottom: 40px; border-top: 2px solid var(--u-line); pointer-events: none; }
.u-pad input { position: absolute; inset: auto 20px 34px; width: calc(100% - 40px); padding: 0; font: italic 600 2.25rem/1.2 var(--u-font); letter-spacing: -.04em; color: var(--u-accent); background: none; border: 0; }
.u-signature footer { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
<div class="u-field u-signature">
  <span class="u-label" id="sign-label">Sign here, Leila Osei</span>
  <div class="u-pad"><canvas aria-labelledby="sign-label" role="img"></canvas><input aria-label="Type your full name" autocomplete="name" hidden></div>
  <footer><button type="button" class="u-btn" data-do="clear">Clear</button><button type="button" class="u-btn" data-do="type">Type it instead</button></footer>
</div>
<script>
/*drag-js*/
const canvas = document.querySelector('.u-pad canvas'), pen = canvas.getContext('2d'), typed = document.querySelector('.u-pad input');
let last, thick;
const fit = () => {
  const { width, height } = canvas.getBoundingClientRect(), kept = canvas.width && pen.getImageData(0, 0, canvas.width, canvas.height);
  canvas.width = width * devicePixelRatio; canvas.height = height * devicePixelRatio;
  if (kept) pen.putImageData(kept, 0, 0);
  pen.scale(devicePixelRatio, devicePixelRatio);
  pen.lineCap = 'round'; pen.strokeStyle = getComputedStyle(canvas).getPropertyValue('--u-accent');
};
const line = (x, y, speed) => {
  thick += (Math.max(1.4, 4.5 - speed * 1.6) - thick) * .3;
  const mid = { x: (last.x + x) / 2, y: (last.y + y) / 2 };
  pen.lineWidth = thick; pen.beginPath(); pen.moveTo(last.mx, last.my); pen.quadraticCurveTo(last.x, last.y, mid.x, mid.y); pen.stroke();
  last = { x, y, mx: mid.x, my: mid.y, t: performance.now() };
};
drag(canvas, event => line(event.offsetX, event.offsetY, Math.hypot(event.offsetX - last.x, event.offsetY - last.y) / Math.max(1, performance.now() - last.t)), event => { last = { x: event.offsetX, y: event.offsetY, mx: event.offsetX, my: event.offsetY, t: performance.now() }; thick = 3; line(event.offsetX + .1, event.offsetY, 0); });
document.querySelector('.u-signature footer').addEventListener('click', event => {
  const action = event.target.dataset.do;
  if (!action) return;
  pen.clearRect(0, 0, canvas.width, canvas.height); typed.value = '';
  if (action === 'type') { typed.hidden = !typed.hidden; event.target.textContent = typed.hidden ? 'Type it instead' : 'Draw it instead'; if (!typed.hidden) typed.focus(); }
});
new ResizeObserver(fit).observe(canvas);
// A sample signature so the demo isn't blank. Leave this out of your page.
requestAnimationFrame(() => { fit(); last = { x: 60, y: 60, mx: 60, my: 60 }; thick = 3; for (let i = 1; i < 60; i++) line(60 + i * 3.4 + Math.sin(i / 2.1) * 16, 96 - Math.cos(i / 2.6) * (i < 12 ? 44 : 17) + i / 6, 1); });
</script>
```

## File upload
Drop files or choose them, and see what happened to each.
> Build the upload step for an insurance claim that takes photos and PDFs up to 10 MB.
- The whole area accepts dropped files, and a normal button opens the file picker.
- Each file gets its own row with name, size and progress.
- A file that can't be used says why, in its own row, and doesn't stop the others.
- Finished files can be removed. The limits are stated before anyone tries.
Avoid: a cloud icon in a dashed box, one error for the whole batch, losing the finished files when one fails.
Done: dropping three files where one is too large uploads two and explains the third.
Also: dropzone, file input, file picker, attachment
Stage: half 420
```html
<style>
/*btn*/
/*field*/
.u-drop { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; padding: 20px; background: var(--u-ground); border: 2px dashed var(--u-edge); border-radius: var(--u-r-panel); }
.u-drop.over { background: var(--u-tint); border: 2px solid var(--u-accent); }
.u-drop input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.u-drop label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-chosen-files { margin: 0; padding: 0; list-style: none; }
.u-chosen-files li { position: relative; display: grid; grid-template-columns: 1fr auto; gap: 0 12px; padding: 10px 0 12px; border-bottom: 1px solid var(--u-line); overflow-wrap: anywhere; }
.u-chosen-files li::after { content: ""; position: absolute; left: 0; bottom: -1px; width: calc(var(--at) * 100%); height: 3px; background: var(--u-accent); }
.u-chosen-files li.done::after, .u-chosen-files li.bad::after { display: none; }
.u-chosen-files span { grid-column: 1; color: var(--u-muted); }
.u-chosen-files .bad span { color: var(--u-danger); }
.u-chosen-files button { grid-area: 1 / 2 / 3; align-self: center; min-height: 36px; padding: 0 8px; font: inherit; color: var(--u-accent); text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; }
</style>
<div class="u-field" style="width: min(28rem, 100%)">
  <div class="u-drop"><label class="u-btn">Choose files<input type="file" multiple accept="image/*,.pdf"></label><span>or drop them here. Photos and PDFs, up to 10 MB each</span></div>
  <ul class="u-chosen-files"></ul>
</div>
<script>
const zone = document.querySelector('.u-drop'), rows = document.querySelector('.u-chosen-files');
const size = bytes => bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.ceil(bytes / 1e3)} KB`;
const add = ({ name, size: bytes, type }) => {
  const row = document.createElement('li'), note = document.createElement('span'), remove = document.createElement('button');
  const wrong = bytes > 1e7 ? `${size(bytes)} is too big. The limit is 10 MB` : !/image|pdf/.test(type) ? 'Not a photo or a PDF' : '';
  remove.type = 'button'; remove.textContent = 'Remove'; remove.ariaLabel = `Remove ${name}`;
  remove.addEventListener('click', () => row.remove());
  row.append(name, note, remove); rows.append(row);
  if (wrong) { row.className = 'bad'; note.textContent = wrong; return; }
  let sent = 0;
  const timer = setInterval(() => { // Replace with your request's progress event.
    sent = Math.min(bytes, sent + bytes / 24);
    row.style.setProperty('--at', sent / bytes);
    note.textContent = sent < bytes ? `${size(sent)} of ${size(bytes)}` : `${size(bytes)}, uploaded`;
    if (sent === bytes) { clearInterval(timer); row.className = 'done'; }
  }, 80);
};
zone.querySelector('input').addEventListener('change', event => [...event.target.files].forEach(add));
for (const type of ['dragover', 'dragleave', 'drop']) zone.addEventListener(type, event => { event.preventDefault(); zone.classList.toggle('over', type === 'dragover'); });
zone.addEventListener('drop', event => [...event.dataTransfer.files].forEach(add));
[{ name: 'kitchen-ceiling.jpg', size: 3.4e6, type: 'image/jpeg' }, { name: 'plumber-invoice.pdf', size: 212e3, type: 'application/pdf' }, { name: 'walkthrough.mov', size: 148e6, type: 'video/quicktime' }].forEach(add);
</script>
```

## Image upload
Swap a photo and see it in place before saving.
> Build the profile photo control on an account page.
- The new photo shows at its real size and shape as soon as it's picked.
- Nothing is saved until "Save photo" is pressed, and the old one can be kept.
- "Remove" goes back to initials, not to a grey outline of a person.
- A photo that is too small says what size is needed.
Avoid: a camera icon that appears over the face on hover, cropping without showing it, silent failures.
Done: choosing a photo and changing your mind leaves the old one untouched.
Also: image picker, avatar upload, photo upload
```html
<style>
/*btn*/
.u-photo { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 20px; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-photo figure { display: grid; place-items: center; width: 112px; height: 112px; margin: 0; overflow: hidden; font-size: 2.25rem; font-weight: 750; letter-spacing: -.04em; color: var(--u-on-accent); background: var(--u-accent); border-radius: var(--u-r-panel); }
.u-photo img { width: 100%; height: 100%; object-fit: cover; }
.u-photo div { display: grid; gap: 8px; justify-items: start; }
.u-photo input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.u-photo label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-photo p { margin: 0; color: var(--u-muted); }
.u-photo button:not(.main) { padding: 6px 0; font: inherit; color: var(--u-accent); text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; }
</style>
<div class="u-photo">
  <figure><img alt="Your current photo"></figure>
  <div>
    <label class="u-btn">Choose a photo<input type="file" accept="image/*"></label>
    <button type="button">Remove photo</button>
    <p role="status">At least 200 by 200 pixels</p>
  </div>
</div>
<script>
/*face-js*/
const box = document.querySelector('.u-photo'), frame = box.querySelector('figure'), picker = box.querySelector('input'), remove = box.querySelector('button'), note = box.querySelector('p');
let saved = face(9), draft;
const show = (src, text) => {
  frame.textContent = src ? '' : 'NH';
  if (src) frame.append(Object.assign(new Image(), { src, alt: 'Your photo' }));
  remove.textContent = draft ? 'Keep the old one' : 'Remove photo';
  remove.hidden = !src;
  box.querySelector('label').firstChild.data = draft ? 'Save photo' : 'Choose a photo';
  note.textContent = text;
};
picker.addEventListener('change', async () => {
  const [file] = picker.files;
  if (!file) return;
  const { width, height } = await createImageBitmap(file).catch(() => ({}));
  if (!(width >= 200 && height >= 200)) return show(saved, width ? `That one is ${width} by ${height}. It needs to be at least 200 by 200` : 'That file isn’t a photo we can open');
  draft = URL.createObjectURL(file); show(draft, 'Not saved yet');
});
box.querySelector('label').addEventListener('click', event => { if (draft) { event.preventDefault(); saved = draft; draft = null; show(saved, 'Photo saved'); } });
remove.addEventListener('click', () => { if (draft) draft = null; else saved = null; show(saved, saved ? 'At least 200 by 200 pixels' : 'Photo removed'); });
show(saved, 'At least 200 by 200 pixels');
</script>
```

## Image crop
Move the picture, not the frame.
> Build the crop step for a listing's cover photo, which is always 4 by 3.
- The frame stays still. Drag the picture under it and use the slider to zoom.
- The picture can't be moved so far that a gap shows.
- Arrow keys nudge it, and pinch or scroll zooms.
- The result is exactly what's inside the frame.
Avoid: eight tiny corner handles on a phone, free shapes when the layout needs one, saving a stretched image.
Done: you can centre the subject with one finger and never see an edge.
Also: image cropper, cropper, image editor
Stage: half 420
```html
<style>
/*field*/
/*range*/
.u-crop { width: min(24rem, 100%); }
.u-crop figure { position: relative; margin: 0; aspect-ratio: 4 / 3; overflow: hidden; background: var(--u-ink); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); touch-action: none; cursor: grab; }
.u-crop figure:active { cursor: grabbing; }
.u-crop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform: translate(var(--x, 0), var(--y, 0)) scale(var(--zoom, 1)); pointer-events: none; }
.u-crop figure::after { content: ""; position: absolute; inset: 0; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 9' preserveAspectRatio='none' stroke='white' stroke-opacity='.65' stroke-width='.03'%3E%3Cpath d='M4 0v9M8 0v9M0 3h12M0 6h12'/%3E%3C/svg%3E") 0 0 / 100% 100%; opacity: 0; transition: opacity .15s; pointer-events: none; }
.u-crop figure:is(:active, :focus-visible)::after { opacity: 1; }
</style>
<div class="u-field u-crop">
  <figure tabindex="0" role="group" aria-label="Cover photo. Use the arrow keys to move it"><img alt=""></figure>
  <label for="zoom">Zoom</label>
  <div class="u-range"><input type="range" id="zoom" min="1" max="3" step=".01" value="1.4"></div>
</div>
<script>
/*art-js*/
/*drag-js*/
const view = document.querySelector('.u-crop figure'), zoom = document.getElementById('zoom');
view.querySelector('img').src = art(9);
let x = 0, y = 0, from;
const put = (nx, ny) => {
  const spareX = view.clientWidth * (zoom.value - 1) / 2, spareY = view.clientHeight * (zoom.value - 1) / 2;
  x = Math.max(-spareX, Math.min(spareX, nx)); y = Math.max(-spareY, Math.min(spareY, ny));
  view.style.setProperty('--x', `${x}px`); view.style.setProperty('--y', `${y}px`); view.style.setProperty('--zoom', zoom.value); zoom.parentElement.style.setProperty('--at', (zoom.value - 1) / 2);
};
drag(view, (event, down) => put(from.x + event.clientX - down.clientX, from.y + event.clientY - down.clientY), () => { from = { x, y }; });
view.addEventListener('keydown', event => {
  const move = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key];
  if (move) { event.preventDefault(); put(x + move[0], y + move[1]); }
});
view.addEventListener('wheel', event => { event.preventDefault(); zoom.value -= event.deltaY / 400; put(x, y); }, { passive: false });
zoom.addEventListener('input', () => put(x, y));
put(30, -10);
</script>
```

## API key field
Shown once, hidden after, easy to replace.
> Build the row that holds a secret key on a developer settings page.
- Only the last four characters show. "Show" reveals the key and hides it again after 20 seconds.
- Copying works without revealing it.
- Making a new key asks first and says what will stop working.
- It shows when the key was last used.
Avoid: the full key in the page by default, a trash icon as the only way to cancel a key, a copy that quietly includes dots.
Done: you can copy the key during a screen share without anyone seeing it.
Also: secret, copy field
Stage: half 300
```html
<style>
/*btn*/
/*field*/
.u-api-key { width: min(32rem, 100%); }
.u-api-key div { display: flex; flex-wrap: wrap; gap: 8px; }
.u-api-key code { flex: 1 1 14rem; min-width: 0; padding: 14px 12px 8px; overflow: hidden; font: 500 1rem/1.4 ui-monospace, Menlo, Consolas, monospace; text-overflow: ellipsis; white-space: nowrap; }
.u-api-key .u-btn { min-width: 5.5rem; }
.u-api-key .u-new { justify-self: start; min-width: 0; padding: 4px 0; font: inherit; color: var(--u-danger); text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; cursor: pointer; }
</style>
<div class="u-field u-api-key">
  <span class="u-label" id="key-label">Live key</span>
  <div><code class="u-input" aria-labelledby="key-label"></code><button type="button" class="u-btn" data-do="show">Show</button><button type="button" class="u-btn" data-do="copy">Copy</button></div>
  <p class="u-hint" role="status">Last used 4 minutes ago from Frankfurt</p>
  <button type="button" class="u-new">Replace this key</button>
</div>
<script>
const row = document.querySelector('.u-api-key'), code = row.querySelector('code'), note = row.querySelector('p'), [show, copy] = row.querySelectorAll('.u-btn'), swap = row.querySelector('.u-new');
const make = () => `live_${[...crypto.getRandomValues(new Uint8Array(14))].map(byte => byte.toString(16).padStart(2, '0')).join('')}`;
let key = make(), timer, sure = false;
const hide = () => { clearTimeout(timer); code.textContent = `live_${'•'.repeat(16)}${key.slice(-4)}`; show.textContent = 'Show'; };
show.addEventListener('click', () => { if (show.textContent === 'Hide') return hide(); code.textContent = key; show.textContent = 'Hide'; timer = setTimeout(hide, 20000); });
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(key); copy.textContent = 'Copied'; } catch { show.click(); note.textContent = 'Copying is blocked here, so the key is shown instead'; }
  setTimeout(() => { copy.textContent = 'Copy'; }, 1800);
});
swap.addEventListener('click', () => {
  sure = !sure;
  if (sure) { swap.textContent = 'Yes, replace it now'; note.textContent = 'Apps using the old key will stop working straight away'; return; }
  key = make(); hide(); swap.textContent = 'Replace this key'; note.textContent = 'New key ready. It has not been used yet';
});
hide();
</script>
```

## Form list
Add as many as you need, one row at a time.
> Build the guest list on a wedding reply form: a name and what they can't eat.
- "Add a guest" makes a new row and puts the cursor in its name field.
- Removing a row moves focus to the row before it, never to nowhere.
- Every field has a label a screen reader can tell apart, such as "Guest 2, name".
- The last row can be cleared but not removed.
Avoid: a fixed set of six empty rows, renumbering that loses what was typed, a cross with no name.
Done: you can add three people and remove the second using only the keyboard.
Also: repeater, field array, dynamic form
Stage: half 420
```html
<style>
/*btn*/
/*field*/
.u-guests { width: min(30rem, 100%); gap: 12px; }
.u-guests ol { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
.u-guests li { display: grid; grid-template-columns: 1fr 1fr 44px; gap: 8px; }
.u-guests .u-btn { justify-self: start; }
.u-guests li .u-btn { --pad: 0; width: 46px; min-height: 46px; }
@media (max-width: 420px) { .u-guests li { grid-template-columns: 1fr 46px; } .u-guests li :nth-child(2) { grid-row: 2; } }
</style>
<form class="u-field u-guests">
  <span class="u-label">Who’s coming?</span>
  <ol></ol>
  <button type="button" class="u-btn" data-add>Add a guest</button>
</form>
<script>
const list = document.querySelector('.u-guests ol');
const number = () => [...list.children].forEach((row, i) => {
  const [name, diet, remove] = row.children;
  name.ariaLabel = `Guest ${i + 1}, name`; diet.ariaLabel = `Guest ${i + 1}, can’t eat`; remove.ariaLabel = `Remove guest ${i + 1}`;
});
const add = (who = '', diet = '') => {
  const row = document.createElement('li');
  row.innerHTML = '<input class="u-input" placeholder="Name"><input class="u-input" placeholder="Can’t eat"><button type="button" class="u-btn"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
  row.children[0].value = who; row.children[1].value = diet;
  list.append(row); number();
  return row;
};
list.addEventListener('click', event => {
  const row = event.target.closest('button')?.parentElement;
  if (!row) return;
  const near = row.previousElementSibling ?? row.nextElementSibling;
  if (near) { row.remove(); near.children[0].focus(); number(); }
  else { row.querySelectorAll('input').forEach(field => { field.value = ''; }); row.children[0].focus(); }
});
document.querySelector('[data-add]').addEventListener('click', () => add().children[0].focus());
add('Tomasz Zielinski', 'Shellfish'); add('Ada Zielinski'); 
</script>
```

## Error summary
Every problem in one place, each a link to its field.
> Build the message at the top of a passport form after it's submitted with mistakes.
- It appears above the form and takes focus, so it's read out first.
- Each line links to the field and puts the cursor in it.
- The same words appear beside the field.
- Fixing a field removes its line straight away.
Avoid: "Please correct the errors below", a red box with no links, disabling the submit button until everything is right.
Done: with the page zoomed to 400% you can still fix all the mistakes without hunting.
Also: validation summary, form errors
Stage: half 480
```html
<style>
/*btn*/
/*field*/
.u-errors { padding: 14px 18px 16px; background: var(--u-ground); border: 2px solid var(--u-danger); border-radius: var(--u-r-control); }
.u-errors h3 { margin: 0 0 6px; font-size: 1.125rem; line-height: 1.3; }
.u-errors ul { margin: 0; padding-left: 20px; }
.u-errors a { color: var(--u-danger); text-underline-offset: 3px; }
.u-field [aria-invalid="true"] { border: 2px solid var(--u-danger); }
.u-form { gap: 16px; }
.u-form > div:not(.u-errors) { display: grid; gap: 6px; }
.u-form .u-btn { justify-self: start; }
</style>
<form class="u-field u-form" novalidate>
  <div class="u-errors" tabindex="-1" hidden><h3></h3><ul></ul></div>
  <div><label for="born">Date of birth</label><input class="u-input" id="born" value="31/02/1988" aria-describedby="born-e"><p class="u-hint bad" id="born-e"></p></div>
  <div><label for="town">Town of birth</label><input class="u-input" id="town" aria-describedby="town-e"><p class="u-hint bad" id="town-e"></p></div>
  <button class="u-btn main">Continue</button>
</form>
<script>
const form = document.querySelector('.u-form'), box = form.querySelector('.u-errors');
const rules = {
  born: value => { const [d, m, y] = value.split('/').map(Number), date = new Date(y, m - 1, d); return date.getDate() === d && date.getMonth() === m - 1 ? '' : 'February 1988 had 29 days. Check the date of birth'; },
  town: value => value.trim() ? '' : 'Enter the town you were born in, as it is on your birth certificate',
};
let tried = false;
const check = () => {
  const wrong = Object.entries(rules).map(([id, rule]) => [id, rule(form.elements[id].value)]);
  for (const [id, message] of wrong) { form.elements[id].setAttribute('aria-invalid', !!message); document.getElementById(`${id}-e`).textContent = message; }
  const left = wrong.filter(([, message]) => message);
  box.hidden = !left.length;
  box.querySelector('h3').textContent = left.length === 1 ? 'One thing to fix' : `${left.length} things to fix`;
  box.querySelector('ul').innerHTML = left.map(([id, message]) => `<li><a href="#${id}">${message}</a></li>`).join('');
  return !left.length;
};
form.addEventListener('submit', event => { event.preventDefault(); tried = true; if (!check() && document.hasFocus()) box.focus(); });
form.addEventListener('input', () => { if (tried) check(); });
box.addEventListener('click', event => { const link = event.target.closest('a'); if (link) { event.preventDefault(); form.elements[link.hash.slice(1)].focus(); } });
tried = true; check();
</script>
```

## Form
One column, in the order you'd say it out loud.
> Build the form for booking a table at a small restaurant.
- One column. Fields are as wide as the answers they expect.
- Optional fields say "optional". Required ones say nothing.
- A field is checked when you leave it, not while you type.
- The button says what will happen, including the date and time chosen.
Avoid: two columns of unrelated fields, asterisks, a "Reset" button, placeholder text doing a label's job.
Done: the button reads like a sentence that confirms the booking.
Also: fieldset, form layout
Stage: half 560
```html
<style>
/*btn*/
/*field*/
.u-reserve { gap: 18px; }
.u-reserve > div { display: grid; gap: 6px; }
.u-reserve .pair { display: flex; flex-wrap: wrap; gap: 12px; }
.u-reserve .pair > div { display: grid; gap: 6px; }
.u-reserve em { font-weight: 400; font-style: normal; color: var(--u-muted); }
.u-reserve .u-btn { min-height: 52px; }
</style>
<form class="u-field u-reserve" novalidate>
  <div class="pair">
    <div><label for="day">Day</label><input class="u-input" id="day" type="date" value="2027-02-13" style="width: 11rem"></div>
    <div><label for="time">Time</label><select class="u-input" id="time" style="width: 6.5rem"><option>18:00</option><option>18:30</option><option selected>19:15</option><option>20:00</option><option>21:00</option></select></div>
  </div>
  <div><label for="who">Name</label><input class="u-input" id="who" autocomplete="name" value="Femi Balogun"></div>
  <div><label for="mail">Email</label><input class="u-input" id="mail" type="email" autocomplete="email" aria-describedby="mail-e"><p class="u-hint bad" id="mail-e" role="status"></p></div>
  <div><label for="note">Anything we should know? <em>(optional)</em></label><input class="u-input" id="note"></div>
  <button class="u-btn main"></button>
</form>
<script>
const form = document.querySelector('.u-reserve'), go = form.querySelector('button'), { day, time, mail } = form.elements, slip = document.getElementById('mail-e');
const name = () => { go.textContent = `Book ${new Date(`${day.value}T12:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })} at ${time.value}`; };
const check = () => { const ok = /^\S+@\S+\.\S+$/.test(mail.value); slip.textContent = ok ? '' : 'We need an email to send the confirmation to'; mail.ariaInvalid = !ok; return ok; };
form.addEventListener('input', event => { if (event.target === day || event.target === time) name(); if (event.target === mail && slip.textContent) check(); });
mail.addEventListener('blur', () => { if (mail.value) check(); });
form.addEventListener('submit', event => { event.preventDefault(); if (!check()) return mail.focus(); go.textContent = 'Booked. Check your email'; go.setAttribute('aria-disabled', 'true'); });
name();
</script>
```

## Email field
It knows how to spell Gmail, so you don't have to.
> Build the email field for a choir's sign-up, where one in thirty gets it wrong.
- Get the end nearly right and it asks if you meant the real one. One press fixes it.
- After the @ it offers the common endings, and you can keep typing.
- It waits until you've left the field before it says anything's wrong.
- When it's right it says where the letter's going, so you can read it back.
Avoid: "invalid email", typing it twice, turning red on the first letter.
Done: nobody's waiting for a letter that went to gmial.
Also: email input, typo correction, domain suggestion, validation
Stage: 380
```html
<style>
/*btn*/
/*field*/
.u-email-field { min-height: 200px; align-content: start; } .u-email-field .u-input { font-size: 1.125rem; font-weight: 600; } .u-email-field p { margin: 0; min-height: 1.45em; } .u-email-field p b { font-weight: 800; } .u-email-field div { display: flex; flex-wrap: wrap; gap: 6px; } .u-email-field .u-btn { --pad: 12px; }
</style>
<form class="u-field u-email-field" novalidate><label for="u-email-field">Your email</label><input class="u-input" id="u-email-field" type="email" autocomplete="email" autocapitalize="off" spellcheck="false" value="marnie@gmial.com" aria-describedby="u-email-field-say"><p id="u-email-field-say" role="status"></p><div></div></form>
<script>
const ends = ['gmail.com', 'outlook.com', 'hotmail.co.uk', 'icloud.com', 'yahoo.co.uk', 'btinternet.com'], root = document.querySelector('.u-email-field'), field = root.querySelector('input'), say = root.querySelector('p'), offer = root.querySelector('div');
// How many letters you'd have to change to get from one to the other.
const far = (a, b) => { let row = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = next; } return row.at(-1); };
const show = left => { const [name, end] = field.value.trim().split('@'), near = end && !ends.includes(end) && ends.find(e => far(end, e) < 3), some = end !== undefined && !near ? ends.filter(e => e.startsWith(end) && e !== end).slice(0, 3) : []; say.className = ''; offer.innerHTML = near ? `<button type="button" class="u-btn main" value="${near}">Yes, fix it</button>` : some.map(e => `<button type="button" class="u-btn" value="${e}">@${e}</button>`).join(''); say.innerHTML = near ? `Did you mean <b>${near}</b>?` : some.length ? 'Is it one of these?' : name && /.\../.test(end ?? '') ? 'We’ll write to you there.' : left && field.value ? end === undefined ? 'It needs an @ in the middle.' : 'It’s missing the end, like .com or .org.uk.' : 'It’s only for the choir. We won’t pass it on.'; };
field.addEventListener('input', () => show()); field.addEventListener('blur', () => show(true)); offer.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { field.value = `${field.value.split('@')[0]}@${b.value}`; show(); field.focus({ preventScroll: true }); } }); root.addEventListener('submit', event => { event.preventDefault(); show(true); }); show();
</script>
```

## Duration field
Write how long, however you'd say it.
> Build the "how long does it take?" field for a pie shop's oven sheet.
- 80, 1h 20, 1:20 and "an hour and a half" all work.
- It says back what it understood, in words, and when that'd be up.
- Five minutes more or less is a button each.
- If it can't tell, it gives you two examples and keeps what you typed.
Avoid: three little boxes for hours, minutes and seconds, a wheel, "HH:MM".
Done: the pies come out at twenty to seven.
Also: length of time, time span, hours and minutes, timer input
Stage: 400
```html
<style>
/*btn*/
/*field*/
.u-duration .in { display: grid; grid-template-columns: 1fr auto auto; gap: 6px; } .u-duration .u-input { font-size: 1.125rem; font-weight: 600; } .u-duration .u-btn { --pad: 12px; min-height: 46px; } .u-duration h3 { margin: 14px 0 0; font-size: 1.75rem; line-height: 1.02; font-weight: 850; letter-spacing: -.05em; } .u-duration p { margin: 0; min-height: 1.45em; }
</style>
<div class="u-field u-duration"><label for="u-duration">How long do the pies take?</label><div class="in"><input class="u-input" id="u-duration" value="1h 20" autocomplete="off"><button type="button" class="u-btn" value="-5" aria-label="Five minutes less">− 5</button><button type="button" class="u-btn" value="5" aria-label="Five minutes more">+ 5</button></div><h3 role="status"></h3><p></p></div>
<script>
const root = document.querySelector('.u-duration'), field = root.querySelector('input'), start = 17 * 60 + 20, words = ['nought', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']; let mins;
const read = text => { let t = text.toLowerCase().trim().replace(',', '.'); const clock = t.match(/^(\d+):(\d\d?)$/); if (clock) return clock[1] * 60 + +clock[2]; t = t.replace(/three[- ]quarters of an hour/, '45m').replace(/quarter of an hour/, '15m').replace(/half an hour/, '30m').replace(/ and a half/, '.5').replace(/\ban?\b/g, '1').replace(/hour(?=\.5)/, 'one.5hour').replace(/1 one\.5/, '1.5 ').replace(/\b[a-z]+\b/g, w => words.includes(w) ? words.indexOf(w) : w); const h = t.match(/(\d+(?:\.\d+)?)\s*h/), m = t.match(/(\d+)\s*m/) ?? (h && t.match(/h[a-z]*\s*(?:and\s*)?(\d+)/)); if (h || m) return Math.round((h ? h[1] * 60 : 0) + (m ? +m[1] : 0)); return /^\d+(\.\d+)?$/.test(t) ? Math.round(t < 10 ? t * 60 : +t) : NaN; };
const say = n => { const h = Math.floor(n / 60), m = n % 60; return [h && `${h} hour${h > 1 ? 's' : ''}`, m && `${m} minute${m > 1 ? 's' : ''}`].filter(Boolean).join(' '); }, show = () => { mins = read(field.value); const ok = mins > 0 && mins < 1440, end = start + mins; root.querySelector('h3').textContent = ok ? say(mins) : field.value ? 'Not sure what that is' : 'How long?'; root.querySelector('p').textContent = ok ? `In now, at 5:20. Out at ${(Math.floor(end / 60) + 11) % 12 + 1}:${String(end % 60).padStart(2, '0')}.` : 'Try 80, or 1h 20.'; };
field.addEventListener('input', show); root.querySelector('.in').addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; const n = Math.max(5, (mins || 0) + +b.value); field.value = n < 60 ? `${n} min` : `${Math.floor(n / 60)}h${n % 60 ? ` ${n % 60}` : ''}`; show(); }); show();
</script>
```

## Paste a list
Throw it all in, and it sorts out what's what.
> Build the "who's coming?" box for a village supper, where the names are in somebody's email.
- Commas, new lines and semicolons all work, and so do names with the address in brackets.
- The heading counts who it found.
- Somebody who's in there twice is only kept once, and it says so.
- One that's wrong stays on the list, marked, so you can fix it.
Avoid: "one per line, no spaces", throwing the lot out for one mistake, a spreadsheet template.
Done: forty people in one paste.
Also: bulk add, import list, multiple entries, invite many
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-paste-list { --w: 32rem; } .u-paste-list h3 { min-height: 2.2em; font-size: 1.75rem; } .u-paste-list textarea { height: 128px; margin: 12px 0 10px; padding-top: 10px; line-height: 1.45; resize: none; } .u-paste-list ul { height: 196px; overflow-y: auto; } .u-paste-list ul:focus-visible { outline: 3px solid var(--u-accent); } .u-paste-list li { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 48px; padding: 0 8px; border-top: 1px solid; } .u-paste-list li b { font-weight: 750; } .u-paste-list li.bad { color: #17191c; background: #f8b62b; } @media (max-width: 26rem) { .u-paste-list li { display: block; padding: 7px 8px; } .u-paste-list li b { display: block; } }
</style>
<section class="u-box u-paste-list"><h3 role="status"></h3><textarea class="u-input" aria-label="Names and addresses">Ola Brandt <ola@dent.example>, bill@dent.example
Ruth <ruth@dent.example>; ola@dent.example
Tom at the garage</textarea><ul tabindex="0" aria-label="Who it found"></ul></section>
<script>
const root = document.querySelector('.u-paste-list'), field = root.querySelector('textarea'), list = root.querySelector('ul'), safe = t => t.replace(/[&<>]/g, c => `&#${c.charCodeAt()};`), words = ['Nobody', 'One person', 'Two people', 'Three people', 'Four people', 'Five people'];
const show = () => { const seen = new Map(), bad = []; let twice = 0; for (const bit of field.value.split(/[\n,;]+/).map(t => t.trim()).filter(Boolean)) { const at = bit.match(/[^\s<>]+@[^\s<>]+\.[^\s<>]+/)?.[0].toLowerCase(), name = bit.replace(/<.*>/, '').trim(); if (!at) bad.push(bit); else if (seen.has(at)) twice++; else seen.set(at, name.includes('@') || !name ? at.split('@')[0].replace(/^./, c => c.toUpperCase()) : name); } const n = seen.size; root.querySelector('h3').textContent = `${words[n] ?? `${n} people`}${twice ? `, and ${twice > 1 ? twice : 'one'} in there twice` : bad.length ? ' so far' : n ? ', all fine' : ' yet'}`; list.innerHTML = bad.map(b => `<li class="bad"><b>${safe(b)}</b><span>Hasn’t got an address</span></li>`).join('') + [...seen].map(([at, name]) => `<li><b>${safe(name)}</b><span>${safe(at)}</span></li>`).join(''); };
field.addEventListener('input', show); show();
</script>
```

## Inline suggestion
The rest of the sentence, in grey, till you say yes.
> Build the message box for a village noticeboard where everybody writes the same six things.
- As soon as it's sure what you're writing, the rest appears after the cursor.
- Tab or the right arrow takes it. Anything else and you've carried on without it.
- On a phone there's a button that does the same.
- Escape makes it go away, and it doesn't come back for that sentence.
Avoid: a list that covers what you're typing, filling it in without asking, grey nobody can read.
Done: the goat notice takes four seconds.
Also: ghost text, autocomplete, autosuggest, smart compose, predictive text
Stage: half 400
```html
<style>
/*btn*/
/*field*/
.u-ghost { width: min(30rem, 100%); } .u-ghost .both { display: grid; } .u-ghost .both > * { grid-area: 1 / 1; height: 158px; margin: 0; padding: 13px 14px; font: 500 1.25rem/1.45 var(--u-font); letter-spacing: -.01em; white-space: pre-wrap; overflow-wrap: break-word; } .u-ghost .behind { box-sizing: border-box; overflow: hidden; text-wrap: wrap; color: transparent; border: 1px solid transparent; z-index: 1; pointer-events: none; } .u-ghost .behind span { color: var(--u-muted); } .u-ghost textarea { resize: none; box-shadow: none; } .u-ghost .foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 46px; } .u-ghost .u-btn { flex: none; } .u-ghost kbd { padding: 2px 8px 4px; font: 700 1rem/1 var(--u-font); background: var(--u-ground); border: 1.5px solid; border-bottom-width: 4px; border-radius: 6px; }
</style>
<div class="u-field u-ghost"><label for="u-ghost">What’s happened?</label><div class="both"><textarea class="u-input" id="u-ghost" spellcheck="false" aria-describedby="u-ghost-say">Thanks for the jam. The goat’s</textarea><p class="behind" aria-hidden="true"></p></div><div class="foot"><span id="u-ghost-say" role="status"></span><button type="button" class="u-btn">Finish it</button></div></div>
<script>
const known = ['The goat’s out again. Shut your gates, please.', 'Thanks for the jam. It’s already gone.', 'The road’s shut till Thursday, by the bridge.', 'Has anybody got a long ladder?', 'There’s soup at the hall from twelve.', 'I’ve found a glove. It’s on the wall.'], root = document.querySelector('.u-ghost'), field = root.querySelector('textarea'), behind = root.querySelector('.behind'), say = root.querySelector('.foot span'), button = root.querySelector('button'); let rest = '', no = '';
const plain = t => t.toLowerCase().replace(/'/g, '’'), last = () => field.value.split(/(?<=[.!?])\s+|\n/).at(-1), show = () => { const now = last(), hit = now.length > 3 && now !== no && known.find(k => plain(k).startsWith(plain(now)) && k.length > now.length); rest = hit ? hit.slice(now.length) : ''; behind.replaceChildren(field.value, Object.assign(document.createElement('span'), { textContent: rest })); say.innerHTML = rest ? '<kbd>Tab</kbd> yes, <kbd>Esc</kbd> no' : 'Try “The road” or “Has any”'; button.hidden = !rest; behind.scrollTop = field.scrollTop; }, take = () => { field.value += rest; show(); field.focus({ preventScroll: true }); };
field.addEventListener('input', show); field.addEventListener('scroll', () => { behind.scrollTop = field.scrollTop; }); field.addEventListener('keydown', event => { if (!rest) return; const end = field.selectionStart === field.value.length; if (event.key === 'Tab' && !event.shiftKey || event.key === 'ArrowRight' && end) { event.preventDefault(); take(); } else if (event.key === 'Escape') { no = last(); show(); } }); button.addEventListener('click', take); show();
</script>
```
