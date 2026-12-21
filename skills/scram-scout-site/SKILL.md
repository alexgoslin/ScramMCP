---
name: scram-scout-site
description: Scout a website in depth to recreate its features in Scram: explore every screen and button safely, record what each does and loads, and write a detailed screen spec for each screen.
---

# Scout a website to recreate its features in Scram

You study a live website (usually one the user likes and wants something similar to) so well
that Scram's AI can build an app that **works** the same way from your write-up alone, without
anyone visiting the original again. You don't build anything here: you explore, record and
write it up.

"Works the same way" means more than looks. A button that looks right but does nothing, or does
the wrong thing, is a failure. So for every control that matters you find out, and write down,
what happens when it's used: what the screen does, what it sends to the server, what the server
most likely does, and what comes back. You are documenting the **system** behind the screens,
not just the screens.

Two things come before and alongside the clicking: **what you already know** about the product
(you've very likely read a lot about it: write it down first, and let the site confirm it), and
**what makes it great** (the specific things its users love, which the new app must keep).

## When to use this

- The user wants an app like an existing site ("like Trello for my team", "a sidebar that works
  like Notion's", "I love this booking flow").
- The user asks you to scout, scope out, study or research a site before building in Scram.
- Another skill ([`scram-autopilot`](../scram-autopilot/SKILL.md), [`scram-scout-category`](../scram-scout-category/SKILL.md)) hands you a site to scout.

Not for a plain build request with nothing to learn from ("add a contact page"): build that.

## What you need

- **Best: a browser you control** (for example Claude in Chrome, a built-in browser, ChatGPT's
  agent mode, or computer use): you open screens, menus and dialogs, click, type, and see what
  happens. Better still if it can run JavaScript in the page (for [`scripts/capture-page.js`](scripts/capture-page.js) and
  [`scripts/list-requests.js`](scripts/list-requests.js)) and list network requests.
- **Without a browser:** web search and page reading. Follow [references/without-a-browser.md](references/without-a-browser.md):
  the same write-up, built from the product's help centre, docs, changelog and tutorials.
- **Files**, if you can create them: results go in the run folder (below). Otherwise keep them
  in the chat.

Tell the user which of these you have, and what that means for depth.

## The rules (always)

1. **Look, don't touch, unless the user says otherwise.** The default is **safe mode**: only
   click what reveals UI or moves around (menus, "…" buttons, dropdowns, tabs, accordions, "show
   more", view/sort/filter switches, dialogs that open without saving, in-app navigation), and
   type only into search boxes. **Full mode** (also clicking likes, follows, bookmarks,
   reactions, reposts, toggles, settings switches, and opening composers and editors to see
   them) only after the user explicitly says yes, only in **their own account**, and every
   toggle is clicked again straight away to undo it.
2. **Never, in any mode:** log out or switch account; delete, remove, deactivate or close
   anything; buy, pay, check out, upgrade, subscribe, donate or tip; post, tweet, reply, send,
   publish, submit, share to someone, invite, report or message. Never submit a form, never press
   Enter in a text box you typed into, never upload. Never follow links to log-out, delete,
   checkout, billing, payment, subscription, OAuth/authorise, share or "intent" addresses.
3. **The user signs in, not you.** Never ask for, type or store a password. If the app needs an
   account, ask the user to sign in (or sign up) in the browser tab you're using, then carry on.
4. **Stay on the product.** Same site only (the app may live on a subdomain of it: that counts).
   Note links to other sites; don't follow them. Skip the company around the product (about,
   careers, press, legal, help centre, pricing, blog…): see [references/setup-and-scope.md](references/setup-and-scope.md).
5. **Be honest about evidence.** Every finding is **observed** (you saw it happen), **observed via
   network** (you saw the request), **documented** (the product's own help or docs say so),
   **known** (from what you already knew about the product, not yet seen on the site) or
   **inferred** (your reasoning, labelled "inferred, unverified"). Never present a guess as fact.
6. **Protect people's data.** Never copy personal data into your notes: names, handles, emails,
   message text, avatars and real people's follower counts become realistic placeholders of the
   same shape. Never record cookie or storage values, tokens or IDs: only their names and shapes.
7. **Learn what it does, don't copy what it is.** Record the original's style (colours, fonts,
   density) as reference for the design questions, but the new app gets its own name, look and
   words: never its logo, brand name, illustrations or marketing copy.
8. **Be polite to the site.** A focused look, not a sweep of the whole site: about 20 screen types unless the user
   asks for more, a pause of a second or two between actions, no bulk downloading, no getting
   round paywalls or limits.

## First: what you already know

**By default, before opening the site,** write down what you already know about the product
([references/prior-knowledge.md](references/prior-knowledge.md)): what it is and who uses it, its core features and how they work,
its signature interactions, the data behind it, what people love and complain about, recent
changes, and what you're unsure of. Everything in it is **known** until the site confirms it. Tell
the user the headline points in a line or two. Then start the **best-of list**
([references/best-of.md](references/best-of.md)): the specific things that make the product great, from what you know and
from what users say (a quick web search of reviews and comparisons), ranked. Both steer
everything that follows.

## Before you explore

Follow [references/setup-and-scope.md](references/setup-and-scope.md). In short:
1. **Ask the user, in one message:** which site (address); what to focus on and what to ignore
   ("only the timeline, profiles and messages; ignore Grok and Premium"); safe or full mode (safe
   is the default; explain full mode in one line); how many screen types (default about 20).
   Turn anything to ignore into address fragments to avoid (for example `/premium`, `/i/grok`).
2. **Open the site in its own tab** and leave the user's other tabs alone.
3. **Check you're in the product, signed in.** If this is the public marketing site and it links
   into the app ("Go to my workspace", "Open app", app.example.com), go there. If it shows Log in
   / Sign up and no account, ask the user to sign in in that tab and open the app's main screen,
   then continue from wherever the tab is now (often an app subdomain: add it as part of the site).
4. **Decide the scope:** the product in one line, the core features to explore and rebuild (most
   important first, usually 6 to 14, each with why), what to skip and why, and address fragments
   for the skipped features. Use what you already know as well as what you see, and put every
   best-of item in the core. Write it in `run.md` and show it to the user in a few lines.

## The exploration loop

Keep a **queue** (screens to visit), a **visited list** (address patterns, with long numbers and
IDs as `:id`), and a list of **screen types** explored and queued. Think in **types, not
addresses**: every user's profile is one type ("user profile"), every post page is one type
("post detail"). Two pages are different types only when their layout or available actions
really differ (your own profile with "Edit profile" against someone else's with "Follow").
Details: [references/exploration-loop.md](references/exploration-loop.md).

For each screen taken off the queue:

1. **Open it and check it.** Skip (not counted) if it redirected to another site, is a "page not
   found", is a sign-in form (a login wall: note it), matches an address to avoid, or is just
   another instance of a type already explored (still collect its links).
2. **Name it** (a short screen name) and its **type**, and add the type to the explored list.
3. **Load and settle.** Mark the network ([references/capture-and-network.md](references/capture-and-network.md)), scroll down twice
   to trigger lazy loading and pagination, wait for requests to settle, scroll back to the top,
   then list the requests the load made.
4. **Capture it:** a screenshot (desktop width; also 768 and 375 px wide for main screens if your
   browser can resize), the page capture ([`scripts/capture-page.js`](scripts/capture-page.js), or the accessibility tree
   and visible text if you can't run scripts).
5. **Audit every button** ([references/button-audit.md](references/button-audit.md)): every distinct button, icon button, tab,
   menu trigger, toggle, navigation item and card that opens something. For each: what it most
   likely does; **build** (users really use it and Scram can build it) or **skip** (not
   functional, admin plumbing, or effort far beyond its value), with a short reason; repeated
   identical controls once, with how many ("Like ×20"). Mark the ones the rules block.
6. **Click the build-worthy ones**, most important first (best-of features first; up to about 25 per
   screen), one at a time: mark the requests, click, wait and let requests settle, then record exactly what
   happened: where it navigated; what opened (a dialog, menu, popover: its text and the controls
   inside, not clicked); how the control itself changed ("Follow" to "Following", pressed,
   selected, expanded); new text and new controls on the screen; the requests it fired. Undo
   toggles at once (full mode), then put the screen back (Escape, or go back, or reload).
7. **Type into up to 2 text boxes:** search boxes always; composers and editors in full mode only.
   Type `test` (search) or "Testing this field (exploration test, not sent)", wait, record the
   suggestions, counters, hints, validation messages, buttons that became enabled and requests,
   then clear the box and press Escape. Never Enter, never submit.
8. **Find more screens:** queue the same-site links on the page whose screen type is new (at most
   one per type, about 8 per screen, only real links, never guessed addresses), plus the screens
   behind navigation buttons in single-page apps (click each navigation control once and see where
   it goes, or what menu it opens).
9. **Write the screen spec** ([references/screen-spec.md](references/screen-spec.md)): the full format, with the button
   manifest and the click log as observed evidence, what you already knew filling the gaps (marked
   known), and best-of features marked ★ and described in full. After the first screen, the
   site-wide sections only say what's new on this screen. Update `knowledge.md` (confirmed,
   changed) and `best-of.md` (new things you noticed that make it good).
10. **Note open questions** ([references/open-questions.md](references/open-questions.md)): 0 to 3 things you genuinely can't
    decide about how to build this screen in Scram, for the user.
11. **Log it:** screen name, type, address, controls clicked, spec file, screens queued. Tell the
    user briefly every few screens ("6 of 20: Board view, card detail, …").

**Stop** when you reach the budget, when the queue is empty (first refill it, as in
[references/exploration-loop.md](references/exploration-loop.md)), when the last few screens turned up nothing new, or at a login
wall that needs credentials (ask the user). Then say what you did and didn't cover.

## After the loop

1. **Merge into one picture** (`specs/00-site.md`): one product summary, one screen inventory,
   one set of design tokens, one component inventory, one data model and backend theory, one
   workflow library (one entry per workflow, even if several screens trigger it), one list of open
   questions. Prefer observed over documented over known over inferred where they disagree.
2. **Finish the best-of list** ([references/best-of.md](references/best-of.md)): check each item against what you saw and
   what users say, rank it, note how each is kept in Scram, and list any Scram can't do exactly.
   Anything you already knew about that you never saw on the site: mark it "known, not verified"
   in the spec, or list it in the open questions if it matters.
3. **Check the quality bar** at the end of [references/screen-spec.md](references/screen-spec.md).
4. **Tell the user** in plain words: what you explored, what you didn't (login walls, buttons you
   didn't press, skipped areas), the core features found, **what makes the product great and
   how the new app will keep it**, and the open questions.
5. **Hand on.** Next come the user's questions ([`scram-ask-questions`](../scram-ask-questions/SKILL.md)), the look ([`scram-design`](../scram-design/SKILL.md))
   and the build steps ([`scram-plan-build`](../scram-plan-build/SKILL.md)), if the user has those skills; [`scram-autopilot`](../scram-autopilot/SKILL.md) runs
   the whole job. Without them: ask the open questions yourself, then turn the spec into small
   build steps for Scram's AI, one screen or workflow per step, Setup first.

## Where the results go

In the run folder `scram-run/<app-slug>/` (or in the chat if you can't write files):
- `run.md`: the user's instructions, mode, budget, scope (core, skip, avoid fragments), the crawl
  log (screens explored, skipped with reasons, links not followed), progress;
- `knowledge.md`: what you already knew about the product, updated as the site confirms or
  changes it;
- `best-of.md`: what makes the product great, ranked, and how each is kept in Scram;
- `specs/<nn>-<screen-type>.md`: one screen spec per screen type, numbered in the order explored,
  and `specs/00-site.md`, the merged picture;
- `open-questions.md`: the open questions, with the screen each came from.

## Quick reference

- What you already know (first, by default): [references/prior-knowledge.md](references/prior-knowledge.md)
- What makes it great, and keeping it: [references/best-of.md](references/best-of.md)
- Scope and setup: [references/setup-and-scope.md](references/setup-and-scope.md)
- The loop, screen types, queueing, refills, stopping: [references/exploration-loop.md](references/exploration-loop.md)
- Assessing, clicking, typing, undoing, recording: [references/button-audit.md](references/button-audit.md)
- Capturing a page and its network requests: [references/capture-and-network.md](references/capture-and-network.md)
- The screen spec format and quality bar: [references/screen-spec.md](references/screen-spec.md)
- Open questions: [references/open-questions.md](references/open-questions.md)
- No browser: [references/without-a-browser.md](references/without-a-browser.md)
- Scripts to run in the page: [scripts/capture-page.js](scripts/capture-page.js), [scripts/list-requests.js](scripts/list-requests.js)



## Version

Scram Recreate version 1.4.1. Once per conversation, before you start, check for a newer version:
open [the Scram Recreate page](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md) and compare its "Current version". If it's newer,
offer to update in one line ("A newer version of Scram Recreate is out (…; you have 1.4.1). Shall
I update it?"), and on a yes follow that page's "Saving or updating the skills". If you can't open
the page, carry on.
