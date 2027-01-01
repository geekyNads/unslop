# Adding to unslop.

Elements live in `elements/*.md` and techniques in `techniques/*.md`. Each file is one page of the site, and a new file is a new page. Look for an existing entry first, because libraries and reels repeat each other.

## An entry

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

You write one brief and all five prompts come from it. Describe behaviour, and leave colours and fonts out so it works for any brand. The demo has to follow `rules.md`. Then run `npm run check` and `npm run build`.

These are optional:

- `Stage: half 340` gives the demo half the page and at least 340 pixels of height. Use `wide 340` for the full width, or `340` for a third.
- `Show: #menu` opens that popover or dialog in the gallery.
- `Needs: gradient` lets an entry use something the check would refuse, when that thing is the point.
- A second code block that starts with ` ```html before ` holds the generic version.

## The top of a file

```md
---
title: Buttons
order: 1
group: The basics
intro: Things you press to make something happen.
ink: vermilion
cover: slide-to-confirm 400
---
```

- `group` is the heading it goes under in the Sections menu and on the home page. Techniques don't need one.
- `ink` is one of the colours in `app/frame.js`. Pick a different one from the sections before and after.
- `cover` is the entry the home page shows for this section, then the width in pixels to lay it out at. The home page enlarges it to fill the space, so a smaller number makes a bigger demo.
- Techniques also need `credit`, which says where the ideas came from.
- `bleed: yes` removes the padding around the demos.
- `rules: full` gives a technique all of `rules.md` instead of the shorter set.

## Shared code

In a snippet, a line holding only `/*btn*/` is replaced by `elements/shared/btn.css`, and `/*drag-js*/` by `elements/shared/drag.js`. Code that only one page needs goes in a named block above its first entry. If that block is called `base`, it goes in front of every snippet on the page.

## Entries with a folder

Eight elements have their own folder, with `prompt.md`, `code.html` and the generic version in `slop.html`. To add a line for one agent, put it at the top of `prompt.md` under the agent's id, as `hero` does with `claude:`.

## How the prompts are built

Every agent gets the same brief and rules, arranged to suit its maker's prompting guide. Gemini's puts the rules first and the task last. Codex's asks for the change rather than a plan. The arrangements live in `scripts/agents.mjs`.

Each prompt has an `avoid` list because telling a model to "avoid a generic AI look" mostly [swaps one default style for another](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5#frontend-design-defaults). Naming the exact patterns works better. Models also tend to [keep visual work simple unless asked for more](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6), so each prompt spells out every state and ends with a `done_when` test the result has to pass.

## Library counts

`libraries.json` holds the list of libraries and how many of them have each element. The counts come from file and folder names, so they are close, not exact.

## Publishing

`npm run deploy` builds the site and puts it on Cloudflare Pages at [unslop-ui.pages.dev](https://unslop-ui.pages.dev). It needs access to that project.

The view counter lives in `app/views.jsx` and `functions/api/views.js`, and `npm test` checks that it adds up. To try it on your own machine, run `npm run build` and then `npx wrangler pages dev`. `npm run dev` doesn't run the function, so nothing shows there.
