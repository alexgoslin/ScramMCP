# The step file

Every step file has the same shape, so Scram's AI always finds things in the same place, and so you
(or the `scram-supervise-build` skill) can check its progress against the checklist.

## The format

```markdown
# Step {n} of {N}: {Title}

## Context
{the core context: app, how it's built, the index, the design lines}
{the progress ledger}
{from Step 1 on: the "Already in this Scram project" line}

## Relevant details
{only the tables (with the columns read or written), routes, components and tokens this step uses}

## Objective
{1–3 lines: what this feature is FOR, the user goal it serves}
Done means:
- {an observable outcome from a user's point of view}
- …

## Screens and controls
{every screen, panel, dialog and menu this step builds or changes, in full: references/work-order-detail.md}

## Workflows
{every workflow this step creates or changes}

## Why it's built this way
{3–8 bullets: the key decisions and the reasons behind them}

## Scope
{exactly what this step builds, as a short list}

## Out of scope
{nearby things not to build yet; any inactive placeholder needed instead}

## Needs the user
{only if any: what only the user can set up, with exact steps}

## Testing checklist
- [ ] {a quick end-to-end check of a "Done means" outcome}
- [ ] … (at most 6 items)
- [ ] Nothing in this step is hardcoded.

## Quick check in Run mode (required)
{the standard section, word for word: below}
```

