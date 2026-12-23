---
title: Data table
page: tables
stage: wide 420
summary: Sorts by any column and only draws attention to what's late.
also: table, data grid, sortable table, table view
---
Build a sortable table of open orders for the person who chases late deliveries.

<behavior>
- Columns: customer, order number, due date, amount, status.
- Text aligns left. Amounts align right with the same number of decimals, so digits line up.
- Column headings are buttons inside the th. Set aria-sort. The first click sorts ascending, the second descending.
- Sort by the real value (a date, a number), not by the text shown.
- Start sorted by due date, soonest first.
- Only a late order gets emphasis, and the text says how late: "4 days late". Everything else is plain text.
- On a narrow screen the table scrolls sideways inside its own box and the customer column stays put.
</behavior>

<avoid>
A coloured pill for every status, stripes and row borders together, avatars, checkboxes and row menus nobody asked for, a card with a shadow around the table.
</avoid>

<done_when>
Someone glancing for two seconds can point to the late orders, and sorting by amount treats 9,800 as smaller than 12,400.
</done_when>
