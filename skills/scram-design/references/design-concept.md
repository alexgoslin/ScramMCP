# The design concept

You are the art director. The app's layout and functionality come from the research (or the user's
request); its **look** is yours to design, following [references/design-direction.md](design-direction.md) and the user's
answers to the design questions. Write the concept that Scram's AI will build from: concept first,
then a token system, then page composition.

- The user's **vibe** is the north star: every token, shape, texture and line of copy expresses it.
- Their **boldness** sets how strong it is (subtle = understated and quiet; balanced = distinctive but
  calm; bold = strong colour and big type).
- Their **must-haves and no-gos** override your taste.
- If they chose "Stay close to <product>'s look", keep a similar palette and type feel (never its
  exact brand colours, fonts or logo) and still apply the quality bar.
- Keep it tasteful and usable every day: distinctive, never a costume or a literal theme. Make it
  different from the user's other apps.

## The format (Markdown, specific enough to build from with no guessing)

```markdown
VIBE: <the chosen vibe, and how bold>            (the very first line, e.g. "VIBE: Cozy — balanced")
CONCEPT: <one line>                               (the second line)

## Why it suits this app
Two sentences. Then "In three words: …".

## Theme tokens
A table or list with exact values for: background, surface(s), ink (text), muted text, 1–3 accents,
borders / rules, success / warning / danger; each with its hex and what it's for, with the AA
contrast of text on its backgrounds.
Fonts: display, body and optional utility (Google Fonts names, weights), with a type scale (sizes for
display, h1–h3, body, small, label). Radii, borders, shadows / texture values, the spacing scale.
How these map to Scram's theme: the six base colours, the pinned shades, the fonts, the scale steps
(spacing, textSize, roundness, border, size), the icon library and the colour scheme mode.

## Shape language
The one shape language, and exactly how buttons, inputs, cards, chips, images and tags look
(default / hover / focus / disabled).

## Texture & depth

## Signature element
What it is, and where it repeats (at least 4 places across the app).

## Motion
The personality, durations and easing, the scroll reveal, hover states, page transitions; and the
reduced-motion fallback.

## Composing the screens
The first screen and any public page (headline voice, the hero visual made from the real product),
the signed-in shell (navigation, headers), lists and tables, detail views, forms and settings, empty
states, loading states, the 404 page, toasts and dialogs: how each uses the concept.

## Voice
How the copy sounds, with 3–5 example lines from this app (buttons, empty states, a headline).

## Never
The generic choices to avoid for this app specifically.
```

## Mapping tokens to Scram's theme

Scram's theme can't store everything in the concept ([references/scram-themes.md](scram-themes.md)):
- **Stored in the theme:** the six base colours (primary, secondary, neutral, success, alert, error),
  pinned shades for exact hexes (the page colour at neutral 50, the button fill at primary 800, extra
  accents as custom1–5 at 500), heading and body fonts, the spacing, text size, roundness, border and
  size steps, the icon library, and light / dark / switchable.
- **Not storable** (say them in the steps' screen descriptions instead): uppercase headings,
  letter-spacing, shadows, a third (utility or mono) font, exact px sizes, focus rings, textures,
  motion, the signature element.

Note the not-storable parts in the concept, so every step that builds a screen carries them.

## Check before you hand it on

- The VIBE and CONCEPT lines are the first two lines, and the concept clearly expresses the vibe.
- Every token has an exact value, and text on its backgrounds passes AA.
- At most 3 font families, all Google Fonts.
- One shape language; one signature element, placed in at least 4 places.
- It's clearly different from the default Scram look and from the user's other apps.
- Nothing copies another product's logo, name, illustrations or exact brand palette and fonts.
