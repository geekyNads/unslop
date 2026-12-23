---
title: Undo toast
page: feedback
stage: half 320
summary: Gives you time to undo, and waits while you're reaching for it.
also: toast, snackbar, snack bar, flash message
---
Build a short list of messages that can be archived, and the toast that offers to undo.

<behavior>
- Archiving happens at once. The toast names what was archived and offers "Undo".
- It stays for 6 seconds. The countdown stops while the pointer or keyboard focus is on it and starts again after.
- Undo puts the message back in its original position and moves focus to it.
- After archiving, focus moves to the next message, not to the top of the page.
- One toast at a time. A second archive replaces the first.
- Announce it politely to screen readers.
</behavior>

<avoid>
A confirmation dialog before archiving, a coloured stripe or icon for "success", an animated progress bar, "Success!", stacking toasts.
</avoid>

<done_when>
Someone using only a keyboard can archive the second message, undo it, and find it back in second place.
</done_when>
