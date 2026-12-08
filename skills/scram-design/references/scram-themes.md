# Scram's themes: the rules, the examples, and sending one

A Scram project holds one or more named themes; each app (frontend) uses one. A theme is written as
the exact call Scram's AI makes to its theme tool (`manageThemes` with a `createTheme` operation), as
a TypeScript document, so Scram's AI passes it through instead of interpreting it. Check every rule
below before you send it: Scram rejects or misreads a theme that breaks them.

## The theme object (the createTheme payload)

```ts
{
  id: "bakehouse",                    // lowercase slug of the name: a–z, 0–9 and hyphens
  themeName: "Bakehouse",             // required
  description: "One sentence: the look and who it's for.",   // required
  baseColors: {                       // all six main roles required, each #RRGGBB
    primary: "#…", secondary: "#…", neutral: "#…",
    success: "#…", alert: "#…", error: "#…",
  },
  colorShadeOverrides: {              // optional pins: role → shade → #RRGGBB (or null to remove a pin)
    primary: { "800": "#…" },
  },
  fonts: { heading: "Fraunces", body: "Inter" },   // optional; one Google Font name each
  spacing: 5, textSize: 3, roundness: 4, border: 1, size: 2,   // optional steps
  iconLibrary: "lucide",              // required
  colorSchemeMode: "light-only",      // required
  reasoning: "Why this theme exists", // optional; defaults to the description
}
```

No other keys: only `id`, `themeName`, `description`, `baseColors`, `colorShadeOverrides`, `fonts`,
`spacing`, `textSize`, `roundness`, `border`, `size`, `iconLibrary`, `colorSchemeMode`, `reasoning`.

## The rules (as of November 2026)

**Colours**
- `baseColors` needs all six main roles: primary, secondary, neutral, success, alert, error. Each is a
  hex with the `#` and 6 digits, like `#26252C`. No other roles there.
- A base colour sets the role's **hue only**: shades 50–950 are generated at fixed lightness, so the
  base hex itself appears nowhere. To get an exact hex, pin it in `colorShadeOverrides`.
- Shades are `50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950`. Pins use those names, as
  strings.
- Pin only what the design depends on: usually the brand hex at 500, or the button fill at 800. Never
  hand-set whole scales.
- Solid buttons: fill = primary 800, label = primary 50. If you pin one, pin and check both, so the
  pair keeps contrasting (4.5:1). Never reuse primary 50 for anything else.
- `custom1`–`custom5` have **no base colour**: they exist only as pins, at 500.
- Never use `surface` or `content` (legacy roles), in base colours or pins.

**Dark**
- Make a theme dark with `colorSchemeMode`: `dark-only` or `switchable`, never with dark hexes. The
  three modes are `light-only`, `dark-only`, `switchable`.
- Dark modes reverse the scale (50 = darkest), so "neutral 50 = page, neutral 900 = text" works in
  every theme.
- Pins land on one variant: dark for dark-only, light otherwise. The dark side of a switchable theme
  can't be pinned from the chat: the user sets it in Scram's theme editor if it matters (tell them).
- Pins stay until set to `null`, even when base colours change. When replacing a theme, set the old
  pins to `null`.

**Scales (steps, not px)**
- `spacing` 0–9 (default 5), `textSize` 0–9 (default 3), `roundness` 0–9, `border` 0–4, `size` 0–4
  (default 2: button heights and icon sizes). Whole numbers only.
- Body text: 14 px at textSize 0–1, 16 px at 2–6, 18 px at 7, 20 px at 8, 22 px at 9. Headings grow
  with it. Roundness lg: 2 px at 0, 8 px at 4, 20 px at 9.

**Fonts and icons**
- `fonts` has only `heading` and `body`, each **one** Google Font name, with no fallback stack (no
  commas, no "sans-serif"). Commercial fonts aren't available: pick the closest Google Font.
- `iconLibrary`: `feather`, `hero-outline`, `hero-solid` or `lucide`.

**Not storable in a theme** (say them in the page requests instead): uppercase headings,
letter-spacing, shadows, mono fonts, exact px sizes, focus rings.

A project can hold several named themes, chosen per app. Switching in the editor and asking Scram's
AI to switch change the same setting: whichever happens last wins. The theme list's "used by" can be
wrong: check which theme the running app shows.

