# Starting and finishing a build

## The confirmation (once, before stage 1)

Short, plain, and only once:

> Here's how I'll build this in Scram:
> 1. A few quick questions about what you want (or say "go" for my defaults).
> 2. I study {the site / the leading apps / skip this for your own idea}: looking, not changing anything.
> 3. A few decisions for you, including the look, each with my recommendation.
> 4. A short briefing of what I found and what we'll build, for your OK.
> 5. I plan the build in small steps, create a Scram project, and have Scram's AI build it one
>    step at a time while I supervise and check each one.
> 6. I test the finished app myself and get anything wrong fixed.
>
> It uses your Scram credits and takes a while (often an hour or more for a full app). Please be
> logged in to Scram{ and to {site}} in the browser I'm using, and keep Scram's tab on screen
> while it builds (Scram pauses its AI when its tab is hidden). You can message me any time to
> change something, skip a part, pause or stop. Shall I start?

Then begin with the run's instructions (stage 1).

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
- {Set up Google sign-in: in Scram, More → Users → Add Provider → Google, … (only if used)}
- {Add your {payment / email} provider's keys where Scram asks (only if used)}
- Remove the DEV ONLY test login before publishing (ask Scram's AI to remove it).
- Publish to Live when you're happy (Scram's Publish button: I never publish).

**Left as it is:** {known gaps, things Scram can't do yet and the simpler version used}

**Everything from this run** (research, briefing, design, steps, logs) is in `scram-run/{slug}/`.
```

Keep it honest: anything that wasn't verified, or that Scram's AI reported it couldn't test, goes
under "Left as it is" with what the user should check.
