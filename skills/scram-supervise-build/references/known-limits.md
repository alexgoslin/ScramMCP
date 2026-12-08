# What Scram's AI can't do, and what to do instead

Scram's AI can build (pages, components, workflows, the database, the theme) and test its own work
in Run mode with its own Run tool. It can run SQL on the dev database, read Server Logs, and fetch
its components' code.

## It can't (so never ask; do this instead)

| It can't | Do this instead |
|---|---|
| Switch Edit/Run, or restart Run | Switch it yourself; tell it "Run mode is on now: please carry on." |
| Change the preview size | Switch the size yourself, then tell it which size is on and what to check. |
| Type in the preview's path box, or press Refresh | Do it yourself (set the path, Refresh), then tell it. |
| Close panels, cookie banners or dialogs in the editor | Close them yourself. |
| Start a new chat, or leave its own question form | Do it yourself (the + in the chat's title row; Cancel). |
| Give real input: its clicks and typing never really focus or leave a field (so "save when you leave the field" never fires), it can't drag (grids, sliders, reordering), and it can't scroll inside popovers | Do it yourself in the running app (click, type, Tab out, drag, press keys), then ask it to check the stored result with SQL. |
| See the app: computed colours, fonts, sizes, positions, scrollbars, overflow, contrast | Look yourself (screenshots, a layout check), then tell it exactly what you found. |
| Open two tabs at once | For concurrency, accept two parallel calls of the same action plus an SQL count (below). |
| Read a file it downloaded (an exported CSV) | Accept the success message, the file name and the code. |
| Sign in with Google or other social sign-in while testing (a popup it can't use) | Have it build a DEV ONLY email + password login with test accounts per role, and test with that. The user sets up the real provider. |
| Re-open files attached earlier, once its memory has been compressed in a long chat | Paste the exact remaining items into the chat; if it loses track again, start a new chat and send the step in full. |
| Open Run itself when it offers "Open Run and test it for me" | Never pick that option; switch Run on and pick "I'll open Run myself · go ahead when it's up", or cancel the form and say Run is on. |

When it says it can't do something, believe it. Don't ask again in other words: do it yourself if
you can, ask for a different check that proves the same thing, or move on.

## Proof you can accept

- **Data:** it checks the database with SQL after you've done the interaction for real.
- **Things neither of you can measure** (contrast fixes, popover placement, overflow, scrollbars):
  its code-level fix plus your screenshot.
- **Responsive checks:** it queries elements it marked for each width (e.g. data attributes) as
  yes/no checks, plus your look at each size.
- **Concurrency** (double bookings, races): it can't open two tabs, so accept two parallel calls of
  the same server action (in its Run Code, or temporary parallel workflows) plus an SQL count; it
  removes any test harness afterwards.
- **Downloads** (exports): the success message, the file name, and the code.
- **Pages made of one custom component** may look empty to its inspect tool: it should read the
  page's text instead. Custom components have no Scram ids in their HTML: it finds them by
  `data-testid` (ask it to add them).

## Platform facts that save rounds

- **Email in dev** only reaches the project owner's address; other recipients show "Not sent". That's
  correct: real delivery needs a third-party email provider, from the user.
- **Table Security (row-level security):** a row inserted in one SQL step isn't visible to the next
  statement in that same step (insert parents and children in separate steps); an anonymous
  `INSERT … RETURNING` fails without a public SELECT policy (reserve the id first with
  `nextval(pg_get_serial_sequence(…))`, then insert without RETURNING); a public page's server
  workflow returning nothing for rows that exist means Table Security is blocking the anonymous
  session (add a public SELECT policy).
- **Custom components' events:** the platform passes `onChange`, `onAdd`… (capitalised). A component
  firing `on` + a lowercase name never reaches its workflow: check the casing.
- **Never name a reusable component's prop `props` or `events`:** every app in the project stops
  building.
- **Saves silently refused:** check the page loads its current data (and version) with a page-load
  workflow; without it, saves can be rejected as stale.
- **Draft-and-save cards:** some editors hold changes until their save bar is pressed: press it, or
  nothing is stored.
- **A page stretching sideways:** the app shell's content area grows to fit wide content; the fix is
  `min-width: 0` on that content area, not on each page. Wide tables: cells fill the width on desktop
  with a minimum width, and scroll inside their own box on tablet and mobile.
- **"Investigate only" isn't always respected:** it may change things while investigating. Ask it to
  list everything it changed.
- **Accept equivalent results** that avoid another rebuild (a different but working URL parameter),
  and note them in the build log.

## Keeping the run's known-limits.md

Keep `known-limits.md` in the run folder (or a "Known limits" list in the chat). Start it with the
table above. Then:
- When Scram's AI says it can't do something (see the phrases in [supervisor-rules.md](supervisor-rules.md)), add one short,
  general line: what it can't do, and what you do instead. E.g. "Can't scroll inside the date
  picker's popover: scroll it myself, then ask it to check the value with SQL."
- Don't add something already there in other words, and don't add your own mistakes (a message that
  didn't send properly isn't a limit of Scram's AI).
- Read it before every message you send. Never ask for anything on it.
- Keep it across builds for the same user if you can: the limits don't change from app to app.
