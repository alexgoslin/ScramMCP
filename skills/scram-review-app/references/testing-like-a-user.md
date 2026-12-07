# Testing the app like a real user

Scram's AI tests with its own Run tool, which can't do everything a person does. You can: your clicks
and typing are real. Do these yourself in the running app, then have Scram's AI check the stored
result with SQL when it matters.

## What Scram's AI can't test (so you do)

- **Leaving a field.** Its typing never really focuses or leaves a field, so anything that saves "when
  you leave the field" (autosave on blur) never fires for it. Type into the field, then press Tab or
  click somewhere else, and check the result ("Saved", the value shown elsewhere).
- **Dragging.** Grids you paint across, sliders, reordering lists or cards, drag-and-drop onto a
  canvas. Press, move in small steps, release; check what changed, then check it's still there after a
  refresh.
- **Key presses.** Escape to close, Enter to submit, Tab between fields, arrow keys in lists and
  grids, keyboard shortcuts the app promises.
- **Popovers and dropdowns.** Scrolling inside them, choosing the last option, opening them near the
  screen's edges.
- **Screen sizes.** It can't resize the preview: switch to Tablet and Mobile yourself.
- **Seeing.** It can't see colours, positions, overlap, scrollbars or contrast: you judge those from
  screenshots and the layout check.
- **Other kinds of user.** It only tests as whoever is signed in to the preview, and must never sign
  the preview in or out. For features built only for one kind of user (customers, guests, a role,
  public visitors), check them yourself as that user: a separate tab at the app's own address,
  signed in with that role's DEV ONLY test account (`/dev-login`), or logged out for public pages.
  Features built for everyone only need checking once. Afterwards, sign back in as the admin test
  account.

## Then have it check the data

After you've done the interaction for real, ask Scram's AI to confirm what was stored, e.g.:
> I typed "Ring the bell" into the Notes field on order #12 and pressed Tab. Please check with SQL
> that the order's notes now say "Ring the bell", and tell me what you find.

If it isn't stored, describe exactly what you did and what you saw, and ask it to fix it.

## A test pass through each core feature

For each core feature, try:
- **The normal case** end to end ("add an order → it appears in Today's orders → still there after a
  Refresh").
- **Empty and invalid input**: submit with a required field empty; a very long value; the wrong kind
  of value. There should be a visible, helpful message.
- **Twice quickly**: double-click the save or submit button: nothing should be duplicated.
- **Zero, one and many**: an empty list (a proper empty state), one item, many items (pagination or
  scrolling inside its own box).
- **Consistency**: change something in one place and check every other place it appears.
- **Nothing hardcoded**: change some data and check the display changes with it. A value that never
  changes, whatever you do, is hardcoded.
- **Signed in as each role**, if the app has roles: use the DEV ONLY test accounts if there are any.

## Things to watch

- **Test data is real data in the dev database.** Adding a test order is fine; deleting real data,
  taking a payment, or sending something for real (an email, an invitation) is not, unless the user
  said so. Ask them first.
- **A form can save and still leave the preview on an error page.** Check the data (ask Scram's AI to
  look with SQL) before submitting again, then press Refresh.
- **Social sign-in** (Google…) may not finish inside the preview. Open the running app in its own tab
  with the Run toolbar's external preview link, or use the DEV ONLY login. Setting up the real
  provider is the user's job.
- **Email in dev** only reaches the project owner's address; others show "Not sent". That's expected.
- **After a rebuild**, the preview may be an old version ("This version is outdated"): wait for the
  build and press Refresh before testing. The path box can lose its query string: set it again.
