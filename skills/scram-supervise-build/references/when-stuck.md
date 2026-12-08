# When the build gets stuck

Most stalls have a standard way out. Try them in this order, and never send the same request twice.

## It stopped or went quiet

- Nothing new for a long time, a reply that looks cut off, or it stopped mid-work: "Please continue
  where you left off."
- After two nudges in a row with nothing new, start a new chat (below).
- "AI paused by the browser" in the chat: its tab wasn't visible. Bring the Scram tab to the front and
  keep it visible, then nudge.
- "Out of credits" or a usage limit: ask the user to top up.

## The same problem twice

Two rounds on the same problem: ask it to switch component or find another approach ("This isn't
working with the Repeater: build the list as a custom component instead", "try a different way to
store the order"). Don't keep pushing the same method.

## The loop guard

Before sending any message, compare it with what you've already sent on this step. If it's the same
request in the same or other words (except short ones like "Please continue" or "Approved: go
ahead"), don't send it. It didn't work the first time. Choose something else:
- if it said it can't, add a lesson to `known-limits.md` and do it yourself, or ask for a different
  check it can do;
- accept what it reported, if everything it can check passes;
- start a new chat;
- or, as the last resort, ask the user.

## It lost track of the step

In a long chat its memory gets compressed, and it can't re-open the file attached earlier. Signs: it
asks which items are left, says it can't find or open the attachment or the work order, asks you to
remind it, or starts guessing from earlier summaries.
1. First time: paste the whole step again in the chat (not a reference to the file):
   > Here is the whole step again (you can't re-open the attachment):
   > (the step's full text)
2. Second time: start a new chat (below) and send the step there.

## Drift: it's building another step

Each round, compare what it's building with the current step's scope and the plan's list of steps.
If it's working on a screen, feature or workflow that a different step owns, reply:
> Please stop: that's step 7 ("Settings"), which comes later. Go back to step 4 ("Keyboard") and
> finish only what this step asks for. Don't build step 7 yet.
A round where it drifted counts as no progress. Look at a screenshot next round.

## Halves: the step is too much at once

When a step has taken about 13 rounds, or you've had to nudge it twice, and the step has at least four
checklist items, hand it the checklist in two halves:
> This step is a lot at once, so let's do it in two halves. For now, build and test ONLY these
> items, then report back on each:
> 1. (first half of the checklist items)
> I'll give you the rest once these work.

While it's on part 1, only those items count. When it reports them done:
> Great, part 1 is done. Now build and test the rest of this step, then report back on each:
> 1. (second half)
The step is complete once part 2 is done.

## No progress

Progress means a checklist item it reported as built and checked **for the first time**. Count the
rounds without progress (waiting while it's visibly still generating doesn't count; a drift round
does).
- After **12 rounds without progress**: start a new chat and send the step again, with a note listing
  what was verified in the old chat ("Already verified in the old chat: …", or "Nothing on the
  checklist was verified in the old chat.").
- After **12 more**: ask the user what to do, with your recommendation: a fresh chat again, skip the
  step, redo the step from scratch, or keep going.

## A new chat

Start one when the chat has stopped being useful (it reset, or shows only a list of past chats),
keeps stopping mid-reply after nudges, keeps repeating the same attempt after a different approach
was tried, has lost the step twice,
or hasn't progressed for 12 rounds, or when the user asks.
1. Click the + in the chat's title row (never re-open an old chat from the history).
2. Send the step file again, with this added to the message:
   > This is a NEW chat picking up step 4 partway through: the previous chat already built part of
   > it. (What the old chat built, and what's verified.) Before building, look at what's already in
   > the project (pages, components, workflows, tables) and continue from there: don't rebuild or
   > duplicate anything that's already done.
3. Reset the step's nudge count. Don't start a second new chat straight after, unless the new chat
   breaks too.

## It changed things while "only investigating"

Ask it to list everything it changed, then decide with the user's intent in mind whether to keep or
undo each change.

## Errors

An error banner, a red cross, a failed build: click "Let the AI fix it" if offered; otherwise ask it to
diagnose and fix the error, reading Server Logs and running SQL on the dev database. A form that saved
but left the preview on an error page: have it check the database before anything is submitted
again, then press Refresh.

## When to stop and ask the user

Only after several genuinely different attempts at the same blocker, or for the things that are
always the user's (credits, credentials, payments, publishing, deleting, inviting). Say plainly what's
wrong, what you tried, and what you recommend.
