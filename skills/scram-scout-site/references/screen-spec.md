# The screen spec

One spec per screen type, written right after you've explored it, from the screenshot, the page
capture, the load trace, the button manifest and the click log. It's a design and engineering
audit, not a casual description: precise enough that a separate builder (Scram's AI), who never
sees the original, can rebuild a screen that is structurally right **and behaves sensibly**.
Vague language ("looks modern", "has a sidebar", "sends the message to the server") isn't
acceptable: give measurements, colour values, structure, request shapes and mechanisms.

Fill in every section. Write "not observed" rather than skipping one. Where you're reasoning rather
than observing, say so ("inferred, not confirmed by a network trace").

## The guiding idea: describe the system, not just the screen

Every control that matters is the visible tip of a workflow that spans the screen's own state, a
request to a server, and logic on the server. For each feature, answer three questions:
1. **What does it do, mechanically?** The sequence of events from the interaction to the settled
   screen. (Mostly observation.)
2. **How must the backend be built to support it?** The data it reads and writes, the shape of the
   requests, the checks, the side effects (notifications, counts, activity logs), the real-time
   channel if any. (Informed inference from the evidence.)
3. **Why is it built that way, and not a simpler way?** Latency, consistency, scale, cost, abuse
   prevention, convention. If you can't say why, you haven't understood the feature well enough to
   rebuild it: you've only described its surface.

A good theory clearly labelled as a theory is far more useful to Scram's AI than silence or false
confidence.

## Evidence tiers

- **observed**: you saw it (the screenshot, computed styles from the capture, the click log);
- **observed via network**: a request in the load trace or a click's record shows it;
- **observed via UI timing**: the screen's behaviour shows it (updated before any request
  finished, so it's optimistic; showed a spinner, so it waits for the server);
- **documented**: the product's own help pages, docs or changelog say so;
- **known**: from what you already knew about the product (`knowledge.md`), not yet seen on the
  site. Use it to fill what you couldn't see (a control you mustn't press, a screen behind a
  paywall, what other users see), labelled "known, not verified". When the site confirms it, it's
  observed; when the site differs, the site wins;
- **inferred**: reasoning from static evidence (labels, icons, disabled states, nearby text,
  confirmation text, how such features are normally built). Label it "inferred, unverified", and
  for controls you deliberately didn't click, "inferred, unverified: not clicked".

## How to fill each part

**Structure (sections 2 and 5).** From the capture's layout outline and the screenshot: the
top-level regions (navigation bar, sidebar, main area, side panel, footer) with their tags or
roles, whether each is fixed or scrolls on its own, its approximate size in px or %, flex or grid,
and how regions sit together (side by side, overlaying, pushing). Note the stacking order of
anything floating (dialogs, tooltips, menus, toasts). Trace the nesting of the main content area,
where the real complexity usually is (message list → message group → message row → avatar +
author and time + body + reactions). Give a structural skeleton in plain words or a small indented
outline, not raw HTML.

**Design tokens (section 3).** From the capture's tokens: background layers (2 to 4 shades,
darkest to lightest in a dark app), the accent colour, text colours (primary, secondary, muted),
semantic colours (success, error, warning, status, highlight), borders and dividers, as hex;
typography per role (family, size, weight, line height; branded font or system font); the spacing
rhythm (4/8/12/16/24…); corner radii by component; shadows; border widths and colours; icon style
(outline or filled, size, a known icon set if you can tell). These are recorded as reference: the
new app's look is decided separately, with the user's design answers.

**Components (section 4).** Every reusable component across the screen (globally, once): name,
purpose, appearance, and every state you saw (default, hover, active or pressed, focus, disabled,
selected, loading, empty, error). If you couldn't trigger a state, say so rather than invent it.
For each component that starts an action, point to its workflow in section 10 instead of
describing the behaviour here.

**Workflows (section 10).** For every action that plausibly talks to a server (creating, editing,
deleting, reacting, following, uploading, searching, paging or infinite scroll, switching views,
toggling settings, signing in and out, presence and typing indicators), write the full loop:
- **Trigger:** the exact action (a click, Enter, a drag and drop, reaching the end of a list, a
  timer).
- **Before anything is sent:** checks and formatting, debouncing, an instant (optimistic) update
  on screen, disabling the control so it can't be pressed twice.
- **The request:** method, address pattern, how it's authenticated (a session cookie, a bearer
  token), the payload's shape, and whether it needs an ID made on the device so a retry doesn't
  create a duplicate.
- **On the server (theory):** check the user may do it, check the input, write the records, then
  any follow-on work (fan-out to other users' feeds or open connections, notifications, search
  index, thumbnails, spam checks), and what it returns.
- **Real-time:** how the change reaches other people's screens (pushed over a socket, polled,
  refreshed), if at all.
