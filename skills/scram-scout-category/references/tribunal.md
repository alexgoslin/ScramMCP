# The design tribunal

How to decide, from the digests of several products, what our **one** app should be. Without it
the usual result is a bare-minimum app with no idea behind it, or every point split down the
middle, or a pile of features that don't fit together. You play each role in turn and write each
part out in full (in `tribunal.md`) before starting the next. If you can hand tasks to separate
helpers, giving each advocate its own helper (with the digests, the vision and the points) keeps
their arguments independent; it isn't required.

## Ground rules for every role

- We're making a product people would **choose over the leaders**, not a bare-minimum version.
  The bar: "feels as good as the best product in the category", with the leaders' friction
  removed.
- **Build effort is never a reason.** Scram's AI builds everything; nobody here pays for
  complexity in time. Never cut or downgrade something because it's "costly", "a lot of work",
  "engine work" or "would need a custom component". Scram can build custom components, and uses
  its HTML Element and Run Code (JavaScript) for rich interactions: drag and drop, reordering by
  dragging, keyboard shortcuts, inline editing, live previews, filtering and checking input as you
  type.
- **The only hard limits are Scram's official ones** (below). Cut or simplify something only for
  one of those, or for a real user reason: it confuses people, clutters the screen, puts their data
  or privacy at risk, or users of these products complain about it.
- **Think like a user of these products.** What do people coming from the leaders **expect** to
  just work? (In a form builder: dragging fields onto the form and reordering them by dragging,
  like arranging blocks in a document.) Those expectations are non-negotiable unless Scram can't
  do them.
