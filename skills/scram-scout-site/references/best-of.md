# What makes it great (the "best of" list)

People rarely want just a list of a product's features. They want what makes the product **good**: the
reasons its users chose it and stay. A rebuild that has every feature but loses those feels cheap.
So, alongside the screens, find out what the best things about the product are, write them down
as a short ranked list, and keep them in mind through every later stage, so they survive into the
app Scram builds.

## Where the best things come from

Combine three sources, and say which each item came from:
1. **What you already know** ([references/prior-knowledge.md](prior-knowledge.md)): what the product is known for, what
   people praise.
2. **What users say**, with web search: reviews and comparisons ("why I switched to {product}",
   "{product} vs {competitor}", review sites, app store reviews, community forums, discussion
   threads). Prefer specific, repeated praise over marketing claims; note where you found it.
3. **What you see while exploring**: the details that make it pleasant to use, which users may not
   name but would miss: speed and instant feedback, sensible defaults, forgiving undo, keyboard
   flow, empty states that teach, how little it asks of you, how it handles errors.

## What counts

A "best of" item is specific and something a person would notice is missing. For example:
- "Dragging a card to another list is instant and shows exactly where it'll land", not "good UX";
- "Search finds anything from anywhere with one shortcut, and results appear as you type";
- "Creating a task takes one line: type and press Enter; details come later";
- "Every change can be undone for a few seconds from the toast";
- "The board stays fast and readable with hundreds of cards".

Leave out marketing claims nobody can check, brand assets (logos, illustrations, the name), and
things that are the company rather than the product (pricing, integrations marketplace).

## The list (in `best-of.md`, or the chat)

Usually 5 to 10 items, the most important first:

```markdown
# What makes {product} great

| ★ | What it is | Why users love it | Evidence | Where it shows | How we keep it in Scram |
|---|---|---|---|---|---|
| 1 | {specific quality or interaction} | {the user benefit} | {known / observed on {screen} / reviews: {source}} | {screens, controls} | {in Scram terms: e.g. "a custom drag-and-drop component (HTML Element + Run Code) with a drop indicator"} |
| … |

## Can't be kept exactly in Scram
- {item}: {which Scram limit}, and the nearest version that keeps its spirit (for the user to decide).
```

## Keep them in mind, all the way through

Each later stage checks against the list:
- **Exploring:** spend your clicks on the best-of features first, and document them in the most
  depth: every state, every detail of how they feel, marked **★** in the screen spec.
- **Scope:** every best-of item is in the core scope. If one needs something Scram can't do yet,
  don't drop it quietly: write the nearest version and make it one of the user's questions.
- **The questions and briefing:** never propose dropping a best-of item to save effort; the
  briefing has a "What makes it great, and how we'll keep it" section.
- **The design:** best-of items about how it feels (calm, dense, fast, playful) shape the concept.
- **The build steps:** the plan carries the list; each step that builds a best-of item marks it ★,
  spells out every state, and says why it matters. Never a simpler substitute (Move up/down buttons
  for dragging, a reload for an instant update) unless Scram's AI reports it can't.
- **Supervising and the final review:** a ★ item that works but feels worse than described isn't
  done; check each one by hand at the end.

## Tell the user

Show the list in a few lines when the research is done: "What makes {product} great, and what
we'll keep: {top items}." Ask if anything they love is missing: it's often the very thing they
came for.
