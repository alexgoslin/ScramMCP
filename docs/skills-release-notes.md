**Scram Recreate: build complete apps in Scram by asking your AI.** Tell Claude, ChatGPT or another AI assistant what you want, and it builds it in Scram step by step while you watch and steer. It can learn from sites you like, asks you only what matters, designs your app's look, checks every step, and tests the finished app.

📖 **Read the skill on GitHub**: [skills/scram-recreate](https://github.com/alexgoslin/ScramMCP/tree/main/skills/scram-recreate). Every file is plain text; start with `SKILL.md`.

## Install (once)

**Claude** (the desktop app or claude.ai)
1. Download **Scram-Recreate-Full.zip** below. Don't unzip it.
2. In Claude, go to **Customize → Add → Upload plugin** and choose the file. It appears as **Scram Recreate Full**. (If you had an earlier version, remove it first.)
3. Let Claude use your browser: **Settings → Connectors → Claude in Chrome → Configure → on**, and sign in to Scram in Chrome.

If your Claude offers **Customize → Skills → Upload a skill** instead, upload **scram-recreate.zip**.

**Claude Code:** `/plugin install scram-recreate-full --marketplace alexgoslin/ScramMCP`

**The ChatGPT desktop app, or Codex:** unzip **scram-recreate.zip** into the `.agents/skills` folder in your home folder (create it if it isn't there), then restart the app.

## Use it

Start a new chat and ask, for example: *"Use Scram Recreate to build something like Trello for my team."* It asks a few questions, shows you a short briefing, then builds. It never publishes, deletes or touches billing: those stay with you. It uses your Scram credits.

## What's new in 2.0

- **One skill, easy to read.** Everything is now a single skill, with a front page and a short guide for each stage, linked together so you can click through it on GitHub. Your AI reads only the guide it needs at each stage.
- **Two files to choose from,** instead of a ZIP per part: one for the Claude app, one for everything else.
- **Clearer wording** throughout.
