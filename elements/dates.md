---
title: Dates and time
order: 5
group: The basics
intro: Calendars, clocks and schedules. Every one can be typed into or driven from the keyboard, and says the day of the week, because that's how people check a date.
ink: green
cover: event-calendar 760
---

## Calendar
A month at a glance, with days off marked.
> Build a month view for a village hall that shows which days are free to book.
- The week starts on the day the reader's country starts it.
- Arrow keys move by day and week, Page Up and Page Down by month.
- Today is underlined and the chosen day is filled, so the two never look alike.
- Days that can't be booked are struck through and still readable.
Avoid: grey numbers for free days, dots that need a legend, showing the edges of other months as if they could be picked.
Done: starting from today you can reach the same day next month with one key.
Also: month view, day picker
Stage: 420
```html
<style>
/*month*/
</style>
<div id="cal"></div>
<script>
/*month-js*/
let chosen = addDays(new Date(), 3);
month(document.getElementById('cal'), { at: chosen, look: day => [sameDay(day, chosen) && 'on', [0, 3].includes(day.getDay()) && !sameDay(day, chosen) && 'off'].filter(Boolean).join(' '), pick: day => { chosen = day; } });
</script>
```

## Date picker
Type it any way you like, or pick it from the month.
> Build the "when do you move in?" field on a rental form.
- The field accepts "3 feb", "3/2" and "tomorrow", and writes it back in full.
- The calendar opens from a button, not whenever the field gets focus.
- Past dates can't be picked, and typing one says why.
- Choosing a day closes the calendar and returns to the field.
Avoid: a read-only field, a calendar for a date of birth, American and European orders left to guesswork.
Done: typing "3 feb" and leaving the field shows the weekday, so a mistake is easy to spot.
Also: datepicker, date input, calendar picker
Stage: 500
Show: #pick
```html
<style>
/*field*/
/*month*/
.u-when { position: relative; anchor-name: --when; }
.u-when .u-input { padding-right: 52px; }
.u-when button.open { position: absolute; right: 5px; top: 5px; display: grid; place-items: center; width: 38px; height: 38px; padding: 0; color: var(--u-ink); background: none; border: 0; border-radius: 4px; cursor: pointer; }
.u-when button.open:hover { background: var(--u-tint); }
.u-when button.open svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; }
#pick { position-anchor: --when; inset: auto; box-sizing: border-box; max-width: calc(100vw - 32px); margin: 6px 0; padding: 12px; position-area: bottom span-left; position-try-fallbacks: flip-block; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
</style>
<div class="u-field" style="width: 20.5rem; max-width: 100%">
  <label for="move">When do you move in?</label>
  <div class="u-when">
    <input class="u-input" id="move" autocomplete="off" aria-describedby="move-note">
    <button type="button" class="open" popovertarget="pick" aria-label="Choose from a calendar"><svg viewBox="0 0 24 24"><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/></svg></button>
    <div id="pick" popover><div></div></div>
  </div>
</div>
<script>
/*month-js*/
const box = document.getElementById('move'), pop = document.getElementById('pick'), today = addDays(new Date(), 0);
let chosen = addDays(today, 12);
const write = () => { box.value = chosen.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); box.setCustomValidity(''); };
const grid = month(pop.firstElementChild, { at: chosen, look: day => sameDay(day, chosen) ? 'on' : day < today ? 'off' : '', pick: day => { chosen = day; write(); pop.hidePopover(); box.focus(); } });
const read = text => {
  const near = { today: 0, tomorrow: 1 }[text.trim().toLowerCase()];
  if (near !== undefined) return addDays(today, near);
  const [, d, name, y] = text.match(/(\d{1,2})[\s/.-]+([a-z]+|\d{1,2})(?:[\s/.-]+(\d{2,4}))?/i) ?? [];
  if (!d) return null;
  const m = /\d/.test(name) ? name - 1 : ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(name.slice(0, 3).toLowerCase());
  const year = y ? +y + (y < 100 ? 2000 : 0) : today.getFullYear(), day = new Date(year, m, d);
  return day.getDate() !== +d ? null : !y && day < today ? new Date(year + 1, m, d) : day;
};
box.addEventListener('focus', () => box.select());
box.addEventListener('change', () => {
  const day = read(box.value);
  if (day >= today && day) { chosen = day; write(); grid.show(day); }
  else { box.setCustomValidity(day ? 'That day has passed' : 'Try a date such as 3 Feb'); box.reportValidity(); }
});
write();
</script>
```

## Date range picker
Two clicks, with the nights counted for you.
> Build the dates for a cabin booking, with a minimum stay of two nights.
- The first click sets arrival and the second sets departure. A third starts again.
- Moving over days shows the range before it's final.
- Nights and the total price update as the range changes.
- Nights already booked can't be inside a range.
Avoid: two separate calendars that don't know about each other, an "Apply" button, forgetting that the last day isn't a night.
Done: you can always tell which end you're choosing from the sentence above the month.
Also: daterange, date range input, period picker
Stage: half 480
```html
<style>
/*month*/
.u-stay { display: grid; grid-template-columns: 100%; gap: 14px; width: 19rem; max-width: 100%; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-stay p { min-height: 2.8em; margin: 0; }
.u-stay p b { font-weight: 750; }
.u-days button.in.first, .u-days button.on.first { border-radius: var(--u-r-control) 0 0 var(--u-r-control); }
.u-days button.on.last { border-radius: 0 var(--u-r-control) var(--u-r-control) 0; }
</style>
<div class="u-stay"><p role="status"></p><div></div></div>
<script>
/*month-js*/
const [text, root] = document.querySelector('.u-stay').children, today = addDays(new Date(), 0);
let from = addDays(today, 2), to = addDays(today, 6), over;
const booked = [addDays(today, 9), addDays(today, 10)], short = day => day.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const nights = () => Math.round((to - from) / 864e5);
const say = note => { text.innerHTML = note ?? (to ? `<b>${short(from)} to ${short(to)}</b><br>${nights()} nights, £${nights() * 92}` : from ? `<b>Arriving ${short(from)}</b><br>Now choose the day you leave` : 'Choose the day you arrive'); };
const look = day => {
  const end = to ?? (over > from ? over : null);
  if (sameDay(day, from)) return 'on first';
  if (to && sameDay(day, to)) return 'on last';
  if (end && day > from && day <= end) return 'in';
  return day < today || booked.some(other => sameDay(other, day)) ? 'off' : '';
};
const grid = month(root, { at: from, look, pick: day => {
  let note;
  if (!from || to || day <= from) { from = day; to = null; }
  else if (booked.some(other => other > from && other < day)) note = `<b>Someone else is there on ${short(booked[0])}</b><br>Leave before then, or arrive later`;
  else if ((day - from) / 864e5 < 2) note = '<b>Two nights is the shortest stay</b><br>Choose a later day';
  else to = day;
  over = null; say(note);
} });
root.addEventListener('pointerover', event => {
  const { day } = event.target.dataset;
  if (!day || !from || to) return;
  const first = root.querySelector('h3').textContent;
  over = new Date(`${day} ${first}`);
  for (const button of root.querySelectorAll('[data-day]')) { const date = new Date(`${button.dataset.day} ${first}`); button.classList.toggle('in', date > from && date <= over); }
});
say();
</script>
```

## Date field
Three small boxes for a date you know by heart.
> Build the date of birth question on a passport form.
- Day, month and year are separate boxes with their own labels, in the local order.
- The month can be a number or a name.
- The cursor moves on by itself only when a box is clearly finished, and Backspace moves back.
- A wrong date says which part is wrong.
Avoid: a calendar that opens on this month, three dropdowns, moving the cursor while someone is correcting.
Done: a person born in 1948 can fill it in five seconds.
Also: date segments, typed date
Stage: 280
```html
<style>
/*field*/
.u-date-field { margin: 0; padding: 0; border: 0; }
.u-date-field legend { margin-bottom: 2px; padding: 0; font-size: 1.1875rem; font-weight: 650; }
.u-date-field div { display: flex; gap: 12px; }
.u-date-field label { display: grid; gap: 5px; font-weight: 400; }
.u-date-field .u-input { width: 3.75rem; }
.u-date-field label:last-child .u-input { width: 5.5rem; }
</style>
<fieldset class="u-field u-date-field">
  <legend>Date of birth</legend>
  <p class="u-hint">For example, 27 3 1984</p>
  <div><label>Day<input class="u-input" inputmode="numeric" autocomplete="bday-day"></label><label>Month<input class="u-input" autocomplete="bday-month"></label><label>Year<input class="u-input" inputmode="numeric" autocomplete="bday-year"></label></div>
  <p class="u-hint" role="status" style="min-height: 1.45em"></p>
</fieldset>
<script>
const [d, m, y] = document.querySelectorAll('.u-date-field input'), note = document.querySelector('.u-date-field [role=status]'), all = [d, m, y];
const names = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const monthOf = text => +text || names.indexOf(text.trim().slice(0, 3).toLowerCase()) + 1;
all.forEach((box, i) => {
  box.addEventListener('input', () => {
    const done = i === 0 ? box.value.length === 2 || +box.value > 3 : i === 1 && (box.value.length === 2 && +box.value || +box.value > 1);
    if (done && !all[i + 1].value) all[i + 1].focus();
    if (y.value.length === 4) check(); else note.textContent = '';
  });
  box.addEventListener('keydown', event => { if (event.key === 'Backspace' && !box.value) all[i - 1]?.focus(); });
});
const check = () => {
  const mm = monthOf(m.value), born = new Date(+y.value, mm - 1, +d.value), bad = !(mm >= 1 && mm <= 12) ? 'Check the month' : born.getDate() !== +d.value ? 'That month has fewer days. Check the day' : born > new Date() ? 'That date is in the future. Check the year' : '';
  note.classList.toggle('bad', !!bad);
  note.textContent = bad || born.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};
</script>
```

