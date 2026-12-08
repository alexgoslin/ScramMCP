# Platform facts that save rounds

Useful facts about how Scram works. Put the relevant ones in your requests up front, and reach for
them when Scram's AI is stuck on something that looks impossible.

## Data and Table Security

- **A row inserted in one SQL step isn't visible to the next statement in that same step** under
  Table Security: insert parents and children in separate steps.
- **An anonymous `INSERT … RETURNING` fails without a public SELECT policy:** reserve the id first
  (`nextval(pg_get_serial_sequence(…))`), then insert with it, without RETURNING.
- **A public page's server workflow returns nothing for rows that exist:** suspect Table Security
  blocking the signed-out session; fix it with a public SELECT policy.
- **Saves silently refused:** check the page loads its current data (and version) with a page-load
  workflow; without it, saves can be rejected as stale.
- **Duplicate rows after a slow save:** a slow workflow can be retried automatically. Keep writes
  short, batch big ones, and check whether a record exists before inserting it.
- **Writes that must succeed together** go in one Execute SQL step with BEGIN/COMMIT: separate steps
  aren't one transaction.

## Keeping a screen current

- **A workflow that keeps re-starting itself keeps the page state it had when it first started.**
  It never sees what's on screen now, and anything it saves writes that old state back over the
  screen. So never let a repeating workflow save page state.
- To keep a screen up to date, put a small timer on that screen that runs a refresh (reloads its
  data) every few seconds: each run starts fresh and sees the current page.

## Components

- **Custom components' events:** the platform passes `onChange`, `onAdd`… (capitalised). A component
  that fires `on` + a lowercase name never reaches its workflow: check the casing.
- **Never name a reusable component's prop `props` or `events`:** every app in the project stops
  building, with no warning.
- **Draft-and-save editors:** some editors hold changes until their save bar is pressed. Press it
  after editing, or nothing is stored.
- **A page stretching sideways:** the app shell's content area grows to fit wide content. The fix
  is `min-width: 0` on that content area, not on each page. Wide tables or grids: let cells fill the
  width on desktop with a minimum width, and scroll inside their own box on tablet and mobile.

## Email, sign-in and accounts

- **Email in dev** only reaches the project owner's address; other recipients show "Not sent". That
  is correct: real delivery needs a third-party email provider the user sets up.
- **Social sign-in can't be tested by Scram's AI** (it opens a popup): build the DEV ONLY email and
  password login with one test account per role in the same step ([references/platform.md](platform.md)).
- **New accounts start with no roles:** someone has to give the first admin their role.

## What Scram's AI can't do itself (so you do it, in the editor)

- Switch Edit / Run mode, change the preview size, go to a page by its path, or press the preview's
  Refresh.
- Close panels, start a new chat, or leave a question form.
- Give real input: its Run tool's clicks and typing never really focus or leave a field (so "save
  when you leave the field" never fires), it can't drag (sliders, reordering, range pickers), and it
  can't scroll inside popovers. Do those yourself in the running app, then have it check the stored
  result with SQL.
- See the app: it can't read computed colours, fonts, sizes or positions, measure overflow or judge
  contrast. Look yourself (screenshots at each size), then tell it what you found.
- Open two tabs at once, or read a file it downloaded (an exported CSV).

When it says it can't do something, believe it, and don't ask again in other words.

## Proof you can accept

- **Data:** Scram's AI checking the database with SQL after you've done the interaction for real.
- **What neither of you can measure** (contrast fixes, popover placement, scrollbars): its fix plus
  your screenshot.
- **Responsive checks:** it marks elements per width (for example data attributes) and queries them
  as yes / no checks, plus your look at each size.
- **Concurrency** (double bookings, races): it can't open two tabs, so accept two parallel calls of
  the same server action (in Run Code, or temporary parallel workflows) plus a SQL count; it removes
  any test harness afterwards.
- **Downloads** (exports): the success message, the file name, and the code.
- **Pages made of one custom component** may read as empty to its inspect tool: it should read the
  page's text instead. Custom components have no Scram ids in their HTML: ask it to add
  `data-testid` attributes so they can be found.

## The preview after a rebuild

- It may say "This version is outdated" or "Build pending": wait for the build, then press Refresh
  in Run mode's toolbar (close the Activity panel first if it's in the way).
- The path can lose its query (`?view=overview`) or land on a template path ("This link doesn't
  exist"): type the real path into the path box and Refresh before re-testing.
- A form submission can leave the preview on an error page even though the data was saved: have
  Scram's AI check the database before submitting again, then Refresh.
- Scram can silently drop back to Edit mode: a page picker and "Nothing selected" in the canvas
  toolbar means Edit. Switch Run on again before any test.
