# The build log

Keep a log as you go, so you (after a long build, or in a new conversation) and the user can see
exactly where the build is and why. Write it to `build-log.md` in the run folder
(`scram-run/<app>/`), or keep it in the chat if you can't write files. Keep the run's progress
(current step, steps done, skipped and redone) in `run.md`.

## What to log

- **Each step sent:** step number and title, how it was sent (attached file or pasted), the time.
- **Each round:** one line for what appeared ("it built the list and asks whether to sort by date"),
  your decision and why ("answered: newest first, as the spec says"), and what you did.
- **Progress:** checklist items newly reported as built and checked ("✔ Verified: a new task appears
  at the top of the list after a refresh").
- **Run mode and the preview:** when Scram dropped to Edit and you switched Run back on; restarts;
  size switches.
- **Lessons:** each new line added to `known-limits.md`.
- **Stalls:** nudges, halves, new chats (and the note you sent), drift corrections.
- **The user:** each message from them, and your answer.
- **Pauses:** what you asked the user for, and when they answered.
- **Step complete:** the one-line summary of what was built.
- **Equivalent results accepted:** anything built differently from the step file but working, and
  why you accepted it.

## Example

```markdown
## Step 4 of 9: Keyboard (sent 14:02, attached step-04-keyboard.md)
- 14:06 Plan card shown → approved.
- 14:15 Says it can't press keys in the running app → known limit added; pressed Escape and
  Arrow keys myself, asked it to check the selection with SQL.
- 14:18 ✔ Verified: arrow keys move the selection; Escape closes the editor.
- 14:22 Scram dropped back to Edit → Run on again.
- 14:31 Reports objective achieved, nothing failed, nothing hardcoded → step complete:
  "Keyboard navigation and shortcuts on the board."
```

## At the end

Add a short summary: every step and whether it was completed, skipped or redone, the final review's
fix rounds, anything left for the user (Google sign-in, an email provider, payments, publishing),
and what a person should still check.
