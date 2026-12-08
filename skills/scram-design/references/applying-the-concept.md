# Carrying the concept through the build

The design concept is the source of truth for the **look**; the research (screen specs, a
blueprint) or the user's request gives the layout, screens and behaviour. It overrides the original
site's visual styling and any design notes in a blueprint.

## 1. The theme comes first

- The theme is built before any page: in **Step 0 (Setup)** of a step-by-step build, or **batch 0**
  of a TypeScript brief. Send it with the theme message ([references/scram-themes.md](scram-themes.md)) and check its
  "Done when" line in Run mode before the next step.
- Step 0's context carries the full token list (colours by role and shade, fonts, type scale, radii,
  borders, shadows / texture, spacing). Setup's checklist includes "pages use the theme's values,
  with no raw colours or sizes typed into components".

## 2. Every step's context carries the design

Put this in the core context of every step (the [`scram-plan-build`](../../scram-plan-build/SKILL.md) skill's step file has a
`## Context` section for it):

```markdown
## Design (the look this app must have)
- VIBE: <vibe — boldness>: the feeling every screen must have.
- CONCEPT: <concept line>
- Use the project theme set up in Setup (colours, fonts, type scale, radii, shadows/texture, spacing) for everything; nothing hard-coded. Shapes, the signature element, motion and copy voice follow the concept. If a screen would look generic (plain white, default blue buttons, plain cards), restyle it to the vibe.
```

Repeat the key tokens there too, so every step keeps them even when Scram's AI has lost earlier
chats.

## 3. Every screen says how it uses the concept

In each step's "Screens and controls" (its `Page*` functions: the layout and look go in `// UI:`
comments, next to the controls they describe):
- **Layout** from the research; **look** from the concept: say which theme roles each region and
  control uses (neutral 50 page, neutral 100 cards, primary 800 buttons…), never raw hexes or px.
- **Shape language:** how this screen's buttons, inputs, cards, chips and images follow it, with
  their default / hover / focus / disabled states.
- **The signature element:** where it appears on this screen, when it does.
- **What the theme can't store:** uppercase headings, letter-spacing, shadows, the utility or mono
  font, focus rings, textures, motion. Say them here, exactly, each time they apply.
- **Voice:** the exact copy for headings, buttons, empty states, errors and toasts, in the concept's
  voice.
- **Empty, loading and error states, 404 pages and toasts** get the concept treatment too.

## 4. Checking the look

Scram's AI can't see the result: it can't read computed colours, fonts or sizes, or judge contrast.
So the look is checked by you, in Run mode:
- after the theme: its "Done when" line;
- as screens are built: a screenshot when something looks off; tell Scram's AI exactly what's wrong
  ("the Save button is default blue, not primary 800 cocoa; cards have no 8 px corners");
- at the end, in the final review of the whole app (if you have the [`scram-review-app`](../../scram-review-app/SKILL.md) skill, use
  it): does every screen follow the concept (palette, fonts, shape language, signature element,
  voice)? Report screens that look generic or off-concept: a default white background, default blue
  buttons, plain cards, mixed corner radii, a font that isn't in the theme. Check AA contrast,
  visible focus, no sideways scrolling or clipped text at 1440 / 768 / 375 px, and that signed-in
  screens look like the same brand as any public page.

Fixes go to Scram's AI as one clear list, each with the page, the element, what's wrong and what it
should look like instead.
