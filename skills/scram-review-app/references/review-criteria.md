# How to judge the app

Review it as a picky, experienced UI designer and QA tester would, using what you saw yourself:
the screenshots of each page (and of things that opened when clicked), the layout check of each
page, and what happened when you clicked each button and menu. Nitpick, but only about **real**
problems.

## Functional problems

- Buttons that do nothing when clicked.
- Clicks that show errors, or broken text: "undefined", "NaN", "null", "[object Object]",
  "lorem ipsum", "TODO".
- Menus, dropdowns and popovers that open off the screen.
- Links that go to blank or broken pages; pages a core feature needs that are missing.
- Forms that don't save, save wrongly, or give no feedback; data that doesn't show up everywhere it
  should ([references/testing-like-a-user.md](testing-like-a-user.md)).
- Anything that looks like data but never changes (hardcoded).
- A "coming soon" placeholder still showing where the real screen has been built, or an old card
  left on top of the new one.
- A workaround that hides a bug (showing "the most recent" item when the chosen one comes back
  empty, a section quietly hidden because it errors): report the bug itself.
- Features meant only for one kind of user that don't work for that user (check them as that user:
  [references/testing-like-a-user.md](testing-like-a-user.md)).

## Visual problems

- Menus, dropdowns or popovers running off the screen or page.
- Things shown twice that shouldn't be: two headers or navigation bars, a repeated section, button,
  card, list item or title.
- Overlapping or cut-off text; broken images.
- Hard-to-read text (low contrast).
- Cramped, uneven or misaligned spacing.
- Inconsistent styling between pages: fonts, colours, button styles, corner radius.
- Elements that look unfinished, placeholder or off-brand; empty or blank areas.
- Layouts that break: sideways scrolling, squashed or overflowing content.

Judge each size from its own screenshots: the desktop screenshots for the desktop layout, and only
the sizes you actually looked at. Don't guess about sizes you didn't check.

## The best of the original (★ items)

If the research made a best-of list (`best-of.md`: what makes the original product great), try each
★ item yourself, by hand, the way a user of the original would: it must be there, work end to end,
and feel as good as described (as quick, as direct, as forgiving), not a simpler substitute (Move
up / Move down buttons where dragging was planned, a reload where it should update at once, a form
where it should edit in place). Report any that are missing, broken or downgraded, near the top of
the list.

## The design concept

If the app has a design concept (its `VIBE:` and `CONCEPT:` lines, theme tokens, shape language,
signature element and voice), check every page follows it. Report screens that look generic or
off-concept: a default white background, default blue buttons, plain unstyled cards, a font or
colour that isn't in the theme, a page missing the signature element.

## The automatic findings

The layout check's findings can be false alarms (a menu that's meant to scroll, a repeated label
that's fine in context). Confirm each one against the screenshots, and drop the ones that aren't
real.

## Writing the issues

At most **12**, most important first (broken before ugly; core features before extras). Each one
specific enough for Scram's AI to find and fix without guessing:
- **page**: the page's name or path, e.g. "/orders" or "Order detail";
- **problem**: what is wrong, exactly where ("the 'Filter' menu in the toolbar runs 40 px past the
  right edge");
- **fix**: what it should do or look like instead ("open it leftwards, inside the screen").

Then a verdict: **good** (everything works and looks right: no issues) or **fix**, and a one-line
summary.

Write it down (in `review.md` in the run folder if you can write files) like this:

```markdown
## Review pass 1: fix
Summary: the core flows work; three layout problems on /orders and a dead button on Settings.

1. [/orders] The "Filter" menu runs 40 px past the right edge → open it leftwards, inside the screen.
2. [Settings] "Export data" does nothing when clicked → export the user's orders as a CSV, or remove the button.
3. …
```

## The fix step

Send the list to Scram's AI as one message (SKILL.md, "Sending the fixes"), and treat it as a step
titled "Final review fixes":

```markdown
# Final review fixes

## Objective
The whole app is built. Fix these problems I found by using the running app myself, without breaking or changing anything else.

## Testing checklist
- [ ] [/orders] The "Filter" menu runs 40 px past the right edge
- [ ] [Settings] "Export data" does nothing when clicked
```

Accept it once Scram's AI reports each listed problem fixed. Then test again.
