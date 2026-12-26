# Product surfaces

Dashboards, lists, tables, forms, settings, editors, admin. The user is mid-task and comes back often. Good product UI is mostly subtraction: decide what the person does here, then remove what does not help them do it.

## 1. Start from the task

Write one line before designing: `On this screen, [user] decides or does [X], using [facts Y].`

- Everything in Y is visible without a click. Everything else is behind a detail view, or gone.
- Make the main object something the user can act on directly: drag the block, move the date, and let the answer change as they do.
- Start inside the work. No welcome banner, no greeting, no explanation of the page above the page.
- One dominant element per view and one filled primary button.
- The main content is above the fold on a 14-inch laptop (about 1440x800 usable).

## 2. Say less

- Delete text the user does not need in order to act. A page titled "Invoices" needs no "Manage and track your invoices".
- Show each fact once per page. If the tab says "Overdue 4", the header does not repeat it.
- One label per field. Add helper text only when it prevents a mistake (a format, a limit, a consequence); errors replace it in place.
- Put optional explanation in a disclosure or help link. Tooltips may add a name or shortcut, never information required to finish, because touch users cannot open them.
- Use the customer's words, one term per concept everywhere. No table names, enum values or internal ids unless the user works with them.
- Buttons name the result: "Send reminder", "Create invoice". Not "Submit", "OK", "Confirm".

## 3. Show less

- A number earns its place when someone acts on it. Drop totals, trends and timestamps nobody uses. A row of KPI tiles is a decision to defend, not a starting point.
- Badges mark the exception. If 12 of 14 rows say "Paid", show those as plain text and badge only "Overdue".
- Color means state or action. No colored left borders on cards, no pulsing dots, no decorative icons.
- Fewest borders that still group. Try spacing first, then one divider, then a container. Never a bordered box inside a bordered box.
- Monospace is for code, commands and ids. For aligned numbers use `tabular-nums` in the body font.
- Hide a section that cannot apply. Show an empty state when the user can fill it: say what they get, and give the one action.
- Locked or paid features stay visible. Upsell may use color and repeat its action.

## 4. Put things where they act

- A control sits next to what it changes: filters on top of the list they filter, row actions in the row.
- Bulk actions appear when something is selected, in reserved space.
- Rows that open something are clickable across their width, with a cue visible before hover (link-styled name or chevron). Keep a real link or button inside for keyboard and screen readers.
- Sibling controls share one height; edges align exactly; one alignment per section. Padding belongs to the parent.
- Use the width before truncating. When you must truncate, the full value is reachable. Running text still stays within 75 characters.

## 5. Behavior

- Tabs, filters, sort, search and page live in the URL, so a view survives refresh and can be shared.
- Lists show a summary first and cap with "Show more" or pagination.
- One skeleton shaped like the final layout. Never skeleton -> spinner -> skeleton, and never flash the empty state while loading.
- Nothing moves on hover, selection or load. Reserve space, and do not change font weight to show selection.
- No modal on top of a modal. Use a step inside it, a side panel, or a page.
- Reversible actions happen at once and offer undo. Confirm only what cannot be undone, and name the object and the consequence.
- Messages to other people cannot be undone: show recipients and text before sending, especially in bulk.
- After an action, the changed object shows the change. A toast alone is not enough: "Reminder sent today" belongs in the row.
- Forms: label above, error below the field, focus moves to the first error, and typed input is never lost.

## 6. Tables and charts

- Text left, numbers right, headers aligned with their column. The column the user scans by comes first.
- Default sort answers the task (most overdue first), not `created_at`.
- On phones, choose the 2-3 facts that matter and restack the row. Horizontal scroll is for true data grids.
- Lines are straight between points unless the data is continuous; smoothing invents values. Mark isolated points. Label series directly when there are 4 or fewer.
- Totals agree with the current filter.

## 7. Then delete more

Before showing the screen, remove three things and look again: a line of text, a border, a color or a number. Restore one only if you can name what the user lost. Apply the same change to sibling pages, and delete code the removal left unused.

---
Sources: selected and adapted from deslop-ui (gwevans/skills, MIT), extended for ui-taste.
