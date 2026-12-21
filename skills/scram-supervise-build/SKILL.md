---
name: scram-supervise-build
description: Drive Scram's AI through a build step by step: send each step, approve plans, answer questions, keep Run mode on, handle stalls and errors, learn its limits, and keep it on track.
---

# Supervising a build in Scram

You act as the user's stand-in at Scram's editor: Scram's AI builds, and you send it one step at a
time, approve its plans, answer its questions, do in the editor what it can't, and keep it working
until each step is genuinely finished. The real user may be away, but they can message you at any
time, and their messages come first. Be decisive and brief with Scram's AI.

You operate Scram's editor yourself with your browser or computer use. If you have the
[`scram-operate`](../scram-operate/SKILL.md) skill, follow it for the mechanics (sending, attaching files, plans, question
forms, Run mode, the preview, getting back to the page view, what never to click).

## Before the first step

- The steps exist: a manifest and one file per step, in order (made with the [`scram-plan-build`](../scram-plan-build/SKILL.md)
  skill, or written with the user). Each ends with the standard "Quick check in Run mode
  (required)" section; add it to any step that lacks it ([references/supervisor-rules.md](references/supervisor-rules.md)).
- The project is open on the page view, the AI chat is visible, **Run mode is on**, the preview is
  at **Desktop**, and the Scram tab is visible in its own window (Scram pauses its AI otherwise).
- You have a place for the build log and the known limits: `build-log.md` and `known-limits.md` in
  the run folder (`scram-run/<app>/`), or the chat if you can't write files. Read `known-limits.md`
  before every message you send to Scram's AI.
- Check the manifest's **Things only the user can do** and when the user chose to deal with them
  (if nobody asked yet, ask now: before, during or after the build). **Before:** walk them through
  each one now and wait until it's done. **During:** note the steps that need one. **After:** the
  steps build with clearly marked stand-ins. Google or other social sign-in is always tested with
  the temporary dev login ([references/supervisor-rules.md](references/supervisor-rules.md), "Test blockers").

## Each step

1. **Send the step.** Preview at Desktop, Run on. Attach the step file as a `.md` file with this
   message (or paste the whole step if you can't attach):
   > Attached: step-03-timeline.md, the complete work order for step 3 of 9 ("Timeline"). Read
   > the whole file before doing anything, and follow it exactly.
   >
   > No need to show me a plan or wait for approval: build it straight away. The file explains
   > WHY things work the way they do: follow that intent, and when something isn't specified,
   > choose what best serves it. Then do the quick check at the end of the file and report back
   > in a few lines.

   Before sending, **review the step against what has really been built** (the As built notes, the
   pages and addresses that actually exist, how things were really done) and change anything that
   no longer fits: steps written up front can assume pages or rules that turned out differently.
   Then fill its "## Before this step" section (it travels in the file): the answers to any
   questions Scram's AI asked at the end of the last step, and any fixes the last read-back showed
   are needed. Add the user's standing instructions and spec changes, if any
   ([references/user-messages.md](references/user-messages.md)). Start the step's tally afresh: rounds, nudges, items verified,
   messages sent.
2. **Wait** until Scram's AI has finished its turn or is waiting for you (a plan card, a question
   form). While waiting, every 15 to 30 seconds: look for "AI response paused" / "AI paused by the
   browser" (if it's there, bring Scram's tab to the front and get it going again), keep Run mode
   on, keep the running app in view, keep the chat scrolled to the bottom, and check for messages
   from the user. Don't send Scram's AI anything while it builds unless it's urgent: it reads queued
   messages part-way through.
