// A month you can move through with the arrow keys. look(day) returns class names, and pick(day) gets the chosen date.
const sameDay = (a, b) => a?.toDateString() === b?.toDateString();
const addDays = (day, count) => new Date(day.getFullYear(), day.getMonth(), day.getDate() + count);
const month = (root, { at = new Date(), look = () => '', pick }) => {
  let day = addDays(at, 0);
  const title = { month: 'long', year: 'numeric' }, full = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  const draw = focus => {
    const y = day.getFullYear(), m = day.getMonth(), lead = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    root.className = 'u-month';
    root.innerHTML = `<header><h3 aria-live="polite">${day.toLocaleDateString('en-GB', title)}</h3><button type="button" data-by="-1" aria-label="Month before"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" data-by="1" aria-label="Month after"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button></header>
      <div class="u-days">${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(name => `<abbr aria-hidden="true">${name}</abbr>`).join('')}${'<i></i>'.repeat(lead)}${Array.from({ length: days }, (_, i) => {
        const date = new Date(y, m, i + 1), names = `${sameDay(date, new Date()) ? 'today ' : ''}${look(date)}`;
        return `<button type="button" data-day="${i + 1}" class="${names}" tabindex="${sameDay(date, day) ? 0 : -1}" aria-label="${date.toLocaleDateString('en-GB', full)}" aria-pressed="${/\bon\b/.test(names)}" ${/\boff\b/.test(names) ? 'aria-disabled="true"' : ''}>${i + 1}</button>`;
      }).join('')}</div>`;
    if (focus) root.querySelector('[tabindex="0"]').focus();
  };
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.ariaDisabled) return;
    if (button.dataset.by) { day = new Date(day.getFullYear(), day.getMonth() + +button.dataset.by, 1); draw(); root.querySelector(`[data-by="${button.dataset.by}"]`).focus(); }
    else { day = new Date(day.getFullYear(), day.getMonth(), +button.dataset.day); pick?.(day); draw(document.hasFocus()); }
  });
  root.addEventListener('keydown', event => {
    if (!event.target.dataset.day) return;
    const last = new Date(day.getFullYear(), day.getMonth() + 2, 0).getDate(), week = (day.getDay() + 6) % 7;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -week, End: 6 - week }[event.key];
    if (step !== undefined) day = addDays(day, step);
    else if (event.key === 'PageDown') day = new Date(day.getFullYear(), day.getMonth() + 1, Math.min(day.getDate(), last));
    else if (event.key === 'PageUp') day = new Date(day.getFullYear(), day.getMonth() - 1, Math.min(day.getDate(), new Date(day.getFullYear(), day.getMonth(), 0).getDate()));
    else return;
    event.preventDefault(); draw(true);
  });
  draw();
  return { draw, show: next => { day = next; draw(); } };
};
