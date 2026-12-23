---
title: Delete dialog
page: overlays
stage: half 420
show: #delete-dialog
summary: Names what will be lost and puts focus on the safe choice.
also: alert dialog, confirm dialog, confirmation, message box
---
Build a confirmation dialog for deleting a survey, plus the button that opens it.

<behavior>
- Use the native dialog element with showModal, so Escape, focus trapping and focus return are built in.
- The heading is a question that names the survey. The text below says exactly what is lost, with counts, and that it cannot be undone.
- Buttons read "Keep survey" and "Delete survey". Focus starts on "Keep survey".
- Clicking outside closes it without deleting.
- On a phone the buttons stack and fill the width, with “Keep survey” last, nearest the thumb.
</behavior>

<avoid>
"Are you sure?", "Yes / No", a warning triangle in a tinted circle, centred body text, a close cross that duplicates the safe button, typing a word to confirm.
</avoid>

<done_when>
Someone who reads only the two buttons can still choose correctly, and pressing Enter straight away deletes nothing.
</done_when>
