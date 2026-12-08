# Scram's editor: a map

Every screen, panel and control of Scram's editor. "Scram's AI" is the builder in the editor's
chat. Use this to read screenshots and to find any control.

## Quick reference

- **Scram's AI can only build, and test its own work in Run mode.** It can't switch Edit/Run,
  change the preview size, close panels or click anything in the editor around its chat. You do
  all of that. Never ask it to.
- **The page view** (where building happens): AI chat on the left (its box at the bottom, with a
  paperclip "Attach files" and a send arrow), the page canvas in the middle, page settings on the
  right. Address: `editor.buildwithscram.com/branch/<branch>/fe/app/<frontendId>/page/<pageId>`
  (sometimes ending `/settings`).
- **Run mode**: the **Edit / ▷ Run** tabs at the top right of the canvas. Run = `preview=run` in
  the address; Edit = no `preview` parameter. In Run mode the canvas toolbar becomes Refresh ·
  Change favicon · path box · external preview link · Preview size · Edit/Run, and the status
  reads "Running frontend".
- **Preview size**: the device-icon button "Preview size, Desktop/Tablet/Mobile" next to Edit/Run
  opens a menu with Desktop / Tablet / Mobile. Choosing one closes the menu and sets
  `breakpoint=desktop|tablet|mobile` in the address. Works in Edit and Run mode.
