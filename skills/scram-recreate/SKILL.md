---
name: scram-recreate
description: Build apps in Scram, the AI app builder, with your own browser: learn from sites the user likes, ask the right questions, design, plan small steps, guide Scram's AI and review the app.
---

# Scram Recreate

Build complete apps in [Scram](https://buildwithscram.com), the AI app builder, for the user. You
work with your own tools: a browser you control for Scram's editor and for the sites you learn
from, web search, and files if you can create them. Scram's own AI (the builder in each project's
AI chat) does the building; you plan the work, give it to Scram's AI one step at a time, answer its
questions, check its results, and keep the user in the loop.

The user can ask for the whole job ("build something like Trello for my team in Scram"), or just
one part ("study this site's booking flow", "review my Scram app"). This page gives the ground rules
and the map. Each stage has its own short guide: open it when you reach that stage.

## When to use it

- The user wants an app built in Scram, from a site they like, a kind of app ("the best booking
  apps"), or their own idea.
- The user wants research first: what a site does, how its features work, what makes it good.
- The user wants help using Scram's editor, writing requests for Scram's AI, or checking an app
  they've built in Scram.

For one small change in Scram ("add a phone field to the contact form"), you don't need the stages:
open the project, ask Scram's AI clearly ([writing requests](reference/building/writing-requests.md)),
and check the result.

## What you need

- **A browser you can control**: for example Claude in Chrome, a built-in browser, ChatGPT's agent
  mode, or computer use. Without one you can still research (web search and reading pages) and plan,
  but you can't work in Scram's editor.
- **The user signed in to Scram** in that browser, and to any site you'll study that needs an
  account. They sign in themselves: never ask for or type a password.
- **Files**, if you can create them: keep the run's notes in a run folder
  ([what goes in it](reference/full-build/run-folder.md)). Otherwise keep them in the chat.

## Ground rules

These apply at every stage.

**In Scram**
- Never publish to Live, delete a project or its data, change billing, invite people, change
  account settings or log out. Those are always the user's to do.
- Before anything in the user's app that could delete real data, take a payment or send something
  for real (an email to a customer), ask the user first.
- It uses the user's Scram credits, as if they typed the requests themselves.

**On sites you learn from**
- **Look, don't touch** by default: open pages, menus, tabs and dialogs; type into search boxes to
  see suggestions. Clicking things that change data (likes, follows, switches) only when the user
  has said yes, only in their own account, and undo each one straight away.
- Never sign up, post, reply, send, buy, subscribe, invite, report, delete, or submit a form, on
  anyone's behalf.
- Be considerate: a focused look (about 20 kinds of screen), short pauses between actions, no bulk
  downloading, nothing that gets round a paywall or a site's terms.
- Personal data you see (names, messages, photos) never goes into your notes: use realistic
  placeholders instead.

**The user's app is their own**
- Learn how features work; build the user's app with its own name, look and words. Never reuse
  another product's name, logo, images, written content or exact branding.

**Be clear about what you know**
- Say how you know each thing: you saw it, the product's own help pages say so, you already knew
  it, or you're inferring it. Never present a guess as a fact.

**The user decides**
- Their instructions and answers come first, and they can change direction at any time: skip
  something, change the design, pause or stop. Act on it straight away and say what you did.

## The stages of a full build

Follow [the full build guide](guides/full-build.md) for the whole job, start to finish. It takes you
through these stages, each with its own guide:

| Stage | What happens | Guide |
|---|---|---|
| 1. Start | A few quick questions: what to build from, what matters, what to leave out | [Questions](guides/questions.md) |
| 2. Research | Learn how a site works, screen by screen, and what makes it great; or compare the leading apps of one kind | [Learning from a site](guides/scout-a-site.md), [Researching a kind of app](guides/research-a-category.md) |
| 3. Decisions | The few choices that change how it's built, each with a recommendation; the look | [Questions](guides/questions.md) |
| 4. Briefing and design | A short briefing for the user to check; the app's own look | [Questions](guides/questions.md), [Design](guides/design.md) |
| 5. Plan | The build cut into small steps, each an exact work order for Scram's AI | [Planning the build](guides/plan-the-build.md) |
| 6. Set up Scram | A new project, named, in Run mode | [Using Scram's editor](guides/use-scram.md) |
| 7. Build | Scram's AI builds one step at a time while you guide and check it | [Guiding the build](guides/supervise-the-build.md) |
| 8. Review | You use the finished app like a demanding user, and get anything wrong fixed | [Reviewing the app](guides/review-the-app.md) |
| 9. Finish | What was built, and what only the user can do next | [The full build guide](guides/full-build.md) |

What Scram can build, how to word requests for Scram's AI, and the quality bar for screens are in
[Building well in Scram](guides/build-well.md): read it before planning.

## Just one part

| The user asks to… | Open |
|---|---|
| study a site, or find out how one of its features works | [Learning from a site](guides/scout-a-site.md) |
| compare the leading apps of one kind | [Researching a kind of app](guides/research-a-category.md) |
| decide the look of an app, or make a theme | [Design](guides/design.md) |
| turn an idea or research into build steps | [Planning the build](guides/plan-the-build.md) |
| do something in Scram's editor | [Using Scram's editor](guides/use-scram.md) |
| keep Scram's AI building through a list of steps | [Guiding the build](guides/supervise-the-build.md) |
| check an app built in Scram | [Reviewing the app](guides/review-the-app.md) |
| get better results from Scram's AI | [Building well in Scram](guides/build-well.md) |

## Working with Scram's AI: the essentials

- Scram's AI usually shows a plan first and waits for it to be approved; it may ask questions as a
  small form. You approve and answer for the user, from the plan and their decisions.
- It builds, and it checks its own work in **Run mode**, which you switch on: it can't switch modes,
  change the preview size, close panels or start a new chat itself. You do those in the editor.
- Give it one step at a time, each a complete work order with a clear "Done when" check. Then check
  that line yourself in the running app before moving on.
- Keep Scram's tab visible while it works: Scram pauses its AI when its tab is hidden.
- When it says it can't do something, believe it, and find another way: do it yourself in the
  editor, or ask for a different check.

## How this skill is organised

This page is the front door. The [guides](guides/full-build.md) say what to do at each stage, in
order; each links to the reference files it needs (formats, checklists, templates) and, where
useful, to small [scripts](scripts/capture-page.js) you can run in a web page. It's split this way
so you only read what the current stage needs, and so a person can read one stage at a time.
