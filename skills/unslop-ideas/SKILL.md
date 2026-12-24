---
name: unslop-ideas
description: Works out what someone's idea for an app, site, game or tool comes down to, then picks the interface elements that suit it best from the unslop library, with a reason and a link for each. Use when someone describes an idea, a product or a screen and wants to know what to build it from, which components, charts or sections would suit it, or how to keep it from looking generic, and before writing any interface code for a new idea.
---

Someone has an idea. Work out what it is, then give them the few elements that suit it and say why.

## Where the library is

Its scripts are two folders up from this file. If this skill was copied out on its own, look in `../unslop`. Run them from the folder that has `scripts/` in it:

```sh
node scripts/find.mjs                      # every section
node scripts/find.mjs food                 # the elements in one section
node scripts/find.mjs --brief countdown    # what an element does, or a list of the ones that mention the word
```

No Node, or no library? Read https://unslop-ui.pages.dev/search.json instead. Each row holds a name, its address, its section, other names and a summary.

## 1. Check the idea

Say it back in one sentence: who uses it, where they are when they do, and what they came to get done. "People with a plot on an allotment, standing in the mud with one glove off, finding out whose turn it is to water."

If a gap in that sentence would change what you pick, ask now, before you look anything up. Nobody should wait through a search to be asked who it's for. Send your sentence, so they can put it right, with at most two questions under it:

- Who is it for, and how do they manage without it today?
- What will they open it for most often?

If you can't ask, or they'd rather you got on with it, decide for yourself and say what you assumed. If there's already a project, read enough of it to know which screens it has.

## 2. List the jobs

For each screen, write down what people want to know or do, in words they'd use: "Whose turn is it?", "I've done it", "Can somebody swap?" Put the one they'll come back for first.

Beside each, note what it's made of (names, amounts, dates, places, pictures), how many there will be, and how often it changes. That decides between a sentence, a list, a picture and a chart.

Add the moments people forget: nothing there yet, something went wrong, and taking it back.

## 3. Look through the library

Read the list of sections. Open the one that is plainly about the idea, then the ones about its jobs, which are often somewhere else: a rota is under Home as well as Work, and a queue is under Loaders. Four to eight sections is usual, and The basics nearly always counts. Then search for the words in your list of jobs, one or two at a time. An element that matches best is printed in full, with the names of others that match, so read those too.

## 4. Choose

Pick one element for each job, and five to nine for a first version. When two would do, take the more particular one. Someone who has filled a pill box every Sunday for years already knows how a pill organiser works, and a list of cards has to be learned.

Then try to talk yourself out of each one. Drop it if:

- it shows something this product hasn't got, such as a map when the place doesn't matter
- there's too little or too much to put in it, such as a chart of two numbers or a grid of four thousand photos
- it needs a mouse, both hands or a quiet room, and they won't have one
- it slows down something they'll do ten times a day
- another pick already does the job

Keep at most one showpiece, and only if it has something to do with the idea.

Read the brief of everything that's left with `--brief`, and check it does what you're about to say it does. The product in a brief is only an example. The behaviour is what you're choosing.

## 5. Tell them

Start with your sentence from step 1 and anything you assumed, so they can put you right. Then give a table for each screen:

| Job | Element | Why it suits | Instead of |
| --- | --- | --- | --- |
| Whose turn is it? | [Chores rota](https://unslop-ui.pages.dev/home#chores-rota) | The wheel moves on a place each week, so nobody gets stuck with August | A shared calendar full of the same event |

- Use the names and addresses the script printed. Never name an element it didn't print.
- "Why it suits" is about their people and their things, in one line.
- "Instead of" is the generic answer that would otherwise end up there.
- If nothing in the library does a job, say so, and describe what would.

Finish with three short lines:

- **Leave out:** two or three things that products like this usually have and this one doesn't need, and why.
- **Build first:** the one element that shows whether the idea works.
- An offer to build it. The `unslop` skill in the same library has the steps.
