# The run's instructions (asked at the start)

The first message of a run sets what everything later follows. Ask it before scouting or
planning anything bigger than a small change. One message, short, with defaults the user can
accept by saying "go".

## The message

> Before I start, a few quick questions (or just say "go" for the defaults in brackets):
> 1. **What should I build from?** A site you like (its address), a kind of app ("the best booking
>    apps"), or your own idea? *(your idea as described)*
> 2. **Anything to focus on, or leave out?** Areas, features or pages. *(the core features only:
>    no marketing pages, pricing, help centre, admin consoles)*
> 3. **Who is it for**, and is there anything it must or mustn't do? *(as you described)*
> 4. **Scouting the site:** are you logged in to it in the browser I'll use? May I click things
>    that change data in your own account there (likes, follows, switches, to see what they do;
>    I undo them straight away), or only look? *(only look)*
> 5. **How deep?** A quick look at the core screens, or about 20 screens? *(about 20)*
> 6. **Questions:** shall I ask you the big decisions before planning, or decide everything
>    myself? *(ask)*

Leave out the questions that don't apply (no scouting questions for the user's own idea). Never
ask for passwords: if they need to be logged in somewhere, they log in themselves.

## Recording them

In the run folder's `run.md` (or at the top of your notes):

```markdown
## The user's instructions
- Build from: {site address / category / idea}
- Focus on: {…}
- Leave out: {…} → avoid addresses containing: {/premium, /i/grok, …}
- For: {who}; must: {…}; mustn't: {…}
- Scouting: {logged in or not}; {look only / may click data-changing things in their own account}; {quick / about N screens}
- Questions: {ask before planning / decide myself}
```

## Using them

- They override your judgement everywhere: scouting (never visit or click the left-out areas),
  specs (left-out areas get one line at most), the plan (no steps for them), and your answers to
  Scram's AI (don't let it build them).
- Turn each left-out area into address fragments to avoid while scouting, as soon as you see
  the site's links (for example "the AI assistant" becomes `/i/grok`). Never use something as
  broad as `/` or a two-letter fragment that would also block wanted pages.
- If the user adds instructions later ("from now on, use blue buttons", "skip the settings
  page"), add them to this section with the date, and follow them from then on: the newest wins
  where they conflict.

## Defaults when the user just says "go"

- Look only (no data-changing clicks).
- The core features: what users actually use the product for, not the company around it
  (no about, careers, press, ads, business tools, help centre, developer docs, legal pages,
  pricing or upgrade pages, app downloads).
- About 20 distinct kinds of screen.
- Ask the design and build questions before planning.
