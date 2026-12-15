# The handoff method in full

How to cut the research (or a big request) into an ordered stack of small, verifiable work orders
for Scram's AI. You are not building here: you're deciding how to split the work, and writing each
piece out in full.

## 1. Merge the inputs into one picture

Screen specs arrive one per screen type. Before planning, merge them as if they were one spec:
- **Screens:** union the screen inventories (section 1 of each spec).
- **Look:** deduplicate the design notes and components (sections 3 and 4). The look itself comes
  from the design concept when there is one, never from the original site's styling.
- **Data and architecture:** merge the theorised backends (section 9) into one coherent data model:
  one list of tables with their fields, relationships and who may see and change what. Resolve
  conflicts; prefer observed over inferred.
- **Workflows:** one entry per action (section 10), even if several screens trigger it.
- **Button manifests:** every button marked "build" is in some step; "skip" buttons are left out, or
  become a visibly inactive placeholder where the layout needs one.
- **Open questions:** combine them (sections 8 and 12). Anything still open that changes how it's
  built goes to the user before you finish the plan (if you have the [`scram-ask-questions`](../../scram-ask-questions/SKILL.md) skill,
  use it); the rest you decide sensibly and record as a decision.

The user's instructions override the specs: create no steps for areas they said to ignore, even if
a spec mentions them, and follow their focus and naming preferences. Their answers to the open
questions are **decisions**: follow them in every step.

**A category app:** the blueprint is the source of truth (it overrides any single product): build
exactly the features, screens, data model, workflows and interaction model it decides, modelled on
the products it names. Where it says something is dragged, edited in place, previewed live or has
keyboard shortcuts, the steps build exactly that, with every state, never menus or Move up / Move
down buttons instead. Build its core experience early, so later steps build on it. The product
digests give detail and reasons.

**Product focus:** build the product, not the company around it. No steps for business, corporate,
marketing, legal, help or monetisation areas (about, careers, press, advertising or business tools,
help centre, developer docs, privacy / terms / cookie pages, premium / pricing upsells, app
downloads). Where the product's UI links to them, the step renders the link as a visibly inactive
placeholder.

**Phrase everything in Scram's terms:** the theme, tables with Table Security, workflows, roles, the
File Store, Run mode. Recreate the structure and behaviour, not the brand: use the new app name everywhere.

## 2. Decide the order (the build sequence)

1. **Step 0 is always Setup, and only Setup.** It is the bedrock every other step builds on, and
   nothing in it is re-argued later:
   - the theme, as real theme values (colours, fonts, type scale, radii, spacing) from the design
     concept: components use theme roles, never raw values;
   - every table from the merged data model, with its fields, relationships and Table Security
     rules, and real create / read / update / delete for each (verified, not stubbed);
   - the pages and navigation (routes), matching the map;
   - the app shell's layout: its regions (navigation, sidebars, main area) present and correctly
     sized at desktop 1440, tablet 768 and mobile 375, with no screen content yet;
   - who the users are: a "current user" from the start, the roles, and (if the app uses social
     sign-in, or to test signed-in screens) the DEV ONLY email and password login with one test
     account per role.
   No screen content and no individual features. Navigation to screens not built yet is visible but
   inactive, never a fake screen.
2. **Then order by dependency, not convenience.** From the data model and workflows, work out what's
   load-bearing: sign-in before anything gated by it; the core data before the screens that list,
   filter or edit it; a shared component before the first screen that relies on it. A default that
   works for most apps:
   - Step 0: Setup
   - Step 1: sign-in and accounts (sign up, sign in, sign out, signed-in vs signed-out states), if
     the app has them
   - Step 2: the main shell (navigation, layout regions) wired to real data, without the complex
     workflows inside it yet
   - Step 3 onwards: one step per screen or tightly related group of screens, in the order a new
     user meets them, each adding that screen's components and workflows on the stable shell
   - later: secondary screens, dialogs, settings, anything lower priority
   - last: the **final regression** step (section 6)
