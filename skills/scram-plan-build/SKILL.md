---
name: scram-plan-build
description: Turn research or a big request into Scram build steps: Setup first, then small steps with an objective, reasons, scope and a quick check, each one an exact work order for Scram's AI.
---

# Planning a Scram build in steps (the handoff)

Given a whole app in one message, Scram's AI tries to hold everything at once: earlier
requirements get dropped or half-built, testing is put off, and by the time something's wrong
it's buried under more features. So the build is cut into **small, self-contained step files**,
given to Scram's AI **one at a time**, each a complete work order that ends with a quick check in
Run mode. This skill writes those step files. It doesn't build anything: if you have the
[`scram-supervise-build`](../scram-supervise-build/SKILL.md) skill, it sends them and drives Scram's AI through them.

## What you start from

Any of these (the more, the better):
- **Screen specs** of a site the user wants to recreate (from the [`scram-scout-site`](../scram-scout-site/SKILL.md) skill:
  `specs/*.md`, each "# Screen Spec: …" with its button manifest and workflows);
- a **blueprint** for a category app (from [`scram-scout-category`](../scram-scout-category/SKILL.md): it is the source of truth and
  overrides any single product);
- the **user's request** and their answers to the open questions (their **decisions** override
  everything else, and so do their instructions about what to focus on or leave out);
- the **best-of list** (`best-of.md` from the research): what makes the product great. Every item
  is built, marked ★ in the steps, in full detail, never as a simpler substitute;
- the **design concept** (from [`scram-design`](../scram-design/SKILL.md): `VIBE:` and `CONCEPT:` lines, theme tokens): the
  source of truth for the look. The specs give layout and behaviour; the concept gives the look.

For one big request with a strict build order that the user wants as a single spec, a staged
TypeScript brief may suit better: [references/briefs-vs-steps.md](references/briefs-vs-steps.md).

## The procedure

1. **Merge the inputs** into one picture of the app ([references/handoff-method.md](references/handoff-method.md), section 1):
   one screen inventory, one set of components, one data model, one workflow per action, one list
   of open questions. Prefer what was observed over what was inferred.
2. **Name the app.** An original name, never the source site's brand, used everywhere.
3. **Plan the order and write the manifest** ([references/handoff-method.md](references/handoff-method.md), sections 2 and 5):
   - **Step 0 is Setup, and only Setup:** the theme, every table with its Table Security, the pages
     and navigation, the app shell at three sizes, the current user and (with social sign-in) the
     DEV ONLY login. No screen content, no features.
   - Then by dependency: sign-in, the shell with real data, one step per screen or small group of
     screens in the order a new user meets them, secondary screens, and a **final regression** step.
   - **Product only:** no steps for marketing, legal, help, careers, ads or pricing/upgrade pages.
     Where the product links to them, an inactive placeholder is enough.
4. **Write the context** once: the short **core** every step carries (app, how it's built, an index
   of tables, pages and shared components, the VIBE and CONCEPT lines), and the detailed
   **reference** (theme tokens with values, every table with its columns and security rules, the
   full navigation map, shared components) that goes into Step 0 in full.
5. **Design the data and actions by the method's rules** ([references/typescript-spec.md](references/typescript-spec.md)): ONE
   action for each kind of change, reused everywhere; append-only history; automatic moves forward
   only; secrets as placeholder settings; full addresses from one `publicBaseUrl`; repeat-safe
   endpoints; the exact words for empty states, errors and the 404 page, and the date format.
6. **Write each step file** in the exact format ([references/step-file.md](references/step-file.md)): Context, Relevant
   details, Objective with "Done means:" and one **Done when:** line, Screens and controls,
   Workflows, Why it's built this way, Scope, Out of scope, Needs the user (if any), Testing
   checklist (at most 6 items), and the standard Quick check section. **The precise parts are
   TypeScript** ([references/typescript-spec.md](references/typescript-spec.md)), following research into briefing Scram's AI:
   tables as `interface`s, dropdowns as `enum`s with their default, settings and status orders as
   `const`s, pages as `Page*` functions with who may open them and `// UI:` layout notes,
   workflows as action functions with numbered steps, and self-tests for pure functions. Comments
   are rules; every step carries a one-line "how to read this file".
7. **Expand every step after Step 0 into an exact work order** ([references/work-order-detail.md](references/work-order-detail.md)):
   every screen, control, field, list and workflow spelled out, with where it is, what it looks like
   in each state, what it does, which workflow runs, what it reads and writes, and **why**.
