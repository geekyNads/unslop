# unslop

Over 400 interface elements that don't look AI-generated. Each one has a live demo, code with no dependencies, and a separate prompt for Claude Code, Codex, Copilot, Cursor and Gemini.

Try them at [unslop-ui.pages.dev](https://unslop-ui.pages.dev).

To decide what to include, we went through 1,473 UI libraries, listed what they offer and merged the repeats. The designs, code and artwork here are our own. The site's Libraries page lists every library with its licence.

```sh
npm install
npm run dev
```

Open the address it prints. Press `/` to search. Other names work too, so "snackbar" finds the toast.

`npm run build` writes the site to `out/` as plain files. `npm run deploy` builds it and puts it on Cloudflare Pages.

| Section | Some of what's in it |
| --- | --- |
| [Buttons](elements/buttons.md) | Hold to confirm, split button, copy button |
| [Text inputs](elements/inputs.md) | One-time code, tags, signature pad |
| [Choosing](elements/choices.md) | Switch, combobox, permission matrix |
| [Pickers](elements/pickers.md) | Knob, colour picker, seat picker |
| [Dates and time](elements/dates.md) | Date range picker, Gantt chart, opening hours |
| [Navigation](elements/navigation.md) | Tabs, stepper, tree view |
| [Menus](elements/menus.md) | Command palette, mega menu, radial menu |
| [Overlays](elements/overlays.md) | Dialog, drawer, tour |
| [Feedback](elements/feedback.md) | Toast, skeleton, error page |
| [Tables and lists](elements/tables.md) | Data table, spreadsheet, kanban board |
| [Display](elements/display.md) | Accordion, QR code, diff viewer |
| [Charts](elements/charts.md) | Line chart, Sankey diagram, region map |
| [Layout](elements/layout.md) | Bento grid, split pane, carousel |
| [Page sections](elements/sections.md) | Hero, pricing, sign in form |
| [Shop](elements/shop.md) | Cart, checkout form, order tracking |
| [Media](elements/media.md) | Audio player, PDF viewer, step sequencer |
| [Chat](elements/chat.md) | Streaming reply, tool call, voice mode |
| [Tools](elements/tools.md) | Rich text editor, node editor, file manager |
| [Play](elements/play.md) | Joystick, scoreboard, globe |

Techniques are smaller ideas, collected from Instagram reels.

| Collection | What it's for |
| --- | --- |
| [Micro-interactions](techniques/micro-interactions.md) | Small responses to a pointer, a key press or a tap |
| [Website effects](techniques/effects.md) | Showpieces, one to a page |
| [Backgrounds](techniques/backgrounds.md) | Textures and scenes drawn in code |
| [UX and animation](techniques/principles.md) | Twenty principles, each in one working control |
| [Slop fixes](techniques/fixes.md) | Signs that a page was generated, and what to do instead |
| [Hero sections](techniques/heroes.md) | Making the top of a page look commissioned |

Eight of the elements, the slop fixes and the hero sections also have a generic version to compare. Those are written by hand to show common patterns. They aren't recorded output from any model.

## Use it

**Paste a prompt.** Press "Prompt" under an element and pick your agent. You get the element's brief plus the shared rules. Swap in your own product and words.

**Paste the code.** Paste the tokens from the site's Colour tokens page into your page once. Then press "Code" under any element. Change the token values to match your brand.

**Use it in Claude Code.** The repo is also a skill:

```sh
git clone https://github.com/geekyNads/unslop .claude/skills/unslop
```

Then ask for what you want, for example "add a date range picker to the bookings page".

**Look something up without the site.** This prints the brief, the rules and the finished code:

```sh
node scripts/find.mjs date range picker
```

**Check your own files** for the obvious tells, such as gradients, pill shapes, emoji and stock copy:

```sh
node scripts/check.mjs src/App.css src/Hero.tsx
```

## Why the prompts look like this

Telling a model to "avoid a generic AI look" mostly [swaps one default style for another](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5#frontend-design-defaults). Naming the exact patterns works better, so every prompt has an `avoid` list.

Opus 5.6 also [keeps visual work simple unless asked for more](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6). So each prompt spells out every state, and ends with a `done_when` test the result has to pass. Claude's version of the hero prompt adds "Make visuals look better", the line Anthropic suggests. It uses more tokens, so the smaller elements leave it out.

Start at `medium` effort, the default for Opus 5.6.

Each agent gets the same brief and rules, arranged to suit its maker's prompting guide. Gemini's puts the rules first and the task last. Codex's asks for the change rather than a plan. The arrangements live in `scripts/agents.mjs`.

## Add an entry

Elements live in `elements/*.md` and techniques in `techniques/*.md`. Each file is one page of the site, and a new file is a new page. Look for an existing entry first, because libraries and reels repeat each other. An entry looks like this:

````md
## Name
One line on what it does.
> The task, as you'd ask for it.
- One behaviour per line.
Avoid: the patterns to stay away from.
Done: how to tell it worked.
Also: other names, people, search for
```html
<button>The demo, which is also the snippet</button>
```
````

You write one brief and all five prompts come from it. Describe behaviour, and leave colours and fonts out so it works for any brand. Then run `npm run check` and `npm run build`.

These are optional:

- `Stage: half 340` gives the demo half the page and at least 340 pixels of height. Use `wide 340` for the full width, or `340` for a third.
- `Show: #menu` opens that popover or dialog in the gallery.
- `Needs: gradient` lets an entry use something the check would refuse, when that thing is the point.
- A second code block that starts with ` ```html before ` holds the generic version.

**Shared code.** In a snippet, a line holding only `/*btn*/` is replaced by `elements/shared/btn.css`, and `/*drag-js*/` by `elements/shared/drag.js`. Code that only one page needs goes in a named block above its first entry. If that block is called `base`, it goes in front of every snippet on the page.

**The top of the file.** Every page needs `title`, `order`, `intro`, `ink` (a colour from `app/frame.js`), `cover` (the entry on its home page tile) and `tile` (the size of that tile in columns and rows). Techniques also need `credit`. `bleed: yes` removes the padding around the demos, and `rules: full` gives a technique all of `rules.md`.

**Entries with a folder.** Eight elements have their own folder, with `prompt.md`, `code.html` and the generic version in `slop.html`. To add a line for one agent, put it at the top of `prompt.md` under the agent's id, as `hero` does with `claude:`.

**Library counts.** `libraries.json` holds the list of libraries and how many of them have each element. The counts come from file and folder names, so they are close, not exact.

## License

MIT. The site uses [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk) under the SIL Open Font License (`public/OFL.txt`).
