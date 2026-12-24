---
name: unslop
description: Builds interface elements that don't look AI-generated, from a library of nearly 1,100 elements and techniques, and suggests which of them suit an idea. Use when creating or restyling any part of a user interface (buttons, inputs, pickers, dates, navigation, menus, dialogs, toasts, tables, charts, maps, layouts, page sections, shop, money, travel, food, health, home, sport, games, chat, media, settings, forms or editors), when adding a hover effect, background, scroll effect or animation, when someone has an idea for an app, site or game and wants to know what to build it from, or when they say a UI looks generic or like AI slop.
---

Run these from the folder this file is in.

If you were given an idea rather than an element, such as "an app for our allotment", follow `skills/unslop-ideas/SKILL.md` first. It works out which elements suit the idea. Then come back here to build them.

1. Find the element by name: `node scripts/find.mjs date range picker`. It prints the brief, the rules and finished code. Common names work too, such as `snackbar` for a toast. If several match, it lists them, so run it again with the one you want. With no name it lists every section, and with a section's name, such as `money`, it lists what's in it.
2. Treat the brief as the task. The user's own request wins where they differ, including product, copy and framework.
3. Read the code for how the behaviour is done. Reuse its behaviour and accessibility, not its colours or sample text.
4. Use the project's own tokens and components. Only bring in `tokens.css` if the project has none.
5. Check the result against the brief's `done_when`. Then run `node scripts/check.mjs <files>` with absolute paths to the files you changed.

To restyle something that already looks generic, start with `node scripts/find.mjs slop fixes`, which lists the common signs. Look up the ones you can see.

If nothing matches, read `rules.md`, write a brief in the same shape (behaviour, avoid, done when), and build from that.
