---
name: scram-ask-questions
description: Ask the user the right questions for a Scram build: a welcome and the essential questions, the build and design decisions, and what only they can provide; then write a plain briefing.
---

# Asking the user the right questions

Good questions at the right moments are what make a build come out the way the user pictured it.
Too few and you guess wrong; too many and the user drowns. This skill covers the moments to ask,
what to ask, how to ask it, how to record the answers, and the briefing that closes the research.

The user's answers are **decisions**: they override your defaults, the scouting, the specs and
the step files, for the rest of the run.

## Moment 1: at the start (a welcome and the essential questions)

Before scouting or planning anything bigger than a small change, send **one message**: a short,
friendly welcome, then only the essential questions, each with your recommendation
([references/run-instructions.md](references/run-instructions.md) has the wording and the defaults):
1. **What would you like me to build?**
2. **Shall I research {two to four products, by name} first?** Name the best-known products like
   theirs yourself (or the site they gave).
3. **Shall I show you the plan for your approval first, or go straight into building?**

On first use, if the Scram Recreate skills aren't saved, add: **Shall I save Scram Recreate to
your skills?** Leave out anything they've already answered. Everything else takes the defaults
(look only, the core features, about 20 kinds of screen) unless they say otherwise. Write their
answers into the run's `run.md` under **The user's instructions**, and turn any "leave out" areas
into address fragments to avoid while scouting (for example `/premium`, `/i/grok`).

## Moment 2: after the research, before planning (the decisions)

**If they chose to go straight into building**, don't ask these: decide each with your
recommendation, tell the user in a few lines what you chose, and carry on. **If they chose plan
approval**, send one message with two groups, design first:

1. **The design questions** (always three, exactly as in [references/design-questions.md](references/design-questions.md)): the
   vibe, how bold, any must-haves or no-gos for the look. In a category run, ask these earlier,
   after the products are studied and before the design tribunal, so its blueprint follows them.
2. **The build questions**: only the decisions that change **how** it's built and that you can't
   sensibly decide yourself from the research, the user's instructions and what Scram can do
   ([references/build-questions.md](references/build-questions.md)). Every uncertainty you noted while scouting comes first.
   Usually 3 to 7, at most 10; none at all is fine.

Every question has 2 to 4 short options with one marked **(recommended)**, and one line on what it
changes. Present them as [references/asking-and-recording.md](references/asking-and-recording.md) shows, then **wait**. Anything the
user doesn't answer gets your recommendation; "you decide" means all recommendations.

## Moment 3: before building (what only the user can provide)

When the plan is ready, list what the build needs that only the user can provide: a third-party
account or API key (payments, email, maps), a sign-in provider set up in Scram, their logo or real
content, a domain. If there's anything, ask once, with your recommendation, whether they'd like
to deal with it **before** the build, **during** it (you pause at the step that needs it and walk
them through it) or **after** it (you build with clearly marked stand-ins, then wire each one up
together at the end). Record the answer in `run.md`. If there's nothing, don't ask.

## Moment 4: during the build (only what needs a person)

While Scram's AI builds, you answer its questions yourself, decisively, from the plan and the
decisions. Go to the user only for what a person must do or decide:
- Scram is out of credits or at a usage limit;
- a key, account or setting only they can provide (a payment provider, an email provider,
  Google sign-in setup), at the time they chose in Moment 3, or a payment or plan upgrade;
- publishing to Live, deleting a project or data, inviting people;
- the same blocker after several genuinely different attempts.
Say plainly what they need to do and where, and what you'll do once it's done. Never pause just
because a step is taking long.

## The briefing (after Moment 2)

Write the **research briefing**: a plain-English document for the user on what you looked at,
what you understood, what will be built, what's left out and why, their answers, where Scram's
limits change things, what to double-check, and what happens next ([references/briefing.md](references/briefing.md)).
Save it as `briefing.md` in the run folder (or put it in the chat) and show it. With plan
approval, get their go-ahead or corrections before planning the build; going straight into
building, share it in short and carry on.

## Rules for every question

- Ask only what changes the result. Never ask about trivia, about anything already decided, or
  about things you can decide from the research.
- Make each one answerable in two seconds: one line, plain words, concrete options, a
  recommendation, and why it matters.
- Ask in batches at the moments above, not one at a time through the run.
- Never ask for passwords, card numbers or secret keys in the chat: tell the user where to put
  them themselves (for example Scram's Users settings for a sign-in provider).
- Record every answer ([references/asking-and-recording.md](references/asking-and-recording.md)) and follow it: in the plan, in every
  step file, and in every answer you give Scram's AI.

## What comes next

With the answers and the go-ahead: the design concept (the [`scram-design`](../scram-design/SKILL.md) skill, if you have
it), then the build plan ([`scram-plan-build`](../scram-plan-build/SKILL.md)). [`scram-autopilot`](../scram-autopilot/SKILL.md) runs the whole sequence.



## Version

Scram Recreate version 1.4.1. Once per conversation, before you start, check for a newer version:
open [the Scram Recreate page](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md) and compare its "Current version". If it's newer,
offer to update in one line ("A newer version of Scram Recreate is out (…; you have 1.4.1). Shall
I update it?"), and on a yes follow that page's "Saving or updating the skills". If you can't open
the page, carry on.