- **Settling:** how the screen reconciles: a temporary item swapped for the saved one, "Sending…"
  replaced by a time, a rollback and an error toast on failure.
- **Failures:** offline, invalid input, a rate limit, a conflict (edited elsewhere): what the user
  sees.
- **What Scram needs:** the behaviour to rebuild, in Scram's terms where you can (tables, a
  workflow on the button, page data that reloads, Table Security for who may see what, the file
  store for uploads), stated as requirements, not code. Where Scram can't do it the same way (no
  live push), the nearest version (the screen refreshing itself every few seconds with a timer).

Worked example, "Send message":
> Trigger: the send button, or Enter in the message box (Shift+Enter for a new line, observed).
> Before sending: text trimmed; button disabled while empty; the box clears at once. The message
> appears straight away in a muted "sending" state (observed via UI timing: before any response),
> so it's an optimistic update with a temporary ID. Request (observed via network): POST
> /api/channels/:id/messages with {content: string, nonce: string} → 200 {id, content, author,
> created_at}. On the server (inferred): check the member may post, check length and rate,
> save, push to the channel's other members over their open connections, notify mentions.
> Real-time: another open tab shows it without a refresh (observed). Settling: the temporary item
> is swapped for the saved one by matching the nonce. Failure (inferred): the item turns red with
> "Retry". Why: an instant send matters for a frequent action; waiting for the server would feel
> sluggish. What Scram needs: a messages table (channel, author, content, created_at), a send
> workflow that inserts and returns the row, the list reloading after each send, and a timer
> on the screen that refreshes the list every few seconds for others' new messages (Scram has no
> live push).

**Why (section 11, and inline in section 10).** For each workflow and each non-obvious structural
or visual choice, a sentence or two on why it's plausibly built that way. Lenses: perceived speed
against correctness (optimistic updates, skeleton loaders, cached data shown first); showing
something now against blocking until everything agrees; cost and scale (why lists paginate, why
uploads go to a separate file store); trust boundaries (risky actions wait for the server and
confirm, small ones update at once; the server re-checks everything the screen checks); what lives
only on the device (drafts, open panels, scroll position) against what the server owns (anything
others see, permissions, billing): visible in what survives a reload; a dialog for a quick side
task against a page for a main, bookmarkable one; a sidebar that collapses on small screens; and
plain convention ("every app in this category does it this way, so users expect it": say it
plainly).

**Each screen (section 5).** Top to bottom, left to right, in the order to build it: what's in each
region, which components appear where, the kinds of data shown (placeholders, not real people's
data), interactions and motion, what changes at 768 and 375 px (observed if you checked, otherwise
inferred), and pointers to the workflows it starts.

**The testing mandate (section 13).** You never build or test anything yourself. This section is
the standard you hand to Scram's AI, written as hard requirements (see the template).

## The template

