# The button audit: assessing, clicking, typing, undoing, recording

You exist to understand how the site **works**, button by button. On every new screen type, go
through every control, decide which are worth rebuilding, try those, and record exactly what each
did.

## 1. List every control on the screen

Read the page's controls (the page capture's `controls` list from [`scripts/capture-page.js`](../scripts/capture-page.js), or
your browser's accessibility tree, plus a screenshot for icon-only buttons). For each, note: its
role (button, link, tab, menu item, switch, checkbox, text box…), its label (or its icon, if it has
no label), where it goes (for links), and its state: disabled, pressed/checked, selected or current,
expanded, "opens a menu/dialog" (haspopup), editable (and its input type), and whether it sits
inside an open dialog or menu.

Mark the ones the rules block, and why:
- no label at all, or disabled;
- it submits a form (a submit button or input), or it's a file, reset or submit input;
- a link to another site (including other subdomains that aren't the app);
- a hard-blocked label or address (section 3);
- a business page ([references/setup-and-scope.md](setup-and-scope.md) section 5), or an address to avoid;
- a text box (those are typed into separately, section 6);
- inside a dialog or menu that's open (you'll see those when you open their trigger);
- in safe mode: anything that changes data (section 4).

## 2. Assess every button

For **every** distinct button and control (buttons, icon buttons, tabs, menu triggers, toggles,
navigation items, cards that open something; not plain text links you'll queue as screens):
think about what it most likely does, then decide:
- **build:** it does something users actually use (opens, creates, edits, filters, sorts,
  switches views, opens a panel, menu or detail, navigates to a working part of the app…) and a
  working version is reasonable to build in Scram;
- **skip:** it isn't functional for users (marketing, upsell, help, cookie banners, feedback
  widgets), it's admin or enterprise plumbing, or building it would cost far more than it's worth
  (for example it needs something Scram can't do).

Identical repeated controls (the same "Like" or "More" on every item) are listed once, with how
many there are ("Like ×20"). Still assess the blocked ones (what they'd do, worth building or
not): you just never click them, and their behaviour is inferred.

The **build** ones are your click list, most important first. Try up to about 25 per screen.

## 3. The hard block list (both modes, always)

Never click a control whose label contains any of: log out, sign out, switch account(s), delete,
deactivate, close account, erase, buy, purchase, checkout, pay, payment, upgrade, subscribe,
premium, donate, tip, post, tweet, reply, send, publish, submit, share to / share via / share
with, invite, report, message. Never follow an address containing: log-out, logout, sign-out,
signout, delete, deactivate, checkout, billing, payment, purchase, subscribe, premium, oauth,
authorize, `/intent/`, `/share?`. Whatever you think the control does, these stay unclicked:
describe them from their label, icon, the text around them and any confirmation text you can see
without confirming, as "inferred, unverified: not clicked".

## 4. Safe mode (the default) and full mode

**Safe mode:** read-only. The user's real account must not change. Click only controls that
reveal UI or switch views: menus, "more" and "…" overflow buttons, dropdowns, popovers, tooltips,
tabs, accordions and expanders, "show more", view, sort and filter switches, carousels, dialogs
that open without saving anything, and in-app navigation. Never click: post, reply, send, share;
like, react, vote, repost, bookmark, save; follow, subscribe, join, connect, invite; block, mute,
report; delete, remove, archive, edit, rename; accept, decline, approve, reject; upload, download;
buy, pay, upgrade; log out; setting switches, checkboxes, radio buttons, sliders; form submits; or
anything whose effect you're unsure of. In safe mode the only text boxes you type into are search
boxes.

**Full mode** (only after the user's explicit yes, in their own account): you may also click
likes, follows, bookmarks, reactions, reposts, toggles and settings switches, tabs, menus,
dropdowns, dialogs, and buttons that open composers and editors ("New post", "Compose",
"Create…"), to see what really happens and which requests fire. Every toggle is clicked again
straight away to undo it (section 5). The hard block list still applies: no posting, sending,
deleting, paying or account changes, ever.

## 5. Clicking one control, and recording what happened

For each control on your click list, one at a time:

1. **Before:** note the address, how many dialogs, menus or popovers are open, the control's label
   and state, and the visible text; mark the network ([references/capture-and-network.md](capture-and-network.md)).
2. **Click it.** If it isn't there any more (the page re-rendered), note "not clickable any more:
   skipped" and move on.
3. **Wait** about 1.5 seconds, and until no requests have been in flight for about half a second
   (6 seconds at most). If the page is loading a new address, wait for it.
4. **Record**, in this shape:

```markdown
- **{label}** ({role}{, opens a menu}{, was selected}):
  - Result: navigated to /path ("Page title"){ — same screen template (an address state change)}.
  - Opened {dialog / menu / popover} "{its label}": {its text, the first few hundred characters}
  - Controls inside it (not clicked): {labels, with roles}
  - The control itself changed: label "Follow" → "Following", pressed false → true, selected, expanded false → true.
  - New text on screen: {lines that weren't there before}
  - New controls appeared: {labels}
  - Requests fired: {method path [type] → status, payload and response shapes}  (or: none)
  - Undo (clicked again): restored to original state / could NOT confirm it was restored.
```

   Leave out lines that don't apply. If nothing changed at all, write "Result: no visible change
   detected." and the requests, if any. If it navigated to an address you haven't seen, queue it.
5. **Undo toggles (full mode).** If the control's label or pressed state changed and it's a
   toggle (like, follow, bookmark, favourite, save, pin, mute, block, star, upvote, downvote,
   watch, repost; or a switch or checkbox) and no dialog opened, click it again at once, check it's
   back to its original label and state, and record the undo and its requests. If you can't
   confirm it was restored, say so to the user straight away.
6. **Put the screen back:** if the address changed, go back to the screen's address; if a dialog
   or menu is still open, press Escape; if it's still open after that, reload the screen.

## 6. Typing into text boxes (never submitting)

Pick up to 2 text boxes worth typing into: search boxes always (search, find, filter boxes and
comboboxes); in full mode also composers and editors (a post box, a comment box, a title field).
Never: password, email, phone, number, file, hidden, date, range, colour, checkbox or radio
inputs, and nothing inside an open dialog.

1. Note the visible text and which buttons are disabled; mark the network.
2. Click into the box and type `test` (a search box) or "Testing this field (exploration test,
   not sent)" (anything else).
3. Wait about 2 seconds, and for requests to settle.
4. Record:

```markdown
- **Search box "{label}"** — typed "test" (never submitted):
  - Suggestions {listbox / popover}: {its text}
  - New text (counters, hints, validation): {e.g. "4/280", "Title is required"}
  - Became enabled after typing: {e.g. "Post", "Save"}
  - Requests while typing: {e.g. GET /api/search?q=… [fetch] → 200, debounced, one per pause}
```

5. **Clear the box**, press Escape, and put the screen back. **Never press Enter, never click
   the button that sends it.**

## 7. The button manifest

Each screen's spec carries a table of **every** button on the screen, with what happened:

```markdown
### Button manifest (every button on this screen)
| Button | What it does | Worth building? | Clicked? |
|---|---|---|---|
| New card | Opens an inline composer at the end of the list | BUILD — the main way to add work | CLICKED — observed: opened a text box "Enter a title…" with "Add card" (disabled until typed) |
| Like (×20) | Likes the post; count +1 | BUILD — core reaction | CLICKED — observed: label "Like" → "Liked", POST /api/likes → 200; undone |
| Upgrade | Opens the pricing page | SKIP — upsell | not clicked (hard-blocked) — inferred |
| Share | Opens a share menu | BUILD — users share boards | not clicked (click budget used) — inferred |
| Help | Opens the help centre | SKIP — help pages | not clicked (not worth building) |
```

Statuses: "CLICKED — observed: {what happened}", "not clicked (not worth building)", "not
clicked ({the blocked reason}) — inferred", "not clicked (click budget used) — inferred". Then,
under "What each click did", the full records from sections 5 and 6.

Every **build** button gets a full description in the spec's components and workflow sections;
**skip** buttons stay out of the build, except as a visibly inactive placeholder where the layout
needs one.
