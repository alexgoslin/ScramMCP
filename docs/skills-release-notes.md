**Scram Recreate: build complete apps in Scram by asking your AI.** Tell Claude, ChatGPT or another AI assistant what you want, and it builds it in Scram step by step while you watch and steer. It can learn from sites you like, asks you only what matters, designs your app's look, checks every step, and tests the finished app.

📖 **Read the skills on GitHub**: [skills](https://github.com/alexgoslin/ScramMCP/tree/main/skills). Every file is plain text.

## Install (optional: your AI offers to do this for you)

**Claude** (the desktop app or claude.ai)
1. Download **Scram-Recreate-Full.zip** below. Don't unzip it.
2. In Claude, go to **Customize → Add → Upload plugin** and choose the file. It appears as **Scram Recreate Full**. (If you had an earlier version, remove it first.)
3. Let Claude use your browser: **Settings → Connectors → Claude in Chrome → Configure → on**, and sign in to Scram in Chrome.

**Claude Code:** `/plugin install scram-recreate-full --marketplace alexgoslin/ScramMCP`

**The ChatGPT desktop app, or Codex:** download **scram-skills.zip** below, unzip it into the `.agents/skills` folder in your home folder (create it if it isn't there), then restart the app.

## Use it

Paste one line into a new chat with your AI:

```
use https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md
```

It welcomes you, asks what you'd like to build, whether to research similar products first, and whether you'd like to approve the plan or have it go straight into building. Then it builds. It never publishes, deletes or touches billing: those stay with you. It uses your Scram credits.

## What's new in 1.4.1

- **No extra questions after a yes.** Say yes to research and your AI studies the products it suggested, telling you which, without asking you to confirm the list.
- **Reads everything properly from the link.** It reads the start page and the skills word for word (downloading them if its web tool only gives a summary), and reads all ten skills' main files before it starts any work.
- **Spots older versions.** It recognises copies from before 1.4 as out of date, including the earlier plugin called "Scram", and offers to update.

## What's new in 1.4

- **Start from one line.** Type "use" and the address above: no install needed to begin. Your AI reads the skills from the web.
- **A welcome and just the essential questions:** what to build, whether to research named products first, and plan approval or straight into building. Going straight in, it makes the design and build decisions itself and tells you what it chose.
- **No surprises mid-build.** Before building, it lists anything only you can provide (an API key, an account, your logo) and asks whether you'd like to deal with it before, during or after the build. "After" means it builds with clearly marked stand-ins and wires them up with you at the end.
- **Saves and updates itself.** The first time, it offers to save the skills for you. Every time, it checks for a newer version and offers to update. (The Claude app can't save skills on its own, so there it gives you the download and the two clicks to upload it.)

## What's new in 1.3

- **Easier to read.** Clearer wording throughout, and every skill links to the files it uses, so you can click through them on GitHub.
- **Two downloads instead of twelve:** one for Claude, one for ChatGPT and Codex.
