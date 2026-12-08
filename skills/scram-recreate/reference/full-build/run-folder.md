# The run folder

If you can write files, keep everything for a run in `scram-run/<app-slug>/` (in the user's
working folder, or wherever your files go), so the run survives a long build, a new session or a
break, and the user can read any part of it. Without files, keep the same things in the chat and
re-state the essentials (instructions, decisions, where the build is) whenever you resume.

```
scram-run/<app-slug>/
  run.md                 the run's state (below): read it first when resuming
  knowledge.md           what you already knew about the product, checked against the site
  best-of.md             what makes the product great, ranked, and how each is kept
  specs/<nn>-<kind>.md   one screen spec per kind of screen
                         (category runs: specs/<product>-<nn>-<kind>.md)
  open-questions.md      uncertainties noted while scouting
  questions.md           the questions asked, options, and answers
  briefing.md            the research briefing for the user
  design-concept.md      VIBE, CONCEPT, theme tokens and the rest
  digests/<product>.md   one digest per product studied (category runs)
  tribunal.md            the tribunal's working notes (category runs)
  blueprint.md           the tribunal's final blueprint (category runs)
  steps/manifest.md      every step, one line each
  steps/step-<nn>-<slug>.md
  build-log.md           one block per step: rounds, what was sent, the outcome
  known-limits.md        what Scram's AI said it can't do, and what to do instead
  review.md              each final-review pass: findings and fixes
```

## run.md

```markdown
# Run: {app name} ({what it's built from})

**Status:** {stage and where exactly, e.g. "Build: step 4 of 11 (Board view), round 3"} · updated {date time}
**Scram project:** {editor address} · Run mode on · preview {size}

## The user's instructions
(from the start-of-run questions; newest additions last)

## Scope
- Product: {one line}
- Build: {core features, most important first}
- Skip: {features, with why}; avoid addresses containing: {fragments}

## Decisions
(question → answer; "(recommended, not answered)" where it defaulted)

## Changes from the user
(dated, newest last: standing instructions, spec changes, skipped/redone/added steps)

## Progress
- Step 0 (Setup): done {date}
- Step 1 (Sign-in and accounts): done {date}
- Step 2 (Board view): in progress, round 3
- …
```

## Resuming a run

1. Read `run.md`, then the current step's file and the end of `build-log.md`.
2. Tell the user in two lines where it stands and what you'll do next.
3. Open the Scram project's editor address; make sure you're on a page view with Run on.
4. Read the end of Scram's AI chat to see what it did since the last log entry, then continue the
   supervision of the current step (don't re-send the step unless the chat was lost; if you do,
   start a new chat and say what's already built).
