# Scram Recreate Full

Every Scram skill in one plugin: your AI builds whole apps in Scram, the AI app builder, the way the
RoboBuild extension did. It studies the sites you like (starting from what it already knows about
them, and keeping what makes them great), asks you the decisions that matter, designs the look,
plans the build in small steps written in the TypeScript style Scram's AI reads best, supervises
Scram's AI through every step, and tests the finished app.

## What's inside

Ten skills: `scram-autopilot` (the whole job, start to finish), `scram-scout-site`,
`scram-scout-category`, `scram-ask-questions`, `scram-design`, `scram-plan-build`, `scram-operate`,
`scram-supervise-build`, `scram-build-well` and `scram-review-app`.

## What it needs

- **A browser Claude can use**, to work in Scram's editor and look at other sites: in the Claude
  app, Settings → Connectors → Claude in Chrome → Configure → on (with the Claude in Chrome
  extension installed in Chrome). Computer use or another browser tool works too.
- **You, signed in to Scram** in that browser (and to any site you want it to study that needs an
  account). It never signs in for you or asks for passwords.

## Using it

Start a new chat and ask, for example:
- "Use the Scram autopilot to build something like Trello for my team."
- "Scout this site and recreate its booking flow in Scram: https://…"
- "Research the best form builders, then build one in Scram."

It asks a few questions, shows you a short briefing, then builds step by step while you watch. You
can message it at any time to change direction, skip something, pause or stop. It never publishes,
deletes or touches billing: those stay with you. It uses your Scram credits.

Source and updates: https://github.com/alexgoslin/ScramMCP