**Before sending, also note:**
- a switchable theme with pins: its pins land on the light side only (tell the user the dark side is
  set in Scram's theme editor);
- only one end of the button pair pinned (primary 800 or primary 50 but not both): check the button
  label still reads clearly.

## The six example themes

Already checked against these rules; each file in assets/themes/ is the exact message to send, with
its own "Done when" line:

| File | Look | Mode |
|---|---|---|
| [assets/themes/theme-1-scram.ts](../assets/themes/theme-1-scram.ts) | Matches scram.com: warm cream page, near-black ink buttons, teal accents, lime and peach highlights (Archivo / Inter) | light |
| [assets/themes/theme-2-ledger.ts](../assets/themes/theme-2-ledger.ts) | Dense, sober finance and back-office: cool slate, one confident blue, tight corners, compact spacing (IBM Plex Sans) | light |
| [assets/themes/theme-3-midnight.ts](../assets/themes/theme-3-midnight.ts) | Dark developer tool: near-black, electric violet, cyan and lime accents (Space Grotesk / Inter) | dark |
| [assets/themes/theme-4-atelier.ts](../assets/themes/theme-4-atelier.ts) | Editorial, magazine look: warm paper, black ink, an oxblood accent, a high-contrast serif, near-square corners (Fraunces / Libre Franklin) | light |
| [assets/themes/theme-5-playground.ts](../assets/themes/theme-5-playground.ts) | Bright, friendly consumer look: coral and sunflower on cream, rounded type, the roundest corners and thickest borders (Fredoka / Nunito) | switchable |
| [assets/themes/theme-6-clinic.ts](../assets/themes/theme-6-clinic.ts) | Accessibility-first public service (healthcare, local government, charities): calm teal, high contrast, 18 px body text (Lexend / Atkinson Hyperlegible) | light |

Use one as it is when it fits the vibe, or as a starting point. A theme of your own starts from
[assets/theme-template.ts](../assets/theme-template.ts).

## The message to send

Send the theme as one message in Scram's AI chat, with the target app open in the editor (paste it,
or attach it as a `.ts` file with a one-line pointer such as "Attached: theme-bakehouse.ts — make
this theme exactly as written and apply it to this app."). For your own theme, write it in exactly
this form (an example theme's file is already in this form):

```ts
// ============================================================================
// Scram theme: "Bakehouse"
//
// Warm, friendly bakery ordering app: cream page, cocoa ink, raspberry accent.
//
// For Scram's AI: call manageThemes with the payload below exactly as written.
// If a theme named "Bakehouse" already exists, send the same values as
// editTheme instead (changes.colors = baseColors), and set any existing pin
// not listed below to null. Then applyTheme it to this app.
// Build nothing else.
//
// Done when: the page is cream #FBF6EE and a test button is cocoa #3B2A20 with a near-white label and 8 px corners.
// ============================================================================

export {};
const call = {
  "explanation": "Bakehouse theme",
  "operations": [
    {
      "createTheme": {
        "themeName": "Bakehouse",
        "description": "Warm, friendly bakery ordering app: cream page, cocoa ink, raspberry accent.",
        "baseColors": { "primary": "#3B2A20", "secondary": "#B83A5B", "neutral": "#8A8178", "success": "#2F7D32", "alert": "#D9922B", "error": "#C0392B" },
        "colorShadeOverrides": { "primary": { "800": "#3B2A20" }, "neutral": { "50": "#FBF6EE" } },
        "fonts": { "heading": "Fraunces", "body": "Inter" },
        "roundness": 4,
        "iconLibrary": "lucide",
        "colorSchemeMode": "light-only",
        "id": "bakehouse",
        "reasoning": "Warm, friendly bakery ordering app: cream page, cocoa ink, raspberry accent."
      }
    }
  ]
} satisfies ManageThemes;

// Read back, from the stored theme (not from this file):
//   1. Theme id, name, colour scheme mode, both fonts
//   2. Every pinned shade with its stored hex and variant (light or dark)
//   3. The scale levels as stored
//   4. Which app now uses this theme
// Then stop.
```

The **Done when** line is one line a person can check by eye in Run mode: exact colours, corners,
sizes ("the page is cream #F9F4EC and a test button is ink #26252C with 8 px corners"). Every theme
needs one.

## Check it

1. Scram's AI reads back what it stored: compare the id, name, mode, fonts, every pin (with its
   variant), the scale steps and which app uses it, against what you sent. Fix any difference with a
   short follow-up message.
2. Check the "Done when" line yourself **in Run mode** (the editor preview can be stale): switch Run
   on, look at the running app (a screenshot; with a browser that can run JavaScript in the page, the
   computed background colour, button colour and corner radius), at desktop size at least.
3. Scram's AI can't see colours, fonts or sizes itself: don't ask it to confirm the look; tell it
   what you see if something's off.

## Using the theme in pages

In pages, use theme roles, never raw values:
- neutral 50 = page · neutral 100 = cards, navigation and inputs · neutral 200 = borders
- neutral 600 = muted text · neutral 900 = text
- primary 100 = tints · primary 700 = accent text and icons
- primary 800 / 50 = solid button fill / label (set by the platform)

Written this way, one page works under every theme, light or dark.
