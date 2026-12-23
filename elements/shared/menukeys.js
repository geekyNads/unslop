// Arrow keys, Home, End and first letters move through an open menu.
const menuKeys = menu => {
  const items = () => [...menu.querySelectorAll('[role^="menuitem"]')].filter(item => item.checkVisibility());
  menu.addEventListener('toggle', event => { if (event.newState === 'open' && document.hasFocus()) items()[0]?.focus(); });
  menu.addEventListener('keydown', event => {
    const all = items(), at = all.indexOf(document.activeElement);
    const letter = event.key.length === 1 && [...all.slice(at + 1), ...all].find(item => item.textContent.trim().toLowerCase().startsWith(event.key.toLowerCase()));
    const next = { ArrowDown: all[(at + 1) % all.length], ArrowUp: all.at(at - 1), Home: all[0], End: all.at(-1) }[event.key] ?? letter;
    if (next && event.key !== ' ') { event.preventDefault(); next.focus(); }
  });
};
