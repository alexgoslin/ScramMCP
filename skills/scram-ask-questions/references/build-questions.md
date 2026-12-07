# The build questions

After the research, before planning: the decisions that materially change **how** the app is
built in Scram, and that you can't sensibly decide yourself from the research, the user's
instructions and what Scram can do.

## Collect uncertainties while you research

While scouting each screen, note what you're genuinely **not sure how to build in Scram** for that
screen: decisions only the user can make. Usually 0 to 2 per screen, at most 3; none is fine.
Skip anything obvious, trivial, already decided by the user's instructions or the scope, or
outside the core scope. Good ones:
- a feature that needs something Scram can't do (live updates, charts, maps, smart search,
  scheduled jobs…): which simpler version they want;
- two reasonable ways to organise the data;
- who may see or edit something;
- how uploads should work;
- what to do about a payment, another service, or an AI feature;
- behaviour you couldn't see (behind a login, a button you didn't press).

Write each as one line asked to the user, plus one line on what you saw that made it unclear, and
the screen it came from. Keep them in `open-questions.md` in the run folder, without repeats.

## Turn them into the questions

1. **Every uncertainty that's still open comes first.** Merge similar ones into one question, and
   drop the ones the research, the user's instructions or Scram's limits have settled since. Name
   the screen(s) each came from.
2. **Then the other open decisions**, for example:
   - how sign-up and sign-in work (email and password, invite-only, Google…), and which kinds of
     users (roles) there are;
   - whether a feed or list must stay current by itself (Scram has no live push, but the screen can
     refresh itself every few seconds with a small timer: the usual answer for anything that must
     stay current), or only on refresh;
   - how media uploads are stored and limited;
   - what happens with features Scram can't do the same way;
   - which of two reasonable data designs to use;
   - payments and other services: in or out, and which provider;
   - naming (the app's name, if they care).
3. **Never propose dropping a best-of item** (the research's list of what makes the product
   great). If Scram can't do one exactly, ask which nearest version keeps its spirit, and
   recommend the one closest to how it feels in the original.
4. **Not here:** the look, colours, fonts or vibe (the design questions cover those); anything
   already decided; trivia. Prefer fewer, sharper questions: usually 3 to 7, at most 10. If
   nothing is genuinely open, ask none.

## Each question

- One line, in plain words.
- Why it matters: one line on what it changes in the build.
- 2 to 4 concrete options, short, one marked **(recommended)**: the one you'd pick for this user
  and this app.
- If it came from your scouting notes: the screen(s) it came from.

Example:

> **2. Should the feed update by itself?** (Scram can't push live updates, so this decides how
> new posts appear.) *From: Home feed.*
> a. The feed refreshes itself every few seconds (recommended)
> b. A "New posts" button that loads them
> c. Only when the page is reloaded

## What good looks like

- Each answer changes something concrete in the plan (a table, a page, a workflow, a rule).
- Nothing the user would say "why are you asking me that?" to.
- Social sign-in always comes with a note that the user sets the provider up themselves, and that
  a temporary DEV ONLY email login will be built for testing.
