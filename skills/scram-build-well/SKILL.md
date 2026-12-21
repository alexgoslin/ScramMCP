---
name: scram-build-well
description: Get great results from Scram's AI: what Scram can and can't build, how to word requests and work orders, TypeScript briefs for big builds, testing standards and UI quality rules.
---

# Building well with Scram

Scram (dashboard.buildwithscram.com) builds complete, working web apps: database, pages, logic,
sign-in and file storage. Inside every project is an AI chat: **Scram's AI**, a builder bot that
sees the whole project and builds, changes, fixes and tests it. You build by writing to Scram's AI
in that chat, through your own browser (if you have the [`scram-operate`](../scram-operate/SKILL.md) skill, follow it for
using the editor). This skill is about **what** to ask for and **how** to word it, so Scram's AI
builds the right thing first time.

## The rules that matter most

1. **Work out the product before you write a word to Scram's AI.** Every page, button, form,
   kind of user and thing the app keeps track of (see [references/scram-guide.md](references/scram-guide.md)). Inspired by an
   existing product? Take its structure and features, never its name, logo, copy or exact look.
2. **Plan only what Scram can build.** Check every feature against Scram's official limits
   ([references/platform.md](references/platform.md)): no live push updates, scheduled jobs, charts, maps, fuzzy search,
   database triggers or bulk background jobs. Build the nearest simple version (a timer on the
   screen that refreshes it every few seconds instead of live updates; numbers as cards instead of a
   chart) or leave it out and say why.
   Rich interactions (drag and drop, inline editing, shortcuts, live previews) **are** possible:
   plan them when users expect them. How much work something is never matters: Scram's AI builds.
3. **Size the request, then pick its form** ([references/writing-requests.md](references/writing-requests.md)):
   - a small change (a field, a colour, one bug, one small feature): one plain message;
   - a feature or a whole app: a sequence of small **steps**, one at a time, Setup first (if you
     have the [`scram-plan-build`](../scram-plan-build/SKILL.md) skill, use it to write them);
   - a big request with a strict build order (several tables, pages and integrations), or one the
     user wants as a single spec: a staged **TypeScript brief**, sent one batch at a time
     ([references/typescript-briefs.md](references/typescript-briefs.md), template in [assets/brief-template.ts](assets/brief-template.ts)).
4. **Word it in Scram's terms:** pages, components, workflows, database tables and fields, Table
   Security, roles, the File Store, the theme ([references/platform.md](references/platform.md)). Exact labels, exact
   messages, exact rules. Say *why* behind the important choices: Scram's AI makes better calls
   in the gaps when it knows the intent.
5. **Nothing hardcoded.** Anything that looks like data comes from the database and changes when
   it changes; every colour, font, size and radius comes from the theme. Every button does its
   whole job, not just its first visible step.
6. **Test in Run mode, asked for once.** Each request ends with one quick check in Run mode of
   what it's for, and a short report back. Don't ask again; trust the report unless it shows a
   real gap. A final pass over the whole app comes at the end.
7. **Social sign-in needs a DEV ONLY login.** Scram's AI can't sign in with Google (or any social
   provider) while testing, so the step that builds sign-in also builds an email + password
   developer login with one test account per role, marked "DEV ONLY: remove before publishing".
   Setting up Google itself is the user's job ([references/platform.md](references/platform.md) has the steps).
8. **Follow the UI quality rules** ([references/ui-quality.md](references/ui-quality.md)): one focal point and one primary
   action per screen, theme tokens only, loading / empty / error states, nothing overflowing,
   same-kind components matching, every screen right at desktop, tablet and mobile.

## Working with Scram's AI

- It usually **proposes a plan** and waits. Approve it unless it misses part of the request or adds
  something out of scope; then reply with precise corrections.
- It **asks questions** in forms. Answer them decisively from the request and the research; don't
  push ordinary product or design choices back to the user. Never pick an option like "Open Run
  and test it for me": it can't switch Run mode. Switch Run on yourself and tell it Run is on.
- It sometimes **stops mid-reply**: write "Please continue where you left off."
- **Same problem two rounds running:** ask it to switch component or find another approach, rather
  than forcing the same method.
- **An error shows** (a red cross in Run mode, a failed build, an error banner): take its offer to
  fix it ("let the AI solve it"), or ask it to diagnose it: it can read Server Logs and run SQL
  on the dev database.
- **Not sure where a feature lives?** Ask it: it points you to the right menu.
- **When it says it can't do something, believe it.** It often means its own tools can't (switch
  Run mode, resize the preview, close panels, give real input, read computed styles), not that
  Scram can't. Do that part yourself in the editor, ask for a different check that proves the
  same thing, or move on. Platform facts that save whole rounds: [references/gotchas.md](references/gotchas.md).
- Every message costs the user's Scram credits. Fewer, well-written requests cost less than many
  vague ones followed by corrections.

## Never

- Ask Scram's AI to publish to Live, delete the project or data, change billing, sharing or the
  account, or invite people, unless the user asked for exactly that. Those stay with the user.
- Put secrets (API keys, passwords) in a message. Say a secret is needed, and where it goes; the
  user adds it.
- Type into the dashboard's "What shall we build today?" box: it starts a new project.

## Definition of done

An app (or a step) is done when Scram's AI has **built and tested** it, not when it has built it:
every feature in the plan exists and works, every button does something, every link goes to the
right place, every form validates and shows errors, all data is real, empty / loading / error
states exist, sign-in and roles work (protected pages stay protected), the layout holds at
desktop, tablet (768) and mobile (375), Server Logs show no unexpected errors, and the database
holds what it should. "Scram's AI built it" is not done; "it tested it and it works" is.



## Version

Scram Recreate version 1.4.1. Once per conversation, before you start, check for a newer version:
open [the Scram Recreate page](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md) and compare its "Current version". If it's newer,
offer to update in one line ("A newer version of Scram Recreate is out (…; you have 1.4.1). Shall
I update it?"), and on a yes follow that page's "Saving or updating the skills". If you can't open
the page, carry on.
