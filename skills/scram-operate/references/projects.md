# Projects: opening, creating and renaming

## Logging in

Scram's dashboard is `https://dashboard.buildwithscram.com/`. If you see a log-in or sign-up
page, ask the user to log in themselves in the browser window you're using, and to tell you when
they're in. Never type their password or ask for it. Then reload the dashboard and carry on.

## Opening an existing project

The dashboard's "Projects" grid lists the user's projects by name. Click the one they mean. If
there are several with similar names, ask which. The project opens in the editor
(`https://editor.buildwithscram.com/…`). Note its page address so you can return to it later.

Never touch the user's other projects or other Scram tabs: work only in the project you were asked
to work in.

## Creating a project

1. On the dashboard, click the **"Create new project"** card (a "+" tile in the Projects grid).
   **Never** type into the big "What shall we build today? / Describe your project to start
   building…" box: that starts a project from a prompt.
2. Scram takes about 20 seconds to create the project, then opens its editor by itself, sometimes
   in a new tab: follow it. Give it up to two and a half minutes. If no editor opens, ask the user
   to open the new project themselves, then carry on.
3. You're in when the editor shows the AI chat box. Note the project's address.

## Renaming a project

Give a new project the app's name (an original name, never the name of a product you studied):
1. Close the Plans panel if it's open (it can cover the name).
2. Click **More** (top left). It also pops open the section menu: press Escape.
3. The project overview shows the current name as a big heading above "Describe your project to
   start building…". Click the name.
4. Replace it with the new name, then press Enter. Check the heading (or the tab's title) shows the
   new name. Don't change the description, don't type in the chat, and don't create anything.
5. Click the frontend tab (left of "More") to go back to the page view; if it lands on Configure
   Frontend, pick a page from the page list.

If renaming doesn't work after a couple of tries, leave Scram's default name and tell the user they
can rename it themselves (More → the name).

## Getting the project ready for a build

1. The page view is showing, with the AI chat open (click its "^" if it's collapsed).
2. Run mode is on ([run-mode-and-preview.md](run-mode-and-preview.md)) and the preview is at Desktop size.
3. If the chat has a model or thinking-level selector, set a Claude Sonnet model with low thinking
   (Scram's own advice: other settings cost far more credits), unless the user chose otherwise.
4. The Scram tab is visible, in its own window (Scram pauses its AI when its tab is hidden).
