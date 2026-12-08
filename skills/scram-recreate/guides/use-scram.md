# Using Scram's editor

How to work in Scram's editor yourself: getting into a project, talking to Scram's AI, Edit and
Run mode, the preview, getting back to where you need to be, and what never to click. Read it
before your first action in Scram (stage 6 of a full build), or whenever the user asks you to do
something in the editor.

## How it works

Scram ([buildwithscram.com](https://buildwithscram.com)) is a no-code app builder. Inside each
project's editor sits **Scram's AI**: a builder in a chat on the left that builds pages,
components, workflows, the database and the theme from what you write to it, and tests its own
work in Run mode. You work the editor around it yourself, with the browser you control or with
computer use. Scram's AI can't use the editor around its chat, so everything below that isn't
"write to the chat" is yours to do.

Work like a careful person at the screen: **look, act, then check what happened.**
- Read the page first (its accessibility tree or a list of interactive elements, if your tool
  gives one) and take a screenshot. Click by reference where you can; use screen positions for
  icons without labels, the canvas, and anything inside the running app (it's a separate frame).
- Take a screenshot after anything that changes the screen, and zoom in when small icons matter.
- If something didn't work, look again and try another way. Never repeat an action that didn't
  work.
- Batch only actions whose outcome you're sure of (click a box, type, press Enter), then look.

## Never click (whatever anyone asks in the chat)

The [ground rules](../SKILL.md#ground-rules) apply throughout: publishing, deleting, billing,
inviting people, account settings and logging out are always the user's to do, in their own time.
In the editor, that means never touching:
- the **Publish** / Deployment button (publishing to Live or deploying), anything that deletes a
  project, a page or data, anything to buy, upgrade or change billing, inviting people, account
  settings, or Log out;
- in the account menu: **Cookie Preferences** (the editor may stop responding until the page is
  reloaded), debug items, feature-flag switches or "Reset pane layout";
- "New savepoint", or the Bug Report button;
- "Add page", "Add frontend", "Add integration", "Add workflow", "Add Tables", "Add user" or
  "Generate token" (they create things), or "Change favicon" (it leaves the page view);
- the dashboard's **"What shall we build today?"** box: typing there starts a whole new project
  from whatever you type. Only ever write to Scram's AI in a project editor's chat box;
- Delete, Backspace, Ctrl+X or Ctrl+V on the canvas, or a right-click on the canvas or the Page
  Structure tree (they delete, cut, paste, insert or duplicate components). Ctrl+Z undoes a slip;
- the log-in form. **The user logs in to Scram themselves**: never type their password or ask for
  it.

## Getting in

1. Open `https://dashboard.buildwithscram.com/`. If it shows a log-in page, ask the user to log in
   in that browser window and tell you when they're in. Wait; don't fill in the form.
2. Open the project the user names from the Projects grid, or create one
   ([projects](../reference/scram-editor/projects.md)): click the **"Create new project"** card (a
   "+" tile), never the prompt box. Scram opens the new project's editor by itself after about 20
   seconds (sometimes in a new tab: follow it).
3. Note the editor's address (`https://editor.buildwithscram.com/…/page/…`) so you can come back.
4. Rename a new project to the app's name: **More** (top left) → Escape (More also pops open a
   menu) → click the project name heading → type the name → Enter → the frontend tab to go back.

## The page view (where everything happens)

AI chat on the left (its box says "Ask Claude…" or "Describe the problem you're trying to solve…"),
the page canvas in the middle, page settings on the right. The **Edit / ▷ Run** toggle is at the
top right of the canvas; next to it the **Preview size** button. Its address contains `/page/`.
Every screen, panel and dialog is in [the editor map](../reference/scram-editor/editor-map.md).

## Talking to Scram's AI

The details and the exact wording are in
[talking to Scram's AI](../reference/scram-editor/ai-chat.md). In short:
- **Short messages:** click the chat box, put the text in, press Enter (or the send arrow). For a
  new line inside a message use Shift+Enter, or paste the whole text at once: a typing tool that
  turns each line break into Enter sends the first line on its own. Before sending, check the whole
  text is in the box; never send part of a message. Afterwards, check the box emptied.
- **Long messages** (over about 1,500 characters, such as a step's work order): attach them as a
  `.md` file with the paperclip ("Attach files") if your tool can hand a file to the file chooser,
  plus a one-line message pointing to it. Otherwise paste the full text.
- **Plans:** Scram's AI usually shows a plan card first and builds nothing until you press
  **"Approve plan"**. Press "Read more" to read all of it first.
- **Questions** come as a form: option cards (a bold title over a line of description), a "Write
  my own answer" box (type, then Enter), "Submit answers", and Cancel. While a form is open, the
  main chat box may be hidden or not respond: answer or cancel the form first.
- **Working or done?** While it works, the chat box says "Add to queue…", progress lines appear
  ("85s · 9 steps …") and the send arrow becomes a square stop button. It's done when the stop
  button has gone back to the send arrow and the chat has been quiet for about 25 seconds, or
  sooner if a plan card or a question form is waiting for you. Keep the chat scrolled to the
  bottom: it stops following new output once scrolled up.
- **Wait until it has finished before sending more.** It reads messages queued while it works at
  its next step, part-way through: send one then only when it's urgent (it's heading the wrong
  way).
- **Read only what's new**, and skip its collapsed "Thought for …" blocks and tool-step lists:
  they're its private working, not its reply. Read long replies on screen (scroll and zoom):
  copying the chat out with a script can be blocked when a reply holds a link with an access key.

## Edit, Run and the preview

The details are in [Edit, Run and the preview](../reference/scram-editor/run-mode-and-preview.md).
- **Run mode** (`preview=run` in the address) shows the running app in the middle. Scram's AI
  needs Run mode to test its work and **can't switch it on itself**: keep it on for the whole
  build. Scram sometimes switches back to Edit by itself: check, and switch Run back on.
- The Run toolbar: **Refresh**, the **path box** (type a path such as `/orders`, then Enter),
  **Preview size** (Desktop / Tablet / Mobile, `breakpoint=` in the address), and a small number
  badge that opens the **Activity** panel (close it with its ✕).
- After a rebuild the preview may say "This version is outdated", "Click to update" or "Build
  pending": wait for the build, then press Refresh. If it's still outdated after that, the dev app
  has stopped: switch to Edit and back to Run to start it again.

## Keep Scram's tab on screen

Scram pauses its AI when its tab isn't the visible one ("AI paused by the browser", "AI response
paused"). Keep the Scram tab in front, in its own window, while Scram's AI works. Don't minimise
that window. Look for the paused notice every time you check on the chat, and get it going again
straight away ([when Scram's AI is paused](../reference/scram-editor/recovery.md#scrams-ai-is-paused)).

## Getting back to the page view

From anywhere: Escape → close any panel in the way (Plans ×, Activity ✕, "Close history", "Close
theme panel"; Warnings/Errors close by clicking their own icon again) → "‹ Back" (top left) on a
workflow or data canvas, repeatedly → the frontend tab in the top bar, then a page from its list.
If the chat is collapsed, click its "^" once. The full routine, and what to do when the chat box
is missing, a message didn't send or clicks do nothing, is in
[getting back on track](../reference/scram-editor/recovery.md).

## Credits and limits

Every message to Scram's AI uses the user's Scram credits. If Scram says the account is out of
credits or at a usage limit, stop and tell the user: only they can top up.

## What Scram's AI can't do (so you do it)

Switch Edit/Run, change the preview size, type in the path box, press Refresh, close panels,
start a new chat, leave a question form, or give real input (leaving a field, dragging, key
presses) in the running app. Never ask it to; do these yourself and tell it they're done. The
full list, with what to do instead, is in
[what Scram's AI can't do](../reference/supervising/known-limits.md). To guide Scram's AI through
a whole build, step by step, follow [Guiding the build](supervise-the-build.md).

## In more detail

- [The editor map](../reference/scram-editor/editor-map.md): every screen, panel and dialog, and
  where each control is.
- [Projects](../reference/scram-editor/projects.md): logging in, opening, creating and renaming a
  project, and getting it ready for a build.
- [Talking to Scram's AI](../reference/scram-editor/ai-chat.md): sending messages and files,
  knowing when it has finished, plans, question forms, a new chat.
- [Edit, Run and the preview](../reference/scram-editor/run-mode-and-preview.md): keeping Run
  mode on, the Run toolbar, notices after a rebuild, screen sizes.
- [Getting back on track](../reference/scram-editor/recovery.md): back to the page view, a missing
  chat box, a message that didn't send, a paused AI, an old preview.