8. **Check the size of every step** ([references/sizing.md](references/sizing.md)): over about 7,500 characters, or more than
   6 checklist items, split it into 2 or 3 consecutive steps covering exactly the same scope.
9. **Number the steps 0, 1, 2… with no gaps**, add the progress ledger to each step's context, and
   save them (below).
10. **List the things only the user can do** in the manifest: every key, account, provider set-up
    or piece of their own content the build needs, with the step that needs it and the stand-in
    used until it's done. If there are any, ask once whether they'd like to deal with them
    **before** the build, **during** it (you pause at that step) or **after** it (built with
    clearly marked stand-ins, wired up together at the end), and record the answer.
11. **Show the user the manifest** (not the step files). If they chose plan approval, wait for
    their go-ahead; if they chose to go straight into building, share it in short and start.

## Rules that make steps work

- **Every step stands alone.** Never "see step 0" or "as before": Scram's AI may have lost earlier
  chats. The core context, the ledger of what's built, and the details this step uses are in every
  step.
- **Objective first:** what the feature is *for*, then "Done means:" outcomes from a user's point of
  view ("a user writes a post and it appears at the top of their feed and on their profile, and is
  still there after a refresh"). The checklist checks those outcomes end to end.
- **Explain the why.** Real, specific reasons on the key behaviours ("confirms first because it
  can't be undone", "refreshes itself every 5 seconds, because Scram has no live push"), taken from the research,
  the user's decisions and Scram's limits. Never generic ("for a better user experience").
- **Small steps:** one screen or one workflow per step, at most 6 checklist items. More, smaller
  steps beat fewer big ones. A complex screen gets an arc ("3a: list + add", "3b: edit + delete").
- **Light testing per step, thorough at the end:** each step's checklist is a few quick checks of its
  outcomes; the standard Quick check section asks for one pass and a short report. The final
  regression step and the hands-on final review catch the rest.
- **Testable sign-in:** with Google or other social sign-in, the sign-in step also builds the DEV ONLY
  email and password login (one test account per role), and its "Needs the user" section says how
  the user sets up the provider.
- **Rules that apply everywhere** are listed in every step's context, and a step that adds one also
  applies it to every existing screen and workflow it affects (named in the step).
- **Say whose screen a check is on** when it isn't the admin's (a customer on her own device, a
  guest, a public visitor), and **no placeholder left** when a step replaces a "coming soon" page.
- **Keep the best of it:** the context core lists the best-of items in one line each; every step
  that builds one marks it **★**, spells out every state and detail of how it feels, and says in
  its "Why" what users love about it. The final regression step checks each ★ item by hand.
- **Keep the interaction model:** where the research or blueprint says something is dragged, edited
  in place, previewed live or has shortcuts, the steps build exactly that, with every state. Never a
  simpler substitute unless Scram's AI reports it can't.
- **The look comes from the design concept:** its tokens go into the theme in Step 0; every step's
  screens say how they use the shape language, signature element and voice. Nothing hard-coded.
- **No waffle:** keep every requirement, cut repetition and filler. Short bullets, plain headings.
- **Personal data** from the research becomes realistic placeholders; no copied branding, copy or
  images from the original.

## While the build runs

- **Before each step** is sent, review it against what has really been built (As built, the pages
  and addresses that exist, how things were done) and change what no longer fits. Then its "##
  Before this step" section (from Step 1 on) gets the answers to the questions Scram's AI asked at
  the end of the last step, and any fixes to make first.
- **After each step**, its read-back is recorded under `## As built` at the end of its file. As
  built wins over the plan: adjust later steps' "Relevant details" to it before sending them.
  (The [`scram-supervise-build`](../scram-supervise-build/SKILL.md) skill does both.)

## Where the steps go

If you can write files: `scram-run/<app-slug>/steps/manifest.md` and
`scram-run/<app-slug>/steps/step-<nn>-<slug>.md` (for example `step-03-order-history.md`), next to
the run's `specs/`, `design-concept.md` and `run.md`. Otherwise keep them in the conversation, in
order. When the user changes something mid-build (a spec change, a new step, a step to redo),
update the affected future step files, and note it in the run's `run.md`.



## Version

Scram Recreate version 1.4.1. Once per conversation, before you start, check for a newer version:
open [the Scram Recreate page](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md) and compare its "Current version". If it's newer,
offer to update in one line ("A newer version of Scram Recreate is out (…; you have 1.4.1). Shall
I update it?"), and on a yes follow that page's "Saving or updating the skills". If you can't open
the page, carry on.