Headings exactly as above ("## Context", "## Relevant details", "## Objective", "## Screens and
controls", "## Workflows", "## Why it's built this way", "## Scope", "## Out of scope", "## Needs the
user", "## Testing checklist"). Leave out "Needs the user" when there's nothing in it. Step 0 has no
"Relevant details": it carries the whole reference in its Context instead.

## The standard Quick check section (end of every step, word for word)

```markdown
## Quick check in Run mode (required)
Scram stays in **Run mode** (I keep it on for you). When this step is built, do ONE quick pass in the running app, like a user:
- Try the main thing this step is for (its "Objective") once, end to end.
- Give each item in this step's testing checklist one quick try. No exhaustive edge-case hunting.
- Fix anything that fails and re-check just that item.
- Other screen sizes only if the checklist asks for them: say which size you need and I'll switch the preview for you (you can't). Don't re-test earlier steps unless this step clearly broke them.
- Nothing hardcoded: data from the database, styles from the theme.

Then report back in a few short lines: is the objective achieved, what (if anything) failed and was fixed, and "nothing hardcoded". Keep it brief and move on.
```

("I" is you, the agent sending the step: you keep Run mode on and switch the preview size, because
Scram's AI can't.)

## The progress ledger (in every step's Context after Step 0)

One line for what's already built, with the last three steps spelled out:

```markdown
- Already built (Steps 0–4): Setup, Sign-in; most recently:
  - Step 2 (App shell): navigation rail, header and main area wired to real projects
  - Step 3 (Project list): list, search and new project dialog
  - Step 4 (Project board): columns and cards, add and move cards
```

For Step 1 it's just `- Already built (Step 0): …` with Setup's one-line summary.

## The "Already in this Scram project" line (every step after Step 0)

```markdown
- Everything earlier steps built (theme, database + security, routes, components) is already in this Scram project: look things up there, don't re-create them.
```

It replaces the full reference after Step 0: Setup built it, and it now lives in the project.

## What's sent with each step

Send the step file as an attached `.md` file named after it (for example `step-03-order-history.md`)
with this message:

```text
Attached: step-03-order-history.md — the complete work order for step 3 of 11 ("Order history"). Read the whole file before doing anything, and follow it exactly.

---
No need to show me a plan or wait for approval — build it straight away. The file explains WHY things work the way they do: follow that intent, and when something isn't specified, choose what best serves it. Then do the quick check at the end of the file and report back in a few lines.
```

(Steps are numbered 0 to N everywhere: Step 0 is Setup, Step N the final check, and file
`step-03-…` is "step 3 of N" in its title and its message.) If the chat can't take an attachment, paste the whole step file as the message, followed
by the same "No need to show me a plan…" paragraph. If Scram's AI shows a plan card anyway, approve
it unless it misses part of the step.

Re-sending a step in a **new chat** part-way through (the old chat broke or went in circles): add to
the message: "This is a NEW chat picking up step {n} partway through: the previous chat already
built part of it. {what's built and what's left}. Before building, look at what's already in the
project (pages, components, workflows, tables) and continue from there — don't rebuild or duplicate
anything that's already done."

The user's standing instructions and spec changes made during the build go at the end of the step
file, under `## User instructions (must follow)` and `## Spec changes from the user (override this
file where they conflict)`. A step being redone gets `## Redo this step` with the user's reason and
"Look at what's already in the project for this step and change it as needed — don't duplicate
anything."

## Template: Step 0 (Setup)

```markdown
# Step 0 of {N}: Setup for {App name}

## Context
- Project: {App name}, {one line: what it is and who it's for}.
- This step builds the foundation everything else uses: there is no earlier step.
- Design: VIBE: {vibe and boldness}. CONCEPT: {concept line}. Use the project theme (below) for everything; nothing hard-coded.
- Theme tokens: {every token with its value: colours by role and shade, fonts, type scale, radii, borders, spacing, shadows/texture}.
- Data model: {every table: fields with types, relationships, and Table Security rules (who may read, create, change, delete)}.
- Pages and navigation: {every page with its path, who may open it, and how navigation links them}.
- Shared components: {each, with its states}.

## Objective
The foundation every later step builds on: the look as a real theme, the data as real tables with security, the pages and navigation, the app shell, and who the users are.
Done means:
- Every page opens from the navigation, and the shell's regions sit right at desktop, tablet and mobile.
- A record can be created, read back, changed and deleted in every table, and it's still there after a refresh.
- Pages use the theme's values, with no raw colours or sizes typed into components.
- {With social sign-in or signed-in screens:} each test account can sign in with the DEV ONLY login.

## Screens and controls
- App shell: {regions, positions, sizes at 1440 / 768 / 375, what scrolls, what's fixed}.
- Navigation: {every item, in order; items for screens not built yet are visible but inactive}.
- {DEV ONLY login: an email + password sign-in page (or "Dev login" button), clearly labelled "DEV ONLY: remove before publishing", with seeded accounts dev-{role}@example.test and a known password, one per role.}

## Workflows
- {Any set-up workflows, e.g. seeding the test accounts.}

## Why it's built this way
- Theme values, not raw values, because every later screen must follow one look and switch with it.
- Table Security now, because every later screen relies on who may see what.
- {The DEV ONLY login, because Scram's AI can't sign in with Google while testing.}
- {Other key decisions from the research and the user's answers.}

## Scope
- The theme · every table with Table Security and real create / read / update / delete · every page and its route · the app shell at three sizes · the current user and roles · {the DEV ONLY login}.

## Out of scope
- No screen content, no features, no sign-in screens beyond the DEV ONLY login. Navigation to screens not built yet: visible but inactive, never a fake screen.

## Needs the user
- {e.g. Google sign-in set-up: in Scram, More → Users → Add Provider → Google, copy the Dev and Live callback URLs; in Google Cloud Console create an OAuth 2.0 Client ID (Web application) with both as redirect URIs; paste the Client ID and Secret back into Scram's Users panel.}

## Testing checklist
- [ ] Each table: a record created, read back, changed and deleted, by really doing it; still there after a refresh.
- [ ] Every page opens from the navigation; inactive items really do nothing.
- [ ] The shell is right at desktop; tablet and mobile at the end of this step.
- [ ] {Each test account signs in with the DEV ONLY login.}
- [ ] Nothing in this step is hardcoded.

## Quick check in Run mode (required)
{the standard section}
```

## Template: a feature step

```markdown
# Step {n} of {N}: {Title}

## Context
- Project: {App name}, {one line}.
- How it's built: {tables, roles, sign-in, as settled in Setup}.
- Index: tables {names}; pages {names and paths}; shared components {names}.
- Design: VIBE: {…}. CONCEPT: {…}. Use the project theme for everything; nothing hard-coded; shapes, the signature element, motion and voice follow the concept.
- Already built (Steps 0–{n-1}): {ledger}
- Everything earlier steps built (theme, database + security, routes, components) is already in this Scram project: look things up there, don't re-create them.

## Relevant details
- Tables: {table (columns this step reads or writes)}.
- Routes: {paths this step adds or uses}.
- Components and tokens: {the ones this step uses}.

## Objective
{What this feature is for.}
Done means:
- {Outcome, from a user's point of view, end to end.}

## Screens and controls
{in full: references/work-order-detail.md}

## Workflows
{in full}

## Why it's built this way
- {Decision}: {reason}.

## Scope
- {What this step builds.}

## Out of scope
- {Nearby things a later step owns; inactive placeholders instead, if the layout needs them.}

## Testing checklist
- [ ] As a user, I can {…} and then {…}.
- [ ] {Empty or invalid input}: {the exact message shows and nothing is saved}.
- [ ] {The result shows correctly everywhere else that data appears.}
- [ ] Nothing in this step is hardcoded.

## Quick check in Run mode (required)
{the standard section}
```

## Template: the final regression

```markdown
# Step {N} of {N}: Final check of {App name}

## Context
{the core context, with every step in the ledger}

## Objective
No new features. One end-to-end pass over the whole app, to catch what only shows now that everything coexists.
Done means:
- Every core feature works end to end, together, with real data.

## Scope
Go through the core features again, looking for:
- a later feature that broke an earlier one;
- two features that disagree about the same data;
- a workflow that passed on its own but fails now (shared data, more data, timing);
- any hardcoded value left anywhere;
- any state that can't really be reached.

## Out of scope
- New features or redesigns. Fix only what's broken.

## Testing checklist
- [ ] Each core feature, end to end, once.
- [ ] One piece of shared data checked everywhere it appears.
- [ ] The main screens at desktop, tablet and mobile.
- [ ] Nothing in the app is hardcoded.

## Quick check in Run mode (required)
{the standard section}
```
