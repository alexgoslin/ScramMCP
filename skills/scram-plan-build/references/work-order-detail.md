# Turning a step into an exact work order

Scram's AI builds the app from the step file's text alone, and builds better the more exact it is.
A first-pass step usually carries only a short description of each screen. So, for every step after
Setup (Setup already carries the whole reference), expand it, one step at a time, with the research
for the screens it touches open beside you: the screen specs (their per-screen detail, workflow
library, the "why" notes and component states first), the user's decisions, the blueprint (category
apps) and the design concept.

The precise parts are written in TypeScript ([references/typescript-spec.md](typescript-spec.md)): the data a step
uses as interfaces and enums, each page as a `Page*` function, each workflow as an action function
with numbered steps. The detail below goes into those, as fields, `// UI:` comments, rule comments
and `// Why:` lines; the explaining sections stay in plain words.

## What to write, in this order (plain headings)

### ## Relevant details
Keep the tables (with the columns it reads or writes), routes and shared components this step uses,
as a ```` ```ts ```` block of interfaces, enums and consts, written against what's **as built** so far.

### ## Objective
Keep it (what the feature is FOR) and its "Done means:" outcomes, and end with one **Done when:**
line: a single end-to-end check a person can do in the running app without reading the file.

### ## Screens and controls
For **every** screen, panel, dialog and menu this step builds or changes:
- **Layout:** where everything sits (header, left, right, top, bottom; order; alignment), matching the
  original site's screen (with the new app's name). The **look** comes from the design concept when
  there is one (its theme tokens, shape language, texture, signature element, motion and voice), not
  from the original site's styling; otherwise from the spec and the theme.
- **Every interactive element, one bullet each, in reading order**, in this shape:
  **<type> "<exact label or icon>"**, then:
  - where it is;
  - what it looks like (variant, icon, and its states: default / hover / disabled / loading /
    selected);
  - what happens when it's used: the exact change on screen; which workflow runs, by name; what it
    reads and writes, as `table.column`; side effects (an activity entry, a notification, an email);
    where it goes;
  - **why** it is this way: the user goal it serves, and the reason for its particular behaviour or
    look ("matches the original because users expect…", "confirms first because it can't be
    undone", "disabled while saving so a double click can't create two records", "refreshes
    itself every 5 seconds with a timer on the screen, because Scram has no live push");
  - its validation, error and empty states, with the exact text shown.
- **Forms:** every field: label, type, placeholder, default, required or not, the validation rule,
  the exact error message.
- **Lists, tables and boards:** the columns or card contents, sort order, empty-state text, loading
  state, page size or limits.

### ## Workflows
Every workflow this step creates or changes, as an action function (`/** Action: … */`, numbered
steps in its body, saying when it's the ONLY way a record is created or changed), followed by
`// SELF-TESTS` with inputs and expected outputs for every pure function:
- its name · its trigger · its inputs;
- its actions, in order. Each Execute SQL described: what it selects, inserts or updates, with
  BEGIN/COMMIT where writes must succeed together;
- its output or result;
- what happens when it fails, and the message shown;
- why it's designed this way.

### ## Why it's built this way
3 to 8 bullets on the step's key decisions (data model, flows, layout, rules, what's left out) and
the reasoning behind each: the users' goal, what the research found about the original and why it
works that way, the user's decisions, Scram's limits, data safety and security. Write it so Scram's
AI understands the intent well enough to make the right call on anything the file doesn't cover.

### ## Scope / ## Out of scope
Keep them.

### ## Testing checklist
Keep it (`- [ ] …` lines). You may make items more specific; don't add many (at most 6).

## Rules

- **Reasons must be real and specific**, taken from the research (purpose, behaviour and theorised
  backend notes), the user's decisions, the context and Scram's limits. Never generic: "for a better
  user experience" is not a reason.
- **The research is the source of truth** for labels, positions, behaviour and copy (with the new
  app's name, never the original's brand). Where it doesn't say, decide sensibly and consistently
  with the context, and state it exactly. Never write "etc.", "and so on" or "as appropriate".
- **Stay inside the step's scope.** Don't re-specify what earlier steps built, except where this
  step changes it.
- **Screen sizes:** keep the sizes the specs and templates give (1440 / 768 / 375 px) and the checks
  at each size the step's checklist asks for.
- **Keep the interaction model** the plan or blueprint decides. For rich interactions (drag and
  drop, inline editing, live preview, keyboard shortcuts, undo) spell out every state: what can be
  grabbed and where the handle is, what follows the pointer, the drop indicator, what happens on
  drop, on Escape and on a drop outside, the keyboard alternative, and how it's built in Scram (a
  custom component using the HTML Element or Run Code JavaScript where standard components can't do
  it). Never downgrade one to a simpler interaction; a fallback is only for when Scram's AI reports
  it can't.
- **No context block, no project overview, no testing rules and no filler** in these sections: the
  step's Context and Quick check section carry those.

## A worked control, in the TypeScript form

```ts
/** Page: /orders. Login with the Customer role. */
function PageOrders() {
  return {
    row: {
      cancel: {
        button: "Cancel order", variant: "outline, danger colour", where: "right end of each order row",
        shownWhen: "status is Pending", whileRunning: "disabled, with a spinner",
        does: "opens CancelDialog",
        // Why: cancelling can't be reversed, so it's confirmed first and styled as destructive;
        // the button disappears once cancelled so it can't run twice.
      },
    },
    CancelDialog: {
      text: "Cancel this order? This can't be undone.",
      confirm: { button: "Cancel order", variant: "filled, danger", does: "cancelOrder(order.id), then close; toast \"Order cancelled\"; the row updates in place" },
      keep: { button: "Keep order", variant: "outline", does: "close" },
      onError: "stay open; show \"Couldn't cancel the order. Try again.\" under the buttons",
    },
  };
}
```

The same control in plain words, for comparison:

> **Button "Cancel order"** (outline, danger colour, right end of each order row; shown only while
> `orders.status` is "pending"; disabled with a spinner while it runs). Opens a confirm dialog
> "Cancel this order? This can't be undone." with **Cancel order** (filled, danger) and **Keep
> order** (outline). Confirming runs the workflow `cancelOrder`: it sets `orders.status` to
> "cancelled" and `orders.cancelled_at` to now, adds a row to `order_events` ("Cancelled by
> customer"), closes the dialog, shows the toast "Order cancelled", and updates the row in place.
> Why: cancelling can't be reversed, so it's confirmed first and styled as destructive; the button
> disappears once cancelled so it can't run twice. If the workflow fails: the dialog stays open with
> "Couldn't cancel the order. Try again." under the buttons.
