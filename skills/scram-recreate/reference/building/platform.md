# What Scram can build: platform facts

From Scram's public documentation and real builds. This is about what **Scram's AI** builds with.
Use it to plan only what Scram can really build, to word requests in Scram's terms, and to
recognise a genuine platform limit when Scram's AI reports one.

## How a Scram app is made

- A **project** holds one or more **frontends** (apps: a web app, an admin tool…). Frontends share
  the same database, file store, users, components and theme.
- **Pages** are built on the **canvas** from **components**. Each component instance has
  Properties, Styles and Logic (events that run workflows). Custom components are built from
  other components; they have props, variables and events, and use **slots** (the Repeater has
  several).
- **Workflows** are sequences of actions that run on events (click, submit, change, page load) or
  on the server.
- **Page data** loads when a page opens and can be reloaded with Reload Page Data. Data is
  **reactive**: expressions update when their inputs change.
- **Database:** a built-in PostgreSQL database. Tables and columns, with SQL run by the **Execute
  SQL** workflow action (SELECT / INSERT / UPDATE with `:named` parameters). **Table Security**
  (row-level security) decides who can read and write each table. A built-in **Users** table
  holds the users.
- **Users and sign-in** are built in: email and password sign-up and sign-in, social sign-in
  (Google, Facebook, Microsoft, custom OAuth/OIDC), roles ("Registered User" and "Admin" to start;
  roles can't be deleted), pages only some users may open (with fallback pages), API tokens.
- **File Store:** storage for user uploads (Prepare File Upload / Upload File to URL / List
  Files). A file's `path` is its identity. **Project Files** hold the app's own assets (logo,
  images).
- **HTTP API:** outgoing calls to other services, and incoming webhook endpoints.
- **Theme:** one project-wide set of colours, fonts, spacing, corner radius and icon library.
- **Deployments:** Run uses a Dev build; Publish makes a Live version that can be rolled back.
  **Server Logs** cover Dev only; Log Message actions write to them.

## Building blocks (the names Scram uses)

- **Components:** Page Template Full · Repeater (lists, with pagination) · Container · Styled
  Container · Background Image Container · Card · Divider · Overlay Container · Full Screen
  Overlay · HTML Element · Avatar · Avatar Group · Chip · Heading (1–4) · Icon · Image · Text ·
  Unstyled Text · Checkbox · Checkbox Group · Chip Group · Input components (text, number, email,
  password, text area…) · Input Select · Date Picker Input · Meter · Progress Bar · Main
  Navigation · Main Footer · Link · Tabbed Section · Breadcrumbs · Alert · Toast · Button · Icon
  Button · Button Group.
- **Workflow actions:** Set Variable · Create Variable · Reload Page Data · Reload All Page Data ·
  Run Code (JavaScript) · Emit Event · If/Else · Case Switch · Switch Case · Terminate · Log
  Message / Log to Console · Upload File to URL · Signup New User with Email and Password · Login
  Existing User · Login With Token · Logout User · Reload User · Signup or Login with Social
  Provider · Set Password · Validate Password · Generate Secret Token · Execute SQL.
- **Rich interactions** (drag and drop, reordering by dragging, inline editing, keyboard
  shortcuts, live previews, filtering and checking input as the user types) are **not** limits:
  Scram's AI builds them with custom components, the HTML Element and Run Code (JavaScript). Plan
  them when users expect them. Only if Scram's AI reports one can't be done, fall back to the
  simplest equivalent (for example Move up / Move down buttons).
- Also: aggregates, filtering with query parameters, pagination, dates and times, arrays, CSV
  import into the database, and transactions (BEGIN/COMMIT inside one Execute SQL step).

## What Scram can NOT do yet (its official current limitations)

Don't plan steps that need these. Build the nearest simple version, or leave the feature out and
say why, so Scram's AI doesn't get stuck. When Scram's AI reports one of these, it's a real limit:
accept it and move on.
- **Background processing over many records** ("email every contact"): no bulk, batch or queued
  jobs.
- **Scheduled jobs / CRON** (nightly syncs, daily digests).
- **Real-time push** (WebSockets, server-sent events): no live chat updates, presence or live
  notifications pushed from the server. A screen that must stay current gets a small timer that
  refreshes its data every few seconds; each run sees the page as it is now. Never use a workflow
  that keeps re-starting itself for this (references/gotchas.md).
- **Database triggers** (run a workflow when a row changes): the workflow that writes the row does
  the side effect itself.
- **External database access** (a connection string, BI tools, replication).
- **Fuzzy, full-text or semantic search**: only SQL `LIKE` / `ILIKE`.
- **Private files with signed or expiring links**: stored files are served from public addresses.
- **Server-side JWT signing** (services such as LiveKit, Mux, Stream, Algolia, GitHub Apps).
- **Verifying incoming webhook signatures** (Stripe, GitHub, Slack, Twilio, Shopify HMAC).
- **Shorter sign-in sessions**: users stay signed in for 30 days.
- **A cookie consent banner** that gates which cookies are set.
- **IP allow-lists or deny-lists.**
- **SEO:** per-page titles and descriptions, social preview cards, sitemap, robots.txt, JSON-LD.
- **Custom scripts in the page head:** no analytics, pixels or chat widgets.
- **Charts and graphs:** there's no chart component; show numbers as cards, tables, meters or
  progress bars.
- **Interactive maps and location features** (map widgets, distance sorting, place lookup,
  routing).

## Gotchas worth putting in requests

- **Keep workflows that write to the database short.** A slow call can be retried automatically
  and write duplicate rows. Batch big writes (a few hundred rows per call) and check whether a
  record exists before inserting it.
- **Social sign-in inside the Run preview** may not finish in some browsers: test it in Chrome, or
  open the app in its own tab with the external-link icon in Run mode.
- **Separate Execute SQL steps are not one transaction:** writes that must succeed together go in
  one step with BEGIN/COMMIT.
- **Uploads:** "Check for Duplicates" (on by default) blocks a second file at the same path. For
  many users uploading `cv.pdf`, put a unique token in the path. For a profile picture, use a
  fixed per-user path with the check off. A table of file records gives a reusable "my files" list.
- **Roles can't be deleted:** name them carefully.
- **Stored files can't be deleted in Scram's UI.**
- **Testing:** Scram's AI tests in Run mode, which uses a Dev build.

## Social sign-in (Google and others): testing and setup

- **Scram's AI can't sign in with Google** (or any social provider) while testing: the sign-in
  opens a popup it can't use in the Run preview. An app whose only sign-in is Google can't be
  tested by it at all.
- **So whenever the app uses social sign-in, also build a temporary developer login**, in the
  same step that builds sign-in: an email + password sign-in (or a "Dev login" button) with seeded
  test accounts, one per role (for example dev-admin@example.test and dev-member@example.test,
  with a known password). Label it clearly **DEV ONLY: remove before publishing**. Scram's AI uses
  it to sign in and test everything.
- **Setting up Google itself is the user's job.** Scram's AI can't do it, and you shouldn't either
  (it needs the user's Google account). Tell them:
  1. In Scram: More → Users → **Add Provider → Google**, and copy the **Dev** and **Live** callback
     URLs.
  2. In Google Cloud Console: APIs & Services → Credentials → configure the OAuth consent screen
     (External), then **Create Credentials → OAuth 2.0 Client ID → Web application**. Add both
     callback URLs as Authorised redirect URIs, then Create.
  3. Back in Scram's Users panel, paste the **Client ID** and **Client Secret** and save. Google
     then appears in the **Signup or Login with Social Provider** action's provider list.
  4. Before publishing to Live, make sure the Live callback URL is in Google's redirect URIs.
- Put that under a "Needs the user" heading in the request or step that builds sign-in.
