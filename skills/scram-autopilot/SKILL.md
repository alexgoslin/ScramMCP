---
name: scram-autopilot
description: Build a whole app in Scram from start to finish: scout the sites the user likes, ask them the key questions, design it, plan small steps, supervise Scram's AI, then review the result.
---

# The Scram autopilot: a whole build, start to finish

The full job, in order: learn what the user wants, study the sites they like, ask the decisions
that matter, design the look, plan the build in small steps, set up a Scram project, give Scram's
AI one step at a time and supervise it, then test the finished app and get it fixed. You do all
of it with your own tools: a browser you control (or computer use) for Scram and the sites you
study, web search and page reading, and files if you can create them.

Each stage has its own skill with the details. Use them if you have them (they're named below);
this skill gives the order, the hand-overs and the essentials, so the run works either way.

## Before you start

- **Use it when** the user wants an app built in Scram end to end ("build me something like
  Trello in Scram", "recreate this site's core features for my business", "build my idea, hands-off"). For one small
  change, just ask Scram's AI directly.
- **Confirm once** ([references/start-and-finish.md](references/start-and-finish.md)): what you'll build, the stages, that it uses
  their Scram credits and takes a while, that they need to be logged in to Scram (and to the site
  to study, if it has accounts) in the browser you'll use, and that they can message you at any
  time to steer, pause or stop. Then go.
- **Keep a run folder** if you can write files, `scram-run/<app-slug>/`, and keep `run.md` up to
  date as you go ([references/run-folder.md](references/run-folder.md)). It's how you (or another session) pick a run back up.

## The stages

1. **The run's instructions** ([`scram-ask-questions`](../scram-ask-questions/SKILL.md), moment 1): what to build from, focus and
   leave-outs, who it's for, look-only or full interaction when scouting, how deep, ask or decide.
   One message with defaults. Record in `run.md`.
2. **Research**:
   - one site: [`scram-scout-site`](../scram-scout-site/SKILL.md): first **what you already know** about the product (written down
     before you open it, and checked on the site) and **what makes it great** (a ranked best-of
     list from what you know, what users say and what you see), then the scope (core features to
     build, every best-of item included, what to skip), the exploration loop by kinds of screen,
     the button audit, safe clicking and typing, a screen spec per kind of screen, and open
     questions noted as you go;
   - a category: [`scram-scout-category`](../scram-scout-category/SKILL.md): find the leaders (the user confirms each), scout each
     lightly (what you already know about it first) with its best-of list, a digest each, **then the three design questions** (so the blueprint's look
     follows the user's choice), then the design tribunal and the blueprint;
   - their own idea: skip research; go to the questions with what they described.
3. **The questions** ([`scram-ask-questions`](../scram-ask-questions/SKILL.md), moment 2): the three design questions (already asked
   in a category run), then the open build decisions (scouting uncertainties first; in a category
   run, only what the blueprint left open), each with a recommendation. **Wait for the answers.**
   Record them as **Decisions**.
4. **The briefing and the design**: write the research briefing for the user
   ([`scram-ask-questions`](../scram-ask-questions/SKILL.md)), and the design concept from their design answers ([`scram-design`](../scram-design/SKILL.md):
   VIBE and CONCEPT lines, theme tokens, shape, signature element, motion, voice). Show the
   briefing; get their go-ahead or corrections.
5. **The build plan** ([`scram-plan-build`](../scram-plan-build/SKILL.md)): an original app name; the manifest; Step 0 Setup
   (theme, tables and security, pages and navigation, the app shell, users and a DEV ONLY login)
   then small steps in dependency order, each with its objective, a "Done when" check, the why,
   scope, out of scope, at most 6 checklist items and the standard quick check; the precise parts
   (tables, pages, actions) written in TypeScript, the way research found Scram's AI reads best;
   each expanded into an exact work order; a final regression step. Too-big steps split.
6. **Scram setup** ([`scram-operate`](../scram-operate/SKILL.md)): open Scram's dashboard; the user logs in if needed; **Create
   new project** (never type in "What shall we build today?"); wait for the editor; rename the
   project to the app name (More → click the name → type → Enter); switch Run mode on. Keep
   Scram's tab visible while it builds: Scram pauses its AI when its tab isn't on screen.
7. **The build** ([`scram-supervise-build`](../scram-supervise-build/SKILL.md)): for each step, send the step file (attached as a
   `.md` file with a short pointer, or pasted), then supervise round by round: approve plans,
   answer questions from the plan and decisions, keep Run mode on, switch the preview size when a
   check needs it, nudge when it stops, try another approach when stuck, start a new chat when the
   chat breaks, keep it on the current step, learn its limits, and accept the step when it reports
   the objective met and nothing failing and you've checked its "Done when" line yourself. Record
   its read-back as the step's "As built", and adjust later steps to it. Log each step in `build-log.md`.
8. **The final review** ([`scram-review-app`](../scram-review-app/SKILL.md)): every step built, test the app yourself in Run mode
   like a picky user (every page, its buttons and menus, each target size, the layout check),
   send Scram's AI one fix list as "Final review fixes", supervise it, test again: up to 3 passes.
9. **Finish** ([references/start-and-finish.md](references/start-and-finish.md)): tell the user what was built, what to try first,
   what only they can do (set up Google sign-in, add keys, remove the DEV ONLY login before
   publishing, publish when they're happy), and where the run folder is.

[references/stages.md](references/stages.md) has each stage's inputs, outputs and "done when".

## Throughout

- **The user's instructions and decisions win** over your defaults, the research and the plan.
- **Keep the best of it.** The best-of list (`best-of.md`) travels through every stage: it's in
  the scope, the briefing, the design, every step that builds one (marked ★), the supervision
  (no downgraded substitutes) and the final review.
- **Know what Scram can build, and word things in its terms** ([`scram-build-well`](../scram-build-well/SKILL.md)): its building
  blocks and official limits (no live push, scheduled jobs, charts or maps yet), the testing
  standard (nothing hardcoded), the gotchas that save rounds, and the UI quality rules.
- **The user can steer at any time** ([references/steering.md](references/steering.md)): standing instructions ("use blue
  buttons everywhere"), skip, redo, add or edit a step, change the spec, send something to
  Scram's AI now, pause, resume, stop. Act on it straight away and say what you did.
- **Pause only for a person's job**: logging in, Scram out of credits, keys, accounts or payments
  only they have, publishing, deleting, inviting, or the same blocker after several different
  attempts. Never pause just because a step is long: keep Scram's AI working.
- **Never**: publish to Live, delete projects or data, change billing, invite people, change
  account settings, log out, or open Cookie Preferences in Scram; never ask for passwords; on
  sites you study, look, don't touch (unless the user allowed full interaction in their own
  account), never submit anything, and never copy branding.
- **Short updates**: tell the user when each stage starts and ends, in a line or two, and keep
  `run.md` current.

## Shorter runs

- "Just research it": stages 1 to 4, then stop with the briefing, the specs or blueprint, and
  the design concept.
- "Just plan it": stages 1 to 5, and give the user the step files to use later.
- "Build it again" (a finished or abandoned run): stages 6 to 9 in a new project, from the
  existing step files, with no new research or questions.
- "Carry on": read `run.md`, say where the run stands, and continue from there.
