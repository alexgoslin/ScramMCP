# The exploration loop in detail

## What you keep track of

- **Queue:** addresses to visit, in order, each with the screen type you expect it to be (if you
  know it).
- **Visited:** the address **pattern** of every screen you've opened. Make the pattern by
  replacing path segments that are IDs with `:id`: segments of 3 or more digits, hex strings of 12
  or more characters, UUIDs, and opaque tokens of 20 or more letters, digits, `-` and `_`. So
  `/u/48213/posts/9f3a…` and `/u/77/posts/1c2b…` share `/u/:id/posts/:id`. Ignore `#fragments`.
- **Screen types explored** (name and an example address) and **screen types queued**.
- **Skipped** (address and why) and a tally of **links not followed** by reason ("another site 4,
  business page 9, same kind of screen 12, budget full 3").
- **Navigation controls tried** (their labels), so a sidebar repeated on every screen is only
  clicked through once.
- **Budget:** screen types explored so far, out of the limit (default 20). Screens queued count
  towards it: stop queueing when explored plus queued reaches the limit.

Write these in `run.md` as you go, so the run can continue later or in a new chat.

## Screen types, not addresses

A screen type is a kind of screen defined by its layout and what you can do on it, not by whose
data it shows. Every user's profile is the same type ("user profile"); post 123 and post 456 are
the same type ("post detail"); every conversation is the same type ("message thread"). Only call
something a new type if its layout or its available actions genuinely differ: your **own**
profile (with "Edit profile") and someone else's (with "Follow") may be two types; a settings
sub-page with different controls is a new type.

Reuse the exact same type names every time. Check twice:
- **Before queueing:** label each link with the type it leads to. Never queue a type that's
  already explored or queued. At most one link per type.
- **After loading, before spending anything on it:** is this page just another instance of a type
  you've explored? If so, skip it (it doesn't count towards the budget), but still collect its
  links: it may lead to types you haven't seen.

## What to queue from a screen

Choose **links that are really on the page** (from the page's own link list): never invent or
guess an address ("/boards" because the product has boards): a made-up address is usually a
"page not found". Then keep only links that:
- stay on the site or the app's own addresses (subdomains you've seen the app use);
- aren't hard-blocked (log-out, delete, deactivate, checkout, billing, payment, purchase,
  subscribe, premium, OAuth or "authorize", "/intent/", "/share?"; in safe mode also remove,
  unsubscribe, confirm, verify, compose, follow, like, download addresses);
- aren't business pages ([references/setup-and-scope.md](setup-and-scope.md) section 5) or addresses to avoid;
- aren't visited or queued already (by pattern), and lead to a new screen type;
- fit the budget.

Prefer primary navigation, sidebars, tabs and settings sections. Within the core scope keep going:
every distinct screen of a core feature counts (its list, detail view, editor, other views such
as table, board, calendar or timeline, favourites, dashboards, settings, empty states, sub-tabs),
so keep choosing links to core screens you haven't explored until the budget is used. Anything not
in the scope either way: follow it if it's a working part of the product a user would use; skip
it if it's marketing, admin plumbing or not worth building. About 8 new links per screen at most.

When a click navigated to a new address ([references/button-audit.md](button-audit.md)), queue that address too: it
has no type yet, so check it after loading.

## Screens behind navigation buttons (single-page apps)

Many apps navigate with buttons, not links (a left rail, a sidebar list of boards and dashboards,
"Favourites", "More"). After the button audit on each screen, click each **navigation** control
you haven't tried yet (up to about 14 per screen; never anything that changes data, nothing with a
blocked label), one at a time:
- if the address changed, queue the new address (unless already seen);
- if it opened a menu or panel instead, queue the same-site links inside it;
- then put the screen back (go back to the screen's address, or Escape).

Remember each label you've tried, so a sidebar repeated on every screen is only done once.

## Skipping screens

Skip, and note why (none of these count towards the budget):
- **Off-site redirect:** the address took you to another site.
- **Page not found:** its title or first lines say 404, "not found", "page doesn't exist" or "no
  longer exists".
- **Login wall** (on any screen after the first): a sign-in form with a password box. Note it in
  open questions ("Settings → Billing needs a sign-in: not explored").
- **Avoided:** the address contains a fragment to avoid.
- **Another instance** of an explored type (collect its links first).

## When the queue runs dry early

If the queue empties before the budget is used (few links chosen, or most were the same kind of
screen), refill it, up to 3 times: go back to the starting screen and the screens already
explored (the first 4 are enough), collect every same-site link not yet seen and not blocked, and
queue them without the "same type" check (each is checked once it loads). Tell the user ("ran out
of screens after 9; found 6 more links on the screens already seen").

## Stopping

Stop when any of these happens first:
- you've explored the budget of screen types;
- the queue is empty after the refills;
- the last few screens turned up nothing new (no new types, no new menus);
- you hit a login wall or a screen you don't have access to: ask the user whether to continue
  with them signed in, rather than guessing or skipping silently.

Then write in `run.md`: screens explored (name, type, address), screens skipped (with why), links
not followed (the tally), and tell the user in a few lines. If the crawl finished below the budget,
say why (from the tally).

## Merge, don't restart

Every screen you explore folds into the same overall picture:
- the screen inventory grows by one row per screen;
- site-wide sections (design tokens, backend architecture, design rationale, the testing
  mandate) are written in full on the first screen, and after that each screen's spec records
  only what's new or different there;
- at the end, `specs/00-site.md` merges everything (SKILL.md, "After the loop").
