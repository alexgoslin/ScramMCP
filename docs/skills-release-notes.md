**Scram skills: teach your own AI to build apps in Scram.** Ten skills that give Claude, ChatGPT and other AI tools everything the RoboBuild extension knew: how to use Scram's editor, scout the sites you like in depth to recreate their features, ask you the right questions, design the app, plan the build in small steps, supervise Scram's AI step by step, and test the finished app.

Your AI works with its own tools: a browser it controls (for example Claude in Chrome, or ChatGPT's agent mode) or computer use, plus web search. Nothing else to install.

## New in 1.2: Scram Recreate Full, and lessons from real builds

- **One file for Claude: Scram-Recreate-Full.zip.** Every skill plus what Claude needs to load them, as the plugin **Scram Recreate Full**. (It replaces the plugin called "scram": remove that one first.)
- **Screens that must stay current refresh themselves** every few seconds with a timer on the screen, and never with a workflow that keeps re-starting itself (that writes old page state back over the screen).
- **Features for one kind of user are checked as that user** (a customer, a guest, a role) in a separate tab, then it signs back in as admin. Scram's AI never signs the preview in or out.
- **Stricter supervising:** the "Done when" check every step without exception; no workaround that hides a bug; test changes through the app's own buttons when they have side effects; after a big workflow edit, Scram's AI lists the workflow's steps; messages go to Scram's AI once it has finished building, unless urgent; each step is reviewed against what's really been built before it's sent.
- **Steps:** a "Rules" line of app-wide rules in every step (a step that adds one applies it to every screen it affects), "no placeholder is left" when a page replaces a "coming soon" one, whose screen a check is on, and a 7,500-character limit.
- **Scram's editor:** what to do when the preview stays outdated (Edit, then Run), checking for "AI response paused" every time, and reading long replies on screen.

## New in 1.1

- **Research starts from what your AI already knows.** Before it opens a site, it writes down what it knows about the product (its features, how they work, what people love and complain about), then checks all of it on the site. Nothing important is missed just because a screen couldn't be reached.
- **It finds what makes the site great, and keeps it.** A ranked "best of" list (from what it knows, what users say in reviews, and what it sees) travels through every stage: the scope, your briefing, the design, the build steps (marked ★), the supervision (no cheaper substitutes) and the final review.
- **Build steps follow the TypeScript research.** The precise parts of every step (tables, pages, actions) are written in the TypeScript style that research found Scram's AI reads best, with one "Done when" check per step, self-tests, a proper read-back, and an "As built" record that later steps follow.

## Install

**The Claude app:**
1. Download **Scram-Recreate-Full.zip** below (all ten skills, and what Claude needs to load them, in one file).
2. In Claude, go to **Customize**, click **Add**, then **Upload plugin**, and choose `Scram-Recreate-Full.zip`. It shows up as **Scram Recreate Full**. (If you had the older plugin called **scram**, remove it first. Or: **Add → Add marketplace**, enter `alexgoslin/ScramMCP`, and install **scram-recreate-full** from it.)
3. To build in Scram, Claude needs a browser it can use, such as Claude in Chrome (Settings → Connectors → Claude in Chrome).

(If your Claude shows **Customize → Skills → Upload a skill** instead, upload the separate skill ZIPs below one at a time, with code execution switched on in **Settings → Capabilities**.)

**Claude Code:** `/plugin install scram-recreate-full --marketplace alexgoslin/ScramMCP` installs every skill at once.

**The ChatGPT desktop app or OpenAI's Codex:** download `scram-skills-all.zip`, unzip it, and put the skill folders in the `.agents/skills` folder in your home folder (create it if it isn't there), then restart the app. Or upload the ZIPs in ChatGPT's skills settings.

## Then

Ask your AI, for example:
- *"Build me something like Trello for my team in Scram."*
- *"Research the best booking apps, then build one in Scram."*
- *"Use the Scram autopilot to build my idea: a recipe planner for families."*

It asks a few questions first (what to focus on, how it should work, the look you want), shows you a short briefing of what it found and what it will build, then builds it in Scram one step at a time while you watch. You can message it at any time to change direction, skip something, or stop. It never publishes, deletes, or touches billing: those stay with you.

## The skills

| Skill | What it teaches |
|---|---|
| `scram-autopilot` | A whole build, start to finish |
| `scram-scout-site` | Scouting a website in depth to recreate its features |
| `scram-scout-category` | Researching the leading apps of one kind and deciding one better app |
| `scram-ask-questions` | The right questions, with recommended answers, and a plain briefing |
| `scram-design` | Giving the app its own art-directed look |
| `scram-plan-build` | Planning the build in small, testable steps |
| `scram-operate` | Using Scram's editor |
| `scram-supervise-build` | Driving Scram's AI through the build |
| `scram-build-well` | What Scram can build, and how to ask for it |
| `scram-review-app` | Testing the finished app like a picky user |
