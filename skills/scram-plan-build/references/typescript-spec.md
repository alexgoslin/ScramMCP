# The precise parts of a step, in TypeScript

Research into briefing Scram's AI found that writing a spec as a TypeScript file, cut into batches
with a testable end point each and given one at a time, produces working apps on the first pass.
Scram's AI reads TypeScript conventions very precisely: an `interface` is a table, an `enum` is a
dropdown, a `function` is an action, a `Page*` function is what must be on a page, and a comment is
a rule. There is no prose to misread. It is **pseudo-code: never compiled or run**.

So every step file writes its **precise parts** in TypeScript, and keeps the parts that explain
(what it's for, why, the scope, the checks) in plain words.

| Step section | Written as |
|---|---|
| `## Relevant details` | ```` ```ts ```` the interfaces, enums and consts this step reads or writes, **as built** so far |
| `## Screens and controls` | ```` ```ts ```` a `Page*` function per page (and objects for its dialogs and menus) |
| `## Workflows` | ```` ```ts ```` an action function per workflow, with numbered steps, and the self-tests |
| everything else | plain Markdown |

Step 0 writes the whole data model, the settings and the page list this way, and the theme as the
exact theme call (the [`scram-design`](../../scram-design/SKILL.md) skill writes it).

## The conventions line (in every step's Context)

Every step carries this line, so it stands alone even in a new chat:

```markdown
- How to read this file: the TypeScript in it is a spec, not code to run. `interface` = a table (a field's comment is its rule); `enum` = a dropdown (order = display order, the string = the label, `<-- default` = the default); `const` = a fixed list or setting; a `function` = an action (its body is numbered steps); `Page*()` returns what must be on that page; `/** Public. No login. */` or `/** Login with the X role. */` = who may open it; `// UI:` = layout and styling, everything else is behaviour; `// Why:` = the reason. Comments are rules.
```

## Writing each kind

**Tables** (`interface`): every field with its type and its rule as a comment, relations by id, and
who may read and change it.

```ts
/** Table: orders. Table Security: a customer reads and creates their own; Staff read and change all; nobody deletes. */
interface Order {
  id: number;            // auto
  ref: string;           // display id "ORD-003", stored beside the auto id; lookups match by number: "ORD-3" finds ORD-003
  customerId: Customer["id"]; // required
  status: OrderStatus;   // required; changed only by the actions below
  notes: string;         // optional, at most 500 chars
  createdAt: Date;       // default now; shown as "5 Nov 2026"
}
```

**Dropdowns** (`enum`): the order is the display order; mark the default. They're stored as keys
with the labels shown in the app.

```ts
enum OrderStatus { Pending = "Pending", /* <-- default */ Paid = "Paid", Shipped = "Shipped", Delivered = "Delivered", Cancelled = "Cancelled" }
/** Automation moves an order forward only, along this order. "Cancelled" is terminal: outside it, and nothing automatic moves an order out of it. Staff may set any status by hand. */
const ORDER_FLOW = [OrderStatus.Pending, OrderStatus.Paid, OrderStatus.Shipped, OrderStatus.Delivered] as const;
```

**Settings** (`const`): one place for values the app needs; secrets as placeholders.

```ts
const SETTINGS = {
  publicBaseUrl: "<the app's address: every link the app hands out is built from this>",
  paymentSecretKey: "<set by the user in Scram: never invent a value, never print it in chat>",
};
```

**Actions** (`function`): one per workflow; the body is numbered steps; say when it's the ONLY way
something happens.

```ts
/** Action: the ONLY way an order is cancelled. Used by the "Cancel order" button and the staff page. */
function cancelOrder(orderId: Order["id"], by: User): void {
  // 1. Only while status is Pending, and only the order's customer or Staff: otherwise stop with "This order can't be cancelled."
  // 2. In one transaction: set status = Cancelled; add an order_events row ("Cancelled by {name}").
  // 3. Return the updated order. The page updates the row in place and shows the toast "Order cancelled".
  // On failure: keep the dialog open with "Couldn't cancel the order. Try again."
  // Why: it can't be undone, so the button confirms first and disappears once it has run.
}
```

**Pages** (`Page*`): what must be on screen, in reading order, every control with its states and
what it does, the empty and error states with their exact words, and who may open it.

```ts
/** Page: /orders. Login with the Customer role. */
function PageOrders() {
  return {
    // UI: header row: title left, "New order" button right; the list below. 768 px and below: the tablet style, rows become cards.
    title: "Your orders",
    newOrder: { button: "New order", variant: "filled", does: "opens NewOrderDialog" },
    list: {
      rows: "orders where customerId = the current user, newest first, 20 per page",
      row: { ref: "ORD-003", date: "5 Nov 2026", status: "a chip in the status colour", cancel: "Cancel order (outline, danger): only while Pending; calls cancelOrder after the confirm dialog" },
      empty: "No orders yet. Your orders will show here.",
      loading: "three grey placeholder rows",
    },
    // Why: customers come here to check where an order is, so the status is the most visible thing on each row.
  };
}
```

**Self-tests**: for every pure function (formatting, parsing, matching ids), inputs and expected
outputs. Scram's AI runs them and reports.

```ts
// SELF-TESTS (run each, report the result):
// formatOrderRef(3) → "ORD-003"
// parseOrderRefs("ORD-3 and ord-012, also ORD-3 again") → ["ORD-003", "ORD-012"]
```

Keep pure functions tiny, and name them so a self-test reads naturally.

## Rules of the method

- **Comments are rules.** "required, 1–120 chars", not "should be fairly short".
- **Give the exact words** for empty states, errors, the 404 page and the footer, and the **date
  format** ("5 Nov 2026"). Anything you leave out, Scram chooses (dates default to the locale's
  "05/11/2026").
- **One way to do each thing.** Name the ONE action that creates or changes each kind of record,
  and make every later step reuse it: a form, an import and a webhook all call the same action.
- **Append-only history.** Changes are recorded as new rows, never edits to earlier rows.
- **Automatic moves go forward only,** along a declared `const` order; terminal states sit outside
  it. People editing by hand are unrestricted.
- **Secrets are settings with a placeholder.** Never invent a value, never print one in chat, never
  paste a real secret, account id or customer data into a step.
- **Full addresses, always.** Every link the app hands out (after creating something, a copy
  button, an email, a webhook reply) is a full address built from the one `publicBaseUrl` setting.
  A bare `/path` looks right in the editor and breaks everywhere else.
- **Repeat-safe endpoints.** An endpoint that receives events stores each delivery's id: the same
  delivery twice never creates two rows; unknown ids are ignored, not errors; it always answers
  200 with the ids it handled.

## Scram behaviours to write into the spec

Say what you want for each, or Scram decides:
- **Screens that must stay current** (a chat, an inbox, a queue, a status board): Scram has no live
  push, so give the screen a small timer that refreshes its data every few seconds; each run sees
  the page as it is now. **Never let a repeating workflow save page state:** a workflow that keeps
  re-starting itself keeps the page state from when it first started, so whatever it saves writes
  that old state back over the screen.
- **Modals may become pages.** If it matters that something is a dialog, say so; otherwise accept
  it and note it in the step's As built.
- **Components have no id**, so in-page links (jump to a section) need an invisible marker element
  just above each section: ask for them and check where they land.
- **"768 and below" uses the tablet style.**
- **The email input ignores the theme's background and corner radius** for now: don't spend a
  round on it.
- **Backend workflows can't run script code.** Pure parsing and formatting functions end up as SQL
  functions in the database: that's fine; self-test them.
- **Workflows can't see an incoming request's raw body,** so webhook signatures can't be checked.
  The fallback is a shared key in the address (`?key=`), which is weaker because it shows in the
  sender's logs: decide with the user up front.
- **Never name a reusable component's prop `props` or `events`:** every app in the project stops
  building, with no warning.
- **New accounts start with no roles,** so a tester who signs up can't reach admin screens until
  someone gives them the role (Step 0 handles it).
- **Scram's AI can't create a new app (frontend) in the project.** Steps build into the app that
  exists; if the plan needs a second app (say, a separate admin app), the user creates it in
  Scram first.
- **The running app's address changes with each build.** Share the stable form, and use
  `publicBaseUrl` for links (change it to the live address when the user publishes).
- **An app that offers tools to other AI apps (an MCP endpoint):** a bare "401" makes those apps
  start a sign-in handshake, so errors go back as a normal 200 response with an error inside.

## After a step: AS BUILT wins

When a step is done, its read-back (what was really built) is recorded under `## As built` at the
end of that step's file (the [`scram-supervise-build`](../../scram-supervise-build/SKILL.md) skill does it). It wins over the spec above it
where they differ, and **later steps are written against As built, not the original plan**:
update their `## Relevant details` (names, fields, values) before sending them.
