# Open questions, noted while you scout

After writing each screen's spec, note what you are genuinely **not sure how to build in Scram**
for that screen: decisions only the user can make, which change how it's built. They're asked
later, all together, before the build is planned (first in the list of questions), so the user
isn't interrupted for each one during the scouting.

## What counts

Good open questions:
- a feature that needs something Scram can't do (live updates, charts, maps, fuzzy search,
  scheduled jobs…): which simpler version the user wants (the screen refreshing itself every few
  seconds? numbers instead of a chart? addresses as text instead of a map?), or to leave it out;
- two reasonable ways to organise the data ("Is a label shared across boards, or per board?");
- who may see or change something (private, a team, anyone with the link, public);
- how uploads should work (which files, how big, who sees them);
- what to do with payments, other services or AI features (in or out, which provider);
- behaviour you couldn't see: behind a login, a control you didn't click because it's blocked
  or unsafe ("What should happen after someone deletes a board: gone, or recoverable from a bin?").

Not open questions: things that are obvious or trivial, already decided by the user's
instructions or the scope, outside the core scope, or about the look (colours, fonts, vibe: the
design questions cover those).

## How many

Usually 0 to 2 per screen, at most 3. An empty list is fine. At most about 30 over the whole run:
before adding one, check it isn't already noted (merge it with the similar one instead).

## The format

In `open-questions.md`, one line each, grouped by screen:

```markdown
- [Board view] Should moving a card between lists be by dragging, by a "Move" menu, or both? — the
  original drags; the menu exists too for keyboard users.
- [Notifications] The original updates notifications live; Scram can't push live updates. Refresh
  them every few seconds with a timer, or only when the page opens? — badge count changes without a
  reload.
- [Settings › Members] Inviting needs an email to be sent to real people: build invitations now
  (with an email provider you set up), or add members directly by email for now? — not clicked
  (sends to other people).
```

Each: `[screen] the question, in one line, asked to the user — why: what you saw on this screen
that makes it unclear`. Also list them in section 12 of that screen's spec.

## Handing them on

When the scouting is done, these go to the user's questions step: first in the list, merged where
similar, dropped if something you found later settles them, each given 2 to 4 options and a
recommendation. With the [`scram-ask-questions`](../../scram-ask-questions/SKILL.md) skill, follow it; without it, ask them in one
message, numbered, with your recommended answer marked, and record the answers in `run.md` as
decisions that override everything else.
