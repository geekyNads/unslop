// Gives every [data-tip] in the plot a note. Point at one, or press the arrow keys to go from one to the next.
const tips = (figure, plot, rest) => {
  const tip = figure.appendChild(Object.assign(document.createElement('div'), { className: 'u-tip', role: 'status' })), marks = () => [...plot.querySelectorAll('[data-tip]')];
  let now;
  const show = (mark = marks()[rest]) => {
    now?.classList.remove('on'); now = mark; tip.textContent = mark?.dataset.tip ?? '';
    if (!mark) return;
    mark.classList.add('on');
    const box = mark.getBoundingClientRect(), frame = figure.getBoundingClientRect(), half = tip.offsetWidth / 2;
    tip.style.left = `${Math.max(half, Math.min(frame.width - half, box.x + box.width / 2 - frame.x))}px`; tip.style.top = `${box.y - frame.y}px`;
  };
  Object.assign(plot, { tabIndex: 0, role: 'img', ariaLabel: `${figure.querySelector('figcaption').innerText}. Arrow keys read each value.` });
  plot.addEventListener('pointermove', event => show(event.target.closest('[data-tip]') ?? undefined));
  for (const type of ['pointerleave', 'blur']) plot.addEventListener(type, () => show());
  plot.addEventListener('keydown', event => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key], all = marks(), at = all.indexOf(now);
    if (step) { event.preventDefault(); show(all.at(at < 0 && step < 0 ? -1 : (at + step) % all.length)); }
  });
  return show;
};
