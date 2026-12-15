# Scram Recreate

**Build complete apps in [Scram](https://buildwithscram.com) by asking your AI.** Scram Recreate is
a set of skills for Claude, ChatGPT and other AI assistants. Tell your assistant what you want
("build something like Trello for my team", "a booking app for my salon") and it builds it in Scram
for you, step by step, while you watch and steer.

## Start: one line

Paste this into a new chat with your AI (Claude, ChatGPT or another assistant that can open web
pages):

```
use https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md
```

That's all. Your AI welcomes you and asks a few quick questions: what you'd like to build, whether
to research similar products first, and whether you want to approve the plan or have it go
straight into building. Then it gets on with it. The first time, it offers to save Scram Recreate
to your skills, and each time it checks it has the latest version and offers to update if not.

👉 **[Read the skills](skills)**: they're plain text, so you can click into any of them right here.

## What it does

- **Learns from sites you like.** It works out how their features work and what makes them good,
  so your app has the same strengths, with its own name and look.
- **Asks you only what matters,** with a recommended answer for each. You choose whether to see the
  plan and approve it first, or have it go straight into building.
- **Tells you upfront** about anything only you can provide (an API key, an account, your logo),
  and lets you choose to deal with it before, during or after the build.
- **Designs your app's look** from a few simple choices (the feel, how bold, any must-haves).
- **Plans the build in small steps** and gives them to Scram's AI one at a time.
- **Checks every step itself,** then tests the finished app like a demanding user and gets anything
  wrong fixed.

It never publishes your app, deletes anything or touches billing: those stay with you. It uses your
Scram credits, as if you typed the requests yourself.

## Install it yourself (optional)

Your AI offers to save the skills the first time you use the line above, so you don't need this.
To install them by hand instead:

**Claude** (the desktop app or claude.ai)
1. Download **[Scram-Recreate-Full.zip](https://github.com/alexgoslin/ScramMCP/releases/latest)** from
   the latest release. Don't unzip it.
2. In Claude, go to **Customize → Add → Upload plugin** and choose the file. It appears as
   **Scram Recreate Full**, with all ten skills inside.
3. Let Claude use your browser: **Settings → Connectors → Claude in Chrome → Configure → on** (with
   the Claude in Chrome extension installed in Chrome), and sign in to Scram in Chrome.

**Claude Code**
```
/plugin install scram-recreate-full --marketplace alexgoslin/ScramMCP
```

**The ChatGPT desktop app, or Codex**
Download **scram-skills.zip** from the same release, and unzip it into the `.agents/skills` folder in
your home folder (create the folder if it isn't there). Then restart the app.

## Use it once it's installed

Start a new chat and ask, for example:
- *"Use the Scram autopilot to build something like Trello for my team."*
- *"Look at how this site's booking works, then build one like it in Scram: https://…"*
- *"Research the best form builders, then build one in Scram."*
- *"Review my Scram app and get anything that's wrong fixed."*

You can message it at any time to change direction, skip something, pause or stop.

## The ten skills

| Skill | What it does |
|---|---|
| [scram-autopilot](skills/scram-autopilot/SKILL.md) | Runs a whole build, start to finish, using the others in order |
| [scram-scout-site](skills/scram-scout-site/SKILL.md) | Studies a site: how each screen and feature works, and what makes it great |
| [scram-scout-category](skills/scram-scout-category/SKILL.md) | Compares the leading apps of one kind and decides on one better app |
| [scram-ask-questions](skills/scram-ask-questions/SKILL.md) | Asks you the few decisions that matter, then writes you a short briefing |
| [scram-design](skills/scram-design/SKILL.md) | Gives your app its own look, as a Scram theme |
| [scram-plan-build](skills/scram-plan-build/SKILL.md) | Turns it all into small, exact steps for Scram's AI |
| [scram-operate](skills/scram-operate/SKILL.md) | Works in Scram's editor: projects, the AI chat, Run mode, the preview |
| [scram-supervise-build](skills/scram-supervise-build/SKILL.md) | Guides Scram's AI through the steps and checks each one |
| [scram-build-well](skills/scram-build-well/SKILL.md) | Knows what Scram can build, and how to ask for it |
| [scram-review-app](skills/scram-review-app/SKILL.md) | Tests the finished app and gets anything wrong fixed |

**Why ten?** Each skill is one job your assistant might be asked to do on its own, like studying a
site or reviewing an app. Your assistant only loads the skills a request needs, which keeps it
focused and quick; for a whole build, the autopilot uses them in turn. You install all ten at once,
as one file, so you never have to handle them separately.

**Why a ZIP?** Only to install it: Claude takes a single file. To read the skills, click into the
[skills](skills) folder: every file is plain text, and each skill links to the files it uses.

---

<sub>Working on the skills: see [how they're written](docs/skills-conventions.md).
`npm run check:skills` checks them and `npm run build:skills` makes the install files.</sub>