## Time picker
Reads "715p" as quarter past seven in the evening.
> Build the start time field for a babysitting request.
- It accepts 7:15pm, 1915, 7.15 and "7", and rewrites it neatly.
- A short list offers half hours around the usual time, and it scrolls to the current value.
- Up and Down move by 15 minutes.
- If the time is ambiguous, it picks the likely half of the day and shows it.
Avoid: a clock face you drag, separate dropdowns for minutes, sixty options.
Done: typing 715 and pressing Enter gives 19:15.
Also: time input, clock picker
Stage: 340
```html
<style>
/*field*/
/*menu*/
.u-time { position: relative; align-content: start; width: 13rem; min-height: 270px; }
.u-time .u-input { font-size: 1.375rem; font-weight: 650; }
.u-time .u-menu { min-width: 0; height: 180px; }
</style>
<div class="u-field u-time"><label for="start">Start time</label><input class="u-input" id="start" value="19:15" autocomplete="off"><div class="u-menu" role="listbox" aria-label="Times"></div></div>
<script>
const start = document.getElementById('start'), list = document.querySelector('.u-time .u-menu');
const text = minutes => `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
let now = 1155;
list.innerHTML = Array.from({ length: 13 }, (_, i) => `<button type="button" role="option" tabindex="-1">${text(1020 + i * 30)}</button>`).join('');
const put = minutes => {
  now = (minutes + 1440) % 1440; start.value = text(now);
  const rows = [...list.children], near = rows.find(row => row.textContent === start.value);
  rows.forEach(row => { row.classList.toggle('on', row === near); row.setAttribute('aria-selected', row === near); });
  const row = near ?? rows[Math.max(0, Math.min(12, Math.floor((now - 1020) / 30)))];
  list.scrollTop = row.offsetTop - list.offsetTop - 70;
};
const read = () => {
  const [, h, m = '0', half] = start.value.toLowerCase().replace(/[.:\s]/g, '').match(/^(\d{1,2})(\d{2})?([ap])?/) ?? [];
  if (!h || +h > 23 || +m > 59) return put(now);
  // Babysitting starts in the afternoon or evening, so 7 means 19:00 unless it says otherwise.
  put((+h % 24 + (half === 'p' && +h < 12 || (!half && +h < 12) ? 12 : 0)) * 60 + +m);
};
start.addEventListener('focus', () => start.select());
start.addEventListener('change', read);
start.addEventListener('keydown', event => { const step = { ArrowUp: 15, ArrowDown: -15 }[event.key]; if (step) { event.preventDefault(); put(now + step); } if (event.key === 'Enter') read(); });
list.addEventListener('click', event => { const row = event.target.closest('button'); if (row) { start.value = row.textContent; const [h, m] = row.textContent.split(':'); put(h * 60 + +m); } });
put(now);
</script>
```

## Date and time picker
One control for both, because they are one answer.
> Build the "send later" control for a message.
- Three quick choices cover most cases, each with its real day and time.
- "Another time" opens a day and a time side by side.
- The button repeats what will happen in a full sentence.
- The time zone shows only when the other person is in a different one.
Avoid: a calendar and a clock stacked in a tall panel, seconds, letting someone schedule for the past.
Done: "tomorrow morning" takes one tap, and the button tells you exactly when that is.
Also: datetime, datetime picker, datetime input
Stage: half 400
```html
<style>
/*btn*/
/*field*/
/*tick*/
.u-date-time { width: min(24rem, 100%); gap: 14px; }
.u-date-time fieldset { display: grid; gap: 0; margin: 0; padding: 0; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-date-time fieldset label { display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 14px; font-weight: 600; cursor: pointer; }
.u-date-time fieldset label + label { border-top: 1px solid var(--u-line); }
.u-date-time fieldset label:has(:checked) { background: var(--u-tint); }
.u-date-time small { margin-left: auto; white-space: nowrap; font-size: 1rem; font-weight: 400; color: var(--u-muted); }
.u-date-time > div { display: grid; grid-template-columns: 1fr 8rem; gap: 10px; }
.u-date-time [hidden] { display: none; }
</style>
<form class="u-field u-date-time">
  <fieldset aria-label="Send later"></fieldset>
  <div hidden><input class="u-input" type="date" aria-label="Day"><input class="u-input" type="time" aria-label="Time" value="10:30"></div>
  <button class="u-btn main"></button>
</form>
<script>
const form = document.querySelector('.u-date-time'), set = form.querySelector('fieldset'), own = form.querySelector('div'), [day, time] = own.children, go = form.querySelector('button');
const at = (days, hour) => { const date = new Date(); date.setDate(date.getDate() + days); date.setHours(hour, 0, 0, 0); return date; };
const monday = (8 - new Date().getDay()) % 7 || 7, options = [['This evening', at(0, 18)], ['Tomorrow morning', at(1, 9)], ['Monday morning', at(monday, 9)]].filter(([, date]) => date > new Date());
const text = (date, style) => `${date.toLocaleDateString('en-GB', { weekday: style, day: 'numeric', month: style === 'long' ? style : undefined })}${style === 'long' ? ' at' : ','} ${date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
set.innerHTML = options.map(([name, date], i) => `<label><input class="u-tick" type="radio" name="when" value="${i}" ${i ? '' : 'checked'}>${name}<small>${text(date, 'short')}</small></label>`).join('') + '<label><input class="u-tick" type="radio" name="when" value="own">Another time</label>';
day.value = at(2, 9).toISOString().slice(0, 10); day.min = new Date().toISOString().slice(0, 10);
const show = () => {
  const { value } = form.elements.when, date = value === 'own' ? new Date(`${day.value}T${time.value}`) : options[value][1];
  own.hidden = value !== 'own';
  go.textContent = date > new Date() ? `Send ${text(date, 'long')}` : 'Choose a time that is still to come';
  go.setAttribute('aria-disabled', !(date > new Date()));
};
form.addEventListener('input', show);
show();
</script>
```

## Month picker
Twelve months on one card.
> Build the control that chooses which month of bank statements to download.
- All twelve months are in view, with the year above them.
- Months in the future can't be picked, and neither can those before the account opened.
- Arrow keys move around the grid and into the next year.
- The chosen month is named in full on the button.
Avoid: a calendar of days when only the month matters, a scrolling list of 60 months, numbers without names.
Done: getting from this month to the same month last year is one click and one choice.
Also: year picker, month input
Stage: 360
```html
<style>
/*month*/
/*btn*/
.u-year { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; margin-bottom: 14px; }
.u-year button { height: 48px; font: 600 1rem/1 var(--u-font); color: inherit; background: none; border: 1px solid transparent; border-radius: var(--u-r-control); cursor: pointer; }
.u-year button:hover { border-color: var(--u-ink); }
.u-year button[aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); box-shadow: inset 0 3px var(--u-accent-press); }
.u-year button[aria-disabled="true"] { font-weight: 400; color: var(--u-muted); border-color: transparent; text-decoration: line-through; cursor: default; }
.u-month .u-btn { width: 100%; }
</style>
<div class="u-month"><header><h3 aria-live="polite"></h3><button type="button" aria-label="Year before"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" aria-label="Year after"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button></header><div class="u-year"></div><button type="button" class="u-btn main"></button></div>
<script>
const root = document.querySelector('.u-month'), grid = root.querySelector('.u-year'), [back, on] = root.querySelectorAll('header button'), now = new Date(), opened = new Date(now.getFullYear() - 2, 4);
let year = now.getFullYear(), chosen = new Date(year, now.getMonth());
const name = (date, style) => date.toLocaleDateString('en-GB', { month: style });
const draw = focus => {
  root.querySelector('h3').textContent = year;
  grid.innerHTML = Array.from({ length: 12 }, (_, m) => { const date = new Date(year, m), off = date > now || date < opened; return `<button type="button" data-m="${m}" tabindex="${+date === +chosen || (chosen.getFullYear() !== year && !m) ? 0 : -1}" aria-label="${name(date, 'long')} ${year}" aria-pressed="${+date === +chosen}" ${off ? 'aria-disabled="true"' : ''}>${name(date, 'short')}</button>`; }).join('');
  root.querySelector('.u-btn').textContent = `Download ${name(chosen, 'long')} ${chosen.getFullYear()}`;
  if (focus !== undefined) grid.children[focus].focus();
};
back.addEventListener('click', () => { year--; draw(); });
on.addEventListener('click', () => { year++; draw(); });
grid.addEventListener('click', event => { const { m } = event.target.dataset; if (m && !event.target.ariaDisabled) { chosen = new Date(year, m); draw(m); } });
grid.addEventListener('keydown', event => { const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[event.key]; if (!step) return; event.preventDefault(); const next = +event.target.dataset.m + step; year += Math.floor(next / 12); draw((next + 12) % 12); });
draw();
</script>
```

## Week picker
Whole weeks, named by their dates.
> Build the control that moves a timesheet from one week to the next.
- The week is written as its dates, with the week number after it.
- Previous and next are one tap each, and "This week" appears when you've moved away.
- Each day shows the hours already entered.
- Weeks that are signed off say so and can't be edited.
Avoid: "Week 52" with no dates, a calendar that opens to choose seven days one by one, a week that starts on the wrong day.
Done: you always know which week you're in, even over New Year.
Also: week calendar, weekdays
Stage: half 300
```html
<style>
/*btn*/
.u-week { width: min(32rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-week header { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 16px; }
.u-week h3 { flex: 1 1 12rem; margin: 0; font-size: 1.375rem; line-height: 1.2; letter-spacing: -.02em; }
.u-week h3 span { display: block; font-size: 1rem; font-weight: 400; letter-spacing: 0; color: var(--u-muted); }
.u-week header .u-btn { --pad: 12px; }
.u-week ol { display: grid; grid-template-columns: repeat(7, 1fr); margin: 0; padding: 0; list-style: none; background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-week li { padding: 10px 4px 12px; text-align: center; }
.u-week li + li { border-left: 1px solid var(--u-line); }
.u-week li b { display: block; font-size: 1.375rem; }
.u-week li.now { background: var(--u-tint); }
.u-week li span { color: var(--u-muted); }
</style>
<div class="u-week"><header><h3 aria-live="polite"></h3><button type="button" class="u-btn" data-by="0">This week</button><button type="button" class="u-btn" data-by="-7" aria-label="Week before"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" class="u-btn" data-by="7" aria-label="Week after"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button></header><ol></ol></div>
<script>
const root = document.querySelector('.u-week'), hours = [7.5, 8, 6, 7.5, 4, 0, 0], start = new Date();
start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - (start.getDay() + 6) % 7);
let monday = new Date(start);
const plus = days => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + days), text = (date, options) => date.toLocaleDateString('en-GB', options);
const number = date => { const thursday = new Date(date); thursday.setDate(date.getDate() + 3); return Math.ceil(((thursday - new Date(thursday.getFullYear(), 0, 1)) / 864e5 + 1) / 7); };
const draw = () => {
  const end = plus(6), done = monday < start;
  root.querySelector('h3').innerHTML = `${text(monday, { day: 'numeric', month: end.getMonth() === monday.getMonth() ? undefined : 'long' })} to ${text(end, { day: 'numeric', month: 'long' })}<span>Week ${number(monday)}${done ? ', signed off' : monday > start ? ', not started' : ''}</span>`;
  root.querySelector('[data-by="0"]').hidden = +monday === +start;
  root.querySelector('ol').innerHTML = hours.map((count, i) => { const date = plus(i); return `<li class="${date.toDateString() === new Date().toDateString() ? 'now' : ''}">${text(date, { weekday: 'short' })}<b>${date.getDate()}</b><span>${monday > start || !count || date > new Date() ? '&ndash;' : `${count} h`}</span></li>`; }).join('');
};
root.addEventListener('click', event => { const by = event.target.closest('button')?.dataset.by; if (by) { monday = +by ? plus(+by) : new Date(start); draw(); } });
draw();
</script>
```

## Time slots
Free times by day, and nothing else.
> Build the page for booking a boiler repair in a two-hour window.
- Days run across and free windows are listed under each. Taken ones aren't shown.
- A day with nothing free says so and names the next one that has something.
- One choice at a time, and the button repeats it.
- Slots are held while the form is filled in, and it says for how long.
Avoid: greyed-out rows of taken times, a calendar first and then a second screen of times, "Slot 3".
Done: the earliest free time is visible without clicking anything.
Also: booking, appointment picker
Stage: half 400
```html
<style>
/*btn*/
.u-slots { display: grid; gap: 16px; width: min(32rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-slots > div { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.u-slots h3 { margin: 0 0 8px; padding-bottom: 8px; font-size: 1.125rem; line-height: 1.2; border-bottom: 2px solid var(--u-ink); }
.u-slots h3 span { display: block; font-size: 1rem; font-weight: 400; color: var(--u-muted); }
.u-slots label { position: relative; display: grid; place-items: center; height: 44px; margin-bottom: 6px; font-weight: 600; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-control); box-shadow: inset 0 -3px var(--u-line); cursor: pointer; }
.u-slots label:has(:checked) { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: inset 0 3px var(--u-accent-press); }
.u-slots label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-slots input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-slots p { margin: 0; color: var(--u-muted); }
@media (max-width: 480px) { .u-slots > div { grid-template-columns: 1fr 1fr; } }
</style>
<form class="u-slots"><div></div><button class="u-btn main"></button></form>
<script>
const form = document.querySelector('.u-slots'), free = [[1, ['14 to 16']], [2, []], [5, ['8 to 10', '10 to 12', '16 to 18']], [6, ['8 to 10', '12 to 14']]];
const day = (add, options) => { const date = new Date(); date.setDate(date.getDate() + add); return date.toLocaleDateString('en-GB', options); };
form.firstElementChild.innerHTML = free.map(([add, times], i) => `<section><h3>${add === 1 ? 'Tomorrow' : day(add, { weekday: 'long' })}<span>${day(add, { day: 'numeric', month: 'short' })}</span></h3>${times.map(time => `<label><input type="radio" name="slot" value="${day(add, { weekday: 'long' })}, ${time}">${time}</label>`).join('') || `<p>Fully booked. Try ${day(free[i + 1][0], { weekday: 'long' })}</p>`}</section>`).join('');
form.querySelector('input').checked = true;
const show = () => { form.lastElementChild.textContent = `Book ${form.elements.slot.value.replace(' to ', ':00 to ')}:00`; };
form.addEventListener('change', show);
show();
</script>
```

## Event calendar
A working week with things in it.
> Build the week view of a shared studio calendar, from 9 to 5.
- Events sit at their real time and length, and two at once share the width.
- Clicking a free half hour adds an event there and lets you name it.
- The current time is a line across today.
- On a phone it shows one day at a time.
Avoid: a different colour for every event, text cut off with no way to read it, a grid with no hour labels.
Done: you can see at a glance when both of two people are free on Thursday.
Also: scheduler, schedule, week view, agenda, planner
Stage: wide 560
```html
<style>
.u-diary { width: 100%; font: .9375rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); overflow: hidden; }
.u-diary header, .u-diary > div { display: grid; grid-template-columns: 3.5rem repeat(5, 1fr); }
.u-diary header { padding: 10px 0; font-size: 1.0625rem; font-weight: 650; border-bottom: 1px solid var(--u-ink); }
.u-diary header span { padding: 0 10px; }
.u-diary header .now { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 5px; }
.u-diary ol { margin: 0; padding: 0; list-style: none; }
.u-diary ol li { height: 52px; padding: 2px 8px 0; box-sizing: border-box; text-align: right; color: var(--u-muted); }
.u-day { position: relative; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='52'%3E%3Cpath d='M0 .5h9' stroke='%23d9dce0'/%3E%3C/svg%3E"); border-left: 1px solid var(--u-line); cursor: cell; }
.u-day button { position: absolute; display: grid; align-content: start; left: calc(var(--x, 0) * 50% + 2px); width: calc(100% / var(--of, 1) - 4px); padding: 5px 8px; overflow: hidden; font: inherit; text-align: left; color: var(--u-ink); background: var(--u-tint); border: 1px solid var(--u-accent); border-radius: 3px; cursor: pointer; }
.u-day button.mine { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); }
.u-day button b { display: block; }
.u-day button:focus-visible { z-index: 1; }
.u-day i { position: absolute; left: 0; right: 0; border-top: 3px solid var(--u-danger); pointer-events: none; }
.u-diary nav { display: none; }
@media (max-width: 640px) { .u-diary header, .u-diary > div { grid-template-columns: 3.5rem 1fr; } .u-diary header span:not(.show), .u-day:not(.show) { display: none; } .u-diary nav { display: grid; grid-template-columns: repeat(5, 1fr); border-bottom: 1px solid var(--u-ink); } .u-diary nav button { height: 44px; font: 600 1rem/1 var(--u-font); color: inherit; background: none; border: 0; } .u-diary nav button[aria-pressed="true"] { color: var(--u-on-accent); background: var(--u-accent); } }
</style>
<div class="u-diary"><nav aria-label="Day"></nav><header><span></span></header><div><ol></ol></div></div>
<script>
const root = document.querySelector('.u-diary'), [nav, head, grid] = root.children, names = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], today = Math.min(4, (new Date().getDay() + 6) % 7);
const events = [[0, 9.5, 1, 'Kiln check'], [0, 13, 2.5, 'Wheel class', 1], [1, 10, 2, 'Mei, bay 2'], [1, 11, 2, 'Glaze delivery'], [2, 9, 3, 'Wheel class', 1], [2, 14, 1, 'Studio meeting'], [3, 10, 1.5, 'Mei, bay 2'], [3, 14.5, 1.5, 'Joss, kiln'], [4, 12, 1, 'Clear shelves', 1]];
const clock = hour => `${Math.floor(hour)}:${hour % 1 ? '30' : '00'}`;
grid.firstElementChild.innerHTML = Array.from({ length: 8 }, (_, i) => `<li>${i + 9}:00</li>`).join('');
names.forEach((name, i) => {
  head.insertAdjacentHTML('beforeend', `<span class="${i === today ? 'now' : ''}">${name}</span>`); grid.insertAdjacentHTML('beforeend', `<div class="u-day" data-day="${i}"></div>`);
  nav.insertAdjacentHTML('beforeend', `<button type="button" aria-label="${name}">${name[0]}</button>`);
});
const show = day => { [...nav.children].forEach((button, i) => button.setAttribute('aria-pressed', i === day)); [...head.children].forEach((cell, i) => cell.classList.toggle('show', i === 0 || i === day + 1)); grid.querySelectorAll('.u-day').forEach((column, i) => column.classList.toggle('show', i === day)); };
const draw = () => grid.querySelectorAll('.u-day').forEach((column, day) => {
  const own = events.filter(event => event[0] === day);
  column.replaceChildren(...own.map(event => {
    const [, from, length, name, mine] = event, clash = own.filter(other => other[1] < from + length && other[1] + other[2] > from), button = document.createElement('button');
    button.type = 'button'; button.className = mine ? 'mine' : ''; button.innerHTML = `<b>${name}</b>${length > .5 ? `${clock(from)} to ${clock(from + length)}` : ''}`; button.ariaLabel = `${name}, ${names[day]} ${clock(from)} to ${clock(from + length)}`;
    button.style.cssText = `top:${(from - 9) * 52 + 1}px;height:${length * 52 - 3}px;--x:${clash.indexOf(event)};--of:${clash.length}`;
    return button;
  }));
  const now = new Date(), hour = now.getHours() + now.getMinutes() / 60;
  if (day === today && hour > 9 && hour < 17) column.insertAdjacentHTML('beforeend', `<i style="top:${(hour - 9) * 52}px"></i>`);
});
nav.addEventListener('click', event => show([...nav.children].indexOf(event.target)));
grid.addEventListener('click', event => { const { day } = event.target.dataset; if (day) { events.push([+day, 9 + Math.floor(event.offsetY / 26) / 2, 1, 'New booking', 1]); draw(); grid.children[+day + 1].lastElementChild.focus(); } });
draw(); show(today);
</script>
```

## Gantt chart
Work laid along the days it takes.
> Build the plan for refitting a café over six weeks.
- Bars start and end on real days. Dragging one moves it, and arrow keys move it by a day.
- Something that depends on another task can't start before it ends, and is pushed along.
- Today is marked, and late work says how late.
- Names stay in view while the days scroll sideways.
Avoid: progress percentages nobody updates, a legend of nine colours, bars too short to hold their name with no label beside them.
Done: dragging "Plumbing" three days later moves everything that waits for it.
Also: project timeline, project plan
Stage: wide 420
```html
<style>
.u-gantt { width: 100%; overflow-x: auto; font: 1rem/1.3 var(--u-font); color: var(--u-ink); background: var(--u-ground); border: 1px solid var(--u-ink); border-radius: var(--u-r-panel); }
.u-gantt > div { position: relative; display: grid; grid-template-columns: 9rem repeat(6, minmax(7.5rem, 1fr)); min-width: max-content; }
.u-gantt b { padding: 10px 12px; font-weight: 600; border-bottom: 1px solid var(--u-ink); border-left: 1px solid var(--u-line); }
.u-gantt .name { position: sticky; left: 0; z-index: 2; grid-column: 1; display: flex; align-items: center; height: 48px; padding: 0 12px; font-weight: 400; background: var(--u-ground); border-right: 1px solid var(--u-ink); border-bottom: 1px solid var(--u-line); border-left: 0; }
.u-gantt .lane { position: relative; grid-column: 2 / -1; border-bottom: 1px solid var(--u-line); }
.u-gantt .lane button { position: absolute; top: 7px; bottom: 7px; left: calc(var(--from) / 42 * 100%); width: calc(var(--days) / 42 * 100%); padding: 0 8px; overflow: visible; font: 600 .9375rem/1 var(--u-font); text-align: left; white-space: nowrap; color: var(--u-on-accent); background: var(--u-accent); border: 0; border-radius: 4px; box-shadow: inset 0 -3px var(--u-accent-press); cursor: grab; touch-action: pan-y; }
.u-gantt .lane button.done { color: var(--u-ink); background: var(--u-tint); box-shadow: inset 0 0 0 1px var(--u-accent); }
.u-gantt .today { position: absolute; top: 0; bottom: 0; left: calc(var(--now) / 42 * 100%); border-left: 2px solid var(--u-ink); pointer-events: none; }
.u-gantt p { position: sticky; left: 0; margin: 0; padding: 12px; }
</style>
<div class="u-gantt"><div></div><p role="status">The line is today. Drag a bar, or focus it and use the arrow keys.</p></div>
<script>
/*drag-js*/
const root = document.querySelector('.u-gantt > div'), note = document.querySelector('.u-gantt p'), tasks = [['Strip out', 0, 5], ['Plumbing', 5, 8, 0], ['Electrics', 7, 7, 0], ['Floor', 14, 6, 1], ['Counter', 20, 8, 3], ['Paint', 28, 5, 4], ['Open day', 35, 2, 5]], now = 11;
const start = new Date(2027, 0, 4), date = days => new Date(2027, 0, 4 + days).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
root.innerHTML = '<b class="name" style="font-weight: 600">Café refit</b>' + [0, 1, 2, 3, 4, 5].map(week => `<b>${date(week * 7)}</b>`).join('') + tasks.map(([name]) => `<span class="name">${name}</span><div class="lane"><i class="today" style="--now:${now}"></i><button type="button"></button></div>`).join('');
const bars = [...root.querySelectorAll('button')];
const draw = () => bars.forEach((bar, i) => { const [name, from, days] = tasks[i]; bar.style.setProperty('--from', from); bar.style.setProperty('--days', days); bar.textContent = days > 3 ? `${days} days` : ''; bar.className = from + days <= now ? 'done' : ''; bar.ariaLabel = `${name}, ${date(from)} to ${date(from + days - 1)}`; });
const move = (i, to) => {
  const [name, old, days, after] = tasks[i], first = after === undefined ? 0 : tasks[after][1] + tasks[after][2];
  tasks[i][1] = Math.min(42 - days, Math.max(first, to));
  const pushed = [];
  tasks.forEach((task, j) => { if (task[3] !== undefined && task[1] < tasks[task[3]][1] + tasks[task[3]][2]) { task[1] = tasks[task[3]][1] + tasks[task[3]][2]; pushed.push(task[0]); } });
  const end = Math.max(...tasks.map(task => task[1] + task[2]));
  note.textContent = to < first ? after === undefined ? `${name} can’t start before ${date(0)}` : `${name} has to wait for ${tasks[after][0].toLowerCase()}` : `${name} starts ${date(tasks[i][1])}${pushed.length ? `. That moves ${new Intl.ListFormat('en-GB').format(pushed).toLowerCase()}` : ''}${end > 42 ? `. The plan now ends ${end - 42} days late` : ''}`;
  draw();
};
bars.forEach((bar, i) => {
  let from;
  drag(bar, (event, down) => { const to = from + Math.round((event.clientX - down.clientX) / bar.parentElement.clientWidth * 42); if (to !== tasks[i][1]) move(i, to); }, () => { from = tasks[i][1]; });
  bar.addEventListener('keydown', event => { const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]; if (step) { event.preventDefault(); move(i, tasks[i][1] + step); } });
});
draw();
</script>
```

## Countdown
The time left, in units people feel.
> Build the countdown to when tickets go on sale.
- Days and hours while it's far away, then minutes and seconds in the last hour.
- Digits don't make the layout shift as they change.
- At zero it turns into the button to buy, with no reload.
- The real date and time is written underneath, in the reader's own zone.
Avoid: fake urgency that restarts on refresh, flipping cards, announcing every second to a screen reader.
Done: leaving the tab open until it ends shows the button at the right moment.
Also: timer, count down
```html
<style>
/*btn*/
.u-until { font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-until div { display: flex; gap: 14px; }
.u-until b { display: flex; font-size: 3.75rem; line-height: 1; font-weight: 800; letter-spacing: -.04em; }
.u-until b i { width: .66em; font-style: normal; text-align: center; }
.u-until p { margin: 0 0 6px; }
.u-until p + div + p { margin: 14px 0 0; color: var(--u-muted); }
</style>
<div class="u-until"><p>Tickets go on sale in</p><div role="timer"></div><p></p></div>
<script>
const root = document.querySelector('.u-until'), timer = root.querySelector('div'), end = new Date(Date.now() + 42 * 6e4 + 18e3);
const wide = n => [...String(n).padStart(2, '0')].map(digit => `<i>${digit}</i>`).join('');
root.lastElementChild.textContent = end.toLocaleString('en-GB', { weekday: 'long', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' });
const tick = () => {
  const left = Math.max(0, Math.round((end - Date.now()) / 1000)), units = left > 86400 ? [[left / 86400, 'days'], [left / 3600 % 24, 'hours']] : left > 3600 ? [[left / 3600, 'hours'], [left / 60 % 60, 'minutes']] : [[left / 60, 'minutes'], [left % 60, 'seconds']];
  if (!left) { root.innerHTML = '<button type="button" class="u-btn main">Buy tickets</button>'; return; }
  timer.innerHTML = units.map(([value, name]) => `<span><b>${wide(Math.floor(value))}</b>${name}</span>`).join('');
  setTimeout(tick, (end - Date.now()) % 1000 || 1000);
};
tick();
</script>
```

## Stopwatch
Start, lap, stop, and never lose the time.
> Build a stopwatch for timing swimming lengths.
- One large button starts and stops. The other records a lap, or resets when stopped.
- Hundredths show, and the digits hold still while they change.
- The fastest and slowest laps are named.
- It keeps the right time even if the screen sleeps.
Avoid: counting with a timer that drifts, a reset button beside stop with no gap, announcing every tick.
Done: ten minutes later it agrees with a kitchen clock.
Also: timer, laps, chronometer
Stage: 360
```html
<style>
/*btn*/
.u-stopwatch { display: grid; gap: 14px; width: 17rem; font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-stopwatch output { display: flex; justify-content: center; font-size: 3.25rem; font-weight: 800; line-height: 1; letter-spacing: -.03em; }
.u-stopwatch output i { width: .64em; font-style: normal; text-align: center; }
.u-stopwatch output i.dot { width: .3em; }
.u-stopwatch div { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.u-stopwatch .u-btn { min-height: 56px; }
.u-stopwatch ol { height: 118px; margin: 0; padding: 0; overflow: auto; list-style: none; border-top: 1px solid var(--u-ink); }
.u-stopwatch li { display: grid; grid-template-columns: 1fr 1fr 1fr; padding: 7px 0; border-bottom: 1px solid var(--u-line); }
.u-stopwatch li b { text-align: right; }
</style>
<div class="u-stopwatch"><output></output><div><button type="button" class="u-btn">Lap</button><button type="button" class="u-btn main">Start</button></div><ol aria-label="Laps" tabindex="0"></ol></div>
<script>
const root = document.querySelector('.u-stopwatch'), face = root.querySelector('output'), [lap, go] = root.querySelectorAll('button'), list = root.querySelector('ol');
let since = 0, kept = 0, running = false, laps = [31.42, 33.08, 30.97];
const text = s => `${Math.floor(s / 60)}:${(s % 60).toFixed(2).padStart(5, '0')}`, now = () => kept + (running ? (performance.now() - since) / 1000 : 0);
const show = () => { face.innerHTML = [...text(now())].map(mark => `<i class="${/\d/.test(mark) ? '' : 'dot'}">${mark}</i>`).join(''); if (running) requestAnimationFrame(show); };
const rows = () => { const best = Math.min(...laps), worst = Math.max(...laps); list.innerHTML = laps.map((time, i) => `<li><span>Lap ${i + 1}</span><span>${laps.length > 1 && time === best ? 'Fastest' : laps.length > 2 && time === worst ? 'Slowest' : ''}</span><b>${text(time)}</b></li>`).reverse().join(''); };
go.addEventListener('click', () => { kept = now(); running = !running; since = performance.now(); go.textContent = running ? 'Stop' : 'Start'; lap.textContent = running ? 'Lap' : 'Reset'; show(); });
lap.addEventListener('click', () => { if (running) laps.push(now() - laps.reduce((a, b) => a + b, 0)); else { kept = 0; laps = []; } rows(); show(); });
kept = 95.47; lap.textContent = 'Reset';
rows(); show();
</script>
```

## Relative time
"4 minutes ago", with the real time one tap away.
> Build the timestamps on a list of changes to a document.
- Recent times are relative and update by themselves. After a week they become dates.
- Hover, focus or a tap shows the exact date and time.
- The machine-readable time is in the markup.
- Words are plain: "just now", "yesterday".
Avoid: "a few seconds ago" that never changes, "3 weeks ago" when the date matters, relative times on invoices.
Done: leaving the page open for an hour doesn't leave it saying "just now".
Also: time ago, timeago
```html
<style>
.u-ago { width: min(19rem, 100%); margin: 0; padding: 0; list-style: none; font: 1rem/1.4 var(--u-font); color: var(--u-ink); border-top: 1px solid var(--u-ink); }
.u-ago li { display: flex; justify-content: space-between; gap: 16px; padding: 9px 0; border-bottom: 1px solid var(--u-line); }
.u-ago button { padding: 2px 0; font: inherit; color: var(--u-muted); text-align: right; text-decoration: underline dotted; text-underline-offset: 4px; background: none; border: 0; cursor: pointer; }
</style>
<ul class="u-ago"></ul>
<script>
const changes = [['Ravi changed the title', 40e3], ['Ellen added a table', 14 * 6e4], ['Ravi fixed a typo', 5 * 36e5], ['Jo shared it', 27 * 36e5], ['Ellen started it', 12 * 864e5]].map(([what, ago]) => [what, new Date(Date.now() - ago)]);
const words = new Intl.RelativeTimeFormat('en-GB', { numeric: 'auto' });
const near = date => { const s = (Date.now() - date) / 1000; return s < 60 ? 'just now' : s < 3600 ? words.format(-Math.floor(s / 60), 'minute') : s < 86400 ? words.format(-Math.floor(s / 3600), 'hour') : s < 604800 ? words.format(-Math.floor(s / 86400), 'day') : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }); };
const exact = date => date.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
document.querySelector('.u-ago').append(...changes.map(([what, date]) => {
  const row = document.createElement('li'), button = document.createElement('button'), time = document.createElement('time');
  let open = false;
  time.dateTime = date.toISOString(); button.type = 'button'; button.append(time); row.append(what, button);
  const show = () => { time.textContent = open ? exact(date) : near(date); };
  button.addEventListener('click', () => { open = !open; show(); });
  button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { open = true; show(); } });
  button.addEventListener('pointerleave', () => { open = false; show(); });
  setInterval(show, 30e3); show();
  return row;
}));
</script>
```

## Time zone picker
Find an hour that's kind to everyone.
> Build the tool for finding a meeting time across Lisbon, Lagos and Toronto.
- One slider moves the hour, and each city shows its own time as it moves.
- Hours inside 9 to 6 are marked as working time in words and shape, not only colour.
- It says how many people it suits, and offers the best hour.
- Cities are named, not zones such as "GMT-5".
Avoid: a table of 24 columns, a map to click on, forgetting that some cities are already on tomorrow.
Done: you can see that 14:00 in Lisbon works for all three.
Also: timezone, timezone select
Stage: half 360
```html
<style>
/*range*/
.u-zones { width: min(28rem, 100%); font: 1rem/1.35 var(--u-font); color: var(--u-ink); }
.u-zones ul { margin: 0 0 8px; padding: 0; list-style: none; }
.u-zones li { display: grid; grid-template-columns: 1fr auto; padding: 10px 0; border-bottom: 1px solid var(--u-line); }
.u-zones li b { grid-row: span 2; align-self: center; padding: 4px 10px 6px; font-size: 1.5rem; line-height: 1.1; font-weight: 750; letter-spacing: -.02em; border: 1px dashed var(--u-edge); border-radius: var(--u-r-control); }
.u-zones li.ok b { color: var(--u-on-accent); background: var(--u-accent); border: 1px solid var(--u-accent-press); }
.u-zones li span { color: var(--u-muted); }
.u-zones p { margin: 0; font-weight: 650; }
</style>
<div class="u-zones"><ul></ul><p role="status"></p><div class="u-range"><input type="range" min="0" max="47" value="30" aria-label="Meeting time in Lisbon"></div></div>
<script>
const cities = [['Lisbon', 'Inês and you', 'Europe/Lisbon'], ['Lagos', 'Tunde', 'Africa/Lagos'], ['Toronto', 'Claire', 'America/Toronto']];
const root = document.querySelector('.u-zones'), slide = root.querySelector('input'), midnight = new Date(); midnight.setUTCHours(0, 0, 0, 0);
const at = (step, timeZone) => { const date = new Date(+midnight + step * 18e5); return { text: date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }), day: date.toLocaleDateString('en-GB', { weekday: 'long', timeZone }) }; };
const works = ({ text }) => text >= '09:00' && text < '18:00';
const show = () => {
  const times = cities.map(city => at(+slide.value, city[2])), good = times.filter(works).length;
  root.querySelector('ul').innerHTML = cities.map(([city, who], i) => `<li class="${works(times[i]) ? 'ok' : ''}">${city}<b>${times[i].text}</b><span>${who}${works(times[i]) ? '' : times[i].text < '09:00' && times[i].text > '05:59' ? ', before work' : ', out of hours'}${times[i].day === times[0].day ? '' : `, ${times[i].day}`}</span></li>`).join('');
  root.querySelector('p').textContent = good === 3 ? 'Good for everyone' : `Good for ${good} of 3`;
  slide.parentElement.style.setProperty('--at', slide.value / 47); slide.setAttribute('aria-valuetext', times[0].text);
};
slide.addEventListener('input', show);
show();
</script>
```

## Clock
Hands that show the time where the office is.
> Build an analogue clock for the reception page of a studio in Lisbon.
- It shows the time in that city, not the visitor's.
- The second hand steps once a second, like a station clock.
- Hours are marked clearly enough to read from across a room.
- The time is also there as text for screen readers.
Avoid: a smooth sweep that redraws sixty times a second, Roman numerals for decoration, a clock with no city.
Done: it still shows the right time after the laptop wakes from sleep.
Also: analogue clock, analog clock, clock face
Stage: 320
```html
<style>
.u-clock { display: grid; justify-items: center; gap: 12px; margin: 0; font: 650 1.125rem/1.3 var(--u-font); color: var(--u-ink); }
.u-clock svg { width: 208px; height: 208px; stroke: var(--u-ink); stroke-linecap: butt; }
.u-clock circle { fill: var(--u-ground); stroke-width: 3; }
.u-clock .h { stroke-width: 6.5; } .u-clock .m { stroke-width: 4.5; } .u-clock .s { stroke: var(--u-mark); stroke-width: 1.6; }
</style>
<figure class="u-clock"><svg viewBox="0 0 100 100" role="img"><circle cx="50" cy="50" r="47"/><g></g><path class="h" d="M50 58V26"/><path class="m" d="M50 60V13"/><path class="s" d="M50 64V16"/><circle cx="50" cy="50" r="2" style="fill: var(--u-ink); stroke: none"/></svg><figcaption>Lisbon</figcaption></figure>
<script>
const face = document.querySelector('.u-clock svg'), hands = ['h', 'm', 's'].map(name => face.querySelector(`.${name}`));
face.querySelector('g').innerHTML = Array.from({ length: 60 }, (_, i) => `<path d="M50 ${i % 5 ? 7 : 7}V${i % 5 ? 10 : 15}" stroke-width="${i % 5 ? 1 : 3.5}" transform="rotate(${i * 6} 50 50)"/>`).join('');
const tick = () => {
  const [h, m, s] = new Date().toLocaleTimeString('en-GB', { timeZone: 'Europe/Lisbon' }).split(':').map(Number);
  [h * 30 + m / 2, m * 6 + s / 10, s * 6].forEach((turn, i) => hands[i].setAttribute('transform', `rotate(${turn} 50 50)`));
  face.setAttribute('aria-label', `${h}:${String(m).padStart(2, '0')} in Lisbon`);
  setTimeout(tick, 1000 - Date.now() % 1000);
};
tick();
</script>
```

## Recurrence editor
Builds a sentence you can check.
> Build the repeat setting for a bin collection reminder.
- Every part of the sentence is a control: how often, which days, until when.
- The whole rule is written out below in words, with the next three dates.
- Only the parts that matter show. Days of the week appear only for weekly.
- An impossible rule, such as no day chosen, says what's missing.
Avoid: a dialog with four tabs, "Custom…" with no preview, cron syntax.
Done: you can confirm "every other Thursday" from the dates alone.
Also: repeat rule, repeating event, cron
Stage: half 400
```html
<style>
/*field*/
.u-repeat { width: min(26rem, 100%); gap: 14px; }
.u-repeat > div { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.u-repeat .u-input { width: auto; }
.u-repeat input[type="number"] { width: 4.25rem; }
.u-repeat .days { gap: 4px; }
.u-repeat .days label { position: relative; display: grid; place-items: center; width: 44px; height: 44px; font-weight: 650; background: var(--u-ground); border: 1px solid var(--u-edge); border-radius: var(--u-r-control); box-shadow: inset 0 -3px var(--u-line); cursor: pointer; }
.u-repeat .days label:has(:checked) { color: var(--u-on-accent); background: var(--u-accent); border-color: var(--u-accent-press); box-shadow: inset 0 3px var(--u-accent-press); }
.u-repeat .days label:has(:focus-visible) { outline: 3px solid var(--u-accent); outline-offset: 2px; }
.u-repeat .days input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.u-repeat .days[hidden] { display: none; }
.u-repeat p { margin: 0; padding-top: 12px; border-top: 1px solid var(--u-ink); }
@media (max-width: 420px) { .u-repeat .days label { box-sizing: border-box; width: 38px; } }
</style>
<form class="u-field u-repeat">
  <div>Every <input class="u-input" type="number" name="gap" min="1" max="12" value="2" aria-label="How many"> <select class="u-input" name="unit" aria-label="Unit"><option value="day">days</option><option value="week" selected>weeks</option><option value="month">months</option></select></div>
  <div class="days" role="group" aria-label="On these days"></div>
  <p role="status"></p>
</form>
<script>
const form = document.querySelector('.u-repeat'), days = form.querySelector('.days'), names = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
days.innerHTML = names.map((name, i) => `<label><input type="checkbox" name="on" value="${i}" aria-label="${name}" ${i === 3 ? 'checked' : ''}>${name[0]}</label>`).join('');
const show = () => {
  const gap = Math.max(1, +form.elements.gap.value || 1), unit = form.elements.unit.value, on = [...form.querySelectorAll('[name=on]:checked')].map(box => +box.value), start = new Date(), found = [];
  days.hidden = unit !== 'week';
  start.setHours(12, 0, 0, 0);
  const monday = new Date(start); monday.setDate(start.getDate() - (start.getDay() + 6) % 7);
  for (let i = 1; found.length < 3 && i < 800; i++) {
    const date = new Date(start); date.setDate(start.getDate() + i);
    if (unit === 'day' ? i % gap === 0 : unit === 'week' ? on.includes((date.getDay() + 6) % 7) && Math.floor(Math.round((date - monday) / 864e5) / 7) % gap === 0 : date.getDate() === start.getDate() && ((date.getFullYear() - start.getFullYear()) * 12 + date.getMonth() - start.getMonth()) % gap === 0) found.push(date);
  }
  const often = gap === 1 ? `every ${unit}` : gap === 2 ? `every other ${unit}` : `every ${gap} ${unit}s`, list = new Intl.ListFormat('en-GB');
  form.querySelector('p').innerHTML = unit === 'week' && !on.length ? 'Choose at least one day' : `<b>Reminds you ${often}${unit === 'week' ? ` on ${list.format(on.map(i => names[i]))}` : ''}.</b><br>Next: ${list.format(found.map(date => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })))}`;
};
form.addEventListener('input', show);
show();
</script>
```

