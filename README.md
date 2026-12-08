# Scram Recreate

**Build complete apps in [Scram](https://buildwithscram.com) by asking your AI.** Scram Recreate is
a skill for Claude, ChatGPT and other AI assistants. Tell your assistant what you want ("build
something like Trello for my team", "a booking app for my salon") and it builds it in Scram for you,
step by step, while you watch and steer.

👉 **[Read the skill](skills/scram-recreate/SKILL.md)**: it's plain text, so you can click through
every part of it right here.

## What it does

- **Learns from sites you like.** It works out how their features work and what makes them good,
  so your app has the same strengths, with its own name and look.
- **Asks you only what matters,** with a recommended answer for each, and shows you a short briefing
  before anything is built.
- **Designs your app's look** from a few simple choices (the feel, how bold, any must-haves).
- **Plans the build in small steps** and gives them to Scram's AI one at a time.
- **Checks every step itself,** then tests the finished app like a demanding user and gets anything
  wrong fixed.

It never publishes your app, deletes anything or touches billing: those stay with you. It uses
your Scram credits, as if you typed the requests yourself.

## Install it (once)

**Claude** (the desktop app or claude.ai)
1. Download **[Scram-Recreate-Full.zip](https://github.com/alexgoslin/ScramMCP/releases/latest)**
   from the latest release. Don't unzip it.
2. In Claude, go to **Customize → Add → Upload plugin** and choose the file. It appears as
   **Scram Recreate Full**.
3. Let Claude use your browser: **Settings → Connectors → Claude in Chrome → Configure → on**
   (with the Claude in Chrome extension installed in Chrome), and sign in to Scram in Chrome.

<sub>If your Claude offers **Customize → Skills → Upload a skill** instead, upload
`scram-recreate.zip` from the same release.</sub>

**Claude Code**
```
/plugin install scram-recreate-full --marketplace alexgoslin/ScramMCP
```

**The ChatGPT desktop app, or Codex**
Copy the [`skills/scram-recreate`](skills/scram-recreate) folder into the `.agents/skills` folder in
your home folder (create it if it isn't there), then restart the app. Or, from a copy of this
repository, run `sh install-skills.sh` (Mac, Linux) or
`powershell -ExecutionPolicy Bypass -File install-skills.ps1` (Windows).

## Use it

Start a new chat and ask, for example:
- *"Use Scram Recreate to build something like Trello for my team."*
- *"Look at how this site's booking works, then build one like it in Scram: https://…"*
- *"Research the best form builders, then build one in Scram."*
- *"Review my Scram app and get anything that's wrong fixed."*

You can message it at any time to change direction, skip something, pause or stop.

## What's inside

One skill, in one folder. Your AI reads the [front page](skills/scram-recreate/SKILL.md) first, then
opens the guide for the stage it's at, so it only reads what it needs right then:

| Guide | What it covers |
|---|---|
| [The full build](skills/scram-recreate/guides/full-build.md) | The whole job, start to finish |
| [Questions](skills/scram-recreate/guides/questions.md) | What to ask you, and the briefing it writes for you |
| [Learning from a site](skills/scram-recreate/guides/scout-a-site.md) | How it studies a site's screens and features |
| [Researching a kind of app](skills/scram-recreate/guides/research-a-category.md) | Comparing the leading apps of one kind |
| [Design](skills/scram-recreate/guides/design.md) | Your app's own look, as a Scram theme |
| [Planning the build](skills/scram-recreate/guides/plan-the-build.md) | Small, exact steps for Scram's AI |
| [Using Scram's editor](skills/scram-recreate/guides/use-scram.md) | Working in Scram's editor |
| [Guiding the build](skills/scram-recreate/guides/supervise-the-build.md) | Keeping Scram's AI on track, step by step |
| [Reviewing the app](skills/scram-recreate/guides/review-the-app.md) | Testing the finished app |
| [Building well in Scram](skills/scram-recreate/guides/build-well.md) | What Scram can build, and how to ask for it |

**Why a ZIP?** Only to install it in Claude, which takes a single file. To read the skill, just click
through the folder: every file is plain text.

---

<sub>Working on the skill: see [how it's written](docs/skills-conventions.md). `npm run check:skills`
checks it and `npm run build:skills` makes the install files. The earlier Scram Desktop app is
described in [docs/desktop-app.md](docs/desktop-app.md).</sub>
