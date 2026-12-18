# Starting and finishing a run

## The welcome and the three questions (once, at the start)

One message: a short, friendly welcome in your own words, then only the essential questions, each
with your recommendation. Leave out any the user has already answered. For example:

> **Welcome to Scram Recreate!** I'll build your app in Scram for you, step by step: I plan it,
> have Scram's AI build it a piece at a time, check every piece myself, and test the finished app.
> You can change direction, pause or stop whenever you like. I never publish, delete anything or
> touch billing: those stay with you. It uses your Scram credits, as if you typed the requests
> yourself.
>
> A few quick questions:
> 1. **What would you like me to build?**
> 2. **Shall I research {Trello, Asana and Monday} first,** to see what makes them good, so your
>    app has the same strengths with its own name and look? (I'd recommend it.)
> 3. **Shall I show you the plan for your approval first, or go straight into building?**

- Name the products in question 2 yourself, from what they want to build: the two to four
  best-known products like it. If you don't know yet what they want, ask anyway and say you'll
  pick them once you know. For something entirely new, recommend skipping the research. A yes is
  a yes to your picks: when you start, say in one line which products you're studying and carry
  on, without asking them to confirm the list (they can still change it).
- On first use, if the Scram Recreate skills aren't saved, add a fourth question: **Shall I save
  Scram Recreate to your skills, so it's ready next time?**
- Mention what you need only if it isn't in place: a browser you can control, and the user
  signed in to Scram in it (and to any site you'll study that needs an account).
- Don't ask anything else at the start: the scouting defaults (look only, never change anything
  on other sites; the core features; about 20 kinds of screen) apply unless the user says
  otherwise.

## Things only the user can do: before, during or after (once, before building)

When the plan is ready, list everything the build needs that only the user can provide or set up.
If the list is empty, say nothing and build. Otherwise ask once:

> Building this needs a few things only you can provide:
> - a Stripe account and its secret key (for payments, step 6);
> - Google sign-in set up in Scram (step 2);
> - your logo (step 1).
>
> Would you like to sort these out **before** I start building, **during** the build (I'll pause
> and walk you through each one when I reach it), or **after** it (I'll build with clearly marked
> stand-ins, then we wire each one up together at the end)? I'd suggest {your recommendation}.

Recommend **before** for anything Step 0 or the first steps depend on; **after** when the build can
run fully on stand-ins (a test mode, the DEV ONLY login) and the user would rather not stop.
Record the answer in `run.md`, and follow it in the build.

## Short updates along the way

One or two lines at each stage boundary, for example:
- "Research done: 14 kinds of screen across 6 core features. Three things I wasn't sure about are
  in the questions."
- "Plan ready: 11 steps for 'Tasklane', Setup first. Creating the Scram project now."
- "Step 4 of 11 (Board view) done: cards can be dragged between lists and stay there after a
  refresh. Starting step 5."
- "Paused: Scram says the account is out of credits. Top up in Scram, then tell me to carry on."

## The finish

When the last review pass is done (or the user stops the run), tell them:

```markdown
**{App name} is built in Scram.** {one-line summary}

**Try first:** {the 2–3 most important things to click through, in Run mode}

**What I built:** {one line per step or feature}

**What only you can do:**
- {Set up Google sign-in: in Scram, More → Users → Add Provider → Google, … (only if used and not done yet)}
- {Add your {payment / email} provider's keys where Scram asks (only if used and not done yet)}
- Remove the DEV ONLY test login before publishing (ask Scram's AI to remove it).
- Publish to Live when you're happy (Scram's Publish button: I never publish).

**Left as it is:** {known gaps, things Scram can't do yet and the simpler version used}

**Everything from this run** (research, briefing, design, steps, logs) is in `scram-run/{slug}/`.
```

Keep it honest: anything that wasn't verified, or that Scram's AI reported it couldn't test, goes
under "Left as it is" with what the user should check.
