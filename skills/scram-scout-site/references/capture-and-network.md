# Capturing a screen and its network requests

Each new screen type gets: a screenshot, a page capture (structure, design tokens, controls,
storage key names, third-party scripts, visible text), and the requests it made while loading and
while you used it. Use the best tools you have, and say in the spec what you used.

## The screenshot

At desktop width (about 1440 px) for every screen. For the main screens (the app shell, the main
list, the main detail view), also at tablet (768 px) and phone (375 px) widths if your browser can
resize the window or emulate a device. Menus and popovers you opened are captured once, at
whatever width you're on: resizing can close them. Zoom in on small details that matter (an icon
row, a status dot, a hover toolbar). Name screenshots `{screen-name}_{width}.png` if you save them.

## The page capture

**If you can run JavaScript in the page** (for example Claude in Chrome's JavaScript tool, or the
browser's developer console), run [`scripts/capture-page.js`](../scripts/capture-page.js): paste its whole content as the code
to run. It returns one JSON object:
- `url`, `title`, `viewport` (size, pixel ratio, page height), `colorScheme`;
- `layout`: the page's main regions as an indented outline, with each region's tag, role and
  label, its size and position in pixels, display (flex or grid), position (fixed, sticky,
  absolute), whether it scrolls on its own, its stacking order (z-index) and background colour;
- `tokens`: the most used text colours, backgrounds, borders, fonts (family, size, line height,
  weight), corner radii, shadows and spacing values, each with how often it appears;
- `typography`: the computed style of each text role (h1, h2, h3, p, a, button, input, small,
  label);
- `controls`: every visible button, link, tab, menu item, switch, checkbox and text box, with its
  role, label, address (links), state (disabled, pressed, selected, current, expanded, opens a
  menu or dialog) and input type;
- `forms`: each form's method and action and its fields (type, name, required, length limits,
  patterns);
- `images`: alt text and sizes;
- `storage`: the **names** of localStorage, sessionStorage and cookie keys, never their values;
- `thirdPartyScripts`: the hosts of scripts from other sites (hints at payments, analytics, chat,
  maps, video, search);
- `text`: the visible text, cut off at a limit.

Colours and sizes from it count as **observed** (computed style). It reads the page only; it
changes nothing.

**If you can't run JavaScript:** use your browser's page reading (the accessibility tree or page
text) for the controls and text, the screenshot (zoomed in where needed) for layout and style, and
mark colours, sizes and fonts as "approximate, from the screenshot".

## The network requests

What the screen loads and what each action sends are the best evidence of how the system works.
Use, in this order:

1. **A network tool in your browser** (some browser tools can list the page's network requests),
   or the browser's developer tools (Network panel, with Fetch/XHR, WebSocket and EventSource
   shown). You see the method, the address, the status, the request body, the response and
   WebSocket messages.
2. **[`scripts/list-requests.js`](../scripts/list-requests.js)**, if you can run JavaScript in the page. The first time you run
   it on a page it lists the requests since the page loaded and sets a mark; each later run lists
   the requests since the previous run, and sets a new mark. So: run it just before an action
   (that sets the mark), do the action, run it again (those are the action's requests). It shows
   the address (query values hidden), the kind (fetch, XHR, beacon…), timing and size, and the
   status where the browser exposes it. It can't see request methods, bodies or WebSocket
   messages: infer the method from the action ("Like" → probably POST), and say so.
3. **Nothing available:** describe the workflows from what the screen does (instant update or
   waiting, spinners, error states, what survives a reload) and mark them "inferred".

### What to record about each request

- method and address pattern: the path with IDs as `:id` and query **keys** only, values hidden
  (`GET /api/boards/:id/cards?limit=…&cursor=…`); for other hosts, the host too;
- the kind (fetch, XHR, document, WebSocket, EventSource) and the status, or FAILED and why;
- the content type;
- the request body's **shape** (its field names and value types, cut short), and the response's
  shape (its keys and value types, cut short, for JSON and text);
- for WebSockets, the first few messages each way (→ sent, ← received), cut short, as shapes.

Never paste tokens, cookies, session IDs, emails, or anyone's IDs or personal data verbatim:
describe their shape ("a 32-character hex token in an Authorization header"). Ignore analytics and
monitoring noise: Google Analytics and Tag Manager, DoubleClick, Facebook, Hotjar, Segment,
Sentry, Datadog, New Relic, Mixpanel, Amplitude, Clarity, Optimizely, Intercom, FullStory, and
beacon or "collect" pings (mention once that they exist, if at all). Skip `data:` addresses and
plain image, font and stylesheet loads.

### The load trace

For each new screen: mark the network, open the screen, scroll down to the bottom twice (to
trigger lazy loading and pagination), wait for requests to settle, scroll back to the top, then
list the requests since the mark (the 40 most informative, one line each, duplicates once). That's
the spec's "Network trace: page load and scroll".

### Requests per action

For every click and every typing test, mark before and list after ([references/button-audit.md](button-audit.md)),
and put the requests in that action's record. Use the real shapes in the spec's backend and
workflow sections, with the evidence tier "observed via network".

## Storage and cookies

Only the **names** of storage keys and cookies (the capture script gives them). They hint at what
the app keeps on the device (a draft, a theme preference, a feature flag, a session) against what
it always fetches. Never read or record their values.
