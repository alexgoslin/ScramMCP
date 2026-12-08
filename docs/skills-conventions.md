# How the Scram skill is written

`skills/scram-recreate/` is one skill, in the Agent Skills format that Claude, ChatGPT, Codex and
other AI tools read. It teaches an AI to build apps in Scram with its own tools (a browser it
controls, or computer use, plus web search): recreating features of sites the user likes,
researching, asking the right questions, designing, planning the build in steps, working with
Scram's AI through the build, and reviewing the result.

## Who reads it

Two readers, always:
- **the AI** that follows it, which needs exact, complete instructions;
- **a person** (a Scram user, a teammate) who opens it on GitHub to see what it does. Everything
  in it must be something we're comfortable with any user reading.

## How it's organised, and why

```
scram-recreate/
  SKILL.md        the front page: what it does, when to use it, the ground rules, the stages,
                  and a link to the guide for each stage
  guides/         one short guide per stage: what to do, in order
  reference/      the detail a guide links to: formats, checklists, templates in words
  templates/      TypeScript templates and example themes
  scripts/        small scripts the AI can run in a web page
```

It's one skill, so there's one thing to install and one name to ask for. It's split into files
because the AI reads `SKILL.md` first and opens a guide only when it reaches that stage, and a
reference only when it needs the detail: that keeps its working memory free for the build. People
get the same benefit: start at `SKILL.md`, click into the stage you care about.

## Format rules (checked by `test/skills-pack.test.js`)

- `SKILL.md` starts with YAML frontmatter holding only `name` (`scram-recreate`, the folder's
  name) and `description` (at most 200 characters, no `<` or `>`). It stays under 300 lines.
- Guides and reference files have no frontmatter. Each starts with a `# Title` and one short
  paragraph saying what it's for.
- **Every mention of another file is a relative Markdown link** from the file it's in (for example
  `[the exploration loop](../reference/scouting/exploration-loop.md)`), so people can click
  through on GitHub and the AI can open it. Every link points at a file that exists, and every file
  is linked from somewhere.
- `\n` line endings, plain Markdown, British spelling (colour, behaviour).

## Writing rules

- **Plain, direct, friendly.** Written to the AI ("you"), about "the user" (the person) and
  "Scram's AI" (the builder in Scram's AI chat). Short sentences. No filler, no marketing tone.
- **Say what to do, constructively.** Describe how Scram behaves and what works well, not what's
  wrong with it: "Open each new panel yourself to check it shows its content", not "Scram's AI
  often reports it done while it's broken". No words like bug, broken, froze, crash, lie, fails
  silently about Scram or its AI. Where something needs care, say what to do and why, calmly.
- **Respect other products.** The AI learns how a site works to build the user's own app with its
  own name, look and words. Say "learn from", "recreate the features", "study"; never "clone",
  "copy", "scrape" or "steal".
- **Nothing internal.** No mention of earlier tools or projects this grew out of (no extension, no
  desktop app, no MCP server, no tool names), of people or teams, of internal systems, private
  repositories or datasets, or of "lessons from real builds" anecdotes. Write the lesson as plain
  guidance.
- **Say each thing once.** The ground rules (safety, privacy, not copying) live in `SKILL.md`; what
  Scram can and can't build lives in `reference/building/platform.md`; the step format and its
  standard Quick check live in `reference/planning/step-file.md`; the design questions in
  `reference/design/design-questions.md`; the run folder in `reference/full-build/run-folder.md`.
  Elsewhere, link to them.

## Shared names and formats

- **The run folder** (when the AI can write files): `scram-run/<app-slug>/`, described in
  `reference/full-build/run-folder.md`.
- **Evidence tiers** (research): observed, observed via network, documented, known (from what the
  AI already knew), inferred.
- **Screen spec**: `reference/scouting/screen-spec.md`. **Step file**: `reference/planning/step-file.md`.
  **Design concept**: `reference/design/design-concept.md` (first lines `VIBE:` and `CONCEPT:`).