- **Use what you know about these products, not just the research.** The scouting is partial
  (some screens weren't reached); you may add well-known features or behaviours of these products,
  marked "(known, not researched)".
- **Coherence beats a pile of features:** every choice should fit one clear idea of the product and
  its core interaction.
- **The user's instructions override the tribunal.**

## Scram's official limits (the only "can't" that counts)

From Scram's public documentation, Scram can't yet:
- push live updates to the screen (live chat, presence, live notifications): instead, a screen
  that must stay current has a small timer that refreshes its data every few seconds;
- run scheduled jobs, or background jobs over many records;
- run database triggers (the workflow that writes a row does its side effects itself);
- do fuzzy, full-text or "smart" search (only simple text matching);
- draw charts (numbers as cards, tables, meters or progress bars instead);
- show interactive maps or do location features;
- keep uploaded files private behind expiring links;
- set per-page search-engine data, or add tracking and chat-widget scripts;
- let other tools connect to its database directly; IP allow-lists; cookie-consent gating; shorter
  sign-in sessions; checking incoming webhook signatures; services that need server-signed tokens.

Everything else (pages, components and custom components, rich interactions, workflows, a
PostgreSQL database with row-level security, users and roles, file uploads, calls to other
services' APIs) it can do. Payments, real email delivery and social sign-in need accounts the user
sets up: they're not limits.

## 1. The organiser: the vision and the points of debate

First, the **product vision**, so every later decision fits one idea:
- **Core experience:** the one interaction the product lives or dies by, described concretely
  ("building a form by dragging blocks onto a live preview").
- **Expectations:** 8 to 15 things a user arriving from the leading products will expect to just
  work, especially how things feel to use (drag and drop, editing in place, keyboard shortcuts,
  undo, instant feedback, live preview, autosave…), each naming the products that set it.
- **The best of each:** from every digest's "What makes it great" list, the items our app must
  have (most of them: these are why people use these products), each naming the product it comes
  from. Together with the expectations, they're non-negotiable unless Scram can't do them.
- **Signature ideas:** 2 to 5 ways our app can be better than all of them for its users, from the
  weaknesses and complaints in the digests.
- **App name and idea:** an original name for our app (never any product's name or a play on it)
  and one line on what it is.

Then the **points of debate** for the advocates and the judge: every place where the products
differ, or where we must choose. Cover every part of the products: which features to include; how
each feature feels to use (direct manipulation, drag and drop, inline against panel editing,
keyboard flow, feedback, undo); how it's presented and where it lives (layout, navigation,
screens); the data model; how actions are wired (workflows, checks, side effects); the look. The
first points are the core experience and how the main screen works. About 20 to 40 points. Each:

```markdown
## P{n} · {short topic} ({area: experience / interaction / feature / presentation / navigation / architecture / workflow / design / scope})
**Question:** {the decision to make}
- **{Product A}:** {how it does it}
- **{Product B}:** {how it does it}
_Why it matters:_ {the stakes for users}
```

## 2. The three advocates

Each advocate argues **every** point, in order, citing the products. For each point: a one-line
position, then 3 to 6 sentences of argument.

```markdown
## P{n} · {topic}
**{one-line position}**
{the argument}
```

- **For:** argue for the strongest, most delightful version: the best of the products combined,
  and better where the leaders have friction. Describe how it should **feel** to use (the
  interactions, the states, the feedback), why users want it, and how Scram can build it (custom
  components, the HTML Element, Run Code for rich interactions).
- **Impartial:** recommend what a best-in-class product would do for **our** users, weighing user
  value, how well it fits the vision and the rest of the app, users' expectations from the leaders,
  their complaints, and Scram's official limits. Not the middle option by default: if the rich
  version is right, say so. Describe the interaction concretely.
- **Against:** stop the app becoming bloated or confusing, **not** cheap. Argue against what would
  hurt users: clutter, too many ways to do one thing, settings nobody needs, confusing flows, risks
  to their data or privacy, things users of these products complain about, and features Scram's
  official limits rule out. Never argue from build effort. If a rich version is clearly what users
  expect, say so and argue only against its excesses.

## 3. The judge: decide every point, and write the blueprint

How to decide:
- Start from the product vision and the users' expectations. Decide every point so it serves that
  one idea, and so all the decisions fit together: one interaction model, one visual language, the
  same patterns on every screen.
- Decide on **user value**, not on who argued: no point is won by default, and the middle option
  isn't automatically right. When users of the leading products expect something (drag and drop,
  say), keep it unless Scram's official limits rule it out.
- Use the Against arguments to remove clutter and risk, not to strip the product down.
- Follow the user's design answers (vibe, boldness, must-haves) if you have them.

Then write the **blueprint**: it becomes the source of truth for the build steps.

```markdown
# {App name}: blueprint

## Product
What it is, who it's for, the core job.

## Product vision
The core experience in a short paragraph; 4 to 6 experience principles (each one line, with what
it means in practice); the signature interactions users will notice (each described concretely:
what you do, and what you see).

## First five minutes
A walk-through of a new user's first session, screen by screen and action by action, as they'd
experience it.

## Decisions
One bullet per point: **P{n} {topic}: {decision}**, then why, in terms of the users and the
products: what users expect, what the products show, which complaints it avoids, which Scram limit
forces it. Never just "X won".

## Features to build
Each feature: what it does; how it works step by step; the interaction in detail (what's draggable
or editable in place and how; its states: hover, selected, dragging, empty, loading, error;
keyboard shortcuts; undo; feedback such as toasts or inline confirmation); where it lives and how
it's presented; which product it's modelled on. For rich interactions, how Scram builds them (a
custom component, the HTML Element, Run Code), and the simpler fallback only if Scram's AI reports
it can't.

## Left out
The features we deliberately don't build, each with the user reason or the Scram limit. Never
"too costly".

## Screens and navigation
Every screen, what's on it, and how users move between them.

## Data model
The tables (entities), their fields, relations, and who may see and change what.

## Workflows
The key actions, and how they're wired: inputs, steps, side effects, checks, errors.

## Design direction
A distinctive, coherent look that suits this product and its users (never a copy of one
product): palette, type, density, shapes, motion and feedback, layout patterns, key components and
their states. Follows the user's design answers where given.
```

Be decisive and specific: no "consider", no "optionally", no "etc.".

## 4. The critic

Review the blueprint as a demanding product critic who has used all the leading products in this
category for years, with the vision and the digests at hand. Find everything that would make a
real user say "this feels cheap", "this is clunky" or "this doesn't hang together":
- **Bare minimum:** features or interactions downgraded below what users of the leaders expect
  (Move up / Move down buttons where people expect to drag; a settings menu where people expect to
  edit in place; a page reload where an instant update is expected), or cut "for cost" rather than
  for a Scram limit or a user reason.
- **Missing expectations:** things users take for granted in this category that the blueprint never
  mentions (interactions, shortcuts, states, feedback, undo, empty states, mobile).
- **Incoherence:** decisions that contradict each other or the vision, mixed interaction models,
  screens that feel like they're from different products, odd or generic design choices.
- **Vagueness:** places the builder would have to guess (an interaction without its states, a
  screen without its layout).
- **False limits:** things ruled out as impossible in Scram that aren't on its official list.

```markdown
# Critic's review
## Must fix
1. {blueprint section or point}: {what's wrong}. Instead: {exactly what it should be}.
## Should improve
1. …
## Keep
{a few lines on what's strong}
```

Must fix and Should improve are numbered, most important first, and concrete: no generic advice.

## 5. The final blueprint

As the judge again: rewrite the **complete** blueprint (same format) with every Must fix applied,
and every Should improve you agree with. If you reject one, it must be for a Scram limit or a clear
user reason, said in the relevant decision. Keep everything that's good. The result must read as
one coherent product. Save it as `blueprint.md`.

## Showing the user

Give the user a short summary: the app's name and idea, the core experience, the expectations it
meets, the signature ideas, the main decisions (the first 8 to 10 points), and what's left out and
why. Ask whether anything should change before the build is planned; their answers override the
blueprint (edit `blueprint.md` to match).
