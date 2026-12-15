# Asking, and recording the answers

## How to present the questions

One message, numbered, design questions first, each option lettered, recommendations marked, and
a one-line instruction for answering:

> Before I plan the build, a few decisions. Reply with the letters (for example **1b, 2a, 5c**) or
> in your own words. Anything you skip gets my recommendation, and "you decide" is fine too.
>
> **The look**
> **1. What vibe should the app have?** (It sets every colour, font and corner.)
> a. Cozy: warm colours, soft corners, friendly type
> b. Modern: clean, crisp, lots of space (recommended)
> …
> **2. How bold should the design be?** …
> **3. Any must-haves or no-gos for the look?** …
>
> **How it works**
> **4. How should new people get in?** (Changes the sign-in pages and who sees what.) *From: Sign-up screen.*
> a. Anyone signs up with email and password (recommended)
> b. Only people you invite
> c. Sign in with Google (you set up Google yourself; I'll add a temporary test login)

Then **wait for the reply**. Don't start planning while questions are open, unless the user chose
to go straight into building: then don't send these as questions at all. Decide each one with
your recommendation and tell them in a few lines what you chose.

## Reading the answers

- Letters map to the options; free text is the answer as written.
- Unanswered questions get the recommended option; "you decide" means all recommendations.
- If an answer raises a new decision that matters, ask that one follow-up (just one), with
  options and a recommendation.
- If an answer conflicts with an earlier instruction, the newer one wins; say so in one line.

Confirm in a few lines: "Got it: {vibe, boldness, must-haves}; {each build decision}. Writing your
briefing now."

## Recording them (the decisions)

In `run.md`, a **Decisions** section that every later stage follows, and `questions.md` with the
full questions and options:

```markdown
## Decisions (the user answered these before the build was planned; follow them)
- Vibe: Modern: clean, crisp, lots of space · Balanced · No preference
- How new people get in → Anyone signs up with email and password
- Feed updates → A "New posts" button that loads them
- … (each question → the answer used; "(recommended, not answered)" where it defaulted)
```

Carry the decisions into the plan's context and into every step file that they affect, and use
them when answering Scram's AI.

## Changes later

The user can change their mind at any point. Record changes under **Changes from the user** in
`run.md` (dated, newest last; they override the decisions and the step files where they
conflict), and apply them: to the steps not built yet, and, if something already built must
change, as a short extra step or a "redo" of that step.
