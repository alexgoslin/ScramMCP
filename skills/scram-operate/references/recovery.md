# When something goes wrong in Scram's editor

## Back to the page view with the running app

The place to be during a build: the page view, the AI chat on the left, **Run** selected at the
top right of the canvas, the running app in the middle. From anywhere:
1. Look at a screenshot first to see where you are.
2. Press **Escape** (closes menus and dropdowns, and unselects a selected component).
3. Close whatever covers the editor: the **Plans** panel (× at its top right), the **Activity**
   panel (✕), **History** ("Close history" ×), the **theme panel** ("Close theme panel" ×), and
   **Warnings/Errors** dialogs (click the same warnings/errors icon again: Escape doesn't close
   them). A cookie banner: "Reject all".
4. On a workflow, data or component canvas: click **‹ Back** at the top left, up to three times.
5. Click the **frontend tab** in the top bar (left of "More") and pick a page from its list (never
   "Add Page"). If it lands on Configure Frontend, open the page list ("Current page: … Open page
   list.") and click a page (e.g. "Home Page /").
6. In component editing mode ("Component Structure" in the left column, no Back button): the
   frontend tab → a page.
7. Click **▷ Run** if it isn't selected.
8. Last resort: open the last page address where the running app was showing, with
   `preview=run` in it.

Don't open workflows, don't type in the AI chat, and don't publish or delete anything on the way.

## The chat box is missing

- A question form is showing (option cards, "Write my own answer", Cancel): answer it, or press
  Cancel. The chat box comes back.
- The chat section is collapsed: click its header's "^" once. If that doesn't bring the box back,
  click it again to undo, then go back to the page view (above).
- You're on the project overview, Configure Frontend or a backend screen: go back to the page view.

## A message didn't send

- The text is still in the box: click the send arrow; then click in the box and press Enter.
- Only part of the text got in: clear the box. Attach the message as a `.md` file, or send it on
  one line. Never send part of a message.
- Nothing you type appears: a question form may be open (answer or cancel it), or Scram's AI may
  be working (it queues new messages: "Add to queue…").

## Clicks do nothing

Reload the page (this is what happens after Cookie Preferences is opened). Then scroll the chat to
its newest message, and check Run mode.

## Wrong place

- On the dashboard, or in another project: open the project's editor address again.
- A new tab opened (the external preview link, the manual): close it, or switch back to the Scram
  editor tab.

## "AI paused by the browser"

Scram pauses its AI when its tab isn't the visible one. Bring the Scram tab to the front and keep
its window visible (not minimised). If the user's other windows keep covering it, tell them.

## Scram's AI stopped

- "Out of credits" or a usage limit: stop and tell the user (only they can top up).
- It stopped mid-reply, or went quiet: "Please continue where you left off."
- The same problem twice: ask it to try a different approach or component.
- The chat seems broken (it reset, shows only a list of past chats, or keeps stopping): start a new
  chat with the + in the chat's title row and send the work again, with a line on what's done.
