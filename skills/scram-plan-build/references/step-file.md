# The step file

Every step file has the same shape, so Scram's AI always finds things in the same place, and so you
(or the [`scram-supervise-build`](../../scram-supervise-build/SKILL.md) skill) can check its progress against the checklist. The precise
parts (tables, pages, actions) are TypeScript pseudo-code, following the research in
[references/typescript-spec.md](typescript-spec.md); the rest is plain words.

## The format

~~~markdown
# Step {n} of {N}: {Title}

## Before this step
{only from Step 1 on, and only if there's something: answers to the questions Scram's AI asked at
the end of the last step; fixes to make first; project-wide component defaults the theme can't
store (uppercase headings, focus rings…)}

## Context
{the core context: app, how it's built, the index, the design lines, the best-of line}
{the "How to read this file" conventions line: references/typescript-spec.md}
{the progress ledger}
{from Step 1 on: the "Already in this Scram project" line}

## Relevant details
```ts
{only the interfaces (with the fields read or written), enums, consts and settings this step uses, as built}
```

## Objective
{1–3 lines: what this feature is FOR, the user goal it serves}
Done means:
- {an observable outcome from a user's point of view}
- …
**Done when:** {ONE end-to-end check a person can do in the running app without reading this file:
"create an order as a customer, cancel it, and it shows Cancelled on the orders page and the staff page"}

## Screens and controls
```ts
{a Page* function per page this step builds or changes, with its dialogs and menus, in full:
references/work-order-detail.md}
```

## Workflows
```ts
{an action function per workflow this step creates or changes, with numbered steps; then the
SELF-TESTS for its pure functions}
```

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
~~~

Headings exactly as above ("## Before this step", "## Context", "## Relevant details", "##
Objective", "## Screens and controls", "## Workflows", "## Why it's built this way", "## Scope", "##
Out of scope", "## Where the new rule applies", "## Needs the user", "## Testing checklist"). Leave
out "Before this step", "Where the new rule applies" (only for a step that adds an app-wide rule)
and "Needs the user" when there's nothing in them. Step 0 has no "Relevant details": it carries the
whole reference in its Context instead. A step that builds a best-of item marks it **★** where it
appears, with every detail of how it feels.

When the step is done, an `## As built` block is added at the end of the file (below the Quick
check): what was really built, read back from the project (names, fields, values, pages, anything
that differs from the spec and why). It wins over the spec above it, and later steps are written
against it (references/typescript-spec.md, "After a step").

## The standard Quick check section (end of every step, word for word)

```markdown
## Quick check in Run mode (required)
Scram stays in **Run mode** (I keep it on for you). When this step is built:
- Run the SELF-TESTS in this file, if there are any, and note each result.
- Do ONE quick pass in the running app, like a user: try the main thing this step is for (its "Objective") once, end to end, creating ONE test record (no more), and give each item in this step's testing checklist one quick try. No exhaustive edge-case hunting.
- Fix anything that fails and re-check just that item.
- Other screen sizes only if the checklist asks for them: say which size you need and I'll switch the preview for you (you can't). Don't re-test earlier steps unless this step clearly broke them.
- Nothing hardcoded: data from the database, styles from the theme.

Then report back in a few short lines, as a read-back (read from the project itself, not from this file): what you built, with the real names and values (tables and fields, pages and their addresses, workflows); any page you added or changed on your own; anything that differs from this file, and why; the self-test results; what you tested and what is still untested; and whether the objective is achieved and nothing is hardcoded. Keep it brief and move on.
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

If the step has a "## Before this step" section, it's in the file itself, so it travels with it.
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

~~~markdown
# Step 0 of {N}: Setup for {App name}

## Context
- Project: {App name}, {one line: what it is and who it's for}.
- This step builds the foundation everything else uses: there is no earlier step.
- Design: VIBE: {vibe and boldness}. CONCEPT: {concept line}. Use the project theme for everything; nothing hard-coded.
- What must stay great (★): {the best-of items, one line each}.
- How to read this file: {the conventions line from references/typescript-spec.md}

## Relevant details
The theme: {the exact theme call from the design concept, with its "Done when" line and read-back}.

```ts
/** Table: {name}. Table Security: {who may read, create, change, delete}. */
interface {Record} { {field}: {type}; // {its rule} }
// … every table, with relations by id
enum {Choice} { {Option} = "{Label}", /* <-- default */ … }
const {FLOW} = [ … ] as const; // {forward-only order, terminal states outside it}
const SETTINGS = { publicBaseUrl: "<the app's address>", {secretName}: "<set by the user in Scram: never invent or print it>" };

/** Page: {path}. {Public. No login. | Login with the {Role} role.} */
function Page{Name}() { return { /* UI: the shell's regions; no content yet */ }; }
// … every page, with its address and who may open it
```

## Objective
The foundation every later step builds on: the look as a real theme, the data as real tables with security, the pages and navigation, the app shell, and who the users are.
Done means:
- Every page opens from the navigation, and the shell's regions sit right at desktop, tablet and mobile.
- A record can be created, read back, changed and deleted in every table, and it's still there after a refresh.
- Pages use the theme's values, with no raw colours or sizes typed into components.
- Each test account can sign in with the DEV ONLY login, and the admin test account has the admin role.
**Done when:** signed in as the admin test account, every page opens from the navigation, and a record made in {main table} is still there after a refresh.

## Screens and controls
```ts
function AppShell() {
  return {
    // UI: {regions, positions, sizes at 1440 / 768 / 375, what scrolls, what's fixed}
    navigation: [ /* every item in order; items for screens not built yet: visible but inactive */ ],
  };
}
/** Page: /dev-login. Public. DEV ONLY: remove before publishing. */
function PageDevLogin() {
  return { /* email + password sign-in, or one "Dev login" button per role; seeded accounts dev-{role}@example.test with a known password */ };
}
```

## Workflows
```ts
/** Action: seed the DEV ONLY test accounts, one per role, and give dev-admin@example.test the {Admin} role (new accounts start with no roles). */
function seedTestAccounts(): void { /* 1. … 2. … */ }
```

## Why it's built this way
- Theme values, not raw values, because every later screen must follow one look and switch with it.
- Table Security now, because every later screen relies on who may see what.
- The DEV ONLY login, because Scram's AI can't sign in with Google while testing.
- {Other key decisions from the research and the user's answers.}

## Scope
- The theme · every table with Table Security and real create / read / update / delete · the settings · every page and its route · the app shell at three sizes · the current user and roles · the DEV ONLY login and test accounts.

## Out of scope
- No screen content, no features, no sign-in screens beyond the DEV ONLY login. Navigation to screens not built yet: visible but inactive, never a fake screen.

## Needs the user
- Give your own account the {Admin} role in Scram (More → Users), since new accounts start with no roles.
- {Google sign-in set-up, if used: in Scram, More → Users → Add Provider → Google, copy the Dev and Live callback URLs; in Google Cloud Console create an OAuth 2.0 Client ID (Web application) with both as redirect URIs; paste the Client ID and Secret back into Scram's Users panel.}

## Testing checklist
- [ ] Each table: a record created, read back, changed and deleted, by really doing it; still there after a refresh.
- [ ] Every page opens from the navigation; inactive items really do nothing.
- [ ] The shell is right at desktop; tablet and mobile at the end of this step.
- [ ] Each test account signs in with the DEV ONLY login; the admin one reaches the admin pages.
- [ ] Nothing in this step is hardcoded.

## Quick check in Run mode (required)
{the standard section}
~~~

## Template: a feature step

~~~markdown
# Step {n} of {N}: {Title}

## Before this step
- Your questions from step {n-1}: {question} → {answer}.
- Fix first: {anything step {n-1}'s read-back showed wasn't right}.

## Context
- Project: {App name}, {one line}.
- How it's built: {tables, roles, sign-in, as settled in Setup and as built since}.
- Index: tables {names}; pages {names and paths}; shared components {names}; the ONE action for each kind of record: {names}.
- Design: VIBE: {…}. CONCEPT: {…}. Use the project theme for everything; nothing hard-coded; shapes, the signature element, motion and voice follow the concept.
- What must stay great (★): {the best-of items, one line each}.
- Rules (everywhere): {each app-wide rule, one line}.
- How to read this file: {the conventions line}
- Already built (Steps 0–{n-1}): {ledger}
- Everything earlier steps built (theme, database + security, routes, components) is already in this Scram project: look things up there, don't re-create them.

## Relevant details
```ts
interface {Record} { /* only the fields this step reads or writes, as built */ }
enum {Choice} { … }
```

## Objective
{What this feature is for.}
Done means:
- {Outcome, from a user's point of view, end to end.}
**Done when:** {one end-to-end check in the running app, as a user: say whose screen it's on when it isn't the admin's ("as a customer, on her own device"), logged out where the page is public; "and no placeholder is left" when this step replaces one}.

## Screens and controls
```ts
/** Page: {path}. {who may open it} */
function Page{Name}() {
  return {
    // UI: {layout, in reading order; the tablet style for 768 and below}
    {control}: { /* label, variant, states, what it does (which action), the exact words for empty, error and loading */ },
    // Why: {the reason for what isn't obvious}
  };
}
```

## Workflows
```ts
/** Action: the ONLY way {a record} is {created / changed}. Used by {where}. */
function {action}({inputs}): {result} {
  // 1. {checks, with the exact message when they fail}
  // 2. {what it writes, in one transaction where writes must succeed together}
  // 3. {what the page shows afterwards}
  // On failure: {what the user sees}
}
// SELF-TESTS (run each, report the result):
// {pureFunction}({input}) → {expected output}
```

## Why it's built this way
- {Decision}: {reason}. {★ items: what users love about it.}

## Scope
- {What this step builds.}

## Out of scope
- {Nearby things a later step owns; inactive placeholders instead, if the layout needs them.}

{If this step adds a rule that holds everywhere:}
## Where the new rule applies
- {Each existing screen and workflow it affects, and what changes there.}

## Testing checklist
- [ ] As a user, I can {…} and then {…}.
- [ ] {Empty or invalid input}: {the exact message shows and nothing is saved}.
- [ ] {The result shows correctly everywhere else that data appears.}
- [ ] Nothing in this step is hardcoded.

## Quick check in Run mode (required)
{the standard section}
~~~

## Template: the final regression

~~~markdown
# Step {N} of {N}: Final check of {App name}

## Context
{the core context, with every step in the ledger}

## Objective
No new features. One end-to-end pass over the whole app, to catch what only shows now that everything coexists.
Done means:
- Every core feature works end to end, together, with real data.
- Every ★ item is there and works as described.
**Done when:** {the app's main journey, start to finish, as a new user would do it}.

## Scope
Go through the core features again, looking for:
- a later feature that broke an earlier one;
- two features that disagree about the same data;
- a workflow that passed on its own but fails now (shared data, more data, timing);
- a ★ item that was simplified along the way;
- any hardcoded value left anywhere;
- any state that can't really be reached.

## Out of scope
- New features or redesigns. Fix only what's broken.

## Testing checklist
- [ ] Each core feature, end to end, once.
- [ ] Each ★ item, by hand, as described.
- [ ] One piece of shared data checked everywhere it appears.
- [ ] The main screens at desktop, tablet and mobile.
- [ ] Nothing in the app is hardcoded.

## Quick check in Run mode (required)
{the standard section}
~~~