- **Back to the page view with the AI chat, from anywhere**:
  1. Press Escape (closes most menus and dropdowns).
  2. Close any panel in the way: Plans ×, Activity ✕, "Close history", "Close theme panel".
     Warnings/Errors dialogs close by clicking the same warnings/errors icon again (Escape doesn't).
  3. On a workflow or data canvas, click **‹ Back** (top left of the canvas; repeat if nested).
  4. Click the **frontend tab** in the top bar (left of "More", named after the frontend, e.g.
     "Frontend 1"). It's a dropdown: the frontend's page list with a search, "Add Page" (never
     click) and "Configure Frontend" at the bottom; click a page entry. If you land on Configure
     Frontend (`…/fe/app/<id>/manage` or `…/fe/app/<id>`), open the page list ("Current page: …
     Open page list.") and click a page entry (e.g. "Home Page /").
  5. If the AI chat section is collapsed, click its header chevron (^) once.
- **Keyboard**: Escape also unselects a selected component. **Never press Delete/Backspace or
  Ctrl+X/Ctrl+V on the canvas** (they delete, cut or paste the selected component); Ctrl+Z undoes
  a slip. `?` shows Scram's shortcut list. Don't right-click the canvas or the Page Structure tree
  (menus that insert, delete or duplicate components).
- **Component editing mode**: if the left column shows "Component Structure" instead of "Page
  Structure", a component definition is open. There's no Back button: leave it with the frontend
  tab → a page.
- **Workflow canvases**: clicking a workflow in the right panel's **Logic** tab (e.g. "Send
  invites · 5 actions") opens a full workflow canvas (‹ Back, a breadcrumb such as "Settings
  People › Invite send button › Send invites", action cards, no Edit/Run, no running app). Don't
  click those entries; if you land there, click ‹ Back until the page view returns.
- **Never click**: Publish / the Deployment button; the Bug Report button; anything in the account
  menu except its "Copy …" items (especially **Cookie Preferences**: the editor can stop responding
  until the page is reloaded; also Log out, Dashboard, debug items, feature-flag switches, "Reset pane layout");
  "New savepoint"; "Add page" / "Add frontend" / "Add integration" / "Add workflow" / "Add Tables"
  / "Add user" / "Generate token" (they create things); "Change favicon" (leaves the page for
  Configure Frontend); the left column's section headers and their icons (the AI chat's title row:
  plans / + new chat / history / ^ collapse; "Page Structure" ⌄), except the chat's **+** when you
  mean to start a new chat, and its **^** to re-open a collapsed chat.

## Screens

### Dashboard (`dashboard.buildwithscram.com`)
- A big "What shall we build today? / Describe your project to start building…" box: **never type
  here** (it starts a project from a prompt).
- A "Projects" grid with a **"Create new project"** card (a "+" tile): it makes a blank project,
  and Scram opens the new project's editor by itself after about 20 seconds.

### Page editor in Edit mode
- **Top bar** (left to right): Scram logo · **frontend tab** (e.g. "Frontend 1") · **More** ·
  section breadcrumb · … · search · **History** · warnings (⚠) and errors (ⓧ) · **Publish**
  (never) · **Help** · the account menu.
- **Left column**: the AI chat section (title row, messages, the chat box with the paperclip and
  send arrow), then **Page Structure** (the page's component tree). A **Plans** list may show "No
  plans yet".
- **Canvas toolbar**: page picker ("Current page: Home Page. Open page list."), Components, Theme,
  Preview size, **Edit / Run**. An empty page shows "Add component" / "Project overview" cards.
- **Right panel**: "Edit Home Page" with Settings / Data / Logic tabs (slug, URL query
  parameters, access control). Its "Nobody has access" roles list is inline, not a popup: Escape
  won't close it, and it's harmless.
- **Plans panel**: a big "Plans" panel can cover the middle of the editor (tasks and a % bar),
  including the Edit/Run buttons. Close it with the **×** at its top right.

### Page editor in Run mode
- Same top bar and left column. The canvas is the live running app; its toolbar: Refresh (reloads
  the preview), Change favicon (**leaves the page**: avoid), the path box, the external preview
  link (opens the running app in a new tab), Preview size, Edit/Run.
- A small number badge (e.g. "1") opens the **Activity** panel (the dev deployment log). Close it
  with its ✕.

### Configure Frontend (page list → "Configure Frontend 1", or the frontend tab)
- Address `…/fe/app/<id>/manage` (or `…/fe/app/<id>`): frontend name, description, favicon picker,
  fallback pages, the static frontend address. No Edit/Run here.
- Back to a page: the page list → "Home Page /".

### Project overview ("More")
- Address `…/branch/<branch>/be`. Clicking **More also pops open the section ("resources") menu:
  press Escape** to close it.
- Shows the project name (click it to rename: type the new name, then Enter) above "Describe your
  project to start building…", and cards: Frontend 1, Add frontend, Project files, Workflows, Data
  types, Server logs, Database, Storage, Users, Add integration, Components, Deployments; plus
  locale and timezone settings.
- The AI chat may be hidden here. Back: the frontend tab (then the page list → a page if it lands
  on Configure Frontend).

### The section ("resources") menu
- The button "Current section: X. Open resources menu." in the top bar. Lists Overview ·
  FRONTEND (Component gallery, Project files) · DATA (Database, Storage) · INTEGRATIONS · AI
  AGENTS · SERVICES (Users, Workflows, Data types) · PUBLISHED PROJECT (Deployments, Server logs).
  Escape closes it.

### Backend screens (from the overview)
- **Workflows**: a table of reusable workflows ("Send Email" by default) and an "Add workflow" menu.
- **Workflow and data-type canvases** (opened by Scram's AI or from lists): a canvas with
  **‹ Back** and a breadcrumb at the top left; click Back to return. No Edit/Run there.
- **Data types**: type definitions; the sub-breadcrumb (e.g. "Database > Users") opens a type
  picker.
- **Database**: per-table tabs (Data / Security / Schema), "Manage Data" (an SQL query editor with
  a Template SQL menu and Run Query) and "Change History". "Add Tables" opens a Create Table dialog
  (Cancel closes it). Look, but leave changes to Scram's AI.
- **Users**: sign-in providers, roles, tokens. **Storage** and **Project files**: file lists and
  upload areas. **Server logs**: a build filter, sorting, copy address. **Component gallery**: the
  platform's components with Properties / Styles / Logic.

### Panels and dialogs
- **History** (top bar): a right panel (`history=open` in the address). Close it with **"Close
  history"** ×; "Collapse panel" or clicking its header only minimises it.
- **Help**: Scram's manual (new tab), keyboard shortcuts, Request support (a dialog: close it with
  its × or Cancel; never submit it).
- **Warnings / Errors** (status icons): open a dialog; **click the same icon again to close it**
  (Escape doesn't).
- **Theme** (canvas toolbar): a menu with the app's theme; "Edit Scram Theme" opens a **theme
  panel in the left column above the AI chat** (`theme=…` in the address). Escape doesn't close
  it: use its "Close theme panel" × (switching to Run also hides it).
- **Components** / "Add component": a component picker with categories (Structure, Content,
  Input, Data, Navigation, Overlays, Actions, Page Sections). Escape closes it; clicking a
  component inserts it.
- The preview size menu, page list, fallback dropdowns, type picker and template menus: Escape
  closes them without changing anything.
- Toasts ("Copied", "Server URL copied") close with their × or by themselves.
- Cookie or consent banners can cover the editor: choose "Reject all" (never "Accept all").

## The AI chat

- The box is labelled "Ask Claude…" (or "Describe the problem you're trying to solve…"); send with
  the arrow or Enter. Attach files with the paperclip ("Attach files"): it opens a file chooser,
  and attached files appear as chips in the box.
- The chat's title row (the chat's name in quotes) has icons: a plans list, **+ (new chat)**,
  chat history, **^ (collapse)**. Use the + only to start a new chat, and ^ only to re-open a
  collapsed chat. Never re-open old chats from the history list.
- Scram's AI usually **proposes a plan** first (a plan card with "Read more" and **"Approve
  plan"**) and won't build until it's approved.
- It asks **questions** as forms: option cards, a **"Write my own answer"** box, "Submit answers"
  and Cancel. It may offer "Open Run and test it for me": never pick that (it can't). Switch Run on
  yourself, then pick "I'll open Run myself · go ahead when it's up" if offered, or cancel the form
  and tell it Run mode is on.
- While it works the box says "Add to queue…", progress lines appear ("85s · 9 steps …") and the
  send arrow turns into a square stop button. When it finishes, it summarises what it did.
- **"AI paused by the browser"**: Scram pauses its AI when its tab isn't the visible one. Keep the
  Scram tab visible.
- "Out of credits" or usage limits stop it: that needs the user.

## Recovery

- Clicks stop doing anything (for example after Cookie Preferences): reload the page.
- Landed on the dashboard or another project: go back to the project's editor address.
- Can't find Edit/Run: close panels (Plans, Activity, History, theme), leave sub-views (‹ Back),
  make sure you're on a page (`/page/` in the address; use the page list if you're on Configure
  Frontend). As a last resort, add `preview=run` to the page's address.
