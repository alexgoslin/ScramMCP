# How the Scram skills are written (for whoever edits them)

The skills in `skills/` teach an AI assistant (Claude, ChatGPT, Codex and other tools that read the
Agent Skills format) to build apps in Scram with its own tools: a browser it controls (for example
Claude in Chrome, a built-in browser, ChatGPT's agent mode), computer use, web search and page
reading, and file creation. They cover using Scram's editor, learning from sites, asking the right
questions, designing, planning the build in steps, guiding Scram's AI and reviewing the result.

Two readers, always: **the AI**, which needs exact, complete instructions, and **a person** (a
Scram user) who opens them on GitHub. Everything in them must be something we're comfortable with
any user reading.

## The skills

| Folder (= name) | What it's for |
|---|---|
| `scram-autopilot` | The whole job end to end, in order, using the other skills: start of run, scouting, questions, design, plan, setup, supervised build, final review, steering. |
| `scram-operate` | Using Scram's editor yourself: dashboard and projects, the AI chat (sending, attaching, plans, question forms, waiting), Edit/Run mode, the preview (size, path, Refresh), panels, getting back to the page view, never-click list, recovery. |
| `scram-build-well` | What Scram can and can't build, how to word requests and work orders, the testing standard, TypeScript briefs for big builds, platform gotchas, UI quality rules. |
| `scram-scout-site` | HEAVY: scouting one website in depth: setup and login, scope, the exploration loop by screen types, the button audit, clicking and typing safely and recording every effect, capturing the page and its network requests, the screen spec per screen, open questions. |
| `scram-scout-category` | Researching the leaders of a category: picking sites (the user confirms each), scouting each, digests, the design tribunal, the blueprint. |
| `scram-ask-questions` | The questions: the run's instructions at the start, the open build decisions (with recommendations), the design questions, how to ask and record answers, and the research briefing. |
| `scram-design` | Art direction: design direction rules, the design concept, theme tokens, Scram's theme rules, example themes, sending a theme to Scram's AI. |
| `scram-plan-build` | The handoff: merging specs, the step plan (Setup first, small steps), the step file format, the detailed work order per step, size limits, the manifest. |
| `scram-supervise-build` | Driving Scram's AI through the steps: each round, plans, questions, testing once, stalls, new chat, halves, drift, known limits, do-it-yourself, need-the-user, the user's messages. |
| `scram-review-app` | Testing the finished app like a picky user: crawl its pages, click everything, check each size, the layout check script, one fix list for Scram's AI, re-test. |

## Format rules (checked by `test/skills-pack.test.js`)

- Folder name = the `name` in SKILL.md. Names: lowercase letters, digits and hyphens.
- SKILL.md starts with YAML frontmatter holding only `name` and `description`. The description is at
  most 200 characters (Claude's upload limit), says what the skill does and when to use it, and has
  no `<` or `>`.
- SKILL.md stays short (under 300 lines): the steps and rules the agent needs every time. Details go
  in `references/*.md`, templates and examples in `assets/`, runnable snippets in `scripts/`.
- Every file in `references/`, `assets/` and `scripts/` is named (as `references/x.md` and so on)
  somewhere in that skill, and every file named exists.
- Each skill is self-contained: it never reads another skill's files. It may say "if you have the
  `scram-x` skill, follow it for this", and then still give the essentials itself.
- Line endings `\n`; plain Markdown; British spelling (colour, behaviour), as in the rest of the repo.
- Every SKILL.md ends with the `## Version` section, and the version in `recreate.md` matches
  `.claude-plugin/plugin.json`. Don't edit these by hand: after changing the version in
  `plugin.json` (or adding or removing a file), run `node tools/skill-pack.mjs stamp`, which
  updates the version sections, `recreate.md`'s "Current version" and `recreate-files.md`.

## The start page

`recreate.md` (repo root) is what a user's AI opens when they type "use <its address>". It
welcomes the user, asks the essential questions (what to build; research named products first?;
plan approval or straight into building?), offers to save the skills on first use, and points to
`scram-autopilot`. Reading from the web, the AI opens all ten main files before any work, then each
stage's other files when it gets there; saved skills open as they go. Its links are full `raw.githubusercontent.com` addresses, so an AI can open
them without the files saved. `recreate-files.md` lists every skill file the same way; it's made
by `stamp`. The address users type is `https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md`
until `scram.com/recreate` serves the same file; if the files move, change `RAW_BASE` in
`tools/skill-pack.mjs` and run `stamp`.

Users read `recreate.md` from `main` as soon as it's pushed, but its downloads come from the
latest published release. So publish the release as soon as a version change reaches `main`:
until then, "save" and "update" fetch the previous version.

## Writing rules

- Written to the AI ("you"), about "the user" (the person) and "Scram's AI" (the builder in Scram's
  AI chat). Plain, direct and friendly; imperatives; short sentences; no filler, no marketing tone.
- **Say what to do, constructively.** Describe how Scram behaves and what works, not what's wrong
  with it: no "bug", "broken", "froze" or "crash" about Scram or its AI. Where something needs care,
  say what to do and why, calmly.
- **Respect other products.** "Learn from", "study", "recreate the features": never wording that
  suggests copying or taking a site's content.
- **Nothing about where the know-how came from:** no earlier tools or projects this grew out of,
  or their tool names; no "learnt on…" notes; no people or teams; nothing internal (datasets,
  systems, private repositories). Write each lesson as plain guidance. (The check in
  `tools/skill-pack.mjs` lists the words it refuses.)
- **Every mention of another file is a link** (relative to the file it's in), so people can click
  through on GitHub and the AI can open it; the check makes sure each one goes somewhere.

## Shared safety rules (every skill that acts says the parts it needs)

- In Scram: never publish to Live or deploy, delete a project or data, change billing or buy
  anything, invite people, change account settings, log out, or open Cookie Preferences. The user
  logs in themselves; never ask for or type their password.
- On other sites (scouting): look, don't touch by default. Clicking things that change data (likes,
  follows, toggles, composers) only with the user's explicit OK, only in their own account, and
  undo toggles straight away. Never: log out, delete, deactivate, pay, upgrade, subscribe, post,
  reply, send, publish, invite, report, message, or submit a real form. Type test text into boxes to
  see what happens, never submit it. Personal data in specs becomes realistic placeholders.
- Don't copy branding: the new app gets its own name and look; record the original's style only as
  input to the design questions.

## Evidence tiers (research)

Every finding says how it's known: **observed** (seen happen), **observed via network**,
**documented** (the product's own help or docs), **known** (from what the agent already knew
about the product, not yet seen on the site) or **inferred** (reasoning, "inferred, unverified").

## Shared names and formats

- **The run folder** (when the agent can write files): `scram-run/<app-slug>/` with
  `run.md` (the user's instructions, scope, decisions, progress), `knowledge.md` (what the agent
  already knew about the product, checked against the site), `best-of.md` (what makes the
  product great, ranked: carried through every stage, its items marked ★ in specs and steps),
  `specs/<nn>-<screen-type>.md`,
  `open-questions.md`, `questions.md` (asked and answered), `briefing.md`, `design-concept.md`,
  `digests/<product>.md`, `tribunal.md` and `blueprint.md` (category runs; their specs are
  `specs/<product>-<nn>-<screen-type>.md`), `steps/manifest.md`, `steps/step-<nn>-<slug>.md`,
  `build-log.md`, `known-limits.md`, `review.md`. Without files, keep the same things in the chat.
  `run.md`'s instructions record what to build, the research (or none), **plan approval** or
  **straight into building**, and when the user deals with the things only they can provide
  (**before**, **during** or **after** the build); the manifest lists those things.
- **Screen spec**: `# Screen Spec: <screen>` with the 13 numbered sections plus the Button manifest
  (defined in `scram-scout-site`).
- **Step file**: `# Step <n> of <N>: <Title>`, then `## Before this step` (only if any: answers
  and fixes from the last step), `## Context` (with the "Rules" line of app-wide rules and the "How
  to read this file" line),
  `## Relevant details`, `## Objective` (with "Done means:" and one "Done when:" line, saying whose
  screen when it isn't the admin's, and "no placeholder is left" when it replaces one),
  `## Screens and controls`, `## Workflows`, `## Why it's built this way`, `## Scope`,
  `## Out of scope`, `## Where the new rule applies` (only for a step that adds an app-wide rule),
  `## Needs the user` (only if any), `## Testing checklist` (at most 6 `- [ ]`
  items), the standard `## Quick check in Run mode (required)` section (with the read-back), and,
  once built, `## As built` (defined in `scram-plan-build`). Relevant details, Screens and
  controls, and Workflows are TypeScript pseudo-code (interfaces, enums, consts, `Page*` and
  action functions), following research into briefing Scram's AI; the rest is plain words. The
  Quick check text is word for word the same in `scram-plan-build` and `scram-supervise-build`.
- **Design concept**: first line `VIBE: …`, second line `CONCEPT: …` (defined in `scram-design`).
