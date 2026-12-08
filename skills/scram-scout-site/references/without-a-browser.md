# Scouting without a browser

When you can't open and click the site yourself (no browser tool, or the user doesn't want you
signed in to their account), build the same picture from what's published, and mark it
**documented**. The output is the same: the scope, a screen spec per screen type, the open
questions.

## Start from what you already know

Write down what you already know first ([references/prior-knowledge.md](prior-knowledge.md)): without a browser it's an
even bigger share of the picture. Then use the sources below to confirm it (it becomes
**documented**), correct it, and fill its gaps. Start the best-of list ([references/best-of.md](best-of.md))
from what you know and what users say in reviews.

## Where to look

In this order of usefulness:
1. **The product's help centre and docs.** The best source: they walk through each screen and
   workflow step by step, with the names of fields, buttons and menus, and often screenshots.
   Read the articles for each core feature ("Create a board", "Move a card", "Invite members",
   "Notification settings").
2. **Its feature pages:** what each feature is for, and the product's own words for it (the
   features themselves, not their marketing copy, go in your notes).
3. **Its changelog or release notes:** recent features, and how they behave.
4. **Templates and examples:** the data people keep in it (columns, fields, statuses).
5. **Tutorials and walkthroughs:** articles and video walkthroughs (their transcripts or
   descriptions, if you can read them) show the screens in use.
6. **Reviews, comparisons and community forums:** what users love and what they complain about
   (real complaints, with the source), and what's hard about it.
7. **Its public developer docs, if it has an API:** the real names and shapes of its records
   (cards, lists, members, fields) and actions. Strong evidence for the data model and workflows.
8. **Public pages of the product itself** you can read without signing in (a public board, a
   shared form): read them like screens.
9. **The user:** ask for screenshots of the screens the docs don't make clear, or a screen
   recording, or their own description of how they use it.

## Turning it into specs

- Decide the scope the same way ([references/setup-and-scope.md](setup-and-scope.md) section 4).
- One screen spec per screen type, in the same format ([references/screen-spec.md](screen-spec.md)). Fill what the
  sources show; write "not documented" where they don't.
- Section 3 (design tokens): from screenshots in the docs, marked "approximate, from published
  screenshots".
- The button manifest: from the docs' descriptions of each screen's controls ("the ⋯ menu on a
  card offers Move, Copy, Archive"), with "Clicked?" as "documented" or "inferred".
- Section 9 and 10 (backend and workflows): from the API docs if there are any (strong evidence:
  "documented"); otherwise inferred from the described behaviour.
- Section 12: everything the sources don't settle, plus "not explored in the live product".

## Tell the user

Say plainly that this research is from published material, not from using the product, and what
that means: the look and the exact behaviour of some controls are less certain. Offer to go deeper
if they can share screenshots, or if they'd like you to look with a browser later.
