# The run's instructions (asked at the start)

The first message of a run sets what everything later follows. Keep it short: a welcome, then only
the essential questions, each with your recommendation, so the user can answer in a few words or
just say "go".

## The message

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

- **Question 2:** name the two to four best-known products like the one they want, yourself. If
  you don't know yet what they want, ask anyway and say you'll pick them once you know. If they
  gave a site's address, offer to research that site. For something entirely new, recommend
  skipping the research. A yes is a yes to your picks: when you start, say in one line which
  products you're studying and carry on, without asking them to confirm the list.
- **First use:** if the Scram Recreate skills aren't saved yet, add a fourth question: **Shall I
  save Scram Recreate to your skills, so it's ready next time?**
- Leave out any question the user has already answered ("build me a booking app like Calendly,
  just go" answers all three).
- Mention what you need only if it isn't in place: a browser you can control, and the user signed
  in to Scram in it (and to any site you'll study that needs an account). Never ask for
  passwords: they sign in themselves.
- Don't ask anything else now. Focus, leave-outs, who it's for and how deep to scout take the
  defaults below; if the user mentions any of them, record it.

## Recording them

In the run folder's `run.md` (or at the top of your notes):

```markdown
## The user's instructions
- Build: {what they want, in their words}
- Research: {the products or site to study / none}
- Plan: {approval first / straight into building}
- Focus on: {… or the core features}
- Leave out: {…} → avoid addresses containing: {/premium, /i/grok, …}
- For: {who}; must: {…}; mustn't: {…}
- Scouting: {look only / may click data-changing things in their own account}; {about N kinds of screen}
- Things only the user can provide: {asked later: before / during / after the build}
```

## Using them

- They override your judgement everywhere: scouting (never visit or click the left-out areas),
  specs (left-out areas get one line at most), the plan (no steps for them), and your answers to
  Scram's AI (don't let it build them).
- **Approval first:** ask the design and build questions, show the briefing and the plan, and
  wait for their go-ahead before building.
- **Straight into building:** make those decisions yourself with your recommendations, tell the
  user in a few lines what you chose, and carry on without waiting. They can still correct you
  at any point.
- Turn each left-out area into address fragments to avoid while scouting, as soon as you see
  the site's links (for example "the AI assistant" becomes `/i/grok`). Never use something as
  broad as `/` or a two-letter fragment that would also block wanted pages.
- If the user adds instructions later ("from now on, use blue buttons", "skip the settings
  page"), add them to this section with the date, and follow them from then on: the newest wins
  where they conflict.

## Defaults when the user just says "go"

- Research the products you named.
- Approval first: show the plan before building.
- Look only (no data-changing clicks on other sites).
- The core features: what users actually use the product for, not the company around it
  (no about, careers, press, ads, business tools, help centre, developer docs, legal pages,
  pricing or upgrade pages, app downloads).
- About 20 distinct kinds of screen.