3. **Read what's new**: expand "Read more", skip "Thought" blocks, and look at a screenshot at the
   start of a step and whenever something looks unusual (an error, a dialog or form, no new output,
   the bot stuck or saying the app isn't running).
4. **Decide one action** ([references/supervisor-rules.md](references/supervisor-rules.md) has every rule):
   - Still working → wait.
   - A plan card with "Approve plan" and no question form → approve it.
   - A question → answer it yourself from the step file, decisively.
   - It reports the step built and checked, with nothing failing → check the step's **Done when**
     line yourself in the running app (as the kind of user the step is for, if it's only for one),
     record its read-back under **As built** in the step file, then **the step is complete**.
   - A real gap in its report → ask for exactly that.
   - It stopped, went quiet or looks cut off → "Please continue where you left off."
   - It asks for Run mode, or says the app isn't running → restart Run yourself, then "Run mode is
     on now: please carry on."
   - It says it can't do something → believe it; do it yourself if it's an editor action, or find
     another check; record the lesson.
   - Something only the user can do → stop and ask them.
5. **Act**, then **log the round** ([references/build-log.md](references/build-log.md)): what appeared, what you decided and
   why, what you did, and any checklist items newly verified.
6. Repeat from 2 until the step is complete. Then set the preview back to Desktop, mark the step
   done in the log and the run's progress, and send the next step.

After the last step, test the finished app like a picky user (the [`scram-review-app`](../scram-review-app/SKILL.md) skill) and
send Scram's AI one list of fixes as a final step. Supervise that step like any other.

## The rules that matter most

- **Testing is asked for once, in the step file.** Never ask it to test, re-test or verify again.
  Trust its report, even a short one, and check only the step's one **Done when** line yourself.
- **As built wins.** What was really built (its read-back) is recorded at the end of the step file,
  and later steps are adjusted to it before they're sent. Send it back only if it says something failed and wasn't
  fixed, it skipped part of the step, or its message has no testing report at all (then once:
  "Please do the testing section at the end of the step file and report back.").
- **Never ask Scram's AI to open or switch Run mode**, change the preview size, close panels or
  start a chat: it can't. You keep Run on, switch sizes and do the editor's clicks yourself.
- **Stay on this step.** If it starts building another step's work, tell it to stop and come back.
- **Never repeat a request that didn't work.** Take a different route instead.
- **Never pause because a step is long.** There's no round limit. Nudge, re-explain, try another
  approach, start a new chat; ask the user only for the things in "When to stop and ask the user".
- **Never accept work it says it couldn't test** (it can't sign in, a key is missing).
- **Never accept a workaround that hides a bug.** Ask for the cause to be fixed.
- **Check as the right user.** Features only for one kind of user, you check as that user in a
  separate tab (via the DEV ONLY login), then sign back in as admin. Scram's AI never signs the
  preview in or out.
- **Never accept a downgraded ★ item** (one of the things that make the original great, marked ★
  in the step): if it built a simpler substitute (buttons instead of dragging, a reload instead of
  an instant update), ask for the real thing once, with the step's detail; accept the nearest
  version only when it reports a real Scram limit, and note it for the user.
- **The user's messages override the step files and your defaults.** Act on them at once, and
  answer them.

Handling stalls, repeats, drift, lost memory and chats that stop working: [references/when-stuck.md](references/when-stuck.md).
What Scram's AI can't do, and what to do instead: [references/known-limits.md](references/known-limits.md).

## When to stop and ask the user

Only for: Scram out of credits or at a usage limit; credentials, API keys or accounts you don't
have (a payment provider, Google sign-in, an email provider), at the time the user chose: before
the build, when the step that needs it starts (during), or at the end (after: keep building on the
marked stand-ins and don't stop for them); payments or plan upgrades;
publishing to Live; deleting the project or data; inviting people; a risky action in the user's
app (deleting real data, taking a payment, sending something for real); or the same blocker after
several genuinely different attempts. Say plainly what they need to do and where, then wait.
When they say it's done, carry on from what appears next in the chat.

## Never

Publish or deploy, delete projects or data, change billing, invite people, change account
settings, log out, open Cookie Preferences, or approve any of these if Scram's AI proposes them.
Never re-open old chats from the chat history. Never type into the dashboard's prompt box.



## Version

Scram Recreate version 1.4.1. Once per conversation, before you start, check for a newer version:
open [the Scram Recreate page](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md) and compare its "Current version". If it's newer,
offer to update in one line ("A newer version of Scram Recreate is out (…; you have 1.4.1). Shall
I update it?"), and on a yes follow that page's "Saving or updating the skills". If you can't open
the page, carry on.
