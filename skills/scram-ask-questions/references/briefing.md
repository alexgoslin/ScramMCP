# The research briefing

A plain-English document for the user, written after the research and their answers, so they can
check you understood before anything is built. It's only for them: the build follows the screen
specs (or the blueprint) and the decisions.

Write it for someone who isn't technical: short paragraphs and bullet lists, "you" for the reader
and "I" for yourself, no marketing tone, concrete and specific to this product, never generic.
Don't invent features or screens the research doesn't show: anything unclear goes under "To
double-check".

```markdown
# Research briefing: {what we're building}

_Written {date}, after the research and your answers. This is for you to read; the build follows
the specs and your decisions._

## In a nutshell
3 to 5 sentences: what the product (or category) is, what our app will be, and the main choices.

## What I researched
The screens explored, by name, with their addresses; how I explored them (opened pages, tried
buttons and menus, typed into search boxes without sending, noted what the site loaded, or read
its help pages and reviews); and what I deliberately didn't touch (anything that changes or
deletes data or the account, areas out of scope).

## What I already knew, and what I found
In a few lines: what I knew about the product before exploring, what the site confirmed, and what
was different or new.

## What I understood the product to be
Who it's for, the main things people do with it, and the main "things" it keeps track of (posts,
bookings, customers…) and how they relate.

## What makes {product} great, and how we'll keep it
The best-of list in plain words: each thing people love about it, and how our app keeps it
(or the nearest version, where Scram can't do it exactly, and why).

## What we'll build
One ### section per core feature: what it lets people do, the screens involved, the information
behind it, and in a sentence or two how it will work in Scram (pages, database tables, sign-in).
Use only what the research shows.

## What we're leaving out, and why
Each left-out feature with its reason.

## Your answers
Each question, the answer that will be used, and in a few words what that changes. (Or: "No
questions were needed.")

## Where Scram's limits change things
Features that will be simplified because Scram can't do them yet (for example a screen that
refreshes itself every few seconds instead of instant live updates), and what the simpler version
is. Or "None".

## To double-check
What I guessed or couldn't see (behind a login, buttons I didn't press), so you can correct me.

## What happens next
The plan from here: I write small build steps (Setup first, then one feature at a time, each
with what it's for and a quick check), create a Scram project, and give Scram's AI one step at a
time; it builds and checks each one in Run mode while I supervise. You can message me at any time
to change direction, skip or redo something, or pause.
```

Save it as `briefing.md` in the run folder and show it (or a link to it). If the user chose plan
approval, ask for a go-ahead or corrections and wait; if they chose straight into building, share
it in short and carry on. Corrections, whenever they come, become **Changes from the user** in
`run.md` and are applied from then on.
