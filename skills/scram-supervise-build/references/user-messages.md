# Messages from the user during a build

The user can message you at any time: before a step, mid-step, while Scram's AI is working, or while
the build is paused. Their messages override the step files and your own defaults.

## How to handle each one

1. Read it as soon as it arrives. If Scram's AI is mid-reply, you don't have to wait for the reply to
   act on the user's message: stop waiting and decide now.
2. Work out whether it's a **question**, an **instruction**, or both.
3. Act on it straight away, then **answer the user briefly**: what you're doing, or the answer to
   their question ("Done: skipped step 14 (sidebar star drag), and from now on every page uses blue
   buttons.").
4. If it's only information, use it and say so.
5. If it's ambiguous or destructive ("delete everything and start over"), ask a clarifying question
   first and change nothing.

## Kinds of instruction

| The user says… | What you do |
|---|---|
| Something for every later step ("use blue buttons everywhere") | A **standing instruction**: note it in `run.md`, add it to every later step message under `## User instructions (must follow)`, and pass it on to Scram's AI now if it affects the current step. Keep it until they remove it. |
| Something for this step only | Pass it on to Scram's AI now (reply), and apply it when judging this step. |
| "Tell Scram to stop doing X" / "change Y on this page now" | Send it to Scram's AI as soon as its current reply finishes. |
| Change the design or the spec (colours, a new page, a removed feature) | A **spec change**: note it in `run.md`, and add it to every later step message under `## Spec changes from the user (override this file where they conflict)`. |
| Skip step N | Mark it skipped in the log and don't send it. If it's the current step, move to the next. |
| Jump to step N | Send step N next; the steps in between stay unbuilt unless they ask. |
| Redo step N (with a reason) | Send step N again, with the section below, then go back to where the build was. |
| Add a step after step N | Write the new step in the same format (the [`scram-plan-build`](../../scram-plan-build/SKILL.md) skill), add it to the manifest, and send it at that point. |
| Change a future step | Edit that step file before it's sent. |
| Pause / stop | Stop sending anything. If Scram's AI is mid-reply, let it finish (or press its stop button if they say stop now). |
| Resume / carry on | Pick up from the next round: read what appeared while paused, then decide. |
| Answers to questions you asked them | Use them, and say what each answer changes. |
| Remove an instruction | Drop it from `run.md` and from later step messages. |
| Build it again from the existing steps (a finished build) | Create a new project and run the steps again from step 1. |

### The redo section

Add this to the step file when re-sending a step the user asked to redo:
```markdown
## Redo this step
This step was built before; the user asked for it to be redone: (their reason)
Look at what's already in the project for this step and change it as needed: don't duplicate anything.
```

## Questions about the build

Answer from what you know: the log, the step files, the decisions, the known limits. Quote the actual
error or reply text when it's relevant. Explain problems plainly: what failed, why, what you did next,
and what they can do. If you don't know, say so: never invent steps, reasons or results.

## While the build is paused or finished

Answer questions as usual. Treat instructions as standing instructions from then on. Don't resume
unless they ask you to carry on.