## Opening hours
Answers "are they open now?" first.
> Build the opening hours for a hardware shop's contact page.
- The first line says whether it's open right now and until when.
- Today's row is marked. Days with the same hours are joined.
- Bank holidays replace the normal hours in the week they fall.
- Times use the shop's time zone.
Avoid: seven identical rows, "Mon-Fri 09:00-17:00" in tiny grey type, showing "Closed" with no next opening time.
Done: at 8:55 on a Tuesday it says it opens in five minutes.
Also: business hours, availability
Stage: 300
```html
<style>
.u-hours { width: min(18.5rem, 100%); font: 1rem/1.4 var(--u-font); color: var(--u-ink); }
.u-hours h3 { margin: 0 0 12px; font-size: 1.625rem; line-height: 1.1; letter-spacing: -.03em; }
.u-hours dl { display: grid; grid-template-columns: 1fr auto; margin: 0; }
.u-hours dl > * { margin: 0; padding: 8px 0; border-top: 1px solid var(--u-line); }
.u-hours .now { font-weight: 750; border-color: var(--u-ink); }
</style>
<div class="u-hours"><h3></h3><dl></dl></div>
<script>
const week = [['Sunday', 10, 16], ['Monday', 8, 17.5], ['Tuesday', 9, 17.5], ['Wednesday', 9, 17.5], ['Thursday', 9, 17.5], ['Friday', 9, 17.5], ['Saturday', 9, 18]];
const here = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/London' })), day = here.getDay(), hour = here.getHours() + here.getMinutes() / 60;
const clock = h => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`, [, from, to] = week[day], next = week[(day + 1) % 7], wait = Math.round((from - hour) * 60);
document.querySelector('.u-hours h3').textContent = hour < from ? wait < 60 ? `Opens in ${wait} minutes` : `Opens today at ${clock(from)}` : hour < to ? `Open until ${clock(to)}` : `Closed. Opens ${next[0]} at ${clock(next[1])}`;
const groups = [];
for (const [i, row] of [1, 2, 3, 4, 5, 6, 0].map(i => [i, week[i]])) { const last = groups.at(-1); if (last && last.from === row[1] && last.to === row[2]) { last.end = row[0]; last.days.push(i); } else groups.push({ start: row[0], from: row[1], to: row[2], days: [i] }); }
document.querySelector('.u-hours dl').innerHTML = groups.map(group => { const now = group.days.includes(day) ? 'now' : ''; return `<dt class="${now}">${group.start}${group.end ? ` to ${group.end}` : ''}</dt><dd class="${now}">${clock(group.from)} to ${clock(group.to)}</dd>`; }).join('');
</script>
```

## Year overview
All twelve months at once, so you can see the gaps.
> Build the wall planner for a village hall, for whoever answers the phone about weddings.
- The whole year's in view. Nobody turns a page.
- Three colours, each with its name and how many there are.
- Press a month and the heading answers the usual question: how many Saturdays are free.
- Under it are the dates, to read out over the phone.
Avoid: twelve full-size calendars one under another, a colour for every club, dots nobody can see.
Done: there's one in May, and it's gone by the end of the call.
Also: annual calendar, year view, wall planner, twelve months
Stage: wide 560
```html
<style>
/*kit*/
.u-wall { --w: 60rem; } .u-wall h3 { font-size: 2rem; } .u-wall > p { margin-top: 6px; min-height: 1.4em; } .u-wall .key { display: flex; flex-wrap: wrap; gap: 4px 20px; margin: 14px 0; font-weight: 700; } .u-wall .key li { display: flex; align-items: center; gap: 8px; } .u-wall .key i { width: 18px; height: 18px; background: var(--k); border: 2px solid #17191c; } .u-wall .year { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; } .u-wall button { padding: 8px 9px 10px; font: 750 1rem/1.2 var(--u-font); text-align: left; color: inherit; background: none; border: 2px solid transparent; border-radius: 10px; cursor: pointer; } .u-wall button svg { margin-top: 6px; } .u-wall button:hover { border-color: var(--u-line); } .u-wall button[aria-pressed="true"] { color: #17191c; background: #fffaf0; border-color: #17191c; } .u-wall button:focus-visible { outline: 3px solid var(--u-accent); } @media (max-width: 40rem) { .u-wall .year { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; } .u-wall button { padding: 5px 6px 8px; } .u-wall h3 { min-height: 2.2em; font-size: 1.75rem; } .u-wall > p { min-height: 4.2em; } }
</style>
<section class="u-box u-wall"><h3 role="status"></h3><p></p><ul class="key"></ul><div class="year"></div></section>
<script>
const year = new Date().getFullYear() + 1, names = Array.from({ length: 12 }, (_, m) => new Date(year, m).toLocaleDateString('en-GB', { month: 'long' })), root = document.querySelector('.u-wall'), grid = root.querySelector('.year'), kinds = { Weddings: '#f2542d', Choir: '#8ecbf5', 'Jumble sales': '#f8b62b' }, weddings = [0, 1, 1, 2, 3, 3, 3, 4, 3, 2, 0, 1], total = { Weddings: 0, Choir: 0, 'Jumble sales': 0 }, th = n => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`, words = ['No', 'One', 'Two', 'Three', 'Four', 'Five'];
const months = names.map((name, m) => { const days = new Date(year, m + 1, 0).getDate(), on = {}, sats = []; for (let d = 1; d <= days; d++) { const w = new Date(year, m, d).getDay(); if (w === 6) sats.push(d); if (w === 2 && m !== 7) on[d] = 'Choir'; if (w === 0 && d < 8 && m % 3 === 2) on[d] = 'Jumble sales'; } sats.forEach((d, i) => { if ((i * 3 + m) % sats.length < weddings[m]) on[d] = 'Weddings'; }); for (const d in on) total[on[d]]++; return { name, days, on, free: sats.filter(d => !on[d]), lead: (new Date(year, m, 1).getDay() + 6) % 7 }; });
root.querySelector('.key').innerHTML = Object.entries(kinds).map(([name, k]) => `<li><i style="--k: ${k}"></i>${name}, ${total[name]}</li>`).join(''); grid.innerHTML = months.map(({ name, days, on, lead }) => `<button type="button" aria-label="${name}">${name.slice(0, 3)}<svg viewBox="0 0 104 89" aria-hidden="true">${Array.from({ length: days }, (_, i) => { const at = i + lead, k = kinds[on[i + 1]]; return `<rect x="${at % 7 * 15 + 1}" y="${Math.floor(at / 7) * 15 + 1}" width="12" height="12" fill="${k ?? (at % 7 > 4 ? '#fff' : 'none')}" stroke="${k || at % 7 > 4 ? '#17191c' : 'currentColor'}" stroke-width="1.5" ${k || at % 7 > 4 ? '' : 'opacity=".45"'}/>`; }).join('')}</svg></button>`).join('');
const show = m => { const { name, free } = months[m], list = free.map(d => `the ${th(d)}`), said = list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : list[0]; [...grid.children].forEach((b, i) => { b.ariaPressed = i === m; }); root.querySelector('h3').textContent = `${words[free.length]} free Saturday${free.length === 1 ? '' : 's'} in ${name}`; root.querySelector('p').textContent = free.length ? `${said[0].toUpperCase()}${said.slice(1)}. ${weddings[m] ? 'Weddings have got the rest.' : 'Nobody’s getting married.'}` : 'Weddings have got the lot. Try a Friday.'; }; grid.addEventListener('click', event => { const b = event.target.closest('button'); if (b) show([...grid.children].indexOf(b)); }); show(4);
</script>
```

## Multiple dates
Any days you like, next to each other or not.
> Build the "which days can you do?" page for people who help with the lambing.
- Press the days one at a time, or draw a finger along a few.
- Days in a row join up into one shape.
- The letter at the top takes the whole column, for people who can only do Tuesdays.
- It reads them back in words, the way you'd say them to somebody.
Avoid: holding down Ctrl, a pile of little labels with crosses on, one long range because that's all it does.
Done: Ola's doing every Tuesday and the weekend it snowed.
Also: multi-date picker, several dates, availability, date multi-select
Stage: 600
```html
<style>
/*kit*/
.u-days-on h3 { font-size: 1.875rem; } .u-days-on h3 + p { min-height: 4.2em; margin: 8px 0 10px; text-wrap: pretty; } .u-days-on h4 { font-size: 1.125rem; font-weight: 800; } .u-days-on .days { display: grid; grid-template-columns: repeat(7, 1fr); row-gap: 4px; margin-top: 6px; touch-action: pan-y; user-select: none; -webkit-user-select: none; } .u-days-on button { height: 44px; padding: 0; font: 650 1.0625rem/1 var(--u-font); color: inherit; background: none; border: 0; border-radius: 10px; cursor: pointer; } .u-days-on .head { height: 36px; font-weight: 800; border-bottom: 2px solid; border-radius: 0; } .u-days-on button[aria-pressed="true"] { color: #fff; background: #16794a; } .u-days-on .l { border-top-left-radius: 0; border-bottom-left-radius: 0; } .u-days-on .r { border-top-right-radius: 0; border-bottom-right-radius: 0; } .u-days-on button:focus-visible { position: relative; z-index: 1; outline: 3px solid var(--u-accent); outline-offset: 2px; }
</style>
<section class="u-box u-days-on"><h3 role="status"></h3><p></p><h4></h4><div class="days"></div></section>
<script>
const now = new Date(), first = new Date(now.getFullYear(), now.getMonth() + 1, 1), days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate(), lead = (first.getDay() + 6) % 7, week = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], root = document.querySelector('.u-days-on'), grid = root.querySelector('.days'), on = new Set([9 - lead, 18 - lead, 19 - lead, 20 - lead]), th = n => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`, name = d => `${week[(d - 1 + lead) % 7]} ${th(d)}`; let focus = 9 - lead, paint = null;
root.querySelector('h4').textContent = first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }); grid.innerHTML = week.map((w, i) => `<button type="button" class="head" value="${i}" aria-label="Every ${w}">${w[0]}</button>`).join('') + '<i></i>'.repeat(lead) + Array.from({ length: days }, (_, i) => `<button type="button" data-day="${i + 1}" aria-label="${name(i + 1)}">${i + 1}</button>`).join('');
const cells = [...grid.querySelectorAll('[data-day]')], show = () => { const list = [...on].sort((a, b) => a - b), runs = []; for (const d of list) if (runs.at(-1)?.at(-1) === d - 1) runs.at(-1).push(d); else runs.push([d]); cells.forEach((b, i) => { const d = i + 1, col = (i + lead) % 7; b.ariaPressed = on.has(d); b.tabIndex = d === focus ? 0 : -1; b.className = on.has(d) ? `${col && on.has(d - 1) ? 'l ' : ''}${col < 6 && on.has(d + 1) ? 'r' : ''}` : ''; }); root.querySelector('h3').textContent = list.length ? `You can do ${list.length} day${list.length > 1 ? 's' : ''}` : 'Which days can you do?'; const same = list.length > 2 && runs.length === list.length && list.every(d => (d - list[0]) % 7 === 0) && list.length === cells.filter((_, i) => (i + 1 - list[0]) % 7 === 0).length, said = runs.map(r => r.length > 1 ? `${name(r[0])} to ${name(r.at(-1))}` : name(r[0])); root.querySelector('p').textContent = same ? `Every ${week[(list[0] - 1 + lead) % 7]}.` : said.length > 4 ? `${said.slice(0, 3).join(', ')} and ${list.length - runs.slice(0, 3).flat().length} more.` : said.length ? `${said.length > 1 ? `${said.slice(0, -1).join(', ')}${runs.length < list.length ? ',' : ''} and ${said.at(-1)}` : said[0]}.` : 'Any will do. The sheep don’t mind.'; }, set = (d, yes) => { yes ? on.add(d) : on.delete(d); focus = d; show(); };
grid.addEventListener('pointerdown', event => { const d = +event.target.dataset.day; if (!d || event.button) return; paint = !on.has(d); set(d, paint); }); grid.addEventListener('pointermove', event => { if (paint === null) return; const d = +document.elementFromPoint(event.clientX, event.clientY)?.dataset?.day; if (d && on.has(d) !== paint) set(d, paint); }); for (const type of ['pointerup', 'pointercancel']) addEventListener(type, () => { paint = null; });
grid.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.className === 'head') { const all = cells.map((_, i) => i + 1).filter(d => (d - 1 + lead) % 7 === +b.value), yes = !all.every(d => on.has(d)); for (const d of all) yes ? on.add(d) : on.delete(d); show(); } else if (!event.detail) set(+b.dataset.day, !on.has(+b.dataset.day)); }); grid.addEventListener('keydown', event => { const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key]; if (by && event.target.dataset.day) { event.preventDefault(); focus = Math.min(days, Math.max(1, focus + by)); show(); cells[focus - 1].focus(); } }); show();
</script>
```

## Working days
Ten of them is a date, so say the date.
> Build the "when will I hear?" page for a council that says everything takes ten working days.
- The heading's the day you'll hear, not how many days it takes.
- Underneath is the count, week by week, so nobody has to do it on their fingers.
- Weekends and bank holidays are crossed out, and it names the ones it skipped.
- Change the day you sent it, or how long they take, and it counts again.
Avoid: "5 to 10 working days", counting today, forgetting Easter.
Done: Ruth's stopped ringing on day six.
Also: business days, lead time, due date, delivery estimate, bank holidays, SLA
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
/*field*/
.u-ten { --w: 30rem; } .u-ten h3 { min-height: 2.2em; font-size: 1.875rem; } .u-ten .ask { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 14px 0; } .u-ten .ask > div { display: grid; gap: 6px; font-weight: 650; } .u-ten .many { display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; text-align: center; } .u-ten .many .u-btn { --pad: 0; } .u-ten .many output { font-size: 1.375rem; font-weight: 850; } .u-ten li { display: grid; grid-template-columns: 74px repeat(7, 1fr); gap: 4px; align-items: center; margin-top: 4px; } .u-ten li span { font-weight: 650; } .u-ten li i { display: grid; place-items: center; height: 40px; font-style: normal; font-weight: 800; color: #17191c; background: #fffaf0; border: 1.5px solid #17191c; border-radius: 6px; } .u-ten li .n { background: #c8dc4b; } .u-ten li .end { background: #f8b62b; border-width: 3px; } .u-ten li .off { background: none; border-color: transparent; color: inherit; } .u-ten li .none { background: none; border-color: transparent; } .u-ten li .sent { background: #fff; } .u-ten li .sent svg { width: 22px; fill: none; stroke-width: 2; stroke-linejoin: round; } .u-ten li svg { width: 14px; stroke: currentColor; stroke-width: 3; stroke-linecap: round; } .u-ten > p { min-height: 2.8em; margin-top: 12px; } @media (max-width: 26rem) { .u-ten li { grid-template-columns: 58px repeat(7, 1fr); gap: 3px; } .u-ten li i { height: 30px; } .u-ten .ask { gap: 10px; } .u-ten > p { min-height: 5.6em; } }
</style>
<section class="u-box u-ten"><h3 role="status"></h3><div class="ask"><div><label for="u-ten">You sent it on</label><input class="u-input" id="u-ten" type="date" value="2026-12-21"></div><div><span>Working days</span><div class="many"><button type="button" class="u-btn" value="-1" aria-label="One day fewer">−</button><output>10</output><button type="button" class="u-btn" value="1" aria-label="One day more">+</button></div></div></div><ul></ul><p></p></section>
<script>
// ponytail: England's bank holidays, typed in. Fetch them from gov.uk before these run out.
const closed = { '2026-12-25': 'Christmas Day', '2026-12-28': 'the Boxing Day holiday', '2027-01-01': 'New Year’s Day', '2027-03-26': 'Good Friday', '2027-03-29': 'Easter Monday', '2027-05-03': 'the May holiday', '2027-05-31': 'the spring holiday', '2027-08-30': 'the August holiday', '2027-12-27': 'the Christmas holiday', '2027-12-28': 'the Boxing Day holiday' }, root = document.querySelector('.u-ten'), field = root.querySelector('input'), out = root.querySelector('output'), key = d => d.toLocaleDateString('sv'), plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), long = d => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }), words = ['no', 'one', 'two', 'three', 'four', 'five'];
const show = () => { if (!field.value) return; const [y, m, d] = field.value.split('-').map(Number), start = new Date(y, m - 1, d), many = +out.value, state = {}, skipped = []; let day = start, n = 0, weekends = 0; while (n < many) { day = plus(day, 1); const w = day.getDay(); if (w % 6 === 0) { if (w === 6) weekends++; } else if (closed[key(day)]) skipped.push(closed[key(day)]); else state[key(day)] = ++n; } if (weekends) skipped.unshift(`${words[weekends] ?? weekends} weekend${weekends > 1 ? 's' : ''}`); root.querySelector('h3').textContent = `You’ll hear by ${long(day)}`; let rows = ''; for (let mon = plus(start, -((start.getDay() + 6) % 7)); mon <= day; mon = plus(mon, 7)) rows += `<li><span>${mon.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>${Array.from({ length: 7 }, (_, i) => { const at = plus(mon, i), count = state[key(at)]; return count ? `<i class="${count === many ? 'end' : 'n'}">${count}</i>` : at > start && at < day ? '<i class="off"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg></i>' : +at === +start ? '<i class="sent"><svg viewBox="0 0 22 16" role="img" aria-label="You sent it"><path d="M1 1h20v14H1zM1 1l10 8 10-8"/></svg></i>' : '<i class="none"></i>'; }).join('')}</li>`; root.querySelector('ul').innerHTML = rows; root.querySelector(':scope > p').textContent = skipped.length ? `It skips ${skipped.length > 1 ? `${skipped.slice(0, -1).join(', ')} and ${skipped.at(-1)}` : skipped[0]}.` : 'There’s nothing in the way.'; root.querySelectorAll('.many button').forEach(b => { b.disabled = many + +b.value < 1 || many + +b.value > 20; }); };
field.addEventListener('input', show); root.querySelector('.many').addEventListener('click', event => { const b = event.target.closest('button'); if (b) { out.value = +out.value + +b.value; show(); } }); show();
</script>
```
