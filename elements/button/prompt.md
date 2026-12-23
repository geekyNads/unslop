---
title: Button
page: buttons
stage: 280
summary: Shows saving, saved and failed without changing width.
also: btn, push button
---
Build the button that saves a settings form, with a quieter button beside it to discard changes.

<behavior>
- Four states: ready, saving, saved, failed. The label carries the state: "Save changes", "Saving…", "Saved", "Try again".
- The button is as wide as its longest label from the start, so nothing beside it moves.
- While saving, further clicks do nothing, but the button keeps keyboard focus. Use aria-disabled, not disabled.
- Announce the result to screen readers.
- "Saved" returns to "Save changes" after two seconds.
</behavior>

<avoid>
A spinner replacing the label, a success tick that bounces, scaling on hover, two buttons of equal weight.
</avoid>

<done_when>
Clicking twice quickly saves once, and the discard button has not moved by a pixel in any state.
</done_when>
