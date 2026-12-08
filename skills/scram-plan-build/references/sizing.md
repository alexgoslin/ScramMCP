# Step size: the limits, and how to split

Scram's AI handles a step well when it can hold all of it in mind and test it in one focused pass.

## The limits

A step is too big when either is true:
- its text is over about **7,500 characters** (before the Context is added; the TypeScript blocks
  count too: steps that held 7,500 to 8,500 characters worked, but the bigger ones took more rounds);
- its testing checklist has more than **6 items** (count the `- [ ]` lines; without checkboxes,
  the list items under "## Testing checklist").

Check every step after expanding it into a work order, because the detail makes steps grow.

## How to split

Split a step that's too big into **2 or 3 consecutive, smaller steps** that together cover
**exactly the same scope**: nothing added, nothing dropped. Each piece:
- can be built and tested on its own, in that order;
- keeps the same headings as the original, and the Context;
- has its own "## Relevant details" with only what that piece uses;
- has its own "## Objective" (what that piece is for) and "Done means:" outcomes, taken from the
  original's objective for the part it covers;
- has its own Scope and Out of scope, and its own testing checklist of at most 6 `- [ ]` items that
  check those outcomes end to end;
- ends with the standard Quick check section, and nothing else about testing;
- stays well under 7,500 characters.

Good places to cut: by screen (the list, then the detail view), by workflow (add and view, then edit
and delete, then attachments), or by state (the main flow, then the empty and error cases if they're
substantial). Name the pieces as an arc: "Order history (5a): list and filters", "Order history
(5b): order detail and cancel".

Split at most twice deep. If a piece is still too big, cut its scope with the user rather than
writing a giant step.

## After splitting

Renumber all the steps 0, 1, 2… with no gaps, in order, update each step's title ("Step n of N")
and progress ledger, and rewrite the manifest so its rows match the final order.

## When Scram's AI struggles anyway

If, during the build, Scram's AI struggles with a step (it goes round in circles, or needs repeated
nudges), hand it the checklist in two halves: "This step is a lot at once, so let's do it in two
halves. For now, build and test ONLY these items, then report back on each: …", and the rest once
those work. (The [`scram-supervise-build`](../../scram-supervise-build/SKILL.md) skill has the details.)
