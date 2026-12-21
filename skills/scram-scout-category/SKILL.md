---
name: scram-scout-category
description: Research the leading apps of one kind (form builders, booking tools...), compare them, and decide one better app to build in Scram, using a design tribunal and a blueprint.
---

# Research a whole category, and decide one better app to build in Scram

For "one app that takes the best of a kind of app" (form builders, booking tools, team chat,
project boards…): you find the leading products, the user confirms which to study, you scout each
one, condense each into a digest, then hold a **design tribunal** that decides one coherent app
users of the leaders would choose over them. The result is a **blueprint**: the source of truth
for the build.

You don't build anything here. Scram's AI builds later, from build steps written from the
blueprint.

## When to use this

- "Build me the best {kind of app}", "something that beats {A} and {B}", "look at the top
  {category} tools and make one for us".
- The user names several products to learn from, rather than one.

One product to learn from: use the [`scram-scout-site`](../scram-scout-site/SKILL.md) skill instead (or its method alone).

## What you need

- **Web search** and page reading, to find the products and read about them.
- **A browser you control** (Claude in Chrome, a built-in browser, ChatGPT's agent mode, computer
  use) to scout each product properly. Without one, each product is researched from its help
  centre, docs and reviews, and marked "documented".
- **Files**, if you can create them: results go in the run folder (below).

## The rules

All of the scouting rules apply to every product you look at (the [`scram-scout-site`](../scram-scout-site/SKILL.md) skill has
them in full):
- **Look, don't touch** by default. Clicking things that change data only with the user's explicit
  OK, only in their own account, undoing toggles at once.
- **Never** log out, delete, deactivate, pay, upgrade, subscribe, post, reply, send, publish,
  invite, report, message, or submit a real form. Type test text into search boxes, never submit.
- **The user signs in and signs up, not you.** Never ask for or type a password. If a product
  needs an account, ask the user to create one or sign in, in your browser tab, or to skip it.
- **Mark the evidence:** observed, observed via network, documented, inferred.
- **Personal data** becomes placeholders; **branding** is never copied: our app gets its own,
  original name and look.
- **Real complaints only:** when you cite what users dislike, it comes from a real review, forum
  post or comparison, with where you found it.

## The process

1. **Agree the brief, in one message** (skip it if the run's start already covered it: use those
   answers and the defaults below, and don't ask again). The kind of app; what the user's app is for and who will
   use it; anything to focus on or leave out; roughly how many products to compare (default 4,
   between 2 and 8); how deep per product (default about 15 screen types each, fewer for a quick
   comparison); safe or full interaction (safe is the default). Note it in `run.md`.
2. **Pick the products** ([references/picking-sites.md](references/picking-sites.md)): web search for the leaders and for
   products that do the core job differently; a short list, each with its address and one line
   on what it adds to the comparison.
3. **The user agrees the list.** If they already said yes to researching (at the start of the run,
   to products you named or to research in general), that's their agreement: say in one line
   which products you're studying and carry on; they can still drop or add any. Otherwise show
   the list; for each product the user says **research it** (optionally correcting its address),
   or **skip**. Don't research any product they haven't agreed to. If they skip them all, suggest
   others.
4. **Scout each confirmed product, one at a time.**
   - **First, what you already know about it** (by default): what it is, its core features and how
     they work, its signature interactions, what users love and complain about. Write it at the top
     of its digest notes, marked **known**, and let the scouting confirm or correct it. For a
     product you know well, this is a large part of the picture: scouting then concentrates on
     confirming it and on what you're unsure of.
   - Open it in your tab. Most products need an account: ask the user to sign in or sign up
     themselves there, open the app's main screen, and tell you when they're in (or to skip this
     product). Then carry on from wherever the tab is.
   - Scout it with the [`scram-scout-site`](../scram-scout-site/SKILL.md) method, lighter: its core screens and workflows rather
     than every screen, with the focus "one of several products researched for a {kind} app:
     concentrate on the core features of this kind of app". Specs go in
     `specs/<product>-<nn>-<screen-type>.md`.
   - Also gather what users love and complain about (reviews, comparisons, forums), with sources,
     and make its **best-of list**: the specific things that make this product great and why its
     users choose it (from what you know, what users say, and what you saw), ranked.
   - Without the [`scram-scout-site`](../scram-scout-site/SKILL.md) skill: for each screen, note its purpose, layout, every
     button and what it does (clicked or inferred), the workflows behind the actions (trigger,
     what changes, who may do it, failures), and the data involved. Without a browser, use the
     product's help centre and docs.
   - Tell the user after each product ("Done with Tally: 12 screens. Next: Typeform. Please sign
     in there.").
5. **Write a digest of each product** ([references/digest.md](references/digest.md)), in `digests/<product>.md`.
6. **Ask the design questions now, if you can** (the [`scram-ask-questions`](../scram-ask-questions/SKILL.md) or [`scram-design`](../scram-design/SKILL.md)
   skill): the vibe, how bold, any must-haves. The tribunal's design direction follows them.
7. **Hold the tribunal** ([references/tribunal.md](references/tribunal.md)): the organiser's vision and points of debate, the
   three advocates, the judge's blueprint, the critic's review, and the final revised blueprint.
   Keep the working notes in `tribunal.md` and the final result in `blueprint.md`.
8. **Show the user** the vision (core experience, expectations, signature ideas), the app's
   proposed name, and the key decisions, in a short summary; let them correct anything before the
   build is planned. Their corrections override the tribunal.
9. **Hand on.** Next come the user's build questions ([`scram-ask-questions`](../scram-ask-questions/SKILL.md)), the look
   ([`scram-design`](../scram-design/SKILL.md)) and the build steps ([`scram-plan-build`](../scram-plan-build/SKILL.md)), if the user has those skills;
   [`scram-autopilot`](../scram-autopilot/SKILL.md) runs the whole job. The blueprint plays the screen spec's part: each build
   step carries the parts of it that step needs. Without those skills: ask the open questions
   yourself, then write small build steps from the blueprint, Setup first.

## Where the results go

In the run folder `scram-run/<app-slug>/` (or in the chat if you can't write files):
- `run.md`: the brief, the products suggested, confirmed and skipped, progress;
- `specs/<product>-<nn>-<screen-type>.md`: the screen specs of each product;
- `digests/<product>.md`: one digest per product;
- `tribunal.md`: the vision, the points of debate, the three advocates' arguments, the critic's
  review;
- `blueprint.md`: the final blueprint;
- `open-questions.md`: what only the user can decide.

## Before you call it done

- Every confirmed product was scouted (or the user agreed to skip it), and has a digest.
- Every digest separates what was seen, documented and inferred, and cites real complaints.
- The blueprint covers every point of debate, with a reason in terms of users and the products,
  and reads as one coherent product with one way of working.
- Nothing is cut "because it's a lot of work": only for Scram's limits or a real user reason.
- The app has its own name, and nothing in the blueprint copies another product's branding.
- The user has seen the vision and the key decisions.



## Version

Scram Recreate version 1.4.1. Once per conversation, before you start, check for a newer version:
open [the Scram Recreate page](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md) and compare its "Current version". If it's newer,
offer to update in one line ("A newer version of Scram Recreate is out (…; you have 1.4.1). Shall
I update it?"), and on a yes follow that page's "Saving or updating the skills". If you can't open
the page, carry on.
