# Scram Recreate Full

Build complete apps in Scram, the AI app builder, by asking Claude. Tell it what you want ("build
something like Trello for my team", "a booking app for my salon") and it builds it in Scram step by
step while you watch and steer. It can learn from sites you like, asks you only what matters,
designs your app's look, checks every step, and tests the finished app.

## What's inside

Ten skills, each one job Claude might be asked to do on its own (Claude only loads the ones a
request needs): `scram-autopilot` runs a whole build using the others; `scram-scout-site` and
`scram-scout-category` study sites; `scram-ask-questions` asks you what matters; `scram-design`
designs the look; `scram-plan-build` plans small steps; `scram-operate` works in Scram's editor;
`scram-supervise-build` guides Scram's AI; `scram-build-well` knows what Scram can build;
`scram-review-app` tests the result.

## What it needs

- **A browser Claude can use:** Settings → Connectors → Claude in Chrome → Configure → on (with
  the Claude in Chrome extension installed in Chrome).
- **You, signed in to Scram** in that browser, and to any site you'd like it to learn from that
  needs an account. It never signs in for you or asks for passwords.

## Using it

Start a new chat and ask, for example:
- "Use the Scram autopilot to build something like Trello for my team."
- "Look at how this site's booking works, then build one like it in Scram: https://…"
- "Review my Scram app and get anything that's wrong fixed."

It asks a few questions, shows you a short briefing, then builds. You can message it at any time to
change direction, skip something, pause or stop. It never publishes, deletes or touches billing:
those stay with you. It uses your Scram credits.

Read the skills: https://github.com/alexgoslin/ScramMCP/tree/main/skills
