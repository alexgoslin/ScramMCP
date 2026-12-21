# Scram Recreate

**Current version: 1.4.0**

You're reading this because the user asked you to use Scram Recreate. It lets you build complete
apps in [Scram](https://buildwithscram.com), the AI app builder, for the user: you plan the app,
give it to Scram's AI one step at a time, check every step yourself, and keep the user in the loop.
Follow this page from the top.

**Read this page and every skill word for word, not as a summary:** the exact wording matters. If
your web tool only gives you a summary or short quotes, download the file instead (for example
`curl -sL <the address>`) and read that.

## 1. Get the skills ready

Look in your skills for Scram Recreate: ten skills whose names start with `scram-`, led by
`scram-autopilot`.

- **They're there:** check the version line at the end of `scram-autopilot` ("Scram Recreate
  version …"). If it's older than the current version above, or there's no version line (copies
  from before 1.4.0 have none), offer to update in one line, in your welcome: *"A newer version of Scram Recreate is out (1.4.0; you have 1.3.0). Shall I update it?"*
  On a yes, update them as in [Saving the skills](#5-saving-or-updating-the-skills), then carry on.
  If they stay out of date (the user said no, or you can't save them here), use the web copies
  instead, as below.
- **They're not there:** you'll read them from the web (section 4). Ask once, in your welcome,
  whether to save them so they're ready next time (section 5).

**Reading from the web: main files first.** Before you do any work (once the user has answered the
questions in section 3, or straight away if they answered them already), open all ten skills' main
files, the `SKILL.md` links in section 4, and read each one in full. That way you know the whole
process before you start. Then, at each stage, read every file that stage's skill points you to,
in full, before doing that stage. Scripts and example files you open when you use them. (Saved
skills don't need this: they open as you go.)

## 2. Welcome the user

Reply with a short, friendly welcome in your own words, then the essential questions (section 3),
all in one message. For example:

> **Welcome to Scram Recreate!** I'll build your app in Scram for you, step by step: I plan it,
> have Scram's AI build it a piece at a time, check every piece myself, and test the finished app.
> You can change direction, pause or stop whenever you like. I never publish, delete anything or
> touch billing: those stay with you. It uses your Scram credits, as if you typed the requests
> yourself.

Mention what you need only if it isn't already in place: a browser you can control (in Claude:
Settings → Connectors → Claude in Chrome, switched on) and the user signed in to Scram in it.

## 3. The essential questions

Ask only these, numbered and short, each with your recommendation. Leave out any the user has
already answered.

1. **What would you like me to build?** A sentence is enough, or the address of a site they like.
2. **Would you like me to research {two to four well-known products like it, by name} first?** You'd
   look at what makes them good, so the app has the same strengths with its own name and look.
   Recommend it for anything like an existing product; skip it for something entirely new. If
   you don't know yet what they want to build, ask anyway and say you'll pick the products once
   you know. A yes is a yes to your picks: when you start the research, say in one line which
   products you're studying and carry on, without asking them to confirm the list. They can
   still change it.
3. **Shall I show you the plan for your approval first, or go straight into building?**
4. *First use only, if the skills aren't saved:* **Shall I save Scram Recreate to your skills, so
   it's ready next time?**

Everything else starts from sensible defaults, which the user can change at any time: learning
from sites by looking only (never changing anything there), the core features only, and their
look chosen to suit the app.

## 4. Then build

Follow the [`scram-autopilot`](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-autopilot/SKILL.md)
skill, with the user's answers:

- **Research:** if they said yes, study those products (`scram-scout-category`, or
  `scram-scout-site` for a single site) before planning. If no, go straight to planning from
  what they described.
- **"Show me the plan":** ask them the few decisions that matter (the look, and anything the
  research left open), show the short briefing and the plan, and wait for their go-ahead.
- **"Go straight into building":** make those decisions yourself with your recommendations, tell
  them what you chose in a few lines, and keep going. They can still step in at any time.
- **Before building, either way:** work out everything only the user can provide or set up (a
  key for a payment, email or map service, Google sign-in, a domain, their logo or content). If
  there's anything, ask once whether they'd like to deal with it **before** you start building,
  **during** the build (you pause when you reach it), or **after** it (you build with stand-ins
  and wire it up at the end with them). The skills explain each.

Reading from the web, open all ten main files below first (section 1), then each stage's other
files when you reach it. Their full addresses, and the address of every file they link to, are in
[the file list](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate-files.md):
use the addresses there rather than working them out.

| Stage | Skill |
|---|---|
| The whole build, in order | [scram-autopilot](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-autopilot/SKILL.md) |
| The questions and the briefing | [scram-ask-questions](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-ask-questions/SKILL.md) |
| Learning from one site | [scram-scout-site](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-scout-site/SKILL.md) |
| Researching several products | [scram-scout-category](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-scout-category/SKILL.md) |
| The app's look | [scram-design](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-design/SKILL.md) |
| Planning the steps | [scram-plan-build](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-plan-build/SKILL.md) |
| Using Scram's editor | [scram-operate](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-operate/SKILL.md) |
| Guiding Scram's AI through the build | [scram-supervise-build](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-supervise-build/SKILL.md) |
| What Scram can build | [scram-build-well](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-build-well/SKILL.md) |
| Testing the finished app | [scram-review-app](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/skills/scram-review-app/SKILL.md) |

## 5. Saving or updating the skills

Only with the user's yes. Saving and updating are the same: the new files replace the old ones.

- **If you can write files on the user's computer** (Claude Code, Codex, the ChatGPT desktop app,
  or another assistant with file access): download
  [scram-skills.zip](https://github.com/alexgoslin/ScramMCP/releases/latest/download/scram-skills.zip)
  and unzip it into the skills folder, replacing any older `scram-…` folders and leaving everything
  else alone: `~/.claude/skills` for Claude Code (or the `skills` folder in `CLAUDE_CONFIG_DIR`),
  `~/.agents/skills` for Codex and the ChatGPT desktop app. If you can't unzip, download each file
  in [the file list](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate-files.md)
  into the same place. Then say it's done (the ChatGPT app picks them up after a restart).
- **In the Claude app or on claude.ai** (skills are kept in the user's account, so you can't save
  them yourself): give them the one-file version and the two clicks it takes. Download
  [Scram-Recreate-Full.zip](https://github.com/alexgoslin/ScramMCP/releases/latest/download/Scram-Recreate-Full.zip),
  then in Claude: **Customize → Add → Upload plugin**, and choose the file. (To update, remove the
  older version first: **Scram Recreate Full**, or **Scram** for versions before 1.3.) Carry on with the build in the meantime: you can read the
  skills from the web.
