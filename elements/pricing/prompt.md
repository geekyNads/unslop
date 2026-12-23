---
title: Pricing
page: sections
stage: wide 520
summary: Asks how many people you have and shows what you'd pay.
also: pricing table, plans, price cards
---
Build the pricing section for Rota, a shift-planning tool for cafés, clinics and shops.

<behavior>
- Three plans: Free (£0, up to 5 people), Team (£4 a person a month), Sites (£6 a person a month, for more than one place).
- The heading is a sentence with a number field in it: "We plan shifts for 12 people". Changing the number updates every plan's monthly total.
- Plans are rows of one list, so totals sit in a single column and are easy to compare.
- Each row says who the plan is for and the one thing it adds over the row above.
- When the team is too big for Free, that row says so and its button is gone.
- Announce updated totals to screen readers once typing pauses.
- On a phone each row stacks, with the total still beside the plan name.
</behavior>

<avoid>
Three cards side by side, a raised middle card, "Most popular", tick lists that repeat across plans, a monthly/yearly switch, "Contact us" in place of a price.
</avoid>

<done_when>
A café owner with 12 staff can say what they would pay without doing any arithmetic.
</done_when>