3. **Keep steps small:** one screen or one workflow per step, at most 6 checklist items. A screen
   with a lot of workflow complexity (a chat view with send, edit, delete, react, upload, threads)
   gets its own arc of steps ("3a: message list + send", "3b: edit, delete, react",
   "3c: attachments"), never one crammed step.

Write the sequence down first: it becomes the manifest (section 5).

## 3. The context: core and reference

This compensates for Scram's AI losing the thread as a build gets longer. Write it once, in two
parts:

**The core** (short, always needed; goes into every step under `## Context`):
- the project: the app's name, what it is and who it's for, in one line;
- how it's built: what Setup settled (the tables, roles, how sign-in works), stated as fact, not
  re-debated;
- an index: every table, page (route) and shared component, **by name only**;
- the design: the `VIBE:` line, the `CONCEPT:` line, and "Use the project theme set up in Setup
  (colours, fonts, type scale, radii, shadows / texture, spacing) for everything; nothing
  hard-coded. Shapes, the signature element, motion and copy voice follow the concept. If a screen
  would look generic (plain white, default blue buttons, plain cards), restyle it to the vibe.";
- what must stay great: the best-of items (★), one line each;
- **the rules that apply everywhere**, one line each ("a device linked from an email counts as that
  customer", "prices show with the currency symbol"): every rule any step adds goes on this list, so
  every later step carries it;
- the "How to read this file" conventions line for the TypeScript parts ([references/typescript-spec.md](typescript-spec.md));
- the progress ledger ([references/step-file.md](step-file.md)) and, from Step 1 on, the "Already in this Scram
  project" line.

No testing standard in the context (each step ends with the standard Quick check section) and no
long history.

**The reference** (detailed, written once, its precise parts in TypeScript: [references/typescript-spec.md](typescript-spec.md)):
- the theme, as the exact theme call (the [`scram-design`](../../scram-design/SKILL.md) skill);
- the full data model: every table as an `interface` (fields, types, rules as comments,
  relationships by id) with its Table Security; every dropdown as an `enum` with its default; every
  status order as a `const`;
- the settings: `publicBaseUrl` (if the app hands out links) and every secret as a placeholder;
- the ONE action that creates or changes each kind of record, by name;
- the full navigation map: every page with its address and who may open it;
- the shared components and their states.

Decide the data and actions by the method's rules ([references/typescript-spec.md](typescript-spec.md)): one way to do
each thing, append-only history, automatic moves forward only, secrets as placeholder settings,
full addresses from `publicBaseUrl`, repeat-safe endpoints.

Step 0 gets the whole reference, because Setup builds all of it (and also seeds the DEV ONLY test
accounts with the admin one holding the admin role, since new accounts start with no roles, and
asks the user to give their own account that role); after that it lives in the Scram
project itself. Every later step gets a `## Relevant details` section restating **only** the parts of
the reference that step uses: the tables (with the columns it reads or writes), routes, components
and tokens it touches. Nothing else.

## 4. Write the steps

Use the format and templates in [references/step-file.md](step-file.md). For every step after Setup:
- **Objective first:** 1 to 3 lines on what the feature is for (the user goal), then "Done means:"
  bullets, each an observable outcome from a user's point of view, then one **Done when:** line:
  a single end-to-end check a person can do in the running app without reading the step. When the
  check is on someone else's screen (a customer on their own device, a guest, a public visitor, a
  role), it says whose. When the step builds a page that had a placeholder, it ends with "and no
  placeholder is left".
- **A new app-wide rule** (a step that adds a rule that should hold everywhere): the step also
  lists every existing screen and workflow the rule affects, and applies it there too; the rule
  joins the "Rules" line in the context of every later step.
