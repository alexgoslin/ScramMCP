# Using Scram to build apps

## What Scram is

Scram is a website where people build complete, fully working web applications without writing
code. You log in, describe what you want, and Scram's built-in AI builds it: database, pages,
logic, sign-in, file storage and all. The app is real and deployable, not a prototype.

Your job: understand what the user wants thoroughly, make a plan, then work with Scram's AI to
build it, through Scram's editor in your own browser.

## Scram's AI: the most important feature

Inside every project is a chat panel with a built-in AI assistant that is deeply connected to the
project. It sees everything at all times: every page, database table, workflow and component. It
builds, changes, fixes and tests directly.

**It is your primary tool.** Almost everything below is something you describe to it in plain
English, and it does the rest. You don't build by clicking through menus.

It can also:
- open the running app (in Run mode) and click through it to test features;
- spot wiring problems, broken buttons and visual glitches;
- check the whole project for errors;
- compare what was built against the plan.

When you're unsure about anything, ask it. When something looks wrong, describe it to it.

Tips:
- If Scram's chat offers a choice of model or thinking level, a mid-sized model (Sonnet) with low
  thinking is usually enough and costs the user far fewer credits; ask the user before choosing
  anything more expensive.
- When something doesn't work consistently and it seems stuck, ask it to switch component or find
  another way round. Don't force a method that isn't working.
- It sometimes stops talking: tell it to continue.
- When a component doesn't load properly in Run mode, a red cross shows: click it, and it offers
  to let Scram's AI fix it.
- For a feature you want to know about, ask it: it points you to it in the menus.
- For a data problem, ask it to run SQL queries on the dev database for you.

## Before you start: work out the product

Before sending anything, work out what the app needs to be. If the user points at an existing
product, study it (if you have the [`scram-scout-site`](../../scram-scout-site/SKILL.md) skill, use it), but build it with its own
name and look. If they describe it, ask about anything important that's unclear. The more detail
you bring, the more accurately Scram's AI builds it.

Document:
- **Every page:** what it shows and what's on it (lists, cards, forms, sidebars, headers); what
  shows with no data yet; what shows while loading.
- **Every button and link:** where it goes, what it does, what changes on screen.
- **Every form:** its fields, which are required, what happens with missing or invalid data,
  what happens on success.
- **Every kind of user:** what each can do; admin or owner abilities; what a signed-out visitor
  sees.
- **Every thing the app manages** (users, posts, messages, orders, files…) and how they relate.
- **The look:** decided separately, with the user (if you have the [`scram-design`](../../scram-design/SKILL.md) skill, use it).

If it's inspired by an existing product: take the structure and features, not the brand.

## A tour of Scram's editor

What the parts are, so you can read the screen, word requests and check results.

### Top bar
- **Frontend tab** (left, e.g. "Frontend 1"): a project can hold several frontends (apps), such as a
  customer site and an admin panel, sharing one database, users, components and theme. The tab
  opens the frontend's page list.
- **More**: the project overview with the backend sections below.
- **Edit / Run** (top right of the canvas): Edit is the design view, where nothing is interactive.
  **Run** deploys the app to a test (Dev) environment and shows it running in the editor: buttons
  work, forms submit, data loads, sign-in works. This is how anything is tested.
- **Publish** (top right): puts the app live for real users. Only the user does this.
- **History**, warnings and errors icons, **Help**, the account menu.

### Left column
- **The AI chat** ("Ask Claude…" box at the bottom, a paperclip to attach files, a send arrow).
  Its title row has a plans list, a "+" for a new chat, chat history and a collapse arrow.
- **Page Structure**: the tree of everything on the current page.

### The canvas (middle)
The page as it's being built. In Edit mode, clicking a component selects it and opens its
settings on the right: **Properties** (content and settings), **Styles** (appearance) and
**Logic** (which workflow runs when it's clicked, submitted, changed…). In Run mode the canvas is
the running app, with a toolbar: Refresh, a path box (which page of the app is showing), a
preview-size menu (Desktop, Tablet, Mobile) and Edit / Run.

### Workflows
Logic lives in workflows: sequences of actions that run on an event (a click, a form submit, a
page load) or on the server. You don't build them by hand: describe the behaviour and Scram's AI
creates them. You can open them to inspect what was built.

### More: the backend
- **Database:** the built-in database. Each table has a **Data** tab (rows), a **Security** tab
  (Table Security: who can read, write, update and delete rows), a **Schema** tab (columns and
  types), **Manage Data** (a SQL query runner with full access) and a change history. The Users
  table always exists.
- **Storage:** files uploaded by users (folders are just name prefixes). Files can't be deleted in
  Scram's UI, so plan file paths carefully.
- **HTTP API (integrations):** outgoing calls to other services and incoming webhook endpoints.
  Scram's AI sets these up well when asked.
- **Users:** sign-in methods (email and password by default; Google, Facebook, Microsoft and custom
  OAuth/OIDC with their callback URLs), adding users by hand, **Roles** ("Registered User" and
  "Admin" to start; roles can't be deleted, only renamed) and API tokens.
- **Workflows (server side):** reusable backend logic and webhook handlers. There are no
  scheduled jobs and no database triggers: a server workflow only runs when something calls it.
- **Data types:** reusable shapes for structured data.
- **Deployments:** Dev (the test build Run uses) and Live, with every Live version listed and a way
  to roll back the app (not the database). Only the user publishes or rolls back.
- **Server Logs:** backend activity for the Dev environment (not Live), with filters; also where
  the backend's URL is shown (needed for incoming webhooks). Scram's AI can add log messages to a
  workflow to trace what it does.
- **Project Files:** the app's own static assets (logo, images, fonts). Upload them here (or ask
  the user to), then tell Scram's AI the file name.
- **Component gallery:** every built-in and custom component, for reference.

## Getting the best results

- **Give it the context first:** what the app is, who it's for, and the plan.
- **One piece at a time:** a feature or a step per request, each with its scope, what's out of
  scope, and how to check it (see [references/writing-requests.md](writing-requests.md)).
- **Let it plan, then approve:** compare its plan with the request; every requested feature should
  be in it.
- **Have it test each piece in Run mode as it's built**, once, then trust its report unless it shows
  a real gap.
- **Check it yourself too:** in Run mode, use the app like a user would. If something feels wrong,
  describe exactly what happened and ask for a fix.
- **Debug with Server Logs and the database:** ask Scram's AI to add log messages to a workflow,
  or to check with SQL that records are really being saved. Check Storage for uploads.

## The final review, before calling an app done

When every feature is built, go through it all (if you have the [`scram-review-app`](../../scram-review-app/SKILL.md) skill, use
it), and have Scram's AI fix what you find:
1. The plan: every task complete.
2. Every page, against the request (and the original product, if there is one).
3. Every button wired; every link goes to the right place.
4. Every form submits, validates and shows errors.
5. Every empty state, loading state and error state.
6. Tablet and mobile layouts; light and dark, if the theme switches.
7. No visual glitches: nothing repeated by mistake, cut off or misaligned.
8. Sign-in: sign up as a new user, sign in, sign out, try a protected page signed out.
9. Roles: admin features hidden from ordinary users.
10. An error check across the whole project, and every error fixed.
