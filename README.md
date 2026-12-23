# unslop

Interface elements that don't look AI-generated. Each one has a live demo, code with no dependencies, and a prompt for Claude Code, Codex, Copilot, Cursor and Gemini.

**[Try them at unslop-ui.pages.dev](https://unslop-ui.pages.dev)**

[![The home page, split down the middle. On the left, a large plain headline above an event card and a seat picker. On the right, a generic version of the same page with a purple gradient, glass cards and a rocket emoji.](docs/opening.webp)](https://unslop-ui.pages.dev)

## What's in it

More than 340 elements, from a plain button to a Gantt chart, a radial menu and a step sequencer. There are also over 100 techniques: smaller ideas for motion, texture and layout, collected from Instagram reels.

[![Twelve elements on bright backgrounds: colour picker, audio player, event calendar, product gallery, heat map, voice mode, joystick, bento grid, error page, radial menu, keyframe timeline and weather card.](docs/elements.webp)](https://unslop-ui.pages.dev)

To decide what belongs here, we went through 1,473 UI libraries, listed what they offer and merged the repeats. Then we designed and wrote our own version of each. The [Libraries page](https://unslop-ui.pages.dev/libraries) links to every one, with its licence.

<details>
<summary>Every section, with examples</summary>

| Elements | Such as |
| --- | --- |
| [Buttons](https://unslop-ui.pages.dev/buttons) | Hold to confirm, split button, copy button |
| [Text inputs](https://unslop-ui.pages.dev/inputs) | One-time code, tags, signature pad |
| [Choosing](https://unslop-ui.pages.dev/choices) | Switch, combobox, permission matrix |
| [Pickers](https://unslop-ui.pages.dev/pickers) | Knob, colour picker, seat picker |
| [Dates and time](https://unslop-ui.pages.dev/dates) | Date range picker, Gantt chart, opening hours |
| [Navigation](https://unslop-ui.pages.dev/navigation) | Tabs, stepper, tree view |
| [Menus](https://unslop-ui.pages.dev/menus) | Command palette, mega menu, radial menu |
| [Overlays](https://unslop-ui.pages.dev/overlays) | Dialog, drawer, tour |
| [Feedback](https://unslop-ui.pages.dev/feedback) | Toast, skeleton, error page |
| [Tables and lists](https://unslop-ui.pages.dev/tables) | Data table, spreadsheet, kanban board |
| [Display](https://unslop-ui.pages.dev/display) | Accordion, QR code, diff viewer |
| [Charts](https://unslop-ui.pages.dev/charts) | Line chart, Sankey diagram, region map |
| [Layout](https://unslop-ui.pages.dev/layout) | Bento grid, split pane, carousel |
| [Page sections](https://unslop-ui.pages.dev/sections) | Hero, pricing, sign in form |
| [Shop](https://unslop-ui.pages.dev/shop) | Cart, checkout form, order tracking |
| [Media](https://unslop-ui.pages.dev/media) | Audio player, PDF viewer, step sequencer |
| [Chat](https://unslop-ui.pages.dev/chat) | Streaming reply, tool call, voice mode |
| [Tools](https://unslop-ui.pages.dev/tools) | Rich text editor, node editor, file manager |
| [Play](https://unslop-ui.pages.dev/play) | Joystick, scoreboard, globe |

| Techniques | What they're for |
| --- | --- |
| [Micro-interactions](https://unslop-ui.pages.dev/micro-interactions) | Small responses to a pointer, a key press or a tap |
| [Website effects](https://unslop-ui.pages.dev/effects) | Showpieces, one to a page |
| [Backgrounds](https://unslop-ui.pages.dev/backgrounds) | Textures and scenes drawn in code |
| [UX and animation](https://unslop-ui.pages.dev/principles) | Twenty principles, each in one working control |
| [Slop fixes](https://unslop-ui.pages.dev/fixes) | Signs that a page was generated, and what to do instead |
| [Hero sections](https://unslop-ui.pages.dev/heroes) | Making the top of a page look commissioned |

</details>

## Use it

**Paste a prompt.** Press "Prompt" under an element, pick your agent and copy. The prompt says what to build, how it behaves, what to avoid and when it's done. Swap in your own product and words.

[![A delete dialog that names the survey it will delete, beside the panel with its prompt. Tabs along the top switch between Claude Code, Codex, Copilot, Cursor, Gemini and the code.](docs/prompt.webp)](https://unslop-ui.pages.dev/overlays#delete-dialog)

**Paste the code.** Press "Code" for the finished HTML, CSS and JavaScript. Add the [colour tokens](https://unslop-ui.pages.dev/tokens) to your page once, then change their values to match your brand.

**Let your agent look things up.** This repository is also an agent skill. In your project's folder, clone it to where your agent looks for skills:

```sh
# Claude Code
git clone https://github.com/geekyNads/unslop .claude/skills/unslop

# Codex, Copilot, Cursor and Gemini CLI
git clone https://github.com/geekyNads/unslop .agents/skills/unslop
```

Then ask for what you want, such as "add a date range picker to the bookings page".

**Use it from the terminal.** Two scripts work on their own, with nothing to install:

```sh
# Print an element's brief, the rules and its code
node scripts/find.mjs date range picker

# Look for gradients, pill shapes, emoji and stock phrases in your own files
node scripts/check.mjs path/to/App.css path/to/Hero.tsx
```

## What it avoids

Generated pages tend to share a look: purple gradients, pill-shaped buttons, glass cards, emoji for icons, and "Are you sure?" with "Yes" and "No". Every prompt names the habits to stay away from, and [Slop fixes](https://unslop-ui.pages.dev/fixes) shows them next to a better answer.

[![Two elements in a generic version and ours. The generic delete dialog asks "Are you sure?" with a warning emoji, "No" and "Yes". Ours names the survey, says what goes with it, and offers "Keep survey" and "Delete survey". The generic orders table has gradient avatars, coloured pills and John Doe. Ours has plain rows with an order number and a due date for each customer.](docs/compare.webp)](https://unslop-ui.pages.dev/fixes)

The generic versions are written by hand to show common habits. They aren't output from any model.

## Run the site

```sh
npm install
npm run dev
```

Open the address it prints and press `/` to search. Other names work too, so "snackbar" finds the toast. `npm run build` writes the site to `out/` as plain files that any static host can serve.

## Add an element

Each page of the site is one Markdown file, and one short brief becomes all five prompts. [CONTRIBUTING.md](CONTRIBUTING.md) explains the format.

## Licence

[MIT](LICENSE). The typeface is [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), under the [SIL Open Font License](public/OFL.txt).