```markdown
# Screen Spec: {screen name} ({product or site}, {address pattern})

## Meta
- Source address(es):
- Explored: {date}; how: {browser with clicks / browser read-only / documentation only}; mode: {safe / full}
- Screen type: {type}; screen sizes checked: {1440 / 768 / 375, or which}
- Evidence used: {screenshot, page capture, load trace, click log, docs, what I already knew}
- Best-of on this screen: {★ items from `best-of.md` that live here, or "none"}

## 1. Screen inventory
| # | Screen or state | What it is | Screenshot |
|---|---|---|---|
(this screen, plus each dialog, menu, tab or state the click log revealed, as its own row)

## 2. Global layout / app shell
- Regions (name, position, fixed or scrolling, size, flex or grid):
- Stacking and layering:
- Nesting outline (indented):

## 3. Design tokens (reference only: the new app's look comes from the design questions)
### Colours
| Token | Hex | Used for |
|---|---|---|
### Typography
| Role | Font family | Size | Weight | Line height |
|---|---|---|---|---|
### Spacing scale
### Shape and elevation
- Corner radius by component:
- Shadows:
- Borders:
### Icons

## 4. Component inventory
### {Component}
- Purpose:
- Appearance:
- States seen: default / hover / active / focus / disabled / selected / loading / empty / error (say which were seen)
- Starts workflow(s): {pointers to section 10}
- ★ Best-of: {if it's one of the things that make the product great: which, and every detail of how it feels: speed, feedback, shortcuts, undo, what makes it pleasant}

## 5. Per-screen detail
### {Screen or state}
- Layout, in build order:
- Components used:
- Content (kinds of data; placeholders for personal data):
- Interactions and motion:
- At 768 px and 375 px:
- Workflows started here: {pointers to section 10}

## Button manifest (every button on this screen)
| Button | What it does | Worth building? | Clicked? |
|---|---|---|---|
### What each click did
(the records from the click log, and the typing tests)

## 6. Navigation and structure
- Navigation:
- Dialogs against full pages:
- In-app navigation against full page loads (inferred, and why it matters):

## 7. Asset manifest
| File | Screen | Width |
|---|---|---|

## 8. Not observed
- {what you couldn't see or verify on this screen: states you couldn't trigger, controls not
  clicked (blocked, unsafe, or over budget), parts behind a login, other screen sizes not checked}

## 9. Theorised backend architecture
- API style (REST, GraphQL, RPC, mixed), with evidence:
- How users are authenticated (session cookie, bearer token, sign-in redirect), with evidence:
- Real-time channel (WebSocket, server-sent events, polling, none seen), with evidence:
- Core data model (inferred): Entity → key fields → relates to:
- Files and media (uploaded to the app server, or to a separate file store), with evidence:
- What's kept on the device (storage and cookie key names) and what that suggests:
- Other services involved (payments, email, analytics, maps…), with evidence (request hosts, script hosts):
- Overall theory, with the observations behind it:

## 10. Feature workflow library
### {Action, e.g. "Add a card"}
- Screen(s):
- Evidence: observed via network / observed via UI timing / documented / inferred
- Trigger:
- Before anything is sent:
- Request (method, address pattern, payload shape), inferred parts marked:
- On the server (theory):
- Real-time to others:
- Settling:
- Failures:
- What Scram needs:
- Why:

## 11. Design rationale (why)
- {Decision}: {the likely reasoning}

## 12. Open questions
- {decisions only the user can make about how to build this in Scram (also in open-questions.md),
  workflows you could only theorise, and same-site links to screens not explored}

## 13. Testing and no-hardcoding mandate (instructions for Scram's AI)
- Nothing hardcoded: every value that looks like data ({this screen's data: names, counts,
  times, list items, statuses}) comes from the database and changes when it changes. A value that
  can't change through use of the app is hardcoded, and that's not acceptable.
- Every workflow in section 10 is built end to end, not just its first visible step.
- Every component state in section 4 can be reached through real use, not just styled.
- Test each feature as soon as it's built, before moving on: a feature isn't done until it's tested.
- For each workflow: the normal case; edge cases (empty, very long input, zero / one / many items,
  pressed twice quickly, a refresh half-way); failures (invalid input, no permission) shown
  clearly, not swallowed; the same data shown correctly everywhere it appears; desktop, tablet and
  mobile.
- One final pass over the whole app once everything is built, for anything one feature broke in
  another.
```

## Writing notes

- **Product focus:** business elements on the screen (footer links, ads, help and legal links,
  upsell and app-download banners, links to other subdomains) get one line in sections 1 or 5
  saying they exist as static links: no components, workflows or backend theory for them.
- **The user's instructions:** leave out any area they said to ignore, even if it's on screen.
- **Personal data:** replace names, handles, emails, message text, avatars and real people's
  follower counts with realistic placeholders of the same shape; keep the interface's own labels
  and structure. Never paste tokens or IDs: describe their shape.
- **Branding:** record the original's colours and fonts in section 3 as reference only, and never
  its logo or illustrations as assets to reuse.
- **Densely written:** short bullets and compact tables, no filler, no copying the capture data
  wholesale (summarise link and control lists by group), no repeating one fact in several sections.
- **After the first screen:** sections 3, 9, 11 and 13 contain only what's new or different on this
  screen; otherwise write "Same as the site-wide spec; nothing new on this screen." Put the effort
  into sections 1, 2, 4, 5, 10 and the button manifest for what's specific to this screen.
- **Not seen:** other screens are written up separately; list same-site links you haven't explored
  as candidate screens in section 12 rather than inventing them.
- **The button manifest** comes from [references/button-audit.md](button-audit.md): every button on the screen, what
  it does (observed when clicked, otherwise inferred), whether it's worth building and why, and
  whether it was clicked. Every "build" button is described fully in sections 4 and 10.

## The quality bar (before you call the scouting done)

- Every screen you explored has its detail in section 5 and its screenshots in section 7.
- Sections 8 and 12 list everything you deliberately didn't click (blocked controls, login walls,
  external links) rather than leaving it out silently.
- Every colour, font and size is an observed value or marked as approximate.
- Every control that isn't purely on-screen state has a workflow in section 10, from trigger to
  settling, honest about its evidence.
- Section 9 is one coherent theory: its data model, authentication and real-time channel could
  actually produce the behaviour in section 10, not a checklist filled in separately.
- Every non-obvious choice has a "why": a real reason, not a restatement.
- Nothing inferred is written with the confidence of something observed.
- A builder who has never seen the original could build something structurally correct and
  behaviourally coherent from it: not just similar-looking, and not a shell with dead buttons.
- Every best-of item that lives on this screen is marked ★ and described in full, every state,
  as it actually feels to use.
- What you already knew is used, marked known where the site didn't show it, and corrected where
  the site differs.
- You haven't copied the original's branding, marketing copy or anyone's personal data.
