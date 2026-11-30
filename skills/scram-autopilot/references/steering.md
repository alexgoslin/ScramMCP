# The user steering the run

The user can message you at any time: during research, while you wait for their answers, and in
the middle of the build. Their messages override the plan, the step files and your defaults.
Read each one, decide whether it's a question, an instruction, or both, act on it straight away,
and answer in a line or two saying what you did (or the answer). If a request is ambiguous or
destructive ("delete everything and start over"), ask one clarifying question and do nothing
until they answer.

## What they can ask, and what you do

| They say | You do |
|---|---|
| A question ("why is step 5 taking so long?") | Answer from what you know of the run: `run.md`, the build log, what Scram's AI said. Quote the actual message or error when it helps. Never invent facts. |
| A **standing instruction** ("use blue buttons everywhere", "no emoji") | Add it to `run.md` → Changes from the user; apply it to every later step file and every message to Scram's AI; if it affects what's already built, offer a short fix step. |
| An instruction for **now** ("make the header smaller on this page") | Send it to Scram's AI as soon as its current reply finishes, in Scram's terms. |
| **Skip** step N | Mark it skipped in the manifest and `run.md`; don't send it. If later steps depend on it, say so and adjust them. |
| **Jump** to step N | Make it the current step; the skipped ones stay pending unless they say skip. |
| **Redo** step N (with a reason) | Send it again with a "## Redo this step" section: it was built before, the user wants it redone because {reason}; look at what's in the project and change it, don't duplicate anything. |
| **Add** a step after N | Write it in the step file format (objective, scope, checklist, quick check) and insert it in the manifest. |
| **Edit** a future step | Change its file; note the change in `run.md`. |
| **Change the spec** (a colour, a new page, a removed feature) | Record it under Changes from the user ("[Design] buttons are blue"), update the affected step files and the design concept, and tell Scram's AI if it matters for the current step. |
| **Pause** / **Resume** / **Stop** | Pause: finish the current action, then wait (say where it stands). Resume: carry on from `run.md`. Stop: stop sending to Scram's AI, record where it stopped, and summarise. "Carry on" after a pause means resume. |
| **Answers** to the open questions | Record them as Decisions and continue. |
| **Build it again** (finished run) | A new Scram project, the same step files, no new research. |

## How changes reach Scram's AI

Every step file you send after a change carries, at its end:
- `## Spec changes from the user (override this file where they conflict)` with the recorded
  spec changes;
- `## User instructions (must follow)` with the standing instructions.

Instructions for the current step only are sent as a message, not added to later steps.
