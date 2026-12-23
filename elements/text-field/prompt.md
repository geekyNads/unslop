---
title: Text field
page: inputs
stage: half 280
summary: Waits until you leave the field, then says how to fix it.
also: input, text input, text box, validation message, field error, helper text
---
Build an email field for inviting a teammate, inside a one-field form.

<behavior>
- A visible label above the field and a hint below it. The placeholder is not used as the label.
- Check the value when the person leaves the field, never while they first type.
- Once an error is showing, re-check on every keystroke so it clears the moment it is fixed.
- The error replaces the hint in the same space, so the form does not jump.
- Each mistake gets its own message: empty, no @, nothing after the @.
- Submitting with an error moves focus to the field. Link the message with aria-describedby and set aria-invalid.
</behavior>

<avoid>
Floating labels, an icon inside the field, a red border as the only sign of an error, "Invalid input".
</avoid>

<done_when>
Typing "maya@" and tabbing out explains what is missing, and finishing the address removes the message without leaving the field.
</done_when>
