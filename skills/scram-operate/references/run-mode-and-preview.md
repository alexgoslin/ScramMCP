# Edit mode, Run mode and the preview

## The two modes

- **Edit mode** (no `preview` in the address): the page canvas, for editing.
- **Run mode** (`preview=run` in the address): the **running app** in the middle of the editor,
  live, with the status "Running frontend". Scram's AI tests its work here, with its own Run tool.
- The toggle is the **Edit / ▷ Run** pair at the top right of the canvas. Scram's AI can't press
  it; only you can.

**During a build, keep Run mode on the whole time.** Scram's AI builds in Run mode too, and it
can only test there.

## Switching Run on

1. Be on the page view (the address contains `/page/`). If the Plans panel covers the toolbar,
   close it with its × first.
2. Click **▷ Run**. Check: the running app appears in the middle and the address gains
   `preview=run`.
3. If you can't reach the toggle (a panel or sub-view is in the way and you can't clear it), add
   `preview=run` to the page's address and open it. Afterwards scroll the chat back to its newest
   message (the reload draws it from the top).

## Scram dropping back to Edit by itself

Scram sometimes switches back to Edit on its own, even right after Run was switched on, often
while its AI works (for example when it opens a page's settings). Signs:
- the address has no `preview=run`;
- the canvas toolbar shows the page picker and "Nothing selected" instead of the path box;
- Scram's AI says the app isn't running, "not in Run mode", "inputs not found", "can't drive the
  app", or that the preview is blank, outdated or not loading.

While Scram's AI works, check every 15 to 30 seconds and switch Run back on as soon as you notice.
**When Scram's AI says the app isn't running, believe it,** even if the toggle shows Run:
**restart Run**: click Edit, wait a second, click Run, and check the running app shows. Do this at
most once every two minutes; if the app still doesn't show, reload the page with `preview=run` in
its address. Then tell it: "Run mode is on now: please carry on."

## Off the page view

Scram's AI often opens other screens while it works: a workflow canvas ("‹ Back" and a
breadcrumb), a data type, the project overview. There's no running app there. Get back: Escape →
‹ Back (up to three times) → the frontend tab and a page → Run. As a last resort, open the last
page address where Run was showing (with `preview=run`). Remember that address each time the
running app is on screen.

## The Run toolbar

- **Refresh**: reloads the running app. Press it after a rebuild, and whenever the preview shows
  an old version.
- **Path box**: the address of the page inside the app. Click it, select all, type a path such as
  `/orders?view=list`, press Enter, and wait for the app to load the page. After a rebuild the path
  can lose its query (e.g. `?view=overview`), or land on a template path ("This link doesn't
  exist"): set the real path again and press Refresh before testing.
- **Preview size** (a device icon labelled "Preview size, Desktop/Tablet/Mobile"): opens a menu
  with Desktop, Tablet and Mobile. Choose one; the address gains `breakpoint=desktop|tablet|mobile`.
  Escape closes the menu if it stays open. Tablet is 768 px wide and mobile 375 px.
- **Change favicon**: leaves the page view for Configure Frontend. Avoid.
- **External preview link**: opens the running app on its own in a new tab. Useful for testing
  social sign-in (which may not finish inside the preview) and for running a check script in the
  app's page; otherwise stay in the editor.
- **Activity badge** (a small number such as "1"): opens the Activity panel, the dev deployment
  log. Close it with its ✕: it can cover the preview.

## Notices after a rebuild

- "This version is outdated", "Click to update", "Build pending", or a dev app that has gone to
  sleep: the build is still going or the preview is old. Wait for the build to finish (the Activity
  panel shows it), close the Activity panel, then press **Refresh** (or click "Click to update").
- **"This version is outdated" won't go away** after waiting and Refresh: the dev app has been shut
  down, and Refresh doesn't bring it back. Switch to **Edit**, then back to **▷ Run**: that starts
  it again. (Clicking Run while it's already on opens the list of builds instead: press Escape.)
- **The editor falls back to the page overview** instead of the page: open the page's own editor
  address directly (the one with `/page/` and `preview=run` in it).
- A blank page, a skeleton that never fills in, or a placeholder: restart Run (above).
- A form submission can leave the preview on an error page even though the data was saved: check
  the data (have Scram's AI look in the database) before submitting again, then press Refresh.

## Screen sizes during a build

Start every step with the preview at **Desktop**. When a check needs another size, switch the
preview yourself, then tell Scram's AI which size is on and what to check there ("The preview is
at Mobile size (375 px) now: check the order form fits without sideways scrolling"). Switch back to
Desktop when the step is done. Never ask Scram's AI to resize the preview: it can't.

## The running app is a separate frame

The running app is shown in a frame from another address. Some browser tools list its contents
separately (look for the app's own elements in the page reading, or click by screen position).
Scripts run on the editor's page can't reach inside it; open the running app in its own tab with
the external preview link when you need to run one there.