- **Scope:** the full, exact specification of what to build, taken from the specs' per-screen detail,
  component states and workflow write-ups for the screens this step covers. This is the one part
  that must be complete, not a summary: expand it into the detailed sections of
  [references/work-order-detail.md](work-order-detail.md) (Screens and controls, Workflows, Why it's built this way), with
  the precise parts in TypeScript ([references/typescript-spec.md](typescript-spec.md)): pages as `Page*` functions,
  workflows as action functions with numbered steps and self-tests.
- **Out of scope:** anything nearby that Scram's AI might build ahead of schedule (a related screen,
  a workflow a later step owns), said plainly; and what, if anything, exists instead as a visibly
  inactive placeholder.
- **Needs the user** (only if any): set-up only the user can do (a provider's keys, an account), with
  exact steps and where. If the user chose to deal with it **after** the build, the step builds
  against a clearly marked stand-in instead (a placeholder setting named `REPLACE_ME_…`, a test
  mode, sample content), says so here, and still passes its quick check.
- **Testing checklist:** at most 6 `- [ ]` items, each a quick, end-to-end check of a "Done means"
  outcome ("As a user, I can … and then …"), ending with "Nothing in this step is hardcoded". No
  edge-case lists, no security or regression sweeps here.
- **The standard Quick check section**, word for word, at the end.

Don't write a gate paragraph ("Do not request the next step until…") or restate the testing rules in
the step: the Quick check section says it once.

## 5. The manifest

A short list of every step in build order, one line each: for you and the user to follow the whole
plan. It is **not** given to Scram's AI: it only ever sees the step in play, plus the progress ledger.

```markdown
# Build plan: {App name}

Steps 0 to {N}

| Step | File | Delivers | Depends on |
|---|---|---|---|
| 0 | step-00-setup.md | Theme, tables + Table Security, pages and navigation, app shell at 3 sizes, current user and DEV ONLY login | — |
| 1 | step-01-{slug}.md | {one line} | 0 |
| 2 | step-02-{slug}.md | {one line} | 0, 1 |
| … | … | … | … |
| {N} | step-{N}-final-regression.md | The whole app end to end, no new features | all |

One step at a time, in order. The next step only after Scram's AI has reported this one's quick
check: objective achieved, anything failed fixed, nothing hardcoded.

## Things only the user can do

Dealing with them: {before the build / during it, at each step / after it}

| What | Needed in step | Until it's done |
|---|---|---|
| {Stripe account and secret key} | {6} | {test mode; checkout shows "Payments not connected yet"} |
| {Google sign-in set up in Scram} | {2} | {the DEV ONLY email login} |
| {Your logo} | {1} | {the app name in the display font} |
```

Leave the "Things only the user can do" section out when there's nothing in it.

If you split steps after writing the manifest ([references/sizing.md](sizing.md)), renumber and rewrite the
manifest so it matches the final order.

## 6. The final regression step

After every feature step, one last step: no new features. One short end-to-end pass over the core
features of the whole app, looking for what only shows once everything coexists:
- a later feature that broke an earlier one;
- two features that disagree about the same data;
- a workflow that passed on its own but fails now (shared data, more data, timing);
- any hardcoded value left anywhere;
- any state that can't really be reached.

After it, the app gets a hands-on review like a picky user (if you have the [`scram-review-app`](../../scram-review-app/SKILL.md)
skill, use it), and one list of fixes.

## Before you call the plan done

- Step 0 holds only the bedrock (theme, tables and security, pages and navigation, shell, users),
  and nothing in it is re-argued later.
- Every step's Context stands alone: no "see step X", no "as established earlier".
- Every step is one screen or one workflow, under about 7,500 characters, with at most 6 checklist
  items.
- Every step starts with its Objective and "Done means:", explains why, and ends with the standard
  Quick check section.
- Every "build" button and every workflow from the research is in some step; nothing from a skipped
  area is.
- A final regression step closes the plan, and the manifest matches the final numbering.
- Scram's AI never sees more than the step in play.
