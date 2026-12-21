---
name: scram-design
description: Give a Scram app its own art-directed look: design questions, a design concept with theme tokens, Scram's theme rules and example themes, and sending the theme to Scram's AI.
---

# Designing a Scram app

The default look is safe, generic and forgettable: a white background, a centred hero, three
identical icon cards, a soft gradient and a blue button. Never ship that. Every app should look as if
a design studio made it for this product alone, and no two of the user's apps should look as if they
came from the same tool. When the app recreates another product's features, its **layout and
behaviour** come from the research, but its **look** is designed here, from the user's answers.

## The routine

1. **Ask the three design questions** ([references/design-questions.md](references/design-questions.md)), unless the user has already
   said what they want: the vibe (8 options suited to this app, one recommended), how bold (Subtle,
   Balanced, Bold), and must-haves or no-gos. Ask them with any other open questions, in one message.
   If the user says "your call", or chose to go straight into building rather than approve the
   plan first, don't ask: use your recommendations and tell them in one line what you chose.
2. **Write the design concept** ([references/design-concept.md](references/design-concept.md)), following the design rules
   ([references/design-direction.md](references/design-direction.md)), and keeping the feel of any best-of items from the research
   (`best-of.md`) that are about how the product feels (calm, dense, fast, playful, forgiving): first line `VIBE: <vibe> — <boldness>`, second line
   `CONCEPT: <one line>`, then why it suits the app, the theme tokens with exact values, shape
   language, texture and depth, the signature element, motion, how each kind of screen uses it,
   the voice, and what never to do. Save it as `scram-run/<app-slug>/design-concept.md` if you can
   write files. Show the user the VIBE and CONCEPT lines and the palette.
3. **Turn the tokens into a Scram theme** that passes Scram's theme rules ([references/scram-themes.md](references/scram-themes.md)):
   all six base colours, pins only for the exact hexes the design depends on, fonts as single Google
   Font names, scales as steps (not px), an icon library, and the colour scheme mode. Or start from
   one of the six example themes (assets/themes/) when one fits the vibe, and adjust it. Check every
   rule before sending: a theme Scram rejects or misreads costs a round.
4. **Send it to Scram's AI as the exact theme call**, written from [assets/theme-template.ts](assets/theme-template.ts), with a
   "Done when" line a person can check by eye in Run mode, and the read-back. It's the first thing
   built (Step 0, or batch 0 of a brief), before any page.
5. **Check it in Run mode**, not in the editor preview: the "Done when" line, and the read-back
   against what you sent.
6. **Carry the concept into every step** ([references/applying-the-concept.md](references/applying-the-concept.md)): the VIBE and CONCEPT
   lines in every step's context, theme roles instead of raw values, and each screen saying how it
   uses the shape language, the signature element and the voice. At the end, review the finished app
   against the concept.

## Rules

- **The vibe is the north star.** Every colour, font, corner and line of copy expresses it. The
  boldness sets how strong it is. The user's must-haves and no-gos override your taste.
- **Distinctive but tasteful:** a grown-up product people would use every day. Inspiration from
  outside software (print, architecture, materials, a decade, a craft) seasons the details; never a
  costume or literal theme (a construction site, a kitchen ticket, a casino, a spaceship cockpit).
- **Different from the user's other apps:** if it resembles one of their earlier projects (same
  palette, fonts or layout tricks), change it. Ask the user which apps they've built before, if you
  don't know.
- **Recreating another product:** its look is a reference for the vibe question only ("Stay close to
  <product>'s look" is one of the options). Never copy its logo, name, illustrations, copy or exact
  brand palette and fonts.
- **Everything comes from theme tokens.** No one-off colours, fonts, radii or shadows in pages.
  Write pages in theme roles (neutral 50 = page, neutral 900 = text…), so one page works under every
  theme, light or dark.
- **Quality bar:** AA contrast, visible focus states, reduced-motion support, at most 3 font families,
  no horizontal scroll or clipped text at 1440 / 768 / 375 px, and the signed-in screens look like
  the same brand as any public page.
- Scram's AI can't see the result: it can't read computed colours, fonts or sizes. You check the look
  yourself, in Run mode, with screenshots at each size.



## Version

Scram Recreate version 1.4.1. Once per conversation, before you start, check for a newer version:
open [the Scram Recreate page](https://raw.githubusercontent.com/alexgoslin/ScramMCP/main/recreate.md) and compare its "Current version". If it's newer,
offer to update in one line ("A newer version of Scram Recreate is out (…; you have 1.4.1). Shall
I update it?"), and on a yes follow that page's "Saving or updating the skills". If you can't open
the page, carry on.
