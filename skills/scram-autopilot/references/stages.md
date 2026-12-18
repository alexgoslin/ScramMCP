# The stages, in detail

Each stage: what it needs, what it produces, and when it's done. The named skills hold the full
method; the essentials are here so a run works without them.

## 1. The welcome and the three questions

- **Needs:** the user's request (often just "use Scram Recreate").
- **Do:** one message: a short welcome, then only the essential questions, each with your
  recommendation: what would you like me to build?; shall I research {two to four named products}
  first?; shall I show you the plan for your approval first, or go straight into building? On
  first use, also offer to save the skills. Skip what they've already answered. Everything else
  takes the defaults (look only, the core features, about 20 kinds of screen). Wording: see
  [start-and-finish.md](start-and-finish.md).
- **Produces:** `run.md` → "The user's instructions": what to build, research (which products, or
  none), and **plan approval** or **straight into building**.
- **Done when:** the user answered or said "go".

## 2. Research

Only if the user said yes to research (or asked for it). Otherwise go to stage 3.

**One site** ([`scram-scout-site`](../../scram-scout-site/SKILL.md)):
- First, before opening it: write down what you already know about the product (what it is, core
  features and how they work, signature interactions, its data, what users love and complain
  about, recent changes, what you're unsure of), marked **known** until the site confirms it. Then
  the best-of list: the specific things that make it great, ranked, from what you know, what users
  say (a quick web search of reviews) and, later, what you see.
- Check you're in the product, not its public marketing site: if it shows "Log in / Sign up" and
  no account, ask the user to log in themselves in the browser you're using, then carry on from
  the app's main screen (it may live on another address, like `app.example.com`).
- Decide the scope first: the product in one line, the core features to build (usually 6 to 14,
  most important first, each with why), what to skip and why (not functional, admin plumbing,
  effort far beyond value, or something Scram can't do), with their address fragments.
- Explore by **kinds of screen**, not addresses: one user profile stands for all profiles. About
  20 kinds by default. For each new kind: scroll to load everything; capture it (screenshot,
  layout, styles, controls, what it loaded); assess **every button** (what it does, build or skip);
  click the build-worthy ones one at a time and record what changed and what loaded, undoing
  toggles; type test text into search boxes and composers and record what happens, never submit;
  queue links to kinds of screen not seen yet; write the screen spec; note 0 to 3 open questions.
- Never: log out, delete, deactivate, pay, upgrade, subscribe, post, reply, send, publish, invite,
  report or message; never visit left-out or business pages (about, careers, press, ads, help,
  docs, legal, pricing); stay on the product's own site.
- **Produces:** `knowledge.md`, `best-of.md`, `specs/` (one screen spec per kind of screen),
  `open-questions.md`, the scope in `run.md`.

**A category** ([`scram-scout-category`](../../scram-scout-category/SKILL.md)):
- Find 3 to 6 leading products with web search (leaders users know, plus ones that do the core job
  differently). The user's yes to research at the start covers your picks: say in one line which
  you're studying and carry on (they can still drop or add any). Only if they didn't answer
  question 2 at the start, show the list and let them confirm, drop or add each.
- Scout each lightly (core screens and workflows), plus what users love and complain about (real
  reviews, with sources); write a digest per product.
- Ask the three design questions now (vibe, boldness, must-haves), so the blueprint's look
  follows the user's choice.
- Hold the design tribunal: the organiser (vision, expectations, signature ideas, an original
  name, the points to decide), three advocates per point (for, impartial, against), the judge's
  blueprint, the critic's review, the revised blueprint.
- **Produces:** `specs/`, `digests/`, `tribunal.md`, `blueprint.md`, and the design answers.

**Done when:** the specs (or blueprint) cover every core feature, honest about what was seen and
what was inferred.

## 3. The questions

- **Needs:** the research, `open-questions.md`, the user's instructions.
- **Do, if they chose plan approval:** one message: the three design questions (vibe, boldness,
  must-haves; already answered in a category run), then the build decisions (scouting
  uncertainties first; in a category run, only what the blueprint left open; 3 to 7 usually, at
  most 10), each with 2 to 4 options and a recommendation. Wait.
- **Do, if they chose straight into building:** decide each of these yourself, taking your
  recommendation, and tell the user in a few lines what you chose ("I've gone with a calm,
  editorial look and email sign-in; say if you'd like anything different"). Don't wait.
- **Produces:** `questions.md`; "Decisions" in `run.md`.
- **Done when:** answered or decided (unanswered ones take the recommendation).

## 4. Briefing and design

- **Briefing:** in a nutshell; what I researched; what I understood; what we'll build (per core
  feature); what's left out and why; your answers; where Scram's limits change things; to
  double-check; what happens next. Saved as `briefing.md`; shown to the user.
- **Design concept** ([`scram-design`](../../scram-design/SKILL.md)): `VIBE:` and `CONCEPT:` lines; why it suits the app; theme
  tokens with exact values (background that isn't plain white, ink, 1 to 3 accents, semantic
  colours, AA contrast), fonts (display, body, optional utility; Google Fonts) with a type scale,
  radii, borders, shadows or texture, spacing; one shape language; texture and depth; a signature
  element repeated in at least 4 places; motion with a reduced-motion fallback; how each kind of
  screen uses the concept; voice; what to never do. Saved as `design-concept.md`.
- **Done when:** with plan approval, the user said go (or corrected the briefing, and you applied
  it); straight into building, once you've shared the briefing in short and carried on.

## 5. The build plan

- **Needs:** specs or blueprint, decisions, design concept, Scram's limits.
- **Do** ([`scram-plan-build`](../../scram-plan-build/SKILL.md)): an original app name (never the studied product's); the context
  (a short core every step carries, and the full reference that Step 0 builds); Step 0 Setup only
  (theme, tables with create/read/update/delete and security rules, pages and navigation, the app
  shell at desktop/tablet/mobile, current user, roles, a DEV ONLY email login with one test account
  per role, the admin one holding the admin role); then one screen or workflow per step, in
  dependency order; each step: objective, "Done means" and one "Done when" check, relevant
  details, screens and controls, workflows, why it's built this way, scope, out of scope, needs
  the user, at most 6 checklist items, and the standard quick check (with its read-back); the
  precise parts in TypeScript (tables as interfaces, dropdowns as enums, settings as consts,
  pages as `Page*` functions, workflows as action functions with numbered steps and self-tests);
  then a final regression step. Split any step over about 7,500 characters or 6 checklist items.
- **Produces:** `steps/manifest.md` and `steps/step-<nn>-<slug>.md`.
- **Done when:** every core feature is in a step, every step stands alone, and the last step is
  the final regression.

**Then, things only the user can do.** List what the build needs that only the user can provide
(a third-party account or API key, a sign-in provider set up in Scram, their logo or real content,
a domain). If there's anything, ask once whether they'd like to deal with it **before** the build,
**during** it (you pause at the step that needs it) or **after** it (you build with clearly marked
stand-ins and wire each one up together at the end), with your recommendation. Wording: see
[start-and-finish.md](start-and-finish.md). Record the answer in `run.md` and the manifest.

## 6. Scram setup

- **Do** ([`scram-operate`](../../scram-operate/SKILL.md)): open `https://dashboard.buildwithscram.com/`; if the user isn't logged
  in, ask them to log in there and tell you when; click **Create new project** (the "+" card;
  never the "What shall we build today?" box); wait (about 20 seconds) for the project's editor
  (`editor.buildwithscram.com/…`); rename it (More → click the project name → type → Enter →
  Escape for the menu → back to a page with the frontend tab); click **▷ Run** (the address gets
  `preview=run`).
- **Produces:** the project's editor address in `run.md`.
- **Done when:** the page view shows the AI chat on the left and the running app in the middle.

## 7. The build

- **Do** ([`scram-supervise-build`](../../scram-supervise-build/SKILL.md)), for each step in order:
  1. Send the step file: attach it as `step-<nn>-<slug>.md` with a short message ("Here's step N
     of M: <title>. Read the attached work order and build it straight away; then do the quick
     check at the end and report back in a few lines."), or paste it whole if attaching doesn't
     work.
  2. Wait until Scram's AI stops working (no Stop control, no progress line, the chat box back to
     its normal hint), then read what it said (skip its Thought blocks).
  3. Decide: approve a plan; answer a question form from the plan and decisions; reply; switch
     the preview size; do an editor action it can't; nudge ("Please continue where you left
     off."); ask for another approach; start a new chat with a note of what's done; accept the
     step; or, only for a person's job, ask the user (for the things only they can provide, at
     the time they chose: before, during or after).
  4. Log the round in `build-log.md`; record new known limits in `known-limits.md`.
- **Done when:** every step is accepted (its objective met, nothing failing, nothing untested
  that matters).

## 8. The final review

- **Do** ([`scram-review-app`](../../scram-review-app/SKILL.md)): in Run mode at desktop size, visit each page of the app (up to
  about 8), click its buttons and menus (up to about 8 per page) and note what happened, take
  screenshots, run the layout check, check the other sizes the plan targets; judge it like a
  picky user and designer (and against the design concept); send at most 12 issues, most
  important first, as one "Final review fixes" message; supervise until it reports them fixed;
  test again. At most 3 passes; stop early when it's good.
- **Produces:** `review.md`.

## 9. Finish

If the user chose **after** for the things only they can provide, go through each one with them
now: they provide it, Scram's AI connects it in place of the stand-in, and you check it works.
Then the finish message: see [start-and-finish.md](start-and-finish.md).
