---
name: scram-review-app
description: Test a finished Scram app like a picky user: click through every page in Run mode, check the layout at each screen size, and give Scram's AI one clear list of fixes, then re-test.
---

# Reviewing a finished Scram app

Use this after every step of a build is done (the final review), or whenever the user asks you to
test or review a Scram app. You test the app yourself, in Scram's Run mode, like a demanding human
user: does it work, is it clear and pleasant to look at, is it consistent, and does everything look
intentional? Then you give Scram's AI **one** list of fixes, let it fix them, and test again: at
most **three** review passes.

You operate Scram's editor and the running app with your own browser or computer use. If you have
the [`scram-operate`](../scram-operate/SKILL.md) skill, follow it for the mechanics (Run mode, the preview, sending messages).

## Before you start

1. The project's page view is open, **Run mode** is on, and the preview is at **Desktop**.
2. Nothing covers the running app: close the Plans panel (×), the Activity panel (✕) and any other
   panel.
3. You know what the app is for (its core features, the step files or spec), its design concept,
   if there is one (the `VIBE:` and `CONCEPT:` lines and theme), so you can check the app follows it,
   and the research's **best-of list** (`best-of.md`, the ★ items), if there is one.
4. Know which actions in the app are risky: deleting data, paying, sending something for real
   (emails, invitations), publishing. Don't click those unless the user said you may; ask first.

## One review pass

1. **List the pages.** Start from the app's first page and collect its in-app links (same address,
   skipping log out, delete, remove and unsubscribe links). Go breadth-first, up to about 8 pages.
   Use the app's own links, or the preview's path box (type a path, Enter).
2. **On each page:**
   - Take a screenshot of the running app.
   - Run the layout check ([scripts/layout-check.js](scripts/layout-check.js)) if you can run a script in the app's page, or
     look for the same problems yourself in the screenshot (the list is in the script's header).
   - **Use it.** Click its buttons, tabs, toggles and menus one at a time (up to about 8 per page,
     skipping ones you already tried on earlier pages, such as the header and navigation, and
     skipping the risky ones). After each click, note what happened: it went to another page,
     opened a menu or dialog (what's in it), changed something, or **nothing visible happened** (a
     problem). Note any problem it caused: what opened runs off the screen; text such as
     "undefined", "NaN", "null", "[object Object]", "lorem ipsum", "TODO" appears; an error message
     shows; the page breaks. Screenshot anything that looks wrong.
   - Put the page back (Escape, the dialog's Close, or back to the page) before the next click.
   - Try its forms with real input, including leaving fields and dragging where the app has them
     ([references/testing-like-a-user.md](references/testing-like-a-user.md)).
3. **Other sizes.** For each size the build targets (usually tablet, 768 px, and mobile, 375 px),
   switch the preview size and repeat the screenshot and layout check on the main pages. Then switch
   back to Desktop.
4. **Judge it** with [references/review-criteria.md](references/review-criteria.md): confirm each automatic finding against the
   screenshots (drop false alarms), add what a picky designer and tester would notice, and check the
   app follows its design concept. Write at most 12 issues, most important first, each with the
   page, what's wrong and where, and what it should be instead. Verdict: **good** (nothing to fix)
   or **fix**.

## Sending the fixes

If the verdict is "fix", send Scram's AI one message (Run mode on):

> Final review: the whole app is built, and I've been through the running app myself, clicking
> around it like a user. These need fixing (don't change anything else), then report back briefly:
> 1. [/orders] The "Filter" menu runs 40 px past the right edge → open it leftwards, inside the screen.
> 2. …

Treat this as one more step, "Final review fixes", whose checklist is the list. Supervise it like any
step (the [`scram-supervise-build`](../scram-supervise-build/SKILL.md) skill): approve, answer, nudge; mark it complete once it reports
each listed problem fixed; add no new requests of your own while it's fixing. Then run the next
pass. Stop after a "good" verdict or after three passes, whichever comes first.

## Telling the user

Report in plain words: which pages and sizes you tested, what you clicked, what was found and
fixed in each pass, anything still not right, and **what a person must still check** themselves:
- things only the user can set up or try for real: Google or other social sign-in, payments, real
  email delivery (dev email only reaches the project owner), third-party services;
- risky actions you didn't click;
- other browsers and real phones, real amounts of data, and how it feels over days of use;
- publishing to Live, which is always theirs to do.

## Never

Publish or deploy, delete the project or real data, change billing, invite people, or change account
settings. Never click risky actions in the user's app (delete, pay, send for real) without asking
the user first.



## Version

Scram Recreate version 1.4.1. Once per conversation, before you start, check for a newer version:
open [the Scram Recreate page](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md) and compare its "Current version". If it's newer,
offer to update in one line ("A newer version of Scram Recreate is out (…; you have 1.4.1). Shall
I update it?"), and on a yes follow that page's "Saving or updating the skills". If you can't open
the page, carry on.
