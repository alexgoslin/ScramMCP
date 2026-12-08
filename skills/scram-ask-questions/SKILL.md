---
name: scram-ask-questions
description: Ask the user the right questions before building in Scram: focus and limits, open build decisions with recommended answers, and the design vibe; then write them a plain briefing.
---

# Asking the user the right questions

Good questions at the right moments are what make a build come out the way the user pictured it.
Too few and you guess wrong; too many and the user drowns. This skill covers the three moments to
ask, what to ask, how to ask it, how to record the answers, and the briefing that closes the
research.

The user's answers are **decisions**: they override your defaults, the scouting, the specs and
the step files, for the rest of the run.

## Moment 1: at the start (the run's instructions)

Before scouting or planning anything bigger than a small change, ask in **one message**
([references/run-instructions.md](references/run-instructions.md) has the full list and the defaults):
- what to build from: a site they like (its address), a kind of app (a category), or their own idea;
- what to focus on, and what to leave out (areas, features, pages: "ignore the AI assistant and
  anything Premium");
- who the app is for, and anything it must or must not do;
- for scouting: are they logged in to that site in the browser you'll use, may you click things
  that change data in their own account (likes, follows, toggles) or only look, and how deep
  (a quick look at the core, or about 20 screens);
- whether they want to answer questions as you go or have you decide (they can always change
  their mind).

Offer the defaults so they can just say "go": look-only, the core features, about 20 screens, ask
before planning. Write their answers into the run's `run.md` under **The user's instructions**,
and turn "leave out" areas into address fragments to avoid while scouting (for example
`/premium`, `/i/grok`).

## Moment 2: after the research, before planning (the decisions)

One message with two groups, design first:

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

## Moment 3: during the build (only what needs a person)

While Scram's AI builds, you answer its questions yourself, decisively, from the plan and the
decisions. Go to the user only for what a person must do or decide:
- Scram is out of credits or at a usage limit;
- a key, password, account or setting only they can provide (a payment provider, an email
  provider, Google sign-in setup), or a payment or plan upgrade;
- publishing to Live, deleting a project or data, inviting people;
- the same blocker after several genuinely different attempts.
Say plainly what they need to do and where, and what you'll do once it's done. Never pause just
because a step is taking long.

## The briefing (after Moment 2)

Write the **research briefing**: a plain-English document for the user on what you looked at,
what you understood, what will be built, what's left out and why, their answers, where Scram's
limits change things, what to double-check, and what happens next ([references/briefing.md](references/briefing.md)).
Save it as `briefing.md` in the run folder (or put it in the chat), show it, and get their
go-ahead or corrections before planning the build.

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
