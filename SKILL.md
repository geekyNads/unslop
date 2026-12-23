---
name: unslop
description: Builds interface elements that don't look AI-generated, from a library of over 400 elements and techniques. Use when creating or restyling any part of a user interface (buttons, inputs, pickers, dates, navigation, menus, dialogs, toasts, tables, charts, layouts, page sections, shop, media, chat or editors), when adding a hover effect, background, scroll effect or animation, or when the user says a UI looks generic or like AI slop.
---

Run these from the folder this file is in.

1. Find the element by name: `node scripts/find.mjs date range picker`. It prints the brief, the rules and finished code. Common names work too, such as `snackbar` for a toast. If several match, it lists them, so run it again with the one you want.
2. Treat the brief as the task. The user's own request wins where they differ, including product, copy and framework.
3. Read the code for how the behaviour is done. Reuse its behaviour and accessibility, not its colours or sample text.
4. Use the project's own tokens and components. Only bring in `tokens.css` if the project has none.
5. Check the result against the brief's `done_when`. Then run `node scripts/check.mjs <files>` with absolute paths to the files you changed.

To restyle something that already looks generic, start with `node scripts/find.mjs slop fixes`, which lists the common signs. Look up the ones you can see.

If nothing matches, read `rules.md`, write a brief in the same shape (behaviour, avoid, done when), and build from that.
