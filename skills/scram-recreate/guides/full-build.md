# The full build, start to finish

Use this guide when the user wants a whole app built in Scram: "build something like Trello for my
team", "recreate this site's core features for my business", "build my idea for me". It takes you
through every stage in order, says what each one hands to the next, and links to the guide with
the detail. [The detail of each stage](../reference/full-build/stages.md) lists what it needs, what
it produces and when it's done.

For one small change, you don't need any of this: ask Scram's AI directly
([writing requests](../reference/building/writing-requests.md)).

## Before you start

- **Confirm once** ([the confirmation message](../reference/full-build/start-and-finish.md)): what
  you'll build, the stages, that it uses their Scram credits and takes a while, that they need to be
  signed in to Scram (and to the site you'll study, if it has accounts) in the browser you'll use,
  and that they can message you at any time to steer, pause or stop. Then go.
- **Keep a run folder** if you can write files, `scram-run/<app-slug>/`, with `run.md` kept up to
  date as you go ([the run folder](../reference/full-build/run-folder.md)). It's how you, or a later
  conversation, pick a build back up.
- Keep [the ground rules](../SKILL.md#ground-rules) throughout.

## The stages

1. **Start: the user's instructions.** What to build from, what to focus on and leave out, who it's
   for, how to explore the site (look only, or also clicking things in their own account), how
   deep, and whether to ask them the big decisions or decide. One message, with defaults they can
   accept by saying "go" ([Questions](questions.md), at the start). Record it in `run.md`.
2. **Research.**
   - **A site they like** ([Learning from a site](scout-a-site.md)): first write down what you
     already know about the product, then the things that make it great (a ranked "best of"
     list), then the scope (the core features, every best-of item included), then explore it by
     kinds of screen, writing a detailed spec of each and noting open questions as you go.
   - **A kind of app** ([Researching a kind of app](research-a-category.md)): find the leading
     products (the user confirms each), study each one lightly with its own best-of list, ask the
     three design questions, then decide on one better app and write its blueprint.
   - **Their own idea:** no research; go straight to the questions with what they described.
3. **Decisions** ([Questions](questions.md), after the research): the three design questions
   (already asked when researching a kind of app), then the open build decisions, the
   research's uncertainties first, each with a recommendation. **Wait for the answers**, and record
   them as **Decisions**.
4. **Briefing and design.** Write the research briefing for the user ([Questions](questions.md)) and
   the design concept from their design answers ([Design](design.md)). Show the briefing, and get
   their go-ahead or corrections.
5. **Plan** ([Planning the build](plan-the-build.md)): an original name for the app; Step 0 Setup
   (the theme, the tables and who may see what, the pages and navigation, the app shell, the users
   and a DEV ONLY test login); then small steps in the order they depend on each other, each a
   complete work order with a "Done when" check; a final check of the whole app at the end.
6. **Set up Scram** ([Using Scram's editor](use-scram.md)): open Scram's dashboard (the user signs
   in if needed), click **Create new project** (not the "What shall we build today?" box), wait for
   the editor, rename the project to the app's name, and switch on **Run** mode. Keep Scram's tab
   visible while it builds: Scram pauses its AI when its tab is hidden.
7. **Build** ([Guiding the build](supervise-the-build.md)): for each step, review it against what's
   been built so far, send it, then guide Scram's AI round by round until its "Done when" check
   passes in your own hands. Record what was really built as the step's "As built", and adjust
   later steps to it.
8. **Review** ([Reviewing the app](review-the-app.md)): use the finished app like a demanding user,
   at each screen size, and send Scram's AI one list of fixes. Check again: up to three rounds.
9. **Finish** ([the closing summary](../reference/full-build/start-and-finish.md)): tell the user
   what was built, what to try first, what only they can do (set up Google sign-in, add keys,
   remove the DEV ONLY login before publishing, publish when they're happy), and where the run
   folder is.

## Throughout

- **The user's instructions and decisions come first**, over your defaults, the research and the
  plan.
- **Keep what makes it great.** The best-of list travels through every stage: the scope, the
  briefing, the design, every step that builds one (marked ★), the build itself (no simpler
  substitutes) and the review.
- **Plan only what Scram can build, in its own terms** ([Building well in Scram](build-well.md)):
  what it can and can't do yet, the quality bar for screens, and how to word requests.
- **The user can steer at any time** ([steering a build](../reference/full-build/steering.md)):
  instructions that apply from now on ("use blue buttons everywhere"), skipping, redoing, adding or
  changing a step, changing the design, pausing, stopping. Act on it straight away and say what
  you did.
- **Pause only for a person's job:** signing in, Scram out of credits, keys, accounts or payments
  only they have, publishing, deleting, inviting, or the same obstacle after several different
  attempts. A long step isn't a reason to pause: keep Scram's AI working.
- **Short updates:** tell the user when each stage starts and ends, in a line or two, and keep
  `run.md` current.

## Shorter runs

- **"Just research it":** stages 1 to 4, then stop with the briefing, the specs or blueprint, and
  the design concept.
- **"Just plan it":** stages 1 to 5, and give the user the step files to use later.
- **"Build it again"** (a finished or abandoned build): stages 6 to 9 in a new project, from the
  existing step files, with no new research or questions.
- **"Carry on":** read `run.md`, say where the build stands, and continue from there.
