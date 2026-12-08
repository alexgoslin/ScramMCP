# Writing requests for Scram's AI

## 1. Size the request first

| The request | Its form |
|---|---|
| Small or medium: a field, a colour, a page tweak, a bug, one small feature | **One plain message** (below) |
| A feature with several screens or workflows, or a whole app | **Small steps**, one at a time, Setup first. Each step is a complete work order (below; the [`scram-plan-build`](../../scram-plan-build/SKILL.md) skill has the full method and templates) |
| Big, with a strict build order (more than about 2 tables, 2 pages, or an integration), or more than you could say clearly in about 1,500 characters, when the user wants one spec they can keep | **A staged TypeScript brief**, sent one batch at a time ([references/typescript-briefs.md](typescript-briefs.md)) |

Only use TypeScript when the request is big. Most requests stay plain English.

## 2. A plain message

Say, in this order:
1. **What to build or change**, in Scram's terms, with exact labels, fields, rules and messages.
2. **Why** (the user's goal), when it isn't obvious: Scram's AI fills gaps better knowing it.
3. **What not to touch** (anything nearby it might change).
4. **How to check it**: one quick check in Run mode of what it's for, and a short report back.

Example:
> On the Orders page, add a "Cancel order" button to each order row, shown only while the order's
> status is "Pending". Clicking it asks "Cancel this order? This can't be undone." with Cancel
> order / Keep order buttons, because cancelling can't be reversed. Confirming sets the status to
> "Cancelled" and shows the toast "Order cancelled"; the row updates without a page reload.
> Don't change the other columns or the order detail page. When it's built, check it once in Run
> mode (cancel a pending order, and check a cancelled order has no button), then tell me in a few
> lines whether it works and that nothing is hardcoded.

## 3. A work order (one step of a bigger build)

Each step stands alone: assume Scram's AI remembers nothing reliable from earlier steps. Every
step carries:
- **Context:** what the app is and who it's for, the look (the vibe and the few theme values that
  matter), the main tables and how they relate, the pages and where this step fits, and one line
  per step already built.
- **Objective:** what this piece is *for* (the user's goal), then "Done means:" outcomes seen from a
  user's point of view ("a customer places an order and it appears at the top of Today's orders,
  and is still there after a refresh").
- **Scope: this step only.** Exactly what to build: every screen, control, field, workflow, and what
  happens on success, on errors and when there's no data.
- **Why it's built this way:** the reasons behind the key decisions.
- **Out of scope:** anything nearby it might build early; say plainly not to build it yet (a
  visibly inactive placeholder if the layout needs one).
- **Needs the user** (only if any): accounts, keys or set-up only the user can do.
- **Testing checklist:** at most 6 quick checks of the "Done means" outcomes, in Run mode.
- **The quick check:** one pass in Run mode, then a short report: is the objective achieved, what
  failed and was fixed, "nothing hardcoded".

## 4. Word it in Scram's terms

Use the names Scram uses ([references/platform.md](platform.md)): pages, components (Repeater, Card, Input
Select, Tabbed Section…), workflows (on a button, on page load, on the server), Execute SQL,
database tables and fields, Table Security ("only the owner can read and change their orders"),
roles, the File Store, the theme's colour roles. Ask for real, working behaviour backed by the
database, never placeholder data.

Be exact; anything you leave out, Scram's AI chooses:
- labels, placeholder text, button text, the empty-state text, the error messages, word for word;
- validation rules ("required, 1–120 characters");
- the date format ("5 Nov 2026"), sort orders, page sizes;
- who may see and do what;
- what happens on success (toast, navigation, the list updating) and on failure.
Never write "etc.", "and so on" or "as appropriate".

## 5. The testing standard

- **Nothing hardcoded.** Anything that looks like data comes from the database and changes when it
  changes. Every colour, font, size, radius and shadow comes from the theme.
- **Every workflow end to end**, not just its first visible step: saving really saves, deleting
  really deletes, and the result shows correctly everywhere that data appears.
- **Every listed state reachable** by really using the app (empty, loading, error, disabled,
  selected), not just styled.
- **Test each piece as it's built**, in Run mode, once. Testing is asked for once, in the request
  itself: don't ask again, and trust the report unless it shows a real gap (something failed and
  wasn't fixed, part of the request was skipped, or no testing was reported at all: then ask once).
- **Screen sizes:** check the sizes the request names (desktop 1440, tablet 768, mobile 375).
  Scram's AI can't change the preview size: you switch it (preview-size menu in Run mode's
  toolbar), then tell it which size is showing and what to check.
- **A final pass at the end** over the whole app, for anything a later step broke in an earlier one.

## 6. Secrets, money and the user

If a feature needs a secret (an API key, a payment account, Google sign-in), say so in the request,
and say where the user will add it; never put a secret in the chat, and tell Scram's AI not to
invent one. Payments, real email delivery to customers and social sign-in need accounts only the
user can set up.

## 7. Mind the cost

Every message uses the user's Scram credits. One clear, complete request costs less than a vague
one followed by corrections.
